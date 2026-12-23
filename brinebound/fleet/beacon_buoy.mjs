import {wave,cue,fall,out,even,chime,settle,spin} from './moves.mjs'
import {frame,angles,apply,flip,times} from '../crew/gait.mjs'
// A channel buoy that hops on a coil spring. The lamp head turns as one piece.
export function model({start,joint,box,staves,porthole,sides,rad}){
 const p=start('beacon_buoy','flash','A channel buoy that slipped its mooring and took up hopping on a spring. It bounces along the harbor mouth, and its beacon spins up to flash a warning at anything that comes too close.',50,17.5,.9,2,'#f95266',.6,.24,true)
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
 // Two beams wait at scale zero inside the lamp. Only the flash clip lets them out.
 for(const [name,t] of [['beam_f',-1],['beam_b',1]]){
  joint(name,[0,27,t*3],'wheel_lamp')
  box('light',0,27,t*6,3,3,5)
  box('light',0,27,t*11.5,5,5,7)
 }
 joint('leg',[0,10.5,0],'body')
 joint('rod',[0,2.5,0],'leg')
 box('iron',0,9.5,0,2,13,2)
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
 staves('brass',0,2.3,0,4,1)
 box('iron',0,1.3,0,12,2,5);box('iron',0,1.3,0,5,2,12)
 for(const a of [45,-45])box('iron',0,1,0,12,2,5,0,0,a)
 // The guide rod slides up into the float, and the end coils bed into the float and the foot.
 p.travel=[['body','rod'],['body','coil_4'],['body','coil_3'],['foot','coil_1'],['foot','coil_2'],['foot','rod']]
 p.hops=true
 p.note='The beacon turns once per idle loop. Each travel loop is one hop: the coils squeeze together on landing, stretch out in the air and always share the distance between the float and the foot.'
}

// Clip times inside the functions are in seconds.
export const ticks={idle:60,walk:22,action:53,hit:14}
// The foot covers 11 pixels of ground while it stands, 44 percent of a hop.
export const pace=+(11/(1.1*.44)).toFixed(3)
const rad=Math.PI/180
// The spring between the float and the foot. Write the body first. foot(t) gives the shift of the foot joint from its
// rest spot and its angles to the floor. The leg points from the float to the foot, the coils share the distance and the
// rod slides into the float.
function spring(k,p,foot=()=>({})){
 const poses=Array.from({length:k.ticks+1},(_,i)=>{
  const {m,t}=frame(k,p,'body',i),{x=0,y=0,z=0}=foot(i/k.ticks)
  const d=apply(m,[0,10.5,0]).map((v,j)=>v+t[j]-[x,2.5+y,z][j]),long=Math.hypot(...d),Y=d.map(v=>v/long)
  const n=Math.hypot(Y[1],Y[0]),X=[Y[1]/n,-Y[0]/n,0],Z=[X[1]*Y[2],-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]]
  return {long,turn:angles(times(flip(m),flip([X,Y,Z])))}
 }),at=t=>poses[Math.round(t*k.ticks)]
 k('leg',t=>at(t).turn)
 k('rod',t=>[0,8-at(t).long,0],'position')
 for(let i=1;i<=4;i++){
  k('coil_'+i,t=>[0,8-at(t).long+(2*i-1)*(at(t).long/8-1),0],'position')
  k('coil_'+i,t=>[1,at(t).long/8,1],'scale')
 }
 settle(k,p,'foot',t=>{const {x=0,y=0,z=0,pitch=0,roll=0}=foot(t);return {at:[x,2.5+y,z],turn:[pitch,0,roll]}})
}
// Leans the float about the foot: tilt back and tilt to port in degrees, with a lift in pixels.
function lean(k,back,port,lift){
 k('body',t=>[back(t),0,port(t)])
 k('body',t=>[-14*Math.sin(port(t)*rad),lift(t)-14*(1-Math.cos(back(t)*rad)*Math.cos(port(t)*rad)),14*Math.sin(back(t)*rad)],'position')
}
const dark=k=>{for(const name of ['beam_f','beam_b'])k(name,()=>[0,0,0],'scale')}
export function idle(k,p){
 const at=f=>t=>f(3*t)
 // It teeters in a slow circle on the spring. Once per loop it dips and bounces twice.
 const dip=at(s=>cue(s,[1.7,0],[1.86,-2.1],[2,1.1,out],[2.14,-1],[2.28,.5],[2.42,0]))
 lean(k,t=>2.6*wave(t),t=>2.6*wave(t-.25),t=>-.5-.4*wave(2*t)+dip(t))
 spin(k,'wheel_lamp',[0,1,0],t=>-360*t)
 dark(k)
 spring(k,p)
}
export function walk(k,p){
 // Ballistic above the ground, a hard squash and a push on it. The foot stands on its spot while the float passes over.
 const lift=t=>cue(t,[0,.8],[.15,-3.8,out],[.21,-3.6],[.44,2,fall],[.72,9,out],[1,.8,fall]),reach=t=>cue(t,[.44,2],[.56,2.7],[.74,.4],[.9,1.2],[1,.8])
 const pitch=t=>cue(t,[0,4],[.2,-3],[.44,-10],[.76,0],[1,4])
 k('body',t=>[pitch(t),0,1.6*wave(t)])
 k('body',t=>[0,lift(t),7*Math.sin(pitch(t)*rad)],'position')
 spin(k,'wheel_lamp',[0,1,0],t=>-360*t)
 dark(k)
 spring(k,p,t=>t<=.44?{z:-5.5+25*t}:{y:lift(t)-reach(t),z:cue(t,[.44,5.5],[.52,6.6,out],[.92,-6.4],[1,-5.5]),pitch:cue(t,[.44,0],[.56,-24,out],[.8,6],[.92,9],[1,0])})
}
export function ritual(k,{p}){
 const at=f=>t=>f(2.65*t)
 const flashes=[[.72,.84,.9],[1.1,1.22,.9],[1.5,1.9,1.15]]
 const glare=at(s=>flashes.reduce((v,[a,b,n])=>v+n*cue(s,[a,0],[a+.06,1,out],[b,1],[b+.08,0]),0))
 const lift=at(s=>cue(s,[0,0],[.34,-3.4],[.5,-3],[.62,2.3,out],[.74,1.7],[1.9,2.1],[2.12,-1.7],[2.3,.8],[2.46,-.3],[2.65,0])-1.1*glare(s/2.65))
 lean(k,at(s=>cue(s,[0,0],[.34,-3],[.62,2],[.9,0])+1.6*glare(s/2.65)),at(s=>1.5*wave(1.6*(s-.6))*cue(s,[.6,0],[.9,1],[1.9,1],[2.3,0])),lift)
 spin(k,'wheel_lamp',[0,1,0],at(s=>cue(s,[0,0],[.6,-162,fall],[1.95,-891,even],[2.65,-1080,out])))
 for(const name of ['beam_f','beam_b'])k(name,t=>{const g=glare(t);return [Math.min(1,1.3*g),Math.min(1,1.3*g),g]},'scale')
 spring(k,p)
}
export function hit(k,p){
 const at=f=>t=>f(.7*t),jolt=at(s=>cue(s,[0,0],[.09,1,out],[.25,-.5],[.41,.24],[.56,-.08],[.7,0]))
 lean(k,t=>17*jolt(t),t=>-5*jolt(t),t=>-.9*Math.abs(jolt(t)))
 spin(k,'wheel_lamp',[0,1,0],at(s=>cue(s,[0,0],[.12,40,out],[.34,-16],[.7,0])))
 dark(k)
 spring(k,p)
}
export const death=[2.8,'The death clip lets the lamp stutter to a stop. The spring buckles, the foot kicks out from under the float and the buoy topples onto its side, bounces once and rocks on its round hull while the slack spring sinks to the quay.',(k,p)=>{
 const at=f=>t=>f(2.8*t)
 const over=at(s=>cue(s,[.42,0],[.6,-5],[.74,-2],[1.42,98.9,fall],[1.56,88,out],[1.72,98.9,fall],[1.81,96],[1.9,98.9])),a=t=>over(t)*rad
 const slip=at(s=>cue(s,[.7,0],[1.42,-6.5,fall],[1.8,-5.5]))
 // Height of the float's axis once its rim, the roof or the knob lies on the floor.
 const lies=t=>Math.max(...[[7.5,11.5],[7.5,15.5],[5,29.5],[5,31.5],[1,34]].map(([r,y])=>r*Math.sin(a(t))-(y-16.5)*Math.cos(a(t))))
 const buckle=at(s=>cue(s,[.3,0],[.46,-2.4],[.62,-1],[.8,-2.6],[1.2,0])),stand=t=>2.5+14*Math.cos(a(t))+buckle(t)
 k('body',at(s=>[3*chime(s,.05,5,6),7*chime(s,1.42,1.1,2.4),-over(s/2.8)]))
 k('body',t=>[slip(t)+14*Math.sin(a(t)),(over(t)>20?Math.max(stand(t),lies(t)):stand(t))-16.5,0],'position')
 spin(k,'wheel_lamp',[0,1,0],at(s=>-cue(s,[0,0],[.3,130,out],[.42,130],[.6,190,out],[.72,190],[.9,215,out],[1.42,215],[1.6,240,out],[1.9,232])))
 dark(k)
 // The foot tips over its rim, then hangs from the slack spring until the rim is down again.
 const tip=at(s=>cue(s,[.62,0],[1.3,104,fall],[1.5,82],[1.7,94],[1.86,90]))
 spring(k,p,t=>{const b=tip(t)*rad;return {x:slip(t)-1.2*Math.sin(b),y:6*Math.abs(Math.sin(b))+2.5*Math.max(0,Math.cos(b))-2.5+(tip(t)>90?1.4*Math.sin(b-Math.PI/2):0),roll:-tip(t)}})
}]
