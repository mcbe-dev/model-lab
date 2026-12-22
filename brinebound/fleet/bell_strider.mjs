import {wave,ramp,shudder,land} from './moves.mjs'
// A diving bell on two jointed piston legs, with an air tank on its back and a valve wheel on its crown.
export function model({start,joint,box,hoop,staves,porthole,sidelight,stockOutlet,tag,sides}){
 const p=start('bell_strider','vent','An old diving bell that grew two piston legs and walked out of the sea. It strides the wreck on long brass shins and vents a rush of bubbles from its crown when it stops to look around.',62,22,1,2.6,'#205052',.6,.22,true)
 // The bell: a heavy brass rim, riveted staves that taper upward and a stepped enamel dome.
 staves('iron',0,20,0,6,1)
 staves('brass',0,21.5,0,8,2)
 staves('plate',0,25.5,0,7,6)
 staves('plate',0,30.5,0,6,4)
 staves('brass',0,33,0,6.5,1)
 staves('lacquer',0,34.5,0,6,2)
 staves('lacquer',0,36.5,0,4.5,2)
 box('brass',0,38,0,4,1,4)
 box('copper',0,27.5,-6.5,7,7,4)
 porthole(0,27.5,-8.5,4)
 for(const s of sides)sidelight(s,s*7,25.5,0,2,'iron')
 // Air tank on the back, with its hose looped up to the crown.
 box('lacquer',0,27,9,5,8,4)
 box('brass',0,31.5,9,3,1,3)
 for(const y of [24,30])box('brass',0,y,9,6,1,5)
 joint('hose',[0,32,9],'body')
 box('hose',0,34,9.5,2,4,2)
 box('hose',0,36.75,7.5,2,2,5,0,-20)
 // The crown lid carries the valve wheel.
 joint('crown',[0,38.5,0],'body')
 box('copper',0,39,0,5,1,5)
 box('iron',0,40,0,2,2,2)
 joint('valve',[0,41,0],'crown')
 hoop('brass',0,41,0,3,1,1,'y')
 box('timber',0,41,0,5,1,1);box('timber',0,41,0,1,1,5)
 box('gilt',0,41.5,0,2,2,2)
 for(const s of sides){
  const x=s*4.5,t=tag(s),thigh=(d,...r)=>[x,19-d*.848,d*.53,...r],shin=(d,...r)=>[x,11.8-d*.87,4.5-d*.494,...r]
  box('iron',x,19.25,0,4,2,4)
  joint('leg_'+t,[x,19,0],'body')
  box('iron',...thigh(0,3,3,3),0,-32)
  box('copper',...thigh(4.25,4,6,4),0,-32)
  box('brass',...thigh(1.75,5,1,5),0,-32)
  box('lacquer',...thigh(8.5,5,4,4),0,-32)
  box('gilt',...thigh(8.5,6,2,2),0,-32)
  joint('shin_'+t,[x,11.8,4.5],'leg_'+t)
  box('steel',...shin(4,2,7,2),0,29.6)
  box('brass',...shin(7.25,3,5,3),0,29.6)
  box('copper',...shin(5,4,1,4),0,29.6)
  joint('foot_'+t,[x,3,-.5],'shin_'+t)
  box('iron',x,3,-.5,4,2,2)
  box('iron',x,.5,-2.5,5,1,9)
  box('leather',x,2,-.5,4,2,5)
  box('brass',x,2,-5,5,2,4)
 }
 stockOutlet('water_bubble',.25,39.25,.25)
 p.note='The legs carry the bell in a stiff two-beat stride.'
}

const stride=(k,t,{swing=22,lift=34,length=21})=>{
 for(const [s,d] of [['l',0],['r',.5]]){
  const a=t=>swing*wave(t-d),up=t=>Math.max(0,Math.cos(2*Math.PI*(t-d)))
  k('leg_'+s,t=>[a(t)-.3*lift*up(t),0,0])
  k('shin_'+s,t=>[lift*up(t),0,0])
 }
 k('body',t=>[0,-length*(1-Math.cos(swing*Math.abs(wave(t))*Math.PI/180)),0],'position')
}
export function idle(k){
 for(const s of ['l','r']){
  k('leg_'+s,t=>[-4*(.5+.5*wave(t)),0,0])
  k('shin_'+s,t=>[8*(.5+.5*wave(t)),0,0])
 }
 k('body',t=>[0,-21*(1-Math.cos(4*(.5+.5*wave(t))*Math.PI/180))-.4*(.5+.5*wave(t)),0],'position')
 k('body',t=>[1.5*wave(t-.3),4*wave(t),0])
}
export function walk(k){
 stride(k,0,{})
 k('body',t=>[0,5*wave(t),2.5*wave(t)])
}
export function ritual(k,{drive}){
 for(const s of ['l','r']){
  k('leg_'+s,t=>[-14*drive(t),0,0])
  k('shin_'+s,t=>[28*drive(t),0,0])
 }
 k('body',t=>[-6*drive(t),0,1.5*drive(t)*wave(6*t)])
}
export function hit(k){
 for(const s of ['l','r'])k('shin_'+s,t=>[14*Math.sin(Math.PI*t),0,0])
}
export const death=[2.4,'The death clip buckles both knees, sets the bell down on its skirt and tips it forward onto its porthole.',(k,p)=>{
 for(const s of ['l','r']){
  k('leg_'+s,t=>[-60*ramp(t,.05,.45),0,(s==='l'?-1:1)*10*ramp(t,.3,.6)])
  k('shin_'+s,t=>[120*ramp(t,.05,.45),0,0])
}
 k('body',t=>[0,-14*ramp(t,.05,.45),0],'position')
 k('body',t=>[4*shudder(t,.3,5)-30*land(t,.5,.8,.9),0,0])
},.5]
