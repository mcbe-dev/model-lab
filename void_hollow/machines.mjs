import {side} from '../_build/sides.mjs'
// Six garden machines in the Ember Rotor mold. Each one is an appliance turned
// into a vehicle: a basalt frame, one violet eye behind a basalt bezel as its
// face, dusty violet enamel, basalt blades with ivory tips and one part
// that keeps turning. Nothing on them is an animal.
// Coordinates use the horizontal center and the bottom of each box.
const sides=[-1,1]
const {sin,cos,PI,min,max}=Math
const tau=2*PI
const clamp=x=>min(1,max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
// Rise over a..b, stay, fall over c..d.
const hold=(u,a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)))
const bump=(u,at,width)=>max(0,1-((u-at)/width)**2)
const wave=(u,phase=0,cycles=1)=>sin(tau*(cycles*u+phase))
const recoil=u=>sin(PI*clamp(u/.5))*(1-clamp(u/.5))*2.2

export function addMachines(product,products){
 function create(id,description,center,span,attack,movement,width,height,extra={}){
  const bone=product(id,description,center,span,attack)
  const p=products.at(-1)
  Object.assign(p,{friend:true,airborne:false,collision:{width,height},movement,...extra})
  const child=(name,parent,x,y,z)=>{
   const add=bone(name,x,y,z)
   p.bones.at(-1).parent=parent
   return add
  }
  return {bone,child,p}
 }
 // A box turned around its own center.
 const turn=(x,y,z,w,h,d,paint,rotation)=>({origin:[x-w/2,y,z-d/2],size:[w,h,d],paint,rotation,pivot:[x,y+h/2,z]})
 // The eye sits one pixel behind a basalt bezel on a face at depth f.
 function window(add,y,f){
  add(0,y,f-.5,10,10,1,'iris')
  add(0,y+10,f-1,14,2,2,'rock')
  add(0,y-2,f-1,14,2,2,'rock')
  for(const s of sides){
   add(s*6,y,f-1,2,10,2,'rock')
   // Ivory only caps the four corners.
   for(const t of [y-2,y+10])add(s*6,t,f-2.5,2,2,1,'ivory')
  }
 }
 // An octagonal tire in the YZ plane with an enamel hub.
 function tire(add,x,y,z,r,paint='rock'){
  add(x,y-r,z,2,2*r,3,paint)
  add(x,y-1.5,z,2,3,2*r,paint)
  add(turn(x,y-r+1.5,z,2,2*r-3,2*r-3,paint,[45,0,0]))
  add(x,y-1.5,z,3,3,3,'enamel')
 }
 {
  const {bone,child,p}=create('lens_copter','A basalt lamp box that learned to fly. One violet eye looks out through a basalt bezel and four ivory-tipped blades turn on the roof mast.',14,48,
   'The copter tips back, then dives nose first and rams with its bezel.',
   'It hangs from the rotor with a slow bob. In flight it noses down and the blades speed up.',.9,1.1,{airborne:true})
  const body=bone('body',0,14,0)
  body(0,7,0,14,14,12,'plate')
  window(body,9,-6)
  body(0,21,0,12,2,10,'enamel')
  body(0,23,0,4,3,4,'rock')
  body(0,23,0,6,1,6,'crystal')
  for(const s of sides){
   body(s*9.5,9,1,5,9,9,'enamel')
   body(s*9.5,18,1,4,1,7,'trim')
   body(s*9.5,11,7,3,3,4,'rock')
   body(s*9.5,13,-4,2,2,1,'crystal')
  }
  body(0,5,0,2,3,2,'rock')
  body(0,2,0,3,3,3,'crystal')
  const rotor=child('rotor_mast','body',0,27.5,0)
  rotor(0,26,0,6,3,6,'enamel')
  rotor(0,29,0,2,1,2,'crystal')
  for(const s of sides){
   rotor(s*12,27,0,20,1,4,'blade')
   rotor(0,27,s*12,4,1,20,'blade')
   rotor(s*6,26.5,0,6,2,5,'enamel')
   rotor(0,26.5,s*6,5,2,6,'enamel')
  }
  p.machine={
   spin:{rotor_mast:{axis:1,rates:{idle:450,fly:600,attack:720,ranged:450,summon:300,death:150}}},
   pose(action,u){
    const body={position:[0,0,0],rotation:[0,0,0]}
    if(action==='idle'){
     body.position=[0,1.2*wave(u,0,2),0]
     body.rotation=[1.5*wave(u,.25),4*wave(u,.1),2*wave(u,.4)]
    }
    if(action==='fly'){
     body.position=[0,.6*wave(u),0]
     body.rotation=[-12,0,2*wave(u,.25)]
    }
    if(action==='attack'){
     const back=hold(u,.08,.32,.36,.46),dive=hold(u,.38,.5,.62,.9)
     body.position=[0,2*back-2.5*dive,3*back-11*dive]
     body.rotation=[14*back-22*dive,0,3*wave(u,0,3)*back]
    }
    if(action==='hit'){
     const k=recoil(u)
     body.position=[0,.6*k,2*k]
     body.rotation=[10*k,0,8*k]
    }
    return {body}
   }
  }
 }
 {
  const {bone,child,p}=create('halo_beacon','A floating basalt lantern under a stepped enamel roof. Its banded halo circles the roof and never stops turning.',14,40,
   'The beacon rises, the halo whirls faster and the lantern swings forward to strike.',
   'It drifts with a slow sway. In flight it leans forward and the halo speeds up.',.8,1.3,{airborne:true})
  const body=bone('body',0,14,0)
  body(0,4,0,10,2,10,'enamel')
  body(0,6,0,14,14,10,'plate')
  window(body,8,-5)
  body(0,20,0,14,2,12,'enamel')
  body(0,22,0,10,2,8,'enamel')
  body(0,24,0,4,4,4,'crystal')
  body(0,28,0,2,2,2,'pink')
  for(const s of sides)body(s*7.5,11,0,1,6,6,'trim')
  body(0,1,0,2,3,2,'rock')
  body(0,-2,0,3,3,3,'crystal')
  const halo=child('halo','body',0,21,0)
  for(const s of sides){
   halo(0,20,s*12,10,2,2,'blade')
   halo(s*12,20,0,2,2,10,'blade')
   for(const t of sides){
    const a=8.49
    halo(turn(s*a,20,t*a,10,2,2,'blade',[0,45*s*t,0]))
    halo(s*12,19.5,t*4.97,3,3,3,'enamel')
    halo(s*4.97,19.5,t*12,3,3,3,'enamel')
   }
  }
  p.machine={
   spin:{halo:{axis:1,rates:{idle:120,fly:600,attack:540,ranged:240,summon:300,death:75}}},
   pose(action,u){
    const body={position:[0,0,0],rotation:[0,0,0]}
    if(action==='idle'){
     body.position=[0,1.4*wave(u,0,2),0]
     body.rotation=[2*wave(u,.2),0,2.5*wave(u,.45)]
    }
    if(action==='fly'){
     body.position=[0,.8*wave(u),0]
     body.rotation=[-10,0,3*wave(u,.25)]
    }
    if(action==='attack'){
     const rise=hold(u,.05,.35,.45,.6),swing=hold(u,.42,.52,.64,.92)
     body.position=[0,4*rise-1.5*swing,-9*swing]
     body.rotation=[-6*rise-24*swing,0,2*rise*wave(u,0,6)]
    }
    if(action==='hit'){
     const k=recoil(u)
     body.position=[0,.8*k,1.6*k]
     body.rotation=[12*k,0,-9*k]
    }
    return {body}
   }
  }
 }
 {
  const {bone,child,p}=create('geode_auger','A basalt mining cart on four rolling wheels. Raw geode crystals ride on the front deck above a threaded auger that bores through the terraces.',11,40,
   'The cart backs up, spins the auger to a howl and drives it forward.',
   'The wheels roll without a bob. The auger keeps turning and the cab only shivers from the motor.',1.1,1.3)
  const body=bone('body',0,8,0)
  body(0,4,1,12,5,18,'plate')
  body(0,9,4,14,14,10,'plate')
  window(body,11,-1)
  body(0,23,4,12,2,8,'enamel')
  body(0,25,6,2,2,2,'crystal')
  for(const s of sides)body(s*7.5,12,5,1,8,6,'enamel')
  body(4,23,8,2,4,2,'rock')
  body(4,27,8,3,1,3,'bone')
  body(-3,9,-5,3,3,3,'crystal')
  body(2,9,-4,2,4,2,'crystal')
  body(-1,9,-7,2,2,2,'pink')
  const drill=child('drill','body',0,6.5,-9)
  drill(0,2.5,-9,8,8,3,'enamel')
  drill(0,3.5,-12,6,6,3,'auger')
  drill(0,4.5,-14.5,4,4,3,'auger')
  drill(0,5.5,-17,2,2,3,'auger')
  drill(0,6,-19,1,1,1,'ivory')
  const wheels=[]
  for(const s of sides)for(const [i,z] of [[0,-5],[1,6]]){
   const name='wheel_'+side(s)+'_'+i
   tire(bone(name,s*8,3.5,z),s*8,3.5,z,3.5)
   wheels.push(name)
  }
  const roll={walk:450,run:720,jump:360,attack:540,idle:0,ranged:0,summon:0,death:0}
  p.machine={
   spin:{drill:{axis:2,rates:{idle:225,walk:450,run:720,jump:450,attack:1080,ranged:450,summon:300,death:150}},
    ...Object.fromEntries(wheels.map(w=>[w,{axis:0,rates:roll}]))},
   pose(action,u){
    const out={body:{position:[0,0,0],rotation:[0,0,0]}}
    let lift=0,shove=0
    if(action==='idle')out.body.position=[0,.15*wave(u,0,16),0]
    if(action==='walk')out.body.position=[0,.12*wave(u,0,4),0]
    if(action==='run'){
     out.body.position=[0,.15*wave(u,0,4),0]
     out.body.rotation=[2,0,0]
    }
    if(action==='jump'){
     lift=3*sin(PI*clamp(u/.8))
     out.body.rotation=[-6*sin(PI*clamp(u/.8)),0,0]
    }
    if(action==='attack'){
     const back=hold(u,.05,.3,.35,.45),lunge=hold(u,.38,.48,.65,.9)
     shove=3*back-8*lunge
     out.body.rotation=[-3*back+4*lunge,0,0]
     out.body.position=[0,.3*lunge*wave(u,0,24),0]
    }
    if(action==='hit'){
     const k=recoil(u)
     shove=1.5*k
     out.body.rotation=[-7*k,0,5*k]
    }
    out.body.position[1]+=lift;out.body.position[2]+=shove
    for(const w of wheels)out[w]={position:[0,lift,shove]}
    return out
   }
  }
 }
 {
  const {bone,child,p}=create('duskmoss_mower','A low basalt reel mower that trims the duskmoss terraces. Its bladed reel spins under the eye and the clippings fill an enamel catcher bag.',9,40,
   'The mower revs its reel, rears on the back rollers and drops onto the target.',
   'It rolls on two rear rollers while the reel churns in front. The handle shakes with the motor.',1,1.2)
  const body=bone('body',0,8,0)
  body(0,3,2,14,14,12,'plate')
  window(body,5,-4)
  body(0,17,2,12,2,10,'enamel')
  body(0,19,5,2,2,2,'crystal')
  body(0,4,10.5,10,9,5,'enamel')
  body(0,13,10.5,10,1,5,'trim')
  for(const s of sides){
   body(s*4,14,12.5,1,8,1,'rock')
   body(s*7.5,6,-6.75,1,5,1,'rock')
  }
  body(0,22,12.5,10,1,1,'rock')
  const reel=child('reel','body',0,3.5,-9.5)
  reel(0,5.5,-9.5,12,1,2,'blade')
  reel(0,.5,-9.5,12,1,2,'blade')
  reel(0,2.5,-12,12,2,1,'blade')
  reel(0,2.5,-7,12,2,1,'blade')
  reel(0,3,-9.5,14,1,1,'rock')
  for(const s of sides)reel(s*6.5,1,-9.5,1,5,5,'enamel')
  const wheels=[]
  for(const s of sides){
   const name='wheel_'+side(s)+'_0'
   tire(bone(name,s*8,3.5,6),s*8,3.5,6,3.5)
   wheels.push(name)
  }
  const roll={walk:450,run:720,jump:360,attack:360,idle:0,ranged:0,summon:0,death:0}
  p.machine={
   spin:{reel:{axis:0,rates:{idle:112.5,walk:900,run:1440,jump:720,attack:1440,ranged:450,summon:300,death:150}},
    ...Object.fromEntries(wheels.map(w=>[w,{axis:0,rates:roll}]))},
   pose(action,u){
    const out={body:{position:[0,0,0],rotation:[0,0,0]}}
    let lift=0,shove=0
    if(action==='idle')out.body.position=[0,.12*wave(u,0,16),0]
    if(action==='walk')out.body.rotation=[.6*wave(u,0,4),0,0]
    if(action==='run')out.body.rotation=[1.5+.8*wave(u,0,4),0,0]
    if(action==='jump'){
     lift=2.5*sin(PI*clamp(u/.8))
     out.body.rotation=[-5*sin(PI*clamp(u/.8)),0,0]
    }
    if(action==='attack'){
     const rear=hold(u,.08,.38,.44,.52),slam=bump(u,.53,.08),push=hold(u,.4,.52,.7,.92)
     shove=-6*push
     out.body.rotation=[-22*rear+3*slam,0,0]
     out.body.position=[0,2.5*rear,0]
    }
    if(action==='hit'){
     const k=recoil(u)
     shove=1.5*k
     out.body.rotation=[-8*k,0,-5*k]
    }
    out.body.position[1]+=lift;out.body.position[2]+=shove
    for(const w of wheels)out[w]={position:[0,lift,shove]}
    return out
   }
  }
 }
 {
  const {bone,child,p}=create('lamp_unicycle','A basalt stove box balanced on one big enamel wheel. It holds a crystal-weighted pole across its middle to stay upright.',20,50,
   'The unicycle rocks back on its wheel, then pitches forward and bumps the target with its bezel.',
   'It pedals forward on the single wheel, leaning into the ride while the pole tips to keep balance.',.8,2.3)
  const body=bone('body',0,8,0)
  for(const s of sides)body(s*2.5,8,0,1,9,2,'rock')
  body(0,17,0,14,14,10,'plate')
  window(body,19,-5)
  body(0,31,0,12,2,8,'enamel')
  body(3,33,2,3,3,3,'rock')
  body(3,36,2,4,1,4,'bone')
  for(const s of sides)body(s*7.5,19,0,1,10,8,'enamel')
  body(0,24,2,30,1,1,'trim')
  for(const s of sides)body(s*15.5,22.5,2,3,4,3,'crystal')
  const wheel='wheel'
  const rim=bone(wheel,0,8,0)
  rim(0,14,0,3,2,6,'blade')
  rim(0,0,0,3,2,6,'blade')
  rim(0,5,-7,3,6,2,'blade')
  rim(0,5,7,3,6,2,'blade')
  for(const s of sides)for(const t of sides)rim(turn(0,8+t*4.95-1,s*4.95,3,2,6,'enamel',[-45*s*t,0,0]))
  rim(0,1,0,1,14,1,'rock')
  rim(0,7.5,0,1,1,14,'rock')
  rim(0,6.5,0,4,3,3,'enamel')
  p.machine={
   spin:{wheel:{axis:0,rates:{idle:0,walk:450,run:900,jump:360,attack:450,ranged:0,summon:0,death:0}}},
   pose(action,u){
    const out={body:{position:[0,0,0],rotation:[0,0,0]}}
    let lift=0,shove=0
    if(action==='idle')out.body.rotation=[3*wave(u,.1,2),0,4*wave(u)]
    if(action==='walk')out.body.rotation=[-6+1.5*wave(u,0,2),0,3*wave(u)]
    if(action==='run')out.body.rotation=[-12+2*wave(u,0,2),0,2*wave(u)]
    if(action==='jump'){
     lift=3.5*sin(PI*clamp(u/.8))
     out.body.rotation=[-8*sin(PI*clamp(u/.8)),0,0]
    }
    if(action==='attack'){
     const back=hold(u,.05,.32,.36,.46),bumpIn=hold(u,.38,.48,.6,.88)
     shove=2*back-7*bumpIn
     out.body.rotation=[16*back-24*bumpIn,0,3*back*wave(u,0,5)]
    }
    if(action==='hit'){
     const k=recoil(u)
     shove=1.2*k
     out.body.rotation=[12*k,0,10*k]
    }
    out.body.position=[0,lift,shove]
    out.wheel={position:[0,lift,shove]}
    return out
   }
  }
 }
 {
  const {bone,child,p}=create('gyre_top','A spinning top with a basalt lamp box riding on its bearing. The banded disc underneath never stops, and the box precesses slowly above it.',12,36,
   'The top spins up, leans back and bowls straight into the target.',
   'It glides on the crystal tip, leaning into the direction of travel. The disc speeds up as it goes.',.9,1.6)
  const body=bone('body',0,0,0)
  body(0,9,0,4,2,4,'rock')
  body(0,11,0,14,14,10,'plate')
  window(body,13,-5)
  body(0,25,0,12,2,8,'enamel')
  body(0,27,0,1,4,1,'rock')
  body(0,31,0,2,2,2,'crystal')
  for(const s of sides){
   body(s*7.5,13,0,1,10,8,'enamel')
   body(s*8.5,17,0,1,2,2,'bone')
  }
  const gyre=child('gyre','body',0,4,0)
  // A solid stepped cone: each course is a full slab, so no face looks open from below.
  gyre(0,0,0,2,2,2,'crystal')
  gyre(0,2,0,4,1,4,'rock')
  gyre(0,3,0,6,1,6,'rock')
  gyre(0,4,0,8,1,8,'enamel')
  gyre(0,5,0,12,1,12,'rock')
  gyre(0,6,0,14,2,14,'enamel')
  gyre(0,8,0,10,1,10,'plate')
  for(const s of sides)for(const t of sides)gyre(s*6.5,6.5,t*6.5,2,2,2,'ivory')
  p.machine={
   spin:{gyre:{axis:1,rates:{idle:562.5,walk:900,run:720,jump:720,attack:1080,ranged:450,summon:300,death:150}}},
   pose(action,u){
    const body={position:[0,0,0],rotation:[0,0,0]}
    if(action==='idle')body.rotation=[3*wave(u),0,3*wave(u,.25)]
    if(action==='walk')body.rotation=[-7+2*wave(u),0,2*wave(u,.25)]
    if(action==='run')body.rotation=[-13+2*wave(u),0,2*wave(u,.25)]
    if(action==='jump'){
     body.position=[0,3*sin(PI*clamp(u/.8)),0]
     body.rotation=[-6*sin(PI*clamp(u/.8)),0,0]
    }
    if(action==='attack'){
     const back=hold(u,.05,.32,.36,.46),bowl=hold(u,.38,.5,.62,.9)
     body.position=[0,0,2*back-9*bowl]
     body.rotation=[12*back-18*bowl,0,4*back*wave(u,0,4)]
    }
    if(action==='hit'){
     const k=recoil(u)
     body.position=[0,0,1.4*k]
     body.rotation=[10*k,0,-12*k]
    }
    return {body}
   }
  }
 }
}

// Each turning part keeps its own phase. The client advances it at the state's
// rate, so changing states never winds a part backwards.
const lengths={idle:3.2,walk:.8,run:.5,jump:.5,fly:.6,attack:2.5,ranged:2.8,summon:1.2,death:2.4}
export function rates(p,name){
 const {rates}=p.machine.spin[name]
 return Object.fromEntries(Object.entries(rates).map(([action,rate])=>{
  // Loops end on whole turns so every repeat matches. Other clips end on a quarter turn.
  const length=lengths[action],step=['idle','walk','run','fly'].includes(action)?360:90
  return [action,+(Math.round(rate*length/step)*step/length).toFixed(6)]
 }))
}
const variable=name=>'v.spin_'+name
const keys=(times,fn)=>Object.fromEntries(times.map(t=>[t.toFixed(2),fn(t).map(v=>+v.toFixed(3))]))
export function machineMotion(p,clips,rig){
 const key=a=>'animation.modelling.'+p.id+'.'+a
 const spinning=p.machine.spin
 const nested=new Set(rig.filter(b=>b.parent).map(b=>b.name))
 const own=['idle',...(p.airborne?['fly']:['walk','run','jump']),'attack','hit']
 for(const action of own){
  const clip=clips[key(action)]
  const length=clip.animation_length,ticks=Math.round(length*20)
  const times=Array.from({length:ticks+1},(_,i)=>i/20)
  const loop=clip.loop===true
  const at=t=>p.machine.pose(action,loop&&Math.abs(t-length)<1e-6?0:t/length)
  for(const {name} of rig){
   const tracks={}
   if(!nested.has(name)){
    tracks.position=keys(times,t=>at(t)[name]?.position??[0,0,0])
    if(!spinning[name])tracks.rotation=keys(times,t=>at(t)[name]?.rotation??[0,0,0])
   }
   clip.bones[name]=tracks
  }
 }
 // Nested parts ride on the body in the shared clips.
 for(const action of ['summon','death','ranged'])for(const name of nested){
  const clip=clips[key(action)]
  clip.bones[name]={position:keys([0,clip.animation_length],()=>[0,0,0])}
 }
 // Bake the angle for the editor. The resource pack replaces it with the client phase.
 for(const [name,clip] of Object.entries(clips)){
  const action=name.split('.').at(-1)
  if(action==='hit')continue
  for(const [part,{axis}] of Object.entries(spinning)){
   const rate=rates(p,part)[action]
   clip.bones[part].rotation=keys([0,clip.animation_length],t=>[0,1,2].map(i=>i===axis?rate*t:0))
  }
 }
 for(const clip of Object.values(clips))for(const [name,tracks] of Object.entries(clip.bones))if(!Object.keys(tracks).length)delete clip.bones[name]
}
export function driveMachine(p,clips,states,scripts){
 for(const [part,{axis}] of Object.entries(p.machine.spin)){
  const v=variable(part),rate='v.rate_'+part,table=rates(p,part)
  scripts.initialize.push(v+' = 0.0;',rate+' = '+table.idle+';')
  scripts.pre_animation.push(v+' = math.mod('+v+' + q.delta_time * '+rate+', 360.0);')
  for(const [action,state] of Object.entries(states))(state.on_entry??=[]).push(rate+' = '+table[action]+';')
  for(const [name,clip] of Object.entries(clips)){
   if(name.endsWith('.hit'))continue
   clip.bones[part].rotation={'0.00':[0,1,2].map(i=>i===axis?v:0)}
  }
 }
}
// Preview poses replace the client phase with the clip's own angle.
export function spinPose(p,pose,clip,t){
 for(const [part,{axis}] of Object.entries(p.machine.spin)){
  const angle=typeof t==='object'?t[part]:(rates(p,part)[clip]??0)*t
  pose[part].rotation=[0,1,2].map(i=>i===axis?angle:0)
 }
 return pose
}
