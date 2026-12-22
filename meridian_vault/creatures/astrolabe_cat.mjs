import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,diagonal,sink,stride,sit,flank} from '../kit.mjs'
const {sin,cos}=Math

export default {
 id:'astrolabe_cat',action:'bat',
 story:'A pale vault cat that hangs a brass astrolabe ring from its tail. It bats the ring to set the stars turning.',
 view:{span:44,center:10,yaw:.5,pitch:.2},size:{width:.6,height:1.1},egg:['#ece0bc','#1e192e'],
 build({j,b,legs}){
  b('ivory',0,9,1,6,6,12)
  b('wax',0,6.5,0,4,1,10)
  legs(j,b,{x:2,front:-3.5,back:5,hip:7,material:'ivory',paw:'ink',width:2,depth:2,pawHeight:2})
  j('head',0,12,-5)
  b('ivory@eyes',0,14,-8,7,6,6)
  b('ink',0,12.5,-11.5,3,2,2)
  b('wax',0,12,-12.6,1,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,16.5,-8,'head')
   b('ink',s*2.5,18,-8,2,3,2,-s*10)
  }
  j('tail',0,11,6.5)
  b('ivory',0,14,7.5,2,7,2,0,-10)
  j('tail_tip',0,17.5,8,'tail')
  b('ink',0,19,7,2,3,2,0,30)
  b('gold',0,20.5,5.2,1,1,2)
  j('ring',0,20,4.5,'tail_tip')
  b('gold',0,20.5,4,5,1,1)
  b('gold',0,16.5,4,5,1,1)
  for(const s of sides)b('gold',s*2,18.5,4,1,3,1)
  b('jade',0,18.5,4,1,1,1)
 },
 clips:{
  idle:[3.6,(q,u)=>{
   sink(q,.14*(1-cos(TAU*u)),quad)
   q.turn('head',2*sin(TAU*u),12*hold(u,.1,.2,.4,.5)-6*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*16*hump(u,s<0?.62:.66,s<0?.68:.72))
   q.turn('tail',0,8*sin(TAU*u),6*sin(TAU*u-.4))
   q.turn('tail_tip',10*sin(TAU*u-1.2),0,10*sin(TAU*u-1.4))
   q.turn('ring',0,90*sin(TAU*u-1.8),6*sin(TAU*2*u))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:24,length:6,lift:.9})
   q.turn('heart',1.5*sin(TAU*2*u))
   q.turn('head',-2*sin(TAU*2*u+.6),3*sin(TAU*u))
   q.turn('tail',-4,10*sin(TAU*u-.6))
   q.turn('tail_tip',8*sin(TAU*2*u-1.2),0,8*sin(TAU*u-1.4))
   q.turn('ring',8*sin(TAU*2*u-1.8),20*sin(TAU*u-2))
  }],
  bat:[2.6,(q,u)=>{
   const w=hold(u,0,.14,.84,.98)
   sit(q,w,{pitch:14,lift:.3,front:['leg11','leg31'],back:['leg13','leg33']})
   const swipe=hump(u,.3,.42)+hump(u,.5,.62)
   q.turn('leg31',70*hold(u,.24,.32,.64,.74)+20*swipe,0,-20*swipe)
   q.move('leg31',0,1.2*hold(u,.24,.32,.64,.74),0)
   q.turn('head',-8*w+18*hold(u,.18,.28,.66,.76),-14*hold(u,.18,.28,.66,.76))
   for(const s of sides)q.turn('ear'+(s+2),-12*hold(u,.2,.3,.66,.76))
   q.turn('tail',-14*w,0,6*sin(TAU*3*u)*w)
   q.turn('tail_tip',-16*w)
   q.turn('ring',0,720*smooth((u-.36)/.5),18*swipe)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,-5*k);q.move('heart',0,.4*k,1.2*k)
   q.turn('head',10*k,12*k)
   for(const s of sides)q.turn('ear'+(s+2),-26*k)
   q.turn('tail',20*k);q.turn('tail_tip',16*k)
   q.turn('ring',0,40*k)
  }
 },
 death:[2.2,'The cat stiffens, settles onto its side and curls its tail around the still astrolabe ring.',(p,u)=>{
  const stiff=hold(u,0,.1,.16,.3),kneel=smooth((u-.14)/.24),roll=flank(p,u,{start:.34,kneel})
  p.turn('heart',4*stiff-6*kneel*(1-roll),0,80*roll-4*bounce(u,.7,.07))
  p.turn('head',12*stiff-12*smooth((u-.55)/.3),0,-14*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-20*stiff+8*roll)
  p.turn('tail',-30*smooth((u-.4)/.3),40*smooth((u-.45)/.35))
  p.turn('tail_tip',-30*smooth((u-.5)/.3))
  p.turn('ring',0,160*smooth(u/.7))
  p.land()
 }]
}
