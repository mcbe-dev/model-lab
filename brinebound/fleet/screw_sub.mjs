import {wave,cue,fall,out,chime,follow,ground,spin} from './moves.mjs'
// A one-seat salvage submarine: a banded hull with one big window, a periscope in two stages, a screw in a guard ring
// and a grab under the bow.
export function model({start,joint,use,box,strut,barrel,hoop,porthole,sidelight,stockOutlet,tag,sides,rad}){
 const p=start('screw_sub','dive','A one-seat salvage submarine that learned to steer itself. It cruises a hand above the seabed with its screw turning, and when the periscope spots something shiny it noses down and grabs it.',54,20,1,1.5,'#509b7d',.72,.24)
 use('body').pivot=[0,16,0]
 barrel('plate',0,16,-2,7,12)
 for(const z of [-6.5,2.5])barrel('brass',0,16,z,7.5,2)
 barrel('plate',0,16,-9.5,6,3)
 barrel('iron',0,16,-11.5,5,1)
 porthole(0,16,-12,4)
 barrel('plate',0,16,6,6,4)
 barrel('copper',0,16,9.5,4.5,3)
 barrel('brass',0,16,11.5,3,1)
 box('iron',0,16,13,2,2,4)
 for(const s of sides)sidelight(s,s*7,17,-2,2)
 // The deck carries an oval tower with a hatch behind the periscope.
 box('deck',0,23.75,-1.5,5,1,14)
 box('plate',0,26.5,-1.5,6,5,8)
 box('plate',0,26.5,-1.5,4,5,10)
 box('brass',0,29.5,-1.5,7,1,9)
 box('brass',0,29.25,-1.5,5,1,11)
 box('copper',0,30.5,-3.5,4,2,4)
 joint('hatch',[0,30,3],'body')
 box('enamel',0,30.5,1,5,1,4)
 box('gilt',0,31.25,1,2,1,2)
 joint('mast',[0,29,-3.5],'body')
 box('brass',0,28.5,-3.5,3,8,3)
 joint('periscope',[0,33,-3.5],'mast')
 box('steel',0,30.25,-3.5,2,9,2)
 joint('eye',[0,36.5,-3.5],'periscope')
 box('brass',0,36.5,-3.5,4,4,4)
 box('enamel',0,38.75,-3.75,5,1,5)
 box('spot',0,36.5,-5.4,3,3,1)
 // Bow planes trim the dive. The stern fins hold a guard ring around the screw, and the rudder hangs behind it.
 for(const s of sides){
  joint('plane_'+tag(s),[s*7,15,-10],'body')
  box('brass',s*6.75,15,-10,2,2,2)
  box('enamel',s*9.25,15,-10,4,1,3)
 }
 use('body')
 hoop('brass',0,16,14.5,7.5,1,3)
 for(const s of sides){box('enamel',s*5.5,16,10.75,4,1,5);box('enamel',0,16+s*5.5,10.75,1,4,5);box('brass',0,16+s*7.5,17,2,1,2)}
 joint('rudder',[0,16,17.5],'body')
 box('iron',0,16,17.5,1,14,1)
 box('enamel',0,16,20,1,11,4)
 joint('wheel_screw',[0,16,14.75],'body')
 for(let i=0;i<4;i++){const a=i*90*rad;box('screw',3.75*Math.sin(a),16+3.75*Math.cos(a),14.75,3,5,1,-i*90,0,30)}
 box('brass',0,16,14.75,3,3,2)
 box('gilt',0,16,16,1,1,1)
 // Landing skids with turned-up toes.
 use('body')
 for(const s of sides){
  box('steel',s*5.5,4.5,-1,2,1,15)
  strut('steel',[s*5.5,4.6,-8],[s*5.5,6.5,-11],2,1)
  for(const z of [-5,3])strut('brass',[s*3.5,10.5,z],[s*5.5,4.8,z],1,2)
 }
 // The grab: a short arm and two bent claws.
 box('iron',0,8.5,-5,3,2,3)
 joint('arm',[0,8,-5],'body')
 strut('steel',[0,8,-5],[0,7,-9.5],2,2)
 joint('claw',[0,7,-9.5],'arm')
 box('brass',0,7,-10,4,3,2)
 for(const s of sides){
  joint('claw_'+tag(s),[s*1.5,7,-11],'claw')
  strut('iron',[s*1.25,7,-10.75],[s*3,7,-13.25],2,1)
  strut('gilt',[s*3,7,-12.75],[s*.9,7,-15.5],2,1)
 }
 stockOutlet('water_bubble',2.5,18.5,17.5)
 // The tubes slide into the tower, the eye tips on the end of its tube and the claws turn on the head of the arm.
 p.travel=[['body','mast'],['body','periscope'],['mast','periscope'],['periscope','eye'],['claw','claw_l'],['claw','claw_r'],['body','arm']]
 p.stockEmitter.times={idle:[.5,1.6,2.7],walk:[.2,.6,1,1.35],dive:[.75,.85,.95,1.05,1.15,1.25,1.35,1.9,2,2.1,2.2],death:[.15,.3,.5,1.1,1.2,1.9,2.3]}
 p.note='The screw turns three times per idle loop and five times per travel loop.'
}

// Clip times inside the functions are in seconds.
export const ticks={idle:64,walk:30,action:62,hit:13}
// Raises the periscope in two stages and points its eye: yaw and pitch in degrees, rise in pixels.
function scope(k,{yaw,pitch=()=>0,rise=()=>0}){
 k('mast',t=>[0,rise(t)*.5,0],'position')
 k('periscope',t=>[0,rise(t)*.5,0],'position')
 k('periscope',t=>[0,yaw(t),0])
 k('eye',t=>[pitch(t),0,0])
}
const claws=(k,f)=>{k('claw_l',t=>[0,f(t),0]);k('claw_r',t=>[0,-f(t),0])}
const planes=(k,f,g=f)=>{k('plane_l',t=>[f(t),0,0]);k('plane_r',t=>[g(t),0,0])}
export function idle(k){
 const at=f=>t=>f(3.2*t)
 spin(k,'wheel_screw',[0,0,1],t=>1080*t)
 k('body',t=>[1.5*wave(t-.2),0,2.2*wave(t-.45)])
 k('body',t=>[0,1.1*wave(t),0],'position')
 // The periscope looks to port, then to starboard, and rings a little at each stop.
 scope(k,{yaw:at(s=>cue(s,[.25,0],[.6,58],[1.2,58],[1.68,-46],[2.25,-46],[2.65,0])+5*chime(s,.57,3,6)-6*chime(s,1.64,3,6)),
  pitch:at(s=>-cue(s,[.75,0],[.86,14],[1,14],[1.12,0])-cue(s,[1.85,0],[1.96,20],[2.1,20],[2.22,0])),
  rise:at(s=>cue(s,[.1,0],[.42,2.6],[2.3,2.6],[2.6,0]))})
 planes(k,t=>-9*wave(t-.3))
 k('rudder',t=>[0,10*wave(t-.55),0])
 const drop=follow(3.2,t=>1.5*wave(t-.2),{rate:1.1,damp:.2,loop:true})
 k('arm',t=>[-2-2*drop(t),0,0])
 // The claws snap twice, for practice.
 claws(k,at(s=>cue(s,[2.3,0],[2.44,20],[2.52,-3,fall],[2.62,15],[2.7,-3,fall],[2.84,0])))
}
export function walk(k){
 spin(k,'wheel_screw',[0,0,1],t=>1800*t)
 k('body',t=>[-3.5+1.2*wave(2*t),3*wave(t-.1),4*wave(t-.3)])
 k('body',t=>[1.1*wave(t-.35),.7*wave(2*t-.2),0],'position')
 scope(k,{yaw:t=>-3*wave(t-.1)+6*wave(t-.5),pitch:t=>3.5-1.2*wave(2*t)})
 k('rudder',t=>[0,-15*wave(t+.05),0])
 planes(k,t=>5+7*wave(2*t+.1)+5*wave(t),t=>5+7*wave(2*t+.1)-5*wave(t))
 k('arm',t=>[-9+3*wave(2*t-.25),4*wave(t-.3),0])
 claws(k,t=>1.5+1.5*wave(2*t-.3))
}
export function ritual(k){
 const at=f=>t=>f(3.1*t)
 spin(k,'wheel_screw',[0,0,1],at(s=>cue(s,[0,0],[.75,360],[1.4,1440,x=>x*x*(2-x)],[1.85,1560],[2.3,2100],[3.1,2520,out])))
 // It noses up for a breath, dives onto its grab, tugs twice and swings up with the catch.
 const snap=s=>chime(s,1.44,6,8)
 k('body',at(s=>[cue(s,[.4,0],[.72,8],[1.34,-37],[1.46,-34],[1.6,-27,out],[1.7,-34],[1.84,-25,out],[1.92,-30],[2.24,17],[2.6,-4],[2.85,1],[3.05,0])+1.6*snap(s),
  cue(s,[.1,0],[.24,-5],[.7,-3],[1.3,0])+1.2*snap(s-.05),cue(s,[1.9,0],[2.25,5],[2.45,-6],[2.65,4],[2.85,-2],[3.05,0])]))
 k('body',at(s=>[0,cue(s,[.4,0],[.72,1.6],[1.3,2.4],[1.36,2.3],[1.6,2.6,out],[1.7,2.2],[1.84,2.9,out],[1.92,2.4],[2.26,5],[2.62,-.8],[2.88,.3],[3.05,0]),cue(s,[.4,0],[.72,3],[1.38,-6],[1.6,-3.6,out],[1.7,-5.4],[1.84,-3,out],[1.92,-4],[2.26,1.5],[2.7,0])]),'position')
 scope(k,{yaw:at(s=>cue(s,[.04,0],[.2,24,out],[.3,18],[.6,18],[.74,0])),
  pitch:at(s=>-cue(s,[.12,0],[.26,24],[.38,12],[.48,24],[.64,0])-cue(s,[2.2,0],[2.4,34],[2.72,34],[2.95,0])),
  rise:at(s=>cue(s,[.04,0],[.2,5.6,out],[.3,4.8],[.6,5],[.74,-2.2,fall],[2.1,-2.2],[2.34,3.4,out],[2.7,3],[3,0]))})
 planes(k,at(s=>cue(s,[.4,0],[.66,18],[.95,-30],[1.4,-12],[1.9,-16],[2.15,28],[2.6,-6],[3,0])))
 k('rudder',at(s=>[0,cue(s,[.1,0],[.3,14],[.8,0])+3*snap(s-.05)+cue(s,[1.9,0],[2.2,-14],[2.5,12],[2.8,-4],[3,0]),0]))
 k('arm',at(s=>[cue(s,[.5,-2],[.8,3],[1.3,-13],[1.46,-3,out],[1.6,-20,out],[1.7,-10],[1.84,-22,out],[2.02,-16],[2.3,-30],[2.55,3],[2.75,-7],[3.02,-2]),cue(s,[2.1,0],[2.4,9],[2.62,-7],[2.82,3],[3,0]),0]))
 claws(k,at(s=>cue(s,[.7,0],[1,27],[1.36,30],[1.44,-3,fall],[1.52,2],[1.6,-3],[2.7,-3],[3,0])))
}
export function hit(k){
 const at=f=>t=>f(.65*t),jolt=at(s=>cue(s,[0,0],[.09,1,out],[.27,-.36],[.45,.12],[.65,0]))
 spin(k,'wheel_screw',[0,0,1],at(s=>cue(s,[0,0],[.1,-50,out],[.24,-30],[.65,360])))
 k('body',t=>[11*jolt(t),-13*jolt(t),-9*jolt(t)])
 k('body',t=>[0,.7*jolt(t),3*jolt(t)],'position')
 const ring=at(s=>chime(s,.04,3.6,5)*cue(s,[.45,1],[.65,0]))
 scope(k,{yaw:t=>34*ring(t),pitch:t=>12*ring(t),rise:at(s=>cue(s,[0,0],[.1,-2,out],[.3,1.4],[.6,0]))})
 k('hatch',at(s=>[cue(s,[.03,0],[.12,34,out],[.26,0,fall],[.33,9,out],[.42,0,fall]),0,0]))
 planes(k,t=>-22*jolt(t),t=>26*jolt(t))
 k('rudder',t=>[0,24*jolt(t),0])
 k('arm',t=>[-12*Math.abs(jolt(t)),10*jolt(t),0])
 claws(k,at(s=>cue(s,[0,0],[.1,15,out],[.3,3],[.42,8],[.6,0])))
}
export const death=[3,'The death clip chokes the screw and sinks the submarine nose first. It lands on one skid, trips over it and rolls onto its side, where the periscope hangs out of the tower and the grab falls open.',(k,p)=>{
 const at=f=>t=>f(3*t)
 spin(k,'wheel_screw',[0,0,1],at(s=>cue(s,[0,0],[.35,200,out],[.45,190],[.8,330,out],[1.5,392,out])))
 k('body',at(s=>[4*chime(s,.03,5,6)+cue(s,[.25,0],[.95,-15],[1.25,-6],[1.6,0]),cue(s,[.3,0],[1,12],[1.7,20]),
  cue(s,[.1,0],[.3,5],[.98,-24],[1.15,-20,out],[1.74,-109,fall],[1.9,-100,out],[2.06,-109,fall],[2.16,-107],[2.26,-109])]))
 k('body',at(s=>[cue(s,[1,0],[1.8,4],[2.2,5]),cue(s,[.05,0],[.25,1.2],[1,-14,fall],[1.12,-10,out],[1.3,-14,fall]),0]),'position')
 ground(k,p,['body','arm','claw','claw_l','claw_r'],.42)
 scope(k,{yaw:at(s=>cue(s,[.1,0],[.4,40],[1,60],[1.75,75],[1.9,40,out],[2.2,52])),pitch:at(s=>cue(s,[1.7,0],[1.86,-26,out],[2.05,-10],[2.25,-18])),rise:at(s=>cue(s,[.1,0],[.4,3],[1,2.4],[1.06,0,fall],[1.74,1],[1.95,5,out]))})
 k('hatch',at(s=>[cue(s,[1,0],[1.1,20,out],[1.24,0,fall],[1.72,0],[1.86,118,out],[2.05,96],[2.2,104]),0,0]))
 k('plane_l',at(s=>[cue(s,[.2,0],[.9,24],[1.05,-14,out],[1.3,-6]),0,0]))
 k('plane_r',at(s=>[cue(s,[.2,0],[.9,-24],[1.05,-10]),0,cue(s,[1.5,0],[1.72,76,fall])]))
 k('rudder',at(s=>[0,cue(s,[.2,0],[1,-18],[1.75,-6],[1.9,14,out],[2.1,4],[2.3,8]),0]))
 k('arm',at(s=>[cue(s,[.1,-2],[.9,-14],[1.02,3,out],[1.5,0]),-cue(s,[1.7,0],[1.9,6,out],[2.1,3],[2.25,5]),0]))
 claws(k,at(s=>cue(s,[.2,0],[.6,12],[1,2],[1.7,4],[1.9,15,out],[2.1,9],[2.3,12])))
},.62]
