import fs from 'node:fs'
import {clips,route,hits,frame} from './playback.mjs'

// Offline position and tint preview only. Bedrock supplies its own sprites,
// block lighting, collisions and random lifetime. No vanilla assets are bundled.
const model=JSON.parse(fs.readFileSync('RP/models/entity/void_watcher.geo.json'))['minecraft:geometry'][0]
const locators=model.bones.find(b=>b.name==='core').locators
const batches=new Map()
function emissions(type){
 if(batches.has(type))return batches.get(type)
 const events=[]
 function add(name,start,end=Infinity){
  for(const [key,fx] of Object.entries(clips[name].particle_effects)){
   const at=start+Number(key)
   if(at>=end)continue
   const pose=at<0?frame('idle',at+4).core:frame(type,at).core
   const [a,b,c]=pose.rotation.map(v=>v*Math.PI/180)
   const {sin,cos}=Math
   let [x,y,z]=locators[fx.locator].map((n,i)=>(n-(i===1?18:0))*pose.scale[0])
   ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
   ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
   const xyz=[x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z].map((v,i)=>v+pose.position[i])
   const rgb=Array.from(fx.pre_effect_script.matchAll(/= ([\d.]+)/g),m=>Math.round(Number(m[1])*255))
   const seed=Math.round(Number(key)*20)+name.length
   const life=1.44/(.2+.8*((seed*37)%101)/101)
   events.push({xyz,rgb,at,life,half:1.2+1.2*((seed*41)%103)/103})
  }
 }
 if(type==='sequence'){
  route.forEach(([at,name],i)=>add(name,at,route[i+1]?.[0]))
  hits.forEach(at=>add('hit',at))
 }else add(type,0)
 if(['idle','sequence','attack','hit','death'].includes(type))add('idle',-4,0)
 batches.set(type,events)
 return events
}
export function dustAt(type,t){
 const particles=[]
 for(const {xyz:[x,y,z],rgb,at,life,half} of emissions(type)){
  const age=t-at
  if(age<0||age>=life)continue
  particles.push({xyz:[x,y-8*age*age,z],rgb,half:half*(1-.8*age/life)})
 }
 return particles
}
export function drawDust(particles,project,scale,im,zbuf){
 const {width:w,height:h,data}=im
 const dots=particles.map(p=>({...p,point:project(p.xyz)})).sort((a,b)=>a.point[2]-b.point[2])
 for(const {point:[cx,cy,z],rgb,half} of dots){
  const r=half*scale
  for(let y=Math.max(0,Math.floor(cy-r));y<Math.min(h,cy+r);y++)
   for(let x=Math.max(0,Math.floor(cx-r));x<Math.min(w,cx+r);x++){
    const idx=y*w+x
    if(zbuf[idx]>z)continue
    const u=Math.floor((x+.5-cx+r)*4/r)-3.5,v=Math.floor((y+.5-cy+r)*4/r)-3.5
    const d=u*u+v*v
    if(d>12)continue
    const light=d<4?1:.8
    for(let k=0;k<3;k++)data[idx*4+k]=Math.round(rgb[k]*light)
   }
 }
}
