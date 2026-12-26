// Rig kit for the Netherglow creatures, adapted from the Gilded Pyramid. A creature file lists its boxes and joints and writes one pose function.
// The kit keeps the feet on their marks while the body moves, brings hands to a point, drops limbs onto the
// floor, lets loose parts trail behind and returns one pose per game tick.
//
// One sign rule covers boxes and bones. Model space has +y up, the face toward -z and +x on the creature's own
// left. +x degrees lean the top forward, so a hanging limb swings back. +y degrees turn the front toward the
// creature's right. +z degrees lean the top toward the creature's left.
import {side} from '../../_build/sides.mjs'
import {separateFaces} from '../../_build/depth.mjs'
import {identity,mul,apply,linear,shift,sub,add,times,dot,cross,unit,turnOnly,turnBack,invert,rotation,euler,about,spin,between,arc,boneMatrix,boneMatrices,cubeMatrix,corners} from './matrix.mjs'
const {sin,cos,acos,asin,atan2,hypot,abs,min,max,round,floor,tanh,PI}=Math
export {side,boneMatrices,cubeMatrix,corners}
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
// A knock at `at` that rings out. hz counts swings per second.
export const ring=(t,at=0,hz=3,fade=5)=>t<=at?0:sin(tau*hz*(t-at))*Math.exp(-fade*(t-at))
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
// One foot of a gait. It lands at `at`, slides back at a steady speed while it carries weight, peels off over
// the toe and swings forward with the speed of the floor at both ends. Negative z is forward.
// duty: share of the cycle on the floor. stride: distance covered while planted. lift: clearance.
// heel: heel-off angle. curl: extra toe-down angle in early swing. toe: raised toe before landing.
export function step(u,{at=0,duty=.62,stride=6,lift=2,heel=14,curl=16,toe=10,shift=0}={}){
 const p=((u-at)%1+1)%1
 if(p<duty){
  const k=p/duty
  return {z:shift+stride*(k-.5),y:0,pitch:heel*smooth((k-.7)/.3)-toe*(1-smooth(k/.14)),down:true}
 }
 const s=(p-duty)/(1-duty),v=stride*(1-duty)/duty,q=s*s,c=q*s
 return {
  z:shift+(2*c-3*q+1)*stride/2+(c-2*q+s)*v-(3*q-2*c)*stride/2+(c-q)*v,
  y:lift*sin(PI*s**.9)**1.1,
  pitch:heel*(1-smooth(s/.4))+curl*hold(s,0,.25,.35,.7)-toe*smooth((s-.55)/.45),
  down:false
 }
}
// Footfalls as fractions of the cycle.
export const gaits={
 walk:{rear_left:0,front_left:.25,rear_right:.5,front_right:.75},
 amble:{rear_left:0,front_left:.14,rear_right:.5,front_right:.64},
 trot:{front_left:0,rear_right:.02,front_right:.5,rear_left:.52},
 bound:{rear_left:0,rear_right:.08,front_left:.42,front_right:.5},
 biped:{left:0,right:.5}
}
export const lengths={idle:3,walk:1,run:.6,attack:1.2,settle:1.4,sleep:4,wake:1.2,hit:.45,death:2.4}
export const loops=['idle','walk','run','sleep']
// Clips that rest on the floor instead of starting or ending in the standing pose.
export const lying=['settle','sleep','wake']
export const isLoop=action=>loops.includes(action)
// Eyelids and other passing parts live in bones named fx_. They stay at scale 0 until a clip grows them.
export const effect=name=>name.startsWith('fx_')
export const solid=bones=>bones.filter(b=>!effect(b.name))
// 0 leaves the eyes open, 1 shuts them.
export const lids=(q,k)=>{for(const s of sides)q.grow('fx_lid_'+side(s),k>.01?1:0,k>.01?max(.05,k):0,k>.01?1:0)}
export const blink=(q,...times)=>lids(q,max(...times.map(t=>hold(q.t,t-.1,t-.02,t+.04,t+.12))))
const tidy=(v,n=3)=>v.map(x=>+x.toFixed(n)+0)
const lookup=new WeakMap()
export function bone(p,name){
 if(!lookup.has(p))lookup.set(p,new Map(p.bones.map(b=>[b.name,b])))
 const b=lookup.get(p).get(name)
 if(!b)throw Error(p.id+' has no bone '+name)
 return b
}
export function rig(def){
 const bones=[{name:'root',pivot:[0,0,0],cubes:[]}],names=new Set(['root'])
 // part(name, parent, [x,y,z]) opens a bone at its joint. The returned function adds boxes by the center of
 // their footprint and their bottom: box(x, y, z, width, height, depth, paint, {turn, about, inflate}).
 // turn leans the box in degrees about its own center, or about the point given as `about`.
 const part=(name,parent,pivot)=>{
  if(names.has(name))throw Error(def.id+' repeats bone '+name)
  if(!names.has(parent))throw Error(def.id+' bone '+name+' needs parent '+parent+' first')
  names.add(name)
  const b={name,parent,pivot:tidy(pivot),cubes:[]}
  bones.push(b)
  const box=(x,y,z,w,h,d,paint,{turn,about:at,inflate}={})=>{
   if(!def.paints[paint])throw Error(def.id+' '+name+' uses unknown paint '+paint)
   const cube={paint,origin:tidy([x-w/2,y,z-d/2]),size:[w,h,d],...inflate?{inflate}:{}}
   if(turn?.some(Boolean))Object.assign(cube,{pivot:tidy(at??[x,y+h/2,z]),rotation:tidy(turn)})
   b.cubes.push(cube)
   return cube
  }
  // A bar from point a to point b with a w by d cross-section. extra lengthens it at both ends.
  box.bar=(a,c,w,d,paint,{extra=1,roll=0}={})=>{
   const v=sub(c,a),n=hypot(...v),m=times(add(a,c),.5),h=max(1,round(n+extra)),[x,y,z]=times(v,1/n)
   return box(m[0],m[1]-h/2,m[2],w,h,d,paint,{turn:[-asin(clamp(z,-1,1))*180/PI,roll,atan2(x,y)*180/PI]})
  }
  // n bars around a circle in the plane z. from and to limit the arc in degrees, 0 at the top.
  box.hoop=(x,y,z,r,n,h,d,paint,{from=0,to=360,extra=1,w}={})=>{
   const step=(to-from)/n
   for(let i=0;i<n;i++){
    const a=(from+step*(i+(to-from===360?0:.5)))*PI/180,size=w??max(1,round(2*r*abs(Math.tan(step*PI/360)))+extra)
    box(x+r*sin(a),y+r*cos(a)-h/2,z,size,h,d,paint,{turn:[0,0,a*180/PI]})
   }
  }
  // An invisible anchor for particles.
  box.locator=(id,at)=>{(b.locators??={})[id]=tidy(at)}
  return box
 }
 def.build(part)
 const {view:{span,center,yaw,pitch},size:{width,height}}=def
 const p={id:def.id,title:def.id.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' '),story:def.story,color:def.color,
  yaw,pitch,span,center,ground:true,mob:true,action:'attack',bones,joints:{},collision:{width,height},
  rig:def,paints:def.paints,notes:def.notes,strike:def.strike,
  actions:Object.keys(lengths)}
 p.lengths=Object.fromEntries(p.actions.map(a=>[a,def.lengths?.[a]??lengths[a]]))
 p.pose=(action,t)=>{const list=bake(p,action),i=clamp(round(t*20),0,list.length-1);return twirl(p,action,i/20,list[i])}
 // The same without the endless turns, as the exported clips hold it.
 p.still=(action,t)=>{const list=bake(p,action);return list[clamp(round(t*20),0,list.length-1)]}
 return p
}
// World matrix of a bone in one pose, without the rest of the rig.
function world(p,name,pose){
 let m=identity
 for(let b=name&&bone(p,name);b;b=b.parent&&bone(p,b.parent))m=mul(boneMatrix(b,pose[b.name]),m)
 return m
}
const family=new WeakMap()
// A bone with everything that hangs from it.
function branch(p,name){
 if(!family.has(p))family.set(p,{})
 return family.get(p)[name]??=(()=>{
  const own=new Set([name])
  for(const b of p.bones)if(own.has(b.parent))own.add(b.name)
  return p.bones.filter(b=>own.has(b.name)&&!effect(b.name))
 })()
}
const hull=new WeakMap()
const points=b=>{if(!hull.has(b))hull.set(b,b.cubes.flatMap(c=>corners(c)));return hull.get(b)}
export function lowest(p,pose,list=solid(p.bones)){
 const mats=boneMatrices(p.bones,pose)
 return min(...list.flatMap(b=>points(b).map(v=>apply(mats[b.name],v)[1])))
}
// The floor contact of a foot at rest.
const soles=new WeakMap()
function sole(p,name,toe){
 const F=bone(p,name)
 if(!soles.has(F)){
  const all=branch(p,name).flatMap(points),low=min(...all.map(v=>v[1])),flat=all.filter(v=>v[1]<low+.6)
  const xs=flat.map(v=>v[0]),zs=flat.map(v=>v[2]),x=(min(...xs)+max(...xs))/2
  const heel=toe?points(F).concat(...p.bones.filter(b=>b.parent===name&&b.name!==toe).map(points)):all
  soles.set(F,{all,low,tip:[x,low,min(...zs)],heel:[x,low,max(...zs)],back:heel,ball:toe&&bone(p,toe).pivot})
 }
 return soles.get(F)
}
// Collects one pose. Offsets add up, so a cycle and an accent can move the same bone.
function sheet(p,action,t){
 const length=p.lengths[action],bones={},limbs={...p.rig.legs,...p.rig.arms},goals={}
 const at=name=>{bone(p,name);return bones[name]??={position:[0,0,0],rotation:[0,0,0]}}
 const put=(list,v)=>v.forEach((n,i)=>list[i]+=n||0)
 const q={
  p,action,t,length,u:t/length,bones,goals,strike:(p.strike??.5)*p.lengths.attack,
  key:list=>key(t,list),
  move:(name,x=0,y=0,z=0)=>put(at(name).position,[x,y,z]),
  turn:(name,x=0,y=0,z=0)=>put(at(name).rotation,[x,y,z]),
  // Size of an effect part or of a glow. Solid parts keep scale 1.
  grow(name,x,y=x,z=x){at(name).scale=[x,y,z]},
  // A chain bends one joint after another. grow scales the angle from joint to joint, lag delays it.
  chain(names,axis,{amp=8,grow=1,lag=.1,cycles=1,phase=0}={}){
   names.forEach((name,i)=>{const v=[0,0,0];v[axis]=amp*grow**i*wave(t/length,phase-lag*i,cycles);q.turn(name,...v)})
  },
  // Offset of a leg from its standing mark on the floor. y is the clearance under the sole. pitch above 0 raises
  // the heel and keeps the toe in place, below 0 raises the toe. hang 1 lets the leg follow the body instead of
  // the floor. free 1 leaves the leg to plain turns.
  foot(name,to={}){
   if(!limbs[name])throw Error(p.id+' has no leg '+name)
   const f=goals[name]??={x:0,y:0,z:0,pitch:0,yaw:0,roll:0,hang:0,free:p.rig.arms?.[name]?1:0}
   for(const k in to)if(k!=='down'){if(!(k in f))throw Error('Unknown foot option '+k);f[k]+=to[k]}
   return f
  },
  // Bring a hand to a point in model space. w blends from plain turns to the reach. floor sets the lowest corner
  // of the hand to the height given in `at`. pole is the direction the elbow points to, seen from the parent.
  hand(name,to){
   if(!limbs[name])throw Error(p.id+' has no arm '+name)
   goals[name]={pitch:0,yaw:0,roll:0,w:1,floor:false,...goals[name],...to}
  },
  // Turn a bone to fixed angles in the world, such as a head that stays level over a rolling body.
  level(name,[x=0,y=0,z=0]=[],w=1){
   const own=at(name),up=turnOnly(world(p,bone(p,name).parent,bones))
   own.rotation=euler(between(rotation(own.rotation),mul(turnBack(up),rotation([x,y,z])),clamp(w)))
  },
  // Carry a bone to a point and a facing in model space, as if it had come loose from its parent. w blends from
  // the pose it has now. Square w for a fall that gathers speed.
  loose(name,to,[x=0,y=0,z=0]=[],w=1){
   if(w<=0)return
   const b=bone(p,name),own=at(name),up=world(p,b.parent,bones)
   own.position=mix(own.position,sub(apply(invert(up),to),b.pivot),min(1,w))
   own.rotation=euler(between(rotation(own.rotation),mul(turnBack(up),rotation([x,y,z])),w))
  },
  // Where a point of a bone is right now, in model space.
  spot(name,point=bone(p,name).pivot){return apply(world(p,name,bones),point)},
  // Lift or lower the body until the lowest corner of the listed parts, with all that hangs from them, meets y.
  ground(names,w=1,y=0){
   const list=[...new Set([].concat(names).flatMap(name=>branch(p,name)))]
   q.move('body',0,(y-lowest(p,bones,list))*w,0)
  },
  // Same as ground, but only the boxes of the listed bones count.
  rest(names,w=1,y=0){q.move('body',0,(y-lowest(p,bones,[].concat(names).map(name=>bone(p,name))))*w,0)},
  // Lift the body only as far as the listed parts would otherwise sink below y.
  clear(names,y=0){
   const low=lowest(p,bones,[...new Set([].concat(names).flatMap(name=>branch(p,name)))])
   if(low<y)q.move('body',0,y-low,0)
  },
  // Let a part drop around one axis until it touches the floor. The turn starts at its present angle and goes up
  // to `most` degrees. Returns the angle.
  lay(name,axis,most,w=1,y=0){
   if(w<=0)return 0
   const list=branch(p,name),own=at(name),start=own.rotation[axis]
   const low=a=>{own.rotation[axis]=start+a;return lowest(p,bones,list)-y}
   const n=max(8,round(abs(most)/3)),first=low(0)
   let a=0,b=most
   for(let i=1;i<=n;i++){
    const at=most*i/n
    if(low(at)<=0===first<=0){a=at;continue}
    b=at
    for(let k=0;k<14;k++){const m=(a+b)/2;if(low(m)<=0===first<=0)a=m;else b=m}
    break
   }
   own.rotation[axis]=start+a*w
   return a*w
  },
  // Lay a straight chain along a curve in plan. x(d) is the sideways offset at distance d behind the first joint.
  trace(names,x){
   let z=0,at=x(0),last=0
   names.forEach((name,i)=>{
    const b=bone(p,name),next=names[i+1]&&bone(p,names[i+1])
    const n=next?hypot(...sub(next.pivot,b.pivot)):max(...points(b).map(v=>hypot(...sub(v,b.pivot))))
    let dz=n
    for(let k=0;k<12;k++)dz=(dz+Math.sqrt(max(0,n*n-min(n*n,(x(z+dz)-at)**2))))/2
    const heading=atan2(x(z+dz)-at,dz)*180/PI
    q.turn(name,0,heading-last,0)
    last=heading;at=x(z+=dz)
   })
  }
 }
 return q
}
// Bend a limb so its last bone meets a point in model space with the given facing. Two links keep their lengths.
// A single link slides in its socket. weight blends from the plain turns of the pose.
function reach(p,q,{hip,knee,foot,tip,bend=1,splay},target,facing,weight,pole){
 const H=bone(p,hip),F=tip?{pivot:tip}:bone(p,foot),K=knee&&bone(p,knee),up=world(p,H.parent,q.bones)
 const pose=name=>q.bones[name]??={position:[0,0,0],rotation:[0,0,0]}
 const h=pose(hip),local=apply(invert(up),target),rest=sub(F.pivot,H.pivot)
 // A shrug on the hip stays on top of the solution.
 const aim=sub(local,add(H.pivot,h.position))
 const set=(b,m)=>{const g=pose(b);g.rotation=euler(between(rotation(g.rotation),m,weight))}
 let last
 if(K){
  const a=sub(K.pivot,H.pivot),b=sub(F.pivot,K.pivot),A=hypot(...a),B=hypot(...b)
  let n=cross(a,b)
  n=hypot(...n)<1e-3*A*B?[-bend,0,0]:unit(n)
  const D=clamp(hypot(...aim),abs(A-B)+.02,A+B-.02),R=hypot(...rest)
  if(weight>.99)q.short=max(q.short??0,hypot(...aim)-(A+B))
  const angle=(x,y,z)=>acos(clamp((x*x+y*y-z*z)/(2*x*y),-1,1))
  let thigh,shin
  if(pole){
   // The elbow leaves the line to the hand toward the pole.
   const u=unit(aim),side=unit(sub(pole,times(u,dot(pole,u)))),k=angle(A,D,B)
   const one=add(times(u,cos(k)),times(side,sin(k))),two=unit(sub(times(u,D),times(one,A))),N=unit(cross(one,two))
   const frame=(d,m)=>{const e=cross(d,m);return [d[0],m[0],e[0],0,d[1],m[1],e[1],0,d[2],m[2],e[2],0]}
   thigh=mul(frame(one,N),turnBack(frame(unit(a),n)))
   shin=mul(turnBack(thigh),mul(frame(two,N),turnBack(frame(unit(b),n))))
  }else{
   // The thigh leans away from the line to the foot by the first angle. The knee folds by the second.
   const lean=-(angle(A,D,B)-angle(A,R,B)),fold=angle(A,B,R)-angle(A,B,D)
   thigh=mul(splay?fan(rest,aim):arc(rest,aim),about(n,lean))
   shin=about(n,fold)
  }
  set(hip,thigh);set(knee,shin)
  last=mul(turnOnly(up),mul(thigh,shin))
 }else{
  const swing=arc(rest,aim)
  h.position=add(h.position,times(sub(aim,linear(swing,rest)),weight))
  set(hip,swing)
  last=mul(turnOnly(up),swing)
 }
 if(foot)set(foot,mul(turnBack(last),facing))
}
// Turn an insect leg around the body first and lift it second.
function fan(rest,aim){
 const flat=v=>atan2(v[0],v[2]),rise=v=>atan2(v[1],hypot(v[0],v[2]))
 const axis=unit(cross([rest[0],0,rest[2]],[0,1,0]))
 return mul(about([0,1,0],flat(aim)-flat(rest)),about(axis,rise(aim)-rise(rest)))
}
function plant(p,q,name){
 const limb=p.rig.legs?.[name]??p.rig.arms[name],f=q.goals[name]??q.foot(name)
 if(limb.tip){
  // An insect leg ends in a point. Only its place matters.
  const mark=add(limb.tip,[f.x,f.y,f.z]),up=world(p,bone(p,limb.hip).parent,q.bones)
  return reach(p,q,limb,mix(mark,apply(up,mark),clamp(f.hang)),identity,1-clamp(f.free),limb.pole)
 }
 const F=bone(p,limb.foot)
 if(f.at){
  // A hand reaches for an absolute point.
  const facing=rotation([f.pitch,f.yaw,f.roll]),target=f.at.slice()
  if(f.floor)target[1]-=min(...branch(p,limb.foot).flatMap(points).map(v=>linear(facing,sub(v,F.pivot))[1]))
  return reach(p,q,limb,target,facing,clamp(f.w),f.pole??limb.pole)
 }
 const w=1-clamp(f.free)
 if(w<=0)return
 const {all,low,tip,heel,back,ball}=sole(p,limb.foot,limb.toe),want=rotation([f.pitch,f.yaw,f.roll]),turned=rotation([0,f.yaw,0])
 // The toe stays on its mark while the heel rises, and the heel while the toe rises.
 const edge=f.pitch>0?ball??tip:heel,arm=sub(edge,F.pivot),off=linear(want,arm),flat=linear(turned,arm)
 const bottom=f.pitch>0&&ball?off[1]-(ball[1]-low):min(...(limb.toe&&f.pitch>0?back:all).map(v=>linear(want,sub(v,F.pivot))[1]))
 const mark=[F.pivot[0]+f.x+flat[0]-off[0],low+f.y-bottom,F.pivot[2]+f.z+flat[2]-off[2]]
 const up=world(p,bone(p,limb.hip).parent,q.bones),hang=clamp(f.hang)
 const target=mix(mark,apply(up,mark),hang),facing=hang?between(want,mul(turnOnly(up),want),hang):want
 reach(p,q,limb,target,facing,w,limb.pole)
 if(limb.toe){
  const g=q.bones[limb.toe]??={position:[0,0,0],rotation:[0,0,0]}
  g.rotation=add(g.rotation,[-max(0,f.pitch)*w*(f.y>.05?.5:1),0,0])
 }
}
// The tip of a loose part swings like a weight on a spring behind the joint that carries it.
function trail(p,frames,steps,action){
 const dt=1/(20*steps),count=frames.length,length=p.lengths[action],loop=isLoop(action)
 for(const spec of p.rig.follow??[])for(const name of [].concat(spec.bone)){
  const {hz=2.4,damp=.32,limit=40,gain=1,drag=.35}=spec,b=bone(p,name)
  const own=points(b).length?points(b):branch(p,name).flatMap(points)
  const tip=times(unit(own.reduce((sum,v)=>add(sum,sub(v,b.pivot)),[0,0,0])),6)
  const base=frames.map(f=>world(p,b.parent,f.bones)),full=frames.map((f,i)=>mul(base[i],boneMatrix(b,f.bones[name])))
  const goal=full.map(m=>apply(m,add(b.pivot,tip))),root=full.map(m=>apply(m,b.pivot))
  const w=tau*hz,out=[],laps=loop?max(3,Math.ceil(4/length)):1,period=loop?count-1:count
  let x=goal[0].slice(),v=[0,0,0]
  for(let lap=0;lap<laps;lap++)for(let i=0;i<period;i++){
   if(lap===laps-1)out[i]=x.slice()
   const next=goal[loop?(i+1)%period:min(count-1,i+1)],speed=times(sub(next,goal[i]),1/dt)
   for(let k=0;k<3;k++){
    v[k]+=dt*(w*w*(next[k]-x[k])-2*damp*w*(v[k]-(1-drag)*speed[k]))
    x[k]+=dt*v[k]
   }
  }
  if(loop)out[count-1]=out[0]
  const closes=!loop&&action!=='death'&&action!=='settle'
  frames.forEach((f,i)=>{
   // The part comes to rest by the end of a clip that returns to the standing pose.
   const share=(closes?1-smooth((f.t-length+.35)/.35):1)*gain*(1-clamp(f.still??0))
   const [axis,angle]=spin(arc(sub(goal[i],root[i]),sub(out[i],root[i])))
   if(angle<1e-6||share<=0)return
   const most=limit*PI/180,g=f.bones[name]??={position:[0,0,0],rotation:[0,0,0]}
   g.rotation=euler(mul(about(unit(linear(turnBack(base[i]),axis)),most*tanh(angle*share/most)),rotation(g.rotation)))
  })
 }
}
// Keep a dying rig out of the floor. Creatures that crumble through the floor set sinks.
function guard(p,frames){
 for(const f of frames){
  const low=lowest(p,f.bones)
  if(low<0){const b=f.bones.body??={position:[0,0,0],rotation:[0,0,0]};b.position=add(b.position,[0,-low,0])}
 }
}
// Degrees that a part on its own endless turn has covered at time t of a looping clip. In game v.spin drives
// these parts, so the clips leave the turn out and a change of clip never winds it back.
export const spun=(p,action,t)=>(p.rig?.spin?.rate[action]??0)*t
export function twirl(p,action,t,pose){
 const turn=spun(p,action,t)
 if(!turn)return pose
 const out=Object.defineProperties({...pose},Object.getOwnPropertyDescriptors(pose))
 for(const [name,k] of Object.entries(p.rig.spin.bones)){
  const own=pose[name]??{position:[0,0,0],rotation:[0,0,0]},[x,y,z]=own.rotation
  out[name]={...own,rotation:[x,y+turn*k,z]}
 }
 return out
}
const cache=new WeakMap()
// Every pose of a clip, one per tick. Loose parts are solved at a finer step.
export function bake(p,action){
 const store=cache.get(p)??new Map();cache.set(p,store)
 if(store.has(action))return store.get(action)
 if(!p.actions.includes(action))throw Error(p.id+' has no clip '+action)
 const loop=isLoop(action),steps=p.rig.follow?.length?4:1,ticks=round(p.lengths[action]*20),count=ticks*steps+1
 const frames=Array.from({length:count},(_,i)=>{
  const t=i/(20*steps),q=sheet(p,action,loop&&i===count-1?0:t)
  p.rig.pose(q)
  for(const name in {...p.rig.legs,...p.rig.arms})if(p.rig.legs?.[name]||q.goals[name])plant(p,q,name)
  q.t=t
  return q
 })
 trail(p,frames,steps,action)
 if(action==='death'&&!p.rig.sinks)guard(p,frames)
 const out=frames.filter((_,i)=>i%steps===0).map(({bones,goals,short})=>{
  const pose=Object.fromEntries(Object.entries(bones).map(([name,{position,rotation,scale}])=>[name,{position:tidy(position),rotation:tidy(rotation),...scale?{scale:tidy(scale)}:{}}]))
  for(const b of p.bones)if(effect(b.name))(pose[b.name]??={position:[0,0,0],rotation:[0,0,0]}).scale??=[0,0,0]
  return Object.defineProperties(pose,{goals:{value:goals},short:{value:short??0}})
 })
 if(loop)out[ticks]=out[0]
 store.set(action,out)
 return out
}
// Ground covered in one walk cycle, in model units. The controller plays the walk by distance, so the feet hold
// the floor at any speed.
export const pace=(p,action)=>p.rig.pace?.[action]
// Drop keys that a straight line between their neighbors already gives.
const slack={rotation:.06,position:.012,scale:.004}
export function thin(list,channel){
 const keep=new Set([0,list.length-1]),stack=[[0,list.length-1]]
 while(stack.length){
  const [a,b]=stack.pop()
  let worst=slack[channel],at=-1
  for(let i=a+1;i<b;i++){
   const u=(i-a)/(b-a),off=max(...list[i].map((v,k)=>abs(v-list[a][k]-(list[b][k]-list[a][k])*u)))
   if(off>worst){worst=off;at=i}
  }
  if(at>=0){keep.add(at);stack.push([a,at],[at,b])}
 }
 return [...keep].sort((a,b)=>a-b)
}
// Angles that jump by a full turn between two ticks would spin the wrong way around.
function unwrap(list){
 const out=[list[0].slice()]
 for(const v of list.slice(1))out.push(v.map((a,i)=>{const b=out.at(-1)[i];return +(a-360*round((a-b)/360)).toFixed(3)}))
 return out
}
export function clips(p){
 return Object.fromEntries(p.actions.map(action=>{
  const poses=bake(p,action),loop=isLoop(action),bones={}
  for(const {name} of p.bones){
   const tracks={}
   for(const channel of ['position','rotation','scale']){
    const rest=channel==='scale'?1:0
    let list=poses.map(pose=>pose[name]?.[channel]??[rest,rest,rest])
    if(channel==='rotation')list=unwrap(list)
    if(list.every(v=>v.every(n=>n===rest)))continue
    tracks[channel]=Object.fromEntries(thin(list,channel).map(i=>[(i/20).toFixed(2),list[i]]))
   }
   if(Object.keys(tracks).length)bones[name]=tracks
  }
  const clip={animation_length:p.lengths[action],loop:loop?true:'hold_on_last_frame'}
  if(p.rig.pace?.[action]){
   const {distance,most=3}=p.rig.pace[action]
   clip.anim_time_update='q.anim_time + q.delta_time * math.min(q.ground_speed, '+most.toFixed(1)+') * '+ +(16*clip.animation_length/distance).toFixed(4)
  }
  return ['animation.modelling.'+p.id+'.'+action,{...clip,bones}]
 }))
}
// Set visible faces apart. Eyelids and other hidden parts bring their own clearance.
export const settleFaces=p=>separateFaces(p.id,solid(p.bones))
