// Shared helpers for the sampled menagerie clips.
const {sin,cos,PI,max,min,abs}=Math
export const TAU=2*PI
export const clamp=t=>max(0,min(1,t))
export const smooth=t=>{const v=clamp(t);return v*v*(3-2*v)}
// A bump that rises and falls inside [a,b].
export const hump=(u,a,b)=>u<=a||u>=b?0:sin(PI*(u-a)/(b-a))**2
// Ease in to 1 at a..b, hold, ease out to 0 at c..d.
export const hold=(u,a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)))
// Scale an eye or lid closed for 0.16 s.
export const shut=(u,at,length)=>1-.88*hump(u,at-.08/length,at+.08/length)
export const sides=[-1,1]

export function poser(){
 const pose={}
 const get=(n,k,d)=>(pose[n]??={})[k]??=[d,d,d]
 return {pose,
  // Pitch raises the front, yaw turns to the left of the geometry and roll raises the +X side.
  turn(n,pitch=0,yaw=0,roll=0){const r=get(n,'rotation',0);r[0]-=pitch;r[1]+=yaw;r[2]-=roll},
  move(n,x=0,y=0,z=0){const v=get(n,'position',0);v[0]+=x;v[1]+=y;v[2]+=z},
  size(n,x=1,y=1,z=1){const v=get(n,'scale',1);v[0]*=x;v[1]*=y;v[2]*=z}}
}
export function sample(length,fn,loop){
 const steps=Math.round(length*20),frames=[]
 for(let n=0;n<=steps;n++){const q=poser();fn(q,n/steps,n/20);frames.push(q.pose)}
 const bones={}
 for(const name of new Set(frames.flatMap(Object.keys)))for(const key of ['rotation','position','scale']){
  const rest=key==='scale'?1:0
  const values=frames.map(f=>(f[name]?.[key]??[rest,rest,rest]).map(v=>+v.toFixed(3)||0))
  if(values.every(v=>v.every(x=>x===rest)))continue
  ;(bones[name]??={})[key]=Object.fromEntries(values.map((v,n)=>[(n/20).toFixed(2),v]))
 }
 return {animation_length:length,loop,bones}
}

// Lower the body and lift each leg by the same amount so the feet stay planted.
export function sink(q,v,legs){
 q.move('heart',0,-v,0)
 for(const leg of legs)q.move(leg,0,v,0)
}
// Pendulum legs: the stance leg drops the body by its arc and the swing leg lifts.
export function stride(q,u,legs,{swing,length,lift,cycles=1}){
 let drop=0
 for(const [name,phase] of legs){
  const a=TAU*cycles*u+phase,angle=swing*sin(a)
  q.turn(name,angle)
  q.move(name,0,lift*max(0,cos(a))**2,0)
  drop=max(drop,length*(1-cos(angle*PI/180)))
 }
 q.move('heart',0,-drop,0)
}
// Keep legs vertical and on the floor while the body pitches around its pivot.
export function brace(q,pitch,legs,pivot){
 const r=pitch*PI/180
 for(const [name,z] of legs){
  q.turn(name,-pitch)
  q.move(name,0,(z-pivot)*sin(r),0)
 }
}
// A hit snaps back at once, overshoots a little and settles.
export const recoil=u=>sin(PI*u)*(1-.45*u)-.22*sin(TAU*u)*u
export const diagonal=[['leg11',0],['leg33',0],['leg13',PI],['leg31',PI]]
export const quad=['leg11','leg13','leg31','leg33']
// Fall under gravity, a short knock on contact and a shake that dies away by the given time.
export const drop=t=>clamp(t)**2
export const bounce=(u,at,width)=>max(0,1-abs(u-at)/width)**2
export const shudder=(u,until,cycles,phase=0)=>sin(TAU*cycles*u+phase)*(1-smooth(u/until))
// Sitting on the haunches: the front rises, the rear legs fold and every paw stays on the floor.
export function sit(q,w,{pitch,lift,front,back}){
 q.turn('heart',pitch*w)
 q.move('heart',0,lift*w,0)
 brace(q,pitch*w,[...front.map(n=>[n,-4]),...back.map(n=>[n,5])],1)
}
// Fold four legs as the body rolls onto its right flank.
export function flank(p,u,{start,kneel}){
 const roll=smooth((u-start)/.32)
 for(const s of sides)for(const a of sides){
  const front=a<0
  p.turn('leg'+(s+2)+(a+2),front?-34*kneel*(1-roll)+14*roll:12*kneel*(1-roll)-10*roll,0,s*8*roll)
 }
 return roll
}
