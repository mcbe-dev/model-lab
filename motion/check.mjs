import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const Molang=createRequire(new URL('../github_octocat/package.json',import.meta.url))('molangjs')
const parser=new Molang()
process.chdir(import.meta.dirname)
for(const id of ["github_octocat","moss_mage","rift_skitter","hollow_sentinel","gloom_moth","void_watcher"]){
 const read=file=>JSON.parse(fs.readFileSync('../'+id+'/'+file))
 const controllers=read('RP/animation_controllers/'+id+'.json').animation_controllers
 const clips=read('RP/animations/'+id+'.animation.json').animations
 const project=read(id+'.bbmodel')
 const mage=id==='moss_mage',cat=id==='github_octocat'
 const {states}=controllers['controller.animation.modelling.'+id+(mage?'.movement':'')]
 const flight={gloom_moth:'fly',void_watcher:'glide'}[id]
 const jump=!flight&&id!=='hollow_sentinel'
 const moves=flight?[flight]:['walk','run',...(jump?['jump']:[])]
 for(const file of fs.readdirSync('../'+id+'/RP/entity')){
  const client=read('RP/entity/'+file)['minecraft:client_entity'].description
  assert(client.scripts.animate.includes(mage?'movement':cat?'motion':'state'))
  for(const key of [...moves,'hit','death']){
   const name=client.animations[key],clip=clips[name],edit=project.animations.find(a=>a.name===name)
   assert(clip&&edit&&edit.length===clip.animation_length)
   assert.equal(edit.loop,clip.loop===true?'loop':clip.loop?'hold':'once')
   if(key==='jump')assert.equal(edit.loop,'hold')
   if(clip.loop===true)for(const channels of Object.values(clip.bones))for(const track of Object.values(channels)){
    assert.deepEqual(track['0.00'],track[clip.animation_length.toFixed(2)])
   }
  }
 }
 const next=(key,speed,values={})=>{
  const vars={'query.is_alive':1,'query.is_on_ground':1,'query.ground_speed':speed,'query.vertical_speed':0,
   'query.is_in_water':0,'query.hurt_time':0,'query.is_delayed_attacking':0,attacking:0,dying:0,...values}
  for(const row of states[key].transitions){
   const [[to,test]]=Object.entries(row)
   const expr=test.replaceAll('q.','query.').replaceAll("query.property('modelling:attacking')",'variable.attacking').replaceAll("query.property('modelling:dying')",'variable.dying')
   if(parser.parse(expr,{...vars,'variable.attacking':vars.attacking,'variable.dying':vars.dying}))return to
  }
  return key
 }
 for(const state of ['idle',...moves]){
  assert(states[state].blend_transition>0)
  assert.equal(next(state,5,{'query.is_alive':0,attacking:1}),mage?'stop':'death')
  if(!mage)assert.equal(next(state,5,{attacking:1,'query.is_delayed_attacking':1}),'attack')
  assert.equal(next(state,0),'idle')
  assert.equal(next(state,2),flight||'walk')
  assert.equal(next(state,5),flight||'run')
  if(jump){
   assert.equal(next(state,5,{'query.is_on_ground':0}),'jump')
   assert.equal(next(state,0,{'query.is_on_ground':0,'query.is_in_water':1}),'idle')
  }
 }
 if(flight)assert.equal(next('idle',0,{'query.vertical_speed':-1}),flight)
 else{
  assert.equal(next('walk',3.5),'walk')
  assert.equal(next('run',3.5),'run')
 }
 console.log('PASS',id,moves)
}
