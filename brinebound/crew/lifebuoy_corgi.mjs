import {ramp,fade,shudder,land,legs,beat} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('lifebuoy_corgi','wiggle','A short-legged corgi patrols the pier with a red and white life ring around its middle. When a gull lands nearby it wiggles its rump and wags its stubby tail.',40,7,.8,.9,'#be7342',.55,.24,true)
 box('bronze',0,6.5,0,8,6,14)
 box('pearl',0,4.5,-1,7,2,11,0,0,0,.2)
 box('pearl',0,7,-6.5,6,5,1,0,0,0,.2)
 for(const s of sides){
  box('rose',s*5.1,6.5,-1,2,4,3)
  for(const y of [2.4,10.6])box('pearl',s*4.1,y,-1,2,2,3)
 }
 for(const y of [2.4,10.6])box('rose',0,y,-1,6,2,3)
 for(const [x,z,phase] of [[-2.5,-4.5,0],[2.5,-4.5,.5],[-2.5,4.5,.5],[2.5,4.5,0]]){
  joint('stride_'+(z<0?'f':'b')+tag(x),[x,4,z],'body',[7,0,0],[0,0,0],phase)
  box('bronze',x,2,z,3,4,3)
  box('pearl',x,.5,z-.5,3,1,4)
 }
 joint('tail',[0,8,7],'body',[0,14,0],[0,40,0],.1)
 box('bronze',0,8.5,8,3,3,2)
 box('pearl',0,9,9.4,2,2,1)
 joint('head',[0,9,-7],'body',[3,8,0],[-6,0,8],.1)
 box('bronze',0,11.5,-9,9,7,7)
 box('pearl',0,10,-12.6,5,4,1)
 box('pearl',0,9.5,-14,4,3,3)
 box('dark',0,10.5,-15.6,2,1,1)
 box('pearl',0,13.8,-12.6,1,2,1)
 eyes(2.5,12.5,-12.9,'head')
 for(const s of sides){
  joint('ear_'+tag(s),[s*3,14.5,-9],'head',[0,0,-4*s],[-10,0,-12*s],.2)
  box('bronze',s*3.4,16.5,-9,3,3,2,-s*10)
  box('bronze',s*3.7,18.5,-9,2,2,2,-s*10)
  box('pink',s*3.4,16.8,-10.2,1,2,1,-s*10)
  use('head')
 }
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 k('body',t=>[0,10*beat(t,4)*drive(t),4*beat(t,4)*drive(t)])
 k('head',t=>[-4*drive(t),-9*beat(t,4)*drive(t),6*drive(t)])
 k('tail',t=>[0,45*beat(t,8)*drive(t),0])
}
export const death=[2.2,'The death clip gives a last rump wiggle and rolls the corgi onto its side inside the life ring with its short legs stuck out.',(k,p)=>{
 const roll=t=>land(t,.3,.75,.9)
 k('body',t=>[0,10*Math.sin(6*Math.PI*ramp(t,0,.3))*fade(t,.15,.3),84*roll(t)])
 k('body',t=>[0,0,0],'position')
 legs(p,(n,[,,z])=>k(n,t=>[(z<0?-20:20)*ramp(t,.5,.9),0,-25*ramp(t,.45,.9)]))
 k('head',t=>[-12*ramp(t,.4,.9),0,-18*ramp(t,.45,.9)])
 for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-28*ramp(t,.45,.9),0,0])
 k('tail',t=>[0,30*shudder(t,.4,5),0])
},.75]
