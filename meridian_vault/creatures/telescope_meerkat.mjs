import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,diagonal,sink,stride,brace} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'telescope_meerkat',action:'lookout',
 story:'A meerkat lookout with a brass telescope strapped to its back. It stands tall and draws the tube out to watch the dark aisles.',
 view:{span:40,center:8,yaw:.5,pitch:.2},size:{width:.5,height:1.1},egg:['#d6bf86','#865134'],
 build({j,b,legs}){
  b('wax',0,8,1,5,5,12)
  b('ivory',0,5.8,0,3,1,10)
  legs(j,b,{x:1.5,front:-4,back:4,hip:5,material:'wax',paw:'ink',width:2,depth:2,pawHeight:1})
  j('head',0,9,-5)
  b('wax@eyes',0,11,-8,5,4,4)
  b('ivory',0,10,-11,2,2,2)
  b('ink',0,10.5,-12.2,1,1,1)
  for(const s of sides)b('ink',s*2.6,12.5,-8,1,1,1)
  j('tail',0,8,7)
  b('wax',0,7,10.5,1,1,8,0,-20)
  b('ink',0,5.8,14,1,1,2,0,-20)
  j('scope',0,10.5,0)
  b('bronze',0,11.5,2,3,3,6)
  b('gold',0,11.5,5.5,4,4,1)
  b('ink',0,10.4,2,4,1,1)
  j('tube',0,11.5,-1,'scope')
  b('gold',0,11.5,-1,2,2,4)
  b('jade',0,11.5,-3.2,2,2,1)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.14*(1-cos(TAU*u)),quad)
   const left=hold(u,.12,.15,.3,.33),right=hold(u,.38,.41,.56,.59)
   q.turn('head',4*left+4*right,30*left-30*right)
   q.turn('tail',4*sin(TAU*u),12*sin(TAU*u-.8))
   q.move('tube',0,0,-1.4*hump(u,.7,.92))
  }],
  walk:[.6,(q,u)=>{
   stride(q,u,diagonal,{swing:26,length:4,lift:.8})
   q.turn('heart',3*sin(TAU*2*u))
   q.turn('head',-4*sin(TAU*2*u+.6),3*sin(TAU*u))
   q.turn('tail',8+4*sin(TAU*2*u-1),10*sin(TAU*u-1.2))
  }],
  lookout:[2.8,(q,u)=>{
   const rear=hold(u,0,.16,.8,.96),scan=hold(u,.26,.36,.66,.76),pitch=48*rear
   q.turn('heart',pitch)
   q.move('heart',0,4.2*sin(pitch*PI/180),0)
   brace(q,pitch,[['leg13',4],['leg33',4]],1)
   for(const name of ['leg11','leg31'])q.turn(name,-pitch+50*rear)
   q.turn('head',-pitch*.9,40*sin(TAU*1.5*(u-.26))*scan)
   q.move('tube',0,0,-3*scan)
   q.turn('tail',-30*rear,0,8*sin(TAU*2*u)*rear)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',8*k,0,-5*k);q.move('heart',0,.6*k,1*k)
   q.turn('head',12*k,16*k)
   q.turn('tail',22*k)
   q.move('tube',0,0,1*k)
  }
 },
 death:[2.2,'The meerkat stands up in alarm, sways and topples onto its side with the telescope still drawn out.',(p,u)=>{
  const rear=hold(u,0,.14,.26,.46),pitch=40*rear,fall=smooth((u-.3)/.32)
  p.turn('heart',pitch,0,84*fall-4*bounce(u,.68,.07))
  p.move('heart',0,3*sin(pitch*PI/180),0)
  for(const name of ['leg11','leg31'])p.turn(name,-pitch+30*rear+16*fall)
  for(const name of ['leg13','leg33'])p.turn(name,-pitch-8*fall)
  p.turn('head',-pitch*.8-10*smooth((u-.55)/.3),20*rear,-12*smooth((u-.55)/.3))
  p.move('tube',0,0,-2.4*smooth(u/.3))
  p.turn('tail',-20*rear+10*fall,24*fall)
  p.land()
 }]
}
