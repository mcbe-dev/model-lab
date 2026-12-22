import {ramp,fade,shudder,land} from './curves.mjs'

export function model({start,joint,box,helmet,lamp,sides}){
 start('wreck_lamplighter','signal','A brass-helmeted diver lifts a caged lamp to signal the crew. A diagonal rope and torn red sash mark the old salvage guild.',48,18,1,2.2,'#795038',.49,.19,true)
 box('cloth',0,16,0,12,12,8)
 box('reef',0,18,0,13,8,9)
 box('oak',0,13,0,14,3,10)
 box('gold',0,13,-5,4,4,2)
 box('dark',0,13,-6,2,2,1)
 box('bronze',0,18,6,10,12,4)
 for(let i=-5;i<=5;i++)box('pearl',i,18+i*.54,-5,2,2,2,27,0,0,i%2*.07)
 joint('visor',[0,22,0],'body',[2,6,0],[5,28,0],.25)
 helmet(29,7)
 joint('sash',[-4,12,-4],'body',[6,0,5],[-16,0,-9])
 box('rose',-5,9,-5,5,7,1,-16)
 box('rose',-7,6,-5,2,4,1,-16)
 for(const s of sides){
  joint('boot'+(s+1),[s*3.4,11,0],'body',[s*7,0,0],[s*6,0,0])
  box('cloth',s*3.4,7,0,5,9,6)
  box('bronze',s*3.4,5,0,6,2,7)
  box('oak',s*3.4,2, -.8,6,4,8)
  joint('sleeve'+(s+1),[s*7,21,0],'body',[-s*5,0,2*s],s<0?[44,0,-17]:[-20,0,25],.15)
  box('cloth',s*9,18,0,5,9,6,s*24)
  box('bronze',s*8,21,0,6,3,7,s*24)
  box('bronze',s*10,15,0,5,2,6,s*24)
  box('dark',s*11,13,s<0?-3:0,5,5,s<0?10:5)
 }
 joint('lantern',[-11,12,-7],'sleeve0',[6,0,6],[-41,0,18],.31)
 lamp(-11,7,-7)
}
export const death=[2.4,'The death clip lowers the lamp, buckles the knees and topples the diver backwards onto the air tank.',(k,p)=>{
 // The diver topples backwards around the buckled knees, not the hips.
 const fall=t=>land(t,.4,.82,.95),tip=t=>-12*ramp(t,0,.15)*fade(t,.15,.4)+90*fall(t),knee=10,rad=Math.PI/180
 k('body',t=>[tip(t),4*shudder(t,.3,3),3*Math.sin(Math.PI*ramp(t,0,.45))])
 k('body',t=>{const a=tip(t)*rad;return [0,-.5*ramp(t,.12,.4)+knee*(Math.cos(a)-1)+1.5*fall(t),knee*Math.sin(a)]},'position')
 for(const s of [-1,1]){
  k('boot'+(s+1),t=>[-8*ramp(t,.15,.45)*fade(t,.5,.85)+(s<0?-8:6)*ramp(t,.6,.95),0,s*4*ramp(t,.5,.9)])
  k('sleeve'+(s+1),t=>s<0?[-30*ramp(t,.05,.35)*fade(t,.45,.8)-24*ramp(t,.6,.95),0,-38*ramp(t,.45,.9)]:[12*ramp(t,.1,.4)-36*ramp(t,.55,.95),0,48*ramp(t,.45,.9)])
 }
 k('lantern',t=>[34*ramp(t,.1,.45)-12*ramp(t,.6,.95),0,20*ramp(t,.55,.95)])
 k('visor',t=>[0,-18*ramp(t,.1,.5),0])
 k('sash',t=>[-14*ramp(t,.45,.85),0,10*ramp(t,.5,.95)])
},0]
