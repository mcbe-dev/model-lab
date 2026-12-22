import {ramp,fade,shudder,land} from './curves.mjs'

export function model({start,joint,box,sides}){
 const p=start('cannon_eel','lunge','A moray has made its den in a sunken bronze cannon. Its banded head sways from the muzzle, then lunges out with the jaw wide before slipping back inside.',54,10,.9,1.1,'#a8622f',.7,.24,true)
 box('oak',0,4,2,12,3,18)
 for(const s of sides)box('oak',s*5,8,3,2,6,15)
 box('bronze',0,11,0,8,8,20)
 box('bronze',0,11,0,10,6,20)
 box('bronze',0,11,0,6,10,20)
 box('bronze',0,11,-10.5,12,8,2)
 box('bronze',0,11,-10.5,8,12,2)
 box('bronze',0,11,4,12,8,2)
 box('bronze',0,11,4,8,12,2)
 box('bronze',0,11,11,6,6,2)
 box('gold',0,11,12.5,3,3,2)
 box('reef',2,16.2,-3,4,1,7)
 box('reef',-2,16.2,7,3,1,4)
 box('dark',0,11,-12,6,6,1)
 joint('neck',[0,11,-10],'body',[3,10,0],[-6,0,0],0,[0,0,-6])
 box('reef',0,11,-12,4,4,14)
 box('gold',0,11,-15,5,5,1)
 box('rose',0,13.6,-15,1,2,6)
 joint('head',[0,11,-19],'neck',[4,8,3],[12,0,0],.15)
 box('reef',0,12,-22,5,3,6)
 box('gold',0,12,-20,6,4,1)
 box('reef',0,13.6,-22,3,1,4)
 for(const s of sides)box('light',s*2.8,12.5,-23,1,1,1)
 for(const x of [-1.5,1.5])box('pearl',x,10,-24.4,1,1,1)
 joint('jaw',[0,10.5,-19],'head',[4,0,0],[-34,0,0],.2)
 box('reef',0,9.5,-22,4,2,6)
 for(const x of [-1.5,1.5])box('pearl',x,11,-24,1,1,1)
 // Each wheel turns on its own axle so the carriage can roll. The rim rests on the seabed.
 for(const s of sides)for(const [i,z] of [-5,8].entries()){
  const y=3.5
  joint('wheel_'+(s<0?'l':'r')+i,[s*7,y,z],'body')
  // Three stacked rims keep the corners within a third of a pixel of the radius, so the rolling wheel never bobs.
  box('dark',s*7,y,z,2,7,3)
  box('dark',s*7,y,z,2,3,7)
  box('dark',s*7,y,z,2,5,5)
  box('oak',s*7.6,y,z,1,5,1)
  box('oak',s*7.6,y,z,1,1,5)
  box('bronze',s*8.2,y,z,1,2,2)
 }
 p.wheel=3.5
}
export const death=[2,'The death clip slides the moray out of the muzzle until its head rests on the seabed with the jaw ajar.',(k,p)=>{
 k('body',t=>[0,0,0],'position')
 k('body',t=>[2.5*Math.sin(Math.PI*ramp(t,.6,.78))*fade(t,.7,.9),0,1.5*shudder(t,.4,4)])
 k('neck',t=>[0,-.5*ramp(t,.4,.8),-3*Math.sin(Math.PI*ramp(t,0,.3))-8*ramp(t,.3,.7)],'position')
 k('neck',t=>[8*Math.sin(Math.PI*ramp(t,0,.3))-22*land(t,.35,.72),-10*ramp(t,.4,.9),6*shudder(t,.35,4)])
 k('head',t=>[-26*land(t,.4,.78),14*ramp(t,.45,.95),-8*ramp(t,.6,1)])
 k('jaw',t=>[-30*Math.sin(Math.PI*ramp(t,0,.3))-10*ramp(t,.6,.95),0,0])
}]
