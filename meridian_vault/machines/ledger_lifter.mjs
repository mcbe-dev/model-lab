// A twin-rotor lifter that winches a crate of ledgers.
import {TAU,smooth,hump,hold,drop,bounce,recoil,sides} from '../kit.mjs'
import {bob,motes,tuck} from './parts.mjs'
const {sin,min}=Math
const falling=['mote0','mote1']

export default {
 id:'ledger_lifter',action:'winch',
 story:'Two rotors with an ink case between them. It winches crates of ledgers up to the top shelves and never shelves one upside down.',
 view:{span:60,center:24,yaw:.7,pitch:.24},size:{width:1.3,height:2},egg:['#1e192e','#e2a95a'],
 build({j,b}){
  b('ink',0,24,1,12,10,22)
  b('window',0,24,-10.5,13,12,3)
  b('enamel',0,29.5,1,10,1,18)
  b('blade',0,19,1,13,1,18)
  b('enamel',0,24,12.5,10,8,2)
  for(const s of sides){
   b('gold',s*6.5,24,3,1,6,10)
   b('bronze',s*6.8,24,-6.5,2,4,3)
  }
  b('bronze',0,30,-6,3,2,3)
  b('bronze',0,31.5,8,3,5,3)
  for(const [name,y,z,reach] of [['rotor_front',31,-6,0],['rotor_rear',34,8,1]]){
   j(name,0,y,z)
   b('bronze',0,y,z,6,2,6)
   b('gold',0,y+1.5,z,3,1,3)
   for(const s of sides){
    b('enamel',s*(5+reach),y+.5,z,5+2*reach,2,4)
    b('blade',s*(7.5+4*reach),y+.5,z,8+4*reach,1,3)
   }
  }
  j('rope',0,19,1)
  b('ivory',0,17.5,1,1,3,1)
  j('crate',0,16,1)
  b('bronze',0,12,1,9,6,7)
  b('ivory',0,15.5,1,8,1,6)
  for(const s of sides)b('vermillion',s*2,12,-2.5,2,4,1)
  b('robe',0,12,-2.6,1,4,1)
  j('lid',0,16,1,'crate')
  b('gold',0,16.5,1,10,1,8)
  falling.forEach((name,i)=>{
   j(name,0,9,1)
   b(i?'jade':'star',0,9,1,2,2,2)
  })
 },
 clips:{
  idle:[2,(q,u)=>{
   q.move('heart',0,1.1*bob(u))
   q.turn('heart',1.5*bob(u,.25),3*bob(u,.1),1.5*bob(u,.4))
   q.turn('rotor_front',0,1080*u)
   q.turn('rotor_rear',0,-1080*u)
   q.turn('crate',3*bob(u,.45),0,4*bob(u,.6))
   motes(q,u,falling,{cycles:2,fall:6})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.6*bob(u,0,2))
   q.turn('heart',-10,0,2.5*bob(u))
   q.turn('rotor_front',0,720*u)
   q.turn('rotor_rear',0,-720*u)
   q.turn('crate',14+3*bob(u,.3,2),0,3*bob(u,.5))
   motes(q,u,falling,{cycles:2,fall:5,drift:[0,6]})
  }],
  winch:[3,(q,u)=>{
   const lower=hold(u,.08,.34,.6,.86),swing=hump(u,.34,.62)
   q.move('heart',0,1.5*hold(u,.5,.62,.74,.9))
   q.turn('heart',3*lower)
   q.turn('rotor_front',0,1440*u)
   q.turn('rotor_rear',0,-1440*u)
   q.move('crate',0,-5*lower,0)
   q.turn('crate',-4*swing*bob(u,0,6),0,6*swing*bob(u,.2,3))
   q.size('rope',1,1+5/3*lower,1)
   q.move('lid',0,0,-2*hold(u,.36,.44,.56,.64))
   motes(q,u,falling,{cycles:3,fall:6})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',10*k,0,12*k)
   q.turn('rotor_front',0,360*u)
   q.turn('rotor_rear',0,-360*u)
   q.turn('crate',-20*k,0,-14*k)
   motes(q,u,falling,{cycles:1,fall:6})
  }
 },
 death:[2.2,'Both rotors stall. The lifter reels its crate in and settles nose down on the floor.',(p,u)=>{
  const fall=drop(u/.5),tip=smooth((u-.42)/.24),rock=sin(TAU*4*u)*bounce(u,.7,.14)
  tuck(p,falling,10)
  p.move('crate',0,8*smooth(u/.4),0)
  p.turn('crate',0,0,-10*tip)
  p.turn('heart',-18*tip+3*rock,24*fall,-10*tip)
  p.turn('rotor_front',0,540*(1-(1-min(1,u/.5))**2))
  p.turn('rotor_rear',0,-540*(1-(1-min(1,u/.5))**2))
  p.land(fall)
 }]
}
