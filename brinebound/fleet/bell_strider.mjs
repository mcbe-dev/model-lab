import {wave,ramp,cue,fall,out,even,chime,follow,ground,bone} from './moves.mjs'
import {plant,stand,stride,speed} from '../crew/gait.mjs'
// A diving bell on two jointed piston legs, with an air tank on its back and a valve wheel on its crown.
export function model({start,joint,use,box,hoop,staves,porthole,sidelight,stockOutlet,tag,sides}){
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
 box('iron',0,36,0,2,5,2)
 joint('valve',[0,41,0],'crown')
 hoop('brass',0,41,0,3,1,1,'y')
 box('timber',0,41,0,5,1,1);box('timber',0,41,0,1,1,5)
 box('gilt',0,41.5,0,2,2,2)
 for(const s of sides){
  const x=s*4.5,t=tag(s),thigh=(d,...r)=>[x,19-d*.848,d*.53,...r],shin=(d,...r)=>[x,11.8-d*.87,4.5-d*.494,...r]
  use('body')
  box('iron',x,19.25,0,4,2,4)
  joint('leg_'+t,[x,19,0],'body')
  box('iron',...thigh(0,3,3,3),0,-32)
  box('copper',...thigh(4.25,4,6,4),0,-32)
  box('brass',...thigh(2.8,5,1,5),0,-32)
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
 p.stockEmitter.times={idle:[2.02,2.1],walk:[.3,1],vent:[1.12,1.15,1.18,1.22,1.26,1.3,1.35,1.4,1.46,1.54,1.64,1.78],death:[1.32,1.38,1.46,1.6,1.8,2.1]}
 // The stem of the lid slides in the crown, the hips turn inside the skirt and the pistons run into the knees.
 p.travel=[['body','crown'],['body','leg_l'],['body','leg_r'],['leg_l','shin_l'],['leg_r','shin_r']]
 p.note='The feet take two steps per travel loop and stay planted while the bell passes over them. Its weight shifts to the standing leg at every step.'
}

// Clip times inside the functions are in seconds.
export const ticks={idle:64,walk:28,action:54,hit:14}
const gait={reach:11,duty:.6,lift:4.4,toe:9,peel:18,shift:1.4}
export const pace=speed(ticks.walk,gait)
const rad=Math.PI/180,L={joints:{leg_l:'xz',shin_l:'x'},foot:'foot_l',at:0},R={joints:{leg_r:'xz',shin_r:'x'},foot:'foot_r',at:.5}
// Leans the bell over its hips: tilt back, turn and tilt to port in degrees, and a shift in pixels.
function bell(k,turn,move){
 k('body',turn);k('body',move,'position')
}
export function idle(k,p){
 const at=f=>t=>f(3.2*t)
 // The weight goes from one leg to the other and rests there. Once per loop the valve eases open a notch.
 const load=at(s=>cue(s,[.1,-1],[.75,1],[1.7,1],[2.4,-1])),drop=at(s=>cue(s,[.1,0],[.4,1],[.75,.25],[1.7,.25],[2.05,1],[2.4,.25],[3.1,0]))
 const notch=at(s=>cue(s,[1.9,0],[2,1,out],[2.3,1],[2.8,0]))
 bell(k,t=>[-1.2*drop(t)-1.5*chime(3.2*t,2,3,5)*(1-ramp(t,.8,.95)),2.5*load(t),-2.4*load(t)],t=>[1.35*load(t),-.35-1.1*drop(t),0])
 stand(k,p,[L,R])
 const lag=follow(3.2,t=>-5*load(t),{rate:1.3,damp:.22,loop:true})
 k('hose',t=>[-1.5*drop(t),0,lag(t)])
 k('valve',t=>[0,45*notch(t),0])
 k('crown',t=>[0,.9*notch(t)*(1+.3*wave(16*t)),0],'position')
}
export function walk(k,p){
 // The bell drops onto each new step, rises over the straight leg and leans across the standing foot.
 const over=t=>Math.cos(2*Math.PI*(t-.3)),stomp=t=>chime(1.4*((t+.5)%.5),.02,4,9)*(1-ramp((t+.5)%.5,.35,.48))
 bell(k,t=>[-3.5+1.8*wave(2*t-.1)-1.6*stomp(t),4.5*wave(t+.08),2.9*over(t)],t=>[-1.55*over(t),-.75-.95*Math.cos(4*Math.PI*(t-.07))-.7*stomp(t),0])
 stride(k,p,[L,R],gait)
 const nod=follow(1.4,t=>-3*Math.cos(4*Math.PI*(t-.07)),{rate:3,damp:.25,loop:true}),roll=follow(1.4,t=>-4*over(t),{rate:1.6,damp:.25,loop:true})
 k('hose',t=>[2+nod(t),0,roll(t)])
 k('valve',t=>[0,7*wave(2*t),0])
 k('crown',t=>[0,.35*Math.max(0,-stomp(t-.02)),0],'position')
}
export function ritual(k,{p}){
 const at=f=>t=>f(2.7*t)
 // It squats, the valve winds open while the pressure shakes the shell, the lid blows and the bell is thrown upright.
 const shake=at(s=>cue(s,[.45,0],[1.08,1],[1.14,0])),blow=at(s=>cue(s,[1.1,0],[1.18,1,out],[1.36,.86],[1.62,.7],[1.8,0]))
 const rise=at(s=>cue(s,[0,0],[.44,-4.8],[.56,-4.4],[1.06,-5.4],[1.18,1.9,out],[1.34,1.3],[1.6,1.5],[1.84,-1.7],[2,.1],[2.12,-.3],[2.3,0]))
 const look=at(s=>cue(s,[1.8,0],[2,11],[2.2,11],[2.4,-8],[2.52,-8],[2.7,0]))
 bell(k,at(s=>[cue(s,[0,0],[.44,-7],[1.06,-8.5],[1.18,4.5,out],[1.6,2.5],[1.84,-3],[2.05,0])+.7*shake(s/2.7)*wave(9*s),look(s/2.7),1.9*shake(s/2.7)*wave(7*s+.2)]),t=>[.35*shake(t)*wave(2.7*7*t),rise(t)+.25*blow(t)*wave(2.7*8*t),0])
 const tiptoe=at(s=>cue(s,[1.1,0],[1.2,1,out],[1.6,.8],[1.78,0,fall]))
 stand(k,p,[L,R],t=>({pitch:-15*tiptoe(t)}))
 k('valve',at(s=>[0,cue(s,[.4,0],[1.1,-450,fall],[1.3,-540,out],[1.8,-540],[2.5,0]),0]))
 k('crown',at(s=>[4*blow(s/2.7)*wave(6*s),0,6*blow(s/2.7)*wave(5*s+.2)]))
 k('crown',at(s=>[0,cue(s,[1.1,0],[1.17,3.9,out],[1.3,2.7],[1.6,3.1],[1.76,0,fall],[1.83,.8,out],[1.9,0,fall])+.35*blow(s/2.7)*wave(7*s),0]),'position')
 k('hose',at(s=>[cue(s,[0,0],[.4,4],[1.1,-5],[1.2,12,out],[1.45,-4],[1.7,3],[2,0])+2*shake(s/2.7)*wave(9*s),0,-.6*look(s/2.7-.04)]))
}
export function hit(k,p){
 // Struck from the bow, it rocks back and catches itself with one foot.
 const at=f=>t=>f(.7*t),jolt=at(s=>cue(s,[0,0],[.09,1,out],[.27,-.36],[.45,.14],[.7,0]))
 bell(k,t=>[12*jolt(t),-6*jolt(t),-3*jolt(t)],t=>[0,-2.2*Math.abs(jolt(t)),3.2*jolt(t)])
 plant(k,p,L)
 plant(k,p,R,at(s=>({z:cue(s,[.04,0],[.2,4.5,out],[.38,4.5],[.62,0]),y:1.8*(cue(s,[.04,0],[.11,1],[.2,0])+.7*cue(s,[.38,0],[.5,1],[.62,0]))})))
 k('hose',at(s=>[cue(s,[0,0],[.08,-6],[.2,11,out],[.34,-5],[.48,5],[.7,0]),0,0]))
 k('valve',at(s=>[0,cue(s,[0,0],[.12,40,out],[.4,-10],[.7,0]),0]))
 k('crown',at(s=>[0,cue(s,[.03,0],[.12,1.4,out],[.24,0,fall],[.3,.4],[.36,0]),0]),'position')
}
export const death=[2.8,'The death clip buckles one knee, then the other. The bell drops back onto its skirt and its air tank with both legs stretched out in front, bounces once, and lets the last air bubble out under a crooked lid.',(k,p)=>{
 const at=f=>t=>f(2.8*t)
 // One knee gives, it catches itself for a moment, then both feet slide away and it sits down.
 const sit=at(s=>cue(s,[.76,0],[1.34,1,fall])),kick=at(s=>cue(s,[1.32,0],[1.42,1,out],[1.56,0,fall],[1.63,.25],[1.7,0]))
 bell(k,at(s=>[cue(s,[.08,0],[.3,-7],[.6,-3])*(1-sit(s/2.8))+35.5*sit(s/2.8)-7*kick(s/2.8)+1.5*chime(s,1.7,2,5),cue(s,[.1,0],[.35,8],[.62,5],[1.3,-3],[1.6,0]),cue(s,[.1,0],[.34,8],[.62,3],[1.3,0])]),
  at(s=>[cue(s,[.1,0],[.34,-1.6],[.64,-.6],[1.3,0]),cue(s,[.1,0],[.34,-4.4],[.46,-3.4],[.74,-4.2],[1.34,-16.2,fall])+cue(s,[1.02,0],[1.23,1.3],[1.34,0])+1.6*kick(s/2.8),cue(s,[.7,0],[1.32,8.5,fall],[1.5,9.5]) ]))
 ground(k,p,['body'],.5)
 const slide=at(s=>cue(s,[.54,0],[1.04,1,fall])),heel=at(s=>cue(s,[.56,0],[1.04,55],[1.38,55],[1.46,72,out],[1.6,58]))
 for(const [leg,x] of [[L,-1],[R,1]])plant(k,p,leg,t=>({x:x*1.4*slide(t),z:-15*slide(t),pitch:heel(t)}))
 k('hose',at(s=>[cue(s,[.7,0],[1.32,-3],[1.44,10,out],[1.6,-4],[1.8,3]),0,cue(s,[.1,0],[.4,-8],[.8,4],[1.3,0])]))
 k('valve',at(s=>[0,-200*out((s-.1)/1.6),0]))
 k('crown',at(s=>[0,0,cue(s,[1.32,0],[1.44,-16,out],[1.6,-8],[1.75,-11])]))
 k('crown',at(s=>[0,cue(s,[1.3,0],[1.4,3.4,out],[1.58,.9,fall],[1.68,1.5],[1.78,1]),0]),'position')
}]
