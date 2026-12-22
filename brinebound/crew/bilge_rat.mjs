import {ramp,shudder,land,legs} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('bilge_rat','sniff','A bilge rat hauls a corked message bottle strapped to its back. Its round pink ears swivel while it lifts its nose to sniff the salty air.',38,6,.6,.7,'#514756',.55,.28,true)
 box('cloth',0,5,1,7,6,10)
 box('oak',0,6.5,1,8,5,2)
 for(const [x,z,phase] of [[-2.5,-2.5,0],[2.5,-2.5,.5],[-2.5,4,.5],[2.5,4,0]]){
  joint('stride_'+(z<0?'f':'b')+tag(x),[x,3,z],'body',[7,0,0],[0,0,0],phase)
  box('cloth',x,1.5,z,2,3,2)
  box('pink',x,.5,z-.6,2,1,2)
 }
 joint('bottle',[0,8,1],'body',[2,0,3],[-8,0,0],.25)
 box('reef',0,10,1.5,4,4,7)
 box('pearl',0,10,1.5,4,4,3,0,0,0,.2)
 box('reef',0,10,6,2,2,2)
 box('oak',0,10,7.5,2,2,1)
 joint('head',[0,6,-4],'body',[3,6,0],[18,14,0],.1)
 box('cloth',0,7,-6,6,5,5)
 box('cloth',0,6,-9.5,3,3,3)
 box('pink',0,6.8,-11.3,1,1,1)
 box('pearl',0,4.6,-10.6,1,1,1)
 for(const s of sides)box('pearl',s*2,6,-10.2,2,1,1)
 eyes(1.8,8,-8.8,'head')
 for(const s of sides){
  joint('ear_'+tag(s),[s*2.5,9,-5],'head',[0,8*s,0],[0,-30*s,0],.2)
  box('cloth',s*3.5,10.5,-5,4,4,1)
  box('pink',s*3.5,10.3,-5.6,2,2,1)
  use('head')
 }
 joint('tail0',[0,4,6],'body',[0,16,0],[0,-20,0],.15)
 box('pink',0,3.5,9,1,1,6,0,10)
 joint('tail1',[0,3,12],'tail0',[0,22,0],[0,-25,0],.3)
 box('pink',0,2.5,14.5,1,1,6,0,0,-20)
}
export const death=[2,'The death clip twitches the whiskers, curls the rat up with its nose on its paws and wraps the tail around the bottle.',(k,p)=>{
 k('body',t=>[0,-2*land(t,.25,.7),0],'position')
 k('body',t=>[3*shudder(t),6*shudder(t,.25,4),0])
 legs(p,(n,[,,z])=>k(n,t=>[(z<0?60:-60)*land(t,.2,.65),0,0]))
 k('head',t=>[-18*ramp(t,.3,.8),20*ramp(t,.35,.85),0])
 for(const s of [-1,1])k('ear_'+(s<0?'l':'r'),t=>[-20*ramp(t,.4,.85),0,s*15*ramp(t,.4,.85)])
 k('tail0',t=>[0,40*ramp(t,.3,.8),0])
 k('tail1',t=>[0,50*ramp(t,.35,.85),0])
 k('bottle',t=>[0,0,-12*land(t,.4,.85)])
},.7]
