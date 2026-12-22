import {stockEvents} from './vanilla-effects.mjs'
import {corners} from '../_build/depth.mjs'
import {crew} from './crew/index.mjs'
import {perform} from './crew/motion.mjs'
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
  crew[p.id]?.[moving?'walk':'idle']?.(key,p)
  engines[p.id]?.[moving?'walk':'idle']?.(key,p)
 }
 // A walk with a pace, in pixels per second, plays by the distance covered instead of by the clock.
 const {pace}=crew[p.id]??{}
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
 engines[p.id]?.action(act,{drive,p})
 const hit=add('hit',ticks.hit)
 hit('body',t=>mul([16,0,-11],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,1.3*Math.sin(t*Math.PI),2*Math.sin(t*Math.PI)],'position')
 crew[p.id]?.hit?.(hit,p)
 engines[p.id]?.hit(hit,p)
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
const fade=(t,a,b)=>1-ramp(t,a,b)
const shudder=(t,end=.22,rate=7)=>Math.sin(2*Math.PI*rate*t)*fade(t,0,end)
// A soft landing: the curve arrives at b, rebounds slightly and settles by c.
const land=(t,a,b,c=b+.18)=>ramp(t,a,b)-.1*Math.sin(Math.PI*Math.min(1,Math.max(0,(t-b)/(c-b))))
export const deaths={}
// Signature motions that the shared accent curve cannot express. Each overrides only the tracks it names.
// The first three crews keep theirs, and their death clips, beside their models in crew/.
export const rituals={}
for(const [id,{ritual,death,acts}] of Object.entries(crew)){
 deaths[id]=acts?[acts.death[0],acts.death[2].summary]:death
 if(ritual)rituals[id]=ritual
}

// The fourth crew: machines in the Ember Rotor mold. Each engine overrides the tracks it names in the idle,
// walk, signature and hit clips. Spinners close their loops on whole turns. Bubbles and smoke rise from
// their emitter, grow in and shrink away, so the jump back to the emitter happens while they are invisible.
const out=x=>1-(1-Math.max(0,Math.min(1,x)))**2
const nod=(k,{sway=1.5,bob=1,cycles=1})=>{
 k('body',t=>[sway*wave(cycles*t-.2),2*wave(t-.1),sway*wave(cycles*t-.4)])
 k('body',t=>[0,bob*wave(cycles*t),0],'position')
}
const spin=(k,name,axis,f)=>k(name,t=>axis.map(a=>a*f(t)))
const stride=(k,t,{swing=22,lift=34,length=21})=>{
 for(const [s,d] of [['l',0],['r',.5]]){
  const a=t=>swing*wave(t-d),up=t=>Math.max(0,Math.cos(2*Math.PI*(t-d)))
  k('leg_'+s,t=>[a(t)-.3*lift*up(t),0,0])
  k('shin_'+s,t=>[lift*up(t),0,0])
 }
 k('body',t=>[0,-length*(1-Math.cos(swing*Math.abs(wave(t))*Math.PI/180)),0],'position')
}
export const engines={
 bilge_rotor:{
  idle(k){
   spin(k,'wheel_rotor',[0,1,0],t=>1080*t)
   k('handle',t=>[6*wave(t-.3),0,0])
  },
  walk(k){
   spin(k,'wheel_rotor',[0,1,0],t=>720*t)
   k('handle',t=>[-10+4*wave(2*t),0,0])
  },
  action(k,{drive}){
   spin(k,'wheel_rotor',[0,1,0],t=>360*t+720*ease(t))
   k('handle',t=>[-40*drive(t)*(.5+.5*Math.cos(8*Math.PI*t)),0,0])
   k('body',t=>[0,1.5*drive(t)*wave(4*t),0],'position')
  },
  hit(k){
   spin(k,'wheel_rotor',[0,1,0],t=>140*t)
  }
 },
 screw_sub:{
  idle(k){
   spin(k,'wheel_screw',[0,0,1],t=>1080*t)
   k('periscope',t=>[0,40*wave(t),0])
  },
  walk(k){
   spin(k,'wheel_screw',[0,0,1],t=>1440*t)
   k('body',t=>[-3,0,3*wave(t)])
   k('periscope',t=>[0,10*wave(t),0])
  },
  action(k,{drive}){
   const dip=t=>Math.sin(Math.PI*ramp(t,.1,.85))
   spin(k,'wheel_screw',[0,0,1],t=>720*t+1440*ease(t))
   k('body',t=>[-24*Math.sin(2*Math.PI*ramp(t,.1,.85))*fade(t,.6,.85),0,4*dip(t)*wave(2*t)])
   k('body',t=>[0,-3*dip(t),0],'position')
   k('periscope',t=>[0,90*drive(t),0])
   k('periscope',t=>[0,-4*drive(t),0],'position')
  },
  hit(k){
   spin(k,'wheel_screw',[0,0,1],t=>180*t)
  }
 },
 paddle_tug:{
  idle(k){
   k('body',t=>[.8*wave(t),0,1.2*wave(t-.25)])
  },
  walk(k){
   for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>-360*t)
   k('body',t=>[.8*wave(2*t),0,0])
  },
  action(k,{drive}){
   const toot=t=>ramp(t,.2,.3)*fade(t,.55,.7)
   k('body',t=>[-5*toot(t)+2*Math.sin(Math.PI*ramp(t,.6,.9)),0,1.5*toot(t)*wave(6*t)])
   for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>12*drive(t)*wave(t))
  },
  hit(k){
   for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>20*Math.sin(Math.PI*t))
  }
 },
 winch_crawler:{
  idle(k){
   k('boom',t=>[0,12*wave(t),0])
   k('hook',t=>[0,0,4*wave(t-.2)])
   k('cable',t=>[0,0,4*wave(t-.2)])
  },
  walk(k){
   k('boom',t=>[0,0,0])
   k('hook',t=>[-6+2*wave(2*t),0,0])
   k('cable',t=>[-6+2*wave(2*t),0,0])
  },
  action(k,{drive}){
   const drop=t=>8*(ramp(t,.1,.4)-ramp(t,.55,.9))
   k('boom',t=>[-8*drive(t),0,0])
   spin(k,'wheel_drum',[1,0,0],t=>-120*drop(t))
   k('hook',t=>[0,-drop(t),0],'position')
   k('hook',t=>[0,30*Math.sin(Math.PI*ramp(t,.4,.55)),0])
   k('cable',t=>[1,1+drop(t)/6,1],'scale')
  },
  hit(k){
   k('hook',t=>[16*Math.sin(Math.PI*t),0,0])
   k('cable',t=>[16*Math.sin(Math.PI*t),0,0])
  }
 },
 beacon_buoy:{
  idle(k){
   spin(k,'wheel_lamp',[0,1,0],t=>720*t)
   k('body',t=>[0,-.6*(.5+.5*wave(2*t)),0],'position')
   k('foot',t=>[0,.6*(.5+.5*wave(2*t)),0],'position')
  },
  walk(k){
   const air=t=>Math.sin(Math.PI*ramp(t,.15,.85)),squash=t=>Math.max(0,1-Math.min(t,1-t)/.15)
   spin(k,'wheel_lamp',[0,1,0],t=>360*t)
   k('body',t=>[-6*air(t),0,0])
   k('body',t=>[0,7*air(t)-1.5*squash(t),0],'position')
   k('foot',t=>[0,-3*air(t)+1.5*squash(t),0],'position')
   k('foot',t=>[6*air(t),0,0])
  },
  action(k,{drive}){
   spin(k,'wheel_lamp',[0,1,0],t=>360*t+1440*ease(t))
   k('body',t=>[0,1.5*drive(t)+.4*drive(t)*wave(8*t),0],'position')
   k('foot',t=>[0,-1.5*drive(t),0],'position')
  },
  hit(k){
   spin(k,'wheel_lamp',[0,1,0],t=>90*t)
   k('foot',t=>[0,1.5*Math.sin(Math.PI*t),0],'position')
  }
 },
 bell_strider:{
  idle(k){
   for(const s of ['l','r']){
    k('leg_'+s,t=>[-4*(.5+.5*wave(t)),0,0])
    k('shin_'+s,t=>[8*(.5+.5*wave(t)),0,0])
   }
   k('body',t=>[0,-21*(1-Math.cos(4*(.5+.5*wave(t))*Math.PI/180))-.4*(.5+.5*wave(t)),0],'position')
   k('body',t=>[1.5*wave(t-.3),4*wave(t),0])
  },
  walk(k){
   stride(k,0,{})
   k('body',t=>[0,5*wave(t),2.5*wave(t)])
  },
  action(k,{drive}){
   for(const s of ['l','r']){
    k('leg_'+s,t=>[-14*drive(t),0,0])
    k('shin_'+s,t=>[28*drive(t),0,0])
   }
   k('body',t=>[-6*drive(t),0,1.5*drive(t)*wave(6*t)])
  },
  hit(k){
   for(const s of ['l','r'])k('shin_'+s,t=>[14*Math.sin(Math.PI*t),0,0])
  }
 }
}
Object.assign(deaths,{
 bilge_rotor:[2.2,'The death clip winds the rotor down, drops the pump onto the quay and tips it over onto its spout with the handle hanging loose.',(k,p)=>{
  spin(k,'wheel_rotor',[0,1,0],t=>540*out(t/.6))
  k('body',t=>[0,1.5*Math.sin(Math.PI*ramp(t,0,.2))-14*land(t,.2,.55),0],'position')
  k('body',t=>[4*shudder(t,.25,6),20*ramp(t,.1,.6),78*land(t,.5,.8,.92)])
  k('handle',t=>[30*ramp(t,.55,.9),0,0])
 },.6],
 screw_sub:[2,'The death clip lets the screw spin down, sinks the submarine nose first onto the seabed and rolls it onto its side.',(k,p)=>{
  spin(k,'wheel_screw',[0,0,1],t=>720*out(t/.5))
  k('body',t=>[0,-12*land(t,.15,.6),0],'position')
  k('body',t=>[-16*Math.sin(Math.PI*ramp(t,.1,.6)),10*ramp(t,.2,.8),-62*land(t,.5,.85,.95)])
  k('periscope',t=>[0,0,0],'position')
  k('periscope',t=>[-30*ramp(t,.3,.7),0,0])
 },.55],
 paddle_tug:[2,'The death clip gives a last weak toot, lets the tug lurch forward on its wheels and tips it over onto one paddle box.',(k,p)=>{
  for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>-80*out(t/.4))
  k('body',t=>[6*Math.sin(Math.PI*ramp(t,.05,.35)),0,64*land(t,.35,.7,.85)])
  k('body',t=>[0,0,0],'position')
 },.65],
 winch_crawler:[2.2,'The death clip lets the hook drop to the floor, sags the crane arm and tips the crawler over onto its side.',(k,p)=>{
  const drop=t=>12*ramp(t,.05,.35)
  k('hook',t=>[0,-drop(t),0],'position')
  k('cable',t=>[1,1+drop(t)/6,1],'scale')
  spin(k,'wheel_drum',[1,0,0],t=>-120*drop(t))
  k('boom',t=>[-16*ramp(t,.2,.6),0,0])
  k('body',t=>[3*shudder(t,.3,5),0,-70*land(t,.4,.75,.88)])
  k('body',t=>[0,0,0],'position')
 },.7],
 beacon_buoy:[2,'The death clip spins the beacon to a stop, buckles the spring and topples the buoy onto its side.',(k,p)=>{
  spin(k,'wheel_lamp',[0,1,0],t=>360*out(t/.5))
  k('foot',t=>[0,2.5*ramp(t,.05,.3),0],'position')
  k('body',t=>[0,-2.5*ramp(t,.05,.3),0],'position')
  k('body',t=>[3*shudder(t,.3,6),0,84*land(t,.3,.68,.82)])
 },.6],
 bell_strider:[2.4,'The death clip buckles both knees, sets the bell down on its skirt and tips it forward onto its porthole.',(k,p)=>{
  for(const s of ['l','r']){
   k('leg_'+s,t=>[-60*ramp(t,.05,.45),0,(s==='l'?-1:1)*10*ramp(t,.3,.6)])
   k('shin_'+s,t=>[120*ramp(t,.05,.45),0,0])
  }
  k('body',t=>[0,-14*ramp(t,.05,.45),0],'position')
  k('body',t=>[4*shudder(t,.3,5)-30*land(t,.5,.8,.9),0,0])
 },.5]
})
