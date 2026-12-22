// Curves and motion helpers for the machines, on top of the shared ones in crew/curves.mjs. Machines move because
// something drives them, so most of these answer a drive: a cam, a falling weight, a struck plate, a hanging hose.
export * from '../crew/curves.mjs'
import {ease} from '../crew/curves.mjs'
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
// Turn a bone about one axis: spin(k, 'wheel_drum', [1,0,0], t => -360*t).
export const spin=(k,name,axis,f)=>k(name,t=>axis.map(a=>a*f(t)))
// The gentle float of a machine that hovers.
export const nod=(k,{sway=1.5,bob=1,cycles=1}={})=>{
 const wave=x=>Math.sin(2*Math.PI*x)
 k('body',t=>[sway*wave(cycles*t-.2),2*wave(t-.1),sway*wave(cycles*t-.4)])
 k('body',t=>[0,bob*wave(cycles*t),0],'position')
}
