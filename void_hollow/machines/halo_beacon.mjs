import {sides,sin,cos,tau,smooth,key,wave,bump,turn,window,finish} from './kit.mjs'
import {steel,plum,coat,stone,light,patch,finishes} from '../finish.mjs'

// Ring segments. The front looks outward and the back faces the spire with a glowing strip.
// A second strip runs below, which is the side the raised dish turns to its target.
finish('halo_beacon_shell',(side,x,y,w,h)=>{
 const end=x===0||x===w-1
 if(side===4)return coat[end?2:y===h-1?3:patch(x,y,side)<.25?1:2]
 if(side===5)return y===1&&!end?light[x===1||x===w-2?1:3]:coat[y===0&&!end?1:0]
 if(side===3&&!end&&y&&y<h-1)return light[y===1?4:2]
 if(y===0)return coat[3]
 if(y===h-1)return coat[0]
 if(side===1&&(x===1||x===w-2)&&y===1)return steel[5]
 return coat[patch(x,y,side,2,1)<.3?1:2]
})
finish('halo_beacon_link',(side,x,y,w,h)=>{
 if(side===3)return light[y?1:3]
 if(side>3)return stone[side===4?x%3?5:3:x%3?4:2]
 return stone[y?2:x%3?6:4]
})
// Cornice of the roof and the tray: dentils under a lit lip, one bolt in the middle.
finish('halo_beacon_cornice',(side,x,y,w,h)=>{
 if(side>3)return finishes.enamel(side,x,y,w,h)
 if(y===0)return coat[3]
 return x===w>>1||x===(w>>1)-1?steel[x%2?3:4]:x%4<2?coat[2]:plum[0]
})
// Cast steel fittings: a bevel lit from above, a dark foot and a bolt on top.
finish('halo_beacon_cast',(side,x,y,w,h)=>{
 if(side===5)return steel[x===0||x===w-1||y===0||y===h-1?1:3]
 if(side===4)return x===w>>1&&y===h>>1?steel[1]:x===0||y===h-1?steel[5]:steel[4]
 return steel[y===0?5:y===h-1?1:x===w-1?2:3]
})
// Louvers cut into an enamel side panel.
finish('halo_beacon_louver',(side,x,y,w,h)=>{
 if(side>3||side===1)return coat[1]
 if(x===0||x===w-1||y===0||y===h-1)return coat[y===0?3:x&&y<h-1?1:y===h-1?0:2]
 return y%3===0?stone[0]:y%3===1?coat[0]:coat[2]
})
// Basalt columns in courses of four.
finish('halo_beacon_post',(side,x,y,w,h)=>{
 if(side>3)return stone[4]
 const row=y%4
 return stone[row===3?1:x===0?(row?5:6):row?3:5]
})
// Upright cooling fins under a lit rim.
finish('halo_beacon_fins',(side,x,y,w,h)=>{
 if(side===4)return stone[4]
 if(side===5)return stone[y===0||y===h-1?2:x%2?0:x===0||x===w-1?2:4]
 if(y===0)return stone[6]
 if(y===h-1&&h>2)return stone[2]
 return x%2?stone[0]:stone[x===0||x===w-1?5:6]
})
// A lighthouse lens: prism rings above and below a bright belt.
const prism=[1,2,0,3,5,3,0,2,1]
finish('halo_beacon_lens',(side,x,y,w,h)=>{
 if(side>3)return steel[side===4?3:1]
 if(y===0||y===h-1)return steel[y?1:4]
 const t=prism[y]
 return light[side%2===0&&x===1&&y>2&&y<6?t+2:t]
})
finish('halo_beacon_glass',(side,x,y,w,h)=>{
 if(side>3)return steel[side===4?3:1]
 if(y===0||y===h-1)return steel[y?1:3]
 return light[Math.max(0,prism[y]-1)]
})

// Pose of the halo. The ring tips by x and z, and the mast lifts it clear of the roof first.
// The carriage slides along the track, back is positive.
const crown=(x,z=0,slide=0,lift=0)=>({
 carriage:{position:[0,0,slide]},
 mast:{position:[0,lift+6*smooth((Math.hypot(x,z)-22)/26),0]},
 halo_tilt:{rotation:[x,0,z]}
})
// A coin that rolls on its rim: the low side travels around with the spin.
const roll=(angle,turns)=>[angle*cos(tau*turns),angle*sin(tau*turns)]
const poses={
 // The halo precesses, comes to rest level, and the spire lifts, turns and clicks home.
 idle(t){
  const u=t/3.2,[x,z]=roll(10*smooth((t-.05)/.7)*(1-smooth((t-1.3)/.8)),.75*(t-.1)),click=bump(t,2.86,.1)
  return {
   body:{position:[0,1.3*wave(u)-.4*click,0],rotation:[-.18*x,0,-.18*z+1.2*wave(u)]},
   ...crown(x,z,0,-.3*click),
   spire:{position:[0,key(t,[[2,0],[2.3,2.4,'over'],[2.66,2.4],[2.8,0,'in'],[2.88,.4,'out'],[2.96,0,'in']]),0],
    rotation:[0,key(t,[[2.3,0],[2.5,45],[2.66,45],[2.8,0,'in']]),0]}
  }
 },
 // Nose down, with the halo blown back on its track and still rolling on its rim.
 fly(t){
  const u=t/.6,[x,z]=roll(1.8,u)
  return {
   body:{position:[0,.5*wave(u),0],rotation:[19+wave(u,.2),0,wave(u,.25)]},
   ...crown(x-27,z,3),
   chain:{rotation:[10+2*wave(u,-.1),0,2*wave(u)]},
   pendant:{rotation:[7+3*wave(u,-.3),0,0]}
  }
 },
 // Wind up, dive and lay the spinning rim into the target. It bounces off, bites deeper and is thrown back.
 attack(t){
  return {
   body:{
    position:[0,key(t,[[0,0],[.14,-1.2],[.7,4.5,'out'],[.95,5],[1.15,.4,'in'],[1.27,2,'out'],[1.43,-1.2,'in'],[1.54,-1.2],[1.76,3,'out'],[2.05,-.6],[2.3,0]]),
     key(t,[[.05,0],[.7,6],[.95,7],[1.15,-10,'in'],[1.27,-7.5,'out'],[1.43,-13.5,'in'],[1.54,-13],[1.78,1.5,'out'],[2.1,-.5],[2.35,0]])],
    rotation:[key(t,[[.05,0],[.65,-11],[.95,-14],[1.15,21,'in'],[1.27,14,'out'],[1.43,28,'in'],[1.54,27],[1.78,-8,'out'],[2.08,2.5],[2.35,0]]),
     0,key(t,[[.1,0],[.7,-4],[.95,-4],[1.15,3,'in'],[1.54,3],[1.85,0]])]
   },
   ...crown(key(t,[[.12,0],[.75,-26],[1,-29],[1.2,31,'in'],[1.31,20,'out'],[1.46,38,'in'],[1.57,36],[1.86,-13,'out'],[2.14,5],[2.4,0]]),
    0,key(t,[[.15,0],[.7,3.5],[1,3.5],[1.2,-3.5,'in'],[1.55,-3.5],[1.82,.8],[2.05,0]]))
  }
 },
 // The mast extends and the halo stands up behind the lamp room as a dish, hunts for its line and locks on.
 ranged(t){
  const kick=bump(t,1.47,.09)+.55*bump(t,1.67,.08)+.35*bump(t,1.87,.08)
  const push=key(t,[[1.4,0],[1.5,1,'out'],[2.25,0]])
  return {
   body:{position:[0,key(t,[[.05,0],[.3,-1],[.7,.4],[1,0]])-.6*kick,3*push+.8*kick],
    rotation:[key(t,[[.1,0],[.4,4],[.8,0]])-6*push-3*kick,0,0]},
   ...crown(key(t,[[.1,0],[.3,7],[.62,-63],[.76,-59],[1.4,-59],[1.5,-47,'out'],[1.75,-60],[2.35,5],[2.62,0]])+5*kick,
    key(t,[[.66,0],[.78,-7],[.92,5],[1.04,0]]),key(t,[[.15,0],[.5,4],[2,4],[2.4,0]]),key(t,[[.25,0],[.6,2.3],[1.8,2.3],[2.25,0]])),
   spire:{position:[0,key(t,[[.95,0],[1.15,2.4,'over'],[1.4,2.4],[1.46,0,'out']]),0]}
  }
 },
 // A dropped coin: the wobble gets faster and flatter.
 hit(t){
  const [x,z]=roll(key(t,[[0,0],[.05,8,'out'],[.45,0]]),.1+2.2*t+3*t*t),jolt=key(t,[[0,0],[.05,1,'out'],[.2,-.3],[.34,.12],[.46,0]])
  return {body:{position:[0,.6*jolt,2.4*jolt],rotation:[-8*jolt,0,5*jolt]},...crown(x,z)}
 },
 // The ring arrives crooked. The mast shoots up, the ring rolls level, then mast and spire drop home one after the other.
 summon(t){
  const [x,z]=roll(key(t,[[0,21],[.4,21],[.95,0,'out']]),.1+1.5*t),land=key(t,[[.6,0],[.78,1],[.98,-.6,'in'],[1.12,0]])
  return {
   body:{position:[0,1.5*land,0],rotation:[key(t,[[0,14],[.3,14],[.75,-5],[1.02,0]]),0,key(t,[[0,8],[.3,8],[.8,-3],[1.05,0]])]},
   ...crown(x,z,0,key(t,[[.46,0],[.66,5,'over'],[.82,5],[.96,0,'in'],[1.02,.5,'out'],[1.08,0,'in']])),
   spire:{position:[0,key(t,[[.6,0],[.76,2.4,'over'],[.98,2.4],[1.07,0,'in'],[1.12,.3,'out'],[1.17,0,'in']]),0]}
  }
 },
 // The jets cough, catch once and quit. The gyro runs down in a wider and slower roll until the ring drops on the roof.
 death(t){
  const angle=key(t,[[0,0],[.9,13,'in'],[1.35,21,'in'],[1.5,18,'out'],[1.65,21,'in']]),[x,z]=roll(angle,.95*smooth(t/1.4)+.02)
  return {
   body:{position:[0,key(t,[[.05,0],[.25,1.5,'out'],[.5,-2.5,'in'],[.7,0,'out'],[.8,0],[1.05,-2,'in'],[1.6,0]]),0],
    rotation:[key(t,[[.1,0],[.45,-4],[1.3,12,'in'],[1.55,9],[1.8,11]]),0,key(t,[[.2,0],[.6,3],[1.35,-9,'in'],[1.6,-7],[1.85,-8]])]},
   ...crown(x,z),
   spire:{position:[0,key(t,[[.1,0],[.3,2,'out'],[.75,1.6],[.9,0,'in'],[.96,.3,'out'],[1.02,0,'in']]),0]}
  }
 }
}
const lengths={idle:3.2,fly:.6,attack:2.5,ranged:2.8,hit:.5,summon:1.2,death:2.4}

export default function(create){
 const {bone,child,p}=create('halo_beacon','A floating basalt lantern under a stepped enamel roof. A banded halo rides on a gimbal around the crystal spire and never stops turning.',25,55,
  'The beacon winds up, dives and saws into the target twice with the edge of its halo.',
  'The halo tips round in a slow circle, rests level, and the spire clicks up once. In flight the lantern leans forward and the halo drags behind.',.8,1.3,{airborne:true})
 const body=bone('body',0,18,0)
 // Vented foot between four lift jets, under the tray.
 body(0,6,0,4,1,4,'steel')
 body(0,7,0,8,3,8,'halo_beacon_fins')
 for(const s of sides)for(const t of sides){
  body(s*5.5,8,t*5.5,4,2,4,'halo_beacon_cast')
  body(s*5.5,7,t*5.5,2,2,2,'amethyst')
 }
 body(0,10,0,16,2,16,'halo_beacon_cornice')
 // The eye sits in a louvered housing in front of the optic.
 window(body,13,-5)
 body(0,13,-4.5,10,10,1,'rock')
 for(const s of sides){
  body(s*5.5,12,-3,2,12,4,'halo_beacon_louver')
  // Rear posts and low walls of the lamp room.
  body(s*6,12,6,2,13,2,'halo_beacon_post')
  body(s*6,12,2,1,3,7,'enamel')
 }
 body(0,12,6.5,10,3,1,'enamel')
 body(0,24,0,13,1,13,'rock')
 // Roof with a short track for the carriage of the halo.
 body(0,25,0,16,2,16,'halo_beacon_cornice')
 body(0,27,0,12,2,12,'enamel')
 for(const s of sides){
  body(s*3,29,0,1,1,14,'pipe')
  body(0,29.5,s*7,8,1,1,'steel')
 }
 // The optic turns in the lamp room.
 const lens=child('lens','body',0,12,1.5)
 lens(0,12,1.5,6,1,6,'steel')
 // Each prism bar stands a quarter higher than the last, so their tops never share a plane.
 for(let i=0;i<4;i++)lens(turn(0,13+i/4,1.5,8,9,3,i%2?'halo_beacon_glass':'halo_beacon_lens',[0,45*i,0]))
 const carriage=child('carriage','body',0,30,0)
 carriage(0,30,0,8,2,5,'halo_beacon_fins')
 carriage(0,31,0,5,2,4,'halo_beacon_cast')
 const mast=child('mast','carriage',0,32,0)
 mast(0,24.25,0,3,8,3,'pipe')
 mast(0,30.5,0,2,3,2,'steel')
 mast(0,33.5,0,1,2,1,'steel')
 const tilt=child('halo_tilt','mast',0,34.5,0)
 const halo=child('halo','halo_tilt',0,34.5,0)
 const around=(i,r)=>[+(-r*sin(tau*i/16)).toFixed(3),+(-r*cos(tau*i/16)).toFixed(3)]
 halo(0,35,0,6,2,6,'steel')
 halo(turn(0,35.5,0,6,1,6,'steel',[0,45,0]))
 for(let i=0;i<16;i++){
  const [x,z]=around(i,15),yaw=[0,22.5*i,0]
  if(i%2)halo(turn(x,34.5,z,6,4,3,'halo_beacon_shell',yaw))
  else halo(turn(x,35.5,z,7,2,2,'halo_beacon_link',yaw))
  if(i%4===2)halo(turn(x,34.5,z,3,4,4,'crystal',yaw))
  if(i%4)continue
  // A spoke ends in a clamp around its link.
  const [u,w]=around(i,8.8)
  halo(turn(u,35.7,w,1,1,12,'steel',[-5,22.5*i,0]))
  halo(turn(x,35,z,3,3,4,'halo_beacon_cast',yaw))
 }
 const spire=child('spire','halo_tilt',0,36,0)
 spire(0,34.5,0,2,3,2,'pipe')
 spire(0,37,0,4,5,4,'crystal')
 spire(turn(0,39,0,3,4,3,'crystal',[0,45,0]))
 spire(0,42,0,2,2,2,'pink')
 const chain=child('chain','body',0,6,0)
 chain(0,4.5,0,2,2,1,'steel')
 const pendant=child('pendant','chain',0,5,0)
 pendant(0,3.5,0,1,2,2,'steel')
 pendant(0,1,0,3,3,3,'crystal')
 p.machine={
  spin:{
   halo:{axis:1,rates:{idle:120,fly:600,attack:720,ranged:240,summon:300,death:75}},
   lens:{axis:1,rates:{idle:-112.5,fly:-600,attack:-450,ranged:-225,summon:-150,death:-75}}
  },
  pose:(action,u)=>poses[action]?.(u*lengths[action]),
  loose:{
   halo_tilt:{arm:[0,8,0],stiff:2.4,damp:.3,limit:5},
   chain:{arm:[0,-4,0],stiff:1.6,damp:.2,limit:15},
   pendant:{arm:[0,-2.5,0],stiff:2.7,damp:.16,limit:16}
  }
 }
}
