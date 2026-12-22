import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,diagonal,sink,stride,brace} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'orrery_hound',action:'howl',
 story:'The vault hound carries a tiny planet on its tail and howls whenever a star returns to its chart.',
 view:{span:44,center:13,yaw:.5,pitch:.18},size:{width:.7,height:1.3},egg:['#7f5236','#f2d38a'],
 build({j,b,legs}){
  b('bronze',0,10,1,8,8,12)
  b('ivory',0,6.5,0,6,2,9)
  b('gold',0,13,-5,9,3,3)
  b('jade',0,11.5,-6.6,2,2,1,45)
  legs(j,b,{x:2.5,front:-3,back:5,hip:6.5,material:'bronze',paw:'ivory'})
  j('head',0,13,-6)
  b('bronze@eyes',0,16,-9,8,7,7)
  b('ivory',0,14,-14,4,3,4)
  b('ink',0,15.5,-16,2,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*3.5,18.5,-9,'head')
   b('gold',s*5.5,17,-9,2,6,4,s*24)
   b('teal',s*5.8,16.5,-11.2,1,3,1,s*24)
  }
  j('tail',0,13,6.5)
  b('bronze',0,15,9,2,2,6,0,35)
  b('ivory',0,17,11.5,2,2,2,0,35)
  j('orb',0,20.5,12,'tail')
  b('jade',0,20.5,12,3,3,3)
  b('gold',0,20.5,12,6,1,6)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.18*(1-cos(TAU*u)),quad)
   q.turn('head',2*sin(TAU*2*u),8*sin(TAU*u),14*hump(u,.48,.72))
   for(const s of sides)q.turn('ear'+(s+2),-6*hump(u,.26,.36),0,s*(4*sin(TAU*u-.6)+10*hump(u,.5,.74)))
   q.turn('tail',4*sin(TAU*u-.4),18*sin(TAU*6*u)*hump(u,.05,.4))
   q.turn('orb',0,360*u)
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:24,length:6.5,lift:1})
   q.turn('heart',1.5*sin(TAU*2*u))
   q.turn('head',-3*sin(TAU*2*u+.6),4*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),-8-6*sin(TAU*2*u-.4))
   q.turn('tail',6,16*sin(TAU*2*u-.8))
   q.turn('orb',0,360*u)
  }],
  howl:[2.4,(q,u)=>{
   const w=hold(u,0,.2,.78,.96)
   q.turn('heart',8*w);q.move('heart',0,.9*w,0)
   brace(q,8*w,[['leg11',-3],['leg31',-3],['leg13',5],['leg33',5]],1)
   q.turn('head',42*w,3*sin(TAU*14*u)*hump(u,.25,.75))
   for(const s of sides)q.turn('ear'+(s+2),-34*w,0,-s*10*w)
   q.turn('tail',10*w,10*sin(TAU*8*u)*w)
   q.turn('orb',0,720*smooth(u))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,-12*k)
   for(const s of sides)q.turn('ear'+(s+2),-22*k)
   q.turn('tail',-20*k)
  }
 },
 death:[2.2,'The hound yelps, its forelegs fold and it rolls onto its flank. The tail planet swings once and comes to rest.',(p,u)=>{
  const yelp=hold(u,0,.1,.16,.3),kneel=smooth((u-.16)/.24),roll=smooth((u-.36)/.32)
  p.turn('heart',6*yelp-10*kneel*(1-roll)+4*roll,0,82*roll-4*bounce(u,.7,.07))
  p.turn('head',18*yelp-14*smooth((u-.55)/.3),0,-16*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-20*yelp+10*roll,0,s*12*roll)
  for(const s of sides)for(const a of sides){
   const front=a<0
   p.turn('leg'+(s+2)+(a+2),front?-40*kneel*(1-roll)+16*roll:12*kneel*(1-roll)-10*roll,0,s*8*roll)
  }
  p.turn('tail',-24*roll,0,18*sin(2*PI*1.5*u)*(1-smooth(u/.8)))
  p.turn('orb',0,200*smooth(u/.7))
  p.land()
 }]
}
