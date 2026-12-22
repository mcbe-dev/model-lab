import {kart,sides,headlight,wheels,helm,fan,effects} from './kit.mjs'

// Rift Racer: the classic low kart.
const k=kart('rift_racer','A low basalt racing kart with one violet eye in the nose. An open bucket seat sits between enamel side pods, and an ivory-tipped fan turns on the engine bay behind the driver.',
 'The first racers were lamp boxes that learned to roll. Their eyes still watch the track, and the fan behind the seat hums a little faster on every lap.',
 {center:9,span:52,collision:{width:1.4,height:.9},seat:[0,.35,.15],wheels:{front:[9.5,3,-11,3,3],rear:[10,4.5,10,4.5,4]},engine:[0,4,13,12,7,8]})
const {bone}=k
bone('root',null,0,0,0)
const body=bone('body','root',0,4,0),pods=[],pipes=[]
body(0,2,4,14,2,22,'plate')
body(0,2,-11,12,2,8,'plate')
const nose=body(0,3,-17.5,12,5,5,'enamel')
headlight(body,3.5,-20,8,4)
body(0,1.5,-24,18,2,1,'blade')
for(const s of sides)body(s*5,1.5,-22,1,1,3,'rock')
for(const s of sides){
 pods.push(body(s*5.5,4,1,4,5,14,'enamel'))
 body(s*5.5,9,1,3,1,12,'trim')
 body(s*6.5,6,13,1,3,6,'enamel')
 pipes.push(body(s*4,4.5,18,2,2,2,'rock'))
 body(s*5,11,15.5,1,6,1,'rock')
}
body(0,4,-10,10,4,6,'plate')
body(0,8,-8,1,2,2,'rock')
body(0,4,3,8,2,6,'rock')
const back=body(0,6,7,9,9,2,'enamel')
body(0,15,7,7,1,2,'trim')
for(const s of sides)body(s*4,15,7,1,1,2,'ivory')
const engine=body(0,4,13,12,7,8,'plate')
body(0,17,16,20,1,4,'blade')
helm(k,11,-6.5)
fan(bone('rotor','body',0,11.5,13),0,11,13,8)
wheels(k)
effects(k,{booster:[0,7.5,16],nitro:[6,6.5,2],hatch:[0,8,-17.5,8,4],orb:[0,4.5,-18],flag:[-3.5,6.5,7],puff:[-4,5,18],rear:[10,4.5,10],
 flameShift:4.8,rod:true,nitroRise:8,nitroReach:8,nitroShift:5.5,hatchSwing:-105})
for(const c of [nose,engine,back,...pods,pipes[0]])k.mark(c)
