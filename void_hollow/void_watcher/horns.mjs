import {frame,clips,duration} from './playback.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const bones=JSON.parse(fs.readFileSync('RP/models/entity/void_watcher.geo.json'))['minecraft:geometry'][0].bones
const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0)
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
function box({name,pivot},cube,pose){
 const {rotation,position}=pose[name]
 const [a,b,c]=rotation.map(x=>x*Math.PI/180),{sin,cos}=Math
 function turn([x,y,z]){
  ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
  ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
  return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
 }
 const axes=[[1,0,0],[0,1,0],[0,0,1]].map(turn)
 const center=turn(cube.origin.map((x,i)=>x+cube.size[i]/2-pivot[i])).map((x,i)=>x+position[i]+pivot[i])
 const radius=n=>axes.reduce((r,u,i)=>r+Math.abs(dot(n,u))*cube.size[i]/2,0)
 return {center,axes,radius}
}
function overlap(a,b){
 const delta=a.center.map((x,i)=>x-b.center[i])
 return [...a.axes,...b.axes,...a.axes.flatMap(u=>b.axes.map(v=>cross(u,v)))].every(n=>
  Math.hypot(...n)<1e-6||Math.abs(dot(delta,n))<a.radius(n)+b.radius(n))
}
const errors=[]
let frames=0
for(const [key,clip] of Object.entries({...clips,sequence:{animation_length:duration}})){
 for(let i=0;i<clip.animation_length*40;i++){
  const pose=frame(key,i/40)
  const horns=bones[0].cubes.slice(1).map(c=>box(bones[0],c,pose))
  for(const b of bones.slice(1,5)){
   const moon=box(b,b.cubes[0],pose)
   if(horns.some(h=>overlap(h,moon)))errors.push([key,i/40,b.name])
  }
  frames++
 }
}
console.log('Horn clearance',frames,'frames',errors.length,'collisions')
if(errors.length)for(const [key,list] of Object.entries(Object.groupBy(errors,x=>x[0]+x[2])))console.log(key,list[0][1],list.at(-1)[1])
assert.equal(errors.length,0)
