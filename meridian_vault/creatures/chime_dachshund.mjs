import {TAU,smooth,hump,hold,bounce,shudder,recoil,sides,quad,diagonal,sink,stride} from '../kit.mjs'
const {sin,cos}=Math

export default {
 id:'chime_dachshund',action:'ring',
 story:'A long dachshund with three brass bells on a rail along its back. It shakes them to call the archivists.',
 view:{span:40,center:7,yaw:.5,pitch:.2},size:{width:.6,height:.9},egg:['#2b243b','#e2a95a'],
 build({j,b,legs}){
  b('ink',0,7,1,6,5,18)
  b('wax',0,4.5,1,4,1,14)
  legs(j,b,{x:2,front:-6,back:8,hip:4,material:'ink',paw:'wax',width:2,depth:2,pawHeight:1})
  j('head',0,8,-8)
  b('ink@eyes',0,9.5,-11,6,5,5)
  b('wax',0,8,-15,3,2,4)
  b('ink',0,8.5,-17.5,1,1,1)
  b('gold',0,11,-11,4,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*3,11,-11,'head')
   b('bronze',s*3.5,8.5,-11,1,5,3)
  }
  j('tail',0,8,10)
  b('ink',0,9,12.5,1,1,5,0,25)
  b('wax',0,10,14.5,1,1,1,0,25)
  for(const z of [-6,8])b('bronze',0,11.5,z,1,4,1)
  b('gold',0,14,1,1,1,16)
  for(let i=0;i<3;i++){
   const z=-3+i*4
   j('bell'+i,0,13.5,z)
   b('gold',0,12,z,2,2,2)
   b('jade',0,10.5,z,1,1,1)
  }
 },
 clips:{
  idle:[3.6,(q,u)=>{
   sink(q,.12*(1-cos(TAU*u)),quad)
   const sniff=hump(u,.2,.26)+hump(u,.3,.36),shake=hump(u,.7,.86)
   q.turn('head',4*sniff-3*sin(TAU*u),8*sin(TAU*u-.3)+14*sin(TAU*10*u)*shake)
   q.turn('heart',0,0,5*sin(TAU*10*u-.4)*shake)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*(4*sin(TAU*u-1)+18*sin(TAU*10*u-1)*shake))
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,4*sin(TAU*u-i*.6)+24*sin(TAU*10*u-1.2-i*.4)*shake)
   q.turn('tail',0,10*sin(TAU*2*u-.8))
  }],
  walk:[.6,(q,u)=>{
   stride(q,u,diagonal,{swing:30,length:3,lift:.6})
   q.turn('heart',0,0,2.5*sin(TAU*u))
   q.turn('head',-2*sin(TAU*2*u+.6),4*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),-6*sin(TAU*2*u-.8),0,s*6*sin(TAU*2*u-1))
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,-12*sin(TAU*u-1-i*.4))
   q.turn('tail',4,14*sin(TAU*u-.9))
  }],
  ring:[2.4,(q,u)=>{
   const w=hold(u,.1,.22,.64,.8),wind=hump(u,0,.18)
   sink(q,.5*wind,quad)
   q.turn('heart',-3*wind,0,9*sin(TAU*7*u)*w)
   q.turn('head',-6*wind+4*w,24*sin(TAU*7*u-.3)*w)
   for(const s of sides)q.turn('ear'+(s+2),-10*w,0,s*(36*sin(TAU*7*u-.9)*w+10*w))
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,40*sin(TAU*7*u-1.4-i*.5)*hold(u,.14,.26,.76,.96))
   q.turn('tail',0,18*sin(TAU*7*u-1.2)*w)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,-6*k);q.move('heart',0,0,1.4*k)
   q.turn('head',12*k,10*k)
   for(const s of sides)q.turn('ear'+(s+2),-20*k,0,s*14*k)
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,-30*k)
  }
 },
 death:[2.2,'The bells jangle once more. The long dog lies down on its side and the bells fall still.',(p,u)=>{
  const jolt=hold(u,0,.1,.16,.3),lie=smooth((u-.25)/.35),fold=smooth((u-.18)/.3)
  p.turn('heart',-4*fold*(1-lie),0,82*lie-4*bounce(u,.68,.07))
  p.turn('head',10*jolt-12*smooth((u-.55)/.3),0,-16*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-12*jolt,0,s*16*lie)
  for(let i=0;i<3;i++)p.turn('bell'+i,0,0,30*shudder(u,.8,3,i)-60*lie)
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?-20:16)*fold*(1-lie)+(a<0?14:-10)*lie,0,s*6*lie)
  p.turn('tail',-10*lie,20*lie)
  p.land()
 }]
}
