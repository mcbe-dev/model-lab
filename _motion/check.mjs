import {productPath} from '../products.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const groups=list=>list.flatMap(g=>typeof g==='string'?[]:[g,...groups(g.children)])
const Molang=createRequire(import.meta.url)('molangjs')
const parser=new Molang()
process.chdir(import.meta.dirname)
for(const id of ["github_octocat","moss_mage","rift_skitter","hollow_sentinel","gloom_moth","void_watcher","duskcap_bun","lantern_kit","shardback","starfin","moon_owlet","basalt_hound","geode_corgi","rift_newt","prism_beetle","star_jelly","hollow_bat","quill_hedgehog","gloom_toad","veil_ray","shard_crow","crater_pug","dusk_dachshund","crystal_snail","moss_ram","void_mole","eclipse_lynx","basalt_crab","rift_heron","crystal_dragonfly","shard_stag","lens_copter","halo_beacon","geode_auger","duskmoss_mower","lamp_unicycle","gyre_top","rift_wyrmling","eclipse_seed","rift_wyrm","eclipse_engine"]){
 const read=file=>JSON.parse(fs.readFileSync('../'+productPath(id)+'/'+file))
 const controllers=read('RP/animation_controllers/'+id+'.json').animation_controllers
 const clips=read('RP/animations/'+id+'.animation.json').animations
 const project=read(id+'.bbmodel')
 const mage=id==='moss_mage',cat=id==='github_octocat'
 const {states}=controllers['controller.animation.modelling.'+id+(mage?'.movement':'')]
 const flight={gloom_moth:'fly',starfin:'fly',moon_owlet:'fly',star_jelly:'fly',hollow_bat:'fly',veil_ray:'fly',crystal_dragonfly:'fly',rift_wyrmling:'fly',eclipse_seed:'fly',rift_wyrm:'fly',eclipse_engine:'fly',lens_copter:'fly',halo_beacon:'fly',void_watcher:'glide'}[id]
 const jump=!flight&&!['hollow_sentinel','shardback','crystal_snail'].includes(id)
 const moves=flight?[flight]:['walk','run',...(jump?['jump']:[])]
 for(const file of fs.readdirSync('../'+productPath(id)+'/RP/entity')){
  const client=read('RP/entity/'+file)['minecraft:client_entity'].description
  assert(client.scripts.animate.includes(mage?'movement':cat?'motion':'state'))
  for(const key of [...moves,'hit','death']){
   const name=client.animations[key],clip=clips[name],edit=project.animations.find(a=>a.name===name)
   assert(clip&&edit&&edit.length===clip.animation_length)
   assert.equal(edit.loop,clip.loop===true?'loop':clip.loop?'hold':'once')
   if(key==='jump')assert.equal(edit.loop,'hold')
   if(clip.loop===true)for(const channels of Object.values(clip.bones))for(const track of Object.values(channels)){
    if(Array.isArray(track)){assert.deepEqual(track,[0,0,0]);continue}
    if(id==='eclipse_engine'&&typeof track['0.00']?.[2]==='string'){assert.match(track['0.00'][2],/^(-1|2) \* v\.phase$/);continue}
    if(track['0.00']?.some(v=>typeof v==='string')){assert(track['0.00'].filter(v=>typeof v==='string').every(v=>/^v\.spin_\w+$/.test(v)));continue}
    assert.deepEqual(track['0.00'],track[clip.animation_length.toFixed(2)])
   }
  }
 }
 if(!cat&&!mage){
  const lids=groups(project.outliner).filter(g=>g.name.startsWith('lid_'))
  assert.equal(lids.length,10)
  const [open,shut]=lids.map(g=>project.elements.find(e=>e.uuid===g.children[0]).from[2])
  const rest=i=>i ? (shut-open)/2 : (open-shut)/2
  const tracks=lids.map(({name})=>{
   const channels=clips['animation.modelling.'+id+'.death'].bones[name]
   assert.deepEqual(Object.keys(channels),['position'])
   for(const [x,y,z] of Object.values(channels.position))assert(x===0&&y===0&&Math.abs(z)<=shut-open+1e-6)
   return Object.entries(channels.position)
  })
  const raised=t=>tracks.some((keys,i)=>{
   const k=Math.max(1,keys.findIndex(([at])=>+at>=t)),[a,b]=[keys[k-1],keys[k]]
   return rest(i)+a[1][2]+(b[1][2]-a[1][2])*(t-a[0])/(b[0]-a[0])<0
  })
  for(let n=0;n<374;n++)assert(raised(n/400),id+' eye shut at '+n/400)
  for(let tick=0;tick<=25;tick++){
   const visible=[]
   tracks.forEach((keys,i)=>{
    const z=keys.findLast(([t])=>+t<=tick/20)?.[1][2]??0
    if(rest(i)+z<0)visible.push(i)
   })
   assert.deepEqual(visible,tick>=19?[]:[Math.floor(tick/2)],id+' frame '+tick)
  }
  for(const action of ['summon','idle']){
   const clip=clips['animation.modelling.'+id+'.'+action]
   const frames=[]
   for(let tick=0;tick<=Math.round(clip.animation_length*20);tick++){
    const visible=[]
    lids.forEach(({name},i)=>{
     const channels=clip.bones[name]
     assert.deepEqual(Object.keys(channels),['position'])
     const z=Object.entries(channels.position).findLast(([t])=>+t<=tick/20)[1][2]
     if(rest(i)+z<0)visible.push(i)
    })
    assert(visible.length<2||visible.length===2&&visible[1]===visible[0]+1,id+' overlapping frames')
    const frame=visible[0]??10
    if(frames.at(-1)!==frame)frames.push(frame)
   }
   assert.deepEqual(frames,action==='idle'?[0]:[10,9,8,7,6,5,4,3,2,1,0],id+' '+action)
  }
  const rc=read('RP/render_controllers/'+id+'.json').render_controllers['controller.render.modelling.'+id]
  const expr=rc.textures[0].slice('Array.energy['.length,-1).replaceAll('v.void_','variable.void_')
  for(const [action,expected] of Object.entries({idle:[0,6,7,8,7,6,0],attack:[0,10,11,12,11,10,0],hit:[0,9,8,7,6,0],...(id==='void_watcher'?{}:{ranged:[0,10,11,12,11,10,0]})})){
   const timeline=clips['animation.modelling.'+id+'.'+action].timeline
   const series=Object.values(timeline).map(command=>Number(command.split(' = ')[1].slice(0,-1)))
   assert.deepEqual(series,expected)
   for(const n of series){
    const hit=action==='hit'
    assert.equal(parser.parse(expr,{'variable.void_fade':0,'variable.void_wake':3,'variable.void_light':hit?12:n,'variable.void_hit':hit?n:0}),hit&&!n?12:n)
   }
  }
  const ramp=[]
  const duration=clips['animation.modelling.'+id+'.summon'].animation_length
  for(let tick=0;tick<=duration*20;tick++){
   const index=parser.parse(expr,{'variable.void_fade':0,'variable.void_wake':tick/20})
   if(index!==ramp.at(-1))ramp.push(index)
  }
  assert.deepEqual(ramp,[5,4,3,2,1,0])
  for(const [t,want] of [[0,0],[.21,2],[.31,1],[.41,3],[.51,2],[.61,4],[.76,3],[.86,4],[1,5],[2.4,5]])
   assert.equal(parser.parse(expr,{'variable.void_fade':t,'variable.void_wake':3,'variable.void_hit':0,'variable.void_light':0}),want)
 }
 const primary=controllers['controller.animation.modelling.'+id]
 const portal=project.outliner.some(b=>b.name==='portal')
 if(portal)assert.equal(primary.initial_state,'summon')
 const death=clips['animation.modelling.'+id+'.death']
 for(const [name,channels] of Object.entries(death.bones)){
  if(name==='portal'||/^(fx_|ward|heal|bolt|branch|main|merge|root_node|fork|stem|tip_node|crate|lid)/.test(name))continue
  for(const scale of Object.values(channels.scale??{}))assert.deepEqual(scale,[1,1,1],id+' '+name)
 }
 if(id==='void_watcher'){
  const summon=clips['animation.modelling.'+id+'.summon'],idle=clips['animation.modelling.'+id+'.idle']
  for(const [bone,data] of Object.entries(summon.bones)){
   for(const [c,track] of Object.entries(data)){
    if(bone.startsWith('fx_')||bone==='portal'&&c==='rotation')continue
    assert.deepEqual(Object.values(track).at(-1),Object.values(idle.bones[bone][c])[0])
   }
  }
 }else if(portal){
  const summon=clips['animation.modelling.'+id+'.summon']
  for(const clip of [summon,death]){
   const scales=Object.values(clip.bones.portal.scale)
   assert.deepEqual(scales[0],[0,0,0])
   assert.deepEqual(scales.at(-1),[0,0,0])
   assert(scales.some(v=>v[0]>1))
   for(const [bone,data] of Object.entries(clip.bones))if(bone.startsWith('bolt_'))assert((Array.isArray(data.scale)?[data.scale]:Object.values(data.scale)).every(v=>v.every(n=>n===0)))
   else if(bone!=='portal'&&!bone.startsWith('lid_')&&!bone.startsWith('fx_'))assert(!data.scale)
  }
  for(const [bone,data] of Object.entries(summon.bones))if(!/^(portal|bolt_|fx_|lid_)/.test(bone)){
   assert.deepEqual(Object.values(data.position).at(-1),[0,0,0])
   assert.deepEqual(Object.values(data.position)[0],Object.values(death.bones[bone].position).at(-1))
  }
 }
 const next=(key,speed,values={})=>{
  const vars={'query.is_alive':1,'query.is_on_ground':1,'query.ground_speed':speed,'query.vertical_speed':0,
   'query.is_in_water':0,'query.hurt_time':0,'query.is_delayed_attacking':0,attacking:0,ranged:0,dying:0,...values}
  for(const row of states[key].transitions){
   const [[to,test]]=Object.entries(row)
   const expr=test.replaceAll("q.property('modelling:ranged')",'variable.ranged').replaceAll('q.','query.').replaceAll("query.property('modelling:attacking')",'variable.attacking').replaceAll("query.property('modelling:dying')",'variable.dying')
   if(parser.parse(expr,{...vars,'variable.ranged':vars.ranged,'variable.attacking':vars.attacking,'variable.dying':vars.dying}))return to
  }
  return key
 }
 for(const state of ['idle',...moves]){
  assert(states[state].blend_transition>0)
  assert.equal(next(state,5,{'query.is_alive':0,attacking:1}),mage?'stop':'death')
  if(!mage)assert.equal(next(state,5,{attacking:1,'query.is_delayed_attacking':1}),'attack')
  if(states.ranged){
   assert.equal(next(state,0,{ranged:1}),'ranged')
   assert.equal(next('ranged',0,{dying:1,ranged:1}),'death')
   assert.equal(next('ranged',0),'idle')
   assert.equal(next('attack',0,{ranged:1}),'ranged')
  }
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
