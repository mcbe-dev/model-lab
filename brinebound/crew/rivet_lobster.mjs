import {ramp,shudder,land,legs,side,beat} from './curves.mjs'

export function model({start,joint,use,box,line,tag,sides}){
 start('rivet_lobster','snip','A lobster in riveted brass plate inspects the hull welds. It creeps along on thin legs with its long feelers swaying, then raises both claws and snips them open and shut.',40,4,.8,.6,'#d83356',.6,.3,true)
 box('rose',0,4,-1,6,4,7)
 box('bronze',0,6.3,-1,5,1,6)
 for(const [x,z] of [[-2,-3],[2,-3],[-2,1],[2,1]])box('gold',x,6.9,z,1,1,1)
 box('rose',0,4,-5.5,4,3,2)
 joint('tail0',[0,4,2.5],'body',[4,0,0],[-10,0,0],.15)
 box('rose',0,4,4,5,3,3)
 box('bronze',0,5.6,4,4,1,2)
 joint('tail1',[0,4,5.5],'tail0',[6,0,0],[-16,0,0],.25)
 box('rose',0,3.7,7,4,3,3)
 box('blush',0,3,9.5,6,1,3)
 for(const s of sides){
  joint('stalk_'+tag(s),[s*1.2,5,-6],'body',[3,0,2*s],[12,0,-8*s],.2+s*.05)
  box('rose',s*1.2,6,-6.2,1,2,1)
  joint('blink_'+tag(s),[s*1.2,7.5,-6.2],'stalk_'+tag(s))
  box('dark',s*1.2,7.5,-6.2,1,1,1)
  box('shine',s*1.2,8.5,-6.2,1,1,1)
  joint('feeler_'+tag(s),[s*.8,4.5,-6.5],'body',[4,8*s,0],[-10,12*s,0],.3+s*.1)
  box('blush',s*2.2,6.5,-11,1,1,9,0,24,-s*15)
  for(const i of [0,1,2]){
   const z=-2.5+i*2.5
   joint('stride_'+tag(s)+i,[s*2.5,3,z],'body',[6,0,0],[0,0,0],i*.33+(s>0?.17:0))
   line('rose',s*2.5,3,s*5,2,z,1)
   line('blush',s*5,2,s*6,.5,z,1)
  }
  joint('claw_'+tag(s),[s*2.5,4,-5],'body',[3,4*s,0],[28,-14*s,0],.15)
  box('rose',s*3.5,4,-7,2,2,4,0,0,-s*18)
  box('rose',s*4.5,4.5,-10.5,4,3,4)
  box('bronze',s*4.5,6.1,-10.5,3,1,3)
  joint('nipper_'+tag(s),[s*4.5,5.5,-12],'claw_'+tag(s),[0,0,0],[30,0,0],.1)
  box('blush',s*4.5,5.5,-13.5,3,1,3)
  use('body')
 }
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 for(const s of ['l','r'])k('nipper_'+s,t=>[34*Math.abs(beat(t,3))*drive(t),0,0])
}
export const death=[2,'The death clip snaps the claws once more, splays the legs and lets the lobster sink with its claws and tail fan flat on the floor.',(k,p)=>{
 k('body',t=>[0,-2*land(t,.25,.7),0],'position')
 k('body',t=>[-3*ramp(t,.3,.75)+2*shudder(t),5*shudder(t,.25,4),0])
 legs(p,n=>k(n,t=>[0,0,-side(n)*(10*shudder(t,.3,6)+28*land(t,.25,.7))]))
 for(const s of ['l','r']){
  k('claw_'+s,t=>[22*Math.sin(Math.PI*ramp(t,0,.3))-8*ramp(t,.35,.8),(s==='l'?16:-16)*ramp(t,.35,.85),0])
  k('nipper_'+s,t=>[30*Math.sin(Math.PI*ramp(t,.05,.25))+12*ramp(t,.6,.9),0,0])
  k('stalk_'+s,t=>[-35*ramp(t,.35,.85),0,(s==='l'?20:-20)*ramp(t,.4,.9)])
  k('feeler_'+s,t=>[22*ramp(t,.4,.9),0,0])
 }
 k('tail0',t=>[8*ramp(t,.35,.8),0,0])
 k('tail1',t=>[10*ramp(t,.4,.85),0,0])
},.6]
