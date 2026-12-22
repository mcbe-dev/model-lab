import {kart,sides,turn,headlight,wheels,helm,fan,effects} from './kit.mjs'
const {sin,cos,PI}=Math

// Halo Roadster: a long-nosed roadster with its fan on the hood and a bladed halo behind the seat.
const k=kart('halo_roadster','A long basalt roadster with the engine fan turning in its hood. Side pipes run along the flanks and a ring of ivory-tipped blades stands behind the open seat.',
 'Roadsters copy the halo beacons that float over the shrine paths. Drivers say the ring slows the wind at their backs on the long straight.',
 {center:11,span:66,collision:{width:1.6,height:1},seat:[0,.4,-.25],wheels:{front:[10.5,4,-15,4,3],rear:[10.5,6,12,6,4]}})
const {bone}=k
bone('root',null,0,0,0)
const body=bone('body','root',0,6,0),pods=[],pipes=[]
body(0,3,4,14,3,30,'plate')
body(0,3,-15,12,3,8,'plate')
const hood=body(0,6,-14,12,5,16,'enamel')
headlight(body,6.5,-22,10,3)
body(0,2.5,-25,20,2,1,'blade')
for(const s of sides)body(s*5,3,-23.5,1,1,2,'rock')
body(0,11,-10.5,6,1,6,'plate')
body(0,9,-6,1,2,1,'rock')
body(0,11,-7,10,1,1,'trim')
for(const s of sides){
 pods.push(body(s*6,6,1,4,5,10,'enamel'))
 pipes.push(body(s*6.5,6,16,2,2,6,'rock'))
 body(s*2,12,11,1,3,1,'rock')
}
body(0,6,4,8,2,6,'rock')
const back=body(0,8,8,10,9,2,'enamel')
body(0,17,8,8,1,2,'trim')
for(const s of sides)body(s*4.5,17,8,1,1,2,'ivory')
const deck=body(0,6,15,12,6,8,'plate')
// The halo: eight blades in an octagon above the rear deck.
for(let i=0;i<8;i++){
 const a=i*PI/4
 body(turn(+(5*sin(a)).toFixed(3),+(19.5+5*cos(a)).toFixed(3),11,5,1,1,'blade',[0,0,i*45%180]))
}
helm(k,11,-5)
fan(bone('rotor','body',0,12,-10.5),0,12,-10.5,6)
wheels(k)
effects(k,{booster:[0,9,18],nitro:[6,8,2],hatch:[0,11,-18,6,4],orb:[0,7,-18.5],flag:[-3.5,8.5,8],puff:[-6.5,6.5,18],rear:[10.5,6,12],
 flameShift:4.8,rod:false,nitroOut:4,nitroRise:6.5,nitroReach:8,nitroShift:5.5,hatchSwing:-105})
for(const c of [hood,deck,back,...pods,pipes[0]])k.mark(c)
