import {ramp,shudder,land} from './curves.mjs'

export function model({start,joint,use,box,line,sides}){
 start('coffer_crab','reveal','A six-legged crab carries a lockbox on its back. The lid swings open to reveal a fixed bed of coins and a coral ruby inside.',51,15,1.35,1.4,'#de513c',.52,.34,true)
 box('rose',0,7,0,17,6,13)
 box('oak',0,13,0,19,7,14)
 box('reef',0,16,0,20,2,15)
 box('bronze',0,14,-8,5,5,2)
 box('dark',0,14,-9,2,2,1)
 box('dark',0,13,-9.1,1,2,1)
 // Hollow lid clears the fixed cargo throughout the hinge arc.
 joint('lid',[0,17,7],'body',[0,0,0],[72,0,0])
 box('reef',0,21.55,0,19,1,14)
 for(const s of sides){
  box('reef',0,19,s*6.5,19,4,1)
  box('reef',s*9,19,0,1,4,12)
 }
 box('reef',0,23,0,19,2,10)
 for(const s of sides){
  for(const t of sides)box('bronze',s*6,19.5,t*7,2,5,1)
  box('bronze',s*6,21.65,0,2,1,15)
  box('bronze',s*6,23,0,2,3,11)
  use('body')
  box('bronze',s*6,13,0,2,7,15)
  box('dark',s*4,9,-7,4,5,3)
  box('light',s*4,9,-8.5,2,3,1)
  for(let i=0;i<3;i++){
   joint('leg'+(s+1)+'_'+i,[s*7,7,i*5-3],'body',[0,7*s,6*s],[-6,0,9*s],i*.5+s*.25)
   line('rose',7*s,7,12*s,9,i*5-3,3)
   line('bronze',12*s,9,15*s,5,i*5-3,3)
   line('rose',15*s,5,16*s,1,i*5-3,2)
  }
  joint('claw'+(s+1),[8*s,7,-5],'body',[6,s*5,0],[16,14*s,s*8],s*.14)
  box('rose',s*11,7,-10,6,6,10,0,0,-s*15)
  box('bronze',s*12,8,-15,6,4,5,0,16)
  box('blush',s*12,7,-18,3,3,2)
  joint('thumb'+(s+1),[s*12,6,-13],'claw'+(s+1),[7,0,0],[-23,0,0],s*.14)
  box('rose',s*12,4,-15,4,2,6)
  box('blush',s*12,4,-18,2,2,2)
  use('lid')
 }
 use('body')
 for(let i=-2;i<=2;i++){
  const h=i===-1?3:i%2?2:1
  box('gold',3*i,16.96+h/2,-3,3,h,3,i*3)
 }
 box('gold',-4,18.35,1,4,3,3,-5)
 box('gold',0,17.9,1,3,2,3)
 box('pink',4,18.65,.5,3,3,3,45)
}
export const death=[2,'The death clip drops the shell onto the seabed, splays the legs and claws and lets the lid fall open over the treasure.',(k,p)=>{
 k('body',t=>[0,-3.4*land(t,.25,.7),0],'position')
 k('body',t=>[-4*ramp(t,.3,.75)+2.5*shudder(t),5*shudder(t,.25,4),4*ramp(t,.35,.8)])
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)k('leg'+(s+1)+'_'+i,t=>[0,s*(i-1)*6*ramp(t,.3,.8),s*(10*shudder(t,.3,5)+22*land(t,.25+i*.05,.7+i*.05))])
  k('claw'+(s+1),t=>[8*ramp(t,.3,.75),-s*16*ramp(t,.35,.8),s*10*ramp(t,.4,.85)])
  k('thumb'+(s+1),t=>[10*ramp(t,.4,.85),0,0])
 }
 k('lid',t=>[(t<.55?40*Math.sin(Math.PI*ramp(t,.1,.55)):0)+30*land(t,.6,.88),0,0])
},0]
