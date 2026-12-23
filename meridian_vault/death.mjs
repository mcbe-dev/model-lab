import {radians} from '../_build/sides.mjs'
import {deaths as creatureDeaths} from './menagerie.mjs'
import {deaths as machineDeaths} from './machines.mjs'
import {deaths as kartDeaths} from './karts.mjs'
import {deaths as custodianDeaths} from './custodians.mjs'
const deaths={...creatureDeaths,...machineDeaths,...kartDeaths,...custodianDeaths}

// Each custodian runs down once and keeps its final pose until the entity is removed.
const {sin,cos,PI,min}=Math
export const lengths=Object.fromEntries(Object.entries(deaths).map(([id,[length]])=>[id,length]))

// The collection README lists these beside each clip length.
export const summaries=Object.fromEntries(Object.entries(deaths).map(([id,[,summary]])=>[id,summary]))

const corners=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>[x,y,z])))
function turner(rotation){
 const [a,b,c]=radians(rotation)
 return ([x,y,z])=>{
  ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
  ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
  return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
 }
}
// The same transform order as the offline renderer.
function lowest(bones,pose,include){
 const space={}
 let low=Infinity
 for(const b of bones){
  const {rotation=[0,0,0],position=[0,0,0]}=pose[b.name]??{}
  const turn=turner(rotation)
  space[b.name]=v=>{
   const w=turn(v.map((n,i)=>n-b.pivot[i])).map((n,i)=>n+b.pivot[i]+position[i])
   return b.parent?space[b.parent](w):w
  }
  if(!include(b.name))continue
  for(const cube of b.cubes){
   for(const corner of corners){
    const v=corner.map((k,i)=>k*(cube.size[i]/2+(cube.inflate??0)))
    const local=(cube.rotation?orientCube(cube.rotation,v):v).map((n,i)=>n+cube.origin[i]+cube.size[i]/2)
    low=min(low,space[b.name](local)[1])
   }
  }
 }
 return low
}
// Cube rotations follow the geometry file, so only the Y sign matches the animation file.
function orientCube(rotation,v){
 const [a,b,c]=rotation.map((n,i)=>n*(i===1?1:-1)*PI/180)
 let [x,y,z]=v
 ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
 ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
}

function poser(p,base){
 const pose={}
 for(const [name,channels] of Object.entries(base))pose[name]={rotation:[...channels.rotation??[0,0,0]],position:[...channels.position??[0,0,0]]}
 const channel=(name,key)=>(pose[name]??={rotation:[0,0,0],position:[0,0,0]})[key]
 return {
  pose,
  // Pitch raises the front, yaw turns to the left of the geometry and roll raises the +X side.
  turn(name,pitch=0,yaw=0,roll=0){[-pitch,yaw,-roll].forEach((v,i)=>{channel(name,'rotation')[i]+=v})},
  move(name,x=0,y=0,z=0){[x,y,z].forEach((v,i)=>{channel(name,'position')[i]+=v})},
  // Lower a root so its lowest corner reaches the floor by the given weight.
  land(weight=1,root='heart'){
   const low=lowest(p.bones,pose,name=>name!=='staff'===(root==='heart'))
   channel(root,'position')[1]-=low*weight
  }
 }
}

// Start from the first idle frame so the blend into the collapse stays short.
export function death(p,idle){
 const length=lengths[p.id],steps=Math.round(length*20),base={}
 for(const [name,channels] of Object.entries(idle.bones)){
  for(const key of ['rotation','position']){
   const first=channels[key]?.['0.00']
   if(Array.isArray(first))(base[name]??={})[key]=first
  }
 }
 const bones={},frames=[]
 for(let n=0;n<=steps;n++){
  const q=poser(p,base)
  deaths[p.id][2](q,n/steps)
  frames.push(q.pose)
 }
 for(const name of new Set(frames.flatMap(Object.keys))){
  for(const key of ['rotation','position']){
   const values=frames.map(f=>(f[name]?.[key]??[0,0,0]).map(v=>+v.toFixed(3)||0))
   if(values.every(v=>v.every(x=>x===0))&&!base[name]?.[key])continue
   ;(bones[name]??={})[key]=Object.fromEntries(values.map((v,n)=>[(n*length/steps).toFixed(2),v]))
  }
 }
 return {animation_length:length,loop:'hold_on_last_frame',bones}
}

// Death overrides every other state, including casts, and the event plays the whole clip before removal.
export const dying="!q.is_alive || q.property('modelling:dying')"
// Fatal damage starts the death event instead of killing the entity, so Bedrock never tips the body
// onto its side or removes it early. Health never reaches zero and a dying body ignores further damage.
export const sensor=[
 {on_damage:{filters:{all_of:[
  {test:'has_damage',value:'fatal'},
  {test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}]},
  event:'modelling:death'},deals_damage:'no'},
 {on_damage:{filters:{test:'bool_property',domain:'modelling:dying',value:true}},deals_damage:'no'}
]
const living={test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}
export function expire({id,files,states,clips}){
 for(const state of Object.values(states))state.transitions.unshift({death:dying})
 states.death={animations:['death'],blend_transition:.15,blend_via_shortest_path:true}
 const bp=files['BP/entities/'+id+'.json']['minecraft:entity']
 const casting=!!bp.component_groups
 const length=clips['animation.modelling.'+id+'.death'].animation_length
 const own=bp.components['minecraft:damage_sensor']?.triggers
 bp.components['minecraft:damage_sensor']={triggers:[...sensor,...own?[own].flat():[]]}
 if(!casting){
  // Wandering lives in a group so the death event can take it away.
  const roam={}
  for(const component of ['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around']){
   roam[component]=bp.components[component]
   delete bp.components[component]
  }
  bp.component_groups={'modelling:roam':roam}
  bp.events={'minecraft:entity_spawned':{add:{component_groups:['modelling:roam']}}}
 }
 // A late resume or anchor from the script cannot wake a dying caster.
 for(const key of ['minecraft:entity_spawned','modelling:resume','modelling:anchor']){
  const event=bp.events[key]
  if(event)bp.events[key]={sequence:[{filters:living,...event}]}
 }
 bp.description.properties={...bp.description.properties,'modelling:dying':{type:'bool',default:false,client_sync:true}}
 bp.component_groups={...bp.component_groups,
  'modelling:fading':{'minecraft:timer':{time:length+.5,looping:false,time_down_event:{event:'modelling:remove',target:'self'}},
   'minecraft:movement':{value:0},'minecraft:pushable':{is_pushable:false,is_pushable_by_piston:false}},
  'modelling:gone':{'minecraft:instant_despawn':{}}}
 bp.events={...bp.events,
  'modelling:death':{remove:{component_groups:casting?['modelling:roam','modelling:locked']:['modelling:roam']},add:{component_groups:['modelling:fading']},
   set_property:{...casting?{'modelling:cast':0}:{},'modelling:dying':true}},
  'modelling:remove':{add:{component_groups:['modelling:gone']}}}
}
