import {side,sides,sin,cos,PI,abs,window,turn,finish,key,hold,wave,roll} from './kit.mjs'
import {steel,coat,stone,light} from '../finish.mjs'

const rad=PI/180
const edge=(x,y,w,h)=>Math.min(x,y,w-1-x,h-1-y)
// Drill body: dark steel steps with one worn edge, so the bright cutter stands out.
finish('geode_auger_core',(side,x,y,w,h)=>{
 const lit=x+y<(w+h)/2
 if(side===1||side===3)return edge(x,y,w,h)===0?steel[lit?2:1]:steel[0]
 const q=side===4?h-1-y:side===5?y:side===0?w-1-x:x
 return q===0?steel[2]:steel[(x+y)%4===0?0:1]
})
// Spiral cutter: polished on the outside, shaded in the groove.
finish('geode_auger_cutter',(side,x,y,w,h)=>{
 if(side===4)return steel[x===0?5:x===w-1?3:4]
 return steel[side===1||side===3?(y===0?5:3):y===0?4:1]
})
// A split geode: a basalt crust around a glowing hollow.
finish('geode_auger_geode',(side,x,y,w,h)=>{
 const e=edge(x,y,w,h)
 if(side===4)return e===0?stone[x+y<(w+h)/2?6:3]:light[e===1?(x+y)%3?2:4:6]
 return stone[y===0?6:y===h-1?1:(x*2+y+side)%5<2?2:4]
})
// Side door: an enamel leaf with four louvers over a latch and two hinge bolts.
finish('geode_auger_door',(side,x,y,w,h)=>{
 if(side!==0&&side!==2)return coat[side===4?3:1]
 const q=side===0?w-1-x:x
 if(edge(x,y,w,h)===0)return coat[y===0?3:y===h-1?0:q===0?3:1]
 if(y<h-4)return y%2?stone[0]:coat[y<4?3:2]
 if(y===h-3&&q>w-4)return steel[q===w-2?3:5]
 return y===h-2&&q===1?steel[4]:coat[y===h-4?1:2]
})
// Air tank: a lit steel drum with two violet straps and a seam along the back.
finish('geode_auger_tank',(side,x,y,w,h)=>{
 if(side===0||side===2)return steel[x===1&&y===1?1:x+y<(w+h)/2?3:2]
 const q=Math.min(x,w-1-x),low=side===5||side!==4&&y>=h/2
 if(q===2)return coat[low?1:3]
 return steel[(q===0?1:side===4?4:low?2:3)+(side===4&&y===(h>>1)&&q>2?1:0)]
})
// Wheel disc: the corners take the color of the tire, so the square reads as round. An enamel
// ring lies around a dark dish and a steel boss. One pale valve shows the spin.
finish('geode_auger_disc',(side,x,y,w,h)=>{
 if(side!==0&&side!==2)return h===2?steel[2]:coat[0]
 if(w===2)return steel[x+y?3:4]
 const e=edge(x,y,w,h),X=abs(x+.5-w/2),Y=abs(y+.5-h/2)
 if(X+Y===w-1)return stone[2]
 if(e===0)return coat[Math.min(X,Y)<1?3:1]
 if(X===Y&&x<w/2&&y<h/2)return steel[5]
 return X===Y?steel[2]:steel[1]
})

export default function(create){
 const {bone,child,p}=create('geode_auger','A basalt drilling rig on four rolling wheels. Raw geode crystals ride on the front deck above a stepped auger that slides out on a carriage.',17,48,
  'The rig backs up, spins the auger to a howl and drives it forward and down. Contact throws the carriage back once before the auger bores in again.',
  'The rig tracks level on its wheels while the auger turns. The cab compresses only when the drill bites.',1.1,1.3)
 const body=bone('body',0,8,0)
 body(0,8,8,12,4,14,'plate')
 for(const s of sides)body(s*6,6.5,-3,2,2,10,'rock')
 // Deck with a rim, loaded with split geodes. They stay low to keep the eye clear.
 body(0,12.5,-3.5,10,1,8,'rock')
 body(0,12,-8,10,2,1,'trim')
 for(const s of sides)body(s*5,13,-5,1,1,6,'trim')
 body(turn(-3,13,-5,4,2,4,'geode_auger_geode',[0,22.5,0]))
 body(turn(3,12.5,-4,4,2,4,'geode_auger_geode',[0,-22.5,0]))
 body(turn(-3,13.5,-5,2,3,2,'crystal',[0,22.5,10]))
 body(turn(3,14,-4,2,2,2,'pink',[0,-22.5,-10]))
 // Engine, air tank and exhaust behind the cab.
 body(0,12,13,10,8,4,'enamel')
 body(0,13,15,8,6,1,'vent')
 body(0,21,14,12,3,5,'geode_auger_tank')
 body(0,20,14,11,5,3,'geode_auger_tank')
 body(0,7,15.5,14,3,2,'stripe')
 body(4,24,14,3,8,3,'pipe')
 body(4,31,14,4,1,4,'steel')
 const flap=child('flap','body',4,32.5,16)
 flap(4,32,14,4,1,4,'enamel')
 // The cab stands on the bed and rocks after the chassis.
 const cab=child('cab','body',0,12,6)
 window(cab,14,1)
 cab(0,11,5,12,15,8,'plate')
 for(const s of sides){
  cab(s*5.5,11,9,2,15,2,'rock')
  cab(s*6,14,4.5,1,10,6,'geode_auger_door')
 }
 cab(0,26,5,14,1,11,'rock')
 cab(0,27,5.5,12,2,8,'auger_cowl')
 cab(turn(0,26.5,-1,12,1,4,'enamel',[14,0,0]))
 cab(0,29,5.5,4,1,4,'steel')
 cab(0,30,5.5,2,2,2,'crystal')
 // The mast tilts on a cross pin behind the front axle. Its two rams push the carriage out.
 const mast=child('mast','body',0,9,-3)
 for(const s of sides)mast(s*5.5,9.5,-4.5,2,2,6,'pipe')
 const carriage=child('carriage','mast',0,9,-10)
 carriage(0,7.5,-6,3,3,8,'pipe')
 carriage(0,4.5,-11,9,7,3,'enamel')
 carriage(0,9.5,-11,13,2,2,'steel')
 for(const s of sides)carriage(s*5.5,10,-6,1,1,8,'steel')
 const drill=child('drill','carriage',0,9,-13)
 for(const t of [0,45])drill(turn(0,5,-13.5,8,8,2,'steel',[0,0,t]))
 // Five round stages, each a square crossed with a turned one.
 for(const [i,s] of [6,5,4,3,2].entries())for(const t of i<4?[0,45]:[0])drill(turn(0,9-s/2,-15.5-i*2.5,s,s,3,'geode_auger_core',[0,0,t]))
 drill(turn(0,8,-27.5,2,2,3,'crystal',[0,0,45]))
 drill(0,8.5,-29.5,1,1,2,'pink')
 // The cutter is one spiral of bars that narrows with the stages.
 const step=51.4,rise=1.05
 for(let i=0;i<12;i++){
  const r=5-i*.36,chord=2*r*sin(step*rad/2),reach=r*cos(step*rad/2),length=Math.hypot(chord,rise,.36),f=i*step
  drill(turn(+(reach*sin(f*rad)).toFixed(3),+(8+reach*cos(f*rad)).toFixed(3),+(-14.8-i*rise).toFixed(3),2,2,Math.round(length+.9),'geode_auger_cutter',
   [+(Math.asin(.36/length)/rad).toFixed(1),+(-Math.atan2(chord,rise)/rad).toFixed(1),f]))
 }
 // Axles stay on the ground. They carry the fenders, so the chassis can sink between the wheels.
 const wheels=[]
 for(const [end,z] of [['front',-6],['rear',9]]){
  const axle=bone('axle_'+end,0,5,z)
  child('hub_'+end,'axle_'+end,0,5,z)
  axle(0,2.5,z,15,2,2,'rock')
  for(const s of sides){
   // Springs seat in a pocket of the frame, so they stay hidden when the chassis presses down.
   axle(s*(z<0?6:4.5),z<0?4.5:4,z,2,z<0?3:5,2,'spring')
   axle(s*7.5,3.5,z,1,8,2,'rock')
   axle(s*10,11,z,5,1,6,'enamel')
   for(const t of sides)axle(turn(s*10,9,z+t*4.5,5,1,4,'enamel',[-t*42,0,0]))
   const name='wheel_'+side(s)+'_'+end
   wheel(child(name,'hub_'+end,s*10,5,z),s*10,5,z)
   wheels.push(name)
  }
 }
 const rolling={idle:0,walk:450,run:720,jump:360,attack:0,ranged:0,summon:0,death:0}
 p.machine={
  spin:{drill:{axis:2,rates:{idle:112.5,walk:225,run:720,jump:450,attack:1260,ranged:0,summon:720,death:0}},
   ...Object.fromEntries(wheels.map(w=>[w,{axis:0,rates:rolling}]))},
  pose
 }
}
// A chunky octagon tire with an enamel disc and a steel boss.
function wheel(add,x,y,z){
 add(x,y-5,z,3,10,4,'tire')
 add(x,y-2,z,3,4,10,'tire')
 add(turn(x,y-5,z,2,10,4,'tire',[45,0,0]))
 add(turn(x,y-2,z,2,4,10,'tire',[45,0,0]))
 add(x,y-3,z,4,6,6,'geode_auger_disc')
 add(x,y-1,z,5,2,2,'geode_auger_disc')
}
const lengths={idle:3.2,walk:.8,run:.5,jump:.5,attack:2.5,ranged:2.8,hit:.5,summon:1.2,death:2.4}
// One rig pose from a few levers: shove rolls the machine along the floor, sink presses it onto
// its springs, pitch and lean tilt the chassis, nod rocks the cab, tilt lowers the mast,
// reach slides the carriage out and vent opens the exhaust flap.
function rig({shove=0,sink=0,pitch=0,lean=0,nod=0,tilt=0,reach=0,vent=0,front=0,rear=0,lift=0}){
 const out={
  body:{position:[0,-sink,shove],rotation:[pitch,0,lean]},
  cab:{rotation:[nod,0,-lean*.4]},
  mast:{rotation:[tilt,0,0]},
  carriage:{position:[0,0,-reach]},
  flap:{rotation:[-vent,0,0]}
 }
 // A wheel that climbs a stone tips its axle around the other wheel.
 for(const [end,a] of [['front',front],['rear',rear]]){
  out['axle_'+end]={position:[0,lift+10*sin(abs(a)*rad),shove],rotation:[0,0,a]}
  out['hub_'+end]={rotation:[roll(shove,5),0,0]}
 }
 return out
}
function pose(action,u){
 const t=u*lengths[action]
 if(action==='idle')return rig({
  // A slow test stroke of the carriage, then the exhaust clears its throat.
  reach:key(t,[[.3,0],[.8,2.5],[1.2,2.5],[1.45,-.4],[1.65,0]]),
  vent:key(t,[[1.9,0],[1.97,38,'out'],[2.12,4,'in'],[2.18,22,'out'],[2.32,0,'in']])
 })
 if(action==='walk')return rig({front:1.6*wave(u),rear:1.6*wave(u,-.3),vent:9+7*wave(u,.1,2)})
 if(action==='run')return rig({front:2.2*wave(u),rear:2.2*wave(u,-.35),vent:36+12*wave(u,0,2),tilt:3,reach:3})
 if(action==='jump')return rig({
  sink:key(t,[[0,0],[.1,1.1,'out'],[.22,-2.2,'snap'],[.36,-1.9],[.5,-1]]),
  lift:key(t,[[.18,0],[.33,1.5,'out'],[.5,1]]),
  pitch:key(t,[[0,0],[.1,1],[.24,-4,'out'],[.5,4]]),
  tilt:key(t,[[.1,0],[.25,-4,'out'],[.5,6]]),
  nod:key(t,[[.12,0],[.28,-2],[.5,2]]),
  vent:key(t,[[.1,0],[.2,45],[.42,0]])
 })
 if(action==='attack'){
  const bite=hold(t,1.1,1.2,1.6,1.75),grind=bite*sin(2*PI*5*t)
  return rig({
   shove:key(t,[[.05,0],[.55,4.2],[.78,4.5],[1.06,-5.5,'in'],[1.7,-6.2],[2.2,.5],[2.4,0]]),
   pitch:key(t,[[.05,0],[.6,-3],[.82,-3.5],[1.06,3,'in'],[1.13,3.8,'out'],[1.75,3.2],[2.1,-1],[2.35,0]]),
   sink:key(t,[[1.03,0],[1.12,1.1,'out'],[1.32,.1],[1.7,.4],[2,0]]),
   nod:key(t,[[.1,0],[.6,-1.5],[.85,-2],[1.15,4.5,'out'],[1.35,1],[1.8,1],[2.1,-1],[2.35,0]])+.4*grind,
   lean:.7*bite*sin(2*PI*5*t+1.3),
   tilt:key(t,[[.05,0],[.55,-5],[.85,-6],[1.08,2,'in'],[1.4,5.6],[1.75,5.6],[2.15,0]]),
   // The wall throws the carriage back once, then the rams push it in again in two bites.
   reach:key(t,[[.05,0],[.55,-1.8],[.88,-2],[1.08,4.5,'in'],[1.17,2.4,'out'],[1.33,4.6,'in'],[1.43,3.8,'out'],[1.6,5.6,'in'],[1.72,5.6],[1.92,-1],[2.15,0]])+.2*grind,
   vent:key(t,[[.15,0],[.5,30],[.9,38],[1.06,6,'in'],[1.2,45],[1.7,40],[1.95,0,'in']])
  })
 }
 if(action==='ranged'){
  const load=hold(t,.5,1.3,1.36,1.42)
  return rig({
   tilt:key(t,[[.05,0],[.4,12],[1.38,12],[1.5,7,'out'],[1.75,12],[2.1,12],[2.6,0]]),
   reach:key(t,[[.05,0],[.35,-1.5],[2.1,-1.5],[2.5,0]]),
   sink:key(t,[[.1,0],[.45,.8],[1.38,.8],[1.48,-.4,'out'],[1.7,.3],[2,0]]),
   shove:key(t,[[1.38,0],[1.7,4.5,'out'],[1.85,4.5],[2.5,0]]),
   pitch:key(t,[[1.38,0],[1.48,-6,'out'],[1.75,1.5],[2,0]]),
   nod:key(t,[[1.4,0],[1.53,-4,'out'],[1.8,2],[2.05,0]]),
   vent:7*load*(1+sin(2*PI*5*t))+key(t,[[1.38,0],[1.5,55],[1.7,48],[1.95,0,'in']])
  })
 }
 if(action==='hit'){
  const jolt=key(t,[[0,0],[.05,1,'out'],[.1,.85],[.24,-.35],[.37,.12],[.5,0]])
  return rig({pitch:-5*jolt,lean:3*jolt,nod:-2.5*key(t,[[.03,0],[.1,1,'out'],[.25,-.4],[.42,0]]),tilt:3*jolt,sink:.2*jolt,vent:30*key(t,[[0,0],[.1,1],[.28,0,'in']])})
 }
 if(action==='summon'){
  // The portal tosses the rig up until .9 s. It drops for good at 1 s and lands on its springs.
  const drop=key(t,[[.9,0],[1,.87,'in'],[1.05,.3,'linear'],[1.2,0,'linear']])
  return rig({
   lift:-drop,
   sink:drop+key(t,[[.6,0],[.88,-1.3],[1,-.5,'in'],[1.05,1.1,'out'],[1.13,-.3],[1.2,0]]),
   pitch:key(t,[[0,-4],[.6,-4],[.9,-1.5],[1.05,2.6,'in'],[1.13,-.6],[1.2,0]]),
   nod:key(t,[[1,0],[1.08,3,'out'],[1.15,-.6],[1.2,0]]),
   tilt:key(t,[[0,12],[.62,12],[.92,-3.5],[1.06,2.5,'in'],[1.14,-.6],[1.2,0]]),
   reach:key(t,[[0,0],[.3,-1.8],[.98,-1.8],[1.09,1.6,'out'],[1.2,0]]),
   vent:key(t,[[1,0],[1.1,42,'out'],[1.19,0,'in']])
  })
 }
 // Pressure goes: the exhaust gasps, the mast drops in two steps and the springs give way.
 return rig({
  tilt:key(t,[[.25,0],[.45,6,'in'],[.6,4.8],[.75,5],[.95,10,'in'],[1.05,9],[1.15,10]]),
  reach:key(t,[[.2,0],[.45,2.5,'in'],[.8,3],[1,4.5,'in'],[1.6,4.5],[2.3,0]]),
  sink:key(t,[[.4,0],[.6,.6,'in'],[.85,.6],[1.02,.9,'in'],[1.6,.9],[2.3,0]]),
  pitch:key(t,[[.4,0],[.62,1.5,'in'],[.85,1.5],[1.05,2.8,'in'],[1.15,2.5]]),
  lean:key(t,[[.8,0],[1.08,3.2,'in'],[1.18,2.5],[1.28,2.8]]),
  nod:key(t,[[.5,0],[.68,2.5,'in'],[.8,1.6],[.95,1.6],[1.12,6,'in'],[1.2,4.8],[1.3,5.3]]),
  vent:key(t,[[.02,0],[.14,55],[.3,10,'in'],[.38,30],[.52,0,'in'],[1,0],[1.08,20],[1.2,0,'in']])
 })
}
