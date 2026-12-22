// Pose review for the dock and quay creatures: floor contact, foot slip and parts that run into each other.
import {frame,rigOf,lowest} from './motion.mjs'
import {matrix,apply} from './kit.mjs'
import {corners} from '../../_build/depth.mjs'
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const product=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j]))
// The pose of an exported clip at one key, in the kit's angles.
export function poseAt(clip,time){
 const read=(track,rest)=>track?.[time]??track?.[Object.keys(track).at(-1)]??rest
 return Object.fromEntries(Object.entries(clip.bones).map(([n,b])=>{
  const [a,y,c]=read(b.rotation,[0,0,0])
  return [n,{rotation:[-a,y,-c],position:read(b.position,[0,0,0]),scale:read(b.scale,[1,1,1])}]
 }))
}
export const keysOf=clip=>Array.from({length:Math.round(clip.animation_length*20)+1},(_,i)=>(i/20).toFixed(2))
function solids(rig,pose,names){
 return names.map(name=>{
  const f=frame(rig,pose,name)
  return rig[name].cubes.map(cube=>{
   const mid=cube.origin.map((v,i)=>v+cube.size[i]/2),own=matrix((cube.rotation??[0,0,0]).map((v,i)=>i===1?v:-v))
   const turn=product(f.turn,own),len=[0,1,2].map(i=>Math.hypot(...turn.map(r=>r[i])))
   return {center:apply(f.turn,mid).map((v,i)=>v+f.shift[i]),axes:[0,1,2].map(i=>turn.map(r=>r[i]/len[i])),half:cube.size.map((v,i)=>(v/2+(cube.inflate??0))*len[i])}
  })
 })
}
// How far two boxes must move apart to stop touching. Zero when they already do.
function depth(a,b){
 const d=a.center.map((v,i)=>v-b.center[i])
 if(Math.hypot(...d)>=Math.hypot(...a.half)+Math.hypot(...b.half))return 0
 let least=Infinity
 for(const axis of [...a.axes,...b.axes,...a.axes.flatMap(m=>b.axes.map(n=>cross(m,n)))]){
  const len=Math.hypot(...axis)
  if(len<1e-6)continue
  const span=s=>s.half.reduce((sum,h,i)=>sum+h*Math.abs(dot(s.axes[i],axis)),0)
  const over=(span(a)+span(b)-Math.abs(dot(d,axis)))/len
  if(over<=0)return 0
  least=Math.min(least,over)
 }
 return least
}
const between=(A,B)=>{let most=0;for(const a of A)for(const b of B)most=Math.max(most,depth(a,b));return most}
// {clip:{low,high,lands,pairs:[[bones,extra depth,time]],slip,stretch}}
export function measure(p,clips){
 const rig=rigOf(p),names=p.bones.filter(b=>b.cubes.length&&!b.name.startsWith('blink')).map(b=>b.name)
 const pairs=names.flatMap((a,i)=>names.slice(i+1).map((b,j)=>[i,i+1+j])),rest=solids(rig,{},names)
 const base=pairs.map(([i,j])=>between(rest[i],rest[j])),report={}
 const feet=p.bones.filter(b=>/^leg_/.test(b.name)).map(b=>{
  const inside=c=>c&&(c.name===b.name||inside(rig[c.parent]))
  return {name:b.name,chain:p.bones.filter(inside).map(c=>c.name)}
 })
 const knees=p.bones.filter(b=>/^(leg|shin)_/.test(b.name))
 for(const [full,clip] of Object.entries(clips)){
  const name=full.split('.').at(-1),worst=new Map(),floor=[],tracks=feet.map(()=>[])
  let stretch=0
  for(const time of keysOf(clip)){
   const pose=poseAt(clip,time),now=solids(rig,pose,names)
   floor.push(lowest(rig,pose))
   pairs.forEach(([i,j],k)=>{
    const extra=between(now[i],now[j])-base[k],key=names[i]+' + '+names[j]
    if(extra>(worst.get(key)?.[0]??.6))worst.set(key,[extra,time])
   })
   for(const b of knees)stretch=Math.max(stretch,Math.hypot(...pose[b.name]?.position??[0,0,0]))
   feet.forEach(({chain},k)=>{
    const points=chain.flatMap(n=>{const f=frame(rig,pose,n);return rig[n].cubes.flatMap(corners).map(v=>apply(f.turn,v).map((c,i)=>c+f.shift[i]))})
    const low=Math.min(...points.map(v=>v[1])),sole=points.filter(v=>v[1]<low+.6)
    tracks[k].push([low,sole.reduce((s,v)=>s+v[2],0)/sole.length,sole.reduce((s,v)=>s+v[0],0)/sole.length])
   })
  }
  // While a foot is down it should drift backwards at one speed when walking, and stay put otherwise.
  const speeds=tracks.flatMap(t=>t.slice(1).map((v,i)=>[v,t[i]]).filter(([v,w])=>v[0]<.12&&w[0]<.12).map(([v,w])=>v[1]-w[1])).sort((a,b)=>a-b)
  const mid=name==='walk'?speeds[speeds.length>>1]??0:0
  report[name]={low:Math.min(...floor),high:Math.max(...floor),lands:floor.at(-1),stretch,speed:mid*20,
   slip:speeds.length?Math.max(...speeds.map(v=>Math.abs(v-mid))):0,
   pairs:[...worst].map(([k,[v,t]])=>[k,v,t]).sort((a,b)=>b[1]-a[1])}
 }
 return report
}
