import {side,sides,sin,PI,clamp,hold,recoil,window,tire} from './kit.mjs'

export default function(create){
 const {bone,child,p}=create('geode_auger','A basalt mining cart on four rolling wheels. Raw geode crystals ride on the front deck above a threaded auger that bores through the terraces.',11,40,
  'The cart backs up, spins the auger to a howl and drives it forward.',
  'The cart tracks level on its wheels while the auger turns. The cab compresses only when the drill bites.',1.1,1.3)
 const body=bone('body',0,8,0)
 body(0,4,1,12,5,18,'plate')
 body(0,9,4,14,14,10,'plate')
 window(body,11,-1)
 body(0,23,4,12,2,8,'auger_cowl')
 body(0,25,6,2,2,2,'crystal')
 for(const s of sides)body(s*7.5,12,5,1,8,6,'enamel')
 body(4,23,8,2,4,2,'rock')
 body(4,27,8,3,1,3,'bone')
 body(-3,9,-5,3,3,3,'crystal')
 body(2,9,-4,2,4,2,'crystal')
 body(-1,9,-7,2,2,2,'pink')
 const drill=child('drill','body',0,6.5,-9)
 drill(0,2.5,-9,8,8,3,'enamel')
 drill(0,3.5,-12,6,6,3,'auger')
 drill(0,4.5,-14.5,4,4,3,'auger')
 drill(0,5.5,-17,2,2,3,'auger')
 drill(0,6,-19,1,1,1,'ivory')
 const wheels=[]
 for(const s of sides)for(const [i,z] of [[0,-5],[1,6]]){
  const name='wheel_'+side(s)+'_'+i
  tire(bone(name,s*8,3.5,z),s*8,3.5,z,3.5)
  wheels.push(name)
 }
 const roll={walk:450,run:720,jump:360,attack:540,idle:0,ranged:0,summon:0,death:0}
 p.machine={
  spin:{drill:{axis:2,rates:{idle:225,walk:450,run:720,jump:450,attack:1080,ranged:450,summon:300,death:150}},
   ...Object.fromEntries(wheels.map(w=>[w,{axis:0,rates:roll}]))},
  pose(action,u){
   const out={body:{position:[0,0,0],rotation:[0,0,0]}}
   let lift=0,shove=0
   if(action==='run')out.body.rotation=[2,0,0]
   if(action==='jump'){
    lift=3*sin(PI*clamp(u/.8))
    out.body.rotation=[-6*sin(PI*clamp(u/.8)),0,0]
   }
   if(action==='attack'){
    const back=hold(u,.05,.3,.35,.45),lunge=hold(u,.38,.48,.65,.9)
    shove=3*back-8*lunge
    out.body.rotation=[-3*back+4*lunge,0,0]
    const bite=hold(u,.46,.52,.65,.83)
    out.body.position=[0,-.28*bite,0]
   }
   if(action==='hit'){
    const k=recoil(u)
    shove=1.5*k
    out.body.rotation=[-7*k,0,5*k]
   }
   out.body.position[1]+=lift;out.body.position[2]+=shove
   for(const w of wheels)out[w]={position:[0,lift,shove]}
   return out
  }
 }
}
