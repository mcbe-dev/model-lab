// A flying starlight lantern under a four-blade rotor.
import {TAU,smooth,hold,drop,bounce,recoil,sides} from '../kit.mjs'
import {bob,motes,tuck} from './parts.mjs'
const {sin,min}=Math
const falling=['mote0','mote1','mote2']

export default {
 id:'lumen_rotor',action:'beacon',
 story:'A flying starlight lantern that patrols the high stacks. It hums over a clear aisle and drops motes where a lamp has gone out.',
 view:{span:52,center:20,yaw:.62,pitch:.26},size:{width:1.1,height:1.6},egg:['#2b243b','#16c7aa'],
 build({j,b}){
  b('ink',0,20,0,14,12,13)
  b('window',0,20,-7,15,14,3)
  b('enamel',0,20,7,11,9,2)
  b('bronze',0,13,0,9,2,9)
  b('gold',0,11.5,0,5,1,5)
  b('bronze',0,27,0,9,2,9)
  j('lamp',0,28,0)
  b('jade',0,29,0,3,2,3)
  for(const s of sides){
   j('pod'+(s+2),s*7,20,1)
   b('enamel',s*9.5,20,1,5,8,9)
   b('bronze',s*12.5,20,1,1,5,6)
   b('gold',s*13.5,20,1,1,3,4)
   b('ivory',s*9.5,24.5,1,3,1,5)
  }
  j('rotor',0,31,0)
  b('bronze',0,31,0,8,2,8)
  b('gold',0,33,0,4,2,4)
  // Each enamel root sleeves the inner end of its blade, so only the banded tip shows.
  for(const s of sides){
   b('enamel',s*8,31.5,0,8,2,5)
   b('blade',s*16.5,31.5,0,11,1,4)
   b('enamel',0,31.5,s*8,5,2,8)
   b('blade',0,31.5,s*16.5,4,1,11)
  }
  falling.forEach((name,i)=>{
   j(name,0,9,0)
   b(i?'jade':'star',0,9,0,3-i,3-i,3-i)
  })
 },
 clips:{
  idle:[2,(q,u)=>{
   q.move('heart',0,1.2*bob(u))
   q.turn('heart',2*bob(u,.2),5*bob(u,.1),2*bob(u,.35))
   q.turn('rotor',0,1080*u)
   for(const s of sides)q.turn('pod'+(s+2),4*bob(u,.3))
   motes(q,u,falling,{cycles:2})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.7*bob(u,0,2))
   q.turn('heart',-14,0,3*bob(u))
   q.turn('rotor',0,720*u)
   for(const s of sides)q.turn('pod'+(s+2),14)
   motes(q,u,falling,{cycles:2,fall:7,drift:[0,7]})
  }],
  beacon:[2.4,(q,u)=>{
   const dip=hold(u,0,.16,.24,.38),lift=hold(u,.26,.4,.72,1)
   q.move('heart',0,-3*dip+6*lift)
   q.turn('heart',6*dip,360*smooth((u-.26)/.6))
   q.turn('rotor',0,1440*u)
   for(const s of sides)q.turn('pod'+(s+2),-80*lift)
   q.size('lamp',1+.6*lift,1+.6*lift,1+.6*lift)
   motes(q,u,falling,{cycles:4,fall:9+4*lift})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',12*k,0,16*k)
   q.turn('rotor',0,360*u)
   motes(q,u,falling,{cycles:1})
  }
 },
 death:[2,'The rotor sputters and slows. The lantern drops, tips onto its side and its window dims to a glow.',(p,u)=>{
  const fall=drop(u/.45),tip=smooth((u-.4)/.22),rock=sin(TAU*5*u)*bounce(u,.68,.16)
  tuck(p,falling,12)
  p.turn('heart',10*hold(u,0,.15,.25,.42),40*fall,-56*tip+4*rock)
  p.turn('rotor',0,720*(1-(1-min(1,u/.42))**2))
  for(const s of sides)p.turn('pod'+(s+2),-20*tip)
  p.land(fall)
 }]
}
