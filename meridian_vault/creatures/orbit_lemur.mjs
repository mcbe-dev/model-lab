import {TAU,smooth,hump,hold,bounce,shudder,recoil,sides,quad,diagonal,sink,stride,sit,flank} from '../kit.mjs'
const {sin,cos}=Math

export default {
 id:'orbit_lemur',action:'salute',
 story:'A grey lemur whose tail carries three brass orbit rings. It sits up to greet the morning lamps with its arms open.',
 view:{span:44,center:11,yaw:.5,pitch:.2},size:{width:.6,height:1.3},egg:['#aaa987','#e2a95a'],
 build({j,b,legs}){
  b('ivory',0,9,1,6,6,11)
  b('wax',0,6.5,0,4,1,9)
  legs(j,b,{x:2,front:-3.5,back:4.5,hip:7,material:'ivory',paw:'ink',width:2,depth:2,pawHeight:2})
  j('head',0,12,-5)
  b('ivory@eyes',0,13.5,-7.5,6,5,5)
  b('ink',0,12,-11,2,2,3)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,16,-7,'head')
   b('ivory',s*3,16.5,-7,2,2,1)
  }
  j('tail',0,11,6)
  b('ink',0,15,7.5,2,9,2)
  j('rings',0,15,7.5,'tail')
  for(const y of [12,15,18])b('gold',0,y,7.5,4,1,4)
  j('tail_tip',0,19.5,7.5,'tail')
  b('ink',0,21.5,7,2,4,2,0,-15)
  b('ivory',0,23.7,6.5,2,1,2,0,-15)
 },
 clips:{
  idle:[3.6,(q,u)=>{
   sink(q,.16*(1-cos(TAU*u)),quad)
   q.turn('head',3*sin(TAU*2*u),14*sin(TAU*u-.3),8*hump(u,.6,.74))
   q.turn('tail',0,0,5*sin(TAU*u-.5))
   q.turn('tail_tip',-30*hump(u,.78,.96),0,8*sin(TAU*u-1.2))
   q.turn('rings',0,360*u)
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:24,length:6,lift:1})
   q.turn('heart',2*sin(TAU*2*u))
   q.turn('head',-3*sin(TAU*2*u+.6),4*sin(TAU*u))
   q.turn('tail',-6,0,6*sin(TAU*u-.7))
   q.turn('tail_tip',-10+6*sin(TAU*2*u-1.3))
   q.turn('rings',0,360*u)
  }],
  salute:[2.8,(q,u)=>{
   const w=hold(u,0,.16,.82,.98),open=hold(u,.2,.32,.66,.78)
   sit(q,w,{pitch:30,lift:1,front:['leg11','leg31'],back:['leg13','leg33']})
   for(const s of sides){
    const leg='leg'+(s+2)+1
    q.turn(leg,40*open,0,s*62*open)
    q.move(leg,0,1.6*open,0)
   }
   q.turn('head',-22*w+10*open,0,6*sin(TAU*u)*open)
   q.turn('tail',-12*w,0,8*sin(TAU*2*u)*w)
   q.turn('tail_tip',-20*w)
   q.turn('rings',0,720*smooth((u-.1)/.8))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',12*k,-12*k)
   q.turn('tail',16*k,0,-10*k);q.turn('tail_tip',-20*k)
  }
 },
 death:[2.2,'The lemur sways, slumps onto its side and lays its ringed tail along the floor as the rings slow down.',(p,u)=>{
  const sway=shudder(u,.3,2),kneel=smooth((u-.1)/.24),roll=flank(p,u,{start:.3,kneel})
  p.turn('heart',-6*kneel*(1-roll),0,82*roll+6*sway-4*bounce(u,.66,.07))
  p.turn('head',-14*smooth((u-.5)/.3),0,-16*smooth((u-.5)/.3))
  p.turn('tail',-60*smooth((u-.36)/.32))
  p.turn('tail_tip',-30*smooth((u-.5)/.3))
  p.turn('rings',0,240*smooth(u/.8))
  p.land()
 }]
}
