import {TAU,smooth,hump,hold,bounce,shudder,recoil,sides} from '../kit.mjs'
const {sin,max,abs}=Math

export default {
 id:'candle_snail',action:'snuff',
 story:'A snail that carries a marked candle clock on its shell. It snuffs the flame when it rests and lights it again to wake.',
 view:{span:36,center:3,yaw:.5,pitch:.22},size:{width:.6,height:1.2},egg:['#f0d89c','#16c7aa'],
 build({j,b,legs}){
  j('foot',0,1,0)
  b('wax',0,1.5,0,5,3,14)
  b('wax',0,1,8,3,2,3)
  j('head',0,3,-6)
  b('wax@eyes',0,4.5,-8,5,4,3)
  b('ivory',0,3,-9.3,3,1,1)
  j('stalks',0,6,-8,'head')
  for(const s of sides){
   b('wax',s*1.5,8,-8,1,4,1)
   b('jade',s*1.5,10.5,-8,1,1,1)
  }
  j('shell',0,4,2)
  b('bronze',0,8,2.5,6,9,8)
  b('bronze',0,8,2.5,6,7,10)
  b('gold',0,8,2.5,7,3,3)
  b('ink',0,4,2.5,5,1,8)
  j('candle',0,12.5,2.5,'shell')
  b('ivory',0,15,2.5,3,5,3)
  b('gold',0,14,2.5,4,1,4)
  b('ink',0,17.9,2.5,1,1,1)
  j('flame',0,18,2.5,'candle')
  b('jade',0,19,2.5,2,2,1)
  b('star',0,20.5,2.5,1,2,1)
 },
 clips:{
  idle:[4,(q,u)=>{
   q.turn('shell',0,0,2*sin(TAU*u-.6))
   q.turn('head',2*sin(TAU*u),10*sin(TAU*u-.3))
   const peek=hump(u,.58,.8)
   q.size('stalks',1,1-.5*peek,1)
   q.turn('stalks',6*sin(TAU*u-.8),0,8*sin(TAU*2*u-1))
   const f=1+.12*sin(TAU*7*u)+.1*sin(TAU*11*u+1)
   q.size('flame',1-.08*sin(TAU*7*u),f,1-.08*sin(TAU*7*u))
   q.turn('flame',0,0,6*sin(TAU*5*u))
  }],
  walk:[2,(q,u)=>{
   const r=sin(TAU*2*u)
   q.size('foot',1,1,1+.06*r)
   q.move('head',0,0,-.6*r)
   q.move('shell',0,.25*abs(sin(TAU*2*u)),.3*sin(TAU*2*u-.8))
   q.turn('shell',2*sin(TAU*2*u-1),0,1.5*sin(TAU*u))
   q.turn('stalks',-6+5*sin(TAU*2*u-1.2),0,6*sin(TAU*u))
   q.turn('flame',-8*sin(TAU*2*u-1.6),0,5*sin(TAU*3*u))
  }],
  snuff:[2.8,(q,u)=>{
   const tuck=hold(u,.04,.2,.56,.72),out=1-smooth((u-.26)/.08),relight=smooth((u-.6)/.1)
   q.move('head',0,-.8*tuck,2.6*tuck)
   q.turn('head',-12*tuck)
   q.size('stalks',1,1-.7*tuck,1)
   const flame=max(.05,out*(1+.3*hump(u,.1,.24)))*(u<.5?1:0)+max(.05,relight*(1+.4*hump(u,.66,.8)))*(u<.5?0:1)
   q.size('flame',flame,flame,flame)
   q.turn('shell',0,0,6*sin(TAU*4*u)*hump(u,.28,.5))
   q.turn('candle',0,0,-4*hump(u,.6,.74))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.move('head',0,0,1.6*k)
   q.turn('shell',0,0,8*k);q.move('shell',0,0,.8*k)
   q.size('stalks',1,1-.6*k,1)
   q.size('flame',1-.5*k,1-.5*k,1-.5*k)
  }
 },
 death:[2.4,'The flame gutters and goes out. The snail draws into its shell and the shell tips over onto its side.',(p,u)=>{
  const tuck=smooth(u/.3),tip=smooth((u-.4)/.3)
  p.move('head',0,-.8*tuck,2.8*tuck)
  p.turn('head',-14*tuck)
  p.move('stalks',0,-2.5*tuck,0)
  p.move('flame',0,-1.6*smooth((u-.08)/.22),0)
  p.turn('flame',0,0,30*shudder(u,.3,4))
  p.turn('shell',0,0,72*tip-6*bounce(u,.74,.07))
  p.turn('candle',0,0,8*tip)
  p.land()
 }]
}
