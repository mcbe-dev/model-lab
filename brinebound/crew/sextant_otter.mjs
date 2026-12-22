import {ramp,fade,shudder,land,legs} from './curves.mjs'

export function model({start,joint,use,box,line,eyes,tag,sides}){
 start('sextant_otter','sight','A sea otter navigates for the salvage crew. It stands up on its hind legs in a teal neckerchief and raises a brass sextant to one eye to take a sighting.',40,10,.7,1.3,'#8e5a3b',.5,.22,true)
 box('fur',0,9.5,0,6,10,5)
 box('pearl',0,9.5,-2.8,4,8,1)
 box('fur',0,5.5,.5,7,4,6)
 box('reef',0,13.5,0,7,2,6,0,0,0,.2)
 box('reef',0,12,-3.3,3,2,1)
 joint('head',[0,14,0],'body',[3,8,2],[-6,12,0],.12)
 box('fur',0,16.5,-.5,8,5,6)
 box('pearl',0,15.5,-3.7,6,3,1)
 box('pearl',0,15,-4.5,4,2,2)
 box('dark',0,16.3,-5.6,2,1,1)
 for(const s of sides){
  box('fur',s*4.2,18,.5,1,1,2)
  box('pearl',s*3,15,-4.8,2,1,1)
 }
 eyes(2,17.5,-3.8,'head')
 joint('tail',[0,4.5,3],'body',[0,10,0],[0,-14,0],.2)
 box('fur',0,2,7,4,2,8,0,12)
 box('oak',0,1.2,11,3,1,2,0,12)
 for(const s of sides){
  joint('stride_'+tag(s),[s*2,5,0],'body',[6,0,0],[0,0,0],s<0?0:.5)
  box('fur',s*2,2.5,0,3,5,3)
  box('oak',s*2,.5,-1.2,3,1,3)
  joint('arm_'+tag(s),[s*3.5,12,-1],'body',[3,0,-2*s],s<0?[55,0,8]:[112,0,-8],.15)
  box('fur',s*3.5,10,-2,2,5,2,0,30)
  box('pearl',s*3.3,8,-3.2,2,2,2)
  use('body')
 }
 joint('sextant',[3,8,-3.5],'arm_r',[4,0,0],[-30,0,0],.3)
 box('gold',3,7,-4.5,4,1,1)
 line('gold',1,7,3,11,-4.5,1)
 line('gold',5,7,3,11,-4.5,1)
 box('bronze',3,10,-5.5,1,1,4)
 box('shine',3,10,-7.7,1,1,1)
}
export const death=[2.4,'The death clip sits the otter down, tips it onto its back like a floating otter and lays the sextant on its chest with the paws in the air.',(k,p)=>{
 const fall=t=>land(t,.35,.8,.95)
 k('body',t=>[85*fall(t),4*shudder(t,.3,3),0])
 k('body',t=>[0,-2*ramp(t,.1,.35),0],'position')
 legs(p,n=>k(n,t=>[-20*ramp(t,.1,.35)*fade(t,.4,.6)+40*ramp(t,.5,.95),0,0]))
 for(const s of [-1,1])k('arm_'+(s<0?'l':'r'),t=>[60*ramp(t,.4,.9),0,-s*10*ramp(t,.5,.9)])
 k('sextant',t=>[-40*ramp(t,.5,.9),0,0])
 k('head',t=>[-15*ramp(t,.5,.9),0,10*ramp(t,.55,.95)])
 k('tail',t=>[85*ramp(t,.35,.8),0,0])
},.8]
