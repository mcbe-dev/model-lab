import {ramp,fade,land,legs,side} from './curves.mjs'

export function model({start,joint,use,box,line,tag,sides}){
 start('keg_hermit','hide','A hermit crab has moved into a salvaged rum keg. It drags the keg along on stubby legs, lifts one oversized claw and ducks inside when startled.',40,6,.9,.8,'#b3593c',.6,.26,true)
 box('oak',0,5.5,3,10,8,14)
 box('oak',0,5.5,3,8,10,14)
 for(const z of [-4,2,8]){
  box('bronze',0,5.5,z,11,9,z<0?1:2)
  box('bronze',0,5.5,z,9,11,z<0?1:2)
 }
 box('dark',0,5.5,-4.8,7,7,1)
 box('gold',0,11,3,2,1,2)
 joint('crab',[0,5,-4],'body',[2,0,0],[0,0,0],.1,[0,0,4])
 box('rose',0,5,-6,6,4,4)
 for(const s of sides){
  joint('stalk_'+tag(s),[s*1.5,7,-7],'crab',[4,0,3*s],[30,0,-12*s],.2+s*.05)
  box('rose',s*1.5,8.5,-7,1,3,1)
  joint('blink_'+tag(s),[s*1.5,10.5,-7],'stalk_'+tag(s))
  box('dark',s*1.5,10.5,-7,1,1,1)
  box('shine',s*1.5,11.5,-7,1,1,1)
  for(const i of [0,1]){
   const z=-5-i*2
   joint('stride_'+tag(s)+i,[s*3,4,z],'crab',[6,0,0],[0,0,0],i*.5+(s>0?.25:0))
   line('rose',s*3,4,s*6,3,z,2)
   line('blush',s*6,3,s*7,.5,z,1)
  }
  use('crab')
 }
 joint('claw_r',[2.5,5,-7],'crab',[3,4,0],[35,0,0],.15)
 box('rose',3,5,-9,3,3,4)
 box('rose',3,5.5,-12,5,5,4)
 box('blush',3,4,-14.5,3,2,1)
 joint('claw_l',[-2.5,5,-7],'crab',[3,-4,0],[20,0,0],.25)
 box('rose',-3,4.5,-9.5,2,2,3)
 box('blush',-3,4.5,-11.5,2,2,1)
}
export const death=[2,'The death clip rocks the keg, lets the crab slump halfway out with its claws on the seabed and droops the eyestalks.',(k,p)=>{
 k('body',t=>[0,0,0],'position')
 k('body',t=>[0,0,6*Math.sin(4*Math.PI*ramp(t,0,.5))*fade(t,.2,.6)])
 k('crab',t=>[0,-1*land(t,.3,.7),-1.5*land(t,.3,.7)],'position')
 k('crab',t=>[-8*ramp(t,.3,.75),0,0])
 for(const s of [-1,1])k('stalk_'+(s<0?'l':'r'),t=>[-35*ramp(t,.35,.85),0,-s*25*ramp(t,.4,.9)])
 k('claw_r',t=>[18*Math.sin(Math.PI*ramp(t,0,.3))-12*ramp(t,.35,.8),0,0])
 k('claw_l',t=>[-10*ramp(t,.35,.8),0,0])
 legs(p,n=>k(n,t=>[0,0,side(n)*15*land(t,.3,.75)]))
},.6]
