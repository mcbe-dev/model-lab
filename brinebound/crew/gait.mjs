// Legs solved from the floor up. Write the body's tracks first. plant() reads them back and turns the joints of a
// leg until its foot sits on the given spot, so a planted foot never slides, sinks or lifts while the body moves.
//
// A leg lists its joints from the hip down with the axes each may turn on, and optionally the parts below. A sign
// after an axis lets it turn one way only, so x- is a knee that folds the shin back and x+ is a hock or an elbow.
//  foot   a bone below the last joint that keeps its own angle to the floor, such as a boot. Without one the
//         tip of the last joint is placed instead, as for a claw or a flipper.
//  tip    the contact point in model pixels. Defaults to the middle of the lowest corners of the last bone.
//  guess  starting angles, such as {shin_l:[-20,0,0]}, or a function of time that returns them.
//  at     the clip fraction at which the foot lands in a walk.
// For example {joints:{thigh_l:'xz',shin_l:'x-'},foot:'boot_l',guess:{shin_l:[-20,0,0]},at:.5}.
import {corners} from '../../_build/depth.mjs'
import {clamp,ease,bone} from './curves.mjs'
const {sin,cos,atan2,asin,hypot,min,max,abs,PI}=Math,rad=PI/180
const plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i])
export const apply=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2])
export const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
export const times=(a,b)=>flip(flip(b).map(c=>apply(a,c)))
// Rows of a rotation in degrees. Bones turn about X, then Y, then Z, with the signs motion keys use.
export function matrix([x,y,z]){
 const [sa,ca,sb,cb,sc,cc]=[x,y,z].flatMap(v=>[sin(v*rad),cos(v*rad)])
 return [[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa],[sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa],[-sb,cb*sa,cb*ca]]
}
export const angles=m=>[atan2(m[2][1],m[2][2]),asin(clamp(-m[2][0],-1,1)),atan2(m[1][0],m[0][0])].map(v=>v/rad)
const join=({m,t},{pivot},turn,move=[0,0,0])=>{
 const r=matrix(turn)
 return {m:times(m,r),t:plus(t,apply(m,minus(plus(pivot,move),apply(r,pivot))))}
}
const world=({m,t},v)=>plus(t,apply(m,v))
// Where a bone stands at key i, from the tracks written so far.
export function frame(k,p,name,i){
 if(!name)return {m:matrix([0,0,0]),t:[0,0,0]}
 const b=bone(p,name),track=k.bones[name]??{},key=(i/20).toFixed(2),[x,y,z]=track.rotation?.[key]??[0,0,0]
 return join(frame(k,p,b.parent,i),b,[-x,y,-z],track.position?.[key])
}
// Every corner of a bone and the bones it carries, and the middle of its toe and heel edges on the floor.
function sole(p,name){
 const own=new Set([name])
 for(const b of p.bones)if(own.has(b.parent))own.add(b.name)
 const all=p.bones.filter(b=>own.has(b.name)).flatMap(b=>b.cubes.flatMap(corners))
 const low=min(...all.map(c=>c[1])),touch=all.filter(c=>c[1]<low+.6),edge=(i,pick)=>pick(...touch.map(c=>c[i]))
 const x=(edge(0,min)+edge(0,max))/2
 return {all,toe:[x,low,edge(2,min)],heel:[x,low,edge(2,max)]}
}
// Damped least squares over the free angles. Starting at the guess, it takes the smallest turn that brings the
// point to the goal and stops at full stretch when the goal is out of reach.
function reach(root,chain,free,pose,point,goal){
 const tip=()=>world(chain.reduce((f,b)=>join(f,b,pose[b.name],b.move),root),point)
 for(let n=0;n<60;n++){
  const at=tip(),e=minus(goal,at)
  if(hypot(...e)<.002)break
  const J=free.map(([name,axis])=>{
   pose[name][axis]+=.01
   const d=minus(tip(),at).map(v=>v*100)
   pose[name][axis]-=.01
   return d
  })
  const A=[0,1,2].map(r=>[0,1,2].map(c=>J.reduce((s,j)=>s+j[r]*j[c],r===c?2e-4:0)))
  const [[a,b,c],[d,f,g],[h,l,o]]=A,det=a*(f*o-g*l)-b*(d*o-g*h)+c*(d*l-f*h)
  const y=[[f*o-g*l,c*l-b*o,b*g-c*f],[g*h-d*o,a*o-c*h,c*d-a*g],[d*l-f*h,b*h-a*l,a*f-b*d]].map(r=>(r[0]*e[0]+r[1]*e[1]+r[2]*e[2])/det)
  const turn=J.map(j=>j[0]*y[0]+j[1]*y[1]+j[2]*y[2]),most=max(...turn.map(abs)),slow=most>12?12/most:1
  free.forEach(([name,axis,sign],i)=>{
   const v=pose[name][axis]+turn[i]*slow
   pose[name][axis]=sign?sign*max(0,sign*v):v
  })
 }
}
// Places the foot. spot(t) gives x and z, its shift from the rest spot, y, the height of its lowest corner, and
// pitch and yaw, its angles to the floor. A raised toe turns about the heel and a raised heel about the toe.
export function plant(k,p,leg,spot=()=>({})){
 const names=Object.keys(leg.joints),chain=names.map(name=>({...bone(p,name),name}))
 const last=leg.foot??names.at(-1),{all,toe,heel}=sole(p,last),foot=bone(p,last)
 const free=names.flatMap(name=>[...leg.joints[name].matchAll(/([xyz])([+-]?)/g)].map(([,c,sign])=>[name,'xyz'.indexOf(c),sign&&+(sign+1)]))
 const keys=Array.from({length:k.ticks+1},(_,i)=>{
  const t=i/k.ticks,{x=0,y=0,z=0,pitch=0,yaw=0}=spot(t),guess=typeof leg.guess==='function'?leg.guess(t):leg.guess
  const pose=Object.fromEntries(names.map(name=>[name,[...guess?.[name]??[0,0,0]]])),root=frame(k,p,chain[0].parent,i)
  for(const b of chain)b.move=k.bones[b.name]?.position?.[(i/20).toFixed(2)]
  if(leg.foot){
   const turn=matrix([pitch,yaw,0]),contact=leg.tip??(pitch<0?toe:heel),arm=apply(turn,minus(contact,foot.pivot))
   const low=min(...all.map(c=>apply(turn,minus(c,foot.pivot))[1]))
   reach(root,chain,free,pose,foot.pivot,[contact[0]+x-arm[0],y-low,contact[2]+z-arm[2]])
   const {m}=chain.reduce((f,b)=>join(f,b,pose[b.name],b.move),root)
   pose[last]=angles(times(flip(m),turn))
  }else{
   const tip=leg.tip??[toe[0],toe[1],(toe[2]+heel[2])/2],goal=[tip[0]+x,y+(leg.tip?tip[1]-toe[1]:0),tip[2]+z]
   // The tilt of the tip decides which corner is lowest, so the height settles in a few passes.
   for(let pass=0;pass<6;pass++){
    reach(root,chain,free,pose,tip,goal)
    const end=chain.reduce((f,b)=>join(f,b,pose[b.name],b.move),root),gap=y-min(...all.map(c=>world(end,c)[1]))
    if(abs(gap)<.004)break
    goal[1]+=gap
   }
  }
  return pose
 })
 for(const name of leg.foot?[...names,last]:names)k(name,t=>keys[Math.round(t*k.ticks)][name])
}
// Keeps feet on their rest spots while the body breathes, leans or shakes. spot(t,leg) may move them.
export const stand=(k,p,legs,spot=()=>({}))=>legs.forEach(leg=>plant(k,p,leg,t=>spot(t,leg)))
// One foot through a stride that starts as it lands. On the floor it moves back at one constant speed, flattens
// from the heel and peels off over the toe. In the air it folds, swings forward and meets the floor at its speed.
//  reach  distance covered while planted      duty  part of the cycle on the floor     lift   clearance in the air
//  toe    raised toe before landing           peel  raised heel before lifting off     shift  middle of the stance
export function step(t,{reach,duty=.6,lift=3,toe=10,peel=22,shift=0}){
 const u=((t%1)+1)%1
 if(u<duty){
  const v=u/duty
  return {planted:true,y:0,z:shift+reach*(v-.5),pitch:toe*(1-ease(v/.18))-peel*ease((v-.7)/.3)}
 }
 const v=(u-duty)/(1-duty),drag=reach*(1-duty)/duty
 return {planted:false,y:lift*sin(PI*v**.85)**1.25,z:shift+reach*(.5-v*v*(3-2*v))+drag*v*(1-v)*(1-2*v),
  pitch:toe*ease((v-.45)/.55)-peel*(1-ease(v/.55))}
}
// Walks the legs through one cycle per clip. A leg may override the gait. Swing the body first.
export const stride=(k,p,legs,gait)=>stand(k,p,legs,(t,leg)=>step(t-(leg.at??0),{...gait,...leg}))
// Ground speed of a stride in pixels per second, for the pace a creature module exports. The game then plays the
// walk by distance covered, so the feet hold the floor at any speed.
export const speed=(ticks,{reach,duty=.6})=>+(20*reach/(ticks*duty)).toFixed(3)
