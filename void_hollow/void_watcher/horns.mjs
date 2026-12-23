// Keep every satellite clear of the shell, the horns and the other satellites.
import {frame,composite,clips,duration} from './playback.mjs'
import {boneMatrices,cubeMatrix,mul,apply,cross,dot} from '../rigs/matrix.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const bones=JSON.parse(fs.readFileSync('RP/models/entity/void_watcher.geo.json'))['minecraft:geometry'][0].bones.slice(0,5)
const reach=c=>Math.hypot(...c.size)/2
function boxes(pose){
 const mats=boneMatrices(bones,pose)
 return bones.map(bone=>bone.cubes.map((cube,n)=>{
  const m=mul(mats[bone.name],cubeMatrix(cube)),mid=cube.origin.map((v,i)=>v+cube.size[i]/2)
  return {horn:bone.name==='core'&&n>=bone.cubes.length-6,center:apply(m,mid),half:cube.size.map(v=>v/2),far:reach(cube),axes:[0,1,2].map(i=>[m[i],m[4+i],m[8+i]])}
 }))
}
const radius=(b,n)=>b.axes.reduce((r,u,i)=>r+Math.abs(dot(n,u))*b.half[i],0)
function overlap(a,b){
 const delta=a.center.map((x,i)=>x-b.center[i])
 if(Math.hypot(...delta)>a.far+b.far)return false
 return [...a.axes,...b.axes,...a.axes.flatMap(u=>b.axes.map(v=>cross(u,v)))].every(n=>
  Math.hypot(...n)<1e-6||Math.abs(dot(delta,n))<radius(a,n)+radius(b,n))
}
const errors=[]
let frames=0
// On arrival they leave from inside the shell, so only the horns count until all four are out.
function test(pose,key,t,nested=false){
 const all=boxes(pose)
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  if(nested&&i)continue
  const first=nested?all[i].filter(b=>b.horn):all[i]
  if(first.some(a=>all[j].some(b=>overlap(a,b))))errors.push([key,t.toFixed(3),bones[i].name,bones[j].name])
 }
 frames++
}
for(const [key,clip] of Object.entries({...clips,sequence:{animation_length:duration}}))
 for(let i=0;i<=clip.animation_length*40;i++)test(frame(key,i/40),key,i/40,key==='summon'&&i<=70)
// Changes of state and blows at sixteen phases of the hover, and through the whole attack.
for(let k=0;k<16;k++)for(let i=0;i<=26;i+=2){
 const at=k/4,t=i/40
 for(const next of ['glide','attack','death'])test(composite(at+t,[[0,'idle'],[at,next]],[]),'idle to '+next,at)
 for(const next of ['idle','attack','death'])test(composite(at/2.5+t,[[0,'glide'],[at/2.5,next]],[]),'glide to '+next,at/2.5)
 test(composite(at+t,[[0,'idle']],[at]),'idle and hit',at)
 test(composite(at/2.5+t,[[0,'glide']],[at/2.5]),'glide and hit',at/2.5)
}
for(let k=0;k<=28;k++)for(let i=0;i<=26;i+=2){
 const at=1+k/10
 test(composite(at+i/40,[[0,'idle'],[1,'attack']],[at]),'attack and hit',k/10)
 test(composite(at+i/40,[[0,'idle'],[1,'attack'],[at,'death']],[]),'attack to death',k/10)
}
console.log('Satellite clearance',frames,'poses',errors.length,'collisions')
if(errors.length)for(const [key,list] of Object.entries(Object.groupBy(errors,x=>x[0]+' '+x[2]+' '+x[3])))console.log(key,list[0][1],list.at(-1)[1])
assert.equal(errors.length,0)
