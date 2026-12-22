import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,diagonal,sink,stride} from '../kit.mjs'
const {sin,cos,max,abs}=Math

export default {
 id:'metronome_fox',action:'tick',
 story:'The fox keeps time for the bell ringers. Its tail swings like a metronome arm with a brass weight.',
 view:{span:44,center:15,yaw:.5,pitch:.18},size:{width:.7,height:1.6},egg:['#c96d34','#fff4d5'],
 build({j,b,legs}){
  b('copper',0,10,1,7,6,12)
  b('ivory',0,7,0,5,1,9)
  b('ivory',0,10.5,-5,5,4,2)
  b('gold',0,13,-4,8,2,3)
  legs(j,b,{x:2,front:-3,back:5,hip:7,material:'copper',paw:'ink',width:2,depth:2,pawHeight:3})
  j('head',0,12.5,-5)
  b('copper@eyes',0,15,-8.5,8,6,6)
  for(const s of sides)b('ivory',s*3,13,-9,3,2,5)
  b('ivory',0,13.5,-13,3,3,3)
  b('ink',0,14.5,-14.6,1,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,18,-8.5,'head')
   b('copper',s*2.5,19.5,-8.5,3,3,1,-s*8)
   b('ink',s*2.5,21.5,-8.5,1,1,1,-s*8)
  }
  j('tail',0,12,6)
  // The tail tapers like a metronome arm: a thick root, a slimmer rod, the brass weight and a pale tip.
  b('copper',0,15,7.1,4,6,4,0,-12)
  b('copper',0,20,8.2,3,6,3,0,-12)
  b('gold',0,18.5,7.8,6,2,5,0,-12)
  b('ivory',0,24.2,9.1,3,3,3,0,-12)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.18*(1-cos(TAU*u)),quad)
   const ticks=hump(u,.56,.86)
   q.turn('tail',0,0,5*sin(TAU*u)+20*ticks*sin(TAU*4*u))
   q.turn('head',2*sin(TAU*2*u),10*sin(TAU*u-.3)-4*ticks*sin(TAU*4*u-.5))
   for(const s of sides)q.turn('ear'+(s+2),-14*hump(u,.2,.3)*(s<0?1:.4))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:26,length:6,lift:1})
   q.turn('heart',1.5*sin(TAU*2*u))
   q.turn('head',-3*sin(TAU*2*u+.6),5*sin(TAU*u))
   q.turn('tail',-6,0,8*sin(TAU*u-.9))
   for(const s of sides)q.turn('ear'+(s+2),-5*sin(TAU*2*u-.4))
  }],
  tick:[2.4,(q,u)=>{
   const w=hold(u,0,.1,.86,1)
   // Constant speed between the stops, like a metronome arm.
   const beat=4*u,tri=2*abs(beat-Math.floor(beat+.5))
   const swing=(beat%2<1?1:-1)*(1-2*tri)
   q.turn('tail',0,0,30*w*swing)
   q.turn('head',4*w,-14*w*sin(TAU*2*u-.5),-5*w*swing)
   for(const s of sides)q.turn('ear'+(s+2),-12*w*max(0,s*swing))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,-5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,12*k)
   for(const s of sides)q.turn('ear'+(s+2),-24*k)
   q.turn('tail',0,0,-24*k)
  }
 },
 death:[2.2,'The tail stops mid-beat and falls flat. The fox lies down on its side with its head on the floor.',(p,u)=>{
  const halt=hold(u,0,.1,.16,.3),lie=smooth((u-.25)/.35),fold=smooth((u-.18)/.3)
  p.turn('tail',-80*smooth((u-.2)/.3)+6*bounce(u,.52,.06),0,26*halt)
  p.turn('heart',-6*fold*(1-lie),0,80*lie-4*bounce(u,.68,.07))
  p.turn('head',10*halt-12*smooth((u-.55)/.3),0,-18*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-18*halt+6*lie)
  for(const s of sides)for(const a of sides){
   const front=a<0
   p.turn('leg'+(s+2)+(a+2),(front?-30:22)*fold*(1-lie)+(front?18:-14)*lie,0,s*6*lie)
  }
  p.land()
 }]
}
