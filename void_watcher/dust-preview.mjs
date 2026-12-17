import Wintersky from 'wintersky'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import {clips,route,hits,frame} from './playback.mjs'

// Wintersky computes the motion and Molang values. The offline renderer reads
// the actual PNG and composites billboards independently of browser image APIs.
const read=file=>JSON.parse(fs.readFileSync(file))
const geometry=read('RP/models/entity/void_watcher.geo.json')['minecraft:geometry'][0]
const locators=geometry.bones.find(b=>b.name==='core').locators
const sprite=PNG.sync.read(fs.readFileSync('RP/textures/particle/void_dust.png'))
const cache=new Map()
export function simulate(effect,seed){
 const key=effect+seed
 if(cache.has(key))return cache.get(key)
 const config=read('RP/particles/'+effect+'.particle.json')
 const scene=new Wintersky.Scene({fetchTexture:()=>null})
 scene.global_options.tick_rate=20
 const random=Math.random,oldImage=globalThis.Image
 let state=seed+79231
 const samples=[]
 try{
  globalThis.Image??=class {}
  Math.random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  const emitter=new Wintersky.Emitter(scene,config)
  emitter.start()
  for(let i=0;i<40&&emitter.particles.length;i++){
   samples.push(emitter.particles.map(p=>({
    xyz:p.position.toArray().map(k=>k*16),
    half:p.mesh.scale.x*16,alpha:p.mesh.geometry.attributes.clr.array[3]
   })))
   emitter.tick(false)
  }
 }finally{
  Math.random=random
  if(oldImage===undefined)delete globalThis.Image
  else globalThis.Image=oldImage
 }
 cache.set(key,samples)
 return samples
}
function batches(type){
 const events=[]
 function add(name,start,end=Infinity){
  for(const [key,fx] of Object.entries(clips[name].particle_effects)){
   const at=start+Number(key)
   if(at>=end)continue
   events.push({...fx,at,seed:Math.round(100*Number(key))+name.charCodeAt(0)*1000})
  }
 }
 if(type==='sequence'){
  route.forEach(([at,name],i)=>add(name,at,route[i+1]?.[0]))
  hits.forEach(at=>add('hit',at))
 }else add(type,0)
 if(['idle','sequence','attack'].includes(type))add('idle',-4,0)
 return events
}
export function dustAt(type,t){
 const particles=[]
 for(const {effect,at,seed,locator} of batches(type)){
  const age=Math.round((t-at)*20)
  if(age<0||age>=20)continue
  const group=simulate(effect,seed)[age]
  if(!group)continue
  const core=at<0?frame('idle',at+4).core:frame(type,at).core
  const [a,b,c]=core.rotation.map(v=>v*Math.PI/180)
  const z=locators[locator][2]*core.scale[0],x1=z*Math.cos(a)*Math.sin(b),y1=-z*Math.sin(a)
  const offset=[x1*Math.cos(c)-y1*Math.sin(c),x1*Math.sin(c)+y1*Math.cos(c),z*Math.cos(a)*Math.cos(b)]
  for(const p of group)particles.push({...p,xyz:p.xyz.map((k,i)=>k+core.position[i]+offset[i])})
 }
 return particles
}
export function drawDust(particles,project,scale,im,zbuf){
 const {width:w,height:h,data}=im
 const dots=particles.map(p=>({...p,point:project(p.xyz)})).sort((a,b)=>a.point[2]-b.point[2])
 for(const {point:[cx,cy,z],alpha,half} of dots){
  const r=half*scale
  if(!(r>0&&alpha>0))continue
  for(let y=Math.max(0,Math.floor(cy-r));y<Math.min(h,cy+r);y++)
   for(let x=Math.max(0,Math.floor(cx-r));x<Math.min(w,cx+r);x++){
    const idx=y*w+x
    if(zbuf[idx]>z)continue
    const u=Math.floor((x+.5-cx+r)*4/r),v=Math.floor((y+.5-cy+r)*4/r)
    if(u<0||u>=8||v<0||v>=8)continue
    const p=(v*8+u)*4,mix=sprite.data[p+3]*alpha/255
    for(let k=0;k<3;k++)data[idx*4+k]=Math.round(data[idx*4+k]*(1-mix)+sprite.data[p+k]*mix)
   }
 }
}
