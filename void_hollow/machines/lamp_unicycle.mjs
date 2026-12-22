import {sides,sin,PI,clamp,hold,wave,recoil,turn,window} from './kit.mjs'

export default function(create){
 const {bone,child,p}=create('lamp_unicycle','A basalt stove box balanced on one big enamel wheel. It holds a crystal-weighted pole across its middle to stay upright.',20,50,
  'The unicycle rocks back on its wheel, then pitches forward and bumps the target with its bezel.',
  'It pedals forward on the single wheel, leaning into the ride while the pole tips to keep balance.',.8,2.3)
 const body=bone('body',0,8,0)
 for(const s of sides)body(s*2.5,8,0,1,9,2,'rock')
 body(0,17,0,14,14,10,'plate')
 window(body,19,-5)
 body(0,31,0,12,2,8,'enamel')
 body(3,33,2,3,3,3,'rock')
 body(3,36,2,4,1,4,'bone')
 for(const s of sides)body(s*7.5,19,0,1,10,8,'enamel')
 body(0,24,2,30,1,1,'trim')
 for(const s of sides)body(s*15.5,22.5,2,3,4,3,'crystal')
 const wheel='wheel'
 const rim=bone(wheel,0,8,0)
 rim(0,14,0,3,2,6,'blade')
 rim(0,0,0,3,2,6,'blade')
 rim(0,5,-7,3,6,2,'blade')
 rim(0,5,7,3,6,2,'blade')
 for(const s of sides)for(const t of sides)rim(turn(0,8+t*4.95-1,s*4.95,3,2,6,'enamel',[-45*s*t,0,0]))
 rim(0,1,0,1,14,1,'rock')
 rim(0,7.5,0,1,1,14,'rock')
 rim(0,6.5,0,4,3,3,'enamel')
 p.machine={
  spin:{wheel:{axis:0,rates:{idle:0,walk:450,run:900,jump:360,attack:450,ranged:0,summon:0,death:0}}},
  pose(action,u){
   const out={body:{position:[0,0,0],rotation:[0,0,0]}}
   let lift=0,shove=0
   if(action==='idle')out.body.rotation=[3*wave(u,.1,2),0,4*wave(u)]
   if(action==='walk')out.body.rotation=[-6+1.5*wave(u,0,2),0,3*wave(u)]
   if(action==='run')out.body.rotation=[-12+2*wave(u,0,2),0,2*wave(u)]
   if(action==='jump'){
    lift=3.5*sin(PI*clamp(u/.8))
    out.body.rotation=[-8*sin(PI*clamp(u/.8)),0,0]
   }
   if(action==='attack'){
    const back=hold(u,.05,.32,.36,.46),bumpIn=hold(u,.38,.48,.6,.88)
    shove=2*back-7*bumpIn
    out.body.rotation=[16*back-24*bumpIn,0,3*back*wave(u,0,5)]
   }
   if(action==='hit'){
    const k=recoil(u)
    shove=1.2*k
    out.body.rotation=[12*k,0,10*k]
   }
   out.body.position=[0,lift,shove]
   out.wheel={position:[0,lift,shove]}
   return out
  }
 }
}
