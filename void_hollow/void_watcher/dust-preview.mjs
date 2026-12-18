import fs from 'node:fs'
import {clips,route,hits,frame} from './playback.mjs'

import {vanillaDust} from './vanilla-source.mjs'
const {emit,draw}=await vanillaDust()
export const drawDust=draw
const model=JSON.parse(fs.readFileSync('RP/models/entity/void_watcher.geo.json'))['minecraft:geometry'][0]
const locators=model.bones.find(b=>b.name==='core').locators
const batches=new Map()
function emissions(type){
 if(batches.has(type))return batches.get(type)
 const events=[]
 function add(name,start,end=Infinity){
  for(const [key,list] of Object.entries(clips[name].particle_effects))for(const fx of [].concat(list)){
   if(!locators[fx.locator])continue
   const at=start+Number(key)
   if(at>=end)continue
   const pose=at<0?frame(name,Number(key)).core:frame(type,at).core
   const [a,b,c]=pose.rotation.map(v=>v*Math.PI/180)
   const {sin,cos}=Math
   let [x,y,z]=locators[fx.locator].map((n,i)=>(n-(i===1?18:0))*pose.scale[0])
   ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
   ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
   const xyz=[x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z].map((v,i)=>v+pose.position[i])
   const seed=(Math.round(Number(key)*1000)+name.length*3571)*2654435761
   events.push({at,particle:emit(xyz,fx.pre_effect_script,seed)})
  }
 }
 if(type==='sequence'){
  route.forEach(([at,name],i)=>add(name,at,route[i+1]?.[0]))
  hits.forEach(at=>add('hit',at))
 }else add(type,0)
 if(type==='glide')add(type,-clips[type].animation_length,0)
 else if(type!=='summon')add('idle',-4,0)
 batches.set(type,events)
 return events
}
export function dustAt(type,t){
 const particles=[]
 for(const {at,particle} of emissions(type)){
  const p=particle.at(t-at)
  if(p)particles.push(p)
 }
 return particles
}
