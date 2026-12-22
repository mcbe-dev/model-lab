import {ramp,shudder,land} from './curves.mjs'

export function model({start,joint,use,box,line,eyes,tag,sides}){
 start('anchor_seahorse','swing','A brass-ridged seahorse drifts upright with its tail wrapped around a small ship anchor. It curls the tail tight and swings the anchor like a pendulum.',46,20,.6,2.2,'#e9ad25',.55,.2)
 box('gold',0,25,0,6,7,5)
 box('pearl',0,25,-3,4,6,2)
 for(const y of [23,25,27])box('bronze',0,y,0,7,1,6)
 box('gold',0,20,.5,5,4,4)
 joint('head',[0,28,0],'body',[3,6,0],[10,0,0],.12)
 box('gold',0,31,-.5,5,5,6)
 box('gold',0,30.5,-5.5,2,2,5)
 box('bronze',0,30.5,-8.5,3,3,1)
 box('bronze',0,34.5,.5,2,3,2,10)
 box('bronze',0,32,3,1,4,2)
 eyes(2.8,31.5,-1.5,'head',true)
 for(const s of sides){
  joint('fin_'+tag(s),[s*2.5,29,1],'head',[0,30*s,0],[0,45*s,0],.1)
  box('blush',s*3,29,1.5,1,2,2)
  use('head')
 }
 joint('fin',[0,24,2.5],'body',[0,30,0],[0,40,0],.05)
 box('blush',0,24.5,3.5,1,5,3)
 joint('tail0',[0,18.5,1],'body',[3,0,0],[10,0,0],.1)
 box('gold',0,16.5,1.5,3,4,3)
 box('bronze',0,16.5,1.5,4,1,4)
 joint('tail1',[0,14.5,2],'tail0',[4,0,0],[14,0,0],.2)
 box('gold',0,12.5,2,2,4,2)
 joint('tail2',[0,10.5,2],'tail1',[5,0,0],[20,0,0],.3)
 box('gold',0,9.5,1,2,2,3)
 box('gold',0,8.5,-1,2,2,2)
 joint('anchor',[0,8.5,-1.5],'tail2',[6,0,4],[-26,0,-14],.4)
 box('bronze',0,8,-1.5,3,3,1)
 box('bronze',0,4.5,-1.5,1,5,1)
 box('bronze',0,6.5,-1.5,5,1,1)
 for(const s of sides){
  line('bronze',0,2.5,s*2.5,4,-1.5,1)
  box('gold',s*2.8,4.6,-1.5,2,2,1)
 }
}
export const death=[2.4,'The death clip loosens the tail, lets the anchor drop to the seabed and lays the seahorse down on its side beside it.',(k,p)=>{
 k('body',t=>[0,-8*land(t,.25,.8),0],'position')
 k('body',t=>[6*shudder(t),0,80*land(t,.3,.8)])
 k('head',t=>[-10*ramp(t,.4,.9),0,0])
 ;[10,15,25].forEach((d,i)=>k('tail'+i,t=>[-d*ramp(t,.2+i*.05,.6+i*.05),0,0]))
 k('anchor',t=>[0,0,-70*land(t,.2,.7)])
 k('fin',t=>[0,30*shudder(t,.4,4),0])
},.8]
