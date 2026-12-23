import {sides,turn,finish,window,cos,sin,tau,max,key,hold,ring,fade} from './kit.mjs'
import {steel,coat,stone,horn,patch} from '../finish.mjs'
const {hypot}=Math

// The disc is made of long bars that cross in the middle, so each bar shows two ends on the
// edge and a stretch of deck behind each end. `kind` tells the lugs and the gaps apart.
const rim=kind=>(side,x,y,w,h)=>{
 if(side===1||side===3){
  if(kind==='gap')return y===0?stone[6]:y===h-1?stone[1]:y===1?coat[x===0?3:2]:x%2?stone[2]:stone[4]
  const tone=kind==='lug'?coat:steel.slice(2)
  if(x===w-1)return tone[0]
  return tone[y===0?3:y===h-1?0:x===0?2:1]
 }
 if(side<4)return stone[y===0?4:1]
 const q=Math.min(y,h-1-y)
 if(side===5)return stone[q<3?3:q%4===0?1:2]
 const front=y<h/2
 if(kind==='gap')return q===0?stone[6]:q<3?stone[(x+q)%3?3:4]:q===3?stone[0]:coat[patch(x,y,side)<.3?0:1]
 const metal=kind!=='lug'
 if(q===0)return metal?steel[5]:coat[3]
 if(q<3)return metal?steel[x===0?4:x===w-1?2:3]:coat[x===w-1?0:2]
 if(q===3)return stone[0]
 if(q===4)return coat[3]
 return coat[x===0?3:x===w-1?0:patch(x,y,front?1:2)<.2?1:2]
}
for(const kind of ['steel','lug','gap'])finish('gyre_top_'+kind,rim(kind))
// Cord wound on the drum: slanted turns, darker towards the lower row.
finish('gyre_top_cord',(side,x,y,w,h)=>{
 if(side>=4)return stone[Math.min(x,y,w-1-x,h-1-y)?2:4]
 return horn[(x+y)%4===0?1:y===0?3:2]
})

const rear=Math.SQRT1_2
// Where the top leans, as degrees to the front and to the right. A spinning top circles the
// way its disc turns: front, right, back, left. One turn is 1.
const circle=(size,turn)=>[size*cos(tau*turn),size*sin(tau*turn)]
const plus=(a,b)=>a.map((v,i)=>v+b[i])
// Every clip in seconds. `sway` is the lean about the tip, `level` how well the fork and the box
// even it out, `pull` how far the starter cord is out, `rise` lifts the fork on its ball joint,
// `nod` pitches the box and `move` slides the whole top.
const clips={
 // It sleeps bolt upright, as fast tops do, then wakes into one wide circle and settles again.
 idle:{length:3.2,loop:true,
  sway:t=>circle(8*hold(t,.45,1.3,1.6,3),.5+.6*(t-.45)),
  pull:t=>key(t,[[0,0],[.12,3.5,'out'],[.2,3.5],[.28,0,'in']]),
  nod:t=>-4*ring(t,.28,4,9)*fade(t,.4,1)},
 walk:{length:.8,loop:true,sway:t=>plus([11,0],circle(2.8,t/.8))},
 run:{length:.5,loop:true,sway:t=>plus([20,0],circle(2,t/.5)),pull:()=>1.5,trail:-14},
 jump:{length:.5,
  sway:t=>[key(t,[[0,0],[.12,-11,'out'],[.5,12]]),0],
  rise:t=>key(t,[[0,0],[.15,2.2,'out'],[.3,1.7],[.5,.6]]),
  move:t=>[0,key(t,[[0,0],[.12,0],[.28,1.6,'out'],[.5,.8]]),0]},
 // Lean back and draw the cord, let it snap, then whip around the left side into a low stroke.
 attack:{length:2.5,
  sway:t=>t<1.36?key(t,[[0,[0,0]],[.45,[-13,3]],[.7,[-16,-3]],[.82,[-9,-17],'in'],[.92,[10,-19],'linear'],[1.02,[29,-4],'linear'],[1.1,[22,-1],'out'],[1.2,[26,3]],[1.36,[15,9],'in']]):
   circle(17.5*max(0,1-(t-1.36)/.94)**1.4,.086+1.7*(t-1.36)),
  pull:t=>key(t,[[.1,0],[.46,8],[.66,8.5],[.74,0,'in']]),
  nod:t=>10*ring(t,1.02,3.2,5)*fade(t,.5,2.3),
  move:t=>key(t,[[0,[0,0,0]],[.45,[0,0,2.5]],[.7,[0,0,3]],[.84,[2,0,0],'in'],[1.02,[0,0,-12],'linear'],[1.1,[0,.5,-9.5],'out'],[1.2,[0,0,-10]],[1.5,[0,0,-6]],[2.05,[0,0,0]]])},
 // The disc turns so fast that it seems to stand and the top stops dead. The shot breaks the
 // balance and it reels in shrinking circles.
 ranged:{length:2.8,
  sway:t=>t<1.4?key(t,[[0,[0,0]],[.2,[-6,2]],[.36,[0,-3]],[.5,[0,0]]]):
   circle(key(t,[[1.4,0],[1.48,15,'out'],[1.75,14],[2.6,0]]),.5+1.7*(t-1.4)),
  rise:t=>key(t,[[.25,0],[.6,1.5,'over'],[1.4,1.5],[1.5,0,'in']]),
  nod:t=>-13*ring(t,1.4,2.2,4)*fade(t,.6,2.6),
  move:t=>[0,0,key(t,[[1.4,0],[1.5,4,'out'],[1.65,4],[2.3,0]])]},
 // A knock starts a wide wobble that spirals back to the middle.
 hit:{length:.5,
  sway:t=>circle(key(t,[[0,0],[.05,9,'out'],[.42,0]]),.5+3.2*t),
  nod:t=>-6*ring(t,0,4,6)*fade(t,.2,.5),
  move:t=>[0,0,key(t,[[0,0],[.05,2.5,'out'],[.35,0]])]},
 // It arrives lying on its rim, the cord snaps back and the spin lifts it upright.
 summon:{length:1.2,
  sway:t=>circle(key(t,[[0,32],[.5,32],[.92,7],[1.06,0]]),.35+1.5*max(0,t-.3)),
  level:t=>key(t,[[.4,-.2],[.95,1]]),
  pull:t=>key(t,[[0,0],[.12,7],[.35,7],[.45,0,'in']])},
 // The spin runs out: slower and wider circles, then it drops onto its rim and slumps.
 death:{length:2.4,
  sway:t=>circle(key(t,[[0,0],[.35,8],[.85,18],[1.1,34,'in'],[1.18,31,'out'],[1.26,34,'in']]),key(t,[[0,.3],[1.1,1.7,'out'],[1.6,1.8,'out']])),
  level:t=>key(t,[[.5,1],[1.1,0],[1.3,-.3,'out']]),
  pull:t=>key(t,[[1.1,0],[1.3,5,'out'],[1.7,5],[2.1,0]]),
  // Cancels the hop and the sag of the shared portal travel, so the tip stays on the floor.
  move:t=>[0,key(t,[[0,0],[.25,-1.4,'linear'],[.5,-.2,'linear'],[.75,.6,'linear'],[1,1,'linear'],[1.25,5,'linear'],[1.65,0]]),0]}
}

export default function(create){
 const {bone,child,p}=create('gyre_top','A spinning top with a basalt lamp box riding in a steel yoke. The studded disc underneath never stops, and the whole top circles slowly on its crystal tip.',21,52,
  'The top leans back, draws its starter cord and whips around low into the target.',
  'It glides on the crystal tip and leans into the direction of travel while the yoke keeps the eye level.',.9,1.6)
 // A true octagon from four crossed bars around the axis x or y. The turned pair is one unit
 // thinner, so its faces stay below those of the straight pair.
 const octagon=(add,axis,x,y,z,d,w,paint)=>{
  const c=Math.round(d*.414),up=axis==='y'
  for(const [a,b] of [[d,c],[c,d]]){
   if(up)add(x,y,z,a,w,b,paint)
   else add(x,y-a/2,z,w,a,b,paint)
   add(up?turn(x,y+.5,z,a,w-1,b,paint,[0,45,0]):turn(x,y-a/2,z,w-1,a,b,paint,[45,0,0]))
  }
 }
 const body=bone('body',0,0,0)
 body(0,13,0,3,6,3,'pipe')
 body(0,16,0,8,1,8,'rock')
 // Recoil starter behind the left shoulder: a bracket on the bearing ends in the eye that
 // guides the cord, and the grip rests against it.
 const aside=(add,y,r,w,h,d,paint)=>add(turn(+(r*rear).toFixed(3),y,+(r*rear).toFixed(3),w,h,d,paint,[0,45,0]))
 aside(body,16,7,4,1,4,'rock')
 aside(body,15,9,5,3,2,'steel')
 const grip=child('grip','body',6,16,6)
 aside(grip,16,6.5,1,1,9,'gyre_top_cord')
 aside(grip,15.5,11.5,7,2,2,'seat')
 for(const s of sides)grip(turn(+(11.5*rear+s*4*rear).toFixed(3),16,+(11.5*rear-s*4*rear).toFixed(3),1,1,1,'ivory',[0,45,0]))

 const disc=child('disc','body',0,0,0)
 disc(0,0,0,2,2,2,'crystal')
 octagon(disc,'y',0,2,0,5,2,'steel')
 octagon(disc,'y',0,4,0,10,3,'enamel')
 octagon(disc,'y',0,7,0,17,2,'rock')
 for(let i=0;i<4;i++){
  disc(turn(0,9,0,6,5,26,i%2?'gyre_top_lug':'gyre_top_steel',[0,45*i,0]))
  disc(turn(0,9.5,0,5,4,26,'gyre_top_gap',[0,45*i+22.5,0]))
  // One rod makes the two studs on opposite sides of the edge.
  disc(turn(0,10.5,0,2,2,28,'steel',[0,45*i,0]))
 }
 // A single glowing mark shows how fast the disc turns.
 disc(0,14,-10.5,2,1,2,'crystal')
 octagon(disc,'y',0,13.5,0,12,2,'gyre_top_cord')

 // The fork rocks on a ball joint above the bearing.
 const yoke=child('yoke','body',0,17,0)
 yoke(0,17.5,0,14,2,4,'steel')
 yoke(0,16.5,0,6,2,6,'rock')
 for(const s of sides){
  yoke(turn(s*8,18,0,5,2,4,'steel',[0,0,s*-45]))
  yoke(s*9.5,19.5,0,2,5,4,'steel')
  octagon(yoke,'x',s*9.5,26.5,0,7,2,'steel')
  yoke(s*11,24.5,0,1,4,4,'rock')
  yoke(s*11.5,25.5,0,2,2,2,'pipe')
 }

 const box=child('box','yoke',0,26.5,0)
 box(0,20.5,-.5,12,12,9,'plate')
 window(box,21.5,-5)
 for(const s of sides)octagon(box,'x',s*7,26.5,0,10,2,'enamel')
 box(0,22.5,5,8,8,2,'enamel')
 box(0,23.5,6,6,6,1,'vent')
 box(0,32.5,-1,12,2,9,'enamel')
 box(0,34.5,0,7,1,5,'rock')

 const antenna=child('antenna','box',3,34.5,2)
 antenna(3,34,2,2,2,2,'spring')
 antenna(3,36,2,1,4,1,'pipe')
 antenna(3,40,2,2,2,2,'crystal')

 p.machine={
  spin:{disc:{axis:1,rates:{idle:337.5,walk:450,run:720,jump:720,attack:1440,ranged:1800,summon:900,death:150}}},
  loose:{antenna:{arm:[0,6,0],stiff:3,damp:.2,limit:20,gain:.5}},
  pose(action,u){
   // The reviews also ask for clips that a ground machine does not have.
   if(!clips[action])return {}
   const {length,loop,sway,level=()=>1,pull=()=>0,rise=()=>0,nod=()=>0,move=()=>[0,0,0],trail=0}=clips[action]
   const free=action==='summon'||action==='death'?0:1,t=u*length,before=lag=>loop?(t-lag+length)%length:max(0,t-lag)
   const [front,right]=sway(t),[x,y,z]=move(t),[pitch,roll]=sway(before(.06)),even=level(t),out=pull(t)*rear
   return {
    // The tip has a flat end, so it rides up on its edge as the top leans.
    body:{position:[x,y+1.1*free*sin(hypot(front,right)*tau/360),z],rotation:[front,0,-right]},
    grip:{position:[out,0,out]},
    // The fork climbs a little on its ball as it tilts, so the crossbar clears the bearing.
    yoke:{position:[0,rise(t)+.02*free*hypot(pitch,roll),0],rotation:[-.4*even*pitch,0,.55*even*roll]},
    box:{rotation:[-.45*even*sway(before(.1))[0]+nod(t),0,0]},
    antenna:{rotation:[trail,0,0]}
   }
  }
 }
}
