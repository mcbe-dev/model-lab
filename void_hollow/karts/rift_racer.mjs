import {kart,name,sides,turn,wheels,port,shock,effects,finish} from './kit.mjs'
import {stone,steel,plum,coat,patch} from '../finish.mjs'
const {sin,cos,PI,min}=Math

// Rift Racer: the formula car.
const k=kart('rift_racer','A low basalt formula kart with one violet eye in the nose. An open harness seat sits between louvered enamel pods, and an ivory-tipped fan turns on the bare engine behind the driver.',
 'The first racers were lamp boxes that learned to roll. Their eyes still watch the track, and the fan behind the seat hums a little faster on every lap.',
 {center:9,span:54,rotorAxis:2,collision:{width:1.4,height:.9},seat:[0,.35,.15],wheels:{front:[11.5,4,-15,4,3],rear:[12.5,6,12,6,5]}})
const {bone}=k
const round=v=>+v.toFixed(3)
// Boxes on a raked plane through y, z. Offsets run away from the plane and back along it.
const rake=(add,y,z,angle)=>{
 const s=sin(angle*PI/180),c=cos(angle*PI/180)
 return (x,up,back,w,h,d,paint)=>add(turn(x,round(y+up*c+back*s-h/2),round(z-up*s+back*c),w,h,d,paint,[angle,0,0]))
}

// Paints ---------------------------------------------------------------------
// The dark band that runs from the nose to the windscreen, with steel pinstripes.
finish('rift_racer_band',(side,x,y,w,h)=>{
 if(side<4)return steel[y===0?3:1]
 if(x===0||x===w-1)return steel[x===0?4:3]
 if(y%6===5)return stone[0]
 return stone[y%6===0?5:patch(x,y,side)<.3?2:3]
})
// Aerofoils: a lit leading edge, a seam behind it and service bands at both ends.
finish('rift_racer_wing',(side,x,y,w,h)=>{
 const end=min(x,w-1-x)
 if(side<4)return end<2?coat[2]:stone[side===1?6:2]
 if(end===0)return steel[3]
 if(end===2||end===3)return coat[y===0?3:2]
 if(y===0)return stone[6]
 if(y===h-1)return stone[1]
 if(end>5&&end%6===0&&y===2)return steel[4]
 return stone[patch(x,y,side,4,2)<.35?2:4]
})
// Smoked glass with one slanted reflection.
finish('rift_racer_glass',(side,x,y,w,h)=>{
 if(x===0||x===w-1||y===0)return steel[y===0?4:2]
 const d=(x+y)%6
 return d===2?plum[3]:d===3?plum[2]:plum[0]
})
// An air intake: steel vanes in front of the dark.
finish('rift_racer_intake',(side,x,y,w,h)=>{
 if(side!==1)return stone[1]
 if(y===0)return stone[0]
 return x%3===w%3?steel[y===h-1?2:4]:stone[y===h-1?1:0]
})
// An intake trumpet: a flared steel lip on a narrow throat.
finish('rift_racer_horn',(side,x,y,w,h)=>{
 if(side>=4)return x===1&&y===1?stone[0]:steel[x+y<3?5:3]
 if(y===0)return steel[5]
 return x===w-1?steel[1]:steel[y===1?1:x===0?4:3]
})
// End plates: a lit rim, bolts in the corners and slots that bleed air off the wing.
finish('rift_racer_plate',(side,x,y,w,h)=>{
 const end=min(x,w-1-x),low=h-1-y
 if(side>=4)return coat[side===4?3:0]
 if(side%2)return y===2?steel[3]:coat[y===0?3:low===0?0:side===1?2:1]
 if(y===0)return coat[3]
 if(low===0)return coat[0]
 if(end===1&&(y===1||low===1&&h>5))return steel[4]
 if(end<2)return coat[end===0?2:1]
 if(y%2===0&&low>0)return stone[0]
 return coat[low===1?1:y===1?2:3]
})
// Springs: level turns with dark gaps. A slant on two texels would read as a checkerboard.
finish('rift_racer_coil',(side,x,y)=>side>=4?steel[3]:y%2?stone[1]:steel[x===0?5:3])
// The seat back with a harness: two straps run down to one buckle.
finish('rift_racer_harness',(side,x,y,w,h)=>{
 if(side!==4)return plum[side===1?3:1]
 const X=x<w/2?x:w-1-x
 if(y===0||X===0)return plum[y===0?0:2]
 if(X===2)return y%4===3?stone[1]:coat[3]
 return X===1?plum[1]:plum[y%3===2?1:3]
})

bone('root',null,0,0,0)
const body=bone('body','root',0,4,0)
// Floor
body(0,3,-1,13,2,27,'plate')
// Nose: one wedge from the lip over the eye up to the windscreen.
const tub=body(0,3.5,-19,9,4,9,'enamel')
const cowl=body(0,4.5,-10,12,6,7,'enamel')
const wedge=rake(body,8.9,-25.5,12)
const hood=wedge(0,-1,6,10,2,12,'enamel')
const scuttle=wedge(0,-.7,15,11,2,8,'enamel')
const bay=wedge(0,-.2,5.5,3,1,5,'bore')
const band=wedge(0,.4,13.8,4,1,8,'rift_racer_band')
body(0,4,-24,8,3,1,'lamp')
for(const s of sides)body(s*4.5,3.5,-24.3,1,3,3,'steel')
// Front wing, bolted under the nose
const splitter=bone('splitter','body',0,3.5,-22)
splitter(0,3,-25.5,24,1,5,'rift_racer_wing')
for(const s of sides){
 splitter(turn(s*8.5,4.5,-24,7,1,3,'rift_racer_wing',[24,0,0]))
 splitter(s*12.5,3,-25.5,1,4,6,'rift_racer_plate')
}
// Cockpit
body(turn(0,12,-8.6,8,3,1,'rift_racer_glass',[-40,0,0]))
for(const s of sides){
 body(s*5.5,4,-.2,2,6,13,'enamel')
 body(s*5.5,10,0,2,1,13,'seat')
}
body(0,4.5,2,8,2,8,'seat')
const recline=rake(body,6,6,80)
recline(0,-.6,4.5,8,2,10,'rift_racer_harness')
for(const s of sides)recline(s*4,0,5,1,3,8,'seat')
recline(0,.4,10.5,5,2,3,'seat')
const bulkhead=body(0,4,10.5,10,10,2,'plate')
// Air box over the headrest. The banner leaves through the slot in its roof.
const box=body(0,14,10.5,8,4,5,'enamel')
const mouth=body(0,15,8,6,2,1,'rift_racer_intake')
const slot=body(0,17.3,10.5,8,1,2,'bore')
// Side pods on one wide tray. A louvered lid covers each canister bay.
const pods=[]
body(0,3,-2.5,25,1,12,'rock')
for(const s of sides){
 pods.push(body(s*9,4,-2,6,5,10,'enamel'))
 const deck=rake(body,10,-2,6)
 pods.push(deck(s*9,-1,-.7,6,2,10,'enamel'))
 pods.push(deck(s*8.8,-.2,0,3,1,7,'bore'))
 const lid=rake(bone('lid_'+name(s),'body',s*10.8,10.2,-2),10,-2,6)
 pods.push(lid(s*8.8,.6,0,4,1,8,'vent'))
 body(s*8.8,5,-6.8,5,3,1,'rift_racer_intake')
 body(s*11.5,4,-7,1,5,2,'enamel')
 body(s*12,5,0,1,3,5,'vent')
 pods.push(body(turn(s*6,4,4.7,3,5,6,'enamel',[0,-s*18,0])))
}
// Engine
const block=body(0,3,15,9,7,9,'plate')
const horns=bone('horns','body',0,11,15.3)
for(const s of sides){
 body(turn(s*3.8,9.5,15,4,3,8,'enamel',[0,0,-s*35]))
 for(const z of [13.7,17])horns(s*1.6,11,z,3,4,3,'rift_racer_horn')
 body(turn(s*6,11.5,14.5,4,2,2,'pipe',[0,0,s*25]))
}
port((...at)=>k.mark(body(...at)),0,6,20,6,5)
// Fan ring
for(let i=0;i<8;i++){
 const a=i*PI/4
 body(turn(round(-5*sin(a)),round(13.5+5*cos(a)),20,5,1,2,'steel',[0,0,-i*45]))
}
const fan=bone('rotor','body',0,14,20)
fan(0,13,20,8,2,1,'blade')
fan(0,10,20.2,2,8,1,'blade')
fan(0,12.5,19.8,3,3,2,'enamel')
fan(0,13,20.8,2,2,1,'crystal')
// Rear wing
rake(body,20,21.5,8)(0,0,0,23,1,6,'rift_racer_wing')
for(const s of sides){
 body(s*12,16.5,22,1,7,8,'rift_racer_plate')
 rake(body,14,20,80)(s*5.7,0,0,1,3,12,'rock')
}
rake(bone('flap','body',0,20.5,24),21,24,28)(0,0,1.4,21,1,4,'rift_racer_wing')
for(const s of sides){
 const stack=rake(bone('stack_'+name(s),'body',s*7.6,13.7,14),13.7,14,14)
 stack(s*7.6,0,4.5,2,2,9,'pipe')
 stack(s*7.6,0,9,3,3,1,'steel')
}
// Controls
const helm=bone('helm','body',0,11,-4.5)
helm(0,10,-4.5,3,2,1,'crystal')
helm(0,8.8,-4.8,4,1,1,'rock')
for(const s of sides)helm(s*2.5,9.5,-4.6,1,3,1,'rock')
// Mirrors and antenna
for(const s of sides){
 const mirror=bone('mirror_'+name(s),'body',s*5.7,12,-8.2)
 mirror(s*7.2,11.7,-8,3,1,1,'pipe')
 mirror(s*9.2,11.4,-7.6,3,2,1,'enamel')
}
const whip=bone('whip','body',-4,11.5,-13)
whip(-4,11,-13,1,7,1,'rock')
whip(-4,18,-13,1,1,1,'pink')
// Suspension
const axles=wheels(k,{bar:null})
axles.f(0,3.5,-15,16,1,1,'pipe')
axles.r(0,5.5,12,18,1,1,'pipe')
for(const s of sides){
 for(const t of sides){
  axles.f(turn(s*5.6,2.5,-15+t*1.6,5,1,1,'steel',[0,s*t*36,0]))
  axles.r(turn(s*6.3,7.5,12+t*1.8,5,1,1,'steel',[0,s*t*36,0]))
 }
 axles.f(s*5.4,5.5,-14.6,5,1,1,'steel')
 shock(k,'f'+name(s),s*6.6,6,-15,5,{paint:'rift_racer_coil'})
 body(s*6.6,10.6,-15,4,1,3,'rock')
 shock(k,'r'+name(s),s*6.9,8,10.2,4,{paint:'rift_racer_coil'})
}
// An upright carries each front wheel. It steers with the wheel between the arms.
for(const s of sides)k.bones.find(b=>b.name==='steer_'+name(s)).cubes.push({origin:[s*8.5-.5,2.5,-16],size:[1,4,2],paint:'steel'})
effects(k,{booster:[0,6,18.5],nitro:[8.8,6.2,-2.5],hatch:[0,9.9,-20,4,6],orb:[0,4,-20],orbSize:3,flag:[-3.5,4.2,10.7],mast:9,flagRise:10,cloth:[4,3,6],puff:[-7.7,15,23],rear:[12.5,6,12],
 rod:true,nitroRise:8,nitroOut:-.7,nitroReach:5,hatchSwing:-105})
for(const c of [tub,cowl,hood,scuttle,bay,band,bulkhead,box,mouth,slot,block,...pods])k.mark(c)
const part=name=>k.bones.find(b=>b.name===name).cubes
// The hatch lies on the slope of the hood and carries the band on.
part('hatch').splice(0,1,turn(0,9.9,-20,4,1,6,'rift_racer_band',[12,0,0]))
// Each nozzle slides on a rod that hides in its canister. The hot core fills the gap behind it.
for(const s of sides){
 part('nitro_tip_'+name(s)).push({origin:[round(s*8.8-.5),5.7,-6.7],size:[1,1,6],paint:'pipe'})
 part('flame_'+name(s))[0].origin[2]=-.7
}
k.feel={roll:.5,dive:.5,squat:.6,hop:1.1,lock:19,rate:8,freq:3.2}
k.loose={whip:{arm:[0,7,0],stiff:3.4,damp:.14,limit:14},mirror_l:{arm:[4,1,0],stiff:6,damp:.16,limit:9},mirror_r:{arm:[-4,1,0],stiff:6,damp:.16,limit:9}}
// What this car does on top of the shared clips. Its wing flap lies flat for speed and stands up
// as an air brake, the stacks kick with the engine and the pod lids open for the canisters.
k.motion=m=>{
 const {t,clip,input,add,hold,arc,ring,key,max,end}=m
 const flap=v=>add('flap','rotation',[v,0,0])
 const lid=(s,v)=>add('lid_'+name(s),'rotation',[0,0,s*v])
 const stack=(s,v)=>add('stack_'+name(s),'rotation',[.7*v,s*.5*v,0])
 // The trumpets hop on their studs, the front wing flexes on its bolts.
 const rattle=(v,lean)=>{add('horns','position',[0,v,0]);add('horns','rotation',[0,0,lean])}
 const flex=v=>add('splitter','rotation',[v,0,0])
 const both=(part,v)=>{for(const s of sides)part(s,v)}
 // Stiff springs: the wheels splay less when they take the load.
 const firm=v=>{for(const s of sides)for(const w of ['steer_','hub_'])add(w+name(s),'rotation',[0,0,s*v])}
 // A hard contact runs through everything that is bolted on.
 const jolt=(at,size)=>{
  const fade=size*end(.3)
  sides.forEach((s,i)=>{
   stack(s,9*fade*ring(t,at+.03*i,4,6))
   lid(s,16*fade*max(0,ring(t,at+.04*i,3,7)))
  })
  flap(-14*fade*ring(t,at+.02,3.4,6))
  flex(5*fade*ring(t,at,3.6,6))
  rattle(1.2*fade*max(0,ring(t,at+.05,3,6)),0)
 }
 if(clip==='pitch')flap(34*max(0,-input)-12*max(0,input))
 if(clip==='start'){
  // The stacks take turns within each rev and jump together when the clutch drops.
  for(const i of [0,1,2]){
   const at=.2+.6*i,rev=hold(t,at,at+.07,at+.26,at+.5),beat=m.sin(m.tau*6.5*(t-at))
   sides.forEach((s,j)=>stack(s,(8+3*i)*rev*(.6+.4*beat*(j?-1:1))))
   rattle((.5+.2*i)*rev*(1+.5*beat),(2+i)*rev*beat)
   add('body','rotation',[0,0,(1+.7*i)*rev])
  }
  both(stack,16*hold(t,1.93,2,2.06,2.36))
  // One full sweep of the flap before the off, then it lies flat for the launch.
  flap(key(t,[[.1,0],[.24,30,'out'],[.42,30],[.6,-30],[.78,-30],[1,0,'over'],[1.86,0],[1.98,-32,'out'],[2.1,-32],[2.38,0]]))
 }
 if(clip==='boost'){
  flap(key(t,[[.04,0],[.2,-38,'over'],[1.12,-34],[1.28,30],[1.44,30],[1.78,0]]))
  both(stack,key(t,[[.14,0],[.24,15,'out'],[.42,5],[1.14,6],[1.5,0]])+2.5*m.sin(m.tau*6*t)*hold(t,.3,.42,1.05,1.2))
 }
 if(clip==='nitro'){
  flap(key(t,[[.04,0],[.2,-38,'over'],[1.9,-34],[2.06,30],[2.24,30],[2.66,0]]))
  both(lid,key(t,[[.08,0],[.3,91],[.42,88],[2.34,88],[2.56,0,'in']]))
  both(stack,key(t,[[.14,0],[.24,12,'out'],[.42,4],[.84,4],[.94,19,'out'],[1.2,8],[1.9,8],[2.3,0]])+2.5*m.sin(m.tau*6*t)*hold(t,1,1.1,1.8,1.95))
 }
 if(clip==='spin')flap(34*hold(t,.06,.2,1.1,1.36))
 if(clip==='hit'){
  // The left mirror is knocked flat on the way up and snaps back with the second hop.
  add('root','position',[0,3*arc(t,0,.85),0])
  firm(1.5*hold(t,.85,.89,.92,1.05))
  add('mirror_l','rotation',[0,48*hold(t,.04,.14,1.2,1.34),0])
  jolt(.85,1.4)
 }
 if(clip==='bump'){
  // The front wing takes the wall first and is pushed back on its mount.
  add('splitter','position',[0,0,1.5*hold(t,0,.06,.12,.34)])
  jolt(.06,1.2)
 }
 if(clip==='ramp_jump'){
  flap(-34*hold(t,.2,.34,.8,.94)+34*hold(t,.96,1.06,1.3,1.6))
  firm(1.5*hold(t,1.1,1.15,1.19,1.4))
  jolt(1.12,1)
 }
 if(clip==='respawn'){
  jolt(.56,1.2)
  jolt(.98,.6)
 }
 if(clip==='showoff'){
  // The lids clap like small wings: both, then the side that goes up.
  const beat=i=>arc(t,.22+.7*i,.54)
  for(const s of sides)lid(s,90*(beat(0)+beat(s>0?1:2)))
  add('body','rotation',[0,0,3.5*(beat(1)-beat(2))])
  sides.forEach((s,i)=>stack(s,14*(hold(t,.06+.7*i+.7,.14+.7*i+.7,.2+.7*i+.7,.42+.7*i+.7)+hold(t,2.18,2.28,2.36,2.62))))
  flap(-34*hold(t,2.16,2.28,2.42,2.62))
 }
 if(clip==='finish'){
  // The flap salutes with every hop and the stacks fire behind it.
  for(const at of [.72,1.24]){
   flap(36*hold(t,at-.06,at+.08,at+.22,at+.42))
   both(stack,14*hold(t,at-.04,at+.04,at+.1,at+.34))
  }
 }
 if(clip==='item')both(stack,9*hold(t,.56,.62,.66,.9))
}
