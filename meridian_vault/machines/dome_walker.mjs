// A small observatory on two brass piston legs.
import {TAU,smooth,hold,drop,bounce,shudder,recoil,sides,stride} from '../kit.mjs'
import {bob} from './parts.mjs'
const {sin,cos,PI}=Math

export default {
 id:'dome_walker',action:'sight',
 story:'A small observatory on two brass piston legs. It walks to the open skylights and turns its dome to look for the evening star.',
 view:{span:56,center:22,yaw:.58,pitch:.2},size:{width:1.1,height:2.2},egg:['#2b243b','#bf904e'],
 build({j,b}){
  b('ink',0,22,0,14,8,14)
  b('window',0,22,-7.5,10,7,2)
  b('blade',0,17.5,0,15,1,15)
  b('enamel',0,26.5,0,15,1,15)
  for(const s of sides)b('gold',s*7.2,22,0,1,4,6)
  j('dome',0,27,0)
  b('bronze',0,29,0,14,4,14)
  b('bronze',0,32,0,10,2,10)
  b('gold',0,33.5,0,6,1,6)
  b('jade',0,29.5,-7.2,2,3,1)
  j('scope',0,30,-3,'dome')
  b('gold',0,31,-7,3,3,8)
  b('ink',0,31,-11.5,4,4,1)
  b('star',0,31,-12.2,2,2,1)
  for(const s of sides){
   const x=s*5
   j('leg'+(s+2),x,18,0)
   b('bronze',x,14,0,3,6,3)
   b('ink',x,9,0,2,10,2)
   b('gold',x,3.5,0,4,1,4)
   b('bronze',x,1.5,-1,5,3,7)
  }
 },
 clips:{
  idle:[3,(q,u)=>{
   q.move('heart',0,-.2*(1-cos(TAU*u)),0)
   for(const s of sides)q.move('leg'+(s+2),0,.2*(1-cos(TAU*u)),0)
   q.turn('dome',0,360*u)
   q.turn('scope',6*bob(u,.2))
  }],
  walk:[1.2,(q,u)=>{
   stride(q,u,[['leg1',0],['leg3',PI]],{swing:24,length:15,lift:1.2})
   q.turn('heart',0,4*bob(u),3*bob(u))
   q.turn('dome',0,360*u)
   q.turn('scope',-4+3*bob(u,.2,2))
  }],
  sight:[3,(q,u)=>{
   const raise=hold(u,.08,.28,.76,.94),sweep=hold(u,.22,.34,.66,.8)
   q.move('heart',0,-1.4*raise,0)
   for(const s of sides)q.move('leg'+(s+2),0,1.4*raise,0)
   q.turn('dome',0,720*smooth(u))
   q.turn('scope',32*raise+6*sin(TAU*4*u)*sweep)
   q.move('scope',0,1.5*raise,0)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',8*k,0,-8*k)
   q.turn('dome',0,120*u)
   q.turn('scope',-20*k)
  }
 },
 death:[2.4,'The dome grinds to a halt. Both legs fold and the observatory sits down hard, the scope dropping last.',(p,u)=>{
  const shake=shudder(u,.3,3),fold=drop((u-.18)/.36),droop=smooth((u-.55)/.3)
  p.turn('dome',0,160*smooth(u/.6))
  p.turn('heart',4*shake-10*fold+3*bounce(u,.58,.07),0,6*fold)
  for(const s of sides)p.turn('leg'+(s+2),70*fold,0,-s*24*fold)
  p.turn('scope',-30*droop)
  p.land()
 }]
}
