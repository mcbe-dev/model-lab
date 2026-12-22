import {stockEvents} from './vanilla-effects.mjs'
import {corners} from '../_build/depth.mjs'
import {crew} from './crew/index.mjs'
import {perform} from './crew/motion.mjs'
import {machines} from './fleet/index.mjs'
// Every creature and machine keeps its own tracks beside its model.
const cast={...crew,...machines}
const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/n).map(x=>+x.toFixed(3))]))
const mul=(v,k)=>v.map(a=>a*k)
const wave=x=>Math.sin(2*Math.PI*x)
const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
export function animate(p){
 if(crew[p.id]?.acts)return perform(p,crew[p.id])
 const clips={}
 // Clip lengths in ticks. A creature may set its own.
 const ticks={idle:52,walk:20,action:32,hit:9,...p.ticks}
 const add=(name,n,loop='hold_on_last_frame')=>{
  const bones={}
  const effects=stockEvents(p,name)
  clips['animation.modelling.'+p.id+'.'+name]={animation_length:n/20,loop,bones,...Object.keys(effects).length?{particle_effects:effects}:{}}
  const key=(bone,f,channel='rotation')=>{
   const target=bones[bone]??={}
   target[channel]=times(n,t=>{
    const v=f(t)
    return channel==='rotation'?[-v[0],v[1],-v[2]]:v
   })
  }
  // The leg solver in crew/gait.mjs reads the tracks written so far.
  return Object.assign(key,{bones,ticks:n})
 }
 for(const moving of [false,true]){
  const key=add(moving?'walk':'idle',moving?ticks.walk:ticks.idle,true)
  // A wheeled rig keeps its carriage level and still. Only the passenger sways.
  const carriage=p.wheel?0:1
  key('body',t=>[0,carriage*(p.ground?(moving?.7:.2)*Math.abs(wave(t)):(moving?1.6:1)*wave(t)),0],'position')
  key('body',t=>[moving&&!p.ground?-9:1.6*wave(t),3*wave(t),wave(t)*(moving?4:1.6)].map(v=>v*carriage))
  for(const [name,{wave:w,phase,gait}] of Object.entries(p.joints)){
   if(name==='lid'||p.wheel&&name.startsWith('wheel_'))continue
   // Boots and stride legs swing only while walking. Gait adds a faster travel offset, such as a bird's head bob.
   const leg=name.startsWith('boot')||name.startsWith('stride'),rate=moving&&gait?.rate||1
   key(name,t=>mul(w,wave(rate*t-phase)*(moving?(leg?4:p.wheel?.6:1.55):leg?.04:1)))
   if(moving&&gait)key(name,t=>mul(gait.position,wave(gait.rate*t-phase)),'position')
   // Eyes close for three frames once per idle loop.
   if(!moving&&name.startsWith('blink'))key(name,t=>[1,{31:.45,32:.1,33:.45}[Math.round(t*ticks.idle)]??1,1],'scale')
  }
  if(p.wheel&&moving){
   // Each turn rolls the rim 2πr, about 1.37 blocks for a 3.5 px wheel. Two turns per one-second cycle
   // cover about 2.7 blocks per second, a brisk stroll. Whole turns keep the loop seamless.
   for(const name of Object.keys(p.joints))if(name.startsWith('wheel_'))key(name,t=>[-720*t,0,0])
  }
  cast[p.id]?.[moving?'walk':'idle']?.(key,p)
 }
 // A walk with a pace, in pixels per second, plays by the distance covered instead of by the clock.
 const {pace}=cast[p.id]??{}
 if(pace)clips['animation.modelling.'+p.id+'.walk'].anim_time_update='q.anim_time + q.delta_time * math.min(q.ground_speed, 3) * '+ +(16/pace).toFixed(4)
 const act=add(p.action,ticks.action)
 const drive=t=>ease((t-.16)/.29)-ease((t-.68)/.32)
 const strike=t=>p.action==='bite'?ease(t/.34)-1.35*ease((t-.34)/.1)+.35*ease((t-.59)/.41):drive(t)
 act('body',t=>[p.action==='bite'?-6*strike(t):4*wave(t),-8*wave(t),p.action==='shake'?16*Math.sin(10*Math.PI*t)*drive(t):0])
 if(p.action==='puff')act('body',t=>{const s=+(1+.3*drive(t)).toFixed(3);return [s,s,s]},'scale')
 act('body',t=>[0,p.ground?0:(p.action==='jet'?4:1.4)*drive(t),p.action==='bite'?-4*drive(t):0],'position')
 for(const [name,{accent,phase}] of Object.entries(p.joints)){
  if(name.startsWith('pin')){
   const a=+name.slice(3)*Math.PI/4
   act(name,t=>mul([Math.sin(a),Math.cos(a),0],3*drive(t)),'position')
  }else if(name==='lid')act(name,t=>mul(accent,drive(t)))
  else act(name,t=>mul(accent,strike(t)-(p.action==='bite'?0:.18*wave(t-phase)*Math.sin(Math.PI*t))))
  const {reach}=p.joints[name]
  if(reach)act(name,t=>mul(reach,drive(t)),'position')
 }
 rituals[p.id]?.(act,{drive,strike,p})
 const hit=add('hit',ticks.hit)
 hit('body',t=>mul([16,0,-11],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,1.3*Math.sin(t*Math.PI),2*Math.sin(t*Math.PI)],'position')
 cast[p.id]?.hit?.(hit,p)
 const [length,,die,contact]=deaths[p.id]
 die(add('death',length*20),p)
 if(contact!==undefined)rest(p,clips['animation.modelling.'+p.id+'.death'],contact)
 return clips
}
// Lowest point of the posed rig, in model pixels, at keyframe time. Bones turn the way the game and the
// offline renderer turn them: exported X and Z against the axes, Y with them, applied X then Y then Z.
function lowest(p,clip,time){
 const turn=([x,y,z],[a,b,c])=>{
  ;[y,z]=[Math.cos(a)*y-Math.sin(a)*z,Math.sin(a)*y+Math.cos(a)*z]
  ;[x,z]=[Math.cos(b)*x+Math.sin(b)*z,-Math.sin(b)*x+Math.cos(b)*z]
  return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z]
 }
 const place={}
 let min=Infinity
 for(const {name,pivot,parent,cubes} of p.bones){
  const track=clip.bones[name]??{},at=c=>track[c]?.[time]??[0,0,0]
  const r=at('rotation').map((v,i)=>v*(i===1?1:-1)*Math.PI/180),move=at('position')
  const f=place[name]=v=>{const w=turn(v.map((n,i)=>n-pivot[i]),r).map((n,i)=>n+pivot[i]+move[i]);return parent?place[parent](w):w}
  for(const cube of cubes)for(const corner of corners(cube))min=Math.min(min,f(corner)[1])
 }
 return min
}
// Keep the dying rig out of the seabed. Before contact the root only lifts what would sink through the floor.
// From contact on it pins the lowest point to the floor, so the body neither hovers nor sinks.
// The root stays unanimated, so the lift goes on the body.
function rest(p,clip,contact){
 const keys=Object.keys(clip.bones.body.rotation),n=keys.length-1,body=clip.bones.body.position
 const lift=keys.map((time,i)=>{
  const y=lowest(p,clip,time),pin=ramp(i/n,contact-.08,contact)
  return -y*pin+Math.max(0,-y)*(1-pin)
 })
 keys.forEach((time,i)=>{body[time]=body[time].map((v,j)=>j===1?+(v+lift[i]).toFixed(3):v)})
}
// Each entry gives the death length, the README summary, the clip and the clip fraction from which the rig rests on the floor. Death clips hold their last pose. Each rig shudders, loses its signature
// motion and comes to rest on the seabed without passing through it.
const ramp=(t,a,b)=>ease((t-a)/(b-a))
export const deaths={}
// Signature motions that the shared accent curve cannot express. Each overrides only the tracks it names.
// They live beside the models in crew/ and fleet/, and so do the death clips.
export const rituals={}
for(const [id,{ritual,death,acts}] of Object.entries(cast)){
 deaths[id]=acts?[acts.death[0],acts.death[2].summary]:death
 if(ritual)rituals[id]=ritual
}
