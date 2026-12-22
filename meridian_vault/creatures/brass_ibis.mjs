import {TAU,smooth,hump,hold,bounce,recoil,sides,sink,stride,brace} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'brass_ibis',action:'probe',
 story:'A wading ibis on brass legs that sounds the floor for hidden drawers with its curved beak.',
 view:{span:50,center:17,yaw:.55,pitch:.16},size:{width:.7,height:2},egg:['#fff4d5','#1e192e'],
 build({j,b,legs}){
  b('ivory',0,17,1,7,7,10)
  b('ivory',0,14,1,5,1,8)
  b('ivory',0,16,-4.5,5,5,2)
  for(const s of sides){
   j('leg'+(s+2),s*2,14,1)
   b('gold',s*2,7.5,1,1,14,1)
   b('gold',s*2,.5,0,3,1,4)
  }
  for(const s of sides){
   j('wing'+(s+2),s*3.5,19,-1)
   b('ivory',s*4,17.5,2,1,6,9)
   b('ink',s*4,16,6.5,1,3,4)
  }
  j('tail',0,17,6)
  b('ink',0,17,7.5,4,2,3,0,-20)
  b('ivory',0,18.5,7,5,1,4,0,-28)
  j('neck',0,19,-3)
  b('ivory',0,23,-4,2,8,2,0,10)
  j('head',0,27,-5,'neck')
  b('ink@eyes',0,27.5,-6,3,3,4)
  b('bronze',0,26.5,-9.5,1,1,4,0,-15)
  b('bronze',0,24.5,-12.5,1,1,4,0,-48)
  b('gold',0,26,-4,3,1,2)
 },
 clips:{
  idle:[3.6,(q,u)=>{
   const lift=hold(u,.5,.6,.8,.9)
   sink(q,.15*(1-cos(TAU*u)),['leg1'])
   q.move('heart',0,0,0)
   q.turn('leg3',22*lift)
   q.move('leg3',0,.15*(1-cos(TAU*u))+3*lift,-.6*lift)
   q.turn('neck',3*sin(TAU*u-.5))
   q.turn('head',-4*sin(TAU*u-1),18*hold(u,.12,.2,.34,.42),10*hump(u,.66,.84))
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*8*hump(u,.04,.14))
   q.turn('tail',4*sin(TAU*u-1.4))
  }],
  walk:[1.2,(q,u)=>{
   stride(q,u,[['leg1',0],['leg3',PI]],{swing:20,length:14,lift:1.6})
   const bob=sin(TAU*2*u)
   q.turn('neck',-6-6*bob)
   q.move('neck',0,0,-.8*bob)
   q.turn('head',6*bob)
   q.turn('heart',0,3*sin(TAU*u),2*sin(TAU*u))
   q.turn('tail',3*sin(TAU*2*u-1))
  }],
  probe:[2.6,(q,u)=>{
   const dip=hold(u,.04,.3,.76,.96),peck=hump(u,.38,.46)+hump(u,.54,.62)
   q.turn('heart',-18*dip)
   brace(q,-18*dip,[['leg1',1],['leg3',1]],1)
   q.turn('neck',-62*dip-10*peck)
   q.turn('head',-10*dip)
   q.turn('tail',16*dip)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*6*dip)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,.8*k,1*k)
   q.turn('neck',14*k);q.turn('head',10*k,0,-8*k)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*28*k)
  }
 },
 death:[2.4,'The brass legs fold beneath the ibis. It sits down and lays its neck along the floor.',(p,u)=>{
  const startle=hold(u,0,.1,.16,.28),sit=smooth((u-.15)/.4),lay=smooth((u-.45)/.35)
  for(const s of sides)p.turn('leg'+(s+2),-80*sit)
  p.turn('heart',8*startle-6*sit+3*bounce(u,.56,.06))
  p.turn('neck',10*startle-70*lay)
  p.turn('head',-8*startle-14*lay,0,20*lay)
  for(const s of sides)p.turn('wing'+(s+2),0,0,s*(30*startle-8*sit))
  p.turn('tail',-12*sit)
  p.land()
 }]
}
