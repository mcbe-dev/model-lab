import {TAU,smooth,hump,hold,drop,bounce,shudder,recoil,sides,quad,diagonal,sink,stride} from '../kit.mjs'
const {sin,cos,PI,max,abs}=Math

export default {
 id:'windup_bear',action:'wind',
 story:'A wind-up bear cub with a brass key in its back. It marches in place to wind itself whenever the key runs down.',
 view:{span:40,center:10,yaw:.5,pitch:.2},size:{width:.7,height:1.2},egg:['#98643e','#fff1bb'],
 build({j,b,legs}){
  b('bronze',0,9,1,10,8,12)
  b('wax',0,8,-5.2,6,5,2)
  b('gold',0,13.2,1,11,1,13)
  legs(j,b,{x:3.5,front:-3,back:5,hip:6,material:'bronze',paw:'ink',width:3,depth:3,pawHeight:2})
  j('head',0,13,-5)
  b('bronze@eyes',0,15,-8.5,8,7,6)
  b('wax',0,13.5,-12,4,3,2)
  b('ink',0,14.5,-13.2,2,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*3.5,18.5,-8,'head')
   b('bronze',s*3.5,19.5,-8,3,3,1)
   b('wax',s*3.5,19.5,-8.6,1,1,1)
  }
  j('key',0,10,8.5)
  b('gold',0,10,8.5,1,1,3)
  for(const s of sides)b('gold',s*2,10,10.5,2,4,1)
  b('gold',0,10,10.5,2,1,1)
  b('jade',0,10,10.5,1,1,1)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.18*(1-cos(TAU*u)),quad)
   q.turn('key',0,0,-360*smooth((u-.1)/.5))
   q.turn('head',2*sin(TAU*u),6*sin(TAU*u-.4),10*hump(u,.68,.84))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*14*hump(u,.7,.78))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:22,length:5,lift:.8})
   q.turn('heart',0,2*sin(TAU*u),5*sin(TAU*u))
   q.turn('head',0,-3*sin(TAU*u),-4*sin(TAU*u-.4))
   q.turn('key',0,0,-360*u)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*4*sin(TAU*2*u-.8))
  }],
  wind:[2.6,(q,u)=>{
   const w=hold(u,.18,.28,.78,.92),turns=smooth(u/.9)
   q.turn('key',0,0,-1080*turns)
   const march=TAU*4*(u-.18)
   for(const s of sides){
    const lift=w*max(0,sin(march+(s<0?0:PI)))
    q.turn('leg'+(s+2)+1,36*lift)
    q.move('leg'+(s+2)+1,0,1.4*lift,0)
   }
   q.move('heart',0,.4*w*abs(sin(march)),0)
   q.turn('heart',0,0,5*w*sin(march))
   q.turn('head',4*w,0,-6*w*sin(march-.5))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*8*w*sin(march-.9))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,6*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,-10*k)
   q.turn('key',0,0,40*k)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*20*k)
  }
 },
 death:[2.2,'The key slows and stops. The toy bear takes one last stiff step and tips over onto its side.',(p,u)=>{
  const step=hold(u,0,.12,.2,.32),tip=drop((u-.3)/.32)
  p.turn('key',0,0,-200*smooth(u/.6))
  p.turn('leg11',30*step)
  p.turn('heart',2*step,0,86*tip-4*bounce(u,.64,.07)+3*shudder(u,.3,2))
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?16:-12)*tip,0,s*4*tip)
  p.turn('head',-8*tip,0,-10*smooth((u-.6)/.3))
  for(const s of sides)p.turn('ear'+(s+2),0,0,s*12*tip)
  p.land()
 }]
}
