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
  for(const [name,{wave:w,phase,gait}] of Object.entries(p.joints)){
   if(name==='lid'||p.wheel&&name.startsWith('wheel_'))continue
   // Boots and stride legs swing only while walking. Gait adds a faster travel offset, such as a bird's head bob.
   const leg=name.startsWith('boot')||name.startsWith('stride'),rate=moving&&gait?.rate||1
   key(name,t=>mul(w,wave(rate*t-phase)*(moving?(leg?4:p.wheel?.6:1.55):leg?.04:1)))
   if(moving&&gait)key(name,t=>mul(gait.position,wave(gait.rate*t-phase)),'position')
   // Eyes close for three frames once per idle loop.
   if(!moving&&name.startsWith('blink'))key(name,t=>[1,{31:.45,32:.1,33:.45}[Math.round(t*52)]??1,1],'scale')
  }
  if(p.wheel&&moving){
   // Each turn rolls the rim 2πr, about 1.37 blocks for a 3.5 px wheel. Two turns per one-second cycle
   // cover about 2.7 blocks per second, a brisk stroll. Whole turns keep the loop seamless.
   for(const name of Object.keys(p.joints))if(name.startsWith('wheel_'))key(name,t=>[-720*t,0,0])
  }
  engines[p.id]?.[moving?'walk':'idle']?.(key,p)
 }
 const act=add(p.action,32)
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
 const hit=add('hit',9)
 hit('body',t=>mul([16,0,-11],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,1.3*Math.sin(t*Math.PI),2*Math.sin(t*Math.PI)],'position')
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
const legs=(p,f)=>Object.keys(p.joints).filter(n=>n.startsWith('stride')).forEach(n=>f(n,joint(p,n).pivot))
const side=n=>n.endsWith('l')||/l\d$/.test(n)?-1:1
Object.assign(deaths,{
 salt_terrier:[2.2,'The death clip gives one last shake, folds the legs and lays the terrier down on its belly with the chin and hat sunk onto its paws.',(k,p)=>{
  k('body',t=>[0,-4.5*land(t,.25,.7),0],'position')
  k('body',t=>[3*shudder(t)+3*ramp(t,.3,.8),5*shudder(t,.25,4),10*Math.sin(6*Math.PI*ramp(t,0,.3))*fade(t,.15,.3)+5*ramp(t,.35,.8)])
  legs(p,(n,[,,z])=>k(n,t=>[(z<0?70:-70)*land(t,.2,.65),0,0]))
  k('head',t=>[8*Math.sin(Math.PI*ramp(t,0,.3))-16*ramp(t,.4,.9),12*ramp(t,.4,.9),0])
  for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-15*ramp(t,.4,.85),0,-s*12*shudder(t,.3,5)])
  k('hat',t=>[-14*ramp(t,.45,.9),0,8*ramp(t,.5,.95)])
  k('tail',t=>[25*ramp(t,.35,.8),20*shudder(t,.3,4),0])
 },.7],
 bosun_gull:[2.2,'The death clip ruffles the wings, folds the legs and settles the gull onto its breast with the head laid to one side.',(k,p)=>{
  k('body',t=>[0,-5.5*land(t,.25,.7),0],'position')
  k('body',t=>[-6*ramp(t,.25,.7)+4*shudder(t),6*shudder(t,.2,4),5*ramp(t,.4,.9)])
  legs(p,n=>k(n,t=>[-80*land(t,.2,.6),0,0]))
  for(const s of [-1,1])k('wing_'+(s<0?'l':'r'),t=>[0,0,s*(34*Math.sin(Math.PI*ramp(t,0,.35))+8*ramp(t,.5,.9))])
  k('neck',t=>[-30*ramp(t,.35,.85),35*ramp(t,.4,.9),-10*ramp(t,.45,.9)])
  k('jaw',t=>[-12*ramp(t,.5,.9),0,0])
  k('tail',t=>[8*ramp(t,.4,.8),0,0])
 },.7],
 keg_hermit:[2,'The death clip rocks the keg, lets the crab slump halfway out with its claws on the seabed and droops the eyestalks.',(k,p)=>{
  k('body',t=>[0,0,0],'position')
  k('body',t=>[0,0,6*Math.sin(4*Math.PI*ramp(t,0,.5))*fade(t,.2,.6)])
  k('crab',t=>[0,-1*land(t,.3,.7),-1.5*land(t,.3,.7)],'position')
  k('crab',t=>[-8*ramp(t,.3,.75),0,0])
  for(const s of [-1,1])k('stalk_'+(s<0?'l':'r'),t=>[-35*ramp(t,.35,.85),0,-s*25*ramp(t,.4,.9)])
  k('claw_r',t=>[18*Math.sin(Math.PI*ramp(t,0,.3))-12*ramp(t,.35,.8),0,0])
  k('claw_l',t=>[-10*ramp(t,.35,.8),0,0])
  legs(p,n=>k(n,t=>[0,0,side(n)*15*land(t,.3,.75)]))
 },.6],
 anchor_seahorse:[2.4,'The death clip loosens the tail, lets the anchor drop to the seabed and lays the seahorse down on its side beside it.',(k,p)=>{
  k('body',t=>[0,-8*land(t,.25,.8),0],'position')
  k('body',t=>[6*shudder(t),0,80*land(t,.3,.8)])
  k('head',t=>[-10*ramp(t,.4,.9),0,0])
  ;[10,15,25].forEach((d,i)=>k('tail'+i,t=>[-d*ramp(t,.2+i*.05,.6+i*.05),0,0]))
  k('anchor',t=>[0,0,-70*land(t,.2,.7)])
  k('fin',t=>[0,30*shudder(t,.4,4),0])
 },.8],
 compass_starfish:[2,'The death clip spins the needle down to a stop, curls the arm tips up in a last twitch and lets them settle flat.',(k,p)=>{
  k('needle',t=>[0,250*ramp(t,0,.7),0])
  k('body',t=>[0,.8*Math.sin(Math.PI*ramp(t,0,.3)),0],'position')
  k('body',t=>[2*shudder(t),0,0])
  legs(p,(n,pivot)=>{const i=+n.slice(6);k(n,t=>lift(pivot,30*Math.sin(Math.PI*ramp(t,.05+i*.04,.6+i*.04))))})
 },.6],
 porthole_puffer:[2.2,'The death clip lets the swollen body sag, rolls the puffer belly up and sinks it onto the seabed with the spines laid flat.',(k,p)=>{
  k('body',t=>{const s=+(1+.25*Math.sin(Math.PI*ramp(t,0,.35))).toFixed(3);return [s,s,s]},'scale')
  k('body',t=>[0,1.5*Math.sin(Math.PI*ramp(t,0,.35))-10*land(t,.35,.85),0],'position')
  k('body',t=>[8*shudder(t,.35,5),20*ramp(t,.3,.9),170*land(t,.35,.85)])
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   k('pin'+i,t=>mul([Math.sin(a),Math.cos(a),0],2.5*Math.sin(Math.PI*ramp(t,0,.35))-1.5*ramp(t,.4,.8)),'position')
  }
  k('tail',t=>[0,25*shudder(t,.5,3),0])
  for(const s of [-1,1])k('fin_'+(s<0?'l':'r'),t=>[0,0,-s*30*ramp(t,.4,.85)])
 },.85],
 sextant_otter:[2.4,'The death clip sits the otter down, tips it onto its back like a floating otter and lays the sextant on its chest with the paws in the air.',(k,p)=>{
  const fall=t=>land(t,.35,.8,.95)
  k('body',t=>[85*fall(t),4*shudder(t,.3,3),0])
  k('body',t=>[0,-2*ramp(t,.1,.35),0],'position')
  legs(p,n=>k(n,t=>[-20*ramp(t,.1,.35)*fade(t,.4,.6)+40*ramp(t,.5,.95),0,0]))
  for(const s of [-1,1])k('arm_'+(s<0?'l':'r'),t=>[60*ramp(t,.4,.9),0,-s*10*ramp(t,.5,.9)])
  k('sextant',t=>[-40*ramp(t,.5,.9),0,0])
  k('head',t=>[-15*ramp(t,.5,.9),0,10*ramp(t,.55,.95)])
  k('tail',t=>[85*ramp(t,.35,.8),0,0])
 },.8],
 harbor_walrus:[2.4,'The death clip lets one last bellow fade, sags the head onto the dock and splays the flippers.',(k,p)=>{
  k('head',t=>[14*Math.sin(Math.PI*ramp(t,0,.35))-8*ramp(t,.4,.85),18*ramp(t,.45,.9),-10*ramp(t,.45,.9)])
  k('jaw',t=>[-14*Math.sin(Math.PI*ramp(t,0,.35))-6*ramp(t,.6,.9),0,0])
  k('body',t=>[0,-1*land(t,.3,.75),0],'position')
  k('body',t=>[2*shudder(t),0,-5*ramp(t,.4,.9)])
  legs(p,n=>k(n,t=>[0,-side(n)*25*ramp(t,.35,.85),0]))
  k('tail',t=>[-5*ramp(t,.4,.85),0,0])
 },.75],
 pearl_clam:[2,'The death clip snaps the shell shut, closes the eyes, lets the lid fall wide open and rolls the pearl out onto the seabed.',(k,p)=>{
  k('lid',t=>[(t<.25?25*Math.sin(Math.PI*ramp(t,0,.25)):0)+105*land(t,.35,.75),0,0])
  k('body',t=>[0,0,0],'position')
  k('body',t=>[0,0,4*shudder(t,.35,6)])
  for(const s of ['l','r'])k('blink_'+s,t=>[1,+(1-.9*ramp(t,.2,.35)).toFixed(3),1],'scale')
  k('pearl',t=>[0,1.6*Math.sin(Math.PI*ramp(t,.5,.75))-4*ramp(t,.65,.9),-11*ramp(t,.5,.9)],'position')
  k('pearl',t=>[-360*ramp(t,.5,.9),0,0])
 },.5],
 bilge_rat:[2,'The death clip twitches the whiskers, curls the rat up with its nose on its paws and wraps the tail around the bottle.',(k,p)=>{
  k('body',t=>[0,-2*land(t,.25,.7),0],'position')
  k('body',t=>[3*shudder(t),6*shudder(t,.25,4),0])
  legs(p,(n,[,,z])=>k(n,t=>[(z<0?60:-60)*land(t,.2,.65),0,0]))
  k('head',t=>[-18*ramp(t,.3,.8),20*ramp(t,.35,.85),0])
  for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-20*ramp(t,.4,.85),0,s*15*ramp(t,.4,.85)])
  k('tail0',t=>[0,40*ramp(t,.3,.8),0])
  k('tail1',t=>[0,50*ramp(t,.35,.85),0])
  k('bottle',t=>[0,0,-12*land(t,.4,.85)])
 },.7]
})
// Signature motions that the shared accent curve cannot express. Each overrides only the tracks it names.
const beat=(t,n)=>Math.sin(2*Math.PI*n*t)
export const rituals={
 tow_retriever:(k,{drive})=>{
  k('body',t=>[-3*drive(t),0,0])
  k('head',t=>[6*drive(t),20*beat(t,3)*drive(t),8*beat(t,3)*drive(t)])
  k('rope',t=>[0,0,-24*beat(t-.04,3)*drive(t)])
  k('tail',t=>[0,30*beat(t,4)*drive(t),0])
 },
 lifebuoy_corgi:(k,{drive})=>{
  k('body',t=>[0,10*beat(t,4)*drive(t),4*beat(t,4)*drive(t)])
  k('head',t=>[-4*drive(t),-9*beat(t,4)*drive(t),6*drive(t)])
  k('tail',t=>[0,45*beat(t,8)*drive(t),0])
 },
 captain_bulldog:(k,{drive})=>{
  k('body',t=>[14*drive(t),0,3*drive(t)])
  k('body',t=>[0,.8*drive(t),0],'position')
  k('stride_fl',t=>[-120*drive(t),0,-30*drive(t)])
  for(const s of ['l','r'])k('stride_b'+s,t=>[-14*drive(t),0,0])
  k('head',t=>[-6*drive(t),-6*drive(t),4*drive(t)])
  k('hat',t=>[-5*drive(t),0,0])
 },
 buoy_sea_lion:(k,{drive})=>{
  k('ball',t=>[0,720*ramp(t,.12,.82),7*beat(t,2)*drive(t)])
  k('ball',t=>[1.2*beat(t,2)*drive(t),0,0],'position')
 },
 rivet_lobster:(k,{drive})=>{
  for(const s of ['l','r'])k('nipper_'+s,t=>[34*Math.abs(beat(t,3))*drive(t),0,0])
 },
 deckhand_puffin:(k,{drive})=>{
  for(const s of [-1,1])k('wing_'+(s<0?'l':'r'),t=>[0,0,s*70*(.5-.5*Math.cos(10*Math.PI*t))*drive(t)])
 },
 galley_cat:(k,{drive})=>{
  k('body',t=>[10*drive(t),0,0])
  k('body',t=>[0,-1.5*drive(t),-1*drive(t)],'position')
  for(const s of ['l','r']){
   k('stride_f'+s,t=>[-62*drive(t),0,0])
   k('stride_b'+s,t=>[-12*drive(t),0,0])
  }
  k('head',t=>[-8*drive(t),0,0])
  k('tail0',t=>[-26*drive(t),0,0])
 },
 periscope_mudskipper:(k,{drive})=>{
  const jump=t=>Math.sin(Math.PI*ramp(t,.32,.58))
  k('body',t=>[0,5*jump(t)-.8*Math.sin(Math.PI*ramp(t,.18,.32))-.6*Math.sin(Math.PI*ramp(t,.58,.72)),0],'position')
  k('body',t=>[-14*jump(t)*fade(t,.45,.58)+6*Math.sin(Math.PI*ramp(t,.55,.75)),0,0])
  k('tail',t=>[30*Math.sin(Math.PI*ramp(t,.2,.4)),14*beat(t,2)*drive(t),0])
  for(const s of ['l','r'])k('stride_'+s,t=>[-30*jump(t),0,0])
 },
 coral_nudibranch:(k,{drive})=>{
  ;['seg0','seg1','tail'].forEach((n,i)=>k(n,t=>[16*beat(2*t-i*.18,1)*drive(t),0,0]))
  for(const s of [-1,1])k('horn_'+(s<0?'l':'r'),t=>[-10*drive(t),0,s*8*beat(t,3)*drive(t)])
 }
}
Object.assign(deaths,{
 tow_retriever:[2.2,'The death clip shakes the rope loose, folds the legs and lays the retriever down on its belly with its chin on the fender.',(k,p)=>{
  k('body',t=>[0,-5*land(t,.25,.7),0],'position')
  k('body',t=>[3*shudder(t)+2*ramp(t,.3,.8),5*shudder(t,.25,4),4*ramp(t,.35,.8)])
  legs(p,(n,[,,z])=>k(n,t=>[(z<0?72:-72)*land(t,.2,.65),0,0]))
  k('head',t=>[10*Math.sin(Math.PI*ramp(t,0,.3))-14*ramp(t,.4,.9),14*ramp(t,.4,.9),0])
  k('rope',t=>[20*ramp(t,.15,.5),0,30*ramp(t,.3,.7)])
  for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-10*ramp(t,.4,.85),0,-s*10*shudder(t,.3,5)])
  k('tail',t=>[20*ramp(t,.35,.8),20*shudder(t,.3,4),0])
 },.7],
 lifebuoy_corgi:[2.2,'The death clip gives a last rump wiggle and rolls the corgi onto its side inside the life ring with its short legs stuck out.',(k,p)=>{
  const roll=t=>land(t,.3,.75,.9)
  k('body',t=>[0,10*Math.sin(6*Math.PI*ramp(t,0,.3))*fade(t,.15,.3),84*roll(t)])
  k('body',t=>[0,0,0],'position')
  legs(p,(n,[,,z])=>k(n,t=>[(z<0?-20:20)*ramp(t,.5,.9),0,-25*ramp(t,.45,.9)]))
  k('head',t=>[-12*ramp(t,.4,.9),0,-18*ramp(t,.45,.9)])
  for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-28*ramp(t,.45,.9),0,0])
  k('tail',t=>[0,30*shudder(t,.4,5),0])
 },.75],
 captain_bulldog:[2.4,'The death clip lowers the saluting paw, settles the bulldog onto its belly and tips the cap down over its eyes.',(k,p)=>{
  k('body',t=>[0,-4*land(t,.3,.75),0],'position')
  k('body',t=>[2*shudder(t)+3*ramp(t,.35,.8),4*shudder(t,.25,3),0])
  legs(p,(n,[,,z])=>k(n,t=>[(z<0?75:-70)*land(t,.25,.7),0,(z<0?0:side(n)*-10)*ramp(t,.4,.8)]))
  k('head',t=>[-14*ramp(t,.4,.9),0,6*ramp(t,.5,.9)])
  k('hat',t=>[24*land(t,.55,.85),0,6*ramp(t,.6,.95)])
  k('tail',t=>[0,18*shudder(t,.3,4),0])
 },.75],
 buoy_sea_lion:[2.4,'The death clip wobbles the buoy off its nose, lays the sea lion flat on its belly and rolls the buoy away across the floor.',(k,p)=>{
  k('body',t=>[0,-3*land(t,.3,.75),0],'position')
  k('body',t=>[-18*land(t,.3,.75)+2*shudder(t),0,4*ramp(t,.5,.9)])
  legs(p,n=>k(n,t=>[30*land(t,.3,.75),0,side(n)*40*ramp(t,.35,.8)]))
  k('head',t=>[-10*ramp(t,.35,.8),16*ramp(t,.45,.9),0])
  k('tail',t=>[50*ramp(t,.4,.85),0,0])
  k('ball',t=>[0,0,-30*Math.sin(Math.PI*ramp(t,0,.25))-200*ramp(t,.3,.9)])
  k('ball',t=>[9*ramp(t,.3,.9)+1.5*beat(t,2)*fade(t,0,.25),5*Math.sin(Math.PI*ramp(t,.25,.45))-13.6*ramp(t,.35,.62),0],'position')
 },.75],
 rivet_lobster:[2,'The death clip snaps the claws once more, splays the legs and lets the lobster sink with its claws and tail fan flat on the floor.',(k,p)=>{
  k('body',t=>[0,-2*land(t,.25,.7),0],'position')
  k('body',t=>[-3*ramp(t,.3,.75)+2*shudder(t),5*shudder(t,.25,4),0])
  legs(p,n=>k(n,t=>[0,0,-side(n)*(10*shudder(t,.3,6)+28*land(t,.25,.7))]))
  for(const s of ['l','r']){
   k('claw_'+s,t=>[22*Math.sin(Math.PI*ramp(t,0,.3))-8*ramp(t,.35,.8),(s==='l'?16:-16)*ramp(t,.35,.85),0])
   k('nipper_'+s,t=>[30*Math.sin(Math.PI*ramp(t,.05,.25))+12*ramp(t,.6,.9),0,0])
   k('stalk_'+s,t=>[-35*ramp(t,.35,.85),0,(s==='l'?20:-20)*ramp(t,.4,.9)])
   k('feeler_'+s,t=>[22*ramp(t,.4,.9),0,0])
  }
  k('tail0',t=>[8*ramp(t,.35,.8),0,0])
  k('tail1',t=>[10*ramp(t,.4,.85),0,0])
 },.6],
 deckhand_puffin:[2.2,'The death clip ruffles the stubby wings, folds the orange feet and settles the puffin onto its breast with the cap slipping off.',(k,p)=>{
  k('body',t=>[0,-4*land(t,.25,.7),0],'position')
  k('body',t=>[-8*ramp(t,.25,.7)+4*shudder(t),6*shudder(t,.2,4),4*ramp(t,.4,.9)])
  legs(p,n=>k(n,t=>[-80*land(t,.2,.6),0,0]))
  for(const s of [-1,1])k('wing_'+(s<0?'l':'r'),t=>[0,0,s*(40*Math.sin(Math.PI*ramp(t,0,.35))+10*ramp(t,.5,.9))])
  k('neck',t=>[-24*ramp(t,.35,.85),30*ramp(t,.4,.9),-8*ramp(t,.45,.9)])
  k('cap',t=>[-10*ramp(t,.5,.9),0,16*land(t,.5,.85)])
  k('tail',t=>[10*ramp(t,.4,.8),0,0])
 },.7],
 galley_cat:[2.2,'The death clip arches the back, lowers the cat onto its belly and curls the tail around its paws with the ears laid flat.',(k,p)=>{
  k('body',t=>[0,1*Math.sin(Math.PI*ramp(t,0,.25))-4*land(t,.3,.75),0],'position')
  k('body',t=>[-4*Math.sin(Math.PI*ramp(t,0,.25))+2*ramp(t,.4,.8),6*shudder(t,.25,4),0])
  legs(p,(n,[,,z])=>k(n,t=>[(z<0?70:-70)*land(t,.25,.7),0,0]))
  k('head',t=>[-10*ramp(t,.4,.9),-20*ramp(t,.4,.9),0])
  for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-20*ramp(t,.35,.8),0,s*24*ramp(t,.35,.8)])
  k('tail0',t=>[70*ramp(t,.35,.85),-30*ramp(t,.4,.9),0])
  k('tail1',t=>[20*ramp(t,.4,.9),-40*ramp(t,.45,.95),0])
 },.75],
 periscope_mudskipper:[2,'The death clip gives one weak hop, flips the mudskipper onto its side and lets the fins and tail go still.',(k,p)=>{
  k('body',t=>[0,2*Math.sin(Math.PI*ramp(t,.05,.3)),0],'position')
  k('body',t=>[4*shudder(t,.4,6),0,-82*land(t,.3,.7)])
  legs(p,n=>k(n,t=>[20*shudder(t,.5,4),0,0]))
  k('tail',t=>[0,30*shudder(t,.6,3),0])
  k('fin',t=>[0,0,-20*ramp(t,.4,.85)])
  for(const s of ['l','r'])k('blink_'+s,t=>[1,+(1-.9*ramp(t,.6,.75)).toFixed(3),1],'scale')
 },.6],
 coral_nudibranch:[2,'The death clip ripples the tufts one last time, curls the slug into a crescent and lays the horns flat.',(k,p)=>{
  k('body',t=>[0,0,0],'position')
  k('body',t=>[0,-20*ramp(t,.3,.8),0])
  ;['seg0','seg1','tail'].forEach((n,i)=>k(n,t=>[14*beat(2*t-i*.18,1)*fade(t,.2,.45),(i===2?40:12)*ramp(t,.3+i*.05,.8+i*.05),0]))
  for(const s of [-1,1])k('horn_'+(s<0?'l':'r'),t=>[-60*ramp(t,.35,.8),0,s*10*ramp(t,.35,.8)])
  for(const s of ['l','r'])k('blink_'+s,t=>[1,+(1-.9*ramp(t,.4,.55)).toFixed(3),1],'scale')
 },.5],
 bell_snail:[2.2,'The death clip draws the eyestalks in, tips the diving bell over onto its side and lets the head slump onto the floor.',(k,p)=>{
  k('body',t=>[0,0,0],'position')
  k('body',t=>[4*shudder(t,.3,5),0,40*land(t,.35,.8)])
  k('head',t=>[-14*ramp(t,.45,.9),0,-30*ramp(t,.45,.9)])
  k('head',t=>[0,0,2*Math.sin(Math.PI*ramp(t,0,.35))],'position')
  for(const s of [-1,1])k('stalk_'+(s<0?'l':'r'),t=>[50*Math.sin(Math.PI*ramp(t,0,.4))+20*ramp(t,.5,.9),0,-s*20*ramp(t,.5,.9)])
  k('tail',t=>[0,10*ramp(t,.4,.8),0])
 },.8]
})

// The fourth crew: machines in the Ember Rotor mold. Each engine overrides the tracks it names in the idle,
// walk, signature and hit clips. Spinners close their loops on whole turns. Bubbles and smoke rise from
// their emitter, grow in and shrink away, so the jump back to the emitter happens while they are invisible.
const frac=x=>(x%1+1)%1
const out=x=>1-(1-Math.max(0,Math.min(1,x)))**2
function plume(k,prefix,count,{cycles=1,travel=[0,8,0],strength=()=>1,spread=1/count}={}){
 for(let i=0;i<count;i++){
  const f=t=>frac(cycles*t+i*spread)
  k(prefix+i,t=>mul(travel,f(t)),'position')
  k(prefix+i,t=>{const s=+(strength(t)*ease(f(t)/.16)*(1-ease((f(t)-.5)/.5))).toFixed(3);return [s,s,s]},'scale')
 }
}
const still=(k,prefix,count)=>{for(let i=0;i<count;i++)k(prefix+i,()=>[0,0,0],'scale')}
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
   plume(k,'drip_',3,{cycles:2,travel:[0,-9,0]})
  },
  walk(k){
   spin(k,'wheel_rotor',[0,1,0],t=>720*t)
   k('handle',t=>[-10+4*wave(2*t),0,0])
   plume(k,'drip_',3,{cycles:1,travel:[0,-8,5]})
  },
  action(k,{drive}){
   spin(k,'wheel_rotor',[0,1,0],t=>360*t+720*ease(t))
   k('handle',t=>[-40*drive(t)*(.5+.5*Math.cos(8*Math.PI*t)),0,0])
   k('body',t=>[0,1.5*drive(t)*wave(4*t),0],'position')
   plume(k,'drip_',3,{cycles:6,travel:[-3,-10,0],strength:t=>.6+.9*drive(t)})
  },
  hit(k){
   spin(k,'wheel_rotor',[0,1,0],t=>140*t)
   still(k,'drip_',3)
  }
 },
 screw_sub:{
  idle(k){
   spin(k,'wheel_screw',[0,0,1],t=>1080*t)
   k('periscope',t=>[0,40*wave(t),0])
   plume(k,'bubble_',3,{cycles:2,travel:[0,9,6]})
  },
  walk(k){
   spin(k,'wheel_screw',[0,0,1],t=>1440*t)
   k('body',t=>[-3,0,3*wave(t)])
   k('periscope',t=>[0,10*wave(t),0])
   plume(k,'bubble_',3,{cycles:2,travel:[0,7,12]})
  },
  action(k,{drive}){
   const dip=t=>Math.sin(Math.PI*ramp(t,.1,.85))
   spin(k,'wheel_screw',[0,0,1],t=>720*t+1440*ease(t))
   k('body',t=>[-24*Math.sin(2*Math.PI*ramp(t,.1,.85))*fade(t,.6,.85),0,4*dip(t)*wave(2*t)])
   k('body',t=>[0,-3*dip(t),0],'position')
   k('periscope',t=>[0,90*drive(t),0])
   k('periscope',t=>[0,-4*drive(t),0],'position')
   plume(k,'bubble_',3,{cycles:4,travel:[0,10,9],strength:t=>.7+.6*drive(t)})
  },
  hit(k){
   spin(k,'wheel_screw',[0,0,1],t=>180*t)
   still(k,'bubble_',3)
  }
 },
 paddle_tug:{
  idle(k){
   k('body',t=>[.8*wave(t),0,1.2*wave(t-.25)])
   plume(k,'smoke_',3,{cycles:2,travel:[0,12,5]})
  },
  walk(k){
   for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>-360*t)
   k('body',t=>[.8*wave(2*t),0,0])
   plume(k,'smoke_',3,{cycles:2,travel:[0,10,12]})
  },
  action(k,{drive}){
   const toot=t=>ramp(t,.2,.3)*fade(t,.55,.7)
   k('body',t=>[-5*toot(t)+2*Math.sin(Math.PI*ramp(t,.6,.9)),0,1.5*toot(t)*wave(6*t)])
   for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>12*drive(t)*wave(t))
   plume(k,'smoke_',3,{cycles:3,travel:[0,16,3],strength:t=>.8+.9*toot(t)})
  },
  hit(k){
   for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>20*Math.sin(Math.PI*t))
   still(k,'smoke_',3)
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
   plume(k,'bubble_',3,{cycles:1,travel:[1,10,2],strength:()=>.7})
  },
  walk(k){
   stride(k,0,{})
   k('body',t=>[0,5*wave(t),2.5*wave(t)])
   plume(k,'bubble_',3,{cycles:1,travel:[0,9,8],strength:()=>.7})
  },
  action(k,{drive}){
   for(const s of ['l','r']){
    k('leg_'+s,t=>[-14*drive(t),0,0])
    k('shin_'+s,t=>[28*drive(t),0,0])
   }
   k('body',t=>[-6*drive(t),0,1.5*drive(t)*wave(6*t)])
   plume(k,'bubble_',3,{cycles:5,travel:[0,16,0],strength:t=>.6+.9*drive(t)})
  },
  hit(k){
   for(const s of ['l','r'])k('shin_'+s,t=>[14*Math.sin(Math.PI*t),0,0])
   still(k,'bubble_',3)
  }
 }
}
Object.assign(deaths,{
 bilge_rotor:[2.2,'The death clip winds the rotor down, drops the pump onto the quay and tips it over onto its spout with the handle hanging loose.',(k,p)=>{
  spin(k,'wheel_rotor',[0,1,0],t=>540*out(t/.6))
  k('body',t=>[0,1.5*Math.sin(Math.PI*ramp(t,0,.2))-14*land(t,.2,.55),0],'position')
  k('body',t=>[4*shudder(t,.25,6),20*ramp(t,.1,.6),78*land(t,.5,.8,.92)])
  k('handle',t=>[30*ramp(t,.55,.9),0,0])
  still(k,'drip_',3)
 },.6],
 screw_sub:[2,'The death clip lets the screw spin down, sinks the submarine nose first onto the seabed and rolls it onto its side.',(k,p)=>{
  spin(k,'wheel_screw',[0,0,1],t=>720*out(t/.5))
  k('body',t=>[0,-12*land(t,.15,.6),0],'position')
  k('body',t=>[-16*Math.sin(Math.PI*ramp(t,.1,.6)),10*ramp(t,.2,.8),-62*land(t,.5,.85,.95)])
  k('periscope',t=>[0,0,0],'position')
  k('periscope',t=>[-30*ramp(t,.3,.7),0,0])
  still(k,'bubble_',3)
 },.55],
 paddle_tug:[2,'The death clip gives a last weak toot, lets the tug lurch forward on its wheels and tips it over onto one paddle box.',(k,p)=>{
  for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>-80*out(t/.4))
  k('body',t=>[6*Math.sin(Math.PI*ramp(t,.05,.35)),0,64*land(t,.35,.7,.85)])
  k('body',t=>[0,0,0],'position')
  plume(k,'smoke_',3,{cycles:2,travel:[0,12,4],strength:t=>fade(t,0,.45)})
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
  still(k,'bubble_',3)
 },.5]
})
