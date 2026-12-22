import {sides,hold,wave,recoil,turn,window} from './kit.mjs'

export default function(create){
 const {bone,child,p}=create('halo_beacon','A floating basalt lantern under a stepped enamel roof. Its banded halo circles the roof and never stops turning.',14,40,
  'The beacon rises, the halo whirls faster and the lantern swings forward to strike.',
  'It drifts with a slow sway. In flight it leans forward and the halo speeds up.',.8,1.3,{airborne:true})
 const body=bone('body',0,14,0)
 body(0,4,0,10,2,10,'enamel')
 body(0,6,0,14,14,10,'plate')
 window(body,8,-5)
 body(0,20,0,14,2,12,'enamel')
 body(0,22,0,10,2,8,'enamel')
 body(0,24,0,4,4,4,'crystal')
 body(0,28,0,2,2,2,'pink')
 for(const s of sides)body(s*7.5,11,0,1,6,6,'trim')
 body(0,1,0,2,3,2,'rock')
 body(0,-2,0,3,3,3,'crystal')
 const halo=child('halo','body',0,21,0)
 for(const s of sides){
  halo(0,20,s*12,10,2,2,'blade')
  halo(s*12,20,0,2,2,10,'blade')
  for(const t of sides){
   const a=8.49
   halo(turn(s*a,20,t*a,10,2,2,'blade',[0,45*s*t,0]))
   halo(s*12,19.5,t*4.97,3,3,3,'enamel')
   halo(s*4.97,19.5,t*12,3,3,3,'enamel')
  }
 }
 p.machine={
  spin:{halo:{axis:1,rates:{idle:120,fly:600,attack:540,ranged:240,summon:300,death:75}}},
  pose(action,u){
   const body={position:[0,0,0],rotation:[0,0,0]}
   if(action==='idle'){
    body.position=[0,1.4*wave(u,0,2),0]
    body.rotation=[2*wave(u,.2),0,2.5*wave(u,.45)]
   }
   if(action==='fly'){
    body.position=[0,.8*wave(u),0]
    body.rotation=[-10,0,3*wave(u,.25)]
   }
   if(action==='attack'){
    const rise=hold(u,.05,.35,.45,.6),swing=hold(u,.42,.52,.64,.92)
    body.position=[0,4*rise-1.5*swing,-9*swing]
    body.rotation=[-6*rise-24*swing,0,2*rise*wave(u,0,6)]
   }
   if(action==='hit'){
    const k=recoil(u)
    body.position=[0,.8*k,1.6*k]
    body.rotation=[12*k,0,-9*k]
   }
   return {body}
  }
 }
}
