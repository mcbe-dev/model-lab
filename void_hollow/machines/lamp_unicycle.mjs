import {sides,sin,cos,abs,min,max,PI,key,smooth,fade,wave,roll,turn,window,finish} from './kit.mjs'
import {stone,light,coat,steel} from '../finish.mjs'

// R is the radius of the wheel, Y the floor of the lantern box and L the distance from the axle to its middle.
const {asin}=Math,R=9,Y=26.5,L=24.5
// Knobbed rubber: lit edges on the road side and a pale line around the sidewall.
finish('lamp_unicycle_tread',(side,x,y,w,h)=>{
 if(side===4)return stone[y===0?6:x===0||x===w-1?5:y===h-1?1:3]
 if(side===0||side===2)return stone[y===0?(x===0?6:5):x===0?3:2]
 return stone[y===0?4:1]
})
// Enamel rim segments with one steel nipple where the spoke ends.
finish('lamp_unicycle_rim',(side,x,y,w,h)=>{
 if(side===0||side===2){
  if(y===0)return coat[x===w-1?2:3]
  return x===w>>1?steel[4]:coat[x===0||x===w-1?0:1]
 }
 return coat[side===5?(x===0?3:2):0]
})
// A block pedal: a steel frame around slotted rubber.
finish('lamp_unicycle_pedal',(side,x,y,w,h)=>{
 if(side<4)return steel[x===0?5:x===w-1?3:4]
 if(x===0||x===w-1||y===0||y===h-1)return steel[x+y<(w+h)/2?5:3]
 return stone[y%2?1:4]
})
// The bearing at the foot of the fork: basalt in a steel clamp with a lit collar around the axle.
finish('lamp_unicycle_bearing',(side,x,y,w,h)=>{
 if(y===0)return steel[x===w-1?3:5]
 if(side===4||y===h-1)return steel[x===w-1?1:2]
 if(side===1||side===3)return stone[x?2:4]
 return x===0||x===w-1?stone[y===1?5:3]:y===2?steel[3]:stone[1]
})
// The fire door: an enamel frame with two steel hinges around a barred grate.
finish('lamp_unicycle_door',(side,x,y,w,h)=>{
 if(side!==3)return coat[side===4?3:1]
 if(y>2&&y<7&&x>0&&x<w-1){
  if(x%3===0)return steel[y===3?2:y===4?4:3]
  return y===3?stone[0]:light[y-(x>5?3:2)+(y>4?1:0)]
 }
 if((x===0||x===1)&&(y===2||y===7))return steel[4]
 return coat[y===0?3:x===0||y===h-1?1:2]
})

// How the machine rides. `z` is where the wheel stands and `head` where the box is. The fork leans to join
// them, so the wheel can roll under a head that stays in place. Times are in seconds.
const ride={
 // The head tips, the wheel rolls under it, twice. Then the stove lets off some steam and rests.
 idle:t=>({
  z:key(t,[[.25,0],[.85,-4],[1.1,-4],[1.75,3],[1.95,3],[2.45,0]]),
  head:key(t,[[.05,0],[.5,-1.6],[1,-1.2],[1.45,1.1],[1.85,.9],[2.35,0]]),
  yaw:key(t,[[.9,0],[1.3,5],[1.8,-3],[2.3,0]]),
  tilt:key(t,[[.2,0],[.7,1.5],[1.4,-2],[2.1,.8],[2.5,0]]),
  squat:key(t,[[.6,0],[.95,-.7],[1.3,.2],[1.85,-.6],[2.3,0],[2.55,-.5],[2.65,.3,'out'],[2.9,0]]),
  puff:key(t,[[2.55,0],[2.65,36,'out'],[2.8,5,'in'],[2.88,13,'out'],[3,0,'in']])
 }),
 walk:t=>({head:-3.4,tilt:3*wave(t/.8),yaw:-3*wave(t/.8,.2),squat:.35*wave(t/.8,.1,2),level:.6}),
 run:t=>({head:-7,tilt:2*wave(t/.5),yaw:-2*wave(t/.5,.2),squat:-.4+.3*wave(t/.5,.1,2),level:.5,sweep:16,trail:14}),
 jump:t=>({
  head:key(t,[[0,0],[.1,1],[.3,-.5],[.5,-2.6]]),
  lift:key(t,[[.08,0],[.22,2.4,'out'],[.5,.8]]),
  squat:key(t,[[0,0],[.08,-1.5,'out'],[.2,1.3],[.5,.5]]),
  arms:key(t,[[0,0],[.08,-8],[.26,20],[.5,12]])
 }),
 // A headbutt over the wheel. It bounces off the target, then the wheel runs after the head to catch it.
 attack:t=>({
  z:key(t,[[0,0],[.25,-2.5],[.65,5],[.9,5.5],[1.1,-4,'in'],[1.16,-4],[1.3,-2,'out'],[1.46,-3.5],[1.8,-13],[1.92,-13],[2.38,0]]),
  head:key(t,[[0,0],[.25,-1],[.65,11],[.9,12.5],[1.1,-20,'in'],[1.16,-19.6],[1.3,-13,'out'],[1.47,-17],[1.77,-14],[2,-9],[2.38,0]]),
  nod:key(t,[[0,0],[.65,-9],[.9,-11],[1.1,10,'in'],[1.16,10],[1.29,-4,'out'],[1.46,6],[1.77,-6],[2.2,0]]),
  level:0,
  squat:key(t,[[.2,0],[.7,-1.3],[.9,-1.5],[1.02,1.3,'out'],[1.12,-1.6,'in'],[1.28,1,'out'],[1.46,-1],[1.63,.3],[1.85,-1],[2.2,0]]),
  arms:key(t,[[.1,0],[.65,18],[.9,20],[1.1,-6],[1.25,16],[1.45,4],[1.75,14],[2.2,0]]),
  sweep:key(t,[[.6,0],[.95,20],[1.1,24],[1.25,-8],[1.6,0]]),
  puff:key(t,[[1.1,0],[1.2,42,'out'],[1.4,6,'in'],[1.48,16,'out'],[1.6,0,'in']])
 }),
 // A track stand: the wheel turns across and ticks back and forth, the lid rattles and the lanterns lean
 // towards the charge. The shot throws the head back and the wheel has to run after it.
 ranged:t=>({
  z:key(t,[[.5,0],[.62,1.2],[.8,1.2],[.92,-1],[1.1,-1],[1.22,.6],[1.4,.6],[1.5,3],[1.78,14],[1.98,13.5],[2.55,0]]),
  head:key(t,[[.05,0],[.3,-1],[.5,0],[1.4,0],[1.52,10,'out'],[1.66,13],[1.85,11.5],[2.1,7],[2.6,0]]),
  nod:key(t,[[1.4,0],[1.5,-9,'out'],[1.8,4],[2.1,-2],[2.4,0]]),
  yaw:key(t,[[.05,0],[.4,34],[1.38,34],[1.5,0,'out']]),
  squat:key(t,[[.1,0],[.45,-1.2],[1.38,-1.6],[1.48,1,'out'],[1.7,-1.4],[1.95,.4],[2.2,0]]),
  arms:key(t,[[.1,0],[.5,22,'over'],[1.38,22],[1.55,-6],[1.85,12],[2.4,0]]),
  trail:key(t,[[.5,0],[1.36,-20],[1.5,14,'out'],[1.75,-6],[2,0]]),
  aim:true,
  puff:t<1.4?6*smooth((t-.7)/.6)*max(0,wave(t*5)):key(t,[[1.4,0],[1.5,44,'out'],[1.8,5,'in'],[1.9,14,'out'],[2.02,0,'in']])
 }),
 hit:t=>({
  head:key(t,[[0,0],[.06,2.6,'out'],[.2,-.8],[.38,0]]),
  tilt:key(t,[[0,0],[.06,-9.5,'out'],[.2,5],[.31,-1.6],[.4,0]]),
  arms:key(t,[[0,0],[.08,-12,'out'],[.2,8],[.38,0]]),
  squat:key(t,[[0,0],[.06,-.5,'out'],[.18,.4],[.36,0]]),
  puff:key(t,[[0,0],[.08,26,'out'],[.22,3,'in'],[.28,9,'out'],[.36,0,'in']])
 }),
 // It spins up out of the portal with folded arms, throws them open, lands and finds its balance.
 summon:t=>({
  yaw:key(t,[[.2,-230],[.9,12,'out'],[1.08,0]]),
  squat:key(t,[[.1,0],[.4,-1.6],[.68,-1.6],[.82,1.3,'out'],[.92,1],[1.04,-1.4,'in'],[1.13,.4],[1.2,0]]),
  arms:key(t,[[.6,-38],[.82,24],[1.02,-8],[1.12,4],[1.2,0]]),
  tilt:key(t,[[.75,0],[.88,-6],[1.02,4],[1.12,-1.5],[1.2,0]]),
  puff:key(t,[[.9,0],[1.06,0],[1.1,24,'out'],[1.2,0,'in']])
 }),
 // One wobble too many. It keels over, the tire skids out from under it and coasts while the portal takes it.
 death:t=>({
  tilt:key(t,[[0,0],[.22,-7],[.5,8],[.72,5],[1.18,64,'in'],[1.28,58,'out'],[1.4,68,'in'],[2,92]]),
  x:key(t,[[.88,0],[1.18,-18,'in'],[1.36,-22,'out'],[2,-22],[2.4,0]]),
  z:key(t,[[0,0],[.25,-3],[.55,2],[.8,0]]),
  coast:key(t,[[.9,0],[1.18,40,'in'],[2.4,300,'out']]),
  head:key(t,[[0,0],[.3,-.5],[.8,0],[1.3,-3]]),
  squat:key(t,[[.3,0],[.8,-1.5],[1.1,.6],[1.2,-1.5,'in'],[1.35,0]]),
  arms:key(t,[[0,0],[.3,10],[.5,-6],[.75,14],[1.15,8],[1.3,-14]]),
  puff:key(t,[[.6,0],[.75,40,'out'],[1,12],[1.3,70]])
 })
}
const loops=['idle','walk','run'],lengths={idle:3.2,walk:.8,run:.5,jump:.5,attack:2.5,ranged:2.8,hit:.5,summon:1.2,death:2.4}
const lean=({z=0,head=0,nod=0,level=.45})=>{
 const fork=asin((z-head)/L)*180/PI
 return {fork,cab:nod-level*fork}
}

export default function(create){
 const {bone,child,p}=create('lamp_unicycle','A basalt stove box balanced on one big enamel wheel. Two caged lanterns swing from its side arms and help it stay upright.',23,52,
  'The unicycle rocks back on its wheel and headbutts the target with its bezel. Then the wheel runs after the head to catch it.',
  'It pedals forward on the single wheel and leans into the ride while the lanterns trail behind.',.8,2.3)
 // The body stands on the contact point of the wheel, so it tilts without sliding.
 bone('body',0,0,0)
 child('axle','body',0,R,0)
 const wheel=child('wheel','axle',0,R,0)
 // A box laid around the wheel at an angle from the top. r is its outer face and up slides it along.
 const around=(add,a,r,w,h,d,paint,up=0)=>{
  const m=r-h/2,t=a*PI/180
  add(turn(0,+(R+m*cos(t)+up*abs(sin(t))-h/2).toFixed(2),+(up*cos(t)*Math.sign(a)-m*sin(t)).toFixed(2),w,h,d,paint,[a,0,0]))
 }
 for(let a=-180;a<180;a+=45){
  around(wheel,a,R,4,2,3,'lamp_unicycle_tread')
  around(wheel,a+22.5,R-.25,3,2,4,'lamp_unicycle_tread')
  around(wheel,a,R-2,a%90?4:5,2,6,'lamp_unicycle_rim')
 }
 for(const a of [0,45,90,135])wheel(turn(0,R-5.5,0,1,11,1,'steel',[a,0,0]))
 wheel(0,R-1.5,0,4,3,3,'steel')
 wheel(turn(0,R-1.5,0,3,3,3,'steel',[45,0,0]))
 wheel(0,R-1,0,13,2,2,'pipe')
 for(const s of sides){
  const n=s<0?'r':'l'
  wheel(s*6.5,s>0?R-1:R-5,0,1,6,2,'steel')
  child('pedal_mount_'+n,'wheel',s*8,R+4*s,0)
  child('pedal_'+n,'pedal_mount_'+n,s*8,R+4*s,0)(s*8.5,R+4*s-.5,0,3,1,4,'lamp_unicycle_pedal')
 }
 const fork=child('fork','body',0,R,0)
 for(const s of sides){
  fork(s*4,R,0,2,10,3,'steel')
  fork(s*4.25,R-2.5,0,2,5,5,'lamp_unicycle_bearing')
  // A short lip in front keeps the tire in view, the long one behind catches the mud.
  around(fork,s*45,R+1.5,6,1,s<0?8:4,'enamel',s<0?0:2)
 }
 fork(0,2*R+.5,0,11,2,8,'enamel')
 // The telescopic post slides between the crown and the box.
 child('post','fork',0,2*R+1.5,0)(0,2*R+1.5,0,3,7,3,'rock')
 for(const i of [0,1,2])child('coil_'+i,'fork',0,21.25+1.5*i,0)(turn(0,21.25+1.5*i,0,6,1,6,'steel',[3,0,4]))
 const cab=child('cab','fork',0,Y,0)
 cab(0,Y+1.5,0,12,13,10,'plate')
 cab(0,Y-.5,0,8,3,8,'rock')
 window(cab,Y+2,-5)
 for(const s of sides){
  cab(s*7,Y+9,.5,2,4,9,'enamel')
  cab(s*7,Y+1,.5,2,4,9,'enamel')
  cab(s*6.5,Y+5,.5,1,4,8,'vent')
  cab(s*8,Y+5.5,1,2,3,3,'steel')
 }
 // The fire door. Its grate sits back between two ribs, with the latch beside it.
 cab(0,Y+2,5.5,10,10,1,'lamp_unicycle_door')
 cab(0,Y+9,6,8,2,2,'enamel')
 cab(0,Y+3,6,8,2,2,'enamel')
 cab(4.5,Y+6,6.5,1,3,2,'steel')
 cab(0,Y+14,-1,16,2,14,'enamel')
 cab(0,Y+16,-.5,12,1,10,'enamel')
 // The flue. Its lid hides an ember.
 cab(3,Y+15.5,2,3,4,3,'pipe')
 cab(3,Y+19,2,1,1,1,'pink')
 child('flap','cab',3,Y+19.5,4)(3,Y+19.5,2,5,1,5,'enamel')
 for(const s of sides){
  const n=s<0?'r':'l',x=s*16.5
  const arm=child('arm_'+n,'cab',s*8.5,Y+7,1)
  arm(turn(s*10.75,Y+8.25,1,7,2,2,'pipe',[0,0,-45*s]))
  arm(s*14.75,Y+10.5,1,5,2,2,'pipe')
  const lamp=child('lamp_'+n,'arm_'+n,x,Y+11,1)
  lamp(x,Y+8.5,1,1,3,1,'steel')
  lamp(x,Y+8,1,3,1,3,'enamel')
  lamp(x,Y+7,1,5,1,5,'enamel')
  lamp(turn(x,Y+2,1,2,5,2,'crystal',[0,45,0]))
  for(const a of sides)for(const b of sides)lamp(x+a*2,Y+2,1+b*2,1,5,1,'steel')
  lamp(x,Y+1,1,5,1,5,'rock')
 }

 const rates={idle:0,walk:450,run:720,jump:360,attack:0,ranged:0,summon:0,death:0}
 const back=Object.fromEntries(Object.entries(rates).map(([k,v])=>[k,-v||0]))
 p.machine={
  spin:{wheel:{axis:0,rates},pedal_r:{axis:0,rates:back},pedal_l:{axis:0,rates:back}},
  loose:{
   lamp_r:{arm:[0,-7,0],stiff:1.7,damp:.16,limit:16},
   lamp_l:{arm:[0,-7,0],stiff:1.8,damp:.16,limit:16}
  },
  pose(action,u){
   if(!ride[action])return {}
   const length=lengths[action],t=u*length
   const loop=loops.includes(action),before=lag=>ride[action](loop?(t-lag+length)%length:max(0,t-lag))
   const now=ride[action](t)
   const {x=0,z=0,yaw=0,tilt=0,squat=0,lift=0,arms=0,sweep=0,puff=0,coast=0,aim}=now,{fork,cab}=lean(now),turned=roll(z,R)+coast,heading=yaw*PI/180,falls=action==='death'
   const out={
    // It rolls where the wheel points, and the edge of the tire stays on the floor in a tilt.
    body:{position:[x+z*sin(heading),lift+(falls?0:2*abs(sin(tilt*PI/180))),z*cos(heading)],rotation:[0,yaw,tilt]},
    axle:{rotation:[turned,0,0]},
    fork:{rotation:[fork,0,0]},
    cab:{position:[0,squat,0],rotation:[cab,aim?-yaw:0,falls?0:-.4*tilt]},
    flap:{rotation:[-puff,0,0]}
   }
   // The spring shares the travel and the bend of the box.
   out.post={position:[0,squat/2,0]}
   for(const i of [0,1,2])out['coil_'+i]={position:[0,squat*(i+1)/4,0],rotation:out.cab.rotation.map(v=>v*(i+1)/4)}
   // Lanterns try to hang plumb, but they need a moment to get there.
   const past=[.05,.14,.23,.32].map(before),mean=pick=>past.reduce((n,v)=>n+pick(v)/4,0)
   const rest=loop||falls||action==='jump'?1:fade(t,.2,length)
   const swing=mean(v=>(v.trail??0)-.85*(lean(v).fork+lean(v).cab)),side=mean(v=>(falls?1:.6)*(v.tilt??0)),raised=mean(v=>v.arms??0)
   for(const s of sides){
    const n=s<0?'r':'l'
    out['pedal_mount_'+n]={rotation:[-turned,0,0]}
    out['arm_'+n]={rotation:[0,-s*sweep,-s*arms]}
    // They stop at the box and are free to fly outwards.
    out['lamp_'+n]={rotation:[swing*rest,0,-s*rest*min(75,max(-18,s*side-raised))]}
   }
   return out
  }
 }
}
