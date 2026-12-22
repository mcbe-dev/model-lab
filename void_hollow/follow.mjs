// Loose parts that swing after their mount: antennas, pendants, lamps and flaps.
// {pendant:{arm:[0,-4,0],stiff:2.2,damp:.2,limit:18}}
//  arm    from the pivot to the weight, in units. It points up for a whip and down for a pendant.
//  stiff  swings per second. Heavy parts are slow.
//  damp   share of critical damping. Low values keep ringing.
//  limit  largest angle in degrees.
//  gain   strength of the push.
import {boneMatrices,apply} from './rig.mjs'
import {radians} from '../_build/sides.mjs'
const {PI,tanh}=Math
const hz=60,signs=radians([1,1,1]).map(Math.sign),degrees=180/PI
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const spec=part=>({stiff:3,damp:.22,limit:14,gain:1,...part})
const soften=(a,limit)=>a.map((v,i)=>limit*tanh(v*degrees/limit)*signs[i])
// Turning force of an acceleration on the weight at the end of the arm.
const torque=({arm,gain},push)=>{
 const size=arm.reduce((n,v)=>n+v*v,0)
 return cross(arm,push.map(v=>-v*gain)).map(v=>v/size)
}
// The angle a part leans to under a steady push, in units per second squared.
export function lean(part,push){
 const s=spec(part),w=2*PI*s.stiff
 return soften(torque(s,push).map(v=>v/w/w),s.limit)
}
// Drives a damped spring for every loose part with the acceleration of its mount.
// pose(t) gives the rig in seconds. The result maps a bone to its angles at time t. Loops run
// until they repeat. Single clips start at rest and settle before they end.
export function swing({bones,loose,length,loop=false,settle=.3,pose}){
 const n=Math.round(length*hz),passes=loop?Math.ceil(3/length)+1:1,out={}
 const at=loop?i=>((i%n)+n)%n/hz:i=>Math.min(length,Math.max(0,i/hz))
 const mats=Array.from({length:loop?n:n+3},(_,i)=>boneMatrices(bones,pose(at(loop?i:i-1))))
 for(const [name,part] of Object.entries(loose)){
  const bone=bones.find(b=>b.name===name)
  if(!bone?.parent)throw Error('A loose part needs a mount: '+name)
  const s=spec(part),w=2*PI*s.stiff,weight=bone.pivot.map((v,i)=>v+s.arm[i])
  const path=mats.map(m=>apply(m[bone.parent],weight)),pick=loop?i=>((i%n)+n)%n:i=>i+1
  let a=[0,0,0],v=[0,0,0],angles
  for(let pass=0;pass<passes;pass++){
   angles=[a]
   for(let i=0;i<n;i++){
    const [p,q,r]=[path[pick(i-1)],path[pick(i)],path[pick(i+1)]],m=mats[pick(i)][bone.parent]
    const pull=[0,1,2].map(j=>(r[j]-2*q[j]+p[j])*hz*hz)
    const turn=torque(s,[0,1,2].map(j=>m[j]*pull[0]+m[4+j]*pull[1]+m[8+j]*pull[2]))
    v=v.map((x,j)=>x+(turn[j]-w*w*a[j]-2*s.damp*w*x)/hz)
    a=a.map((x,j)=>x+v[j]/hz)
    angles.push(a)
   }
  }
  // Spread what is left between the first and the last frame of a loop.
  const gap=loop?angles[n].map((x,j)=>x-angles[0][j]):[0,0,0]
  out[name]=angles.map((x,i)=>{
   const rest=Math.min(1,(n-i)/hz/settle),fade=loop||!settle?1:rest*rest*(3-2*rest)
   return soften(x.map((v,j)=>v-gap[j]*i/n),s.limit).map(v=>v*fade)
  })
 }
 return (name,t)=>{
  const list=out[name],x=Math.min(n,Math.max(0,t*hz)),i=Math.min(n-1,Math.floor(x))
  return list[i].map((v,j)=>v+(list[i+1][j]-v)*(x-i))
 }
}
