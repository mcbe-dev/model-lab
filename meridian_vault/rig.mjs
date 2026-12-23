// The creature rig. A creature module names its limbs and springs, and its clips only say where the
// body and the feet go. The rig keeps planted feet on their spot, bends knees to reach them, lets
// ears, tails and bells trail behind the body and lays a falling body on the floor.
import {TAU,bounce,clamp,sides,smooth} from './kit.mjs'
const {sin,cos,PI,max,min,abs,hypot,asin,acos,atan2,sqrt,round,ceil}=Math
const deg=180/PI,fps=20

// Row-major 3x3 matrices. A pose turns X, then Y, then Z. X and Z run against the geometry axes.
const one=[1,0,0,0,1,0,0,0,1]
function euler([rx,ry,rz]){
 const a=-rx/deg,b=ry/deg,c=-rz/deg
 const sa=sin(a),ca=cos(a),sb=sin(b),cb=cos(b),sc=sin(c),cc=cos(c)
 return [cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa,sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa,-sb,cb*sa,cb*ca]
}
const mul=(A,B)=>[0,1,2].flatMap(i=>[0,1,2].map(j=>A[3*i]*B[j]+A[3*i+1]*B[3+j]+A[3*i+2]*B[6+j]))
const flip=A=>[A[0],A[3],A[6],A[1],A[4],A[7],A[2],A[5],A[8]]
const apply=(A,[x,y,z])=>[A[0]*x+A[1]*y+A[2]*z,A[3]*x+A[4]*y+A[5]*z,A[6]*x+A[7]*y+A[8]*z]
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const times=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const size=v=>hypot(...v)
const unit=v=>times(v,1/(size(v)||1))
// The angles of a matrix, written the way that lies closest to the given ones.
function angles(M,near=[0,0,0]){
 const b=asin(max(-1,min(1,-M[6]))),a=atan2(M[7],M[8]),c=atan2(M[3],M[0])
 const wrap=(v,i)=>v+360*round((near[i]-v)/360)
 const [p,q]=[[-a*deg,b*deg,-c*deg],[-a*deg+180,180-b*deg,-c*deg+180]].map(v=>v.map(wrap))
 const far=v=>v.reduce((s,x,i)=>s+abs(x-near[i]),0)
 return far(q)<far(p)-1e-6?q:p
}
// Turn one direction onto another around the hinge axis of a limb, so a leg never twists.
function swing(v,hinge){
 const y=times(unit(v),-1),x=unit(sub(hinge,times(y,dot(hinge,y)))),z=cross(x,y)
 return [x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]]
}
const aim=(from,to,hinge)=>mul(swing(to,hinge),flip(swing(from,hinge)))
function spin(axis,angle){
 const [x,y,z]=unit(axis),s=sin(angle),c=cos(angle),k=1-c
 return [c+x*x*k,x*y*k-z*s,x*z*k+y*s,y*x*k+z*s,c+y*y*k,y*z*k-x*s,z*x*k-y*s,z*y*k+x*s,c+z*z*k]
}

// World placement of every bone: linear part, turn without scale and offset.
export function place(bones,pose){
 const world={}
 for(const {name,pivot,parent} of bones){
  const {rotation=[0,0,0],position=[0,0,0],scale=[1,1,1]}=pose[name]??{}
  const R=euler(rotation),L=[0,1,2].flatMap(i=>[0,1,2].map(j=>R[3*i+j]*scale[j]))
  const o=sub(add(pivot,position),apply(L,pivot)),up=world[parent]
  world[name]=up?{L:mul(up.L,L),R:mul(up.R,R),t:add(apply(up.L,o),up.t)}:{L,R,t:o}
 }
 return world
}
const still={L:one,R:one,t:[0,0,0]}
const put=({L,t},v)=>add(apply(L,v),t)
// The eight corners of a cube in the space of its bone.
const signs=[...Array(8).keys()].map(n=>[n&1?1:-1,n&2?1:-1,n&4?1:-1])
export function corners({origin,size:s,inflate=0,rotation,pivot}){
 const mid=origin.map((v,i)=>v+s[i]/2),R=rotation&&euler(rotation),o=pivot??mid
 return signs.map(k=>{
  const v=mid.map((m,i)=>m+k[i]*(s[i]/2+inflate))
  return R?add(apply(R,sub(v,o)),o):v
 })
}
const shells=new WeakMap()
function shell(bones){
 if(!shells.has(bones))shells.set(bones,bones.flatMap(b=>(b.cubes??[]).map(c=>[b.name,corners(c)])))
 return shells.get(bones)
}
// The height of the lowest corner.
export function lowest(bones,pose,skip=[]){
 const world=place(bones,pose)
 let low=Infinity
 for(const [name,list] of shell(bones))if(!skip.includes(name))for(const v of list)low=min(low,put(world[name],v)[1])
 return low
}

// One stride of a foot: z runs from -1 in front to 1 behind while it is planted, then it swings forward.
export function tread(t,duty=.6){
 t=((t%1)+1)%1
 if(t<duty)return {z:2*t/duty-1,lift:0,toe:0,down:true}
 const k=(t-duty)/(1-duty)
 return {z:1-2*smooth(k),lift:sin(PI*k**.85),toe:sin(PI*k)*(1.7*k-1),down:false}
}
// The moment each foot lands, as a share of the stride. leg11 is the left front leg and leg33 the right rear one.
export const gaits={
 trot:{leg11:0,leg33:0,leg31:.5,leg13:.5},
 amble:{leg13:0,leg11:.25,leg33:.5,leg31:.75},
 bound:{leg13:0,leg33:.06,leg11:.44,leg31:.5},
 biped:{leg1:0,leg3:.5},
 tripod:{leg10:0,leg31:0,leg12:0,leg30:.5,leg11:.5,leg32:.5}
}

// Four jointed legs. The front elbows point back and the rear knees point forward.
export const quadruped=Object.fromEntries([-1,1].flatMap(s=>[-1,1].map(a=>{
 const k=''+(s+2)+(a+2)
 return ['leg'+k,{shin:'shin'+k,paw:'paw'+k,bend:[0,0,-a]}]
})))
// Boxes for one jointed leg: thigh and shin overlap around the knee and the paw stands on the floor.
export function limb(j,b,key,{hip:[x,y,z],knee:[kx,ky,kz],ankle:[ax,ay,az],thigh:[tm,tw,td,top=1],shin:[sm,sw,sd],paw:[pm,pw,pd,toe=.5],parent='torso'}){
 const span=(a,b)=>Math.max(1,round(a-b))
 j('leg'+key,x,y,z,parent)
 const th=span(y+top,ky-.5)
 b(tm,(x+kx)/2,y+top-th/2,(z+kz)/2,tw,th,td)
 j('shin'+key,kx,ky,kz,'leg'+key)
 const sh=span(ky+1,ay-.5)
 b(sm,(kx+ax)/2,ay-.5+sh/2,(kz+az)/2,sw,sh,sd)
 j('paw'+key,ax,ay,az,'shin'+key)
 b(pm,ax,ay/2,az-toe,pw,round(ay),pd)
}
export function fourLegs(j,b,{x,front,back,hip,knee,ankle=2,bend=.8,parent='torso',rear={},...parts}){
 for(const s of [-1,1])for(const a of [-1,1]){
  const z=a<0?front:back,o=a<0?{}:rear
  limb(j,b,''+(s+2)+(a+2),{...parts,...o,parent,hip:[s*(o.x??x),o.hip??hip,z],knee:[s*(o.x??x),o.knee??knee,z-a*bend],ankle:[s*(o.x??x),ankle,z+(o.set??0)]})
 }
}

// A value that moves through keys [time, value, ease]. The ease shapes the way into its key.
const ways={io:smooth,lin:clamp,in:t=>clamp(t)**2,out:t=>1-(1-clamp(t))**2,snap:t=>1-(1-clamp(t))**4,
 back:t=>{const v=clamp(t)-1;return 1+2.7*v**3+1.7*v**2}}
export function keys(u,...list){
 let [at,value]=list[0]
 for(const [time,next,ease='io'] of list.slice(1)){
  if(u<time){
   const k=u<=at?0:ways[ease]((u-at)/(time-at))
   return Array.isArray(value)?value.map((v,i)=>v+(next[i]-v)*k):value+(next-value)*k
  }
  at=time;value=next
 }
 return value
}
// A knock at the given second that rings and dies away. Use it to settle a stop.
export const ring=(t,at,hz=3,fade=5)=>t<at?0:sin(TAU*hz*(t-at))*Math.exp(-fade*(t-at))

// A four-legged fall: the knees give way, the body rolls onto its -X flank and knocks once. The lower
// legs reach out and the upper ones fold back over the gap between them, so no leg crosses another.
export function topple(q,u,{from=.12,over=.27,down=.49,sink=1.4,dip=8,angle=90,knock=5,body='torso'}={}){
 const kneel=smooth((u-from)/(over-from)),roll=smooth((u-over)/(down-over)),mix=(a,b)=>a*kneel*(1-roll)+b*roll
 q.turn(body,-dip*kneel*(1-roll));q.move(body,0,-sink*kneel*(1-roll),0)
 q.turn('heart',0,0,angle*roll-knock*bounce(u,down+.06,.05))
 q.limp(smooth((u-over+.04)/.06))
 for(const s of sides){
  const low=s<0,k=s+2,out=(low?5:-17)*roll
  q.turn('leg'+k+1,mix(-50,low?20:-20),0,out);q.turn('shin'+k+1,mix(98,low?14:26));q.turn('paw'+k+1,mix(-44,-14))
  q.turn('leg'+k+3,mix(36,low?-22:18),0,out);q.turn('shin'+k+3,mix(-70,low?-12:-30));q.turn('paw'+k+3,mix(34,10))
 }
 return {kneel,roll}
}

function stage(p){
 const {bones,limbs={}}=p,find=Object.fromEntries(bones.map(b=>[b.name,b]))
 const legs=Object.entries(limbs).map(([name,{shin,paw,bend=[0,0,-1],end}])=>{
  for(const n of [name,shin,paw])if(n&&!find[n])throw Error(p.id+' has no bone '+n)
  const hip=find[name].pivot,foot=end??(paw?find[paw].pivot:[hip[0],0,hip[2]])
  return {name,shin,paw,bend,foot,parent:find[name].parent,hip,knee:shin&&find[shin].pivot,hinge:unit(cross(sub(foot,hip),bend))}
 })
 return ()=>{
  const pose={},feet={},loose={},firm={},q={}
  let rest=0,skip=[]
  const get=(n,k,d)=>{
   if(!find[n])throw Error(p.id+' has no bone '+n)
   return (pose[n]??={})[k]??=[d,d,d]
  }
  function check(n){if(!limbs[n])throw Error(p.id+' has no limb '+n)}
  Object.assign(q,{pose,
   // Pitch raises the front, yaw turns to the left of the geometry and roll raises the +X side.
   turn(n,pitch=0,yaw=0,roll=0){const r=get(n,'rotation',0);r[0]-=pitch;r[1]+=yaw;r[2]-=roll},
   move(n,x=0,y=0,z=0){const v=get(n,'position',0);v[0]+=x;v[1]+=y;v[2]+=z},
   size(n,x=1,y=1,z=1){const v=get(n,'scale',1);v[0]*=x;v[1]*=y;v[2]*=z},
   // Shift a foot from its spot on the floor. Pitch lifts the toes.
   foot(n,{x=0,y=0,z=0,pitch=0,yaw=0,roll=0}){
    check(n)
    const f=feet[n]??=[0,0,0,0,0,0]
    ;[x,y,z,pitch,yaw,roll].forEach((v,i)=>{f[i]+=v})
   },
   feet(o){for(const n in limbs)q.foot(n,o)},
   // Carry the whole creature, planted feet included.
   carry(x=0,y=0,z=0){q.move(bones[0].name,x,y,z);q.feet({x,y,z})},
   // Let limbs hang from the body by the given weight. Without names, all of them.
   limp(w,...names){for(const n of names.length?names:Object.keys(limbs)){check(n);loose[n]=clamp(w)}},
   // Hold springs in their posed angle by the given weight.
   firm(w,...names){for(const n of names)firm[n]=clamp(w)},
   // Lower or raise the root until its lowest corner lies on the floor.
   land(w=1,...except){rest=clamp(w);skip=except},
   // Step every limb of a gait. The body dips over each pair of planted feet.
   walk(u,{gait='trot',cycles=1,duty=.6,reach=3,lift=1.2,toe=24,body='torso',bob=0,pitch=0,roll=0,yaw=0,spread=0}={}){
    const phases=typeof gait==='string'?gaits[gait]:gait
    for(const [n,at] of Object.entries(phases)){
     const s=tread(cycles*u-at,duty)
     q.foot(n,{z:reach*s.z,y:lift*s.lift,pitch:toe*s.toe,x:spread*s.lift*Math.sign(find[n].pivot[0])})
    }
    const a=TAU*(cycles*u-duty/2)
    if(bob)q.move(body,0,-bob*cos(2*a),0)
    if(pitch||yaw||roll)q.turn(body,pitch*sin(2*a),yaw*sin(a+PI/2),roll*cos(a))
    q.stride={reach,duty,cycles}
   },
   solve(){
    for(const {name,shin,paw,bend,foot,parent,hip,knee,hinge} of legs){
     const weight=1-(loose[name]??0)
     if(!weight)continue
     const world=place(bones,pose),up=world[parent]??still,f=feet[name]??[0,0,0,0,0,0]
     const own=pose[name]??{},shift=own.position??[0,0,0]
     const inverse=flip(up.R)
     // The way from the hip to the foot, in the space of the parent.
     let d=apply(inverse,sub(add(foot,f),put(up,add(hip,shift)))),slide=[0,0,0]
     const parts=[]
     if(!shin){
      const r=sub(foot,hip)
      parts.push([name,aim(r,d,hinge)])
      slide=times(unit(d),size(d)-size(r))
     }else{
      const upper=sub(knee,hip),lower=sub(foot,knee),A=size(upper),B=size(lower)
      const D=size(d),reach=max(abs(A-B)+.01,min(A+B-.001,D)),dir=unit(d)
      if(D!==reach){slide=times(dir,D-reach);d=times(dir,reach)}
      const along=(A*A-B*B+reach*reach)/(2*reach),out=sqrt(max(0,A*A-along*along))
      const side=unit(sub(bend,times(dir,dot(bend,dir)))),K=add(times(dir,along),times(side,out))
      const M=aim(upper,K,hinge)
      parts.push([name,M],[shin,mul(flip(M),aim(lower,sub(d,K),hinge))])
     }
     let total=up.R
     for(const [n,M] of parts){
      const now=pose[n]?.rotation??[0,0,0],want=angles(M,now)
      total=mul(total,M)
      const r=get(n,'rotation',0)
      want.forEach((v,i)=>{r[i]=now[i]+(v-now[i])*weight})
     }
     if(slide.some(v=>abs(v)>1e-4))slide.forEach((v,i)=>{get(name,'position',0)[i]+=v*weight})
     if(paw){
      const now=pose[paw]?.rotation??[0,0,0]
      const want=angles(mul(flip(total),euler([-f[3],f[4],-f[5]])),now),r=get(paw,'rotation',0)
      want.forEach((v,i)=>{r[i]=now[i]+(v-now[i])*weight})
     }
    }
   }
  })
  // Feet follow the root, so settle both together.
  q.finish=()=>{
   const legsOf=names=>names.filter(n=>pose[n]).map(n=>[n,structuredClone(pose[n])])
   const names=legs.flatMap(l=>[l.name,l.shin,l.paw]).filter(Boolean),before=Object.fromEntries(legsOf(names))
   const reset=()=>{for(const n of names){delete pose[n];if(before[n])pose[n]=structuredClone(before[n])}}
   const root=bones[0].name
   if(rest)for(let pass=0;pass<4;pass++){
    reset();q.solve()
    const low=lowest(bones,pose,skip)
    if(abs(low)<.004)break
    get(root,'position',0)[1]-=low*rest
   }
   reset();q.solve()
   return {pose,firm,rest,skip,stride:q.stride}
  }
  return q
 }
}

// Springs trail behind the bone that carries them. Each one is a weight on a rod: it chases the posed
// direction at its own frequency, swings past it and settles. `hang` keeps the target upright in the
// world. `guard` points at a neighbor, in the space of the parent, that the part must not swing into.
function trail(p,frames,{loop,fade}){
 const {bones,springs={}}=p,count=frames.length-1,sub_=6,dt=1/fps/sub_
 for(const bone of bones){
  const s=springs[bone.name]
  if(!s)continue
  const {hz=2.2,damp=.35,limit=28,hang=0,tip,thick=.5,guard}=s
  const end=tip??middle(bone),rod=sub(end,bone.pivot),length=size(rod)
  const k=(TAU*hz)**2,c=2*damp*TAU*hz
  const poses=frames.map(f=>f.pose)
  const at=poses.map(pose=>{
   const world=place(bones,pose),up=world[bone.parent]??still
   const {rotation=[0,0,0],position=[0,0,0]}=pose[bone.name]??{}
   const root=put(up,add(bone.pivot,position)),R=mul(up.R,euler(rotation))
   let way=apply(R,rod)
   if(hang)way=times(unit(add(times(unit(way),1-hang),times(unit(rod),hang))),length)
   return {up:up.R,root,aimed:apply(R,rod),goal:add(root,way)}
  })
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  let x=at[0].goal,v=[0,0,0]
  const out=[]
  const passes=loop?max(3,ceil(4*fps/count)+1):1
  for(let pass=0;pass<passes;pass++)for(let n=0;n<=count;n++){
   if(n||pass){
    const from=at[n?n-1:count-(loop?0:0)],to=at[n]
    if(n)for(let i=1;i<=sub_;i++){
     const root=mix(from.root,to.root,i/sub_),goal=mix(from.goal,to.goal,i/sub_)
     const drift=times(sub(to.root,from.root),fps)
     v=add(v,times(sub(times(sub(goal,x),k),times(sub(v,drift),c)),dt))
     x=add(x,times(v,dt))
     let arm=sub(x,root)
     if(root[1]+arm[1]<thick&&goal[1]>=thick-1)arm[1]=thick-root[1]
     arm=times(unit(arm),length)
     const want=unit(sub(goal,root))
     if(guard){
      const wall=apply(to.up,guard),over=dot(sub(arm,times(want,length)),wall)
      if(over>0)arm=times(unit(sub(arm,times(wall,over))),length)
     }
     // Keep the swing inside its limit.
     const turn=acos(max(-1,min(1,dot(unit(arm),want))))
     if(turn*deg>limit){
      arm=times(apply(spin(cross(want,arm),limit/deg),want),length)
      v=times(v,.6)
     }
     const next=add(root,arm)
     v=add(v,times(sub(next,x),.5/dt*.2))
     x=next
     const radial=unit(arm),speed=dot(sub(v,drift),radial)
     v=sub(v,times(radial,speed))
    }
   }
   if(pass===passes-1)out[n]=sub(x,at[n].root)
  }
  if(loop)out[0]=out[count]
  out.forEach((arm,n)=>{
   const {up,aimed}=at[n],u=n/count,pose=poses[n]
   let weight=1-(frames[n].firm[bone.name]??0)
   if(fade)weight*=1-smooth((u-1)/fade+1)
   const a=unit(aimed),b=unit(arm),angle=acos(max(-1,min(1,dot(a,b))))*weight
   if(angle<1e-4)return
   const S=spin(cross(a,b),angle),now=pose[bone.name]?.rotation??[0,0,0]
   ;(pose[bone.name]??={}).rotation=angles(mul(mul(flip(up),mul(S,up)),euler(now)),now)
  })
 }
}
function middle(bone){
 const list=(bone.cubes??[]).flatMap(corners)
 if(!list.length)return add(bone.pivot,[0,-4,0])
 const far=[0,1,2].map(i=>(min(...list.map(v=>v[i]))+max(...list.map(v=>v[i])))/2)
 const way=sub(far,bone.pivot)
 return size(way)<.5?add(bone.pivot,[0,-4,0]):add(bone.pivot,times(way,1.6))
}

// Pose every frame of a clip: body first, then feet, then the parts that trail behind.
export function record(p,length,fn,{loop=false,fall=false}={}){
 const make=stage(p),steps=round(length*fps)
 const frames=Array.from({length:steps+1},(_,n)=>{
  const q=make()
  fn(q,loop&&n===steps?0:n/steps,loop&&n===steps?0:n/fps)
  return q.finish()
 })
 trail(p,frames,{loop,fade:!loop&&!fall&&max(.16,.24/length)})
 // A part that swung below the floor lifts the body again.
 for(const {pose,rest,skip} of frames)if(rest){
  const low=lowest(p.bones,pose,skip)
  if(low<0)((pose[p.bones[0].name]??={}).position??=[0,0,0])[1]-=low
 }
 // A whole turn at the end of a loop keeps its angle, so spinners never run backwards.
 if(loop){
  const last=make()
  fn(last,1,steps/fps)
  const {pose}=last.finish()
  for(const [name,{rotation}] of Object.entries(pose))if(rotation)rotation.forEach((v,i)=>{
   const first=frames[0].pose[name]?.rotation?.[i]??0,end=(frames[steps].pose[name]??={}).rotation??=[0,0,0]
   if(abs(v-first)>=359.9)end[i]=first+360*round((v-first)/360)
  })
 }
 return {frames:frames.map(f=>f.pose),stride:frames[0].stride,length}
}
// Drop the keys that a straight line between their neighbors already passes through.
function thin(values,slack){
 const kept=[0]
 let from=0
 for(let to=2;to<values.length;to++){
  const a=values[from],b=values[to],straight=n=>values[n].every((v,i)=>abs(a[i]+(b[i]-a[i])*(n-from)/(to-from)-v)<=slack)
  for(let n=from+1;n<to;n++)if(!straight(n)){kept.push(from=to-1);break}
 }
 return [...kept,values.length-1]
}
export function clip({frames,length},loop){
 const bones={}
 for(const name of new Set(frames.flatMap(Object.keys)))for(const key of ['rotation','position','scale']){
  const rest=key==='scale'?1:0
  const values=frames.map(f=>(f[name]?.[key]??[rest,rest,rest]).map(v=>+v.toFixed(3)||0))
  if(values.every(v=>v.every(x=>x===rest)))continue
  ;(bones[name]??={})[key]=Object.fromEntries(thin(values,key==='rotation'?.02:.002).map(n=>[(n/fps).toFixed(2),values[n]]))
 }
 return {animation_length:length,loop,bones}
}
// Every clip of a creature with limbs or springs, by its short name.
export function act(p,def){
 const once='hold_on_last_frame',out={}
 // Creatures without planted feet name their own ground speed.
 if(def.pace)p.pace=def.pace
 const take=(key,[length,fn],loop,fall)=>{
  const shot=record(p,length,fn,{loop:loop===true,fall})
  out[key]=clip(shot,loop)
  // The ground speed at which planted feet stand still, in blocks per second.
  if(key==='walk'&&shot.stride)p.pace??=+(2*shot.stride.reach*shot.stride.cycles/(shot.stride.duty*length*16)).toFixed(3)
 }
 take('idle',def.clips.idle,true)
 take('walk',def.clips.walk,true)
 take(def.action,def.clips[def.action],once)
 take('hit',Array.isArray(def.clips.hit)?def.clips.hit:[.4,def.clips.hit],once)
 take('death',[def.death[0],def.death[2]],once,true)
 // Steps follow the ground covered. A push can at most double the pace.
 if(p.pace&&(Object.keys(def.limbs??{}).length||def.crawl))
  out.walk.anim_time_update='q.anim_time + q.delta_time * math.min(q.ground_speed, '+ +(2*p.pace).toFixed(2)+') * '+ +(1/p.pace).toFixed(4)
 return out
}
