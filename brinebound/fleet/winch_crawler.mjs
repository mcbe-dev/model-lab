import {wave,ramp,bump,cue,fall,out,chime,settle,sway,spin,bone} from './moves.mjs'
import {frame,apply} from '../crew/gait.mjs'
// A salvage winch on four wheels. The jib slews on its mast and luffs on a foot pin, and the hook hangs from it on
// a rope of sliding segments.
export function model({start,joint,use,box,strut,porthole,roller,wheels,tag,sides,rad}){
 const p=start('winch_crawler','haul','A salvage winch on four wheels with a crane arm bolted to the cab. It trundles along the wreck line, lowers its hook over the side and reels up whatever it catches.',52,15.5,1.1,1.8,'#b85a30',.68,.24,true)
 use('body').pivot=[0,4,0]
 for(const z of [-6.5,7])box('iron',0,4,z,12,2,2)
 wheels(4,8,[-6.5,7],(x,y,z)=>roller(x,y,z,3))
 // The chassis rides on springs above the axles, so a load can lean it while the wheels stay put.
 joint('chassis',[0,5,0],'body')
 box('iron',0,5,.5,10,3,20)
 box('copper',0,6.5,.5,12,3,21)
 box('brass',0,8.5,.5,13,1,22)
 box('deck',0,8.75,.5,11,1,20)
 box('hazard',0,6,-11,13,3,2)
 box('hazard',0,6,11.75,13,3,1)
 box('plate',0,14.5,-5.5,11,11,8)
 box('enamel',0,21,-5.5,13,2,10)
 porthole(0,14.5,-9.5,4)
 box('copper',0,15.5,2,4,13,4)
 box('brass',0,22.5,2,5,1,5)
 for(const s of sides){box('enamel',s*4.5,13,8.25,1,8,7);box('brass',s*5,13,8.25,1,3,3)}
 joint('lead',[0,16,8.5],'chassis')
 strut('line',[0,16,8.5],[0,27.5,3.5],1)
 joint('wheel_drum',[0,13,8.25],'chassis')
 box('rope',0,13,8.25,8,6,3);box('rope',0,13,8.25,8,3,6)
 for(const a of [45,-45])box('rope',0,13,8.25,8,6,3,0,a,0,-.25)
 box('gilt',0,13,8.25,13,1,1)
 box('iron',6.25,14.5,8.25,1,4,1)
 box('timber',7.25,16,8.25,2,1,1)
 // The jib slews on the mast and luffs on its foot pin.
 {
  const up=22,[S,C]=[Math.sin(up*rad),Math.cos(up*rad)],on=(s,n=0)=>[24+s*S+n*C,2-s*C+n*S]
  const beam=(paint,s,n,w,h,d,x=0)=>{const [y,z]=on(s,n);box(paint,x,y,z,w,h,d,0,up)}
  joint('jib',[0,24,2],'chassis')
  box('brass',0,24.5,2,5,3,3)
  beam('copper',7,0,3,3,14)
  beam('copper',15.5,0,2,2,11)
  beam('hazard',12.5,0,4,4,2)
  for(const s of sides)beam('brass',21,0,1,3,5,s*1.5)
  for(const s of sides)box('brass',s*1,26.5,2,1,4,2)
  strut('line',[0,...on(1.5,4.25)],[0,...on(21,2.25)],1)
  const [hy,hz]=on(21.5)
  joint('wheel_sheave',[0,hy,hz],'jib')
  box('hub',0,hy,hz,1,4,4)
  joint('hang',[0,hy,hz-2],'jib')
  const n=5
  for(let i=0;i<n;i++){joint('rope'+i,[0,hy,hz-2],'hang');box('line',0,hy-2.5,hz-2,1,5,1)}
  joint('hook',[0,hy,hz-2],'hang')
  const y=hy-3,z=hz-2
  box('enamel',0,y-3,z,4,6,3)
  box('hazard',0,y-3,z,5,2,2)
  box('steel',0,y-7,z,2,2,2);box('steel',1,y-9,z,4,2,2);box('steel',3,y-7.5,z,2,3,2)
 }
 use('chassis')
 for(const s of sides){
  joint('stay_'+tag(s),[s*4,5,.25],'chassis')
  box('brass',s*4,5,.25,5,2,2)
  joint('pad_'+tag(s),[s*7,6,.25],'stay_'+tag(s))
  box('steel',s*7,5.5,.25,2,5,2)
  box('hazard',s*7,2.5,.25,3,1,4)
 }
 p.wheel=4
 // The axles rise into the chassis as the springs give, and the rope runs from the drum over the head of the mast.
 p.travel=[['body','chassis'],['lead','wheel_drum'],['lead','jib']]
 p.note='The chassis rides on springs above four wheels, which make one turn per travel loop. The rope is five sliding segments, so it pays out at one thickness, and the drum turns with it.'
}

// Clip times inside the functions are in seconds.
export const ticks={idle:60,walk:20,action:58,hit:14}
// One turn of a wheel per walk loop, in pixels per second.
export const pace=+(2*Math.PI*4).toFixed(3)
const deg=180/Math.PI,tip=p=>bone(p,'hang').pivot
// Height of the rope's end at the jib, with the parents' tracks written so far.
const height=(k,p)=>{
 const keys=Array.from({length:k.ticks+1},(_,i)=>{const {m,t}=frame(k,p,'jib',i);return apply(m,tip(p))[1]+t[1]})
 return t=>keys[Math.round(t*k.ticks)]
}
// Pays out rope. The last segment leaves with the hook and each one above follows 4.5 px later, so the rope stays one
// unbroken line. Drum and sheave turn by the length that runs over them.
function reel(k,length){
 k('hook',t=>[0,-length(t),0],'position')
 for(let i=0;i<5;i++)k('rope'+i,t=>[0,-Math.max(0,length(t)-4.5*(4-i)),0],'position')
 spin(k,'wheel_drum',[1,0,0],t=>-length(t)/3*deg)
 spin(k,'wheel_sheave',[1,0,0],t=>-length(t)/2*deg)
}
const hang=(k,p,swing)=>settle(k,p,'hang',t=>({turn:[...swing(t),0]}))
const tires=(k,turn)=>{for(const n of ['l0','l1','r0','r1'])spin(k,'wheel_'+n,[1,0,0],turn)}
export function idle(k,p){
 const at=f=>t=>f(3*t)
 // The jib looks about in stops. Once per loop the brake slips a notch and the hook drops and is caught.
 const slew=at(s=>cue(s,[.1,0],[.55,9],[1.3,9],[1.85,-7],[2.45,-7],[2.95,0]))
 const slip=at(s=>cue(s,[1.02,0],[1.12,1.7,fall],[1.18,1.3],[1.24,1.7],[1.5,1.7],[1.74,.7],[1.8,.7],[2,0]))
 k('body',()=>[0,0,0]);k('body',()=>[0,0,0],'position')
 k('chassis',t=>[-.35*slip(t),0,-.06*slew(t)])
 k('jib',t=>[-.5*slip(t),-slew(t),0])
 reel(k,slip)
 hang(k,p,sway(k,p,'jib',tip(p),{loop:true}))
}
export function walk(k,p){
 k('body',()=>[0,0,0]);k('body',()=>[0,0,0],'position')
 k('chassis',t=>[.7+.8*wave(2*t),0,.5*wave(t)])
 k('chassis',t=>[0,.18*wave(2*t-.2),0],'position')
 k('jib',t=>[.8*wave(2*t-.15),1.5*wave(t-.1),0])
 tires(k,t=>-360*t)
 reel(k,()=>0)
 hang(k,p,t=>[-8+4*wave(2*t-.3),0,3*wave(t-.2)])
}
export function ritual(k,{p}){
 const at=f=>t=>f(2.9*t)
 // Outriggers down, jib over the side, hook to the floor, a bite, three hard pulls, and the catch slips off.
 const brace=at(s=>cue(s,[.06,0],[.34,1],[2.6,1],[2.86,0])),plant=at(s=>cue(s,[.2,0],[.4,1,fall],[2.52,1],[2.68,0]))
 const load=at(s=>cue(s,[1.14,0],[1.24,1,out],[1.34,.8],[1.5,1.12],[1.62,.78],[1.76,1.08],[1.88,.7],[2.02,1],[2.08,-.42,out],[2.22,.2],[2.36,-.08],[2.5,0]))
 const strain=at(s=>cue(s,[1.14,0],[1.24,1],[2.02,1],[2.06,0]))
 k('body',()=>[0,0,0]);k('body',()=>[0,0,0],'position')
 k('chassis',t=>[-4.4*load(t)+.4*strain(t)*wave(20*t),0,-4.4*load(t)])
 k('chassis',t=>[0,-.55*Math.max(0,load(t)),0],'position')
 k('jib',at(s=>[cue(s,[.3,0],[.6,-7],[2.02,-6],[2.1,3,out],[2.3,-1.5],[2.62,0])-2.2*load(s/2.9),-cue(s,[.16,0],[.62,43],[.7,40],[2.1,40],[2.72,0]),0]))
 for(const [n,x] of [['l',-1],['r',1]]){
  k('stay_'+n,t=>[3.5*x*brace(t),0,0],'position')
  settle(k,p,'pad_'+n,t=>({at:[x*(7+3.5*brace(t)),6-2*plant(t),.25]}))
 }
 // The hook's own height above the floor. What the jib does above it only changes the length of the rope.
 const tall=height(k,p),low=at(s=>s<.56?1e3:cue(s,[.56,31],[.88,13.7,fall],[.96,15.3,out],[1.04,13.7,fall],[1.24,13.7],[1.48,17],[1.6,17],[1.74,20.6],[1.86,20.6],[2,23.5],[2.08,27,out],[2.2,25.5],[2.5,33]))
 reel(k,t=>Math.max(0,tall(t)-low(t)))
 const swing=sway(k,p,'jib',tip(p),{length:18,damp:.2}),free=at(s=>1-cue(s,[.84,0],[.92,1],[2.02,1],[2.1,.35],[2.5,.35],[2.85,1]))
 const kick=at(s=>14*chime(s,2.03,1.7,3.2)*(1-ramp(s,2.5,2.88)))
 hang(k,p,t=>{const [a,b]=swing(t);return [a*free(t)+.4*kick(t),0,b*free(t)+kick(t)]})
 k('hook',at(s=>[0,cue(s,[.9,0],[1.12,80],[2.02,80],[2.6,0]),0]))
}
export function hit(k,p){
 const at=f=>t=>f(.7*t)
 const jolt=at(s=>cue(s,[0,0],[.09,1,out],[.25,-.42],[.41,.17],[.55,-.05],[.7,0]))
 k('body',()=>[0,0,0]);k('body',t=>[0,0,2.4*jolt(t)],'position')
 tires(k,t=>2.4*jolt(t)/4*deg)
 k('chassis',t=>[6.5*jolt(t),0,-2.2*jolt(t)])
 k('chassis',t=>[0,.5*Math.abs(jolt(t)),0],'position')
 k('jib',at(s=>[cue(s,[0,0],[.13,7,out],[.3,-4],[.48,1.5],[.7,0]),cue(s,[0,0],[.14,-9,out],[.36,4],[.7,0]),0]))
 const swing=sway(k,p,'jib',tip(p),{length:12,damp:.3}),calm=t=>1-ramp(t,.6,1)
 reel(k,t=>1.4*bump(t,.08,.6))
 hang(k,p,t=>{const [a,b]=swing(t);return [a*calm(t),0,b*calm(t)]})
}
// The crawler leans on its two starboard tires and on the jib, which has swung out over that side.
const prop=68.4,aside=[-9,-50]
export const death=[3,'The death clip lets the brake slip, so the hook drops to the floor and drags the jib out over the starboard side. The crawler tips after it until the jib catches the fall, and it stays propped on two tires and the jib with the hook lying on the quay.',(k,p)=>{
 const at=f=>t=>f(3*t)
 const lean=at(s=>cue(s,[.72,0],[.92,5],[1.42,prop,fall],[1.54,prop-8,out],[1.7,prop,fall],[1.79,prop-2],[1.88,prop])),a=t=>lean(t)/deg
 k('body',at(s=>[1.5*chime(s,.12,5,5),0,-lean(s/3)]))
 k('body',t=>[9.5-9.5*Math.cos(a(t))+4*Math.sin(a(t))-7*ramp(t,.28,.5),4*Math.cos(a(t))+9.5*Math.sin(a(t))-4,0],'position')
 k('chassis',at(s=>[cue(s,[.5,0],[.58,-3,out],[.75,0]),0,-cue(s,[.5,0],[.58,3,out],[.75,1],[1.42,1],[1.5,4.5,out],[1.7,3]) ]))
 k('jib',at(s=>[cue(s,[.1,0],[.62,aside[0],fall],[.7,-6],[.8,aside[0]],[1.42,aside[0]],[1.5,-5,out],[1.68,aside[0]]),cue(s,[.14,0],[.7,aside[1],fall],[.82,-44],[.94,aside[1]]),0]))
 for(const n of ['l0','l1'])spin(k,'wheel_'+n,[1,0,0],at(s=>-150*out((s-.95)/1.5)))
 const tall=height(k,p),low=at(s=>s<.16?1e3:cue(s,[.16,32],[.54,13.7,fall],[.61,14.6,out],[.68,13.7,fall],[.95,13.7]))
 const length=Array.from({length:k.ticks+1},(_,i)=>Math.max(0,tall(i/k.ticks)-low(i/k.ticks)))
 reel(k,t=>length[Math.min(19,Math.round(t*k.ticks))])
 settle(k,p,'hang',at(s=>({turn:[cue(s,[.95,0],[1.42,86,fall]),cue(s,[.9,0],[1.42,-24]),0]})))
},.48]
