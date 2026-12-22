import {ramp,shudder,land} from './curves.mjs'

export function model({start,joint,use,box,port,tag,sides}){
 start('bell_snail','hide','A sea snail carries a tiny verdigris diving bell for a shell, with a glowing porthole above its head. When startled it pulls its head and eyestalks under the bell.',36,5,.6,.7,'#31746b',.55,.3,true)
 box('pearl',0,1.5,0,6,3,14)
 box('blush',0,.5,0,7,1,15,0,0,0,.1)
 box('reef',0,7,2.5,9,6,9)
 box('reef',0,11,2.5,7,2,7)
 box('bronze',0,4.5,2.5,10,1,10)
 box('bronze',0,12.5,2.5,3,1,3)
 box('dark',0,13.5,2.5,1,1,1)
 for(const s of sides)box('bronze',s*4.6,7,2.5,1,1,6)
 port(0,7.5,-2.4,3)
 joint('head',[0,3,-6],'body',[3,6,0],[-10,0,0],.15,[0,-.5,4])
 box('pearl',0,3.5,-8.5,4,3,4)
 box('blush',0,2.4,-10.6,2,1,1)
 for(const s of sides){
  joint('stalk_'+tag(s),[s*1.2,5,-9],'head',[6,0,3*s],[60,0,-10*s],.2+s*.05)
  box('pearl',s*1.2,6.5,-9,1,3,1,-s*8)
  joint('blink_'+tag(s),[s*1.4,8.5,-9],'stalk_'+tag(s))
  box('dark',s*1.4,8.5,-9,1,1,1)
  box('shine',s*1.4,9.5,-9,1,1,1)
  use('head')
 }
 joint('tail',[0,1.5,6],'body',[0,8,0],[0,0,0],.3)
 box('pearl',0,1.5,8.5,4,2,4)
}
export const death=[2.2,'The death clip draws the eyestalks in, tips the diving bell over onto its side and lets the head slump onto the floor.',(k,p)=>{
 k('body',t=>[0,0,0],'position')
 k('body',t=>[4*shudder(t,.3,5),0,40*land(t,.35,.8)])
 k('head',t=>[-14*ramp(t,.45,.9),0,-30*ramp(t,.45,.9)])
 k('head',t=>[0,0,2*Math.sin(Math.PI*ramp(t,0,.35))],'position')
 for(const s of [-1,1])k('stalk_'+(s<0?'l':'r'),t=>[50*Math.sin(Math.PI*ramp(t,0,.4))+20*ramp(t,.5,.9),0,-s*20*ramp(t,.5,.9)])
 k('tail',t=>[0,10*ramp(t,.4,.8),0])
},.8]
