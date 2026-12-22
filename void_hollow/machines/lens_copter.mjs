import {sides,hold,wave,recoil,window} from './kit.mjs'

export default function(create){
 const {bone,child,p}=create('lens_copter','A basalt lamp box that learned to fly. One violet eye looks out through a basalt bezel and four ivory-tipped blades turn on the roof mast.',14,48,
  'The copter tips back, then dives nose first and rams with its bezel.',
  'It hangs from the rotor with a slow bob. In flight it noses down and the blades speed up.',.9,1.1,{airborne:true})
 const body=bone('body',0,14,0)
 body(0,7,0,14,14,12,'plate')
 window(body,9,-6)
 body(0,21,0,12,2,10,'enamel')
 body(0,23,0,4,3,4,'rock')
 body(0,23,0,6,1,6,'crystal')
 for(const s of sides){
  body(s*9.5,9,1,5,9,9,'enamel')
  body(s*9.5,18,1,4,1,7,'trim')
  body(s*9.5,11,7,3,3,4,'rock')
  body(s*9.5,13,-4,2,2,1,'crystal')
 }
 body(0,5,0,2,3,2,'rock')
 body(0,2,0,3,3,3,'crystal')
 const rotor=child('rotor_mast','body',0,27.5,0)
 rotor(0,26,0,6,3,6,'enamel')
 rotor(0,29,0,2,1,2,'crystal')
 for(const s of sides){
  rotor(s*12,27,0,20,1,4,'blade')
  rotor(0,27,s*12,4,1,20,'blade')
  rotor(s*6,26.5,0,6,2,5,'enamel')
  rotor(0,26.5,s*6,5,2,6,'enamel')
 }
 p.machine={
  spin:{rotor_mast:{axis:1,rates:{idle:450,fly:600,attack:720,ranged:450,summon:300,death:150}}},
  pose(action,u){
   const body={position:[0,0,0],rotation:[0,0,0]}
   if(action==='idle'){
    body.position=[0,1.2*wave(u,0,2),0]
    body.rotation=[1.5*wave(u,.25),4*wave(u,.1),2*wave(u,.4)]
   }
   if(action==='fly'){
    body.position=[0,.6*wave(u),0]
    body.rotation=[-12,0,2*wave(u,.25)]
   }
   if(action==='attack'){
    const back=hold(u,.08,.32,.36,.46),dive=hold(u,.38,.5,.62,.9)
    body.position=[0,2*back-2.5*dive,3*back-11*dive]
    body.rotation=[14*back-22*dive,0,3*wave(u,0,3)*back]
   }
   if(action==='hit'){
    const k=recoil(u)
    body.position=[0,.6*k,2*k]
    body.rotation=[10*k,0,8*k]
   }
   return {body}
  }
 }
}
