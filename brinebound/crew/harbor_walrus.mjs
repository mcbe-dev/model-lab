import {ramp,shudder,land,legs,side} from './curves.mjs'

export function model({start,joint,use,box,port,eyes,tag,sides}){
 start('harbor_walrus','bellow','An old harbor walrus hauls out on the salvage dock. Brass caps protect its long tusks, and when it rears up its bristled muzzle bellows across the port.',64,10,1.4,1.1,'#8e5a3b',.6,.22,true)
 box('fur',0,7,1,16,12,18)
 box('fur',0,6,0,18,8,14)
 box('fur',0,13.5,1,12,2,14)
 box('fur',0,15,2,8,1,10)
 box('fur',0,5.5,12,12,9,8)
 box('fur',0,10.5,12,8,1,6)
 // A heavy neck fold sits between the shoulders and the head.
 box('fur',0,9.5,-7.5,14,9,2,0,0,0,.3)
 joint('head',[0,11,-6],'body',[3,6,2],[24,0,0],.12)
 box('fur',0,12,-11.5,13,10,9)
 box('blush',0,9.5,-17.5,12,6,3)
 for(const s of sides){
  box('blush',s*3,9.5,-19.3,5,5,1)
  for(const y of [8.5,10.5])box('pearl',s*3,y,-19.9,3,1,1)
  box('dark',s*1.8,12.8,-18,1,1,1)
  box('pearl',s*3,4.5,-18.5,2,7,2)
  box('bronze',s*3,2,-18.5,3,2,3)
 }
 eyes(4.5,14.5,-16.3,'head')
 joint('jaw',[0,8,-15],'head',[0,0,0],[-22,0,0],.15)
 box('blush',0,6,-16.5,7,2,3)
 for(const s of sides){
  joint('stride_'+tag(s),[s*7,5,-4],'body',[5,0,0],[0,0,0],s<0?0:.5)
  box('fur',s*8.5,3.5,-5,3,5,4)
  box('oak',s*10.5,1,-6.5,6,2,9,0,0,-s*20)
  use('body')
 }
 joint('tail',[0,4,15],'body',[0,10,0],[8,0,0],.25)
 for(const s of sides)box('oak',s*3,1,19,4,2,7,0,0,s*25)
}
export const death=[2.4,'The death clip lets one last bellow fade, sags the head onto the dock and splays the flippers.',(k,p)=>{
 k('head',t=>[14*Math.sin(Math.PI*ramp(t,0,.35))-8*ramp(t,.4,.85),18*ramp(t,.45,.9),-10*ramp(t,.45,.9)])
 k('jaw',t=>[-14*Math.sin(Math.PI*ramp(t,0,.35))-6*ramp(t,.6,.9),0,0])
 k('body',t=>[0,-1*land(t,.3,.75),0],'position')
 k('body',t=>[2*shudder(t),0,-5*ramp(t,.4,.9)])
 legs(p,n=>k(n,t=>[0,-side(n)*25*ramp(t,.35,.85),0]))
 k('tail',t=>[-5*ramp(t,.4,.85),0,0])
},.75]
