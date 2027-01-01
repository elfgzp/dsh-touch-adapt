import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
let mod
globalThis.window={__ModuleLoader__:{load:d=>{mod=d.factory()}}}
new Function(readFileSync(new URL('../client.js',import.meta.url),'utf8'))()
test('rules are touch-only, except the folded rail, question buttons and agent entry',()=>{
  const css=mod.css.replace(/\/\*[\s\S]*?\*\//g,'');let depth=0,head='',tops=[]
  for(const c of css){if(c==='{'){if(!depth)tops.push(head.trim());depth++;head=''}else if(c==='}'){depth--;head=''}else head+=c;assert.ok(depth>=0)}
  assert.equal(depth,0);assert.ok(tops.length)
  for(const t of tops)assert.match(t,/^(@media \(pointer:coarse\)|\[data-sidebar-collapsed\] button\[data-dse-ui="toggle"\]|\[data-question-key\] |body:has\(\[data-question-key\]|body :is\(\[data-dsh-session-desk\],\[data-dsh-session-tree\]\) \.rdTop>button\[data-desk-settings\]$|body \.ha(Line|Dialog)|body \[data-touch-agents\])/)
})
test('touch positions compact the nested row and keep a tappable menu on expansion',()=>{
  const rules=mod.css.split('}').filter(rule=>rule.includes('[data-relay-index="roles"]')).join('}')
  assert.match(rules,/div\.rmRow\{[^}]*padding-block:0!important/)
  assert.match(rules,/button\.rmDevice\{[^}]*flex-basis:32px!important/)
  assert.match(rules,/button\.rmRoleToggle\{[^}]*height:36px!important/)
  assert.match(rules,/aria-expanded="false"[^{}]*\.rmInline\{[^}]*visibility:hidden/)
})
test('all touch disclosures show just the centered arrow regardless of task count or language',()=>{
  const control=mod.css.match(/\[data-relay-index="roles"\] \.rmRoleLine>button\.rmRoleToggle\{([^}]*)\}/)?.[1]
  assert.ok(control)
  assert.match(control,/font-size:0!important/)
  assert.match(control,/justify-content:center/)
  assert.match(control,/padding:0(?:;|$)/)
  assert.match(control,/gap:0(?:;|$)/)
  assert.doesNotMatch(mod.css,/\.rmRoleToggle[^{}]*aria-label\$=/)
})
test('touch conversation tabs reserve room for the menu and measure the whole header',()=>{
  const rules=mod.css.slice(mod.css.indexOf('container:touch-header'))
  assert.match(rules,/\[data-conversation-tabs\][^{]*\{[^}]*flex-wrap:nowrap/)
  assert.match(rules,/@container touch-header \(min-width:\d+px\)/)
  assert.match(rules,/grid-column:1\/-1[^}]*grid-template-columns:subgrid/)
  assert.match(rules,/\[role="tab"\][^{]*\{[^}]*margin:0/)
  assert.doesNotMatch(rules,/wSkVaW|kiGsTW/)
})
test('touch right-side Tasks panel overrides the 44px better-sidebar controls',()=>{
  const rules=mod.css.split('}').filter(rule=>rule.includes('[data-sidebar-right-panel]')).join('}')
  assert.match(rules,/\[data-sidebar-right-panel\] :is\([^}]*\.U62vHa_button[^}]*\)\{min-height:32px!important/)
  assert.match(rules,/\[data-sidebar-right-panel\] \.U62vHa_iconButton\{width:32px!important;height:32px!important/)
  assert.match(rules,/\[data-sidebar-right-panel\] \._7StneW_subagentHeader\{min-height:36px!important;height:36px!important/)
})
test('only the duplicate device button on the relay tab strip is suppressed',()=>{
  const rules=mod.css.split('}').filter(rule=>rule.includes('[data-desk-settings]'))
  assert.equal(rules.length,1)
  assert.match(rules[0],/:is\(\[data-dsh-session-desk\],\[data-dsh-session-tree\]\) \.rdTop>button\[data-desk-settings\]\{display:none!important/)
})
test('swipes choose the sidebar or the right panel',()=>{
  const d=(dx,o={})=>mod.decide({dx,dy:10,ms:300,collapsed:false,right:'shut',edge:false,...o})
  assert.equal(d(-120),'left-close');assert.equal(d(-120,{edge:true}),'right-open')
  assert.equal(d(-120,{collapsed:true}),'right-open');assert.equal(d(-120,{collapsed:true,right:null}),null)
  assert.equal(d(-120,{collapsed:true,right:'open'}),null);assert.equal(d(-120,{right:'open'}),'left-close')
  assert.equal(d(120,{right:'open'}),'right-close');assert.equal(d(120,{collapsed:true}),'left-open');assert.equal(d(120),null)
  assert.equal(d(60,{dy:200}),null);assert.equal(d(30,{collapsed:true}),null);assert.equal(d(35,{collapsed:true,dy:0,ms:50}),'left-open')
})
test('the stylesheet is removed on dispose',()=>{
  let added=0,removed=0,dispose
  globalThis.document={createElement:()=>({dataset:{},remove(){removed++}}),head:{append(){added++}}}
  mod.apply({effect:(f,n)=>{if(/stylesheet/.test(n))dispose=f()}});assert.equal(added,1);dispose();assert.equal(removed,1)
})
test('mobile conversation chrome is installed in a same-origin native session without requiring the remote plugin',()=>{
  const styles=new Set();let onLoad,dispose
  const frameDocument={
    createElement:()=>({dataset:{},remove(){styles.delete(this)}}),
    head:{append:style=>styles.add(style)},
  }
  const view={document:frameDocument,addEventListener(){},removeEventListener(){}}
  const frame={contentWindow:view,matches:selector=>selector==='iframe[data-native-view]'}
  globalThis.document={querySelectorAll:()=>[],addEventListener:(name,fn)=>{if(name==='load')onLoad=fn},removeEventListener(){}}
  globalThis.window={document,addEventListener(){},removeEventListener(){}}
  globalThis.matchMedia=()=>({matches:true})
  try {
    mod.apply({effect:(f,n)=>{if(/sidebar swipes/.test(n))dispose=f()}})
    onLoad({target:frame});onLoad({target:frame})
    assert.equal(styles.size,1,'each frame document gets one stylesheet')
    const [{textContent}]=styles
    assert.ok(textContent.includes('@container touch-header'))
    assert.match(textContent,/\[data-conversation-header-leading\]/,'the inner document gets the stable header selector')
    assert.match(mod.css,/\[data-conversation-header-leading\]/,'standalone conversations get the same rule')
  } finally { dispose?.();delete globalThis.matchMedia }
  assert.equal(styles.size,0,'the injected stylesheet is disposed with the plugin')
})
test('tapping a single choice submits only on the last question',async()=>{
  let on;window.addEventListener=(n,f)=>{if(n==='click')on=f};window.removeEventListener=()=>{}
  globalThis.window.document=globalThis.document={querySelectorAll:()=>[],addEventListener(){},removeEventListener(){}}
  const run=async(progress,o={})=>{
    let sent=0;const submit={disabled:!!o.off,click(){sent++}}
    const card={querySelector:q=>/progress/.test(q)?{textContent:progress}:submit}
    const option={disabled:false,isConnected:true,getAttribute:()=>o.checked??'true',closest:()=>card}
    on({detail:o.detail??1,target:{closest:()=>o.other?null:option}});await new Promise(r=>setTimeout(r,5));return sent
  }
  const stop=mod.tapAnswers()
  assert.equal(await run('1 / 1'),1);assert.equal(await run('2 / 2'),1);assert.equal(await run('1 / 2'),0)
  assert.equal(await run('1 / 1',{detail:0}),0);assert.equal(await run('1 / 1',{off:true}),0)
  assert.equal(await run('1 / 1',{checked:'false'}),0);assert.equal(await run('1 / 1',{other:true}),0);stop()
})
test('a relay frame leaves gestures and answers to an outer page with this plugin',()=>{
  let added=0;window.addEventListener=()=>{added++};window.removeEventListener=()=>{}
  window.parent={document:{querySelector:()=>({})}};mod.tapAnswers()();assert.equal(added,0)
  window.parent={document:{querySelector:()=>null}};mod.tapAnswers()();assert.equal(added,1)
  delete window.parent
})
test('the right panel follows its open mark, even when its open button is hidden',()=>{
  const closer={},opener={};let open=true,has=true
  const panel={hasAttribute:()=>open,querySelector:()=>closer}
  const view={document:{querySelector:q=>/right-panel/.test(q)?panel:has?opener:null}}
  assert.deepEqual(mod.rightPanel(view),{state:'open',button:closer});open=false
  assert.equal(mod.rightPanel(view).button,opener);assert.equal(mod.rightPanel(view).state,'shut')
  has=false;assert.equal(mod.rightPanel(view).state,null)
})
test('plugin tabs follow panel IDs, keep insertion order and return to the last session',()=>{
  const t=mod.createPanelTabs()
  t.select('dsh-relay.sessions')
  assert.equal(t.tabs.size,0)
  t.select('plugins');t.select('tasks');t.select('plugins')
  assert.deepEqual([...t.tabs],['plugins','tasks'])
  assert.equal(t.close('tasks'),undefined,'closing a background page must not navigate')
  assert.equal(t.close('plugins'),'dsh-relay.sessions')
  assert.equal(t.tabs.size,0)
  t.select(null);t.select('plugins')
  assert.equal(t.close('plugins'),null)
})
test('close goes back in visit order without revisiting a closed plugin',()=>{
  const t=mod.createPanelTabs()
  t.select('a');t.select('b');t.select('c');t.select('a')
  assert.equal(t.close('b'),undefined)
  assert.equal(t.close('a'),'c')
  assert.equal(t.active,'c')
  t.select('c');t.select('dsh-relay.sessions')
  assert.equal(t.close('c'),undefined)
  t.select('d');t.select(null);t.select('e')
  assert.equal(t.close('e'),null,'a more recent session wins over a background plugin')
  assert.deepEqual([...t.tabs],['d'])
})
test('an unavailable previous plugin falls back to the original session',()=>{
  const t=mod.createPanelTabs()
  t.select('dsh-relay.sessions');t.select('old');t.select('active')
  assert.equal(t.close('active'),'old')
  assert.equal(t.close('old'),'dsh-relay.sessions')
  assert.equal(t.active,null)
  assert.equal(t.close('old'),undefined)
})
