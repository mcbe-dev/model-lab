import {TAU,smooth,hump,hold,drop,bounce,recoil,sides,quad,diagonal,sink,stride} from '../kit.mjs'
const {sin,cos}=Math

export default {
 id:'bookend_bulldog',action:'brace',
 story:'A stout bulldog with a brass bookend jaw. It braces against the end of a shelf so no volume falls.',
 view:{span:40,center:12,yaw:.5,pitch:.2},size:{width:.8,height:1.1},egg:['#f0d89c','#865134'],
 build({j,b,legs}){
  b('wax',0,9,1,12,8,12)
  b('ivory',0,8,-5.2,8,6,2)
  b('ivory',0,5,1,8,1,9)
  b('gold',0,13.2,-3,13,1,3)
  legs(j,b,{x:4.5,front:-3,back:5,hip:6,material:'wax',paw:'ivory',width:3,depth:3,pawHeight:2})
  j('head',0,12,-5)
  b('wax@eyes',0,14,-8.5,10,7,6)
  b('ivory',0,12.5,-12,6,3,2)
  b('ink',0,13.5,-13.2,2,1,1)
  b('bronze',0,17,-11.6,6,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*4,17,-8,'head')
   b('bronze',s*4.5,18,-8,2,2,2,s*20)
  }
  j('jaw',0,11,-7,'head')
  b('gold',0,10.5,-10.5,8,2,5)
  for(const s of sides)b('ivory',s*2.5,12,-12.5,1,1,1)
  j('tail',0,12,7)
  b('wax',0,13,7.5,2,2,2,0,30)
 },
 clips:{
  idle:[3.6,(q,u)=>{
   const pant=hump(u,.18,.62)
   sink(q,.18*(1-cos(TAU*u))+.12*pant*(1-cos(TAU*8*u)),quad)
   q.turn('jaw',-7*pant*(1-cos(TAU*8*u))/2)
   q.turn('head',2*sin(TAU*u),9*sin(TAU*u-.4)*(1-pant))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*10*hump(u,.7,.78))
   q.turn('tail',0,22*sin(TAU*12*u)*hump(u,.76,.94))
  }],
  walk:[1,(q,u)=>{
   stride(q,u,diagonal,{swing:20,length:5.5,lift:.8})
   q.turn('heart',0,3*sin(TAU*u),4*sin(TAU*u))
   q.turn('head',-2*sin(TAU*2*u+.6),-5*sin(TAU*u))
   q.turn('jaw',-3-2*sin(TAU*2*u-.5))
   q.turn('tail',0,16*sin(TAU*2*u-.7))
  }],
  brace:[2.6,(q,u)=>{
   const w=hold(u,0,.16,.8,.96),snap=hump(u,.34,.46)+hump(u,.52,.64)
   sink(q,1.4*w,quad)
   for(const s of sides)for(const a of sides)q.move('leg'+(s+2)+(a+2),s*.3*w,0,0)
   q.turn('heart',-4*w,0,1.5*sin(TAU*9*u)*snap)
   q.turn('head',-10*w+6*snap,4*sin(TAU*2*u)*w)
   q.turn('jaw',-30*snap)
   for(const s of sides)q.turn('ear'+(s+2),0,0,-s*14*w)
   q.turn('tail',0,0,10*w)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,4*k);q.move('heart',0,0,1*k)
   q.turn('head',10*k,-10*k)
   q.turn('jaw',-18*k)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*20*k)
  }
 },
 death:[2.2,'The bulldog huffs, its legs splay out and it flops onto its belly with its jaw on the floor.',(p,u)=>{
  const huff=hold(u,0,.1,.18,.32),splay=drop((u-.2)/.3)
  p.turn('jaw',-24*huff-10*smooth((u-.5)/.2))
  p.turn('heart',4*huff-3*splay+2*bounce(u,.52,.06))
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?-78:78)*splay,0,s*10*splay)
  p.turn('head',10*huff-16*smooth((u-.45)/.3),0,8*smooth((u-.6)/.3))
  for(const s of sides)p.turn('ear'+(s+2),0,0,s*16*splay)
  p.land()
 }]
}
