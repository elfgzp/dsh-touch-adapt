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
  for(const t of tops)assert.match(t,/^(@media \(pointer:coarse\)|\[data-sidebar-collapsed\] button\[data-dse-ui="toggle"\]|\[data-question-key\] footer|body:has\(\[data-question-key\]|body \.ha(Line|Dialog)|body \[data-touch-agents\])/)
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
