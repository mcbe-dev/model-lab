// Forward and inverse kinematics for the custodians: planted feet, reaching hands and parts that lag behind.
// Rotations follow the exported order X, then Y, then Z. X and Z turn against the axes of the geometry file.
import {poser as plain} from './kit.mjs'
const {sin,cos,PI,max,min,abs,hypot,sqrt,atan2,asin,acos,sign}=Math
const RAD=PI/180
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
export const scale=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const norm=a=>hypot(...a)
export const unit=a=>scale(a,1/(norm(a)||1))
export const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
// Matrices are three rows.
const apply=(m,v)=>[dot(m[0],v),dot(m[1],v),dot(m[2],v)]
const flip=m=>[0,1,2].map(i=>[m[0][i],m[1][i],m[2][i]])
const times=(a,b)=>{const t=flip(b);return a.map(r=>[dot(r,t[0]),dot(r,t[1]),dot(r,t[2])])}
export function matrix([p,y,r]=[0,0,0]){
 const a=-p*RAD,b=y*RAD,c=-r*RAD,sa=sin(a),ca=cos(a),sb=sin(b),cb=cos(b),sc=sin(c),cc=cos(c)
 return [[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa],[sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa],[-sb,cb*sa,cb*ca]]
}
export function angles(m){
 const b=asin(max(-1,min(1,-m[2][0])))
 return [-atan2(m[2][1],m[2][2])/RAD,b/RAD,-atan2(m[1][0],m[0][0])/RAD]
}
// The rotation that carries one orthonormal pair onto another.
function carry(e,n,e2,n2){
 const from=[e,n,cross(e,n)],to=[e2,n2,cross(e2,n2)]
 return times(flip(to),from)
}
// The smallest rotation from one direction to another.
function swing(a,b){
 const u=unit(a),v=unit(b),axis=cross(u,v),s=norm(axis),c=dot(u,v)
 if(s<1e-9)return [[1,0,0],[0,1,0],[0,0,1]]
 const n=scale(axis,1/s)
 return carry(u,n,v,n)
}
// World frame of a bone: v => m·(v - pivot)·size + at.
export function frame(p,pose,name){
 const b=p.joints?.[name]??p.bones.find(b=>b.name===name)
 const own=pose[name]??{},at=add(b.pivot,own.position??[0,0,0]),m=matrix(own.rotation),size=own.scale??[1,1,1]
 if(!b.parent)return {m,at,size,pivot:b.pivot}
 const up=frame(p,pose,b.parent)
 return {m:times(up.m,m),at:point(up,at),size:size.map((v,i)=>v*up.size[i]),pivot:b.pivot}
}
export const point=(f,v)=>add(apply(f.m,sub(v,f.pivot).map((n,i)=>n*f.size[i])),f.at)
const local=(f,v)=>add(apply(flip(f.m),sub(v,f.at)),f.pivot)
const still={m:[[1,0,0],[0,1,0],[0,0,1]],at:[0,0,0],size:[1,1,1],pivot:[0,0,0]}

export function corners(cube){
 const r=cube.rotation?matrix(cube.rotation):null,c=cube.origin.map((v,i)=>v+cube.size[i]/2),h=cube.size.map(v=>v/2+(cube.inflate??0))
 return [...Array(8).keys()].map(n=>{
  const v=h.map((k,i)=>n>>i&1?k:-k)
  return add(r?apply(r,v):v,c)
 })
}
// The lowest corner of the chosen bones.
export function lowest(p,pose,include=()=>true){
 let low=Infinity
 for(const b of p.bones){
  if(!b.cubes.length||!include(b.name))continue
  const f=frame(p,pose,b.name)
  for(const c of b.cubes)for(const v of corners(c))low=min(low,point(f,v)[1])
 }
 return low
}

// The kit poser plus joints. Every point is given where it stands in the resting model.
export function poser(p){
 const q=plain(),{pose}=q
 const above=name=>{const {parent}=p.bones.find(b=>b.name===name);return parent?frame(p,pose,parent):still}
 const pivot=name=>p.bones.find(b=>b.name===name).pivot
 const set=(name,m)=>{(pose[name]??={}).rotation=angles(m)}
 return Object.assign(q,{p,
  // Where a point of a bone is right now.
  at:(name,v=pivot(name))=>point(frame(p,pose,name),v),
  // Replace a rotation, for example to keep a tray level whatever its carrier does.
  aim(name,pitch=0,yaw=0,roll=0){set(name,times(flip(above(name).m),matrix([-pitch,yaw,-roll])))},
  // Bend a two-part limb so that its end meets a world point. The knee points toward `pole`.
  // A third bone at the end keeps the given world angles, such as a flat hoof.
  limb([upper,lower,foot],target,{end=foot&&pivot(foot),pole=[0,0,-1],flat=[0,0,0]}={}){
   const up=above(upper),H0=pivot(upper),K=pivot(lower),H=add(H0,pose[upper]?.position??[0,0,0])
   const goal=local(up,target),way=apply(flip(up.m),pole)
   const l1=norm(sub(K,H0)),l2=norm(sub(end,K)),D=sub(goal,H)
   const far=max(abs(l1-l2)+.01,min(l1+l2-.01,norm(D))),n=unit(D)
   const side=unit(sub(way,scale(n,dot(way,n)))),a=(l1*l1-l2*l2+far*far)/(2*far),h=sqrt(max(0,l1*l1-a*a))
   const knee=add(H,add(scale(n,a),scale(side,h))),tip=add(H,scale(n,far))
   const n0=unit(sub(end,H0)),bent=sub(sub(K,H0),scale(n0,dot(sub(K,H0),n0)))
   const N0=unit(cross(n0,norm(bent)>.05?bent:pole)),N=unit(cross(n,side))
   const R1=carry(unit(sub(K,H0)),N0,unit(sub(knee,H)),N),R2=carry(unit(sub(end,K)),N0,unit(sub(tip,knee)),N)
   set(upper,R1);set(lower,times(flip(R1),R2))
   if(foot)set(foot,times(flip(times(up.m,R2)),matrix([-flat[0],flat[1],-flat[2]])))
   return norm(D)-far
  },
  // Set the sole of a jointed leg on [x,y,z]: `y` is the height of the lowest point of the foot, x and z place its ankle.
  plant(chain,[x,y,z],{pole,flat=[0,0,0]}={}){
   const foot=p.bones.find(b=>b.name===chain[2]),m=matrix([-flat[0],flat[1],-flat[2]])
   const base=-min(...foot.cubes.flatMap(corners).map(v=>apply(m,sub(v,foot.pivot))[1]))
   return q.limb(chain,[x,y+base,z],{pole,flat})
  },
  // A one-part limb: point it at the target and slide it along its own socket to reach.
  reach(name,target,{end,flat}={}){
   const up=above(name),H=pivot(name),goal=local(up,target)
   const R=flat?times(flip(up.m),matrix([-flat[0],flat[1],-flat[2]])):swing(sub(end,H),sub(goal,H))
   set(name,R);(pose[name]??={}).position=sub(sub(goal,H),apply(R,sub(end,H)))
  },
  // Lower a root so its lowest corner meets the floor by the given weight.
  land(weight=1,root='heart',skip=[]){
   const chain=name=>{const b=p.bones.find(b=>b.name===name);return b.parent?chain(b.parent):name}
   const low=lowest(p,pose,n=>chain(n)===root&&!skip.includes(n))
   q.move(root,0,-low*weight,0)
  }
 })
}

// One foot of a gait. It is carried back at the walking speed while it stands and swings forward in an arc.
// `z` runs from -reach in front to +reach behind, `y` is the lift and `pitch` rolls over the toe, then the heel.
const ease=k=>{k=max(0,min(1,k));return k*k*(3-2*k)}
export function step(u,{phase=0,duty=.6,reach=5,lift=2,toe=18}={}){
 const v=((u+phase)%1+1)%1
 if(v<duty){const s=v/duty;return {z:reach*(2*s-1),y:0,pitch:-.6*toe*ease((s-.7)/.3),down:true}}
 // The swing leaves and meets the floor at the speed of the ground, so the foot never snaps.
 const k=(v-duty)/(1-duty),m=1.1*reach*(1-duty)/duty
 const z=reach*(2*k**3-3*k*k+1)-reach*(3*k*k-2*k**3)+m*(2*k**3-3*k*k+k)
 return {z,y:lift*sin(PI*ease(k)**.9),pitch:toe*(-.6-.4*ease(k/.2)+1.5*ease((k-.2)/.5)-.5*ease((k-.75)/.25)),down:false}
}

// Parts that are not held stiffly. Each one is a small weight at `to` on the end of its bone.
// `stiff` pulls it back to the posed direction, `gravity` lets it hang and `air` drags it behind a walk.
export function settle(p,loose,frames,loop,{wind=0,ease=0}={}){
 const names=p.bones.map(b=>b.name).filter(n=>loose[n])
 if(!names.length)return frames
 const last=frames.length-1,sub1=10,dt=1/(20*sub1),state={}
 const clean=v=>v&&[...v]
 const out=frames.map(f=>Object.fromEntries(Object.entries(f).map(([n,c])=>[n,{...c}])))
 const lerp=(a,b,k)=>{
  const r={}
  for(const n of new Set([...Object.keys(a),...Object.keys(b)])){
   r[n]={}
   for(const key of ['rotation','position','scale']){
    const rest=key==='scale'?[1,1,1]:[0,0,0],x=a[n]?.[key]??rest,y=b[n]?.[key]??rest
    if(a[n]?.[key]||b[n]?.[key])r[n][key]=mix(x,y,k)
   }
  }
  return r
 }
 function bend(pose,name,first,h){
  const b=p.bones.find(b=>b.name===name),{to,stiff=0,damp=6,gravity=0,air=0,limit=40,axis}=loose[name]
  const up=b.parent?frame(p,pose,b.parent):still,at=point(up,add(b.pivot,pose[name]?.position??[0,0,0]))
  const own=matrix(pose[name]?.rotation),arm=sub(to,b.pivot),r=norm(arm)
  const posed=apply(own,arm),goal=add(at,apply(up.m,posed))
  let s=state[name]
  if(first||!s){
   // Begin at rest: a hanging part starts plumb, a sprung one starts in its pose.
   const hang=gravity&&!stiff?add(at,[0,-r,0]):goal
   s=state[name]={P:hang,V:[0,0,0],goal,at}
  }
  const Vg=scale(sub(stiff?goal:at,stiff?s.goal:s.at),1/h)
  let acc=scale(sub(goal,s.P),stiff)
  acc=add(acc,scale(sub(Vg,s.V),damp))
  acc=add(acc,[0,-157*gravity,0])
  acc=add(acc,scale(sub([0,0,wind],s.V),air))
  s.V=add(s.V,scale(acc,h))
  let P=add(s.P,scale(s.V,h))
  P=add(at,scale(unit(sub(P,at)),r))
  s.V=scale(sub(P,s.P),1/h);s.P=P;s.goal=goal;s.at=at
  // Back into the parent frame, then keep the bend inside its limit.
  let way=apply(flip(up.m),sub(P,at)),was=posed
  if(axis==='x')way=[was[0],way[1],way[2]]
  if(axis==='z')way=[way[0],way[1],was[2]]
  const turn=acos(max(-1,min(1,dot(unit(way),unit(was)))))/RAD
  if(turn>1e-6){
   const kept=limit*(1-Math.exp(-turn/limit))
   way=mix(unit(was),unit(way),kept/turn)
  }
  ;(pose[name]??={}).rotation=angles(times(swing(was,way),own))
 }
 const passes=loop?4:1
 for(let pass=0;pass<passes;pass++)for(let n=pass?1:0;n<=last;n++){
  const steps=n?sub1:1
  for(let k=1;k<=steps;k++){
   const pose=n?lerp(frames[n-1],frames[n],k/steps):lerp(frames[0],frames[0],0)
   for(const name of names)bend(pose,name,!pass&&!n,dt)
   if(k===steps&&pass===passes-1)for(const name of names)(out[n][name]??={}).rotation=clean(pose[name].rotation)
  }
 }
 if(loop)for(const name of names){
  // Start on the frame that closes the loop.
  (out[0][name]??={}).rotation=clean(out[last][name].rotation)
 }else if(ease)for(const name of names)for(let n=max(0,last-ease);n<=last;n++){
  const k=(n-last+ease)/ease,rest=frames[n][name]?.rotation??[0,0,0]
  out[n][name].rotation=mix(out[n][name].rotation,rest,k*k*(3-2*k))
 }
 return out
}
