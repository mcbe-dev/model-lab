// Clip sampler for the dock and quay creatures.
//
// A creature exports `acts` with idle, walk, its signature, hit and death. Each is [seconds, pose, options].
// pose(q,t,u) writes one moment: t in seconds, u from 0 to 1. Writes add up, so breath, gait and a glance stay
// separate lines. Angles are those of the kit: +pitch raises the nose, +yaw turns it towards -x and +roll
// leans the top towards -x.
//
// Legs named leg_<x>, with optional shin_<x> and paw_<x> below, are solved last. Their feet stay planted
// where they stand while the trunk breathes, leans or crouches, unless the pose moves or frees them.
// `loose` lists the parts that trail behind: ears, ropes, tassels. They swing on a spring and need no keys.
import {corners} from '../../_build/depth.mjs'
import {clamp,ease,ramp} from './curves.mjs'
import {apply,matrix,angles} from './kit.mjs'
const rate=20,rad=Math.PI/180
const plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i]),times=(a,k)=>a.map(v=>v*k)
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const product=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j]))
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const still={rotation:[0,0,0],position:[0,0,0],scale:[1,1,1]}
const unit=[[1,0,0],[0,1,0],[0,0,1]]
// Where a bone puts its points, as {turn,shift}, seen from the bone `from` or from the world.
export function frame(rig,pose,name,from){
 let turn=unit,shift=[0,0,0]
 for(let b=rig[name];b&&b.name!==from;b=rig[b.parent]){
  const {rotation,position,scale}=pose[b.name]??still,own=product(matrix(rotation),scale.map((s,i)=>unit[i].map(v=>v*s)))
  turn=product(own,turn)
  shift=plus(plus(apply(own,minus(shift,b.pivot)),b.pivot),position)
 }
 return {turn,shift}
}
export const rigOf=p=>Object.fromEntries(p.bones.map(b=>[b.name,b]))
const put=({turn,shift},v)=>plus(apply(turn,v),shift)
const back=({turn,shift},v)=>apply(flip(turn),minus(v,shift))
export function lowest(rig,pose,names=Object.keys(rig),from){
 let low=Infinity
 for(const name of names)if(rig[name].cubes.length){
  const f=frame(rig,pose,name,from)
  for(const cube of rig[name].cubes)for(const c of corners(cube))low=Math.min(low,put(f,c)[1])
 }
 return low
}
const under=(rig,name)=>{const inside=b=>b&&(b.name===name||inside(rig[b.parent]));return Object.values(rig).filter(inside).map(b=>b.name)}
// Leg geometry at rest: hip, optional knee, the point that is kept in place and the side the knee bends to.
function limbs(rig){
 return Object.values(rig).filter(b=>/^leg_/.test(b.name)).map(b=>{
  const key=b.name.slice(4),knee=rig['shin_'+key],paw=rig['paw_'+key],chain=under(rig,b.name)
  const points=chain.flatMap(n=>rig[n].cubes).flatMap(corners),low=Math.min(...points.map(v=>v[1])),sole=points.filter(v=>v[1]<low+.6)
  const tip=paw?paw.pivot:[0,1,2].map(i=>i===1?low:(Math.min(...sole.map(v=>v[i]))+Math.max(...sole.map(v=>v[i])))/2)
  const hip=b.pivot,out=Math.hypot(tip[0]-hip[0],tip[2]-hip[2])
  let bend=0
  if(knee){
   const [y,z]=[knee.pivot[1]-hip[1],knee.pivot[2]-hip[2]],[Y,Z]=[tip[1]-hip[1],tip[2]-hip[2]],turn=y*Z-z*Y
   bend=Math.abs(turn)>.4?-Math.sign(turn):hip[2]<0?1:-1
  }
  return {key,leg:b,knee,paw,chain,low,tip,hip,bend,wide:out>hip[1]-tip[1]}
 })
}
function writer(p,rig){
 const pose={},feet={},at=name=>{
  if(!rig[name])throw Error(p.id+' has no bone '+name)
  return pose[name]??={rotation:[0,0,0],position:[0,0,0],scale:[1,1,1]}
 }
 const q={pose,feet,p,
  turn(name,pitch=0,yaw=0,roll=0){const b=at(name);b.rotation=plus(b.rotation,[pitch,yaw,roll])},
  move(name,x=0,y=0,z=0){const b=at(name);b.position=plus(b.position,[x,y,z])},
  size(name,x=1,y=x,z=x){const b=at(name);b.scale=b.scale.map((v,i)=>v*[x,y,z][i])},
  // Offset a foot from where it stands. pitch lifts the toes.
  foot(key,{x=0,y=0,z=0,pitch=0}){
   const f=feet[key]??={x:0,y:0,z:0,pitch:0}
   f.x+=x;f.y+=y;f.z+=z;f.pitch+=pitch
  },
  // Let a leg go: it follows its own turn() and move() only.
  free(...keys){for(const k of keys)feet[k]=null},
  // Close the eyes by k, from 0 to 1.
  shut(k=1){for(const n of ['blink_l','blink_r'])if(rig[n])q.size(n,1,1-.9*clamp(k),1)},
  blink(t,...moments){for(const m of moments)q.shut(ramp(t,m,m+.08)-ramp(t,m+.1,m+.2))},
  // One gait cycle. `phase` maps each leg to its place in the cycle. A foot rides the floor backwards for the
  // share `duty` of the cycle, then swings forward and up. The creature covers stride/duty units per cycle.
  walk(u,phase,{stride=6,lift=1.5,duty=.6,toe=14,side=0}={}){
   for(const [key,shift] of Object.entries(phase)){
    const c=((u+shift)%1+1)%1
    if(c<duty)q.foot(key,{z:stride*(c/duty-.5)})
    else{
     const s=(c-duty)/(1-duty),v=stride*(1-duty)/duty
     q.foot(key,{z:stride*(.5-s*s*(3-2*s))+v*(s*(1-s)**2+s*s*(s-1)),y:lift*Math.sin(Math.PI*s)**.8,pitch:toe*Math.sin(2*Math.PI*s)*-1,x:side*Math.sin(Math.PI*s)})
    }
   }
  }
 }
 return q
}
// Turn a leg so that its foot reaches the wanted point, then level the paw and set the sole on its height.
function reach(p,rig,pose,limb,want){
 const {leg,knee,paw,chain,low,tip,hip,bend,wide}=limb
 const at=name=>pose[name]??={rotation:[0,0,0],position:[0,0,0],scale:[1,1,1]}
 const base=frame(rig,pose,leg.parent,'body'),root=plus(hip,at(leg.name).position)
 const v=minus(back(base,plus(tip,[want.x,want.y,want.z])),root),v0=minus(tip,hip)
 const flat=flip(base.turn)
 if(wide){
  const yaw=Math.atan2(-v[2],v[0])-Math.atan2(-v0[2],v0[0]),rise=Math.atan2(v[1],Math.hypot(v[0],v[2]))-Math.atan2(v0[1],Math.hypot(v0[0],v0[2]))
  const r=Math.hypot(v0[0],v0[2]),tilt=matrix([-v0[2]/r*rise/rad,0,v0[0]/r*rise/rad])
  at(leg.name).rotation=plus(at(leg.name).rotation,angles(product(matrix([0,yaw/rad,0]),tilt)))
 }else{
  const h=Math.sign(-v[1]||1)*Math.hypot(v[0],v[1]),roll=(Math.atan2(v[0],-v[1])-Math.atan2(v0[0],-v0[1]))/rad
  const h0=Math.hypot(v0[0],v0[1]),angle=(y,z)=>Math.atan2(-z,y)
  if(knee){
   const k0=minus(knee.pivot,hip),a0=minus(tip,knee.pivot),l1=Math.hypot(k0[1],k0[2]),l2=Math.hypot(Math.hypot(a0[0],a0[1]),a0[2])
   const D=clamp(Math.hypot(h,v[2]),Math.abs(l1-l2)+.05,l1+l2-.02),inner=Math.acos(clamp((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1))
   const first=angle(h,v[2])+bend*inner,K=[l1*Math.cos(first),-l1*Math.sin(first)],second=angle(h*D/Math.hypot(h,v[2])-K[0],v[2]*D/Math.hypot(h,v[2])-K[1])
   const one=(first-angle(-k0[1],k0[2]))/rad,two=(second-angle(-a0[1],a0[2]))/rad
   at(leg.name).rotation=plus(at(leg.name).rotation,[one,0,roll])
   at(knee.name).rotation=plus(at(knee.name).rotation,[two-one,0,0])
  }else at(leg.name).rotation=plus(at(leg.name).rotation,[(Math.asin(clamp(-v[2]/Math.hypot(h0,v0[2]),-.95,.95))-Math.asin(clamp(-v0[2]/Math.hypot(h0,v0[2]),-.95,.95)))/rad,0,roll])
 }
 if(paw){
  const above=frame(rig,pose,paw.parent,'body').turn
  at(paw.name).rotation=plus(at(paw.name).rotation,angles(product(flip(above),matrix([want.pitch,0,0]))))
 }
 const gap=low+want.y-lowest(rig,pose,chain,'body')
 at(leg.name).position=plus(at(leg.name).position,apply(flat,[0,gap,0]))
 return gap
}
// Swing a loose part on a damped spring. Its tip is a weight that lags behind whatever carries it.
function trail(p,rig,poses,name,{hz=3.5,damp=.28,swing=1,hang=0,limit=40}={},loop,dt){
 const b=rig[name],points=under(rig,name).flatMap(n=>rig[n].cubes).flatMap(corners)
 const arm=minus([0,1,2].map(i=>points.reduce((s,v)=>s+v[i],0)/points.length),b.pivot),long2=Math.max(1,arm.reduce((s,v)=>s+v*v,0))
 const n=poses.length-1,frames=poses.map(pose=>frame(rig,pose,b.parent)),tip=frames.map(f=>put(f,plus(b.pivot,arm)))
 const pick=i=>loop?tip[((i%n)+n)%n]:tip[clamp(i,0,n)],w=2*Math.PI*hz,wide=2
 const pull=frames.map((f,i)=>{
  const a=times(plus(minus(pick(i+wide),times(pick(i),2)),pick(i-wide)),1/(wide*dt)**2),up=apply(flip(f.turn),[0,1,0])
  const axis=cross([0,1,0],up),s=Math.hypot(...axis),lean=s<1e-6?[0,0,0]:times(axis,Math.atan2(s,up[1])/s*hang)
  return {push:times(cross(arm,times(apply(flip(f.turn),a),-1)),swing/long2),lean}
 })
 let x=[0,0,0],v=[0,0,0]
 const out=[],steps=4,h=dt/steps
 for(let pass=0;pass<(loop?6:1);pass++)for(let i=0;i<=n;i++){
  if(pass===(loop?5:0))out[i]=x
  if(i===n)break
  for(let s=0;s<steps;s++){
   const {push,lean}=pull[i]
   v=v.map((c,k)=>c+h*(push[k]-w*w*(x[k]-lean[k])-2*damp*w*c))
   x=plus(x,times(v,h))
  }
 }
 const drift=minus(out[0],out[n])
 return out.map((o,i)=>{
  let d=loop?plus(o,times(drift,i/n)):o
  // A held pose must be at rest, so the last swing dies away.
  if(!loop)d=plus(pull[i].lean,times(minus(d,pull[i].lean),1-ramp(i/n,.82,1)))
  const size=Math.hypot(...d)/rad
  return times(d,size>1e-9?limit*Math.tanh(size/limit)/size/rad:0)
 })
}
export function perform(p,{acts,loose={},floats=false}){
 const rig=rigOf(p),legs=limbs(rig),clips={},fine=5
 for(const [name,[seconds,pose,{travel,pin,free=name==='death'}={}]] of Object.entries(acts)){
  const loop=name==='idle'||name==='walk',n=Math.round(seconds*rate)
  if(Math.abs(n-seconds*rate)>1e-6)throw Error(p.id+' '+name+' must last a whole number of twentieths')
  const poses=Array.from({length:n*fine+1},(_,i)=>{
   const t=i/rate/fine,q=writer(p,rig)
   pose(q,t,t/seconds)
   for(const limb of legs){
    const want=q.feet[limb.key]
    if(want===null||free&&!want)continue
    reach(p,rig,q.pose,limb,want??{x:0,y:0,z:0,pitch:0})
   }
   return q.pose
  })
  for(const b of p.bones)if(loose[b.name]){
   trail(p,rig,poses,b.name,loose[b.name],loop,1/rate/fine).forEach((r,i)=>{
    const at=poses[i][b.name]??={rotation:[0,0,0],position:[0,0,0],scale:[1,1,1]}
    at.rotation=plus(at.rotation,r)
   })
  }
  const keys=poses.filter((_,i)=>i%fine===0)
  if(!floats||name==='death')keys.forEach((pose,i)=>{
   const y=lowest(rig,pose),hold=pin===undefined?0:ramp(i/n,pin-.08,pin),up=-y*hold+Math.max(0,-y)*(1-hold)
   if(Math.abs(up)<.004)return
   const at=pose.body??={rotation:[0,0,0],position:[0,0,0],scale:[1,1,1]}
   at.position=plus(at.position,[0,up,0])
  })
  const bones={}
  for(const {name:bone} of p.bones)for(const channel of ['position','rotation','scale']){
   const rest=still[channel],raw=keys.map(k=>(k[bone]??still)[channel])
   if(raw.every(v=>v.every((x,i)=>Math.abs(x-rest[i])<5e-4)))continue
   if(channel==='rotation')for(let i=1;i<=n;i++){
    // Of the equal ways to write a turn, keep the one next to the previous key.
    const near=v=>v.map((x,k)=>x-360*Math.round((x-raw[i-1][k])/360)),far=v=>v.reduce((s,x,k)=>s+Math.abs(x-raw[i-1][k]),0)
    if(raw[i].some((x,k)=>Math.abs(x-raw[i-1][k])>170)&&!bone.startsWith('wheel')){
     const [a,b,c]=raw[i];raw[i]=[near([a,b,c]),near([a+180,180-b,c+180])].sort((v,w)=>far(v)-far(w))[0]
    }
   }
   if(loop)raw[n]=raw[0].map((x,k)=>bone.startsWith('wheel')&&channel==='rotation'?x+360*Math.round((raw[n][k]-x)/360):x)
   const out=channel==='rotation'?raw.map(([a,b,c])=>[-a,b,-c]):raw
   ;(bones[bone]??={})[channel]=Object.fromEntries(out.map((v,i)=>[(i/rate).toFixed(2),v.map(x=>+x.toFixed(3)||0)]))
  }
  clips['animation.modelling.'+p.id+'.'+name]={animation_length:n/rate,loop:loop||'hold_on_last_frame',
   // The feet keep pace with the ground the creature really covers.
   ...travel?{anim_time_update:'q.anim_time + q.delta_time * math.clamp(q.ground_speed * '+ +(seconds*16/travel).toFixed(3)+', 0.6, 2.2)'}:{},bones}
 }
 return clips
}
