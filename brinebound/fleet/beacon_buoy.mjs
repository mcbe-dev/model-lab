import {wave,ease,ramp,shudder,land,out,spin} from './moves.mjs'
// A channel buoy that hops on a coil spring. The lamp head turns as one piece.
export function model({start,joint,box,staves,porthole,sides,rad}){
 const p=start('beacon_buoy','flash','A channel buoy that slipped its mooring and took up hopping on a spring. It bounces along the harbor mouth, and its beacon spins up to flash a warning at anything that comes too close.',46,16.5,.9,2,'#f95266',.6,.24,true)
 // Banded float: rose, ivory and rose staves that taper toward the lantern deck.
 staves('brass',0,11,0,5,1)
 staves('lacquer',0,13.5,0,7.5,4)
 staves('cream',0,17,0,6.5,3)
 staves('lacquer',0,20,0,5.5,3)
 staves('brass',0,22,0,6,1)
 box('brass',0,16.5,-6.5,7,7,4)
 porthole(0,16.5,-8.5,4)
 box('iron',0,23,0,5,1,5)
 // The lamp head turns as one piece: a bright drum, a lens fore and aft, louvered cheeks and its own roof.
 joint('wheel_lamp',[0,27,0],'body')
 box('brass',0,24,0,7,1,7)
 box('lamp',0,27,0,5,5,5)
 for(const t of sides){
  box('spot',0,27,t*2.8,5,5,1)
  box('grille',t*2.8,27,0,1,5,5)
  for(const u of sides)box('brass',t*3,27,u*3,1,5,1)
 }
 staves('verdigris',0,30.5,0,5,2)
 box('brass',0,32,0,5,1,5)
 box('gilt',0,33,0,2,2,2)
 joint('leg',[0,10.5,0],'body')
 box('iron',0,7,0,2,8,2)
 box('brass',0,2.75,0,3,2,3)
 for(let i=1;i<=4;i++){
  const y=1.5+2*i
  joint('coil_'+i,[0,y,0],'leg')
  for(let k=0;k<4;k++){
   const a=k*90,sn=Math.round(Math.sin(a*rad)),cs=Math.round(Math.cos(a*rad))
   // One turn of a helix in four straight runs. Each climbs a quarter of the pitch.
   box('coil',-3*sn,y+(k-1.5)*.5,-3*cs,k%2?1:7,1,k%2?7:1,k%2?0:(k?1:-1)*-4.6,k%2?(k>1?-1:1)*-4.6:0)
  }
 }
 joint('foot',[0,2.5,0],'leg')
 staves('brass',0,1.5,0,4,1)
 staves('iron',0,.5,0,5,1)
 p.note='The beacon turns once per idle loop. Each travel loop is one hop on the spring foot.'
}

export function idle(k){
 spin(k,'wheel_lamp',[0,1,0],t=>720*t)
 k('body',t=>[0,-.6*(.5+.5*wave(2*t)),0],'position')
 k('foot',t=>[0,.6*(.5+.5*wave(2*t)),0],'position')
}
export function walk(k){
 const air=t=>Math.sin(Math.PI*ramp(t,.15,.85)),squash=t=>Math.max(0,1-Math.min(t,1-t)/.15)
 spin(k,'wheel_lamp',[0,1,0],t=>360*t)
 k('body',t=>[-6*air(t),0,0])
 k('body',t=>[0,7*air(t)-1.5*squash(t),0],'position')
 k('foot',t=>[0,-3*air(t)+1.5*squash(t),0],'position')
 k('foot',t=>[6*air(t),0,0])
}
export function ritual(k,{drive}){
 spin(k,'wheel_lamp',[0,1,0],t=>360*t+1440*ease(t))
 k('body',t=>[0,1.5*drive(t)+.4*drive(t)*wave(8*t),0],'position')
 k('foot',t=>[0,-1.5*drive(t),0],'position')
}
export function hit(k){
 spin(k,'wheel_lamp',[0,1,0],t=>90*t)
 k('foot',t=>[0,1.5*Math.sin(Math.PI*t),0],'position')
}
export const death=[2,'The death clip spins the beacon to a stop, buckles the spring and topples the buoy onto its side.',(k,p)=>{
 spin(k,'wheel_lamp',[0,1,0],t=>360*out(t/.5))
 k('foot',t=>[0,2.5*ramp(t,.05,.3),0],'position')
 k('body',t=>[0,-2.5*ramp(t,.05,.3),0],'position')
 k('body',t=>[3*shudder(t,.3,6),0,84*land(t,.3,.68,.82)])
},.6]
