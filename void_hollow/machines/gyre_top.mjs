import {sides,sin,PI,clamp,hold,wave,recoil,window} from './kit.mjs'

export default function(create){
 const {bone,child,p}=create('gyre_top','A spinning top with a basalt lamp box riding on its bearing. The banded disc underneath never stops, and the box precesses slowly above it.',12,36,
  'The top spins up, leans back and bowls straight into the target.',
  'It glides on the crystal tip, leaning into the direction of travel. The disc speeds up as it goes.',.9,1.6)
 const body=bone('body',0,0,0)
 body(0,9,0,4,2,4,'rock')
 body(0,11,0,14,14,10,'plate')
 window(body,13,-5)
 body(0,25,0,12,2,8,'enamel')
 body(0,27,0,1,4,1,'rock')
 body(0,31,0,2,2,2,'crystal')
 for(const s of sides){
  body(s*7.5,13,0,1,10,8,'enamel')
  body(s*8.5,17,0,1,2,2,'bone')
 }
 const gyre=child('gyre','body',0,4,0)
 // Two-pixel courses in alternating enamel and threaded basalt read as a solid cone.
 gyre(0,0,0,2,2,2,'crystal')
 gyre(0,2,0,6,2,6,'enamel')
 gyre(0,4,0,10,2,10,'auger')
 gyre(0,6,0,14,2,14,'enamel')
 gyre(0,8,0,10,1,10,'plate')
 for(const s of sides)for(const t of sides)gyre(s*6.5,6.5,t*6.5,2,2,2,'ivory')
 p.machine={
  spin:{gyre:{axis:1,rates:{idle:562.5,walk:900,run:720,jump:720,attack:1080,ranged:450,summon:300,death:150}}},
  pose(action,u){
   const body={position:[0,0,0],rotation:[0,0,0]}
   if(action==='idle')body.rotation=[3*wave(u),0,3*wave(u,.25)]
   if(action==='walk')body.rotation=[-7+2*wave(u),0,2*wave(u,.25)]
   if(action==='run')body.rotation=[-13+2*wave(u),0,2*wave(u,.25)]
   if(action==='jump'){
    body.position=[0,3*sin(PI*clamp(u/.8)),0]
    body.rotation=[-6*sin(PI*clamp(u/.8)),0,0]
   }
   if(action==='attack'){
    const back=hold(u,.05,.32,.36,.46),bowl=hold(u,.38,.5,.62,.9)
    body.position=[0,0,2*back-9*bowl]
    body.rotation=[12*back-18*bowl,0,4*back*wave(u,0,4)]
   }
   if(action==='hit'){
    const k=recoil(u)
    body.position=[0,0,1.4*k]
    body.rotation=[10*k,0,-12*k]
   }
   return {body}
  }
 }
}
