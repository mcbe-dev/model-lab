// A rolling card catalog with a reading lamp.
import {TAU,smooth,hump,hold,drop,bounce,shudder,recoil,sides} from '../kit.mjs'
import {bob} from './parts.mjs'
const {sin}=Math

export default {
 id:'catalog_cart',action:'file',
 story:'A rolling card catalog with a reading lamp for a face. It files returned cards by itself and rolls to whoever needs one.',
 view:{span:44,center:12,yaw:.6,pitch:.22},size:{width:1,height:1.3},egg:['#98643e','#4df4ce'],
 build({j,b}){
  b('ink',0,7,0,10,2,14)
  b('bronze',0,13,0,12,10,16)
  b('window',0,13.5,-8,10,8,3)
  for(const s of sides)for(const z of [-4,1,6]){
   b('wax',s*6.2,15,z,1,3,4)
   b('gold',s*6.6,15,z,1,1,2)
  }
  for(const s of sides)b('enamel',s*6.4,10,1,1,3,14)
  b('enamel',0,18.5,0,13,1,17)
  b('gold',0,19.5,0,10,1,13)
  j('lamp',0,20,5)
  b('gold',0,22,5,1,4,1)
  b('gold',0,24.5,4,1,1,3)
  j('bulb',0,24,2.5,'lamp')
  b('jade',0,23.5,2.5,2,2,2)
  j('drawer',0,14,8)
  b('ivory',0,14,8.5,6,4,3)
  b('gold',0,14,10.2,2,1,1)
  j('card',0,16,8.5,'drawer')
  b('wax',0,15.5,8.5,4,3,1)
  for(const s of sides)for(const a of sides){
   const x=s*6.5,z=a*5
   j('wheel'+(s+2)+(a+2),x,3,z)
   b('ink',x,3,z,2,4,6)
   b('ink',x,3,z,2,6,4)
   b('gold',x+s*.5,3,z,2,2,2)
  }
 },
 clips:{
  idle:[3,(q,u)=>{
   const hum=hump(u,.55,.8)
   q.move('heart',0,.15*bob(u,0,6)*hum)
   q.turn('heart',0,0,.8*bob(u,0,6)*hum)
   q.turn('lamp',0,0,6*bob(u,.2))
   q.move('drawer',0,0,.6*hump(u,.2,.4))
  }],
  walk:[1,(q,u)=>{
   // Wheels of radius three roll the cart forward without any bob.
   for(const s of sides)for(const a of sides)q.turn('wheel'+(s+2)+(a+2),-720*u)
   q.turn('lamp',-6+4*bob(u,0,2),0,3*bob(u))
   q.turn('heart',-1)
  }],
  file:[2.8,(q,u)=>{
   const out=hold(u,.06,.26,.7,.9),card=hold(u,.24,.38,.56,.7)
   q.move('drawer',0,0,5*out)
   q.move('card',0,3*card,0)
   q.turn('card',0,0,8*sin(TAU*3*u)*card)
   q.turn('heart',-2*out,0,1.5*sin(TAU*4*u)*hump(u,.24,.7))
   q.turn('lamp',12*card,0,10*sin(TAU*2*u)*card)
   q.size('bulb',1+.4*card,1+.4*card,1+.4*card)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,6*k)
   q.move('heart',0,.6*k,0)
   q.turn('lamp',-24*k,0,18*k)
   q.move('drawer',0,0,1.6*k)
  }
 },
 death:[2,'The lamp flickers out. The cart jolts, the drawer slides open and it tips over onto its side.',(p,u)=>{
  const jolt=hold(u,0,.1,.16,.3),tip=drop((u-.22)/.34)
  p.turn('heart',4*jolt,0,84*tip-4*bounce(u,.62,.07)+3*shudder(u,.3,3))
  p.move('drawer',0,0,4*smooth((u-.2)/.3))
  p.turn('lamp',-20*jolt+30*tip)
  for(const s of sides)for(const a of sides)p.turn('wheel'+(s+2)+(a+2),-180*smooth(u/.8)*(s<0?1:.4))
  p.land()
 }]
}
