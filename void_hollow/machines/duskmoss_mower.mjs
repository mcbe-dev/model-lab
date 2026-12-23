import {side,sides,sin,cos,min,PI,key,bump,ring,fade,roll,window,tire,turn,finish} from './kit.mjs'
import {steel,coat,stone,light,horn,plum,patch} from '../finish.mjs'

// End disc of the reel. An enamel rim around a dark web, so the steel stays on the blades.
finish('duskmoss_mower_disc',(side,x,y,w,h)=>{
 if(side!==0&&side!==2)return coat[(side<4?y:side-4)?1:2]
 const long=w>h?x:y,n=Math.max(w,h),d=Math.min(long,n-1-long)
 return d===0?coat[y<h/2?3:1]:d===1?coat[0]:d===2?stone[0]:steel[2]
})
// Reel blade. A bright ground edge, a milled face and a dark back.
finish('duskmoss_mower_blade',(side,x,y,w,h)=>{
 if(side===4)return steel[y===h-1?2:x===w-1?3:4]
 if(side===1)return x===w-1?steel[4]:steel[5]
 return steel[side===5?1:2]
})
// Chain case. Two rows of links run behind a slot in the enamel.
finish('duskmoss_mower_case',(side,x,y,w,h)=>{
 if(side===4)return coat[x===0?2:3]
 if(w<8)return coat[y===0?3:y===h-1?0:x===0?2:1]
 if(y===0||y===h-1)return coat[y?0:3]
 if(x<3||x>w-3)return coat[y===1?2:1]
 return y===1?steel[x%3===2?1:3]:x%3===1?steel[1]:stone[0]
})
// Drum behind the blades, dark so that the steel stands out.
finish('duskmoss_mower_drum',(side,x,y,w,h)=>side%2===0&&side<4?stone[1]:x%3===0?plum[0]:stone[y===0?4:y===h-1?1:2])
// Coil of the deck springs, one ring per texel row.
finish('duskmoss_mower_coil',(side,x,y)=>y%2?stone[1]:steel[x?3:5])
// Duskmoss. Dim tufts with a few lit tips, dark where it is packed.
finish('duskmoss_mower_moss',(side,x,y,w,h)=>{
 const n=patch(x,y,side,2,2)
 if(side===4)return light[n<.3?1:n<.62?2:n<.86?3:5]
 return n<.4?light[0]:n<.7?light[1]:n<.9?light[2]:light[4]
})

export default function(create){
 const {bone,child,p}=create('duskmoss_mower','A low basalt reel mower that trims the duskmoss terraces. Its helical reel turns in front of the eye and the clippings fill a slatted catcher with a hinged lid.',15,46,
  'The mower rolls back, lunges onto its front roller until the tail kicks up, then drops and chews forward in three bites.',
  'It rolls on two big wheels with a steady frame while the reel churns in front. Small bumps reach only the roller, the handle and the lid.',1,1.2)
 // The cab rocks on the rear axle.
 const body=bone('body',0,5,4)
 body(0,5,3.5,12,14,9,'plate')
 window(body,9,-1)
 body(0,19,3,12,2,10,'enamel')
 body(0,21,-1.5,12,1,4,'enamel')
 body(0,21,4,8,1,8,'rock')
 for(const s of sides){
  body(s*6.5,10,3.5,1,8,7,'enamel')
  body(s*7,13,1.5,1,4,3,'vent')
  body(s*8,12,6.5,2,3,3,'steel')
  // Fenders: three plates of an octagon around the wheel.
  body(s*10,11,4,6,1,5,'enamel')
  for(const z of [-.35,8.35])body(turn(s*10.5,8.85,z,4,1,5,'enamel',[z<4?45:-45,0,0]))
 }
 body(0,15,8.5,10,2,1,'steel')

 const fan=child('fan','body',0,22,4)
 fan(0,22,4,8,1,2,'steel')
 fan(0,22,4,2,1,8,'steel')
 fan(0,23,4,2,2,2,'crystal')

 // The cutting deck is a swing arm on the axle, so the chain case keeps its length.
 const deck=child('deck','body',0,5,4)
 deck(7.5,2.5,-6.5,2,4,13,'duskmoss_mower_case')
 deck(7,4,1.5,1,2,7,'rock')
 deck(8,2,-10,2,6,4,'steel')
 deck(-7.5,4,-3,1,2,14,'rock')
 deck(-7.5,3,-10,2,4,4,'steel')
 for(const s of sides){
  deck(turn(s*7.5,2,-13.5,1,2,8,'rock',[22.5,0,0]))
  deck(s*7.5,7,-1.5,2,4,2,'duskmoss_mower_coil')
 }
 // The bed knife slopes up behind the reel and throws the clippings back.
 deck(turn(0,2,-5,14,1,4,'steel',[45,0,0]))

 const reel=child('reel','deck',0,5,-10)
 reel(0,4,-10,20,2,2,'pipe')
 reel(0,3,-10,12,4,4,'duskmoss_mower_drum')
 reel(turn(0,3,-10,12,4,4,'duskmoss_mower_drum',[45,0,0]))
 for(const s of sides){
  reel(s*6.5,.5,-10,1,9,4,'duskmoss_mower_disc')
  reel(s*6.5,3,-10,1,4,9,'duskmoss_mower_disc')
  reel(turn(s*6.5,.5,-10,1,9,4,'duskmoss_mower_disc',[45,0,0]))
  reel(turn(s*6.5,3,-10,1,4,9,'duskmoss_mower_disc',[45,0,0]))
 }
 // Five blades wind around the shaft in four steps each.
 for(let i=0;i<5;i++)for(let k=0;k<4;k++){
  const a=i*72+k*18,rad=a*PI/180
  reel(turn(k*3-4.5,+(4.5+3.7*cos(rad)).toFixed(3),+(-10-3.7*sin(rad)).toFixed(3),3,1,2,'duskmoss_mower_blade',[a-35,0,0]))
 }

 const roller=child('roller','deck',0,2,-16.5)
 roller(0,1.5,-16.5,16,1,1,'steel')
 roller(0,.5,-16.5,14,3,3,'band')
 roller(turn(0,.5,-16.5,13,3,3,'band',[45,0,0]))

 const axle=bone('axle',0,5,4)
 axle(0,4,4,18,2,2,'pipe')
 const wheels=[]
 for(const s of sides){
  const name='wheel_'+side(s)+'_0'
  tire(child(name,'axle',s*10.5,5,4),s*10.5,5,4,5)
  wheels.push(name)
 }

 // The catcher hangs on a rail behind the cab. Moss glows between its slats.
 const catcher=child('catcher','body',0,17,9)
 catcher(0,6,13,10,8,6,'duskmoss_mower_moss')
 for(const y of [5,9])catcher(0,y,13,12,2,8,'enamel')
 for(const z of [9.5,16.5])catcher(0,13,z,12,3,1,'enamel')
 for(const s of sides){
  catcher(s*5.5,13,13,1,3,6,'enamel')
  catcher(s*4,4.5,17,2,11,1,'rock')
 }
 const moss=child('moss','catcher',0,14,13)
 moss(0,12,13,9,2,5,'duskmoss_mower_moss')
 moss(2,14,14.5,1,1,1,'stem')
 moss(2,15,14.5,3,1,3,'cap')
 moss(-2,14,13,4,1,3,'duskmoss_mower_moss')
 const cover=child('cover','catcher',0,17,9)
 cover(0,16,13.5,12,1,9,'enamel')
 cover(0,17,13.5,8,1,5,'vent')
 cover(0,15.5,18,2,2,1,'ivory')

 const bar=child('bar','body',0,13.5,6.5)
 for(const s of sides){
  bar(turn(s*8,13,9.18,2,14,2,'pipe',[-22.5,0,0]))
  bar(turn(s*8,24.77,13.8,2,5,2,'pipe',[-67.5,0,0]))
  bar(s*5,27,16.5,4,3,3,'seat')
 }
 bar(0,27.5,16.5,16,2,2,'pipe')
 bar(0,25.5,12,14,1,1,'rock')
 const lever=child('lever','bar',4,26,12)
 lever(4,25,12,2,2,2,'steel')
 lever(4,26.5,12,1,3,1,'steel')
 lever(4,29.5,12,2,1,2,'pink')

 const spins={walk:450,run:720,jump:360,attack:0,idle:0,ranged:0,summon:0,death:0}
 // One stance of the machine. `z` drives it, and the wheels roll along. `rear` tips it about the
 // axle, `kick` tips it over the front roller and takes the rear wheels off the floor. `tilt`
 // lifts one wheel, `sag` only leans the cab on its springs. `y` corrects the shared travel
 // through the portal, so it does not count as height above the floor.
 const deg=180/PI,reach=Math.hypot(20.5,3)
 function pose({z=0,y=0,rear=0,kick=0,lift=0,hang=0,tilt=0,sag=0},{deck=0,cover=0,moss=0,...turns}){
  const a=kick/deg,back=20.5*(cos(a)-1)-5*sin(a),up=5*(cos(a)-1)+20.5*sin(a)+12.5*sin(Math.abs(tilt)/deg)
  // The front roller may leave the floor but never goes through it, and the lid holds the moss down.
  const floor=(Math.asin((3+up+lift)/reach)-Math.asin(3/reach))*deg-rear-kick
  return {
   body:{position:[0,y+up+lift,z+back],rotation:[rear+kick,0,tilt+sag]},
   axle:{position:[0,y+up+hang,z+back],rotation:[roll(z,5),0,tilt]},
   ...Object.fromEntries(Object.entries({...turns,cover,deck:min(deck,floor)}).map(([name,x])=>[name,{rotation:[x,0,0]}])),
   moss:{position:[0,min(moss,4*sin(cover/deg)),0]}
  }
 }
 const clips={
  // The chassis stands still. The throttle ticks, then pressure lifts the lid.
  idle:t=>[{},{
   lever:key(t,[[.8,0],[.95,16,'over'],[1.4,16],[1.5,0,'in']]),
   bar:1.6*(ring(t,1.5,5,7)-ring(t,2.05,5,7))*fade(t,.6,3.2),
   cover:key(t,[[1.7,0],[1.8,20,'out'],[1.93,16],[2.05,0,'in'],[2.12,6,'out'],[2.22,0,'in']]),
   moss:key(t,[[1.7,0],[1.85,1.4,'out'],[2.05,0,'in']])
  }],
  // The roller hops over a stone, the bar and the catcher answer it, then it is quiet again.
  walk:t=>[{},{
   deck:-2.4*bump(t,.2,.1),
   bar:key(t,[[.2,0],[.3,-2.4],[.4,1.8],[.5,-1],[.6,0]]),lever:key(t,[[.2,6],[.3,1],[.4,9],[.5,5],[.58,6]]),
   catcher:key(t,[[.22,1],[.34,3.5],[.48,0],[.62,1.6],[.74,1]]),
   cover:key(t,[[.22,0],[.3,8,'out'],[.4,0,'in'],[.46,3,'out'],[.52,0,'in']]),moss:.8*bump(t,.31,.09)
  }],
  // Throttle down. The roller skips twice, the bar leans back and the lid keeps clapping.
  run:t=>[{},{
   deck:-3.2*bump(t,.1,.09)-1.8*bump(t,.32,.07),
   bar:-4+key(t,[[0,0],[.1,1.2],[.2,-2.6],[.3,1.6],[.4,-1.4],[.5,0]]),lever:20+key(t,[[.1,0],[.2,-5],[.3,3],[.4,-3],[.5,0]]),
   catcher:key(t,[[0,4],[.12,3],[.24,7],[.36,4],[.44,5.2],[.5,4]]),
   cover:key(t,[[.1,0],[.18,15,'out'],[.29,0,'in'],[.33,0],[.4,8,'out'],[.48,0,'in']]),moss:1.2*bump(t,.19,.09)
  }],
  jump:t=>[{
   lift:key(t,[[0,0],[.07,-.7,'out'],[.28,2.8],[.5,1.8]]),hang:key(t,[[.08,0],[.3,1.6],[.5,.8]]),
   rear:key(t,[[.05,0],[.25,-8],[.5,4]])
  },{
   deck:key(t,[[0,0],[.07,-1,'out'],[.28,5],[.5,1]]),bar:key(t,[[0,0],[.1,7],[.28,-6],[.5,5]]),
   catcher:key(t,[[.08,0],[.28,7],[.5,3]]),cover:key(t,[[.22,0],[.42,16],[.5,13]]),moss:key(t,[[.25,0],[.45,1.2]])
  }],
  // Back on two wheels with the reel in the air, a lunge, the nose digs in and the tail kicks
  // up, then three bites: the deck lifts and chops down while the machine lurches forward.
  attack:t=>[{
   z:key(t,[[.15,0],[.6,4.4],[.82,4.8],[1.12,-8.2],[1.42,-8.2],[1.5,-9.8,'out'],[1.58,-9.8],[1.66,-11.2,'out'],[1.74,-11.2],[1.82,-12.4,'out'],[1.92,-12.4],[2.32,0]]),
   rear:key(t,[[.2,0],[.58,-18],[.7,-16],[.86,-18.5],[1.12,0,'in'],[1.36,0],[1.43,-6.5,'out'],[1.5,0,'in'],[1.59,-6.5,'out'],[1.66,0,'in'],[1.75,-6.5,'out'],[1.82,0,'in'],[2.26,0],[2.34,-2.5,'out'],[2.46,0]]),
   kick:key(t,[[1.1,0],[1.22,15,'out'],[1.26,15],[1.39,0,'in']])
  },{
   deck:key(t,[[.2,0],[.55,5],[.95,4],[1.12,0,'in'],[1.36,0],[1.43,-2.5,'out'],[1.5,0,'in'],[1.59,-2.5,'out'],[1.66,0,'in'],[1.75,-2.5,'out'],[1.82,0,'in'],[2.26,0],[2.34,2.5,'out'],[2.46,0]]),
   bar:key(t,[[.15,0],[.35,6],[.62,-3],[.86,0],[1.02,-10],[1.12,-6],[1.26,17,'out'],[1.42,-8],[1.54,6],[1.62,-3],[1.7,5],[1.78,-3],[1.86,4],[2,-6],[2.26,-3],[2.38,5],[2.48,0]]),
   lever:key(t,[[.05,0],[.15,26,'over'],[1.82,26],[1.92,-8,'out'],[2.02,0]]),
   catcher:key(t,[[.3,0],[.6,10],[.86,8],[1.02,14],[1.16,0,'in'],[1.92,0],[2.04,6],[2.32,0,'in']]),
   cover:key(t,[[1.12,0],[1.24,42,'out'],[1.43,0,'in'],[1.5,0],[1.55,14,'out'],[1.63,0,'in'],[1.66,0],[1.71,14,'out'],[1.79,0,'in'],[1.82,0],[1.87,10,'out'],[1.95,0,'in'],[2.32,0],[2.38,9,'out'],[2.46,0,'in']]),
   moss:key(t,[[1.12,0],[1.26,2.6,'out'],[1.4,0,'in']])
  }],
  // The lid ratchets open while the eye charges and slams on the kick.
  ranged:t=>[{
   z:key(t,[[1.4,0],[1.5,3,'out'],[1.65,4.2,'out'],[1.75,4.2],[2.2,0]]),
   rear:key(t,[[.1,0],[.4,1.5],[1.4,1.5],[1.5,-12,'out'],[1.56,-11.5],[1.76,0,'in'],[1.82,-2,'out'],[1.9,0]]),
   lift:key(t,[[.1,0],[.4,-.5],[1.4,-.5],[1.5,0,'out']])
  },{
   deck:key(t,[[.1,0],[.4,-1.5],[1.4,-1.5],[1.52,5,'out'],[1.76,0,'in']]),
   bar:key(t,[[.32,0],[.5,-2,'over'],[.72,-2],[.9,-4,'over'],[1.12,-4],[1.3,-6,'over'],[1.4,-6],[1.52,15,'out'],[1.7,-8],[1.88,4],[2.04,-3],[2.2,-2],[2.35,2],[2.5,0]]),
   lever:key(t,[[.25,0],[.4,-7],[.65,-7],[.8,-14],[1.05,-14],[1.2,-20],[1.4,-20],[1.52,24,'out'],[1.8,24],[1.95,0]]),
   catcher:key(t,[[1.55,0],[1.75,5],[1.95,0,'in']]),
   cover:key(t,[[.3,0],[.5,16,'over'],[.7,16],[.9,32,'over'],[1.1,32],[1.3,48,'over'],[1.4,48],[1.5,0,'in'],[1.58,13,'out'],[1.68,0,'in'],[1.74,4,'out'],[1.8,0,'in']]),
   moss:key(t,[[.35,0],[1.3,2],[1.4,2.2],[1.5,0,'in']])
  }],
  hit:t=>{
   const k=key(t,[[0,0],[.05,1,'out'],[.16,-.35],[.28,.12],[.4,0]])
   return [{z:2.2*k,rear:-6*k,tilt:4*k},{
    deck:k>0?3*k:6*k,bar:key(t,[[0,0],[.1,13,'out'],[.21,-8],[.32,4],[.44,0]]),lever:key(t,[[0,0],[.1,22,'out'],[.22,-6],[.34,5],[.45,0]]),
    catcher:key(t,[[.05,0],[.18,6],[.32,0,'in']]),cover:key(t,[[.02,0],[.12,18,'out'],[.24,0,'in'],[.3,5,'out'],[.38,0,'in']])
   }]
  },
  // The bar rides up folded over the catcher. The machine leaps out of the portal, the bar
  // swings upright in the air, the wheels land first and the deck claps down after them.
  summon:t=>[{
   y:key(t,[[.5,0],[.7,4.9],[.9,-2,'linear'],[1.05,-.3,'linear'],[1.2,0,'linear']]),
   lift:key(t,[[.64,0],[.78,3.2],[.9,0,'in'],[.94,-.6,'out'],[1.04,0]]),hang:key(t,[[.64,0],[.78,2.4],[.88,0,'in']]),
   rear:key(t,[[0,-6],[.6,-6],[.78,-10],[.88,-7],[.96,0,'in'],[1.01,-2.5,'out'],[1.08,0]]),
   sag:key(t,[[0,2],[.6,2],[.8,-1.5],[.95,0]])
  },{
   deck:key(t,[[0,8],[.78,8],[.88,7],[.96,0,'in'],[1.01,1],[1.08,0]]),
   bar:key(t,[[0,-80],[.5,-80],[.8,8],[.88,6],[.96,-9],[1.05,5],[1.12,-1.5],[1.18,0]]),lever:key(t,[[.88,0],[.95,-18],[1.04,14],[1.12,-5],[1.18,0]]),
   cover:key(t,[[.36,0],[.44,20,'out'],[.54,0,'in'],[.76,0],[.88,18],[.95,0,'in'],[1.01,12,'out'],[1.09,0,'in'],[1.12,3,'out'],[1.16,0,'in']]),
   moss:key(t,[[.9,0],[1,1.2,'out'],[1.08,0,'in']])
  }],
  // Two coughs, then the bar drops over the catcher. Its weight rocks the cab back before the
  // cab falls on its face. The deck stays on the floor all the while.
  death:t=>[{
   y:key(t,[[0,0],[.25,-1.4,'linear'],[.5,-.2,'linear'],[.75,.6,'linear'],[1,1,'linear'],[1.25,2.6,'linear'],[1.7,0]]),
   rear:key(t,[[.08,0],[.14,-4,'out'],[.24,0,'in'],[.34,0],[.4,-3,'out'],[.5,0,'in'],[.92,0],[1.06,-8,'out'],[1.32,5,'in'],[1.38,2.5,'out'],[1.46,5,'in']]),
   sag:key(t,[[1.06,0],[1.32,-2,'in'],[1.38,-1.4],[1.46,-2]])
  },{
   deck:Infinity,
   bar:key(t,[[.1,0],[.18,4],[.3,-2],[.42,3],[.55,-2],[.62,-2],[.95,-84,'in'],[1.03,-74,'out'],[1.12,-84,'in'],[1.17,-81,'out'],[1.22,-84,'in']]),
   lever:key(t,[[0,0],[.1,-20,'in'],[.95,-20],[1.02,12],[1.12,-20]]),
   cover:key(t,[[.1,0],[.17,22,'out'],[.27,0,'in'],[.38,0],[.44,15,'out'],[.53,0,'in'],[1.3,0],[1.38,14,'out'],[1.5,0,'in']])
  }]
 }
 const lengths={idle:3.2,walk:.8,run:.5,jump:.5,attack:2.5,ranged:2.8,hit:.5,summon:1.2,death:2.4}
 p.machine={
  spin:{reel:{axis:0,rates:{idle:112.5,walk:900,run:1440,jump:720,attack:1440,ranged:450,summon:300,death:150}},
   roller:{axis:0,rates:{...spins,walk:1350,run:2160,attack:720}},
   fan:{axis:1,rates:{idle:225,walk:450,run:720,jump:720,attack:1080,ranged:720,summon:450,death:225}},
   ...Object.fromEntries(wheels.map(w=>[w,{axis:0,rates:spins}]))},
  pose(action,u){
   if(!clips[action])return
   return pose(...clips[action](u*lengths[action]))
  }
 }
}
