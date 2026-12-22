import {ramp,shudder,land} from './curves.mjs'

export function model({start,joint,use,box,lamp,sides}){
 start('lantern_maw','bite','A wreck fish lures salvagers with a hanging lamp. The lower jaw snaps shut beneath two rows of ivory teeth.',58,16,1.15,1.55,'#346d62',.94,.24)
 box('reef',0,17,1,15,12,21)
 box('oak',0,16,6,13,10,18)
 box('reef',0,21,-10,14,5,9)
 box('dark',0,15,-6,12,8,2)
 for(const z of [-7,7,12])box('bronze',0,17,z,16,13,2)
 for(const s of sides){
  box('dark',s*6,21,-12,4,5,6)
  box('light',s*6,21,-15,2,3,1)
  for(const z of [-4,0,4]){
   box('bronze',s*8,17,z,2,6,4)
   box('dark',s*9,17,z,1,4,3)
   box('light',s*9.5,17,z,1,2,2)
  }
  joint('fin'+(s+1),[s*6,12,2],'body',[12,0,14*s],[18,10*s,24*s],s*.18)
  box('bronze',s*10,10,3,9,2,6,-s*23,0,-s*20)
  use('body')
 }
 for(const x of [-5,-2,2,5])box('pearl',x,17,-15,1,4,1,x*.9)
 joint('jaw',[0,12,-4],'body',[5,0,0],[24,0,0])
 box('reef',0,9,-10,14,3,11)
 box('bronze',0,9,-15,15,3,2)
 for(const x of [-6,-3,0,3,6])box('pearl',x,12,-14,1,3,1)
 joint('tail',[0,17,14],'body',[0,18,0],[0,-32,0],.15)
 for(const s of sides)box('bronze',0,17+s*3,19,3,6,11,0,-s*28)
 use('body')
 for(let i=0;i<3;i++)box('bronze',0,24+i,2+i*3,3,4+i*2,3,0,24)
 joint('rod',[0,23,-6],'body',[4,0,3],[-17,0,0],.17)
 box('bronze',0,26,-8,2,2,8,0,48)
 box('bronze',0,29,-14,2,2,8)
 box('bronze',0,28,-19,2,2,5,0,-35)
 joint('lamp',[0,27,-21],'rod',[9,0,9],[26,0,0],.36)
 lamp(0,23,-22)
}
export const death=[2.2,'The death clip gapes the jaw, rolls the fish onto its side and lets the lamp sag by its mouth as it sinks to the seabed.',(k,p)=>{
 k('body',t=>[0,1.5*Math.sin(Math.PI*ramp(t,0,.35))-5.6*land(t,.5,.88),0],'position')
 k('body',t=>[-8*Math.sin(Math.PI*ramp(t,0,.4))+4*ramp(t,.5,.9),6*shudder(t,.3,5),-96*ramp(t,.3,.82)])
 k('jaw',t=>[26*ramp(t,.1,.45)-6*ramp(t,.6,.95),0,0])
 for(const s of [-1,1])k('fin'+(s+1),t=>[10*shudder(t,.4,6),0,-34*s*ramp(t,.1,.42)])
 k('tail',t=>[0,-30*shudder(t,.45,3),0])
 k('rod',t=>[-10*ramp(t,.15,.5)+8*ramp(t,.45,.85),0,14*ramp(t,.5,.9)])
 k('lamp',t=>[-14*ramp(t,.4,.9),0,40*ramp(t,.45,.9)+8*shudder(t,.6,4)])
},0.5]
