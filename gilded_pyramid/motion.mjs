import {corners} from '../_build/depth.mjs'
const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/n).map(x=>+x.toFixed(3))]))
const mul=(v,k)=>v.map(a=>a*k)
const wave=x=>Math.sin(2*Math.PI*x)
const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
const ramp=(t,a,b)=>ease((t-a)/(b-a))
const fade=(t,a,b)=>1-ramp(t,a,b)
const hump=(t,a,b)=>Math.sin(Math.PI*Math.max(0,Math.min(1,(t-a)/(b-a))))
const shudder=(t,end=.22,rate=7)=>Math.sin(2*Math.PI*rate*t)*fade(t,0,end)
// A soft landing: the curve arrives at b, rebounds slightly and settles by c.
const land=(t,a,b,c=b+.18)=>ramp(t,a,b)-.1*Math.sin(Math.PI*Math.min(1,Math.max(0,(t-b)/(c-b))))
const sides=[[-1,'l'],[1,'r']]
// Stone is weighty; a low stalker, a lumbering boss and a scorpion
// should not all carry the same whole-body pendulum. phase is in cycles.
const gaitProfiles={
 pharaoh_colossus:{pitch:1.1,yaw:1.4,roll:1.6,limb:.83,idle:.25,follow:.8},
 apep_serpent:{pitch:0,yaw:0,roll:0,limb:1,idle:.36,follow:1.12},
 sha_stalker:{pitch:1.1,yaw:.4,roll:.7,limb:.92,idle:.46,follow:1.1},
 ammit_devourer:{pitch:.23,yaw:.28,roll:.35,limb:.54,idle:.4,follow:.83},
 sekhmet_lioness:{pitch:.85,yaw:1.05,roll:1.15,limb:.95,idle:.4,follow:1.05},
 serket_scorpion:{pitch:.2,yaw:.28,roll:.42,limb:.92,idle:.48,follow:1.18},
 babi_baboon:{pitch:1.3,yaw:.55,roll:.95,limb:.88,idle:.44,follow:1.12}
}
// Angles below are in model space: +x tips the top toward the tail and swings a hanging limb forward,
// +z swings a hanging limb toward +x and +y turns the face toward -x.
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
 const slither=p.id==='apep_serpent',gait=gaitProfiles[p.id]
 for(const moving of [false,true]){
  const name=moving?'walk':'idle',n=moving?p.stride??20:52
  const key=add(name,n,true)
  // No steady body bob at rest. Read the head, tail, or crest first.
  key('body',t=>moving?[gait.pitch*wave(2*t-.125),gait.yaw*wave(t-.075),gait.roll*wave(t)]:[0,0,0])
  if(slither){
   // Relative yaw differences produce one traveling wave, not eight additive swings.
   // Global yaw per segment stays within 14 degrees of the neutral trailing chain.
   // Plant both proximal joints, then ease the wave in across joints two and three.
   const heading=(i,t)=>i<2?0:14*wave(t-i*.105)*(.62+.38*i/7)*Math.min(1,(i-1)/3)
   for(let i=0;i<8;i++)key('tail'+i,t=>[0,moving?heading(i,t)-heading(i-1,t):0,0])
  }
  for(const [joint,{wave:w,phase,gait:limb,flex}] of Object.entries(p.joints)){
   if((limb&&!moving)||(w.every(v=>!v)&&!flex))continue
   // The raised front stays facing forward during locomotion; only the tail carries the wave.
   if(slither&&moving&&/^(neck\d|hood|head|jaw)$/.test(joint)){key(joint,()=>[0,0,0]);continue}
   const k=limb?gait.limb:moving?gait.follow:gait.idle
   // Ease into and out of a lifted step. Keep idle coils and feet anchored.
   const lift=t=>moving&&flex?Math.max(0,Math.cos(2*Math.PI*(t-phase)))**2:0
   key(joint,t=>w.map((v,i)=>v*wave(t-phase)*k+(flex?.[i]??0)*lift(t)*k))
  }
  if(moving&&!slither){
   // Track the lowest support point as the weight transfers. This removes the
   // shared synthetic bounce and prevents feet from passing through the floor.
   const clip=clips['animation.modelling.'+p.id+'.'+name]
   clip.bones.body.position=Object.fromEntries(Object.keys(clip.bones.body.rotation).map(time=>[time,[0,+(-lowest(p,clip,time)).toFixed(3)||0,0]]))
  }
 }
 for(const [name,[length,,move]] of Object.entries(actions[p.id]))move(add(name,length*20),p)
 if(p.boss)clips['animation.modelling.'+p.id+'.attack'].particle_effects=impactDust()
 const hit=add('hit',9)
 hit('body',t=>mul([12,0,-8],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,.8*Math.sin(t*Math.PI),1.5*Math.sin(t*Math.PI)],'position')
 const [length,,die,contact]=deaths[p.id]
 die(add('death',length*20),p)
 if(contact!==undefined)rest(p,clips['animation.modelling.'+p.id+'.death'],contact)
 return clips
}
export const dustParticle='minecraft:falling_dust_sand_particle'
const impactDust=()=>Object.fromEntries(['0.95','1.00','1.10'].map(time=>[time,sides.map(([,side])=>({effect:'fist_dust',locator:'fist_dust_'+side}))]))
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
// Keep the dying rig out of the floor. Before contact the root only lifts what would sink through the floor.
// From contact on it pins the lowest point to the floor, so the body neither hovers nor sinks.
// The root stays unanimated, so the lift goes on the body.
function rest(p,clip,contact){
 const keys=Object.keys(clip.bones.body.rotation),n=keys.length-1
 const body=clip.bones.body.position??=Object.fromEntries(keys.map(k=>[k,[0,0,0]]))
 const lift=keys.map((time,i)=>{
  const y=lowest(p,clip,time),pin=ramp(i/n,contact-.08,contact)
  return -y*pin+Math.max(0,-y)*(1-pin)
 })
 keys.forEach((time,i)=>{body[time]=body[time].map((v,j)=>j===1?+(v+lift[i]).toFixed(3):v)})
}
// Each action gives its length in seconds, the README summary and the clip. Attack clips peak where the
// behavior lands its hit: hit_delay_pct in the behavior file matches the strike time below.
export const actions={
 pharaoh_colossus:{
  attack:[2,'The attack raises both fists over the nemes, holds them for a beat and brings them down together in front of the feet.',(k,p)=>{
   const up=t=>ramp(t,.05,.4)*fade(t,.45,.56),down=t=>ramp(t,.45,.56)*fade(t,.75,1)
   k('body',t=>[3*up(t)-16*down(t),0,0])
   k('body',t=>[0,-2.5*down(t),-2*down(t)],'position')
   for(const [s,c] of sides){
    k('arm_'+c,t=>[106*up(t)+88*down(t),0,-s*12*up(t)])
    k('forearm_'+c,t=>[10*down(t),0,0])
    k('leg_'+c,t=>[s<0?-14*down(t):10*down(t),0,0])
   }
   k('head',t=>[10*up(t)-12*down(t),0,0])
   k('sun',t=>[0,0,90*ramp(t,.4,.6)])
  }],
  summon:[3.2,'The summoning spreads both arms, lifts the head and the winged sun and turns the chest disk a full circle while minions rise around the colossus. The planted body stays steady and the halo follows the lifting arms.',(k,p)=>{
   const H=t=>ramp(t,.08,.32)*fade(t,.8,.98)
   k('body',t=>[3*H(t),0,0])
   for(const [s,c] of sides){
    k('arm_'+c,t=>[30*H(t),0,s*98*H(t)])
    k('forearm_'+c,t=>[-24*H(t),0,s*18*H(t)])
   }
   k('head',t=>[14*H(t),0,0])
   const follow=t=>ramp(t,.16,.45)*fade(t,.83,1)
   k('halo',t=>[0,1.3*follow(t),-3*follow(t)],'position')
   k('halo',t=>[-10*follow(t),0,0])
   k('sun',t=>[0,0,360*ramp(t,.15,.85)])
  }]
 },
 apep_serpent:{
  attack:[1.6,'The attack draws the neck back into an S, spreads the hood and strikes forward with the jaw wide.',(k,p)=>{
   const back=t=>ramp(t,.05,.35)*fade(t,.4,.5),hit=t=>ramp(t,.4,.5)*fade(t,.7,1)
   for(let i=0;i<4;i++)k('neck'+i,t=>[(i<2?14:-8)*back(t)-[8,10,10,6][i]*hit(t),0,0])
   k('head',t=>[-6*back(t)-8*hit(t),0,0])
   k('jaw',t=>[-38*hump(t,.3,.75),0,0])
   k('hood',t=>[1+.35*hump(t,.1,.7),1+.1*hump(t,.1,.7),1],'scale')
  }]
 },
 sha_stalker:{
  attack:[1.4,'The attack crouches on the hind legs, lunges and snaps the long jaw shut.',(k,p)=>{
   const crouch=t=>ramp(t,.05,.35)*fade(t,.4,.5),lunge=t=>ramp(t,.4,.52)*fade(t,.72,1)
   k('body',t=>[8*crouch(t)-6*lunge(t),0,0])
   k('body',t=>[0,-1.5*crouch(t),-4*lunge(t)],'position')
   k('head',t=>[10*crouch(t)-14*lunge(t),0,0])
   k('jaw',t=>[-36*hump(t,.3,.6),0,0])
   for(const [s,c] of sides){
    k('leg_f'+c,t=>[-10*crouch(t)+30*lunge(t),0,0])
    k('leg_h'+c,t=>[18*crouch(t)-24*lunge(t),0,0])
   }
   k('tail',t=>[-20*lunge(t),0,0])
  }]
 },
 ammit_devourer:{
  attack:[1.6,'The attack rears the crocodile head, opens the jaw to its widest and snaps it shut on the spot ahead.',(k,p)=>{
   const rear=t=>ramp(t,.05,.38)*fade(t,.42,.52),snap=t=>ramp(t,.42,.52)*fade(t,.72,1)
   k('body',t=>[6*rear(t)-6*snap(t),0,0])
   k('body',t=>[0,1*rear(t)-.5*snap(t),-3*snap(t)],'position')
   k('head',t=>[18*rear(t)-14*snap(t),0,0])
   k('jaw',t=>[-36*rear(t)*fade(t,.42,.5),0,0])
   k('mane',t=>[-6*rear(t),0,0])
   for(const [s,c] of sides)k('leg_f'+c,t=>[-12*rear(t)+14*snap(t),0,0])
  }]
 },
 sekhmet_lioness:{
  attack:[1.6,'The attack draws the khopesh back over the shoulder, steps in and cuts down and across.',(k,p)=>{
   const draw=t=>ramp(t,.05,.38)*fade(t,.42,.54),cut=t=>ramp(t,.42,.54)*fade(t,.74,1)
   k('body',t=>[-4*cut(t),-20*draw(t)+18*cut(t),0])
   k('arm_r',t=>[150*draw(t)+40*cut(t),0,20*draw(t)-14*cut(t)])
   k('fore_r',t=>[-40*draw(t)+10*cut(t),0,0])
   k('arm_l',t=>[30*draw(t)-10*cut(t),0,-20*draw(t)])
   k('leg_l',t=>[22*cut(t),0,0])
   k('leg_r',t=>[-12*cut(t),0,0])
   k('head',t=>[-6*cut(t),14*draw(t)-10*cut(t),0])
  }]
 },
 serket_scorpion:{
  attack:[1.6,'The attack raises the claws, arches the tail over the back and drives the glowing sting down in front.',(k,p)=>{
   const arch=t=>ramp(t,.05,.38)*fade(t,.42,.52),sting=t=>ramp(t,.42,.52)*fade(t,.74,1)
   for(let i=0;i<5;i++)k('tail'+i,t=>[(i<2?8:4)*arch(t)-(i<2?6:14)*sting(t),0,0])
   k('sting',t=>[10*arch(t)-30*sting(t),0,0])
   for(const [s,c] of sides){
    k('claw_'+c,t=>[-14*arch(t),-s*10*arch(t),0])
    k('pincer_'+c,t=>[0,s*20*hump(t,.4,.62),0])
   }
   k('body',t=>[4*arch(t)-4*sting(t),0,0])
  }]
 },
 babi_baboon:{
  attack:[1.6,'The attack rears onto the hind legs, lifts both gilded fists and pounds the floor.',(k,p)=>{
   const rear=t=>ramp(t,.05,.38)*fade(t,.42,.52),pound=t=>ramp(t,.42,.52)*fade(t,.72,1)
   k('body',t=>[24*rear(t)-6*pound(t),0,0])
   k('body',t=>[0,2*rear(t)-.5*pound(t),0],'position')
   for(const [s,c] of sides){
    k('arm_'+c,t=>[60*rear(t)+18*pound(t),0,s*10*rear(t)])
    k('leg_'+c,t=>[-24*rear(t)+6*pound(t),0,0])
   }
   k('head',t=>[-14*rear(t)+6*pound(t),0,0])
   k('tail',t=>[-5*rear(t)+5*pound(t),0,0])
   k('tail_mid',t=>[8*hump(t,.19,.62)-5*hump(t,.56,.91),0,0])
   k('tail_tip',t=>[11*hump(t,.25,.66)-8*hump(t,.61,.95),0,0])
  }]
 }
}
const joint=(p,name)=>p.bones.find(b=>b.name===name)
// Each entry gives the death length, the README summary, the clip and the clip fraction from which the
// rig rests on the floor. Death clips hold their last pose.
export const deaths={
 pharaoh_colossus:[3.2,'The death clip staggers the colossus, lets the arms reach out and topples it face down onto the sand while the cursed sun stops turning.',(k,p)=>{
  const fall=t=>land(t,.3,.78,.9)
  k('body',t=>[6*hump(t,0,.25)-86*fall(t),6*shudder(t,.3,3),4*hump(t,.05,.3)])
  k('body',t=>[0,-1.5*hump(t,0,.3),0],'position')
  for(const [s,c] of sides){
   k('arm_'+c,t=>[30*hump(t,0,.3)+150*ramp(t,.35,.8),0,s*12*ramp(t,.4,.8)])
   k('forearm_'+c,t=>[-10*ramp(t,.4,.8),0,0])
   k('leg_'+c,t=>[(s<0?14:-6)*hump(t,0,.3)-4*ramp(t,.6,.9),0,s*4*ramp(t,.6,.9)])
  }
  k('head',t=>[12*ramp(t,.2,.45)-30*ramp(t,.55,.9),20*ramp(t,.6,.95),0])
  k('halo',t=>[50*ramp(t,.1,.4),0,0])
  k('sun',t=>[0,0,40*fade(t,0,.4)])
 },.74],
 apep_serpent:[2.2,'The death clip thrashes the neck, then lets it collapse toward the trail with the jaw open.',(k,p)=>{
  k('body',t=>[0,20*shudder(t,.3,4),-30*ramp(t,.35,.8)])
  for(let i=0;i<4;i++)k('neck'+i,t=>[(i===0?-70:-12)*land(t,.25+i*.05,.7+i*.04)+10*shudder(t,.3,5),6*shudder(t,.35,4),0])
  k('head',t=>[-10*ramp(t,.4,.8),30*ramp(t,.5,.9),0])
  k('jaw',t=>[-30*ramp(t,.1,.4),0,0])
  for(let i=0;i<8;i++)k('tail'+i,t=>[0,4*shudder(t,.5,3)*(i%2?1:-1),0])
 },.62],
 sha_stalker:[2,'The death clip buckles the legs and drops the hound on its side with the tail flat.',(k,p)=>{
  k('body',t=>[0,0,88*land(t,.25,.7)])
  k('body',t=>[0,-1*shudder(t,.25,5),0],'position')
  for(const [s,c] of sides){
   k('leg_f'+c,t=>[24*ramp(t,.3,.8),0,s*8*ramp(t,.3,.8)])
   k('leg_h'+c,t=>[-20*ramp(t,.3,.8),0,s*6*ramp(t,.3,.8)])
  }
  k('head',t=>[-10*ramp(t,.4,.9),0,-20*ramp(t,.5,.9)])
  k('jaw',t=>[-20*ramp(t,.2,.5),0,0])
  k('tail',t=>[30*ramp(t,.4,.9),0,0])
 },.6],
 ammit_devourer:[2.2,'The death clip gapes the jaw, sags the hindquarters and rolls the devourer onto its side.',(k,p)=>{
  k('body',t=>[-6*ramp(t,.1,.4),0,-84*land(t,.35,.78)])
  for(const [s,c] of sides){
   k('leg_f'+c,t=>[20*ramp(t,.4,.85),0,-s*10*ramp(t,.4,.85)])
   k('leg_h'+c,t=>[-18*ramp(t,.4,.85),0,-s*8*ramp(t,.4,.85)])
  }
  k('head',t=>[-10*ramp(t,.4,.9),0,14*ramp(t,.5,.9)])
  k('jaw',t=>[-40*hump(t,.05,.5)-14*ramp(t,.5,.9),0,0])
 },.68],
 sekhmet_lioness:[2.4,'The death clip drops the khopesh arm, buckles the knees and lays the lioness face down.',(k,p)=>{
  k('body',t=>[-10*hump(t,0,.3)-84*land(t,.35,.8),0,8*ramp(t,.4,.85)])
  k('body',t=>[0,-1.2*ramp(t,.1,.35),0],'position')
  for(const [s,c] of sides){
   k('leg_'+c,t=>[30*ramp(t,.1,.4)*fade(t,.45,.8),0,s*6*ramp(t,.5,.9)])
   k('arm_'+c,t=>[150*ramp(t,.4,.85),0,s*14*ramp(t,.4,.85)])
  }
  k('head',t=>[-14*ramp(t,.4,.9),30*ramp(t,.6,.95),0])
  k('khopesh',t=>[0,0,60*ramp(t,.1,.4)])
 },.72],
 serket_scorpion:[2,'The death clip curls the legs, lowers the claws and lets the tail fall flat behind the body.',(k,p)=>{
  k('body',t=>[0,-1.5*land(t,.2,.6),0],'position')
  k('body',t=>[0,10*shudder(t,.3,4),6*ramp(t,.4,.9)])
  for(const [s,c] of sides){
   for(let i=0;i<4;i++)k('leg'+c+i,t=>[0,0,-s*(30*ramp(t,.2+i*.05,.6+i*.05))+6*shudder(t,.3,6)])
   k('claw_'+c,t=>[-10*ramp(t,.3,.8),s*16*ramp(t,.3,.8),0])
   k('pincer_'+c,t=>[0,-s*18*ramp(t,.2,.5),0])
  }
  for(let i=0;i<5;i++)k('tail'+i,t=>[(i===0?62:i<3?14:4)*land(t,.3+i*.05,.75),0,0])
  k('sting',t=>[20*ramp(t,.6,.95),0,0])
 },.62],
 babi_baboon:[2.2,'The death clip beats the chest once more, then the baboon tips over sideways with the arms loose.',(k,p)=>{
  k('body',t=>[10*hump(t,0,.3),0,86*land(t,.35,.78)])
  for(const [s,c] of sides){
   k('arm_'+c,t=>[40*hump(t,0,.3)+20*ramp(t,.45,.9),0,s*16*ramp(t,.45,.9)])
   k('leg_'+c,t=>[-16*ramp(t,.4,.85),0,s*8*ramp(t,.4,.85)])
  }
  k('head',t=>[-12*ramp(t,.4,.9),0,-16*ramp(t,.5,.9)])
  k('tail_mid',t=>[9*land(t,.34,.78),0,0])
  k('tail_tip',t=>[14*land(t,.39,.87),0,0])
 },.66]
}
