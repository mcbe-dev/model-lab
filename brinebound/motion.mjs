import {corners} from '../_build/depth.mjs'
const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/n).map(x=>+x.toFixed(3))]))
const mul=(v,k)=>v.map(a=>a*k)
const wave=x=>Math.sin(2*Math.PI*x)
const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
export function animate(p){
 const clips={}
 const add=(name,n,loop='hold_on_last_frame')=>{
  const bones={}
  clips['animation.modelling.'+p.id+'.'+name]={animation_length:n/20,loop,bones}
  return (bone,f,channel='rotation')=>{
   const target=bones[bone]??={}
   target[channel]=times(n,t=>{
    const v=f(t)
    return channel==='rotation'?[-v[0],v[1],-v[2]]:v
   })
  }
 }
 for(const moving of [false,true]){
  const key=add(moving?'walk':'idle',moving?20:52,true)
  // A wheeled rig keeps its carriage level and still. Only the passenger sways.
  const carriage=p.wheel?0:1
  key('body',t=>[0,carriage*(p.ground?(moving?.7:.2)*Math.abs(wave(t)):(moving?1.6:1)*wave(t)),0],'position')
  key('body',t=>[moving&&!p.ground?-9:1.6*wave(t),3*wave(t),wave(t)*(moving?4:1.6)].map(v=>v*carriage))
  for(const [name,{wave:w,phase}] of Object.entries(p.joints)){
   if(name==='lid'||p.wheel&&name.startsWith('wheel_'))continue
   key(name,t=>mul(w,wave(t-phase)*(moving?(name.startsWith('boot')?4:p.wheel?.6:1.55):name.startsWith('boot')?.04:1)))
  }
  if(p.wheel&&moving){
   // Each turn rolls the rim 2πr, about 1.37 blocks for a 3.5 px wheel. Two turns per one-second cycle
   // cover about 2.7 blocks per second, a brisk stroll. Whole turns keep the loop seamless.
   for(const name of Object.keys(p.joints))if(name.startsWith('wheel_'))key(name,t=>[-720*t,0,0])
  }
 }
 const act=add(p.action,32)
 const drive=t=>ease((t-.16)/.29)-ease((t-.68)/.32)
 const strike=t=>p.action==='bite'?ease(t/.34)-1.35*ease((t-.34)/.1)+.35*ease((t-.59)/.41):drive(t)
 act('body',t=>[p.action==='bite'?-6*strike(t):4*wave(t),-8*wave(t),0])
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
 const hit=add('hit',9)
 hit('body',t=>mul([16,0,-11],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,1.3*Math.sin(t*Math.PI),2*Math.sin(t*Math.PI)],'position')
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
// Turn a joint so the far end rises (positive) or droops along its outward direction.
const lift=([x,,z],deg)=>{const r=Math.hypot(x,z)||1;return [-z/r*deg,0,x/r*deg]}
const joint=(p,name)=>p.bones.find(b=>b.name===name)
export const deaths={
 abyssal_keymaster:[2.4,'The death clip shudders through the mantle, lowers the gate key, tips the anchor over and lets the helmet slump as the arms settle flat on the seabed.',(k,p)=>{
  k('body',t=>[0,-1.2*shudder(t)-1.5*land(t,.22,.78),0],'position')
  k('body',t=>[3*shudder(t)-14*ramp(t,.25,.8),4*shudder(t,.22,5)+8*ramp(t,.3,.9),-12*ramp(t,.3,.85)])
  for(const {name,pivot} of p.bones)if(name.startsWith('arm_')){
   const s=name[4]==='l'?-1:1,i=+name[5],n=+name.slice(7),lag=n*.05+i*.03
   // The base joints counter the slump so the lower arms settle on the floor.
   const pose=i===0?[0,0,-s*(n===1?18:10)]:n===1?lift(pivot,10).map((v,j)=>v+[14,0,12][j]):lift(pivot,-2)
   k(name,t=>pose.map(v=>v*land(t,.2+lag,.75+lag)+2*s*shudder(t)))
  }
  k('anchor',t=>[-10*ramp(t,.3,.8),-30*ramp(t,.3,.8),62*land(t,.3,.75)])
  k('key',t=>[18*ramp(t,.3,.75),40*ramp(t,.2,.6),-30*ramp(t,.25,.8)])
 },0],
 lantern_maw:[2.2,'The death clip gapes the jaw, rolls the fish onto its side and lets the lamp sag by its mouth as it sinks to the seabed.',(k,p)=>{
  k('body',t=>[0,1.5*Math.sin(Math.PI*ramp(t,0,.35))-5.6*land(t,.5,.88),0],'position')
  k('body',t=>[-8*Math.sin(Math.PI*ramp(t,0,.4))+4*ramp(t,.5,.9),6*shudder(t,.3,5),-96*ramp(t,.3,.82)])
  k('jaw',t=>[26*ramp(t,.1,.45)-6*ramp(t,.6,.95),0,0])
  for(const s of [-1,1])k('fin'+(s+1),t=>[10*shudder(t,.4,6),0,-34*s*ramp(t,.1,.42)])
  k('tail',t=>[0,-30*shudder(t,.45,3),0])
  k('rod',t=>[-10*ramp(t,.15,.5)+8*ramp(t,.45,.85),0,14*ramp(t,.5,.9)])
  k('lamp',t=>[-14*ramp(t,.4,.9),0,40*ramp(t,.45,.9)+8*shudder(t,.6,4)])
 },0.5],
 rose_medusa:[2,'The death clip gives two weakening pulses before the bell flares open and the filaments splay across the seabed.',(k,p)=>{
  const beat=t=>Math.sin(Math.PI*ramp(t,0,.16))+.55*Math.sin(Math.PI*ramp(t,.18,.36))
  k('body',t=>[0,1.2*beat(t)-5.8*land(t,.3,.88),0],'position')
  k('body',t=>[4*ramp(t,.4,.9),18*ramp(t,.3,1),-6*ramp(t,.4,.9)])
  for(let i=0;i<8;i++){
   const {wave:w,accent}=p.joints['petal'+i],{pivot}=joint(p,'thread'+i)
   k('petal'+i,t=>accent.map((v,j)=>v*(.6*beat(t)-.9*ramp(t,.45,.9))+w[j]*.3*shudder(t,.3,4)))
   k('thread'+i,t=>lift(pivot,(8+(i%3)*4)*ramp(t,.3,.8)+42*ramp(t,.35,.8)))
   k('tip'+i,t=>lift(pivot,(i%2?18:26)*ramp(t,.55,1)))
  }
 },0.4],
 wreck_lamplighter:[2.4,'The death clip lowers the lamp, buckles the knees and topples the diver backwards onto the air tank.',(k,p)=>{
  // The diver topples backwards around the buckled knees, not the hips.
  const fall=t=>land(t,.4,.82,.95),tip=t=>-12*ramp(t,0,.15)*fade(t,.15,.4)+90*fall(t),knee=10,rad=Math.PI/180
  k('body',t=>[tip(t),4*shudder(t,.3,3),3*Math.sin(Math.PI*ramp(t,0,.45))])
  k('body',t=>{const a=tip(t)*rad;return [0,-.5*ramp(t,.12,.4)+knee*(Math.cos(a)-1)+1.5*fall(t),knee*Math.sin(a)]},'position')
  for(const s of [-1,1]){
   k('boot'+(s+1),t=>[-8*ramp(t,.15,.45)*fade(t,.5,.85)+(s<0?-8:6)*ramp(t,.6,.95),0,s*4*ramp(t,.5,.9)])
   k('sleeve'+(s+1),t=>s<0?[-30*ramp(t,.05,.35)*fade(t,.45,.8)-24*ramp(t,.6,.95),0,-38*ramp(t,.45,.9)]:[12*ramp(t,.1,.4)-36*ramp(t,.55,.95),0,48*ramp(t,.45,.9)])
  }
  k('lantern',t=>[34*ramp(t,.1,.45)-12*ramp(t,.6,.95),0,20*ramp(t,.55,.95)])
  k('visor',t=>[0,-18*ramp(t,.1,.5),0])
  k('sash',t=>[-14*ramp(t,.45,.85),0,10*ramp(t,.5,.95)])
 },0],
 coffer_crab:[2,'The death clip drops the shell onto the seabed, splays the legs and claws and lets the lid fall open over the treasure.',(k,p)=>{
  k('body',t=>[0,-3.4*land(t,.25,.7),0],'position')
  k('body',t=>[-4*ramp(t,.3,.75)+2.5*shudder(t),5*shudder(t,.25,4),4*ramp(t,.35,.8)])
  for(const s of [-1,1]){
   for(let i=0;i<3;i++)k('leg'+(s+1)+'_'+i,t=>[0,s*(i-1)*6*ramp(t,.3,.8),s*(10*shudder(t,.3,5)+22*land(t,.25+i*.05,.7+i*.05))])
   k('claw'+(s+1),t=>[8*ramp(t,.3,.75),-s*16*ramp(t,.35,.8),s*10*ramp(t,.4,.85)])
   k('thumb'+(s+1),t=>[10*ramp(t,.4,.85),0,0])
  }
  k('lid',t=>[(t<.55?40*Math.sin(Math.PI*ramp(t,.1,.55)):0)+30*land(t,.6,.88),0,0])
 },0],
 penny_squid:[2,'The death clip gives one last jet before the squid rolls onto its side with the arms curled.',(k,p)=>{
  k('body',t=>[0,2*Math.sin(Math.PI*ramp(t,0,.3))-1.4*land(t,.55,.9),0],'position')
  k('body',t=>[0,40*ramp(t,.2,.9),-64*land(t,.35,.85)])
  for(let i=0;i<8;i++){
   const {accent}=p.joints['foot'+i],{pivot}=joint(p,'foot'+i),x=pivot[0]
   k('foot'+i,t=>accent.map(v=>v*(.7*Math.sin(Math.PI*ramp(t,0,.3)))).map((v,j)=>v+lift(pivot,x>0?-38:24)[j]*ramp(t,.35,.9)))
  }
 },0.5],
 tide_mine:[2,'The death clip spins the wheel down, retracts the plungers one by one and drops the mine to the seabed with a tilt.',(k,p)=>{
  k('wheel',t=>[0,0,300*ramp(t,0,.6)])
  k('body',t=>[0,.6*shudder(t,.45,11)-4.6*land(t,.45,.72,.85),0],'position')
  k('body',t=>[3*shudder(t,.45,9)+14*ramp(t,.5,.9),10*ramp(t,.45,.95),-8*shudder(t,.45,8)-22*land(t,.55,.9)])
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,d=.05*((i*3)%8)
   k('pin'+i,t=>mul([Math.sin(a),Math.cos(a),0],-5.5*ramp(t,.05+d,.3+d)),'position')
  }
 },0.85],
 bellwing_ray:[2.2,'The death clip falters through two weak wingbeats, glides down to the seabed and lays the bell on its side.',(k,p)=>{
  const flap=t=>Math.sin(2*Math.PI*1.6*ramp(t,0,.55))*fade(t,.15,.55)
  k('body',t=>[0,-10.2*land(t,.15,.8),0],'position')
  k('body',t=>[-10*Math.sin(Math.PI*ramp(t,.15,.85)),12*ramp(t,.2,.9),5*shudder(t,.4,3)-4*ramp(t,.6,.95)])
  for(const [s,c] of [[-1,'l'],[1,'r']]){
   k('wing'+c,t=>[0,0,-s*(22*flap(t)+5*ramp(t,.55,.9))])
   k('tip'+c,t=>[0,0,-s*(14*flap(t-.05)+6*ramp(t,.6,1))])
  }
  k('tail',t=>[-10*ramp(t,.4,.8),16*shudder(t,.6,2),0])
  k('bell',t=>[-84*land(t,.45,.88,1),0,18*shudder(t,.5,3)])
 },0.6],
 keel_turtle:[2.4,'The death clip sags the shell to one side and lays the head and flippers flat on the seabed.',(k,p)=>{
  k('body',t=>[0,-1*shudder(t,.25,6)-2.2*land(t,.3,.75),0],'position')
  k('body',t=>[3*Math.sin(Math.PI*ramp(t,0,.3))-4*ramp(t,.3,.8),0,-6*land(t,.5,.9,1)])
  k('head',t=>[14*Math.sin(Math.PI*ramp(t,0,.35))-9*ramp(t,.35,.9),28*ramp(t,.4,.9),-6*ramp(t,.5,.9)])
  k('head',t=>[0,-1*ramp(t,.35,.9),-3*ramp(t,.35,.9)],'position')
  for(const [s,c] of [[-1,'l'],[1,'r']])for(const n of [0,1]){
   const {pivot}=joint(p,'flipper'+c+n),{wave:w}=p.joints['flipper'+c+n]
   k('flipper'+c+n,t=>w.map(v=>v*1.6*shudder(t,.3,3)).map((v,j)=>v+[0,s*(n?-14:18),0][j]*ramp(t,.35,.9)+lift(pivot,4)[j]*ramp(t,.5,.9)))
  }
 },0.72],
 cannon_eel:[2,'The death clip slides the moray out of the muzzle until its head rests on the seabed with the jaw ajar.',(k,p)=>{
  k('body',t=>[0,0,0],'position')
  k('body',t=>[2.5*Math.sin(Math.PI*ramp(t,.6,.78))*fade(t,.7,.9),0,1.5*shudder(t,.4,4)])
  k('neck',t=>[0,-.5*ramp(t,.4,.8),-3*Math.sin(Math.PI*ramp(t,0,.3))-8*ramp(t,.3,.7)],'position')
  k('neck',t=>[8*Math.sin(Math.PI*ramp(t,0,.3))-22*land(t,.35,.72),-10*ramp(t,.4,.9),6*shudder(t,.35,4)])
  k('head',t=>[-26*land(t,.4,.78),14*ramp(t,.45,.95),-8*ramp(t,.6,1)])
  k('jaw',t=>[-30*Math.sin(Math.PI*ramp(t,0,.3))-10*ramp(t,.6,.95),0,0])
 }]
}
