import {ramp,shudder,land,legs} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('galley_cat','stretch','A grey tabby keeps the galley free of mice in a sailor collar and a red neckerchief. When it wakes from a nap it stretches its front paws far forward with the tail held high.',38,7,.6,.9,'#9fb2bf',.55,.24,true)
 box('foam',0,7,0,6,5,12)
 for(const z of [-2,1.5,4.5])box('cloth',0,7.5,z,7,4,1)
 for(const [x,z,phase] of [[-2,-4,0],[2,-4,.5],[-2,4,.5],[2,4,0]]){
  joint('stride_'+(z<0?'f':'b')+tag(x),[x,5,z],'body',[6,0,0],[0,0,0],phase)
  box('foam',x,2.5,z,2,5,2)
  box('pearl',x,.5,z-.3,2,1,3)
 }
 joint('tail0',[0,8.5,5.5],'body',[4,12,0],[-20,0,0],.15)
 box('foam',0,11,6.5,2,6,2,0,15)
 joint('tail1',[0,13.5,7.5],'tail0',[6,16,0],[-16,0,0],.25)
 box('cloth',0,15.5,7,2,5,2,0,-15)
 use('body')
 box('cloth',0,9.9,-4.5,7,1,3,0,0,0,.2)
 box('rose',0,8.5,-6.6,3,2,1)
 box('rose',0,6.8,-6.6,1,2,1)
 joint('head',[0,10,-6],'body',[3,8,0],[10,0,0],.1)
 box('foam',0,12,-8.5,7,6,6)
 box('cloth',0,14.8,-8.5,3,1,6,0,0,0,.2)
 box('pearl',0,10.8,-11.8,3,2,1)
 box('pink',0,11.6,-12.4,1,1,1)
 eyes(2,12.8,-11.8,'head')
 for(const s of sides){
  joint('ear_'+tag(s),[s*2.5,15,-8.5],'head',[0,0,-3*s],[0,0,-14*s],.2)
  box('foam',s*2.5,15.5,-8.5,3,2,2)
  box('foam',s*2.5,17,-8.5,1,1,2)
  box('pink',s*2.5,15.5,-9.6,1,1,1)
  use('head')
 }
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 k('body',t=>[10*drive(t),0,0])
 k('body',t=>[0,-1.5*drive(t),-1*drive(t)],'position')
 for(const s of ['l','r']){
  k('stride_f'+s,t=>[-62*drive(t),0,0])
  k('stride_b'+s,t=>[-12*drive(t),0,0])
 }
 k('head',t=>[-8*drive(t),0,0])
 k('tail0',t=>[-26*drive(t),0,0])
}
export const death=[2.2,'The death clip arches the back, lowers the cat onto its belly and curls the tail around its paws with the ears laid flat.',(k,p)=>{
 k('body',t=>[0,1*Math.sin(Math.PI*ramp(t,0,.25))-4*land(t,.3,.75),0],'position')
 k('body',t=>[-4*Math.sin(Math.PI*ramp(t,0,.25))+2*ramp(t,.4,.8),6*shudder(t,.25,4),0])
 legs(p,(n,[,,z])=>k(n,t=>[(z<0?70:-70)*land(t,.25,.7),0,0]))
 k('head',t=>[-10*ramp(t,.4,.9),-20*ramp(t,.4,.9),0])
 for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-20*ramp(t,.35,.8),0,s*24*ramp(t,.35,.8)])
 k('tail0',t=>[70*ramp(t,.35,.85),-30*ramp(t,.4,.9),0])
 k('tail1',t=>[20*ramp(t,.4,.9),-40*ramp(t,.45,.95),0])
},.75]
