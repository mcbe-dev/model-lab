import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,diagonal,sink,stride,sit,flank} from '../kit.mjs'
const {sin,cos}=Math

export default {
 id:'sextant_corgi',action:'sight',
 story:'A low corgi that carries a brass sextant on its saddle. It sits back and sights the lamps to tell the hour.',
 view:{span:40,center:9,yaw:.5,pitch:.2},size:{width:.7,height:1},egg:['#c8692f','#fff4d5'],
 build({j,b,legs}){
  b('copper',0,8,1,8,6,14)
  b('ivory',0,5.5,0,6,1,11)
  b('ivory',0,8,-5.5,6,4,2)
  legs(j,b,{x:2.5,front:-4,back:6,hip:5,material:'copper',paw:'ivory',width:2,depth:2,pawHeight:2})
  j('head',0,10,-6)
  b('copper@eyes',0,12.5,-9,8,6,6)
  b('ivory',0,10.5,-13,4,3,3)
  b('ink',0,11.5,-14.6,2,1,1)
  b('ivory',0,15,-12.1,2,2,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,15.5,-9,'head')
   b('copper',s*3,17.5,-9,3,4,2,-s*12)
   b('wax',s*3,17.5,-10.1,1,2,1,-s*12)
  }
  j('tail',0,9,8)
  b('ivory',0,10,8.5,3,3,2,0,20)
  j('sextant',0,11,2)
  b('bronze',0,11.5,2,6,1,6)
  b('gold',0,14,2,1,4,1)
  b('bronze',0,16.5,2,7,1,2)
  for(const s of sides)b('gold',s*3,16,2,1,2,1,s*30)
  j('index',0,15.5,2,'sextant')
  b('gold',0,18,1,1,5,1)
  b('jade',0,20.5,1,2,2,2)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.16*(1-cos(TAU*u)),quad)
   q.turn('head',2*sin(TAU*2*u),10*sin(TAU*u),12*hump(u,.5,.7))
   for(const s of sides)q.turn('ear'+(s+2),-8*hump(u,.28,.36)*(s<0?1:.5),0,s*3*sin(TAU*u-.7))
   q.turn('tail',0,24*sin(TAU*8*u)*hump(u,.08,.36))
   q.turn('index',0,0,10*sin(TAU*u-1.1))
  }],
  walk:[.7,(q,u)=>{
   stride(q,u,diagonal,{swing:28,length:4,lift:.8})
   q.turn('heart',1.5*sin(TAU*2*u),0,2*sin(TAU*u))
   q.turn('head',-3*sin(TAU*2*u+.6),4*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),-10-5*sin(TAU*2*u-.5))
   q.turn('tail',0,20*sin(TAU*2*u-.8))
   q.turn('index',0,0,8*sin(TAU*u-1.4))
  }],
  sight:[2.6,(q,u)=>{
   const w=hold(u,0,.16,.82,.98),aim=hold(u,.2,.36,.66,.8)
   sit(q,w,{pitch:16,lift:.4,front:['leg11','leg31'],back:['leg13','leg33']})
   q.turn('head',26*w-4*aim,10*sin(TAU*2*u)*aim)
   for(const s of sides)q.turn('ear'+(s+2),6*w)
   q.turn('index',0,0,-38*aim+6*hump(u,.68,.76))
   q.turn('sextant',-10*w)
   q.turn('tail',0,26*sin(TAU*6*u)*hump(u,.78,.98))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,-12*k)
   for(const s of sides)q.turn('ear'+(s+2),-24*k)
   q.turn('index',0,0,24*k)
  }
 },
 death:[2.2,'The corgi yelps, its short legs fold and it rolls onto its side. The sextant arm swings shut.',(p,u)=>{
  const yelp=hold(u,0,.1,.16,.3),kneel=smooth((u-.14)/.22),roll=flank(p,u,{start:.32,kneel})
  p.turn('heart',6*yelp-8*kneel*(1-roll),0,82*roll-4*bounce(u,.68,.07))
  p.turn('head',16*yelp-12*smooth((u-.55)/.3),0,-16*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-18*yelp+8*roll)
  p.turn('index',0,0,30*yelp-10*smooth((u-.3)/.3)+6*bounce(u,.62,.06))
  p.land()
 }]
}
