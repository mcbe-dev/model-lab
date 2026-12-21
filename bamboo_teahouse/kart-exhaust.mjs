import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
import {transforms} from './rig.mjs'
import {stockSprites} from './stock-smoke.mjs'

// Palette fractions match the pack's existing ceramics or furnace enamel.
export const {thrustAssets,thrustAliases,thrustAlpha,previewThrust}=makeVoxelThrust({
 namespace:'bamboo_teahouse',palette:{boost:[[1,.95,.7],[1,.57,.18],[.94,.28,.11]],nitro:[[.94,1,.72],[.33,.84,.56],[.09,.52,.38]]},
 profiles:{boost_plume:{speed:4.05,size:.10},nitro_plume:{speed:4.8,size:.14},boost_embers:{speed:3.6},nitro_embers:{speed:4.3}}
})
const windows={ boost:[[.36,1.16,'boost']],nitro:[[.36,2.37,'boost'],[.72,2.36,'nitro']],show_off:[[2.30,2.41,'boost']]}
const ports={boost:['boost_left','boost_right'],nitro:['nitro_tail']}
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
  const [x]=booster.pivot
  booster.locators={boost_left:[x+1.5,y,z+2.65],boost_right:[x-1.5,y,z+2.65]}
  const core=bones.find(b=>b.name==='nitro')
  core.locators={nitro_tail:[x,y,z+3.6]}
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
