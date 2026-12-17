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
   let seed=177+Math.round(Number(key)*2000)+name.length*377
   const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   const dir=Array.from(fx.pre_effect_script.matchAll(/random\(([-.\d]+), ([-.\d]+)\)/g),([,lo,hi])=>Number(lo)+(hi-lo)*random())
   const tint=.4+.6*random()
   const rgb=[255,76.5,229.5].map(v=>Math.round(tint*v))
   events.push({xyz,rgb,dir,at,life:2+.45*random(),half:.8+.32*random()})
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
export function portalAt(type,t){
 const particles=[]
 for(const {xyz:[x,y,z],rgb,dir,at,life,half} of emissions(type)){
  const age=t-at
  if(age<0||age>=life)continue
  const u=age/life,offset=16*(1+u-2*u*u)
  particles.push({xyz:[x+dir[0]*offset,y+dir[1]*offset-16*u,z+dir[2]*offset],rgb,half:half*u*(2-u)})
 }
 return particles
}
export function drawPortal(particles,project,scale,im,zbuf){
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
    if(d>13||Math.min(Math.abs(u),Math.abs(v))>1.5)continue
    const light=d<4?1:.8
    for(let k=0;k<3;k++)data[idx*4+k]=Math.round(rgb[k]*light)
   }
 }
}
