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
// Mojang Bedrock samples v1.21.90.3, d2c831e. The RP refers to built-ins only.
export const tireAliases = {
 tire_smoke:'minecraft:balloon_gas_particle', tire_dust:'minecraft:dust_plume',
 tire_spark:'minecraft:electric_spark_particle', tire_debris:'minecraft:basic_crit_particle'
}
const sparkScript=side=>'v.direction.x = '+side+'; v.direction.y = 0.35; v.direction.z = 1.0;'
const tireLanes = {
 finish:[[.19,1.35,.26,'tire_dust']], showoff:[[.28,1.75,.34,'tire_smoke']]
}
const driftLanes = [[.06,.99,.29,'tire_dust'],[1.04,1.96,.26,'tire_spark'],[2.04,2.93,.28,'tire_debris']]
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
 const marks=p.bones.filter(b=>/^wheel_rear(?:_|$)/.test(b.name))
 return Object.fromEntries(marks.map(({pivot:[x,y,z]})=>{
  const label=marks.length===1?'center':x>0?'left':'right'
  return ['tire_'+label,['heart',[marks.length===1?0:x,1.05,z+2.2]]]
 }))
}
export function tirePreviewEvents(key,locators){
 return schedule(key.startsWith('drift_')?driftLanes:tireLanes[key]??[],locators)
}
function lanesFor(p,key){return key==='showoff'&&p.kart!=='bike'?[]:tireLanes[key]??[]}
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
  const editorEvents=key.startsWith('drift_')?tirePreviewEvents(key,Object.keys(locators).filter(l=>l.startsWith('tire_'))):joined
  if(!Object.keys(editorEvents).length)continue
  if(Object.keys(joined).length)clip.particle_effects=Object.fromEntries(Object.entries(joined).sort(([a],[b])=>a-b))
  const animation=editor.animations.find(a=>a.name===name)
  animation.animators.effects={name:'Effects',type:'effect',keyframes:Object.entries(editorEvents).flatMap(([time,batch])=>batch.map(({effect,locator,pre_effect_script},i)=>({
   channel:'particle',time:+time,uuid:uuid(name+'-thrust-'+time+'-'+i),interpolation:'linear',
   data_points:[{effect,locator,file:'',script:pre_effect_script??''}]
  })))}
 }
 client.particle_effects={...client.particle_effects,...thrustAliases,...tireAliases}
 installTireController({id:p.id,locators:Object.keys(locators),client,files})
 Object.assign(files,thrustAssets())
}

// Stock puffs are fire-and-forget and remain in world space. A pair of states per
// synced stage restarts only the effect clock, never the steering/pose state.
export function installTireController({id,locators,client,files}){
 const fx='controller.animation.modelling.'+id+'.tire_fx'
 const ctrl=files['RP/animation_controllers/'+id+'.json'].animation_controllers
 const stage="math.abs(q.property('modelling:drift'))"
 const active="q.is_alive && !q.property('modelling:dying') && q.ground_speed > 0.08"
 const aliases=['tire_dust','tire_spark','tire_debris']
 const order=aliases.map((name,i)=>({[name+'_a']:active+' && '+stage+' == '+(i+1)}))
 ctrl[fx]={initial_state:'none',states:{none:{transitions:order}}}
 for(const [i,name] of aliases.entries()){
  const batch=schedule([[0,0,.2,name]],locators.filter(l=>l.startsWith('tire_')))['0.00']
  const length=[.42,.28,.27][i]
  for(const phase of ['a','b']){
   const next=name+'_'+(phase==='a'?'b':'a')
   ctrl[fx].states[name+'_'+phase]={
    on_entry:['v.tire_fx_at = q.life_time;'],
    particle_effects:batch.map(b=>({...b,bind_to_actor:false})),
    transitions:[{none:'!('+active+') || '+stage+' == 0'},...order.filter((_,j)=>j!==i),
      {[next]:'q.life_time - v.tire_fx_at >= '+length}]
   }
  }
 }
 client.animations.tire_fx=fx
 if(!client.scripts.animate.includes('tire_fx'))client.scripts.animate.push('tire_fx')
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
