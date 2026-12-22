import {wave,ramp,fade,land,out,spin} from './moves.mjs'
// A harbor tug on two paddle wheels, with a keel roller under the bow and one under the stern.
export function model({start,joint,use,box,hoop,porthole,stockOutlet,tag,sides,rad}){
 const p=start('paddle_tug','toot','A harbor tug that came ashore on its own paddle wheels. It rolls along the quay at a steady clip and gives a cheerful toot from its funnel whenever it passes another boat.',46,14.5,1.2,1.8,'#d83356',.7,.24,true)
 // The body turns about the paddle shaft, so the hull can rock without lifting its wheels.
 use('body').pivot=[0,7.5,0]
 box('iron',0,4,.5,9,2,21)
 box('enamel',0,7.5,1,11,5,20)
 box('enamel',0,8.5,-11.5,8,7,5)
 box('brass',0,10.5,1.5,12,1,20)
 box('brass',0,12.5,-11.75,9,1,5)
 box('deck',0,10.75,1.5,10,1,18)
 // A rope fender wraps the bow under the porthole.
 box('rope',0,9.5,-14.5,7,3,2)
 for(const s of sides)box('rope',s*4.4,9.5,-11.75,2,3,6,0,0,-s*8)
 box('plate',0,16.5,-3,11,11,8)
 box('enamel',0,23,-3,13,2,10)
 porthole(0,16.5,-7,4)
 // Paddle boxes: five bars arch over each wheel and leave its face open.
 for(const s of sides)hoop('plate',s*7.5,7.5,0,9.25,1,4,'x',a=>a>100&&a<260)
 box('brass',0,11.75,5,8,1,7)
 box('copper',0,14.5,5,6,7,6)
 // Towing bitts with a few turns of line.
 for(const s of sides)box('iron',s*2,13,9.5,1,4,1)
 box('brass',0,13.5,9.5,7,1,1)
 box('rope',0,13.5,9.5,3,2,2)
 joint('funnel',[0,18,5],'body')
 box('copper',0,22,5,5,11,5)
 box('ivory',0,23.5,5,6,3,6)
 box('iron',0,28,5,6,1,6)
 joint('flap',[0,29,8],'funnel')
 box('brass',0,29,4.75,6,1,7)
 box('gilt',0,29,8.75,2,1,1)
 joint('whistle',[4,24,.5],'body')
 box('brass',4,26,.5,1,5,1)
 box('gilt',4,28,.5,2,2,2)
 joint('rudder',[0,7,11.25],'body')
 box('plate',0,6.5,13,1,7,3)
 box('brass',0,10.5,12,2,1,2)
 for(const s of sides){
  joint('wheel_'+tag(s),[s*7.5,7.5,0],'body')
  box('brass',s*7.5,7.5,0,4,3,3)
  box('gilt',s*9.75,7.5,0,1,1,1)
  hoop('brass',s*8.25,7.5,0,5.25,1,1,'x')
  for(let i=0;i<4;i++)box('enamel',s*8.5,7.5,0,1,10,1,0,22.5+45*i)
  for(let i=0;i<8;i++)box('float',s*7.5,7.5+6*Math.cos(i*45*rad),6*Math.sin(i*45*rad),3,3,1,0,45*i)
 }
 // Two sprung keel rollers carry the bow and the stern. They turn three times while a paddle wheel turns once.
 for(const [name,wheel,z] of [['truck_bow','wheel_bow',-9.5],['truck_stern','wheel_stern',8.5]]){
  joint(name,[0,2.5,z],'body')
  for(const s of sides)box('brass',s*3,3,z,1,4,3)
  joint(wheel,[0,2.5,z],name)
  box('rubber',0,2.5,z,5,5,2);box('rubber',0,2.5,z,5,2,5)
  for(const a of [45,-45])box('rubber',0,2.5,z,5,5,2,0,a,0,-.25)
  box('gilt',0,2.5,z,8,1,1)
 }
 stockOutlet('smoke',.25,29.25,5)
 p.stockEmitter.bone='funnel'
 p.wheel=7.5
 p.note='The carriage rolls level on two paddle wheels.'
}

export function idle(k){
 k('body',t=>[.8*wave(t),0,1.2*wave(t-.25)])
}
export function walk(k){
 for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>-360*t)
 k('body',t=>[.8*wave(2*t),0,0])
}
export function ritual(k,{drive}){
 const toot=t=>ramp(t,.2,.3)*fade(t,.55,.7)
 k('body',t=>[-5*toot(t)+2*Math.sin(Math.PI*ramp(t,.6,.9)),0,1.5*toot(t)*wave(6*t)])
 for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>12*drive(t)*wave(t))
}
export function hit(k){
 for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>20*Math.sin(Math.PI*t))
}
export const death=[2,'The death clip gives a last weak toot, lets the tug lurch forward on its wheels and tips it over onto one paddle box.',(k,p)=>{
 for(const s of ['l','r'])spin(k,'wheel_'+s,[1,0,0],t=>-80*out(t/.4))
 k('body',t=>[6*Math.sin(Math.PI*ramp(t,.05,.35)),0,64*land(t,.35,.7,.85)])
 k('body',t=>[0,0,0],'position')
},.65]
