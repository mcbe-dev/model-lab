import {side,sides,sin,PI,clamp,hold,bump,recoil,window,tire} from './kit.mjs'

export default function(create){
 const {bone,child,p}=create('duskmoss_mower','A low basalt reel mower that trims the duskmoss terraces. Its bladed reel spins under the eye and the clippings fill an enamel catcher bag.',9,40,
  'The mower revs its reel, rears on the back rollers and drops onto the target.',
  'It rolls on two rear rollers with a steady frame while the reel churns in front.',1,1.2)
 const body=bone('body',0,8,0)
 body(0,3,2,14,14,12,'plate')
 window(body,5,-4)
 body(0,17,2,12,2,10,'mower_service')
 body(0,19,5,2,2,2,'crystal')
 body(0,4,10.5,10,9,5,'enamel')
 body(0,13,10.5,10,1,5,'mower_catcher')
 for(const s of sides){
  body(s*4,14,12.5,1,8,1,'rock')
  body(s*7.5,6,-6.75,1,5,1,'rock')
 }
 body(0,22,12.5,10,1,1,'rock')
 const reel=child('reel','body',0,3.5,-9.5)
 reel(0,5.5,-9.5,12,1,2,'blade')
 reel(0,.5,-9.5,12,1,2,'blade')
 reel(0,2.5,-12,12,2,1,'blade')
 reel(0,2.5,-7,12,2,1,'blade')
 reel(0,3,-9.5,14,1,1,'rock')
 for(const s of sides)reel(s*6.5,1,-9.5,1,5,5,'enamel')
 const wheels=[]
 for(const s of sides){
  const name='wheel_'+side(s)+'_0'
  tire(bone(name,s*8,3.5,6),s*8,3.5,6,3.5)
  wheels.push(name)
 }
 const roll={walk:450,run:720,jump:360,attack:360,idle:0,ranged:0,summon:0,death:0}
 p.machine={
  spin:{reel:{axis:0,rates:{idle:112.5,walk:900,run:1440,jump:720,attack:1440,ranged:450,summon:300,death:150}},
   ...Object.fromEntries(wheels.map(w=>[w,{axis:0,rates:roll}]))},
  pose(action,u){
   const out={body:{position:[0,0,0],rotation:[0,0,0]}}
   let lift=0,shove=0
   if(action==='run')out.body.rotation=[1.5,0,0]
   if(action==='jump'){
    lift=2.5*sin(PI*clamp(u/.8))
    out.body.rotation=[-5*sin(PI*clamp(u/.8)),0,0]
   }
   if(action==='attack'){
    const rear=hold(u,.08,.38,.44,.52),slam=bump(u,.53,.08),push=hold(u,.4,.52,.7,.92)
    shove=-6*push
    out.body.rotation=[-22*rear+3*slam,0,0]
    out.body.position=[0,2.5*rear,0]
   }
   if(action==='hit'){
    const k=recoil(u)
    shove=1.5*k
    out.body.rotation=[-8*k,0,-5*k]
   }
   out.body.position[1]+=lift;out.body.position[2]+=shove
   for(const w of wheels)out[w]={position:[0,lift,shove]}
   return out
  }
 }
}
