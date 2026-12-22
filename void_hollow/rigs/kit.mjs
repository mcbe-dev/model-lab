// Rig kit for creatures whose parts hang from each other.
// A creature file lists its boxes and joints and writes one pose function. The kit keeps the feet
// on their marks while the body moves, lets loose parts trail behind and returns one pose per game tick.
import {side} from '../../_build/sides.mjs'
import {sunk} from '../pose.mjs'
import {register} from './paints.mjs'
import {mul,apply,linear,turnBack,turnOnly,invert,rotation,euler,sub,add,times,cross,unit,about,arc,boneMatrix,boneMatrices,cubeMatrix,identity} from './matrix.mjs'
const {sin,cos,PI,min,max,abs,hypot,acos,atan2,round}=Math
export {side}
export const sides=[-1,1],tau=2*PI
export const clamp=(x,a=0,b=1)=>min(b,max(a,x))
export const mix=(a,b,u)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*u):a+(b-a)*u
export const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
// A sine over the loop. Whole cycles close the loop.
export const wave=(u,phase=0,cycles=1)=>sin(tau*(cycles*u+phase))
// Rise over a..b, stay, fall over c..d.
export const hold=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)))
// A single rounded beat around `at`.
export const beat=(t,at,width)=>abs(t-at)<width?cos((t-at)/width*PI/2)**2:0
const eases={
 smooth,
 linear:x=>x,
 in:x=>x*x,               // slow start, hits at full speed
 snap:x=>x**3,            // held back, then thrown
 out:x=>1-(1-x)**2,       // fast start, soft stop
 settle:x=>1-(1-x)**3*cos(x*PI*1.5), // overshoots once and settles
 hold:x=>x<1?0:1
}
// Key poses: [[time,value,ease into this key],...]. Values are numbers or arrays.
export function key(t,list){
 let [t0,a]=list[0]
 if(t<=t0)return a
 for(const [t1,b,ease='smooth'] of list.slice(1)){
  if(t<=t1)return mix(a,b,eases[ease]((t-t0)/(t1-t0)))
  t0=t1;a=b
 }
 return a
}
// One foot of a gait. It lands at `at`, slides back at a steady speed while it carries weight, rolls
// over the toe and swings forward with matching speed at both ends. Negative z is forward.
export function step(u,{at=0,duty=.62,stride=6,lift=2,roll=16,heel=12}={}){
 const p=((u-at)%1+1)%1
 if(p<duty){
  const k=p/duty
  return {z:stride*(k-.5),y:0,pitch:heel*smooth((k-.72)/.28),down:true}
 }
 const s=(p-duty)/(1-duty),v=stride*(1-duty)/duty,q=s*s,c=q*s
 return {
  z:(2*c-3*q+1)*stride/2+(c-2*q+s)*v-(3*q-2*c)*stride/2+(c-q)*v,
  y:lift*sin(PI*s)**.9,
  pitch:heel*(1-smooth(s/.3))+roll*sin(PI*clamp(s/.55))-roll*.7*sin(PI*clamp((s-.5)/.5)),
  down:false
 }
}
// Footfalls as fractions of the cycle. Leg 0 is the front pair, leg 1 the hind pair.
export const gaits={
 walk:{left_1:0,left_0:.25,right_1:.5,right_0:.75},
 trot:{left_0:0,right_1:.03,right_0:.5,left_1:.53},
 bound:{left_1:0,right_1:.05,left_0:.44,right_0:.52},
 hop:{left_1:0,right_1:0,left_0:.5,right_0:.5},
 biped:{left:0,right:.5}
}
export const lengths={idle:4,walk:.8,run:.5,jump:.5,fly:.6,attack:2.5,ranged:2.8,hit:.5,death:2.4,summon:1.2}
// Every solid box of a creature. Effects and eyelids belong to the exporter.
export const solid=bones=>bones.filter(b=>!/^(portal|bolt_|fx_|lid_)/.test(b.name))
export function addRig(product,products,def){
 const bone=product(def.id,def.description,def.center,def.span,def.attack)
 const p=products.at(-1)
 Object.assign(p,{nested:true,...def.props})
 if(def.paints)register(def.paints)
 // part(name, parent, [x,y,z]) opens a bone at its joint. The returned function adds boxes by their
 // horizontal center and bottom, with an optional turn about the box's own center.
 def.build((name,parent,pivot)=>{
  const put=bone(name,...pivot,parent),b=p.bones.at(-1)
  return (x,y,z,w,h,d,paint='rock',turn)=>{
   put(x,y,z,w,h,d,paint)
   if(!turn)return
   const cube=b.cubes.at(-1)
   cube.origin=cube.origin.map(v=>+v.toFixed(3))
   Object.assign(cube,{rotation:turn,pivot:cube.origin.map((v,i)=>+(v+cube.size[i]/2).toFixed(3))})
  }
 },p)
 p.rig={...def,actions:def.actions??Object.keys(lengths).filter(k=>p.airborne?!['walk','run','jump'].includes(k):k!=='fly')}
 p.lengths={...lengths,...p.boss&&{attack:4,ranged:4,death:3.2,summon:2.4,fly:1.6},...def.lengths}
 p.pose=(action,t,length=p.lengths[action])=>{
  const list=bake(p,action,length)
  return list[Math.min(list.length-1,round(t*20))]
 }
 return p
}
const zero=[0,0,0]
const tidy=v=>v.map(n=>+n.toFixed(3)+0)
export const corners=(cube,m=cubeMatrix(cube))=>[...Array(8).keys()].map(n=>apply(m,cube.origin.map((v,i)=>v+(n>>i&1?cube.size[i]:0))))
// Collects one pose. Offsets add up, so a cycle and an accent can move the same bone.
function sheet(p,action,t,length){
 const bones={},feet={},at=name=>{
  if(!p.bones.some(b=>b.name===name))throw Error(p.id+' has no bone '+name)
  return bones[name]??={position:[0,0,0],rotation:[0,0,0]}
 }
 const legs=p.rig.legs??{},roots=p.bones.filter(b=>!b.parent&&!/^(portal|bolt_|fx_|lid_)/.test(b.name)).map(b=>b.name)
 const put=(list,v,k)=>v.forEach((n,i)=>list[i]+=(n||0)*k)
 const q={
  action,t,length,u:t/length,bones,feet,legs,shift:[0,0,0],
  move:(name,x=0,y=0,z=0)=>put(at(name).position,[x,y,z],1),
  turn:(name,x=0,y=0,z=0)=>put(at(name).rotation,[x,y,z],1),
  key:list=>key(t,list),
  // Carry the whole creature, feet included.
  drift(x=0,y=0,z=0){
   for(const name of roots)q.move(name,x,y,z)
   put(q.shift,[x,y,z],1)
  },
  // Offset of a foot from its standing mark on the floor. y is the clearance under the sole.
  // hang 1 lets the leg follow the body instead of the floor.
  foot(name,to={}){
   if(!legs[name])throw Error(p.id+' has no leg '+name)
   const f=feet[name]??={x:0,y:0,z:0,pitch:0,yaw:0,roll:0,hang:0}
   for(const k in to)if(k in f)f[k]+=to[k]
   return f
  },
  // A chain bends one joint after another. amp may grow towards the tip.
  chain(names,axis,{amp=8,grow=1,lag=.1,cycles=1,phase=0}={}){
   names.forEach((name,i)=>{const v=[0,0,0];v[axis]=amp*grow**i*wave(t/length,phase-lag*i,cycles);q.turn(name,...v)})
  }
 }
 return q
}
const bone=(p,name)=>p.bones.find(b=>b.name===name)
// Bend a leg so the sole meets its target. Two links keep their lengths. A single link slides in its socket.
function plant(p,q,name){
 const {hip,knee,foot,toe}=p.rig.legs[name],f=q.foot(name)
 const H=bone(p,hip),F=bone(p,foot),K=knee&&bone(p,knee),parent=H.parent
 const chainOf=b=>{const list=[];while(b){list.unshift(b);b=b.parent&&bone(p,b.parent)}return list}
 const world=chainOf(parent&&bone(p,parent)).reduce((m,b)=>mul(m,boneMatrix(b,q.bones[b.name])),identity)
 const want=rotation([f.pitch,f.yaw,f.roll])
 const hang=clamp(f.hang)
 // Keep the lowest corner of the turned sole at the requested clearance.
 const sole=F.cubes.flatMap(c=>corners(c)).map(v=>sub(v,F.pivot)),low=list=>min(...list.map(v=>v[1]))
 const raise=low(sole)-low(sole.map(v=>linear(want,v)))
 const mark=[F.pivot[0]+f.x,F.pivot[1]+f.y+raise,F.pivot[2]+f.z]
 const target=mix(add(mark,q.shift),apply(world,mark),hang)
 const local=apply(invert(world),target)
 const facing=hang>0?(m=>mul(m,want))(rotation(times(euler(turnOnly(world)),hang))):want
 // Poses for the hip and the knee may add a shrug on top.
 const h=q.bones[hip]??={position:[0,0,0],rotation:[0,0,0]}
 const start=add(H.pivot,h.position)
 const rest=sub(F.pivot,H.pivot),aim=sub(local,start)
 let last
 if(K){
  const a=sub(K.pivot,H.pivot),b=sub(F.pivot,K.pivot),A=hypot(...a),B=hypot(...b)
  let n=cross(a,b)
  const bend=p.rig.legs[name].bend??1
  n=hypot(...n)<1e-3*A*B?[-bend,0,0]:unit(n)
  const D=clamp(hypot(...aim),abs(A-B)+.02,A+B-.02),R=hypot(...rest)
  q.short=max(q.short??0,hypot(...aim)-(A+B))
  const angle=(x,y,z)=>acos(clamp((x*x+y*y-z*z)/(2*x*y),-1,1))
  // The thigh leans away from the line to the foot by the first angle. The knee folds by the second.
  const lean=-(angle(A,D,B)-angle(A,R,B)),fold=angle(A,B,R)-angle(A,B,D)
  const swing=p.rig.legs[name].splay?splay(rest,aim):arc(rest,aim)
  const thigh=mul(swing,about(n,lean)),shin=about(n,fold)
  h.rotation=euler(thigh)
  const k=q.bones[knee]??={position:[0,0,0],rotation:[0,0,0]}
  k.rotation=euler(shin)
  last=mul(turnOnly(world),mul(thigh,shin))
 }else{
  const swing=arc(rest,aim)
  h.rotation=euler(swing)
  h.position=add(h.position,sub(aim,linear(swing,rest)))
  last=mul(turnOnly(world),swing)
 }
 const g=q.bones[foot]??={position:[0,0,0],rotation:[0,0,0]}
 g.rotation=euler(mul(turnBack(last),facing))
 if(toe){
  // Toes stay flat while the heel rises.
  const b=q.bones[toe]??={position:[0,0,0],rotation:[0,0,0]}
  b.rotation=add(b.rotation,[-max(0,f.pitch)*.8,0,0])
 }
}
// Turn an insect leg around the body first and lift it second.
function splay(rest,aim){
 const flat=v=>atan2(v[0],v[2]),rise=v=>atan2(v[1],hypot(v[0],v[2]))
 const axis=unit(cross([rest[0],0,rest[2]],[0,1,0]))
 return mul(about([0,1,0],flat(aim)-flat(rest)),about(axis,rise(aim)-rise(rest)))
}
// The tip of a loose part swings like a weight on a spring behind the joint that carries it.
function trail(p,frames,steps,loop,length){
 const dt=1/(20*steps),count=frames.length
 for(const spec of p.rig.follow??[]){
  for(const name of [].concat(spec.bone)){
   const {hz=2.4,damp=.32,limit=40,gain=1,drag=.35}=spec
   const b=bone(p,name)
   if(!b)throw Error(p.id+' has no loose part '+name)
   const reach=b.cubes.flatMap(c=>corners(c)).reduce((sum,v)=>add(sum,sub(v,b.pivot)),zero)
   const tip=spec.tip??times(unit(reach),6)
   const base=frames.map(f=>b.parent?chain(p,b.parent,f.bones):identity)
   const own=frames.map(f=>boneMatrix(b,f.bones[name]))
   const goal=frames.map((f,i)=>apply(mul(base[i],own[i]),add(b.pivot,tip)))
   const root=frames.map((f,i)=>apply(mul(base[i],own[i]),b.pivot))
   const w=tau*hz
   let x=goal[0].slice(),v=[0,0,0]
   const out=[]
   const laps=loop?Math.max(3,Math.ceil(4/length)):1,period=loop?count-1:count
   for(let lap=0;lap<laps;lap++)for(let i=0;i<period;i++){
    if(lap===laps-1)out[i]=x.slice()
    const next=goal[loop?(i+1)%period:min(count-1,i+1)],speed=times(sub(next,goal[i]),1/dt)
    for(let k=0;k<3;k++){
     v[k]+=dt*(w*w*(next[k]-x[k])-2*damp*w*(v[k]-(1-drag)*speed[k]))
     x[k]+=dt*v[k]
    }
   }
   if(loop)out[count-1]=out[0]
   const closes=['attack','ranged','hit','summon'].includes(frames[0].action)
   frames.forEach((f,i)=>{
    const fade=(closes?1-smooth((f.t-length+.35)/.35):1)*gain
    const turn=arc(sub(goal[i],root[i]),sub(out[i],root[i]))
    // Limit the lag, then move the turn from the world into the parent's frame.
    const c=clamp((turn[0]+turn[5]+turn[10]-1)/2,-1,1),angle=acos(c)
    if(angle<1e-6)return
    const axis=unit([turn[9]-turn[6],turn[2]-turn[8],turn[4]-turn[1]])
    const most=limit*PI/180,lag=most*Math.tanh(angle*fade/most)
    const back=turnBack(base[i]),local=linear(back,axis)
    const g=f.bones[name]??={position:[0,0,0],rotation:[0,0,0]}
    g.rotation=euler(mul(about(unit(local),lag),rotation(g.rotation)))
   })
  }
 }
}
const chain=(p,name,pose)=>{
 let m=identity
 for(let b=bone(p,name);b;b=b.parent&&bone(p,b.parent))m=mul(boneMatrix(b,pose[b.name]),m)
 return m
}
// A pose as the player sees it. The exporter lowers the body through the rift, and the client turns
// some parts all the time. Previews add both.
export function shown(p,action,t){
 const pose=p.pose(action,t),out={...pose},dive=sunk[action]?.(t,p.lengths[action])
 const put=(name,position,rotation)=>out[name]={position:(pose[name]?.position??zero).map((v,i)=>v+position[i]),rotation:rotation??pose[name]?.rotation??zero}
 if(dive){
  p.depth??=Math.ceil(max(...solid(p.bones).flatMap(b=>b.cubes.flatMap(c=>corners(c))).map(v=>v[1])))+2
  for(const b of solid(p.bones).filter(b=>!b.parent))put(b.name,[0,-p.depth*dive,0])
 }
 for(const [name,turn] of Object.entries(p.rig.turning?.(action,t)??{}))put(name,zero,turn)
 return Object.defineProperties(out,{feet:{value:pose.feet},short:{value:pose.short}})
}
const cache=new WeakMap()
export function bake(p,action,length=p.lengths[action]){
 const store=cache.get(p)??new Map();cache.set(p,store)
 const id=action+length
 if(store.has(id))return store.get(id)
 const loop=!['attack','ranged','hit','death','summon','jump'].includes(action)
 const steps=p.rig.follow?.length?4:1,ticks=round(length*20),count=ticks*steps+1
 const frames=Array.from({length:count},(_,i)=>{
  const t=i/(20*steps),q=sheet(p,action,loop&&i===count-1?0:t,length)
  p.rig.pose(q)
  for(const name in p.rig.legs??{})plant(p,q,name)
  q.t=t
  return q
 })
 trail(p,frames,steps,loop,length)
 const out=frames.filter((_,i)=>i%steps===0).map(({bones,feet,short})=>{
  const pose=Object.fromEntries(Object.entries(bones).map(([name,v])=>[name,{position:tidy(v.position),rotation:tidy(v.rotation)}]))
  Object.defineProperty(pose,'feet',{value:feet});Object.defineProperty(pose,'short',{value:short??0})
  return pose
 })
 if(loop)out[ticks]=out[0]
 store.set(id,out)
 return out
}
export {boneMatrices,cubeMatrix}
