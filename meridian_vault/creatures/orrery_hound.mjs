import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {quadruped,fourLegs,keys,ring} from '../rig.mjs'
const {sin,cos}=Math
// The planet spins one way while its ring drifts the other way on a tilted axis.
const orbit=(q,turns)=>{q.turn('orb',0,360*turns);q.turn('ring',0,-360*turns,16)}

export default {
 id:'orrery_hound',action:'howl',
 story:'The vault hound carries a tiny planet on its tail and howls whenever a star returns to its chart.',
 view:{span:38,center:12.5,yaw:.66,pitch:.22},size:{width:.8,height:1.3},egg:['#b57c42','#243249'],
 limbs:quadruped,
 springs:{
  ear1:{hz:2.4,damp:.32,limit:34,guard:[1,0,0]},ear3:{hz:2.4,damp:.32,limit:34,guard:[-1,0,0]},
  lobe1:{hz:2,damp:.28,limit:30,guard:[1,0,0]},lobe3:{hz:2,damp:.28,limit:30,guard:[-1,0,0]},
  tail:{hz:3,damp:.45,limit:16},brush:{hz:2.6,damp:.4,limit:18},orb:{hz:1.6,damp:.5,limit:24,hang:.8,tip:[0,27,10.5]},tag:{hz:3,damp:.18,limit:40,hang:.7}
 },
 marks:{
  face:{front:[
   '....i....',
   '...iii...',
   '.55iii55.',
   '...iii...',
   '...iii...',
   '..iiiii..',
   '..iiiii..',
   '-.iiiii.-']},
  muzzle:{front:['.....','.....','-.o.-'],side:['....','....','.---']},
  chart:{side:[
   '......',
   '.w..J.',
   '..qq..',
   '.J..w.',
   'GyGGyG'],
   top:[
   'GyGGyGGyG',
   '.........',
   '..w...J..',
   '...qJq...',
   '..J...w..',
   'GyGGyGGyG']}
 },
 build({j,b}){
  j('torso',0,10,3)
  b('fur:fawn',0,10.5,-3,8,8,7)
  b('fur:fawn',0,10.5,4,7,7,8)
  b('fur:cream',0,9,-6,6,5,2)
  b('cloth:robe@chart',0,12.5,1.5,9,5,6)
  b('plate:gold',0,12.5,-5.5,7,2,4)
  j('tag',0,11.5,-7.5,'torso')
  b('jade',0,10,-7.5,2,2,1,45)
  j('head',0,13,-6,'torso')
  b('fur:fawn@face',0,16.5,-9.5,9,8,8)
  b('fur:cream@muzzle',0,14,-15,5,3,4)
  b('plain:ink',0,15,-16.8,3,2,1)
  j('jaw',0,13,-13,'head')
  b('fur:cream',0,12,-14.5,4,1,4)
  j('eyes',0,16.5,-13.3,'head')
  for(const s of sides)b('eye:ink',s*2.5,16.5,-13.3,2,2,1)
  for(const s of sides){
   j('ear'+(s+2),s*4.5,20,-9,'head')
   b('fur:umber',s*5.3,17.5,-9,2,6,5)
   j('lobe'+(s+2),s*5.3,15,-9,'ear'+(s+2))
   b('fur:umber',s*5.3,13.5,-9,2,4,4)
  }
  j('tail',0,13,7,'torso')
  b('fur:fawn',0,14.4,8.3,3,3,5,0,-40)
  j('brush',0,15.8,9.6,'tail')
  b('fur:cream',0,18,10.4,3,5,3,0,-12)
  j('orb',0,23,10.5,'brush')
  b('globe:teal',0,23,10.5,4,4,4)
  j('ring',0,23,10.5,'orb')
  for(let i=0;i<8;i++)b('plate:gold',4.4*sin(i*TAU/8),23,10.5+4.4*cos(i*TAU/8),4,1,1,0,0,i*45)
  fourLegs(j,b,{x:2.75,front:-4.5,back:6,hip:8,knee:5,thigh:['fur:fawn',3,4],shin:['fur:fawn',3,3],paw:['fur:cream',4,4]})
 },
 clips:{
  idle:[4,(q,u)=>{
   q.move('torso',0,-.18*(1-cos(TAU*2*u)),0)
   q.turn('head',keys(u,[0,0],[.12,3],[.3,3],[.42,-2],[.6,-2],[.72,0],[1,0]),keys(u,[0,0],[.12,16],[.32,16],[.44,-12],[.6,-12],[.72,0],[1,0]),14*hold(u,.66,.72,.82,.9))
   q.size('eyes',1,shut(u,.1,4)*shut(u,.44,4)*shut(u,.93,4))
   q.turn('tail',3*sin(TAU*u),14*sin(TAU*8*u)*hold(u,.64,.7,.8,.9))
   orbit(q,u)
  }],
  walk:[.5,(q,u)=>{
   q.walk(u,{gait:'trot',duty:.52,reach:3,lift:1.8,toe:24,bob:.4,pitch:1.2,roll:1.4,yaw:1.5})
   q.turn('head',-2*sin(TAU*2*u-.7),1.5*sin(TAU*u))
   q.turn('tail',6,9*sin(TAU*u))
   orbit(q,u)
  }],
  howl:[2.6,(q,u)=>{
   const w=hold(u,.12,.33,.76,.93),dip=hump(u,0,.22)
   q.turn('torso',-5*dip+8*w);q.move('torso',0,-1*dip+.2*w,.6*dip)
   q.turn('head',-16*dip+46*w+1.6*sin(TAU*16*u)*hold(u,.3,.36,.68,.76),0)
   q.turn('jaw',-30*hold(u,.24,.34,.7,.8))
   q.size('eyes',1,1-.88*hold(u,.2,.28,.74,.84))
   q.turn('tail',12*w-10*dip,6*sin(TAU*6*u)*w)
   orbit(q,2*smooth(u))
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   q.move('torso',0,-1.1*k,1.5*k);q.turn('torso',5*k,0,4*k)
   q.turn('head',12*k,-16*k,6*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   q.turn('tail',-22*k)
   orbit(q,0)
  }]
 },
 death:[2.4,'The hound yelps, its knees give way and it rolls onto its flank. The tail planet winds down beside it.',(q,u)=>{
  const yelp=hold(u,0,.07,.12,.24),kneel=smooth((u-.12)/.15),roll=smooth((u-.27)/.22),rest=smooth((u-.46)/.2)
  const mix=(a,b)=>a*kneel*(1-roll)+b*roll
  q.turn('torso',7*yelp-8*kneel*(1-roll));q.move('torso',0,-1.4*kneel*(1-roll),0)
  q.turn('heart',0,0,90*roll-5*bounce(u,.55,.05))
  // The head is wider than the body, so the neck lifts it to let the flank reach the floor.
  q.turn('head',20*yelp-12*rest,0,5*bounce(u,.57,.06));q.move('head',2.2*roll,0,0)
  q.turn('jaw',-16*yelp-7*rest)
  q.size('eyes',1,1-.88*Math.max(hold(u,0,.05,.12,.2),smooth((u-.5)/.08)))
  q.limp(smooth((u-.23)/.06))
  q.firm(roll,'ear1','lobe1','ear3','lobe3','tail','brush','orb')
  // The lower legs reach out and the upper ones fold back over the gap between them.
  for(const s of sides){
   const low=s<0
   q.turn('leg'+(s+2)+1,mix(-50,low?20:-20),0,(low?5:-17)*roll);q.turn('shin'+(s+2)+1,mix(98,low?14:26));q.turn('paw'+(s+2)+1,mix(-44,-14))
   q.turn('leg'+(s+2)+3,mix(36,low?-22:18),0,(low?5:-17)*roll);q.turn('shin'+(s+2)+3,mix(-70,low?-12:-30));q.turn('paw'+(s+2)+3,mix(34,10))
  }
  // The planet settles beside the rump without lifting it.
  q.turn('tail',-26*roll,10*roll,-10*roll+3*ring(2.4*u,1.3,2,3))
  orbit(q,.6*smooth(u/.8))
  q.land(1,'orb','ring')
 }]
}
