window.__ModuleLoader__.load({
  id: '@local/dsh-touch-adapt',
  factory() {
    // Touch phones and tablets; only the folded-rail fix covers every pointer.
    // Relay renders its own <style> in the body, hence the !important marks.
    const css = `
@media (pointer:coarse){
  /* ---- dsh-relay: device list ----
     Relay forces 44px on every coarse-pointer control; that crowds phones and an iPad mini. */
  [data-relay-index]{font-size:13px!important}
  [data-relay-index] :is(button,button.rmRow,.rmOpen,label.rmCheck),[data-relay-index] .rmHeading button{min-height:32px!important;font-size:13px!important}
  [data-relay-index] .rmModes button{min-height:28px!important;height:28px;padding:2px 4px!important;font-size:12px!important}
  [data-relay-index] .rmModes>div{padding:2px!important}
  [data-relay-index] .rmModes .rmSettings{width:32px;min-width:32px!important;justify-content:center}
  [data-relay-index] .rmTools select{min-height:30px!important;height:30px;font-size:12px!important;padding:0 6px 0 8px!important;justify-content:space-between}
  [data-relay-index] .rmHeading button:not(.rmFold,.rmConnect){flex:0 0 32px!important;width:32px!important;min-width:32px!important;height:32px!important;padding:0!important;justify-content:center}
  [data-relay-index] .rmHeading button:not(.rmFold) svg{width:15px!important;height:15px!important}
  [data-relay-index] .rmFold{gap:5px!important;padding-inline:2px!important}
  [data-relay-index] .rmHeading .rmFold>span:last-of-type{line-height:1.3}
  [data-relay-index] .rmRow{padding-block:4px!important}
  [data-relay-index] .rmInline button{min-width:32px!important}
  [data-relay-index] .haLine button{min-height:32px!important}
  [data-rm-options] button{min-height:36px!important}

  /* ---- dsh-relay: session desk ---- */
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop{min-height:40px!important;padding-block:3px!important}
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop :is(button,label,.rdTab button.rdTabLabel){min-height:32px!important;touch-action:manipulation}
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop :is(.rdClose,.rdTabClose,.rdTabPin,.rdTabSplit){width:32px!important;min-width:32px;height:32px!important;padding:0!important}
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop .rdTab button.rdTabLabel{padding-block:4px!important}
  [data-dsh-session-desk] .rdNativeTop{padding-block:0!important}
  [data-dsh-session-desk] .rdNativeTop button{width:32px!important;min-height:32px!important;height:32px;padding:0!important;font-size:18px;flex:none;touch-action:manipulation}
  [data-dsh-session-desk] .dpManage :is(button,select){min-height:34px!important;font-size:13px!important}
  [data-dsh-session-desk] .dpManage [data-pair-input]{min-height:34px!important;font-size:16px}
  [data-dsh-session-desk] .dpMember label{min-height:34px!important}
  [data-dsh-session-desk] .dpMember input[type=checkbox]{width:18px!important;height:18px!important;flex:none}
  [data-dsh-session-desk] .dpManage :is(.dpJoin>div>button,.dpMember>button,.dpLeave){border:1px solid var(--rd-line)}

  /* The resume card must not cover the pane's expand and close buttons. */
  body:has([data-dsh-session-desk]) [data-plugin="@deepseek-ai/dsh-session-auto-resume"]>[class*="_panel"]{top:calc(var(--dsh-frame-chrome-top,0px) + 180px);max-height:calc(100% - var(--dsh-frame-chrome-top,0px) - 196px)}

  /* ---- plugin pages: 32px controls ---- */
  [data-slot="main"][data-plugin="dsh-flowboard"] :is(button,select,input:not([type=checkbox],[type=radio])){min-height:32px!important}
  .gf-root :is(.gf-select,.gf-btn,.gf-search){height:32px!important}
  .gf-root .gf-iconbtn{min-height:32px;min-width:32px}
  .gf-root .gf-tab{height:28px}
  .gf-float .gf-option,.gf-project-item,.gf-star-toggle{min-height:34px}
  .gf-star-btn{width:32px!important;height:32px!important}
  .dp-root :is(.dp-btn,.dp-project-btn,.dp-input,.dp-select){min-height:32px}
  .dp-project-menu>button,.dp-combo-item,.dp-multi-item{min-height:34px}
  .co-root input[type=checkbox]{width:18px;height:18px}
  .knot-root :is(.knot-btn,.knot-pickerButton,.knot-search,.knot-send,.knot-menuItem){min-height:32px}
  .knot-root .knot-iconBtn{min-width:32px;min-height:32px}
  .knot-root .knot-pickerPanel{top:36px}

  /* iPadOS may zoom when a focused text field is under 16px. Selects keep their size. */
  :is(.gf-root,.gf-float,.dp-root,.dp-modal,.htc,.co-root,.knot-root,[data-slot="main"][data-plugin="dsh-flowboard"]) :is(input:not([type=checkbox],[type=radio]),textarea){font-size:16px!important}
  :is(.co-root,.htc) input:not([type=checkbox]){padding-block:3px!important}
}
/* Phones and landscape iPad: keep the device list in view below an expanded plugin list. */
@media (pointer:coarse) and (min-width:1024px) and (max-height:900px),(pointer:coarse) and (width < 768px) and (max-height:900px){
  body:has([data-relay-index]) nav.dse-rail{max-height:min(var(--dse-plugin-cap,30%),148px)!important;overscroll-behavior:auto!important}
}
/* Phones and portrait iPad mini: dsh-web-mobile opens an 80vw drawer around a 280px list. */
@media (pointer:coarse) and (width < 768px){
  [data-mobile-nav="sidebar"]>[data-slot="sidebar"]>*{width:100%!important}
  /* Put the desk toolbar beside the floating button, not below an empty band. */
  [data-mobile-nav="center"] [data-global-panel="true"]:has([data-dsh-session-desk]){padding-top:0!important}
  [data-dsh-session-desk] .rdTop{min-height:56px!important;padding-left:58px!important}
  [data-dsh-session-desk] .rdPane[data-expanded] .rdNativeTop{min-height:56px;padding-left:62px!important}
}
/* New chat on phones: wrap the chips instead of squeezing the machine name to "V.". */
@media (pointer:coarse) and (width < 768px){
  [class*="_heroWorkspaceRow"]{flex-wrap:wrap!important;row-gap:4px!important}
  [data-dsh-relay-location]{flex:none!important;max-width:100%!important}
  [data-dsh-relay-location]>button{min-height:28px!important;height:28px!important}
  [data-dsh-relay-location] svg{flex:none}
}
/* Phones: these two pages kept a desktop column layout. */
@media (pointer:coarse) and (width < 600px){
  /* MR list: title on its own line, state, author and time below it. */
  .gf-table,.gf-table tbody{display:block}
  .gf-table thead tr{display:flex}
  .gf-table thead th{flex:1 1 auto;width:auto!important}
  .gf-table thead th:first-child{display:none}
  .gf-table tbody tr.gf-row{display:flex;flex-wrap:wrap;align-items:center;gap:2px 12px;padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1)}
  .gf-table tbody tr.gf-row>td{width:auto!important;padding:2px 0;border:0;background:none!important}
  .gf-table tbody tr.gf-row[data-open='true']{background:var(--dsw-alias-bg-layer-2)}
  .gf-table tbody tr.gf-row>td:first-child{flex:1 0 100%;min-width:0;max-width:100%}
  .gf-table tbody tr:not(.gf-row),.gf-table tbody tr:not(.gf-row)>td{display:block;width:auto!important}
  .gf-table .gf-title-text{white-space:normal;overflow-wrap:anywhere}
  /* Knot: session list above the chat instead of beside it. */
  .knot-root .knot-main{flex-direction:column}
  .knot-root .knot-side{flex:0 0 auto;width:100%;height:42%;border-right:0;border-bottom:1px solid var(--dsw-alias-border-l1)}
  .knot-root .knot-sideSection:not(.grow){flex:none}
  .knot-root .knot-sideHead{flex:none}
  .knot-root .knot-chat{min-height:0}
}
/* Folded sidebar, any pointer: the plugin toggle kept its text and showed a clipped "插". */
[data-sidebar-collapsed] button[data-dse-ui="toggle"]{justify-content:center!important;padding-inline:0!important;gap:0!important}
[data-sidebar-collapsed] button[data-dse-ui="toggle"] :is([class*="_panelTitle"],[class*="_panelTrailing"]){display:none!important}
[data-sidebar-collapsed] button[data-dse-ui="toggle"] [class*="_panelGlyph"] svg{width:16px;height:16px}
/* Folded sidebar on touch: stack the menu and gear, which shared one 36px cell. */
@media (pointer:coarse) and (min-width:768px){
  [data-sidebar-collapsed] [class*="_triggerRow"][class*="_railRow"]{flex-direction:column!important;height:auto!important;gap:2px}
  /* Twelve plugin icons pushed search under the footer; scroll them instead. */
  body [data-sidebar-collapsed] nav.dse-rail{max-height:calc(100dvh - 264px)!important;overflow-y:auto!important;scrollbar-width:none}
  [data-sidebar-collapsed] [class*="_railRow"]>button{width:36px!important;height:32px!important;justify-content:center;flex:none}
}
/* Compact sidebar top, phones included: no logo or New session, only the toggle row. */
@media (pointer:coarse){
  body [class*="_sidebarCol"] :is(button[class*="_brand"],[class*="_newSessionRow"]){display:none!important}
  body [class*="_sidebarCol"] [class*="_logoRow"]{height:auto!important;min-height:32px!important;justify-content:flex-end;padding-block:0!important}
  /* The folded toggle rests as the whale mark; show its panel icon instead. */
  [data-sidebar-collapsed] [data-sidebar-toggle] [class*="_railMark"]{display:none!important}
  [data-sidebar-collapsed] [data-sidebar-toggle] [class*="_panelIcon"]{display:inline-flex!important;opacity:1!important;visibility:visible!important}
}
/* Settings, phones included. */
@media (pointer:coarse){
  body [data-shortcut-modal="settings"] [class*="_navCell"]{height:32px!important;min-height:32px!important;min-width:0!important;padding:0 10px!important;font-size:13px!important}
  body [data-shortcut-modal="settings"] [class*="_options"] [class*="_title"]:is(h2){font-size:16px;line-height:24px}
  body [data-shortcut-modal="settings"] [class*="_options"] :is([class$="_row"],[class*="_row "],[class$="_setting"]){padding-block:8px!important;min-height:0!important;font-size:13px}
  body [data-shortcut-modal="settings"] [class*="_options"] button:is([class*="_selector"],[class*="_preferenceTrigger"],[class*="_rowAction"],[class*="_addButton"],[class$="_button"]){height:30px!important;min-height:30px!important;padding-inline:10px!important;font-size:13px!important}
  body [data-shortcut-modal="settings"] [class*="_cubeRow"]{display:flex!important;flex-direction:row!important;gap:6px!important}
  body [data-shortcut-modal="settings"] [class*="_themeCube"]{flex:1 1 0!important;width:auto!important;min-width:0!important;height:34px!important;min-height:34px!important;flex-direction:row!important;gap:6px!important;padding:4px 6px!important;font-size:13px!important}
  body [data-shortcut-modal="settings"] :is(.hsBtn,.hsGroup button){min-height:32px!important;padding-block:3px!important}
  body [data-shortcut-modal="settings"] .hsRow{min-height:44px!important;padding-block:7px!important}
}
@media (pointer:coarse) and (width < 768px){
  body [data-shortcut-modal="settings"] [class*="_navList"]{padding:6px 12px 8px!important}
}
@media (pointer:coarse) and (min-width:768px){
  body [data-shortcut-modal="settings"]{left:0!important;right:0!important;margin-inline:auto!important;width:min(940px,calc(100vw - 48px))!important}
  body [data-shortcut-modal="settings"] [class*="_navList"]{gap:2px!important}
}
`;
    const LOCK = 8, TRAVEL = 56, LONG_PRESS = 350;
    /**
     * Pick one action for a finished stroke, or null.
     * Left swipe folds an open sidebar, then opens the right panel; from the
     * right 30% it opens the panel at once. Right swipe undoes in reverse.
     */
    function decide({ dx, dy, ms, collapsed, right, edge }) {
      if (Math.abs(dx) < Math.abs(dy) * 1.2) return null;
      if (Math.abs(dx) < TRAVEL && !(Math.abs(dx) > 28 && Math.abs(dx) / Math.max(ms, 1) > 0.5)) return null;
      if (dx > 0) return right === 'open' ? 'right-close' : collapsed ? 'left-open' : null;
      if (right === 'shut' && (edge || collapsed)) return 'right-open';
      return collapsed ? null : 'left-close';
    }
    /** The host's own right-panel control in this document, when it is on screen. */
    function rightPanel(view) {
      const shown = el => { const r = el?.getBoundingClientRect(); return !!r && r.width > 0 && r.left >= 0 && r.right <= view.innerWidth + 1 && !el.disabled };
      const closer = view.document.querySelector('[data-sidebar-right-toggle]');
      if (shown(closer)) return { state: 'open', button: closer };
      const opener = view.document.querySelector('[data-sidebar-right-expand]');
      return shown(opener) ? { state: 'shut', button: opener } : { state: null };
    }
    const frame = () => document.querySelector('[data-slot="sidebar"]')?.parentElement?.parentElement;
    /** True when something under the finger should keep a horizontal stroke. */
    function claimed(target, dx, view) {
      for (let el = target; el && el.nodeType === 1; el = el.parentElement) {
        if (el.matches('input[type=range],[role=slider],[role=separator],[draggable=true],canvas,.xterm')) return true;
        if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(view.getComputedStyle(el).overflowX)) {
          if (dx > 0 ? el.scrollLeft > 0 : el.scrollLeft < el.scrollWidth - el.clientWidth - 1) return true;
        }
      }
      return false;
    }
    function swipes(ctx) {
      const coarse = matchMedia('(pointer:coarse)'), phone = matchMedia('(width < 768px)');
      const off = () => { try { return localStorage.getItem('dsh-web-mobile:gestures') === 'off' } catch { return false } };
      const stops = new Map();
      function attach(view, framed) {
        const doc = view.document;
        if (stops.get(view)?.doc === doc) return;
        stops.get(view)?.stop();
        let start = null, locked = false;
        const begin = e => {
          start = null; locked = false;
          // dsh-web-mobile already owns the phone-width drawer in the top document.
          if (!coarse.matches || (!framed && phone.matches) || off() || e.touches.length !== 1) return;
          if (doc.querySelector(framed ? '[aria-modal="true"]:not([data-shortcut-modal="sidebar"])' : '[aria-modal="true"]') || document.querySelector('[aria-modal="true"]')) return;
          const t = e.touches[0];
          start = { x: t.clientX, y: t.clientY, at: e.timeStamp, target: e.target };
        };
        const move = e => {
          if (!start) return;
          if (e.touches.length !== 1) { start = null; return; }
          const t = e.touches[0], dx = t.clientX - start.x, dy = t.clientY - start.y;
          if (!locked) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < LOCK) return;
            const selecting = view.getSelection?.()?.isCollapsed === false;
            if (e.defaultPrevented || Math.abs(dx) <= Math.abs(dy) * 1.2 || e.timeStamp - start.at > LONG_PRESS || selecting || claimed(start.target, dx, view)) { start = null; return; }
            locked = true;
          }
          if (e.cancelable) e.preventDefault(); // also stops the browser's swipe-back
        };
        const end = e => {
          const s = start, was = locked; start = null; locked = false;
          if (!s || !was) return;
          const t = e.changedTouches[0], f = frame(), panel = rightPanel(view);
          if (!f) return;
          const action = decide({ dx: t.clientX - s.x, dy: t.clientY - s.y, ms: e.timeStamp - s.at, collapsed: f.hasAttribute('data-sidebar-collapsed'), right: panel.state, edge: s.x > view.innerWidth * 0.7 });
          if (action?.startsWith('left')) ctx.layout.toggleSidebar();
          else if (action) panel.button.click();
        };
        const cancel = () => { start = null; locked = false };
        // A framed session's dsh-web-mobile would open the sidebar hidden there and
        // swallow the next stroke, so it sees no moves until this one is given up.
        const quiet = e => { if (framed && start && e.pointerType === 'touch') e.stopPropagation() };
        const on = [['touchstart', begin, { capture: true, passive: true }], ['touchmove', move, { capture: true, passive: false }], ['touchend', end, true], ['touchcancel', cancel, true], ['pointermove', quiet, true]];
        for (const a of on) view.addEventListener(...a);
        stops.set(view, { doc, stop() { try { for (const [n, f, o] of on) view.removeEventListener(n, f, o) } catch {} } });
      }
      const child = el => { if (el?.matches?.('iframe[data-native-view]')) try { if (el.contentWindow?.document) attach(el.contentWindow, true) } catch {} };
      const loaded = e => child(e.target);
      attach(window, false);
      document.querySelectorAll('iframe[data-native-view]').forEach(child);
      document.addEventListener('load', loaded, true);
      return () => { document.removeEventListener('load', loaded, true); for (const s of stops.values()) s.stop(); stops.clear() };
    }
    /**
     * The plugin-list toggle is a cloned panel row, so dsh-web-mobile takes a tap
     * on it for navigation and shuts the drawer. It leaves menu triggers alone:
     * mark the toggle as one, only while this click is dispatched.
     */
    function keepDrawer() {
      const mark = e => {
        const row = e.target?.closest?.('button[data-dse-ui="toggle"]');
        if (!row || row.hasAttribute('aria-haspopup')) return;
        row.setAttribute('aria-haspopup', 'menu');
        setTimeout(() => row.removeAttribute('aria-haspopup'), 0);
      };
      window.addEventListener('click', mark, true); // window runs before its document listener
      return () => window.removeEventListener('click', mark, true);
    }
    return {
      css,
      decide,
      keepDrawer,
      inject: ['layout'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.touchAdapt = '';
          style.textContent = css;
          document.head.append(style);
          return () => style.remove();
        }, 'touch-adapt: stylesheet');
        ctx.effect(() => swipes(ctx), 'touch-adapt: sidebar swipes');
        ctx.effect(keepDrawer, 'touch-adapt: plugin list toggle');
      },
    };
  },
});
