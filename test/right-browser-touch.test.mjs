import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const loadPlugin = new Function(readFileSync(new URL('../client.js', import.meta.url), 'utf8'))

function element(mark, parentElement = null) {
  const matches = selectors => selectors.split(',').some(selector => selector.trim() === mark)
  return {
    nodeType: 1, parentElement, matches,
    closest: selectors => matches(selectors) ? mark : parentElement?.closest(selectors),
  }
}

function gestureFixture(t, configureEmbedded = () => {}) {
  let closes = 0
  const rightPanel = {
    hasAttribute: key => key === 'data-sidebar-right-open',
    querySelector: () => ({ click: () => closes++ }),
  }
  const frame = { hasAttribute: () => false }
  const createView = () => {
    const shortcuts = new Map()
    const view = {
      shortcuts,
      innerWidth: 1100,
      addEventListener: (name, listener) => shortcuts.set(name, listener),
      removeEventListener: name => shortcuts.delete(name),
      document: {
        head: { append: style => { view.css = style.textContent } },
        createElement: () => ({ dataset: {}, remove() {} }),
        querySelector: selector => {
          if (selector.startsWith('[data-sidebar-right-panel]')) return rightPanel
          if (selector === '[data-slot="sidebar"]') return { parentElement: { parentElement: frame } }
          return null
        },
        addEventListener() {},
        removeEventListener() {},
      },
    }
    return view
  }
  const standalone = createView(), embedded = createView()
  configureEmbedded(embedded)
  standalone.parent = standalone
  standalone.document.querySelectorAll = () => [{
    matches: selector => selector === 'iframe[data-native-view]',
    contentWindow: embedded,
  }]
  const values = {
    window: standalone, document: standalone.document,
    matchMedia: query => ({ matches: query === '(pointer:coarse)' }),
    localStorage: { getItem: () => null },
  }
  const originals = Object.fromEntries(Object.keys(values).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
  for (const [key, value] of Object.entries(values)) {
    Object.defineProperty(globalThis, key, { configurable: true, value })
  }
  let dispose
  t.after(() => {
    dispose?.()
    for (const [key, original] of Object.entries(originals)) {
      if (original) Object.defineProperty(globalThis, key, original)
      else delete globalThis[key]
    }
  })
  let plugin
  standalone.__ModuleLoader__ = { load: ({ factory }) => { plugin = factory() } }
  loadPlugin()
  plugin.apply({
    layout: { toggleSidebar() { assert.fail('Unexpected left sidebar toggle') } },
    effect: (create, name) => { if (name === 'touch-adapt: sidebar swipes') dispose = create() },
  })
  return { plugin, standalone, embedded, closes: () => closes }
}

function slide(view, target, dx = 82) {
  let stopped = false, canceled = false
  const initial = { clientX: 420, clientY: 36 }
  const moved = { clientX: initial.clientX + dx, clientY: initial.clientY + 1 }
  const handlers = view.shortcuts
  handlers.get('touchstart')({ target, timeStamp: 0, touches: [initial] })
  handlers.get('pointermove')({
    target, pointerType: 'touch', stopPropagation() { stopped = true },
  })
  handlers.get('touchmove')({
    target, timeStamp: 40, touches: [moved], cancelable: true,
    preventDefault() { canceled = true },
  })
  handlers.get('touchend')({ target, timeStamp: 70, changedTouches: [moved] })
  return { stopped, canceled }
}

test('the native right pane keeps its controls and drag handles in both views', t => {
  const { standalone, embedded, closes } = gestureFixture(t)
  const marks = [
    '[data-side="rightbar"]', '[data-dockkit-divider]', '[data-dockkit-float-resize]',
    '[data-dockkit-strip]', '[data-dockkit-tab-menu]', '[data-sidebar-right-mode]',
    '[data-sidebar-right-expand]', '[data-sidebar-right-toggle]',
    '[data-dockkit-tab-close]', '[data-dockkit-split-control]',
    '[data-dsh-session-desk] .rdNativeTop button',
  ]
  for (const view of [standalone, embedded]) {
    for (const mark of marks) {
      const icon = element('svg', element(mark))
      const events = slide(view, icon, 10)
      assert.deepEqual(events, { stopped: false, canceled: false }, mark)
      assert.deepEqual(slide(view, icon), { stopped: false, canceled: false }, mark)
    }
  }
  assert.equal(closes(), 0)
})

test('the empty space beside the browser still lets a swipe close the right pane', t => {
  const { standalone, embedded, closes } = gestureFixture(t)
  const gutter = element('div', element('[data-sidebar-right-panel]'))
  assert.deepEqual(slide(standalone, gutter), { stopped: false, canceled: true })
  assert.deepEqual(slide(embedded, gutter), { stopped: true, canceled: true })
  assert.equal(closes(), 2)
})

test('touch can reach native close buttons on background tabs in both views', t => {
  const { plugin, embedded } = gestureFixture(t)
  for (const css of [plugin.css, embedded.css]) {
    const closeRule = css.match(/\[data-sidebar-right-panel\]\s+\[data-dockkit-tab-close\]\s*\{([^}]+)\}/)?.[1]
    assert.match(closeRule ?? '', /opacity:\s*1/)
    assert.match(closeRule, /pointer-events:\s*auto/)
    assert.match(css, /\[data-dockkit-tab\]:has\(\[data-dockkit-tab-close\]\)\s+\[data-dockkit-tab-title\]/)
  }
})

test('shrinking the right pane brings the active tab close back into view', t => {
  let width = 280, offset = 0, observe, resize, disconnect = 0
  const strip = {
    get clientWidth() { return width },
    get scrollLeft() { return offset },
    scrollWidth: 460,
    isConnected: true,
    getBoundingClientRect: () => ({ left: 440, right: 440 + width }),
    querySelector: selector => {
      assert.match(selector, /\[aria-selected="true"\]/)
      return { getBoundingClientRect: () => ({ left: 680 - offset, right: 708 - offset }) }
    },
    scrollTo: ({ left }) => { offset = left },
  }
  gestureFixture(t, view => {
    view.document.body = { querySelectorAll: () => [strip] }
    view.ResizeObserver = class {
      constructor(callback) { resize = callback }
      observe(target) { observe = target }
      disconnect() { disconnect++ }
    }
    view.MutationObserver = class {
      observe() {}
      disconnect() { disconnect++ }
    }
  })
  assert.equal(observe, strip)
  resize([{ target: strip }])
  assert.equal(offset, 0)
  width = 200
  resize([{ target: strip }])
  assert.ok(offset >= 68, 'the entire 28px close button should fit')
  offset = 0
  resize([{ target: strip }])
  assert.equal(offset, 0, 'an unchanged width does not undo manual scrolling')
  t.after(() => assert.equal(disconnect, 2))
})
