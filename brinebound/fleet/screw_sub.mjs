import {wave,ease,ramp,fade,land,out,spin} from './moves.mjs'
// A one-seat salvage submarine with a periscope and a screw.
export function model({start,joint,box,stockOutlet,port,sides}){
 const p=start('screw_sub','dive','A one-seat salvage submarine that learned to steer itself. It cruises a hand above the seabed with its screw turning and noses into a dive whenever the periscope spots something shiny.',44,16,1,1.3,'#509b7d',.78,.24)
 box('reef',0,16,0,10,10,18)
 box('reef',0,16,0,8,12,16)
 box('reef',0,16,0,12,8,16)
 box('reef',0,16,-10,8,8,2)
 box('rose',0,22.5,-1,4,1,12)
 for(const z of [-5,5]){
  box('bronze',0,16,z,11,11,2)
  box('bronze',0,16,z,13,9,2)
  box('bronze',0,16,z,9,13,2)
 }
 port(0,16,-11.7,4)
 box('reef',0,24.5,1,6,5,7)
 box('bronze',0,27.5,1,7,1,8)
 box('reef',0,16,10,8,8,2)
 box('reef',0,16,12,6,6,2)
 box('dark',0,16,14,2,2,2)
 box('rose',0,16,10.5,15,1,3)
 box('rose',0,16,10.5,1,13,3)
 for(const s of sides)box('gold',s*6.5,16,-8,1,2,2)
 joint('periscope',[0,27,2],'body')
 box('bronze',0,30,2,2,6,2)
 box('bronze',0,33,1,2,2,4)
 box('light',0,33,-1.5,1,1,1)
 joint('wheel_screw',[0,16,15.5],'body')
 box('bronze',0,16,15.5,3,3,1)
 for(const s of sides){
  box('blade',0,16+s*4,15.5,2,5,1)
  box('blade',s*4,16,15.5,5,2,1)
 }
 stockOutlet('water_bubble',.25,16.25,17.25)
 p.note='The screw turns three times per idle loop and four times per one-second travel loop.'
}

export function idle(k){
 spin(k,'wheel_screw',[0,0,1],t=>1080*t)
 k('periscope',t=>[0,40*wave(t),0])
}
export function walk(k){
 spin(k,'wheel_screw',[0,0,1],t=>1440*t)
 k('body',t=>[-3,0,3*wave(t)])
 k('periscope',t=>[0,10*wave(t),0])
}
export function ritual(k,{drive}){
 const dip=t=>Math.sin(Math.PI*ramp(t,.1,.85))
 spin(k,'wheel_screw',[0,0,1],t=>720*t+1440*ease(t))
 k('body',t=>[-24*Math.sin(2*Math.PI*ramp(t,.1,.85))*fade(t,.6,.85),0,4*dip(t)*wave(2*t)])
 k('body',t=>[0,-3*dip(t),0],'position')
 k('periscope',t=>[0,90*drive(t),0])
 k('periscope',t=>[0,-4*drive(t),0],'position')
}
export function hit(k){
 spin(k,'wheel_screw',[0,0,1],t=>180*t)
}
export const death=[2,'The death clip lets the screw spin down, sinks the submarine nose first onto the seabed and rolls it onto its side.',(k,p)=>{
 spin(k,'wheel_screw',[0,0,1],t=>720*out(t/.5))
 k('body',t=>[0,-12*land(t,.15,.6),0],'position')
 k('body',t=>[-16*Math.sin(Math.PI*ramp(t,.1,.6)),10*ramp(t,.2,.8),-62*land(t,.5,.85,.95)])
 k('periscope',t=>[0,0,0],'position')
 k('periscope',t=>[-30*ramp(t,.3,.7),0,0])
},.55]
