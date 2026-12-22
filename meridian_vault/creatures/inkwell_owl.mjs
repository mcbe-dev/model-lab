import {TAU,smooth,hump,hold,shut,drop,bounce,recoil,sides,sink,stride} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'inkwell_owl',action:'swivel',
 story:'A night clerk in brass spectacles. It swivels its head to read two shelves at once.',
 view:{span:40,center:14,yaw:.45,pitch:.2},size:{width:.7,height:1.4},egg:['#22324a','#e2a95a'],
 build({j,b,legs}){
  b('robe',0,9,0,8,10,7)
  b('ivory',0,8,-3.6,6,7,1)
  b('ink',0,4.5,0,8,1,7)
  for(const s of sides){
   j('leg'+(s+2),s*2,4.5,0)
   b('gold',s*2,3,0,1,4,1)
   b('gold',s*2,.5,-.5,3,1,3)
  }
  for(const s of sides){
   j('wing'+(s+2),s*4,13,0)
   b('robe',s*4.5,9.5,.5,1,8,6)
   b('ink',s*4.5,6,2,1,3,4)
  }
  j('tail',0,6,3.5)
  b('ink',0,5,5,4,1,4,0,-30)
  j('head',0,14,0)
  b('robe',0,17.5,0,10,7,8)
  b('ivory',0,17,-4.1,8,5,1)
  for(const s of sides){
   b('gold',s*2.5,17.5,-4.6,4,4,1)
   b('robe',s*4,22,0,2,3,2,-s*18)
  }
  b('gold',0,18,-4.9,2,1,1)
  b('bronze',0,15.5,-4.6,2,2,2,0,45)
  j('eyes',0,17.5,-5,'head')
  for(const s of sides){
   b('ink',s*2.5,17.5,-5,2,2,1)
   b('star',s*2.5-.5*s,18,-5.4,1,1,1)
  }
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.15*(1-cos(TAU*u)),['leg1','leg3'])
   const look=hold(u,.18,.28,.46,.56)
   q.turn('head',3*sin(TAU*u),38*look,-8*hump(u,.6,.78))
   q.size('eyes',1,shut(u,.72,3.2),1)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*10*hump(u,.84,.95))
   q.turn('tail',-6*hump(u,.84,.97))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,[['leg1',0],['leg3',PI]],{swing:20,length:4,lift:1})
   q.turn('heart',0,0,6*sin(TAU*u))
   q.move('head',0,0,-.9*sin(TAU*2*u))
   q.turn('head',0,0,-5*sin(TAU*u))
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*(3+3*sin(TAU*2*u)))
   q.turn('tail',0,8*sin(TAU*u-.7))
  }],
  swivel:[2.6,(q,u)=>{
   const left=hold(u,.04,.22,.4,.5),right=hold(u,.44,.6,.8,.96)
   q.turn('head',4*left,115*left-115*right,8*right)
   q.size('eyes',1,shut(u,.47,2.6),1)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*24*hump(u,.86,.99))
   sink(q,.3*hump(u,.4,.55),['leg1','leg3'])
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',7*k,0,4*k);q.move('heart',0,0,1*k)
   q.turn('head',8*k,0,-10*k)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*30*k)
   q.size('eyes',1,1-.85*hump(u,0,.4),1)
  }
 },
 death:[2.2,'The owl ruffles, its head droops and it topples sideways with one wing spread.',(p,u)=>{
  const ruffle=hold(u,0,.1,.16,.3),droop=smooth((u-.15)/.3),topple=drop((u-.35)/.3)
  p.turn('heart',6*ruffle,0,-84*topple+5*bounce(u,.68,.07))
  p.turn('head',10*ruffle-22*droop,0,8*droop)
  for(const s of sides)p.turn('wing'+(s+2),0,0,s*(26*ruffle)+(s<0?18:-4)*topple)
  for(const s of sides)p.turn('leg'+(s+2),-20*topple)
  p.turn('tail',-10*topple)
  p.land()
 }]
}
