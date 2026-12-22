import {ramp,fade,shudder,land} from './curves.mjs'

export function model({start,joint,use,box,sides}){
 start('bellwing_ray','toll','A manta ray glides over the wreck with a ship bell hanging from its tail. Its brass-edged wings beat down in one deep stroke and the bell tolls the hour.',64,16,1.6,.8,'#2f6f73',.5,.3)
 box('reef',0,16,0,12,4,17)
 box('reef',0,18,1,8,2,12)
 box('pearl',0,13.5,1,10,1,14)
 box('bronze',0,16,-4,13,5,2)
 for(const s of sides){
  box('reef',s*4,15,-11,2,3,6,0,0,-s*10)
  box('dark',s*6.2,16.5,-8,1,2,3)
  box('light',s*6.8,16.5,-8.5,1,1,2)
  joint('wing'+(s<0?'l':'r'),[s*6,16,0],'body',[0,0,s*12],[0,0,-s*34],0)
  box('reef',s*11,16,1,11,2,14)
  box('bronze',s*11,16.5,-6,11,2,2)
  for(const z of [-1,4])box('gold',s*10,17.3,z,2,1,2)
  joint('tip'+(s<0?'l':'r'),[s*16,16,1],'wing'+(s<0?'l':'r'),[0,0,s*16],[0,0,-s*30],.14)
  box('reef',s*20,16,2,9,2,9)
  box('bronze',s*20,16.5,-2.5,9,2,2)
  box('reef',s*25.5,16,4,3,2,4)
  use('body')
 }
 joint('tail',[0,16,8],'body',[4,12,0],[18,0,0],.2)
 box('dark',0,16,14,2,2,12)
 box('bronze',0,17.2,10,1,1,3)
 joint('bell',[0,16,20],'tail',[10,0,8],[-36,0,0],.4)
 box('bronze',0,13.5,20,1,5,1)
 box('bronze',0,11,20,3,1,3)
 box('gold',0,8.5,20,5,4,5)
 box('gold',0,6,20,7,2,7)
 box('dark',0,4,20,2,2,2)
}
export const death=[2.2,'The death clip falters through two weak wingbeats, glides down to the seabed and lays the bell on its side.',(k,p)=>{
 const flap=t=>Math.sin(2*Math.PI*1.6*ramp(t,0,.55))*fade(t,.15,.55)
 k('body',t=>[0,-10.2*land(t,.15,.8),0],'position')
 k('body',t=>[-10*Math.sin(Math.PI*ramp(t,.15,.85)),12*ramp(t,.2,.9),5*shudder(t,.4,3)-4*ramp(t,.6,.95)])
 for(const [s,c] of [[-1,'l'],[1,'r']]){
  k('wing'+c,t=>[0,0,-s*(22*flap(t)+5*ramp(t,.55,.9))])
  k('tip'+c,t=>[0,0,-s*(14*flap(t-.05)+6*ramp(t,.6,1))])
 }
 k('tail',t=>[-10*ramp(t,.4,.8),16*shudder(t,.6,2),0])
 k('bell',t=>[-84*land(t,.45,.88,1),0,18*shudder(t,.5,3)])
},0.6]
