import {ramp,shudder,land,legs} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 const p=start('bosun_gull','call','A herring gull serves as the crew\'s bosun in a navy cap. It struts the deck with a bobbing head and throws its beak open to call the watch.',36,11,.6,1.1,'#dfe9ea',.7,.2,true)
 box('foam',0,9,1,7,6,11)
 joint('tail',[0,10,6],'body',[4,0,0],[-10,0,0],.15)
 box('foam',0,10,8.5,5,1,5,0,-10)
 box('dark',0,10.5,11.4,5,1,1,0,-10)
 for(const s of sides){
  joint('wing_'+tag(s),[s*3.5,11,-2],'body',[0,0,2*s],[0,0,70*s],.05)
  box('foam',s*4,9.5,2,1,5,10)
  box('dark',s*4,9.5,8.5,1,3,3)
  joint('stride_'+tag(s),[s*1.5,7,1],'body',[6,0,0],[0,0,0],s<0?0:.5)
  box('blush',s*1.5,4,1,1,6,1)
  box('blush',s*1.5,.5,.2,3,1,3)
  use('body')
 }
 joint('neck',[0,11,-3],'body',[4,0,0],[24,0,0],.1)
 p.joints.neck.gait={position:[0,0,-1.2],rate:2}
 box('foam',0,13,-3.5,4,4,4)
 box('foam',0,15.5,-4.5,5,5,5)
 box('cloth',0,18.5,-4.5,6,2,6,5)
 box('cloth',0,17.8,-8,4,1,2)
 box('gold',0,18.6,-7.8,2,1,1)
 box('gold',0,15,-8.5,2,2,4)
 eyes(2.8,16,-5.5,'neck',true)
 joint('jaw',[0,14,-7],'neck',[0,0,0],[-28,0,0],.1)
 box('gold',0,13.5,-8.5,2,1,3)
 box('rose',0,13.5,-10.5,2,1,1)
}
export const death=[2.2,'The death clip ruffles the wings, folds the legs and settles the gull onto its breast with the head laid to one side.',(k,p)=>{
 k('body',t=>[0,-5.5*land(t,.25,.7),0],'position')
 k('body',t=>[-6*ramp(t,.25,.7)+4*shudder(t),6*shudder(t,.2,4),5*ramp(t,.4,.9)])
 legs(p,n=>k(n,t=>[-80*land(t,.2,.6),0,0]))
 for(const s of [-1,1])k('wing_'+(s<0?'l':'r'),t=>[0,0,s*(34*Math.sin(Math.PI*ramp(t,0,.35))+8*ramp(t,.5,.9))])
 k('neck',t=>[-30*ramp(t,.35,.85),35*ramp(t,.4,.9),-10*ramp(t,.45,.9)])
 k('jaw',t=>[-12*ramp(t,.5,.9),0,0])
 k('tail',t=>[8*ramp(t,.4,.8),0,0])
},.7]
