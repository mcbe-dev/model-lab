import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {quadruped,limb,keys,ring} from '../rig.mjs'
const {sin,cos,min,max}=Math
const lean=14,rest=30
// The dial leans toward the reader. Gnomon and shadow turn as one hand around its center.
const tell=(q,hour=0)=>{q.turn('dial',-lean);q.turn('gnomon',0,rest+hour)}
// The heavy lids sink over the eyes by the given weight.
const lids=(q,w)=>q.size('lids',1,1+w,1)
const wink=(u,at,length)=>1-(shut(u,at,length)-.12)/.88
// One tick: a short pull back, a snap onto the next hour and a small shiver.
const tick=(t,at)=>t<at-.1?0:t<at?-.12*smooth((t-at+.1)/.1):-.12+1.12*smooth((t-at)/.1)+.16*ring(t,at+.1,6,14)

export default {
 id:'sundial_tortoise',action:'bask',
 story:'A slow archivist whose shell is a working sundial. It turns the gnomon to follow the vault lamps.',
 view:{span:41,center:10.2,yaw:.6,pitch:.28},size:{width:1.2,height:1.1},egg:['#7b966c','#e2a95a'],
 limbs:quadruped,
 springs:{
  tail:{hz:2.4,damp:.4,limit:18},
  head:{hz:2.6,damp:.6,limit:6}
 },
 ramps:{
  sage:'25353c 38514d 55745f 7a976f a6b984 d5dba8',
  shell:'24161f 3f2529 5f3730 84502f b0793f dcae66',
  horn:'6e5142 9c7855 c6a272 e2c796 f3e3bb fff6da'
 },
 surfaces:{
  // Old skin: calm, with a few broad scales and soft edges, so that stacked limbs read as one column.
  skin({x,y,W,H,side,seed,hash}){
   const r=hash(x>>1,(y+(x>>1&1))>>1,seed)
   if(side==='bottom')return r<.3?2:1
   if(side==='top')return r<.2?3:4
   if(y===H-1&&H>3)return 2
   return r<.12?2:r>.9?4:3
  },
  // Folds run around the neck.
  fold({x,y,W,H,side,hash}){
   if(side==='front'||side==='back')return y?2:3
   const k=(side==='left'||side==='right'?x:y)%3
   return side==='bottom'?k?1:2:k?side==='top'?4:3:2
  },
  // One scute on every side of the octagon: dark seams, a raised heart and a lit upper edge.
  scute({x,y,W,H,side}){
   if(side==='top'||side==='bottom')return (side==='top'?3:0)+(x===0||x===W-1?1:0)
   if(W>12)return y?0:1
   const i=min(x,W-1-x),j=min(y,H-1-y)
   if(i===0)return y===0?3:1
   if(y===0)return 5
   if(y===H-1)return 1
   if(i===1||y===H-2)return 2
   return i>1&&y===1?4:3
  },
  // The brass rim carries one jade jewel per side.
  band({x,y,W,H,side}){
   if(side==='top')return x===0||x===W-1||y===0||y===H-1?5:x===2||x===W-3?3:4
   if(side==='bottom')return x<2||x>W-3?2:1
   return y===0?4:x===0||x===W-1?2:y===H-1?1:3
  }
 },
 inks:{h:'54496a',H:'9a90a0'},
 marks:{
  // Twelve hours: long ink bars at the quarters, short bronze ones between them.
  dial:{top:[
   '____...K...____',
   '___.o..K..o.___',
   '__..o..K..o..__',
   '_............._',
   '.oo.........oo.',
   '...............',
   '...............',
   'KKK.........KKK',
   '...............',
   '...............',
   '.oo.........oo.',
   '_............._',
   '__..o..K..o..__',
   '___.o..K..o.___',
   '____...K...____']},
  shade:{top:[
   'hH____',
   'hhhH__',
   'hhhhhH',
   'hhhhhh',
   'hhhH__',
   'hH____',
   '______']},
  fin:{side:[
   '_____2',
   '____22',
   '___221',
   '__2221',
   '_22221',
   '221111']},
  face:{front:[
   '444444444',
   '333333333',
   '333343333',
   '333444333',
   '343333343',
   '113333311',
   '331111133'],
   side:[
   '44444444',
   '33333322',
   '33333322',
   '33332233',
   '34332233',
   '11133333',
   '22222222'],
   top:[
   '333333333',
   '333222333',
   '322222223',
   '322222223',
   '332222233',
   '333222333',
   '333333333',
   '444444444']},
  beak:{front:['b.b','...'],top:['...','...']},
  lid:{front:['444','111'],side:['44','11']},
  nails:{front:['._._.'],top:['._._.'],bottom:['._._.']},
  door:{front:['5555555','2111112','1kkkkk1','1kkkkk1','1kkkkk1','1kkkkk1','1kkkkk1']},
  jewel:{front:['.......','..kJk..','.......'],back:['.......','..kJk..','.......']}
 },
 build({j,b}){
  j('torso',0,6,1)
  b('plain:horn',0,4,1.3,11,2,16)
  b('skin:sage',0,7,1,12,4,14)
  j('shell',0,7,1,'torso')
  // The brass brim is an octagon of straight and turned slabs. Its front stays open for the neck.
  b('band:gold',0,7,1,21,2,9)
  b('band:gold',0,7.25,6.5,9,2,11)
  for(const s of sides)b('band:gold',0,6.75-(s>0?.25:0),1,21,2,9,0,0,s*45)
  // Eight scutes lean inward and close the dome. The front one holds the door for the head.
  for(let i=0;i<8;i++){
   const a=i*TAU/8
   b(i?'scute:shell':'scute:shell@door',-7.3*sin(a),9.7,1-7.3*cos(a),7,7,3,0,28,i*45)
  }
  j('dial',0,14,1,'shell')
  for(let i=0;i<8;i++)b('plate:gold@jewel',8*sin(i*TAU/8),14.25+i%2*.25,1+8*cos(i*TAU/8),7,3,1,0,0,i*45)
  b('plain:ivory@dial',0,15.5,1,15,0,15)
  // A dark throat closes the gap that the tilt opens behind.
  for(let i=0;i<4;i++)b('scute:shell',0,12.5+i*.25,1,13,3,6,0,0,i*45)
  j('gnomon',0,15.5,1,'dial')
  b('plain:ink@shade',3.5,15.8,1,6,0,7)
  j('fin',0,15.5,1,'gnomon')
  b('plain:gold@fin',0,18.8,1.4,0,6,6)
  b('plain:gold',0,19,.7,1,1,9,0,-41)
  b('plain:gold',0,18.2,4.4,1,6,1)
  j('neck',0,7,-6,'torso')
  b('fold:sage',0,8.3,-10.5,5,5,9,0,20)
  j('head',0,9.5,-13,'neck')
  b('skin:sage@face',0,11,-16.75,9,7,8)
  b('plain:horn@beak',0,9.5,-21.25,3,2,2)
  j('jaw',0,8,-19,'head')
  b('plain:sage',0,7.25,-19.5,5,1,3)
  j('eyes',0,11,-20,'head')
  for(const s of sides)b('eye:ink',s*2.5,11.5,-20.6,2,2,1)
  j('lids',0,13.5,-20,'head')
  for(const s of sides)b('plain:sage@lid',s*3.25,13,-20.4,3,2,2,-s*3)
  j('tail',0,6,9,'torso')
  b('skin:sage',0,5.5,11,3,3,4,0,20)
  for(const s of sides)for(const a of sides){
   const z=a<0?-5:7
   limb(j,b,''+(s+2)+(a+2),{hip:[s*6.25,6.25,z],knee:[s*6.25,4.25,z-a],ankle:[s*6.25,2,z],thigh:['skin:sage',5,4,0],shin:['skin:sage',4,4],paw:['skin:sage',5,5]})
   b('plain:horn@nails',s*6.25,.5,z-3.5,5,1,1)
  }
 },
 clips:{
  idle:[4.8,(q,u,t)=>{
   const reach=hold(u,.08,.24,.4,.56),glance=hold(u,.62,.7,.8,.92)
   q.move('shell',0,.2*(1-cos(TAU*2*u)),0)
   // A slow stretch to one side, then a glance up at the ticking hand.
   q.move('neck',0,0,-1.3*reach+.5*glance)
   q.turn('neck',-4*reach+7*glance,15*reach-7*glance)
   q.turn('head',3*reach+5*glance,9*reach-9*glance,3*reach-6*glance)
   lids(q,max(wink(u,.07,2.4),wink(u,.33,2.4),wink(u,.6,2.4),.25*glance))
   q.turn('tail',0,10*hold(u,.42,.47,.5,.56)-8*hold(u,.5,.55,.58,.66))
   tell(q,30*(tick(t,3.2)-tick(t,4.3)))
  }],
  walk:[1.6,(q,u)=>{
   q.walk(u,{gait:'amble',duty:.75,reach:2.9,lift:1.2,toe:16,bob:.25,pitch:.8,roll:2.6,yaw:1.6})
   // The neck slides out while a front foot reaches and draws back under the load.
   const push=sin(TAU*2*u-.5)
   q.move('neck',0,.15*push,-.9*push);q.turn('neck',-2*push,-1.6*cos(TAU*u))
   q.turn('head',2.2*push,2.4*sin(TAU*u),-1.8*cos(TAU*(u-.375)))
   q.turn('tail',4,9*sin(TAU*u))
   lids(q,.15)
   tell(q);q.turn('fin',0,0,1.2*sin(TAU*2*u))
  }],
  bask:[3.2,(q,u,t)=>{
   const dip=hump(u,0,.16),w=keys(u,[.08,0],[.24,1.06,'out'],[.3,1],[.82,1],[.98,0])
   q.move('torso',0,-.8*dip+1.1*w,0);q.turn('torso',-1.5*dip+2.5*w)
   // The hand swings back to sunrise, then walks five hours forward. The face follows the light.
   const back=smooth((u-.08)/.17);let hour=-5*back
   for(let i=0;i<5;i++)hour+=tick(t,1+i*.32)
   const sun=keys(u,[.08,0],[.28,1],[.34,1],[.76,-.35],[.84,-.35],[.98,0])
   q.move('neck',0,0,.8*dip-.9*w)
   q.turn('neck',-3*dip+17*w,14*sun);q.turn('head',-5*dip+13*w,9*sun,4*sun)
   lids(q,hold(u,.16,.28,.84,.93))
   q.turn('tail',-6*dip+12*w)
   tell(q,30*hour);q.turn('fin',0,0,2.5*ring(t,2.4,5,6))
  }],
  // A tortoise answers a blow by pulling its head in.
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   q.move('torso',0,-.9*k,.9*k);q.turn('torso',2.5*k,0,3.5*k)
   q.move('neck',0,-.4*k,4*k);q.turn('neck',-6*k);q.turn('head',4*k,-5*k)
   lids(q,hold(u,0,.1,.6,.9))
   q.turn('tail',-14*k)
   tell(q,-7*k)
  }]
 },
 death:[2.4,'Head and legs shoot into the shell and it drops onto the floor with a knock. The gnomon tips over, then the head slides out and comes to rest.',(q,u,t)=>{
  const flinch=hump(u,0,.1),tuck=smooth((u-.04)/.12),duck=smooth((u-.03)/.08),drop=smooth((u-.17)/.1),slump=smooth((u-.62)/.24)
  const tip=keys(u,[.4,0],[.54,1,'in'],[1,1])
  q.move('torso',0,.5*flinch,0)
  q.turn('neck',8*flinch-19*duck-3*slump);q.move('neck',0,-.6*tuck-.4*slump,9*tuck-4.5*slump)
  q.turn('head',10*flinch+17*tuck+4*slump,0,5*slump)
  lids(q,max(hold(u,.02,.06,.4,.5)*.8,slump))
  q.limp(tuck)
  for(const s of sides)for(const a of sides){const k=''+(s+2)+(a+2),f=1-.45*tuck;q.size('leg'+k,f,f,f);q.move('leg'+k,-.8*s*tuck,.2*tuck,-.8*a*tuck)}
  // The shell knocks on the floor and rocks out on its rim.
  q.turn('heart',2.2*ring(t,.66,1.7,2.6),0,5*ring(t,.66,1.7,2.6))
  q.turn('tail',-16*tuck)
  q.turn('fin',0,0,74*tip-9*bounce(u,.6,.05)-3*bounce(u,.7,.04))
  tell(q)
  q.land(drop)
 }]
}
