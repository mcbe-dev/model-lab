import {kart,sides,headlight,wheels,helm,fan,effects} from './kit.mjs'

// Geode Buggy: a tall open-seat off-road buggy with raw geodes on its pods.
const k=kart('geode_buggy','A tall basalt buggy on four big tread wheels. The raised bucket seat is open, with raw geodes on its side pods and a turning fan on the rear deck.',
 'Buggies were built to haul geodes up from the lower terraces. Racing started when two drivers took the long way home at the same time.',
 {center:12,span:60,collision:{width:1.6,height:1.2},seat:[0,.5,-.2],wheels:{front:[11,5,-11,5,4],rear:[11,5,11,5,4]}})
const {bone}=k
bone('root',null,0,0,0)
const body=bone('body','root',0,7,0),pods=[],pipes=[]
body(0,4,0,14,3,30,'plate')
const nose=body(0,5,-17,12,6,6,'enamel')
headlight(body,6,-20,8,4)
body(0,3,-24,20,2,1,'blade')
for(const s of sides)body(s*5,3.5,-22,1,1,3,'rock')
for(const s of sides){
 pods.push(body(s*5.5,7,3,4,5,12,'enamel'))
 body(s*5.5,12,-1.5,2,2,2,'crystal')
 body(s*5,12,-2.5,1,3,1,'pink')
 pipes.push(body(s*4.5,8,20,2,2,2,'rock'))
 body(s*5,14,18,2,3,2,'crystal')
}
body(0,7,-9,10,4,6,'plate')
body(0,11,-7,1,2,3,'rock')
body(0,7,4,8,2,6,'rock')
const back=body(0,9,8,9,9,2,'enamel')
body(0,18,8,7,1,2,'trim')
const engine=body(0,7,15,10,7,8,'plate')
for(const s of sides)body(s*5.5,9,15,1,3,6,'enamel')
helm(k,13,-4.5)
fan(bone('rotor','body',0,14.5,15),0,14,15,8)
wheels(k)
effects(k,{booster:[0,10.5,18],nitro:[6,9.5,4],hatch:[0,11,-17,8,4],orb:[0,7,-17.5],flag:[-3.5,9.5,8],puff:[-4.5,8.5,20],rear:[11,5,11],
 flameShift:4.8,rod:false,nitroOut:4,nitroRise:4,nitroReach:8,nitroShift:5.5,hatchSwing:-105})
for(const c of [nose,engine,back,...pods,pipes[0]])k.mark(c)
