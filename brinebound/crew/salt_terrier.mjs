import {ramp,fade,shudder,land,legs} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('salt_terrier','shake','A scruffy harbor terrier keeps watch in a yellow sou\'wester and a life-ring collar. After a dive it shakes the sea out of its coat from ears to tail.',40,12,.8,1.2,'#e3b26a',.55,.24,true)
 box('pearl',0,8,0,8,6,12)
 box('fur',0,10.5,1,8,2,8,0,0,0,.25)
 box('rose',0,10,-5,9,4,3,0,0,0,.2)
 for(const s of sides)box('pearl',s*3,10,-5,2,4,3,0,0,0,.45)
 joint('tail',[0,10,5.5],'body',[0,16,0],[0,28,0],.12)
 box('pearl',0,12,7.5,2,2,4,0,-45)
 box('fur',0,14,9.2,2,2,2,0,-45)
 for(const [x,z,phase] of [[-2.5,-4,0],[2.5,-4,.5],[-2.5,4,.5],[2.5,4,0]]){
  joint('stride_'+(z<0?'f':'b')+tag(x),[x,6,z],'body',[6,0,0],[0,0,0],phase)
  box('pearl',x,3,z,3,6,3)
  box('fur',x,.5,z-.5,3,1,4)
 }
 joint('head',[0,12,-5],'body',[3,8,0],[6,0,0],.1)
 box('pearl',0,15,-8,9,8,8)
 box('pearl',0,13,-13.5,5,4,3)
 box('dark',0,14.5,-15.3,2,1,1)
 box('fur',0,10.5,-13,5,2,3)
 for(const s of sides)box('fur',s*2.5,17.2,-12.3,3,1,1)
 eyes(2.5,15.5,-12.4,'head')
 for(const s of sides){
  joint('ear_'+tag(s),[s*4.5,18,-8],'head',[0,0,-5*s],[0,0,-35*s],.2)
  box('fur',s*5.2,16,-8,2,5,3)
  use('head')
 }
 joint('hat',[0,19,-8],'head',[2,0,2],[-12,0,6],.3)
 box('gold',0,19.5,-6,12,1,13)
 box('gold',0,21.5,-8,8,3,8)
 box('bronze',0,20.5,-8,9,1,9)
 box('gold',0,18.4,2,10,1,4,0,30)
}
export const death=[2.2,'The death clip gives one last shake, folds the legs and lays the terrier down on its belly with the chin and hat sunk onto its paws.',(k,p)=>{
 k('body',t=>[0,-4.5*land(t,.25,.7),0],'position')
 k('body',t=>[3*shudder(t)+3*ramp(t,.3,.8),5*shudder(t,.25,4),10*Math.sin(6*Math.PI*ramp(t,0,.3))*fade(t,.15,.3)+5*ramp(t,.35,.8)])
 legs(p,(n,[,,z])=>k(n,t=>[(z<0?70:-70)*land(t,.2,.65),0,0]))
 k('head',t=>[8*Math.sin(Math.PI*ramp(t,0,.3))-16*ramp(t,.4,.9),12*ramp(t,.4,.9),0])
 for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-15*ramp(t,.4,.85),0,-s*12*shudder(t,.3,5)])
 k('hat',t=>[-14*ramp(t,.45,.9),0,8*ramp(t,.5,.95)])
 k('tail',t=>[25*ramp(t,.35,.8),20*shudder(t,.3,4),0])
},.7]
