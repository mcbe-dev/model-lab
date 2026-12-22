import {ramp,shudder,land,legs} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 const p=start('deckhand_puffin','flap','A puffin deckhand in a red knit cap runs errands along the rail. It waddles on orange feet with three silver sprats in its striped beak and beats its stubby wings to show off.',36,9,.6,1.1,'#ff5d8e',.7,.2,true)
 box('dark',0,8,1,7,8,8)
 box('foam',0,7.5,-3.1,5,6,1)
 box('foam',0,5,-1,5,2,5,0,0,0,.2)
 joint('tail',[0,6,5],'body',[4,0,0],[-12,0,0],.15)
 box('dark',0,6,6.5,5,1,3,0,-20)
 for(const s of sides){
  joint('wing_'+tag(s),[s*3.5,11,-1],'body',[0,0,2*s],[0,0,75*s],.05)
  box('dark',s*4,8.5,1,1,6,7)
  joint('stride_'+tag(s),[s*1.5,4.5,1],'body',[6,0,0],[0,0,0],s<0?0:.5)
  box('bronze',s*1.5,2.5,1,1,4,1)
  box('bronze',s*1.5,.5,.2,3,1,3)
  use('body')
 }
 joint('neck',[0,12,-1],'body',[4,0,0],[16,0,0],.1)
 p.joints.neck.gait={position:[0,0,-1],rate:2}
 box('dark',0,14.5,-1,6,5,6)
 for(const s of sides)box('foam',s*3.05,14.3,-1.5,1,3,4)
 box('foam',0,14,-4.1,4,3,1)
 box('bronze',0,13.5,-5.5,3,3,2)
 box('gold',0,13.5,-7,2,2,1)
 box('rose',0,13.3,-7.9,1,1,1)
 box('foam',0,12.3,-6,6,1,1)
 for(const s of sides)box('foam',s*1.5,11.6,-6,1,1,1)
 eyes(2.2,15,-4.7,'neck')
 joint('cap',[0,17,-1],'neck',[0,0,3],[-8,0,6],.3)
 box('rose',0,17.5,-1,6,2,6,0,0,0,.2)
 box('pearl',0,16.6,-1,7,1,7)
 box('pearl',0,19.2,-1,2,2,2)
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 for(const s of [-1,1])k('wing_'+(s<0?'l':'r'),t=>[0,0,s*70*(.5-.5*Math.cos(10*Math.PI*t))*drive(t)])
}
export const death=[2.2,'The death clip ruffles the stubby wings, folds the orange feet and settles the puffin onto its breast with the cap slipping off.',(k,p)=>{
 k('body',t=>[0,-4*land(t,.25,.7),0],'position')
 k('body',t=>[-8*ramp(t,.25,.7)+4*shudder(t),6*shudder(t,.2,4),4*ramp(t,.4,.9)])
 legs(p,n=>k(n,t=>[-80*land(t,.2,.6),0,0]))
 for(const s of [-1,1])k('wing_'+(s<0?'l':'r'),t=>[0,0,s*(40*Math.sin(Math.PI*ramp(t,0,.35))+10*ramp(t,.5,.9))])
 k('neck',t=>[-24*ramp(t,.35,.85),30*ramp(t,.4,.9),-8*ramp(t,.45,.9)])
 k('cap',t=>[-10*ramp(t,.5,.9),0,16*land(t,.5,.85)])
 k('tail',t=>[10*ramp(t,.4,.8),0,0])
},.7]
