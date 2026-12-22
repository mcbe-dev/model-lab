// A longcase clock that hops on one brass piston.
import {TAU,clamp,smooth,hump,hold,drop,bounce,shudder,recoil,sides} from '../kit.mjs'
import {bob} from './parts.mjs'
const {sin,cos,PI,max,abs}=Math

export default {
 id:'clock_hopper',action:'chime',
 story:'A longcase clock that hops on one brass piston. It keeps the reading room on time and rings the hour by bouncing on the spot.',
 view:{span:52,center:20,yaw:.56,pitch:.2},size:{width:.8,height:2},egg:['#98643e','#9effdf'],
 build({j,b}){
  b('bronze',0,20,0,10,16,8)
  b('window',0,24,-4.5,9,9,2)
  b('ink',0,16,-4.2,6,5,1)
  b('gold',0,13,0,11,2,9)
  b('enamel',0,29,0,12,2,10)
  for(const s of sides)b('enamel',s*5.5,20,0,1,14,6)
  b('gold',0,31,0,8,2,6)
  j('bell',0,33,0)
  b('jade',0,33,0,3,2,3)
  b('gold',0,34.5,0,1,1,1)
  j('hands',0,24.5,-6.2)
  b('gold',0,26,-6.2,1,4,1)
  b('ivory',1,24.5,-6.2,3,1,1)
  j('pendulum',0,18.5,-4.9)
  b('gold',0,16.5,-4.9,1,4,1)
  b('star',0,14.5,-4.9,2,2,1)
  j('piston',0,12,0)
  b('ink',0,7.5,0,3,9,3)
  b('bronze',0,10.5,0,5,3,5)
  j('foot',0,3,0)
  b('bronze',0,1.5,0,10,3,10)
  b('blade',0,3.5,0,8,1,8)
 },
 clips:{
  idle:[3,(q,u)=>{
   const settle=.4*(1-cos(TAU*u))
   q.move('heart',0,-settle,0)
   q.move('foot',0,settle,0)
   q.size('piston',1,1-settle/9,1)
   q.turn('heart',0,4*bob(u,.1),1.2*bob(u,.3))
   q.turn('hands',0,0,-360*u)
   q.turn('pendulum',0,0,12*bob(u,0,3))
  }],
  walk:[.8,(q,u)=>{
   // One hop per loop: crouch, spring up the piston, land and absorb.
   const crouch=hump(u,0,.18)+hump(u,.82,1),air=sin(PI*clamp((u-.16)/.56)),h=8*air
   q.move('heart',0,h-1.2*crouch,0)
   q.move('foot',0,-h+1.2*crouch+1.4*air,0)
   q.size('piston',1,1+(h-1.2*crouch-1.4*air)/9,1)
   q.turn('heart',-6*air+3*crouch)
   q.turn('foot',8*air)
   q.turn('hands',0,0,-360*u)
   q.turn('pendulum',0,0,16*bob(u,.1))
  }],
  chime:[2.4,(q,u)=>{
   let h=0
   for(const at of [.12,.42,.72])h=max(h,4*sin(PI*clamp((u-at)/.22)))
   const ring=hold(u,.1,.18,.88,.98)
   q.move('heart',0,h,0)
   q.move('foot',0,-h,0)
   q.size('piston',1,1+h/9,1)
   q.turn('heart',0,0,3*sin(TAU*6*u)*ring)
   q.turn('hands',0,0,-1080*smooth(u))
   q.turn('pendulum',0,0,30*sin(TAU*6*u)*ring)
   q.size('bell',1+.25*ring*abs(sin(TAU*6*u)),1,1+.25*ring*abs(sin(TAU*6*u)))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',8*k,0,6*k)
   q.turn('hands',0,0,-90*u)
   q.turn('pendulum',0,0,-30*k)
  }
 },
 death:[2.2,'The hands race and stop. The piston buckles and the clock falls flat on its back with the bell still.',(p,u)=>{
  const buckle=hold(u,0,.12,.2,.34),fall=drop((u-.24)/.36)
  p.turn('hands',0,0,-720*smooth(u/.5))
  p.turn('pendulum',0,0,24*shudder(u,.7,3))
  p.turn('heart',-8*buckle-84*fall+4*bounce(u,.64,.07))
  p.turn('foot',30*fall)
  p.land()
 }]
}
