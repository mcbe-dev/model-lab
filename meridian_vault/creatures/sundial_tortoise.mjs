import {TAU,smooth,hump,hold,bounce,shudder,recoil,sides,quad,diagonal,sink,stride} from '../kit.mjs'
const {sin,cos}=Math

export default {
 id:'sundial_tortoise',action:'bask',
 story:'A slow archivist whose shell is a working sundial. It turns the gnomon to follow the vault lamps.',
 view:{span:42,center:9,yaw:.5,pitch:.3},size:{width:1.1,height:.9},egg:['#6d4a32','#9fd8c8'],
 build({j,b,legs}){
  b('ink',0,4,0,15,1,17)
  b('bronze',0,5.5,0,14,3,16)
  b('gold',0,8,0,12,2,14)
  b('bronze',0,10,0,10,2,12)
  b('azure',0,11.5,0,9,1,9)
  for(const s of sides)b('teal',s*6,8,-6.6,1,1,1)
  legs(j,b,{x:5.5,front:-5,back:5,hip:4,material:'ivory',paw:'bronze',width:4,depth:4,pawHeight:1})
  j('head',0,5,-7)
  b('ivory@eyes',0,6,-10.5,5,4,5)
  b('ivory',0,4.5,-8,3,3,4)
  j('tail',0,4,8)
  b('ivory',0,3.5,9.5,2,2,3,0,-15)
  j('gnomon',0,12,0)
  b('gold',0,14,.5,1,4,5,0,40)
  b('jade',0,16.5,-1.5,1,1,1)
 },
 clips:{
  idle:[3.6,(q,u)=>{
   sink(q,.12*(1-cos(TAU*u)),quad)
   const peek=hold(u,.1,.25,.55,.7)
   q.move('head',0,0,-1.2*peek)
   q.turn('head',4*peek+10*hump(u,.36,.5),10*sin(TAU*u)*peek)
   q.turn('tail',0,12*sin(TAU*3*u)*hump(u,.72,.95))
   q.turn('gnomon',0,6*sin(TAU*u-.8))
  }],
  walk:[1.6,(q,u)=>{
   stride(q,u,diagonal,{swing:16,length:4,lift:.7})
   q.turn('heart',0,0,2*sin(TAU*u))
   q.move('head',0,0,-.6*sin(TAU*2*u))
   q.turn('head',0,5*sin(TAU*u+.5))
   q.turn('tail',0,10*sin(TAU*u-1))
   q.turn('gnomon',0,4*sin(TAU*u-1.4))
  }],
  bask:[2.6,(q,u)=>{
   const tuck=hold(u,0,.12,.62,.78),out=hold(u,.62,.78,.86,1),tilt=hold(u,.12,.3,.7,.9)
   q.move('head',0,-.6*tuck,2.6*tuck-1.6*out)
   q.turn('head',-8*tuck+14*out)
   q.turn('heart',3*tilt,0,7*tilt)
   q.move('heart',0,.35*tilt,0)
   for(const s of sides)for(const a of sides)q.move('leg'+(s+2)+(a+2),0,-.35*tilt-s*.55*tilt,0)
   q.turn('gnomon',0,-90*hold(u,.18,.5,.66,.9))
   q.turn('tail',0,8*sin(TAU*2*u)*tilt)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,3*k)
   q.move('head',0,0,2*k)
   q.turn('head',-10*k)
   q.turn('gnomon',0,14*k)
  }
 },
 death:[2.2,'The head and legs pull into the shell, the shell drops onto the floor and the gnomon tips over.',(p,u)=>{
  const tuck=smooth(u/.3),drop=smooth((u-.25)/.2),tip=smooth((u-.45)/.25)
  p.move('head',0,-.5*tuck,3*tuck)
  p.turn('head',-12*tuck)
  for(const s of sides)for(const a of sides)p.move('leg'+(s+2)+(a+2),-s*1.2*tuck,2.4*tuck,-a*1*tuck)
  p.move('tail',0,.5*tuck,-2*tuck)
  p.turn('heart',3*shudder(u,.6,4)*drop,0,4*shudder(u,.7,3,1)*drop)
  p.turn('gnomon',-10*tip,0,70*tip-8*bounce(u,.72,.07))
  p.land()
 }]
}
