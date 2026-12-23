import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {quadruped,limb,keys,ring,topple} from '../rig.mjs'
const {sin,cos,PI}=Math
const ember='47161a 7a2b1e ab4320 d1622a ec8a3d fcc173',milk='927657 c2a67d dfc79c f3e2bd fbf0d6 fffaf0'
// The beats of the tick clip in seconds. After the third one the weight slides down and the tempo doubles.
const beats=[.85,1.25,1.65,1.85,2.05,2.25,2.45,2.65]
const swing=beats.flatMap((at,i)=>{
 const side=(i%2?-1:1)*(i<3?30:20),way=i<3?.2:.15
 return [[at-way,i?(i%2?1:-1)*(i<4?30:20):0],[at,side,'in']]
})

export default {
 id:'metronome_fox',action:'tick',
 story:'The fox keeps time for the bell ringers. Its tail swings like a metronome arm with a brass weight.',
 view:{span:52,center:17.8,yaw:.66,pitch:.2},size:{width:.7,height:1.3},egg:['#cf6a28','#fff4d5'],
 limbs:quadruped,
 springs:{
  ear1:{hz:4,damp:.4,limit:18},ear3:{hz:4,damp:.4,limit:18},
  tail:{hz:3,damp:.5,limit:14},brush:{hz:3,damp:.45,limit:14},plume:{hz:3,damp:.45,limit:14},tip:{hz:3,damp:.4,limit:18},
  lamp:{hz:3,damp:.2,limit:35,hang:.7}
 },
 ramps:{ember,milk,sock:'170d12 281a1a 3c2423 502f2b 6c463b 8f6654',iris:'110f20 1e192e c9812c e2a95a f8d78c fff1bb'},
 surfaces:{
  // Four thin steps share one picture, so the weight reads as a single trapezoid with one lit rim.
  weight({x,y,W,w,d,side}){
   if(side==='top')return x&&x<w-1&&y&&y<d-1?3:2
   if(side==='bottom')return x&&x<w-1&&y&&y<d-1?1:3
   const row=y+[0,1,2,4][w-8]
   return row===4?2:row===0||x===0?4:x===W-1?2:3
  },
  // Rust fur that breaks into ragged cream.
  dip({x,y,H,side,seed,hash}){
   const r=hash(x,y>>1,seed),line=[1,0,2,1,0,2,1][(x*3+seed)%7]
   if(side==='top'||side!=='bottom'&&y<line)return milk.split(' ')[y===0&&side!=='top'?4:r<.2?2:r>.75?4:3]
   return y===H-1?1:y<line+2?2:r<.2?2:r>.8?4:3
  }
 },
 inks:{w:'f7ecd0',k:'4a3322',z:'281a1a',a:'d1622a',A:'ec8a3d'},
 marks:{
  face:{front:[
   '........',
   '........',
   'z......z',
   '........',
   'ii....ii',
   'iii..iii',
   'iii..iii'],
   side:[
   '.......',
   '.......',
   '.......',
   '.......',
   'i......',
   'ii.....',
   'iii....']},
  ear:{front:['.iii.','.iii.','.eee.']},
  lobe:{front:['....','.ei.','.ii.']},
  muzzle:{top:['aAAa','aAAa','.aa.','.aa.']},
  scale:{front:['kkkw','wwww','kkww','wwww','kkkw'],back:['kkkw','wwww','kkww','wwww','kkkw']},
  lamp:{front:['SJ','Jj'],side:['sJ','Jj'],top:['SS','SS']}
 },
 build({j,b}){
  j('torso',0,9.5,1)
  b('fur:ember',0,10,-3,6,7,7)
  b('fur:ember',0,10.2,4,5,6,8)
  b('fur:milk',0,9.3,-6.2,4,5,2)
  b('fur:milk',0,6.7,1,4,1,10)
  j('neck',0,12,-5,'torso')
  b('fur:ember',0,14,-5.3,4,4,5,0,-14)
  b('plain:gold',0,12.9,-6,7,2,6)
  j('lamp',0,12.2,-8.9,'neck')
  b('lamp:jade@lamp',0,11,-9,2,2,2)
  j('head',0,14.5,-6.5,'neck')
  b('fur:ember@face',0,17.5,-9.5,8,7,7)
  b('fur:milk@muzzle',0,15.8,-14.4,4,2,4)
  b('fur:milk',0,15.4,-16.7,2,1,3)
  b('plain:ink',0,16.1,-18.3,2,1,1)
  for(const s of sides){j('ruff'+(s+2),s*3.6,15.6,-10.6,'head');b('fur:milk',s*3.9,15.6,-10.6,3,3,3,s*45)}
  j('jaw',0,14.6,-12.5,'head')
  b('fur:milk',0,14.25,-15,2,1,5)
  j('eyes',0,18,-13.1,'head')
  for(const s of sides)b('eye:iris',s*2,18,-13.1,2,2,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.6,20.6,-8.4,'head')
   b('fur:ember@ear',s*2.9,21.8,-8.4,5,3,3,-s*10)
   b('fur:sock@lobe',s*3.4,24.3,-8.4,4,3,2,-s*10)
   b('fur:sock',s*3.7,25.8,-8.4,3,3,1,45-s*10)
  }
  j('tail',0,12.2,7,'torso')
  b('fur:ember',0,13.4,9,4,4,6,0,-38)
  j('brush',0,14.6,11,'tail')
  b('fur:ember',0,15.6,11.8,5,5,5,0,8)
  j('plume',0,17.5,12.3,'brush')
  b('dip:ember',0,22,12.5,7,12,7)
  j('weight',0,20,12.5,'plume')
  b('weight:gold',0,21.5,12.5,8,1,8)
  b('weight:gold',0,20.5,12.5,9,1,9)
  b('weight:gold',0,19,12.5,10,2,10)
  b('weight:gold',0,17.5,12.5,11,1,11)
  for(const s of sides)b('plain:ivory@scale',0,19.4,12.5+s*4.9,4,5,1,0,-s*17)
  j('tip',0,27.5,12.7,'plume')
  b('fur:milk',0,29,13.2,6,5,6,0,12)
  b('fur:milk',0,32.3,14.6,4,5,4,0,30)
  b('fur:milk',0,34.6,16.4,2,4,2,0,52)
  for(const s of sides){
   limb(j,b,(s+2)+'1',{hip:[s*2.1,9,-4.4],knee:[s*2.1,5.4,-3.7],ankle:[s*2.1,2,-4.4],thigh:['fur:ember',3,3],shin:['fur:sock',2,2],paw:['fur:sock',3,3]})
   // The hind leg bends like a spring: thigh forward, hock back.
   j('leg'+(s+2)+'3',s*2.4,9.6,5.6)
   b('fur:ember',s*2.4,8,4.9,3,6,5,0,14)
   j('shin'+(s+2)+'3',s*2.4,5.4,4.2,'leg'+(s+2)+'3')
   b('fur:sock',s*2.4,3.8,5.3,2,5,2,0,-32)
   j('paw'+(s+2)+'3',s*2.4,2,6.6,'shin'+(s+2)+'3')
   b('fur:sock',s*2.4,1,6,3,2,3)
  }
 },
 clips:{
  idle:[4,(q,u)=>{
   const look=hold(u,.09,.17,.31,.39),listen=hold(u,.44,.5,.56,.61)
   q.move('torso',0,-.18*(1-cos(TAU*2*u)),0)
   // A look over the shoulder at its own weight, then an ear for a sound on the other side.
   q.turn('neck',0,-22*look+6*listen);q.turn('head',4*look-3*listen,-34*look+12*listen,-8*look+9*listen)
   q.turn('ear1',-12*hump(u,.48,.52),0,-6*listen);q.turn('ear3',-14*hump(u,.2,.25)-14*hump(u,.86,.91),0,-6*listen)
   q.size('eyes',1,shut(u,.12,4)*shut(u,.45,4)*shut(u,.92,4))
   // Two soft ticks.
   const beat=keys(u,[.64,0],[.68,13,'in'],[.74,13],[.78,-13,'in'],[.84,-13],[.9,0])
   q.turn('brush',0,0,beat);q.turn('head',-2*hump(u,.67,.72)-2*hump(u,.77,.82))
   q.turn('tail',2*sin(TAU*u))
  }],
  walk:[.5,(q,u)=>{
   q.walk(u,{gait:'trot',duty:.48,reach:3.1,lift:1.6,toe:24,bob:.4,pitch:1.4,roll:1.6,yaw:2})
   q.turn('neck',-12-2*sin(TAU*2*u-.6));q.turn('head',9+2.4*sin(TAU*2*u-1.1),-2*sin(TAU*u+PI/2))
   // The tail streams behind and sways once per stride.
   q.turn('tail',22+2*sin(TAU*2*u-1),7*sin(TAU*u),0);q.turn('brush',14+3*sin(TAU*2*u-1.8),0,7*sin(TAU*u-.9))
   q.turn('plume',8,0,5*sin(TAU*u-1.6))
  }],
  tick:[3.2,(q,u,t)=>{
   const sit=keys(u,[.02,0],[.17,1.06],[.21,1],[.86,1],[.985,0]),fast=keys(t,[1.66,0],[1.76,1,'in'],[2.72,1],[2.95,0])
   q.turn('torso',34*sit-5*hump(u,.83,.93));q.move('torso',0,-3*sit,-1.3*sit)
   q.turn('neck',-18*sit);q.turn('head',-15*sit)
   for(const s of sides)q.foot('leg'+(s+2)+'3',{x:s*1.2*sit,z:-2.6*sit,y:.9*(hump(u,.02,.17)+hump(u,.86,.985))})
   q.turn('tail',-24*sit);q.turn('brush',-8*sit,0,keys(t,[0,0],...swing,[2.72,-20],[2.92,0,'back']))
   // The weight climbs while the fox sits down and drops for the double tempo.
   q.move('weight',0,3*sit-2*fast,0)
   beats.forEach((at,i)=>{
    const nod=t<at-.001?0:Math.exp(-11*(t-at)),s=i%2?1:-1
    q.turn('head',-4*nod,0,3*s*nod);q.turn('ear'+(s+2),-16*nod)
   })
   q.size('eyes',1,shut(t,1.75,1)*(1-.45*hold(u,.2,.25,.82,.88)))
   q.firm(hold(u,.12,.2,.86,.95),'tail','brush')
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   q.move('torso',0,-1.1*k,1.4*k);q.turn('torso',5*k,0,-4*k)
   q.turn('neck',8*k);q.turn('head',10*k,-15*k,-6*k)
   q.turn('jaw',-22*hold(u,0,.12,.45,.8))
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   q.turn('ear1',-24*k);q.turn('ear3',-24*k);q.turn('tail',-14*k);q.turn('brush',0,0,16*k)
  }]
 },
 death:[2.4,'The tail stops in the middle of a beat, the knees give way and the fox rolls onto its flank. The tail falls flat behind it.',(q,u,t)=>{
  const yelp=hold(u,0,.07,.12,.24),{roll}=topple(q,u)
  q.turn('torso',6*yelp)
  q.turn('neck',10*yelp-8*roll);q.turn('head',12*yelp-8*roll,0,5*bounce(u,.57,.06))
  // The head is wider than the body, so the neck lifts it and the lower ruff and ear give way.
  q.move('neck',.8*roll,0,0);q.move('head',.6*roll,0,0);q.move('ruff1',1.9*roll,0,0);q.turn('ear1',0,0,-22*roll)
  q.turn('jaw',-18*yelp-6*roll)
  q.size('eyes',1,1-.88*Math.max(hold(u,0,.05,.12,.2),smooth((u-.5)/.08)))
  q.turn('brush',0,0,keys(u,[0,0],[.06,20,'in'],[.26,18],[.34,0]))
  // The tail is heavier than the fox and arrives a moment later.
  const fall=smooth((u-.36)/.2)
  q.move('heart',-5*roll,0,-2*roll)
  q.move('tail',.8*roll,0,0);q.turn('tail',62*fall,10*fall,-5*hump(u,.4,.56));q.turn('brush',26*fall,4*fall,0);q.turn('plume',4*ring(t,1.36,2,4))
  q.firm(roll,'ear1','ear3','tail','brush','plume','tip','lamp')
  q.land(1,'plume','weight','tip','lamp','ear1','ear3')
 }]
}
