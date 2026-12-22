import {ramp,fade,shudder,land,legs,side,beat} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('buoy_sea_lion','balance','A harbor sea lion performs for the dock crew. It props itself up on its front flippers and balances a striped marker buoy on its nose, spinning it without ever letting it fall.',44,9,.8,1.4,'#7f6a5c',.55,.22,true)
 box('seal',0,6,3,9,7,10)
 box('seal',0,10.5,-2,8,8,6)
 box('pearl',0,10,-5.2,5,6,1)
 for(const s of sides){
  joint('stride_'+tag(s),[s*4,9,-2.5],'body',[6,0,0],[0,0,0],s<0?0:.5)
  box('seal',s*5,5,-3.5,2,8,3,s*12)
  box('seal',s*5.8,.5,-4.5,3,1,5)
  use('body')
 }
 joint('tail',[0,4,8],'body',[0,12,0],[6,0,0],.2)
 for(const s of sides)box('seal',s*2.5,1,11,3,2,6,0,0,s*20)
 joint('head',[0,14,-2],'body',[3,6,0],[-14,0,0],.1)
 box('seal',0,17,-3,6,6,6)
 box('seal',0,15.8,-7,4,3,2)
 box('dark',0,16.9,-8.2,2,1,1)
 for(const s of sides){
  box('pearl',s*1.8,15.3,-8.2,1,1,1)
  box('seal',s*3.3,18.5,-2.5,1,1,1)
 }
 eyes(1.8,18.3,-6.3,'head')
 joint('ball',[0,20,-5],'head',[0,6,4],[0,0,0],.3)
 box('rose',0,22,-5,4,4,4)
 box('pearl',0,22,-5,5,1,5)
 box('gold',0,24.5,-5,2,1,2)
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 k('ball',t=>[0,720*ramp(t,.12,.82),7*beat(t,2)*drive(t)])
 k('ball',t=>[1.2*beat(t,2)*drive(t),0,0],'position')
}
export const death=[2.4,'The death clip wobbles the buoy off its nose, lays the sea lion flat on its belly and rolls the buoy away across the floor.',(k,p)=>{
 k('body',t=>[0,-3*land(t,.3,.75),0],'position')
 k('body',t=>[-18*land(t,.3,.75)+2*shudder(t),0,4*ramp(t,.5,.9)])
 legs(p,n=>k(n,t=>[30*land(t,.3,.75),0,side(n)*40*ramp(t,.35,.8)]))
 k('head',t=>[-10*ramp(t,.35,.8),16*ramp(t,.45,.9),0])
 k('tail',t=>[50*ramp(t,.4,.85),0,0])
 k('ball',t=>[0,0,-30*Math.sin(Math.PI*ramp(t,0,.25))-200*ramp(t,.3,.9)])
 k('ball',t=>[9*ramp(t,.3,.9)+1.5*beat(t,2)*fade(t,0,.25),5*Math.sin(Math.PI*ramp(t,.25,.45))-13.6*ramp(t,.35,.62),0],'position')
},.75]
