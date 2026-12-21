import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
import {transforms} from './rig.mjs'
import {stockSprites} from './stock-smoke.mjs'

// Palette fractions match the pack's existing ceramics or furnace enamel.
export const {thrustAssets,thrustAliases,thrustAlpha,previewThrust}=makeVoxelThrust({
 namespace:'moonglaze_court',palette:{boost:[[.97,1,1],[.61,.8,1],[.28,.53,.98]],nitro:[[.93,.96,1],[.47,.49,1],[.54,.26,.92]]},
 profiles:{boost_plume:{speed:3.8,size:.095},nitro_plume:{speed:4.5,size:.112},boost_embers:{speed:3.3},nitro_embers:{speed:4}}
})
const windows={ boost:[[.24,1.09,'boost']],nitro:[[.34,2.51,'boost'],[.68,2.35,'nitro']]}
const ports={boost:['boost_left','boost_right'],nitro:['nitro_left','nitro_right']}
export function addExhaustClips(clips){
 for(const [name,clip] of Object.entries(clips)){
  const lanes=windows[name.split('.').at(-1)]
  if(!lanes)continue
  const events={}
  for(const [start,end,kind] of lanes)for(let i=0;start+i*.08<=end+.001;i++){
   const at=(start+i*.08).toFixed(2),burst=events[at]??=[]
   for(const locator of ports[kind]){
    burst.push({effect:kind+'_plume',locator})
    if(i%2===0)burst.push({effect:kind+'_embers',locator})
   }
  }
  clip.particle_effects=Object.fromEntries(Object.entries(events).sort(([a],[b])=>+a-+b))
 }
}

export function addExhaustLocators({id,bones},tree,uuid){
 const booster=bones.find(b=>b.name==='booster')
 if(booster){
  const [,y,z]=booster.pivot
  const outletX=Math.abs(bones.find(b=>b.name==='pod_left').pivot[0])+.5
  booster.locators={boost_left:[outletX,y,z+3.1],boost_right:[-outletX,y,z+3.1]}
  for(const bone of bones.filter(b=>b.name.startsWith('pod_'))){
   const [x,py,pz]=bone.pivot
   bone.locators={['nitro_'+bone.name.slice(4)]:[x,py,pz+2.6]}
  }
 }
 const group=(nodes,name)=>{
  for(const node of nodes)if(typeof node==='object'){
   if(node.name===name)return node
   const found=group(node.children??[],name);if(found)return found
  }
 }
 for(const {name,locators} of bones)for(const [locator,[x,y,z]] of Object.entries(locators??{})){
  const key=uuid(id+locator)
  group(tree.outliner,name).children.push(key)
  tree.elements.push({name:locator,uuid:key,type:'locator',position:[-x,y,z]})
 }
}

export function exhaustAnimator(name,clip,uuid){
 if(!clip.particle_effects)return {}
 return {effects:{name:'Effects',type:'effect',keyframes:Object.entries(clip.particle_effects).flatMap(([time,list])=>
  list.map(({effect,locator},i)=>({channel:'particle',time:+time,uuid:uuid(name+':particle:'+time+':'+i),interpolation:'linear',
   data_points:[{effect,locator,file:'',script:''}]})))}}
}

export function exhaustSprites(p,key,time,poseAt){
 const events=p.clips[key]?.particle_effects
 if(!events)return []
 const locators=Object.fromEntries(p.bones.flatMap(({name,locators})=>
  Object.entries(locators??{}).map(([port,xyz])=>[port,[name,xyz]])))
 const births=new Map()
 const origin=(port,birth)=>{
  const loc=locators[port];if(!loc)return null
  if(!births.has(birth))births.set(birth,transforms(p.bones,poseAt(key,birth)))
  const tf=births.get(birth)[loc[0]]
  return [tf(loc[1]),tf([0,0,1],true),tf([1,0,0],true),tf([0,1,0],true)]
 }
 return [...previewThrust(events,time,origin),...stockSprites(events,time,origin)]
}

export function exhaustPoints(p,poseAt){
 return Object.entries(p.clips).flatMap(([key,clip])=>!clip.particle_effects?[]:
  Array.from({length:Math.ceil(20*clip.animation_length)},(_,i)=>exhaustSprites(p,key,i/20,poseAt)).flat()
   .flatMap(({xyz,radius,stretch})=>[-1,1].flatMap(s=>[0,1,2].map(k=>xyz.map((v,j)=>v+(k===j?s*radius*stretch:0)))))
 )
}
