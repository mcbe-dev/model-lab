import {ramp,shudder,land,legs,beat} from './curves.mjs'

export function model({start,joint,use,box,line,eyes,tag,sides}){
 start('tow_retriever','tug','A chocolate retriever in an orange life vest brings the tow line ashore. It holds the rope in its jaws with a fender swinging from the end and shakes its head to haul it in.',44,10,.8,1.2,'#6b402f',.55,.24,true)
 box('fur',0,9,0,8,7,14)
 box('rose',0,10,-1.5,8,5,8,0,0,0,.3)
 for(const z of [-4,1])box('gold',0,10,z,8,5,1,0,0,0,.55)
 box('gold',0,12.8,-1.5,2,1,4)
 for(const [x,z,phase] of [[-2.5,-5,0],[2.5,-5,.5],[-2.5,5,.5],[2.5,5,0]]){
  joint('stride_'+(z<0?'f':'b')+tag(x),[x,7,z],'body',[6,0,0],[0,0,0],phase)
  box('fur',x,3.5,z,3,7,3)
  box('oak',x,.5,z-.5,3,1,4)
 }
 joint('tail',[0,11,6.5],'body',[0,18,0],[4,24,0],.15)
 box('fur',0,11.5,9.5,2,2,6,0,-20)
 box('oak',0,12.6,12.6,2,2,2,0,-20)
 joint('head',[0,12,-6],'body',[3,8,0],[0,0,0],.1)
 box('fur',0,15,-9,8,7,7)
 box('fur',0,13,-14,5,4,4)
 box('oak',0,11.2,-13.5,4,1,3)
 box('dark',0,14.5,-16.3,2,1,1)
 for(const s of sides)box('oak',s*2.5,16.3,-12.3,3,1,1)
 eyes(2.5,15,-12.8,'head')
 for(const s of sides){
  joint('ear_'+tag(s),[s*4,18,-9],'head',[0,0,-4*s],[0,0,-20*s],.25)
  box('oak',s*4.6,15.5,-9,1,5,4)
  use('head')
 }
 joint('rope',[0,12.5,-15],'head',[4,0,0],[0,0,0],.3)
 box('pearl',0,12.5,-15,9,1,1)
 line('pearl',4,12.5,6,6,-15,1)
 box('rose',6,4,-15,3,4,3)
 box('pearl',6,4,-15,3,1,3,0,0,0,.3)
 box('bronze',6,6.5,-15,1,1,1)
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 k('body',t=>[-3*drive(t),0,0])
 k('head',t=>[6*drive(t),20*beat(t,3)*drive(t),8*beat(t,3)*drive(t)])
 k('rope',t=>[0,0,-24*beat(t-.04,3)*drive(t)])
 k('tail',t=>[0,30*beat(t,4)*drive(t),0])
}
export const death=[2.2,'The death clip shakes the rope loose, folds the legs and lays the retriever down on its belly with its chin on the fender.',(k,p)=>{
 k('body',t=>[0,-5*land(t,.25,.7),0],'position')
 k('body',t=>[3*shudder(t)+2*ramp(t,.3,.8),5*shudder(t,.25,4),4*ramp(t,.35,.8)])
 legs(p,(n,[,,z])=>k(n,t=>[(z<0?72:-72)*land(t,.2,.65),0,0]))
 k('head',t=>[10*Math.sin(Math.PI*ramp(t,0,.3))-14*ramp(t,.4,.9),14*ramp(t,.4,.9),0])
 k('rope',t=>[20*ramp(t,.15,.5),0,30*ramp(t,.3,.7)])
 for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-10*ramp(t,.4,.85),0,-s*10*shudder(t,.3,5)])
 k('tail',t=>[20*ramp(t,.35,.8),20*shudder(t,.3,4),0])
},.7]
