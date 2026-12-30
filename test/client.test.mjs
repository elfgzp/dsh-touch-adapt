import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
let mod
globalThis.window={__ModuleLoader__:{load:d=>{mod=d.factory()}}}
new Function(readFileSync(new URL('../client.js',import.meta.url),'utf8'))()
test('every rule sits in a touch-only block at tablet width',()=>{
  const css=mod.css.replace(/\/\*[\s\S]*?\*\//g,'');let depth=0,head='',tops=[]
  for(const c of css){if(c==='{'){if(!depth)tops.push(head.trim());depth++;head=''}else if(c==='}'){depth--;head=''}else head+=c;assert.ok(depth>=0)}
  assert.equal(depth,0);assert.ok(tops.length)
  for(const t of tops){assert.match(t,/^@media \(pointer:coarse\)/);assert.ok(Number(t.match(/min-width:(\d+)px/)[1])>=700)}
})
test('the stylesheet is removed on dispose',()=>{
  let added=0,removed=0,dispose
  globalThis.document={createElement:()=>({dataset:{},remove(){removed++}}),head:{append(){added++}}}
  mod.apply({effect:f=>{dispose=f()}});assert.equal(added,1);dispose();assert.equal(removed,1)
})
