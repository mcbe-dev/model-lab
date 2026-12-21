// A tint-matched voxel plume plus separate sparks, emitted only when the nozzles open.
import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
export const {thrustAlpha,thrustAssets,thrustAliases,previewThrust}=makeVoxelThrust({
 namespace:'meridian',palette:{boost:[[.55,1,.9],[.08,.8,.62],[.15,.45,.48]],nitro:[[.95,.98,1],[.36,.72,1],[.34,.38,.93]]}
})
const lanes={
 boost:[[.34,.97,'boost',['boost_tail']]],
 nitro:[[.37,1.71,'boost',['boost_tail']],[.96,1.76,'nitro',['nitro_l','nitro_r']]],
 finish:[[.55,.55,'boost',['boost_tail']],[.93,.93,'boost',['boost_tail']],[1.3,1.3,'boost',['boost_tail']]]
}
const points=bones=>{
 const point=name=>bones.find(b=>b.name===name).pivot
 const boost=point('booster'),legacy=point('flame')
 const result={boost_tail:['booster',[boost[0],boost[1],2*boost[2]-legacy[2]+.45]]}
 for(const side of ['l','r']){
  const [x,y,z]=point('tank_'+side)
  result['nitro_'+side]=['tank_'+side,[x,y,z+2.15]]
 }
 return result
}
// Mojang Bedrock samples v1.21.90.3, d2c831e. The RP refers to built-ins only.
export const tireAliases = {
 tire_smoke:'minecraft:balloon_gas_particle', tire_dust:'minecraft:dust_plume',
 tire_spark:'minecraft:electric_spark_particle', tire_debris:'minecraft:basic_crit_particle'
}
const sparkScript=side=>'v.direction.x = '+side+'; v.direction.y = 0.35; v.direction.z = 1.0;'
const tireLanes = {
 start:[[1.67,2.18,.24,'tire_dust']], slip:[[.15,1.16,.29,'tire_dust']],
 spin:[[.18,1.01,.30,'tire_dust']], death:[[.24,.59,.35,'tire_smoke']],
 drift_left:[[.08,2.85,.38,'tire_dust'],[.97,1.80,.23,'tire_spark'],[1.96,2.94,.25,'tire_debris']]
}
tireLanes.drift_right=tireLanes.drift_left
function schedule(lanes,locators){
 const frames={}
 for(const [start,end,step,kind] of lanes)for(let i=0;start+i*step<=end+.001;i++){
  const at=(start+i*step).toFixed(2), list=frames[at]??=[]
  for(const locator of locators){
   const side=locator.endsWith('left')?.55:locator.endsWith('right')?-.55:0
   list.push({effect:kind,locator,.../spark|debris|smoke/.test(kind)?{pre_effect_script:sparkScript(side)}:{}})
  }
 }
 return frames
}
function tirePoints(p){
 let marks=p.bones.filter(b=>/^smoke_[lr]$/.test(b.name))
 if(p.kart.bike)marks=[marks[0]]
 return Object.fromEntries(marks.map(({pivot:[x,y,z]})=>{
  const label=marks.length===1?'center':x>0?'left':'right'
  return ['tire_'+label,['heart',[marks.length===1?0:x,1.05,z+2.1]]]
 }))
}
export function tirePreviewEvents(key,locators){
 return schedule(tireLanes[key]??[],locators)
}
function lanesFor(p,key){return tireLanes[key]??[]}
function events(key){
 const frames={}
 for(const [start,end,kind,locators] of lanes[key]??[]){
  for(let i=0;start+i*.08<=end+.001;i++){
   const time=(start+i*.08).toFixed(2),frame=frames[time]??=[]
   for(const locator of locators){
    frame.push({effect:kind+'_plume',locator})
    if(i%2===0)frame.push({effect:kind+'_embers',locator})
   }
  }
 }
 return Object.fromEntries(Object.entries(frames).sort(([a],[b])=>a-b))
}
export function installThrust({p,files,clips,editor,groups,uuid,client}){
 const locators={...points(p.bones),...tirePoints(p)}
 for(const [name,[parent,point]] of Object.entries(locators)){
  const bone=p.bones.find(b=>b.name===parent)
  ;(bone.locators??={})[name]=point
  const [x,y,z]=point,key=uuid(p.id+'-thrust-'+name)
  editor.elements.push({name,uuid:key,type:'locator',position:[-x,y,z]})
  groups[parent].children.push(key)
 }
 for(const [name,clip] of Object.entries(clips)){
  const key=name.split('.').at(-1)
  const ground=schedule(lanesFor(p,key),Object.keys(locators).filter(l=>l.startsWith('tire_')))
  const exhaust=events(key), joined={...ground,...exhaust}
  if(!Object.keys(joined).length)continue
  clip.particle_effects=Object.fromEntries(Object.entries(joined).sort(([a],[b])=>a-b))
  const animation=editor.animations.find(a=>a.name===name)
  animation.animators.effects={name:'Effects',type:'effect',keyframes:Object.entries(clip.particle_effects).flatMap(([time,batch])=>batch.map(({effect,locator,pre_effect_script},i)=>({
   channel:'particle',time:+time,uuid:uuid(name+'-thrust-'+time+'-'+i),interpolation:'linear',
   data_points:[{effect,locator,file:'',script:pre_effect_script??''}]
  })))}
 }
 client.particle_effects={...client.particle_effects,...thrustAliases,...tireAliases}
 Object.assign(files,thrustAssets())
}
// Use the pre-allocated atlas but drop the old boxed flame cubes from both exports.
// Empty joint pivots remain as source references for positioning each nozzle.
export function stripMesh(p,editor,groups,pattern){
 const hidden=new Set()
 for(const bone of p.bones)if(pattern.test(bone.name)){
  bone.cubes=[]
  for(const id of groups[bone.name].children)if(typeof id==='string')hidden.add(id)
  groups[bone.name].children.length=0
 }
 for(let i=editor.elements.length-1;i>=0;i--)
  if(hidden.has(editor.elements[i].uuid))editor.elements.splice(i,1)
}
