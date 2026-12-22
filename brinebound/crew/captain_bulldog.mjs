import {ramp,shudder,land,legs,side} from './curves.mjs'

export function model({start,joint,box,eyes,tag,sides}){
 start('captain_bulldog','salute','A stout old bulldog skippers the harbor tug. It wears a captain\'s cap and keeps a corncob pipe in the corner of its jowls, and it lifts one paw to the brim to salute passing ships.',44,8,.9,1.1,'#d7a871',.55,.24,true)
 box('pearl',0,7.5,.5,10,7,11)
 box('pearl',0,7,-5,11,6,3)
 box('fur',3,9.5,2,4,4,6,0,0,0,.2)
 box('reef',0,10.5,-4.5,11,2,4,0,0,0,.2)
 box('gold',0,9,-6.9,2,2,1)
 for(const [x,z,phase] of [[-3.5,-4,0],[3.5,-4,.5],[-3,4,.5],[3,4,0]]){
  joint('stride_'+(z<0?'f':'b')+tag(x),[x,5,z],'body',[6,0,0],[0,0,0],phase)
  box('pearl',x,2.5,z,3,5,3)
  box('fur',x,.5,z-.5,3,1,4)
 }
 joint('tail',[0,9,6],'body',[0,18,0],[0,24,0],.15)
 box('pearl',0,9.5,6.5,2,2,2)
 joint('head',[0,10,-5],'body',[2,6,0],[-4,0,0],.1)
 box('pearl',0,12.5,-8.5,11,8,7)
 box('blush',0,10,-12.5,9,4,2)
 box('pearl',0,8.5,-11.5,7,2,4)
 for(const s of sides)box('shine',s*2,9.9,-13.6,1,1,1)
 box('dark',0,12,-13.2,3,2,1)
 box('blush',0,13.8,-12.4,5,1,1)
 eyes(3,14.5,-12.4,'head')
 for(const s of sides)box('fur',s*5.5,16,-8,2,2,3,s*20)
 box('oak',-3.5,10,-14,1,1,3)
 box('oak',-3.5,11,-15.5,2,3,2)
 box('dark',-3.5,12.6,-15.5,1,1,1)
 joint('hat',[0,16,-8],'head',[2,0,1],[-6,0,0],.3)
 box('cloth',0,17.5,-8,10,3,8)
 box('foam',0,19.3,-8,11,1,9)
 box('dark',0,16,-13,8,1,3)
 box('gold',0,17.5,-12.3,2,2,1)
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 k('body',t=>[14*drive(t),0,3*drive(t)])
 k('body',t=>[0,.8*drive(t),0],'position')
 k('stride_fl',t=>[-120*drive(t),0,-30*drive(t)])
 for(const s of ['l','r'])k('stride_b'+s,t=>[-14*drive(t),0,0])
 k('head',t=>[-6*drive(t),-6*drive(t),4*drive(t)])
 k('hat',t=>[-5*drive(t),0,0])
}
export const death=[2.4,'The death clip lowers the saluting paw, settles the bulldog onto its belly and tips the cap down over its eyes.',(k,p)=>{
 k('body',t=>[0,-4*land(t,.3,.75),0],'position')
 k('body',t=>[2*shudder(t)+3*ramp(t,.35,.8),4*shudder(t,.25,3),0])
 legs(p,(n,[,,z])=>k(n,t=>[(z<0?75:-70)*land(t,.25,.7),0,(z<0?0:side(n)*-10)*ramp(t,.4,.8)]))
 k('head',t=>[-14*ramp(t,.4,.9),0,6*ramp(t,.5,.9)])
 k('hat',t=>[24*land(t,.55,.85),0,6*ramp(t,.6,.95)])
 k('tail',t=>[0,18*shudder(t,.3,4),0])
},.75]
