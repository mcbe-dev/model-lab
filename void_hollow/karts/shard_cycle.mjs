import {kart,sides,tire,headlight,flywheel,effects} from './kit.mjs'

// Shard Cycle: a basalt motorbike. The fork, cowl and lamp steer together.
const k=kart('shard_cycle','A basalt motorbike with its violet eye in the steering cowl. The rider sits astride a long tank in front of a tall backrest, and an ivory-tipped flywheel spins on the side of the engine.',
 'Cycle riders carry messages between the terraces when the paths are too narrow for a kart. Their flywheels hum loud enough to warn the buns ahead.',
 {bike:true,rotorAxis:0,center:12,span:56,collision:{width:.9,height:1.3},seat:[0,.75,-.25],wheels:{front:[0,5,-13,5,3],rear:[0,5,12,5,3]}})
const {bone}=k
bone('root',null,0,0,0)
// The bike leans on its own bone so a spin turns the leaning bike, not a tilted turntable.
bone('lean','root',0,0,0)
// The fork legs steer with the wheel. The cowl, lamp and bars ride on them and compress.
const fork=bone('fork','lean',0,10,-13)
for(const s of sides)fork(s*2.5,5,-13,1,9,1,'rock')
const top=bone('cowl','fork',0,14,-13)
const cowl=top(0,11,-14.5,8,6,5,'enamel')
headlight(top,12.5,-17,6,3)
top(0,17,-10.5,12,1,1,'rock')
for(const s of sides)top(s*6.5,17,-10.5,1,1,1,'ivory')
top(0,14,-11,1,3,1,'rock')
tire(bone('wheel_f','fork',0,5,-13),0,5,-13,5,3)
const body=bone('body','lean',0,8,0),pods=[],pipes=[]
body(0,11,-5,6,5,10,'plate')
body(0,16,-5,4,1,6,'trim')
body(0,5,0,6,6,8,'plate')
body(0,12,4,6,2,8,'enamel')
const back=body(0,14,9,6,7,2,'enamel')
body(0,21,9,4,1,2,'trim')
const tail=body(0,12,14,8,6,8,'plate')
for(const s of sides){
 pods.push(body(s*6,11,13,4,5,10,'enamel'))
 body(s*2.5,7,7,1,1,10,'rock')
}
pipes.push(body(-3,7,13,2,2,8,'rock'))
body(0,10,-9.5,2,2,2,'rock')
flywheel(bone('rotor','body',3.5,8,0),3.5,8,0,8)
tire(bone('wheel_r','lean',0,5,12),0,5,12,5,3)
effects(k,{booster:[0,15,17.2],nitro:[6,13.5,13],hatch:[0,17,-14.5,6,3],orb:[0,12.5,-15],front:'cowl',base:'lean',flag:[-2.5,14.5,9],mast:6,cloth:[3,1,4],puff:[-3,7.5,16],rear:[0,5,12],
 flameShift:4.8,rod:false,nitroOut:4,nitroRise:0,nitroReach:6,nitroShift:5.5,hatchSwing:-105})
for(const c of [cowl,tail,back,...pods,pipes[0]])k.mark(c)
