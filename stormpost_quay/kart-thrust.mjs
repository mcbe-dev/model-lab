// A tint-matched voxel plume plus separate sparks, emitted only when the nozzles open.
import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
export const {thrustAlpha,thrustAssets,thrustAliases,previewThrust}=makeVoxelThrust({
 namespace:'stormpost',palette:{boost:[[1,.95,.7],[1,.64,.2],[.86,.27,.12]],nitro:[[.82,.99,1],[.32,.77,1],[.31,.46,.86]]}
})
const lanes={
 boost:[[.35,1.02,'boost',['boost_tail']]],
 nitro:[[.36,1.96,'boost',['boost_tail']],[.88,1.9,'nitro',['nitro_left','nitro_right']]]
}
const points=bones=>{
 const point=name=>bones.find(b=>b.name===name).pivot
 const [x,y,z]=point('flame_boost')
 const result={boost_tail:['booster',[x,y,z-.15]]}
 for(const side of ['left','right']){
  const [x,y,z]=point('flame_nitro_'+side)
  result['nitro_'+side]=['wing_'+side,[x,y,z+.15]]
 }
 return result
}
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
 const locators=points(p.bones)
 for(const [name,[parent,point]] of Object.entries(locators)){
  const bone=p.bones.find(b=>b.name===parent)
  ;(bone.locators??={})[name]=point
  const [x,y,z]=point,key=uuid(p.id+'-thrust-'+name)
  editor.elements.push({name,uuid:key,type:'locator',position:[-x,y,z]})
  groups[parent].children.push(key)
 }
 for(const [name,clip] of Object.entries(clips)){
  const key=name.split('.').at(-1)
  if(!lanes[key])continue
  const schedule=events(key)
  clip.particle_effects=schedule
  const animation=editor.animations.find(a=>a.name===name)
  animation.animators.effects={name:'Effects',type:'effect',keyframes:Object.entries(schedule).flatMap(([time,batch])=>batch.map(({effect,locator},i)=>({
   channel:'particle',time:+time,uuid:uuid(name+'-thrust-'+time+'-'+i),interpolation:'linear',
   data_points:[{effect,locator,file:'',script:''}]
  })))}
 }
 client.particle_effects={...client.particle_effects,...thrustAliases}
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
