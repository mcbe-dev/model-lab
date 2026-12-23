// Curves and motion helpers for the machines, on top of the shared ones in crew/curves.mjs. Machines move because
// something drives them, so most of these answer a drive: a cam, a falling weight, a struck plate, a hanging hose.
export * from '../crew/curves.mjs'
import {corners} from '../../_build/depth.mjs'
import {ease,bone} from '../crew/curves.mjs'
import {frame,matrix,angles,apply,flip,times} from '../crew/gait.mjs'
// Eased poses at given moments: cue(t, [start, value], [time, value, shape], ...). The shape eases into that key.
export const cue=(t,first,...keys)=>{
 let [a,x]=first
 if(t<=a)return x
 for(const [b,y,shape=ease] of keys){
  if(t<=b)return x+(y-x)*shape(Math.min(1,(t-a)/(b-a)))
  ;[a,x]=[b,y]
 }
 return x
}
// Shapes for a cue: a drop gathers speed, a push spends it, a motor runs even.
export const fall=u=>u*u
export const out=u=>1-(1-Math.max(0,Math.min(1,u)))**2
export const even=u=>u
// A struck part rings: it swings back and forth from the blow and dies out.
export const chime=(t,at,rate,decay)=>t<=at?0:Math.sin(2*Math.PI*rate*(t-at))*Math.exp(-(t-at)*decay)
// A part that hangs or trails, such as a hook, a hose or a whip aerial. It chases drive(t), in degrees or pixels,
// on a damped spring that swings `rate` times a second and loses `damp` of critical, so it lags, overshoots and
// settles. `seconds` is the clip length. A loop runs until the swing repeats, so its ends meet.
export function follow(seconds,drive,{rate=2,damp=.25,loop=false}={}){
 const steps=Math.round(seconds*20),fine=12,dt=seconds/(steps*fine),w=2*Math.PI*rate,track=[]
 let x=drive(0),v=0
 for(let turn=loop?-12:0;turn<=0;turn++)for(let i=0;i<=steps*fine;i++){
  if(turn===0&&i%fine===0)track.push(x)
  if(i===steps*fine)break
  v+=(w*w*(drive(i/(steps*fine))-x)-2*damp*w*v)*dt
  x+=v*dt
 }
 if(loop){const gap=track.at(-1)-track[0];track.forEach((_,i)=>{track[i]-=gap*i/steps})}
 return t=>{const u=Math.max(0,Math.min(1,t))*steps,i=Math.min(steps-1,Math.floor(u));return track[i]+(track[i+1]-track[i])*(u-i)}
}
// Sets a bone down in the world, whatever its parents do. spot(t) gives at, the place of its pivot, and turn, its
// angles to the floor. Without at, the bone stays on its joint and only the angles are set. Write the parents' tracks
// first. Wheels keep the floor this way while the hull rocks above them, and a hook hangs plumb from a swinging jib.
export function settle(k,p,name,spot){
 const b=bone(p,name)
 let last
 const keys=Array.from({length:k.ticks+1},(_,i)=>{
  const {m,t}=frame(k,p,b.parent,i),{at,turn=[0,0,0]}=spot(i/k.ticks),back=flip(m)
  // Angles count on from the last key, so a wheel may turn as often as it likes.
  const r=angles(times(back,matrix(turn)))
  last=r.map((v,j)=>v+360*Math.round(((last??turn)[j]-v)/360))
  return {r:last,q:at&&apply(back,at.map((v,j)=>v-t[j])).map((v,j)=>v-b.pivot[j])}
 })
 const key=t=>keys[Math.round(t*k.ticks)]
 k(name,t=>key(t).r)
 if(keys[0].q)k(name,t=>key(t).q,'position')
}
// Rests the body on the floor by the cubes of the named bones. Until from, a fraction of the clip, it only lifts them
// clear of the floor. After that it keeps the lowest corner on it. Call it after the body's tracks and before the limbs
// that are set down in the world.
export function ground(k,p,names,from=1){
 const y=k.bones.body.position
 for(let i=0;i<=k.ticks;i++){
  const low=Math.min(...names.flatMap(name=>{const {m,t}=frame(k,p,name,i);return bone(p,name).cubes.flatMap(corners).map(c=>apply(m,c)[1]+t[1])}))
  const pin=ease((i/k.ticks-from)/.06),key=(i/20).toFixed(2)
  y[key]=y[key].map((v,j)=>j===1?+(v-low*pin+Math.max(0,-low)*(1-pin)).toFixed(3):v)
 }
}
// The swing of a load that hangs from point on a parent bone, driven by the way that point moves: [forward, sideways]
// in degrees, for the turn of a bone that settle() keeps plumb. The point leads and the load lags. Write the parents'
// tracks first. length is the rope in pixels. pull adds a steady lean, such as drag in a walk.
export function sway(k,p,parent,point,{length=14,damp=.12,gravity=300,loop=false,pull=[0,0]}={}){
 const n=k.ticks,fine=10,dt=1/20/fine,w=Math.sqrt(gravity/length),at=[]
 for(let i=0;i<=n;i++){const {m,t}=frame(k,p,parent,i);at.push(apply(m,point).map((v,j)=>v+t[j]))}
 const spot=i=>at[loop?(i+n)%n:Math.max(0,Math.min(n,i))],speed=i=>[0,2].map(j=>(spot(i+1)[j]-2*spot(i)[j]+spot(i-1)[j])*400)
 let a=[0,0],v=[0,0],track=[]
 for(let turn=loop?-10:0;turn<=0;turn++)for(let i=0;i<=n;i++){
  if(turn===0)track.push(a.map(x=>x*180/Math.PI))
  if(i===n)break
  const [x,z]=speed(i),push=[z/length,-x/length]
  for(let j=0;j<fine;j++){
   v=v.map((s,c)=>s+(-w*w*a[c]-2*damp*w*s+push[c])*dt)
   a=a.map((s,c)=>s+v[c]*dt)
  }
 }
 if(loop){const gap=track[n].map((x,c)=>x-track[0][c]);track=track.map((q,i)=>q.map((x,c)=>x-gap[c]*i/n))}
 return t=>track[Math.round(t*n)].map((x,c)=>x+pull[c])
}
// Turn a bone about one axis: spin(k, 'wheel_drum', [1,0,0], t => -360*t).
export const spin=(k,name,axis,f)=>k(name,t=>axis.map(a=>a*f(t)))
// The gentle float of a machine that hovers.
export const nod=(k,{sway=1.5,bob=1,cycles=1}={})=>{
 const wave=x=>Math.sin(2*Math.PI*x)
 k('body',t=>[sway*wave(cycles*t-.2),2*wave(t-.1),sway*wave(cycles*t-.4)])
 k('body',t=>[0,bob*wave(cycles*t),0],'position')
}
