// Run after build:web so the audit uses the exact projects and packs served to Chrome.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {dist} from './build.mjs'
import {createState} from './entity-state.mjs'
import {createActor} from './renderdragon.mjs'

const read=file=>JSON.parse(fs.readFileSync(path.join(dist,file)))
const usesVariables=value=>/\b(?:v|variable)\./i.test(JSON.stringify(value))
let models=0,clips=0,bones=0
for(const item of read('catalog.json')){
 if(!item.pack)continue
 const animations=read(item.pack.motion).animations
 const driven=Object.entries(animations).filter(([,clip])=>usesVariables(clip.bones))
 if(!driven.length)continue
 assert(item.render,item.file+' lacks client scripts')
 const pack=read(item.render)
 const state=createState(pack.description,pack.animationControllers,animations)
 const actor=createActor(read(item.file),pack,{},{tracks:animations,clips:animations})
 const parts=new Map([...actor.body.parts.values()].map(part=>[part.group.name,part.group]))
 let changed=false,moving=false
 for(const [name,clip] of driven){
  const names=Object.keys(clip.bones).filter(key=>usesVariables(clip.bones[key]))
  const sample=()=>names.flatMap(key=>{
   const g=parts.get(key)
   return [...g.position,...g.quaternion,...g.scale]
  })
  for(const speed of [0,4]){
   const queries={'query.ground_speed':speed,'query.is_on_ground':1}
   let first
   for(const u of [.1,.25,.6,.93,.1]){
    const t=clip.animation_length*u
    const {variables}=state.at(name,t,queries)
    for(const [,key] of JSON.stringify(clip.bones).matchAll(/\b(?:v|variable)\.(\w+)/gi)){
     assert(Number.isFinite(variables['variable.'+key]),name+' missing '+key)
    }
    actor.pose(name,t,queries)
    const actual=sample()
    assert(actual.every(Number.isFinite),name)
    if(!first)first=actual
    else if(u===.1)assert.deepEqual(actual,first,name+' changed after seeking')
    else if(actual.some((x,i)=>Math.abs(x-first[i])>1e-6))moving=true
    const clock=actor.clock(name,t,queries)
    actor.body.pose(name,clock,queries,null,variables)
    assert.deepEqual(actual,sample(),name+' lost client state')
    actor.body.pose(name,clock,queries)
    if(sample().some((x,i)=>Math.abs(x-actual[i])>1e-6))changed=true
   }
  }
  clips++
  bones+=names.length
 }
 assert(moving,item.file+' has no moving variable-driven parts')
 assert(changed,item.file+' ignored all client variables')
 actor.dispose()
 models++
}
assert(models>0)
console.log('PASS client motion', {models,clips,bones})
