import {ramp,shudder,land,lift,bone} from './curves.mjs'

export function model({start,joint,box,rad}){
 start('rose_medusa','pulse','The rosy bell folds over a lemon lantern. Eight trailing filaments sweep inward in a delayed wave.',32,14,.85,1.4,'#ff5084',.44,.11)
 box('pink',0,22,0,10,5,10)
 box('pink',0,20,0,13,5,13)
 // A stepped crown rounds the top of the bell.
 box('pink',0,25,0,6,1,6)
 box('gold',0,17,0,9,2,9)
 box('light',0,15,0,7,5,7)
 for(let i=0;i<8;i++){
  const a=i*45,x=Math.sin(a*rad),z=Math.cos(a*rad)
  joint('petal'+i,[6*x,21,6*z],'body',[5*z,0,-5*x],[28*z,0,-28*x],i*.125)
  box('pink',7*x,18,7*z,6,6,3,0,0,a)
  box('blush',8*x,16,8*z,5,1,2,0,0,a)
  joint('thread'+i,[4*x,15,4*z],'body',[9*z,0,-9*x],[-22*z,0,22*x],i*.17)
  box(i%2?'pink':'light',4*x,11,4*z,1,8,1)
  joint('tip'+i,[4*x,7,4*z],'thread'+i,[14*z,0,-14*x],[31*z,0,-31*x],i*.17+.2)
  // A gold knot marks the joint so each filament reads as two segments, not one long bar.
  box('gold',4*x,7,4*z,1,1,1,0,0,0,.3)
  box(i%2?'pink':'light',4*x,5-i%3*.5,4*z,1,5+i%3,1)
 }
}
export const death=[2,'The death clip gives two weakening pulses before the bell flares open and the filaments splay across the seabed.',(k,p)=>{
 const beat=t=>Math.sin(Math.PI*ramp(t,0,.16))+.55*Math.sin(Math.PI*ramp(t,.18,.36))
 k('body',t=>[0,1.2*beat(t)-5.8*land(t,.3,.88),0],'position')
 k('body',t=>[4*ramp(t,.4,.9),18*ramp(t,.3,1),-6*ramp(t,.4,.9)])
 for(let i=0;i<8;i++){
  const {wave:w,accent}=p.joints['petal'+i],{pivot}=bone(p,'thread'+i)
  k('petal'+i,t=>accent.map((v,j)=>v*(.6*beat(t)-.9*ramp(t,.45,.9))+w[j]*.3*shudder(t,.3,4)))
  k('thread'+i,t=>lift(pivot,(8+(i%3)*4)*ramp(t,.3,.8)+42*ramp(t,.35,.8)))
  k('tip'+i,t=>lift(pivot,(i%2?18:26)*ramp(t,.55,1)))
 }
},0.4]
