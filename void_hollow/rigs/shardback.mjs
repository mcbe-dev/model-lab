// Shardback: a tortoise under an eight-sided dome of basalt scutes. A garden of amethyst breaks out of one shoulder.
import {side,sides,wave,hold,beat,step,gaits,smooth} from './kit.mjs'
import {rotation,linear} from './matrix.mjs'
import {rock,violet} from './paints.mjs'
const {min,sin,cos,sign,PI}=Math
// Distance to the rim of a plate with cut corners, so a box reads as a hexagon.
const rim=(f,cut)=>{
 const x=min(f.x,f.w-1-f.x),y=min(f.y,f.h-1-f.y)
 return min(x,y,x+y-cut)
}
// The bed of a scute: a dark plate with a lit upper bevel and a shaded foot.
const bed=(seed,base)=>f=>{
 const n=f.noise(seed)>.66?1:0
 if(f.face==='bottom')return rock[1+n]
 if(f.face==='front')return f.y===0?rock[base+2]:f.y===f.h-1?rock[base-1]:f.x===0||f.x===f.w-1?rock[base-1]:rock[base+n]
 return rock[f.face==='top'?base+1+n:f.y===0?base+1:base-1+n]
}
// The raised boss on it: a six-sided field with one growth ring around a worn middle.
const boss=(ramp,cut,seed,out='front')=>f=>{
 if(f.face!==out)return ramp[f.face==='top'?4:f.face==='bottom'||f.face==='back'?f.noise(seed)>.5?1:0:f.y===0?3:1]
 const d=rim(f,cut),up=f.y<f.h/2
 if(d<0)return ramp[0]
 if(d===0)return ramp[f.y===0?4:up?3:f.y===f.h-1?1:2]
 if(d===1&&min(f.w,f.h)>5)return ramp[up?1:2]
 return ramp[f.noise(seed)>.6?3:2]
}
const skin=(seed,low=1)=>f=>{
 const n=f.noise(seed)
 if(f.face==='bottom')return violet[n>.55?1:0]
 if(f.side<4&&f.y===0)return violet[3]
 if(f.side<4&&f.y===f.h-1)return violet[low]
 return violet[n>.74?3:n>.22?2:1]
}
const stone=(seed,base=3)=>f=>{
 const n=f.noise(seed)
 if(f.face==='bottom')return rock[n>.5?2:1]
 if(f.side<4)return rock[f.y===0?6:f.y===f.h-1?base-1:n>.62?base+1:base]
 return rock[f.face==='top'&&f.y===f.h-1?6:n>.6?6:5]
}
const paints={
 shard_bed:bed(1,2),
 shard_slope:bed(2,3),
 // The flanks are a tone deeper than the scutes around the crown.
 shard_boss:boss([violet[0],violet[1],violet[1],violet[2],violet[3]],1,1),
 shard_tile:boss([violet[0],violet[1],violet[2],violet[3],violet[4]],1,2),
 shard_crown:boss([rock[2],rock[4],rock[5],rock[5],rock[6]],2,3,'top'),
 shard_seal:boss([violet[0],violet[1],violet[2],violet[3],violet[4]],1,4,'top'),
 shard_core:f=>violet[f.face==='bottom'?f.noise(5)>.6?1:0:f.noise(5,2)>.6?3:2],
 // One broad band of horn, notched where two marginal scutes meet.
 shard_rim:f=>{
  const n=f.noise(8)
  if(f.face==='bottom')return rock[n>.5?2:1]
  if(f.face==='top')return rock[n>.6?6:5]
  if(f.face!=='front')return rock[f.y===0?5:n>.5?4:3]
  const c=(f.x+(f.w&1?2:3))%5
  return c===4?violet[f.y===0?3:f.y===f.h-1?1:2]:rock[f.y===0||c===0?6:f.y===f.h-1?3:n>.75?4:5]
 },
 shard_skin:skin(4),
 // Rings of loose skin run around the neck.
 shard_neck:f=>violet[f.side<4||f.face==='bottom'||f.face==='top'?(f.face==='bottom'?f.k%2:f.face==='front'||f.face==='back'?f.edge===0?1:f.noise(3)>.5?2:1:f.k%3===0?1:f.k%3===1?3:2):1],
 // Pillars in loose folds, with a shield of horny scales down the front.
 shard_leg:f=>{
  if(f.side>3)return violet[f.noise(3)>.5?2:1]
  if(f.face==='front'&&f.w>3&&(f.x+(f.y>>1))%2===0&&f.X<2)return rock[f.y%2===0?6:4]
  return violet[f.y%2===0?f.noise(5)>.7?3:2:1]
 },
 shard_foot:f=>f.face==='bottom'?rock[f.noise(3)>.5?2:1]:f.face==='top'?violet[f.noise(9)>.7?2:1]:f.y===0?violet[2]:violet[f.noise(9)>.5?1:0],
 shard_nail:f=>f.face==='bottom'?rock[2]:f.x%2===0?rock[6]:violet[0],
 shard_cheek:f=>{
  const n=f.noise(6)
  if(f.face==='bottom')return violet[n>.6?1:0]
  if(f.side<4&&f.y===f.h-1)return violet[1]
  if(f.side<4&&f.y===0)return violet[4]
  return violet[f.face==='front'?n>.66?3:2:n>.75?3:n>.2?2:1]
 },
 shard_jowl:f=>f.face==='bottom'?violet[f.noise(7)>.6?1:0]:f.side<4?violet[f.y===0?3:f.y===f.h-1?0:f.y%2===0?1:2]:violet[f.noise(7)>.5?3:2],
 shard_brow:stone(11,4),
 shard_scale:boss([rock[2],rock[4],rock[5],rock[5],rock[6]],1,9,'top'),
 // Pale horn with a dark cutting edge.
 shard_beak:f=>{
  if(f.face==='bottom')return rock[f.noise(13)>.6?2:1]
  if(f.side<4&&f.y===f.h-1)return rock[3]
  return rock[f.side<4?f.y===0?6:f.noise(13)>.6?5:4:f.noise(13)>.5?6:5]
 },
 shard_under:f=>f.face==='bottom'?violet[f.x===f.w>>1||f.y%5===4?0:f.noise(6)>.6?2:1]:violet[f.noise(6)>.6?1:0]
}
const z0=4
// Slides the neck joints into each other. 1 hides the skull under the lip of the shell.
const tuck=(q,k)=>{q.move('neck_0',0,0,1.4*k);q.move('neck_1',0,-.3*k,1.7*k);q.move('head',0,-.9*k,1.9*k)}
const look=(q,yaw,tilt=0)=>{q.turn('neck_0',0,.25*yaw,0);q.turn('neck_1',0,.3*yaw,0);q.turn('head',0,.45*yaw,tilt)}
const pairs={a:['left_0','right_1'],b:['right_0','left_1']}
export default {
 id:'shardback',center:12.4,span:42,icon:[12.6,.42,.22,41],paints,
 description:'A squat tortoise carrying a garden of amethyst on a tiled shell.',
 attack:'The head tucks inside the shell before a low shoulder charge.',
 props:{friend:true,airborne:false,collision:{width:1.14,height:1},movement:'One foot after another carries the heavy shell. In a hurry the feet pair up diagonally and the shell stays nearly level.'},
 actions:['idle','walk','run','attack','ranged','hit','death','summon'],
 lengths:{walk:1.5,run:.8},
 build(part){
  const b=part('body',null,[0,8,z0])
  // One plate of the dome. It looks away from the axis in direction a (0 front, 90 left, 180 back). The middle of its
  // outer face stands at the distance r and the height y, and its top leans inward. `up` slides it along that slope,
  // `out` lifts it off. The front and back halves are pulled apart by one unit.
  const plate=(a,r,y,w,h,lean,paint,{d=2,roll=0,along=0,up=0,out=0}={})=>{
   const t=a*PI/180,l=lean*PI/180,o=out-d/2,m=r-up*sin(l)+o*cos(l)
   b(sin(t)*m+cos(t)*along,y+up*cos(l)+o*sin(l)-h/2,z0-cos(t)*m-sign(Math.round(cos(t)*9))+sin(t)*along,w,h,d,paint,[-lean,-a,roll])
  }
  // A scute narrows toward the crown in two steps and carries one raised boss.
  const tile=(a,r,y,low,high,lean,bed,boss,{h=3,w=high-1,along=[0]}={})=>{
   plate(a,r,y,low,h,lean,bed,{up:-h/2})
   plate(a,r,y,high,h,lean,bed,{up:h/2,out:-.3})
   for(const x of along)plate(a,r,y,w,2*h-2,lean,boss,{d:1,out:.6,along:x})
  }
  // The violet body shows as a sunk seam between the plates.
  for(const [y,h,...sizes] of [[7.5,4,[15,9],[9,17],[12,12,45]],[11,3,[12,7],[6,14],[9,9,45]],[13.5,2,[8,6],[5,10]]]){
   for(const [w,d,turn] of sizes)b(0,y,z0,w,h,d,'shard_core',turn&&[0,turn,0])
  }
  for(const s of sides){
   tile(s*90,9.4,10.3,10,9,20,'shard_bed','shard_boss',{w:4,along:[-2.3,2.3]})
   tile(s*90,6.7,14.3,8,6,46,'shard_slope','shard_tile')
   for(const a of [45,135]){
    tile(s*a,9.4,10.3,8,7,20,'shard_bed','shard_boss',{w:5})
    tile(s*a,6.7,14.3,6,4,46,'shard_slope','shard_tile')
   }
  }
  tile(180,9.4,10.3,8,7,20,'shard_bed','shard_boss',{w:5})
  tile(180,6.7,14.3,6,4,46,'shard_slope','shard_tile')
  tile(0,7.1,14.1,6,5,48,'shard_slope','shard_tile')
  b(0,15,z0,9,2,7,'shard_crown')
  b(0,15.4,z0,7,2,11,'shard_crown')
  b(0,16.6,z0,5,1,7,'shard_seal')
  // The rim flares over the legs and lifts at the shoulders.
  for(const s of sides){
   plate(s*90,11,7.5,11,3,26,'shard_rim')
   plate(s*135,11,7.5,9,3,26,'shard_rim')
   plate(s*45,11,8.1,8,3,22,'shard_rim',{roll:s*10,along:s*.6})
  }
  plate(180,11,7.5,9,3,26,'shard_rim')
  b(0,4,z0+.5,11,3,17,'shard_under')
  b(0,4.25,z0+.5,13,2,8,'shard_under')
  // Crystals taper in two steps along their own axis.
  const spire=(x,y,z,turn,...steps)=>{
   const m=rotation(turn)
   let up=0
   for(const [w,h,paint] of steps){
    const [i,j,k]=linear(m,[0,up+h/2,0])
    b(x+i,y+j-h/2,z+k,w,h,w,paint,turn)
    up+=h-.5
   }
  }
  spire(3.6,13.6,z0+1.2,[-9,18,13],[4,8,'crystal'],[3,2,'pink'],[1,2,'spark'])
  spire(5.6,12.6,z0-2.4,[10,-12,30],[3,5,'crystal'],[2,2,'pink'])
  spire(3,14,z0+4.8,[-31,0,9],[3,4,'crystal'],[2,2,'pink'])
  spire(.6,15.6,z0+.6,[-6,30,-14],[2,4,'crystal'],[1,1,'spark'])
  // Neck and head
  const n0=part('neck_0','body',[0,8.5,-2.5])
  n0(0,5.5,-4.25,7,6,6,'shard_neck')
  const n1=part('neck_1','neck_0',[0,8.75,-6.5])
  n1(0,5.75,-8,6,6,5,'shard_neck')
  const h=part('head','neck_1',[0,9,-9.5])
  h(0,6.5,-11.25,7,7,5,'shard_skin')
  h(0,5.75,-14.25,8,9,4,'shard_skin')
  h(0,6,-16.25,8,8,1,'iris')
  // The skull slopes back from the brow. Ridges of horn grow out of it over each half of the eye.
  h(0,13.25,-12.5,8,2,6,'shard_cheek',[9,0,0])
  h(0,14.75,-13,4,1,6,'shard_scale',[9,0,0])
  // The cheeks step in twice: jowl, eye socket, beak.
  for(const s of sides){
   h(s*2.75,13.5,-15.75,5,2,4,'shard_brow',[5,0,s*7])
   h(s*5,13,-15.5,2,2,4,'shard_brow',[5,0,s*-24])
   h(s*4.6,6.25,-15,2,7,4,'shard_cheek',[0,s*7,s*-3])
   h(s*3.9,4.5,-13.25,2,5,3,'shard_jowl')
  }
  h(0,4.25,-15.75,7,2,4,'shard_beak')
  h(0,3.5,-17.75,5,3,2,'shard_beak')
  h(0,2.75,-18.75,3,3,1,'shard_beak')
  h(0,3,-14.5,6,2,5,'shard_jowl')
  const t=part('tail','body',[0,7,z0+9])
  t(0,4.75,z0+11,4,3,5,'shard_skin',[-16,0,0])
  t(0,3.75,z0+14,2,2,3,'shard_beak',[-24,0,0])
  for(const s of sides)for(const i of [0,1]){
   const n=side(s)+'_'+i,x=s*6.5,z=i?z0+6.25:z0-5.25
   const l=part('leg_'+n,'body',[x,8.5,z])
   l(x,5,z,3,3,3,'shard_leg')
   l(x,1.2,z,5,5,5,'shard_leg')
   const f=part('foot_'+n,'leg_'+n,[x,1.5,z])
   f(x,0,z-.5,6,2,6,'shard_foot')
   f(x,0,z-3.75,5,1,1,'shard_nail')
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>{const n=side(s)+'_'+i;return [n,{hip:'leg_'+n,foot:'foot_'+n}]}))),
 follow:[{bone:'tail',hz:2.2,damp:.3,limit:20}],
 touch:[['neck_','body'],['leg_','body'],['head','body'],['head','neck_0'],['head','neck_1']],
 pose(q){
  const {action,t,u,move,turn,foot,key}=q
  if(action==='idle'){
   // A long look to one side, then a short duck under the shell like a slow blink.
   const breath=wave(u,0,2)
   move('body',.25*wave(u,.1),-.12+.12*breath,0)
   turn('body',0,0,.7*wave(u,.1))
   move('neck_1',0,.2*wave(u,-.05,2),-.25*breath)
   look(q,key([[0,0],[.25,0],[1.05,30],[1.75,30],[2.4,-6],[2.8,0],[4,0]]),key([[0,0],[.5,0],[1.2,-7],[1.7,-7],[2.4,0],[4,0]]))
   tuck(q,key([[0,0],[2.7,0],[2.9,1,'out'],[3.12,1],[3.75,0],[4,0]]))
   turn('tail',0,7*beat(t,1.5,.35)-6*beat(t,2.1,.35),0)
  }
  if(action==='walk'){
   // Hind foot, then the front foot of the same side. Three feet carry the shell.
   for(const n in gaits.walk)foot(n,step(u,{at:gaits.walk[n],duty:.76,stride:5,lift:1.5,roll:9,heel:7}))
   const lean=wave(u,-.25)
   move('body',.55*lean,-.15+.18*wave(u,.1,4),0)
   turn('body',.6*wave(u,.05,2),1.6*wave(u,.05),2.2*lean)
   move('neck_0',0,0,-.5*wave(u,.1,2));move('neck_1',0,0,-.6*wave(u,.06,2))
   turn('neck_1',1.6*wave(u,.02,2),-1.2*wave(u,.05),0)
   turn('head',-2.2*wave(u,-.02,2),-1*wave(u,.05),-2*lean)
   turn('tail',0,9*wave(u,-.1),0)
  }
  if(action==='run'){
   for(const n in gaits.trot)foot(n,step(u,{at:gaits.trot[n],duty:.6,stride:5,lift:1.9,roll:14,heel:9}))
   move('body',0,-.1+.35*wave(u,.12,2),-.4)
   turn('body',2+.9*wave(u,.3,2),1.8*wave(u,.05),1.5*wave(u,.02))
   move('neck_0',0,0,-.7);move('neck_1',0,.2*wave(u,-.08,2),-.7)
   turn('neck_0',-2,0,0)
   turn('head',-1.2*wave(u,.22,2),-1.8*wave(u,.05),-1.5*wave(u,.02))
   turn('tail',-6,10*wave(u,-.1),0)
  }
  if(action==='attack'){
   // Duck, lean back on the hind legs, then two hurried steps drive the shoulder of the shell forward.
   const load=hold(t,.15,.95,1.16,1.34),run=key([[0,0],[1.18,0],[1.5,-9,'in'],[1.75,-9],[2.42,0]]),jolt=beat(t,1.56,.12)
   q.drift(0,0,run)
   const strides={
    a:[[0,0],[1.16,0],[1.3,-5.5,'linear'],[1.4,-5.5],[1.5,-9,'linear'],[1.78,-9],[1.94,-4,'linear'],[2.1,-4],[2.26,0,'linear']],
    b:[[0,0],[1.26,0],[1.42,-9,'linear'],[1.94,-9],[2.1,-3,'linear'],[2.26,-3],[2.42,0,'linear']]
   }
   const lifts={a:[[1.23,.07],[1.45,.05],[1.86,.08],[2.18,.08]],b:[[1.34,.08],[2.02,.08],[2.34,.08]]}
   for(const k in pairs)for(const n of pairs[k])foot(n,{z:key(strides[k])-run,y:lifts[k].reduce((sum,[at,w])=>sum+1.3*beat(t,at,w),0)})
   const ram=hold(t,1.3,1.5,1.7,2.15)
   move('body',0,-.5*load-.6*ram+.4*jolt,2.8*load-1.3*ram+1.1*jolt)
   turn('body',-11*load+5*ram-3*jolt,0,0)
   tuck(q,hold(t,.12,.5,1.72,2.3))
   turn('head',8*load-3*ram,0,0)
   turn('tail',12*load-16*ram,0,0)
  }
  if(action==='ranged'){
   // Feet move apart one pair after the other. The shell shudders, then takes the kick.
   for(const n in q.legs){
    const s=n.startsWith('left')?1:-1,late=n.endsWith('1')?.16:0
    foot(n,{x:s*1.3*hold(t,.1+late,.3+late,2.15+late,2.35+late),y:.9*(beat(t,.2+late,.11)+beat(t,2.25+late,.11))})
   }
   const load=hold(t,.35,1.1,1.36,1.44),kick=hold(t,1.38,1.5,1.62,2.3),shake=hold(t,.75,1.2,1.34,1.42)*wave(t,0,10)
   move('body',.22*shake,-1*load-.7*kick,.5*load+2.2*kick)
   turn('body',2*load-6*kick,0,.8*shake)
   move('neck_0',0,0,-.5*load);turn('neck_0',-1.5*load,0,0)
   tuck(q,.75*kick)
   turn('head',-2*load-4*kick,0,0)
   turn('tail',-10*kick,8*shake,0)
  }
  if(action==='hit'){
   const k=key([[0,0],[.1,1,'out'],[.24,.9],[.5,0]]),jerk=key([[0,0],[.08,1,'out'],[.28,-.2],[.5,0]])
   tuck(q,.9*k)
   move('body',0,-.35*k,1*jerk)
   turn('body',-2.5*jerk,0,2*jerk)
  }
  if(action==='death'){
   // The feet turn outward, the shell sinks over the legs onto its belly plate and rocks once. The neck lies down last.
   const fall=key([[0,0],[.16,-.05],[.58,1,'in'],[.68,.93],[.78,1]]),lay=key([[0,0],[.5,0],[1.08,1]])
   move('body',0,-3.95*fall,0)
   turn('body',0,0,3.4*beat(t,.62,.16)-2.2*beat(t,.84,.14))
   for(const n in q.legs){
    const s=n.startsWith('left')?1:-1,front=n.endsWith('0')
    const x=-s*1.2*fall,z=(front?1.2:-1.4)*fall
    move('leg_'+n,x,0,z)
    foot(n,{x,z,yaw:s*(front?-32:32)*fall})
   }
   const held=smooth(t/.5)*(1-lay)
   turn('neck_0',-9*held-1*lay,0,0);turn('neck_1',-7*held,0,0);turn('head',9*held+2*lay,0,-6*lay)
   move('neck_0',0,.4*lay,0);move('head',0,.9*lay,-.8*lay)
   turn('tail',20*fall,0,0)
  }
  if(action==='summon'){
   // It rises as a closed shell, drops on four feet and puts the head out last.
   const shut=1-smooth((t-.55)/.42),land=beat(t,1.04,.1),out=1-smooth((t-.8)/.36)
   q.drift(0,1.6*beat(t,.84,.16),0)
   move('body',0,-1.6*shut-.8*land,0)
   turn('body',-3*shut,0,0)
   for(const n in q.legs){const s=n.startsWith('left')?1:-1;foot(n,{x:-s*1*shut,y:.6*shut,hang:shut})}
   tuck(q,out)
   turn('tail',14*shut,0,0)
  }
 }
}
