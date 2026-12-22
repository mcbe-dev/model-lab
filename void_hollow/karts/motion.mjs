// Clips the racing karts share. A clip moves the frame, the axles and the deployable parts.
// The wheels stay on the road and only the frame above the springs rolls, squats and dips.
//
// Signs match the game. Positive X rotation tips the front down and negative X tips it up,
// which no clip does. Positive Y turns right, to -X. Positive Z leans the top to the left,
// to +X. Forward is -Z.
//
// A kart tunes the shared clips with `feel` and adds its own motion with `motion(m)`, which
// runs after the shared clip. `m` holds the clip, its time t and length L, the layer input
// from -1 to 1, and set, add and the curves below.
import {apply,rotation} from '../rig.mjs'
import {sides,name} from './kit.mjs'
const {sin,PI,min,max,abs,exp,tanh}=Math
const tau=2*PI
const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
export const ease={
 clamp,smooth,
 // Rise over a..b, stay, fall over c..d.
 hold:(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c))),
 // One arc of height 1 that starts at `from` and lasts `length`.
 arc:(t,from,length)=>{const u=clamp((t-from)/length);return 4*u*(1-u)},
 // A spring settling from an impulse at t = 0. Multiply it with m.end() so that it closes.
 settle:(t,amp,rate=5.5,freq=2.1)=>t<=0?0:amp*sin(tau*freq*t)*exp(-rate*t),
 // Dwell at both ends of a sweep and pass quickly through the middle.
 plateau:x=>tanh(2.5*x)/tanh(2.5)
}
const {hold,arc,settle}=ease
// How a kart rides. `roll`, `dive`, `squat` and `hop` scale the shared clips, `lock` is the
// steering lock in degrees, `rate` and `freq` set how a spring settles and `nose` is the
// distance from the middle to the point the frame dips about. The tail lifts behind it.
export const feel={roll:1,dive:1,squat:1,hop:1,lock:18,rate:5.5,freq:2.1,nose:8}
// The root turns on the ground. Turning about a raised center needs a matching shift.
const about=(center,degrees)=>{
 const r=apply(rotation(degrees),center)
 return center.map((v,i)=>v-r[i])
}
const lr=fn=>{for(const s of sides)fn(s,name(s))}

// Front wheels and control for a steering input. The inside wheel has the tighter radius.
function steerTo({k,add,f},s){
 if(k.bike){add('fork','rotation',[0,16*s,0]);return}
 lr((side,n)=>add('steer_'+n,'rotation',[0,s*(f.lock-5*side*s),0]))
 add('helm','rotation',[0,0,-90*s])
}
// The frame on its springs: down, back, right, roll and dip. A motorbike splits it between
// the fork and the seat, and leans instead of rolling.
function sprung({k,add,f},{y=0,z=0,x=0,roll=0,dip=0}){
 if(!k.bike){
  add('body','position',[x,y+f.nose*sin(dip*PI/180),z])
  add('body','rotation',[dip,0,roll])
  return
 }
 add('body','position',[0,y*.6,max(0,z)*.7])
 add('body','rotation',[dip*.4,0,0])
 add('cowl','position',[0,y*.6-dip*.3,0])
 add('lean','rotation',[0,0,roll*.8])
}
// Wheels hang on their springs in the air and splay when they take the load again.
function hang({k,add},drop,splay=0){
 if(k.bike){for(const n of ['wheel_f','wheel_r'])add(n,'position',[0,-drop,0]);return}
 for(const n of ['axle_f','axle_r'])add(n,'position',[0,-drop,0])
 if(splay)lr((side,n)=>{for(const w of ['steer_','hub_'])add(w+n,'rotation',[0,0,-side*splay])})
}
const shared={
 steer(m){
  const {input:s,k,f,add}=m
  steerTo(m,s)
  if(k.bike){add('lean','rotation',[0,0,-17*f.roll*s]);add('lean','position',[0,.5*abs(s),0])}
  else sprung(m,{roll:4.5*f.roll*s,x:.5*s,y:-.3*abs(s)})
 },
 pitch(m){
  // Braking dips the nose. Throttle only squats the frame. Neither lifts the nose.
  const {input:s,f}=m,brake=max(0,-s),gas=max(0,s)
  sprung(m,{dip:3.2*f.dive*brake,y:-.3*brake-1.1*f.squat*gas,z:.8*gas-.8*brake})
 },
 drift(m){
  // The tail steps out, so the kart turns about its front axle.
  const {input:s,k,f,set}=m,yaw=[0,(k.bike?10:17)*s,0]
  set('root','rotation',yaw)
  set('root','position',about([0,0,k.wheels.front[2]*.6],yaw))
  sprung(m,{roll:(k.bike?-15:6)*f.roll*s,x:.7*s,y:-.3*abs(s)})
 },
 start(m){
  // Three revs on the line, each louder. The engine twists the frame, then the clutch drops.
  const {t,f}=m,rev=[0,1,2].reduce((n,i)=>n+(1+.4*i)*hold(t,.2+.6*i,.3+.6*i,.46+.6*i,.74+.6*i),0)
  const launch=hold(t,1.95,2.06,2.14,2.4)
  sprung(m,{roll:1.5*f.roll*rev,y:-.35*rev-1.4*f.squat*launch,z:.2*rev+1.3*launch})
 },
 boost(m){
  const {t,set,f}=m
  // Nozzle hardware deploys here; the thrust itself is a locator effect.
  set('booster','position',[0,0,7*hold(t,0,.2,1.35,1.6)])
  // The push squats the frame. When it ends, the frame rolls forward onto its front springs.
  const push=hold(t,.2,.34,1.12,1.34),relax=hold(t,1.18,1.38,1.42,1.76)
  sprung(m,{y:-1.2*f.squat*push-.3*relax,z:1.2*push-.6*relax,dip:2.2*f.dive*relax})
 },
 nitro(m){
  const {t,k,set,f}=m,a=k.anchor
  set('booster','position',[0,0,7*hold(t,0,.2,2.2,2.5)])
  // Stage two: the canisters climb out of the pods, then the nozzles slide back and fire.
  const rise=hold(t,.35,.6,2.2,2.45),reach=hold(t,.55,.8,2.05,2.25)
  lr((s,n)=>{
   set('nitro_'+n,'position',[s*(a.nitroOut??0)*rise,a.nitroRise*rise,0])
   if(a.rod)set('nitro_rod_'+n,'position',[0,a.nitroRise*rise*.55,0])
   set('nitro_tip_'+n,'position',[0,0,a.nitroReach*reach])
  })
  const push=hold(t,.2,.34,1.9,2.14),second=hold(t,.86,.98,1.86,2.1),relax=hold(t,1.98,2.2,2.26,2.65)
  sprung(m,{y:-f.squat*(1*push+.6*second)-.3*relax,z:1*push+.8*second-.7*relax,dip:2.6*f.dive*relax})
 },
 spin(m){
  // A banana spin: two full turns that ease out on opposite lock, then the frame rocks out.
  const {t,k,f,set,end}=m,u=clamp(t/1.25),turning=sin(PI*u)
  set('root','rotation',[0,720*(1-(1-u)**2.2),0])
  steerTo(m,-.9*turning)
  sprung(m,{roll:((k.bike?-10:6)*turning+settle(t-1.25,4,f.rate,f.freq)*end(.2))*f.roll,y:-.5*turning})
 },
 hit(m){
  // Launched by an item: up, one barrel roll about the frame center, then a hard landing
  // with a second hop.
  const {t,k,f,set,end}=m,u=clamp(t/.85),turned=[0,0,360*smooth((u-.08)/.84)]
  const [x,y,z]=about([0,k.center*.7,0],turned)
  set('root','rotation',turned)
  set('root','position',[x,y+16*(4*u*(1-u))+1.6*arc(t,.95,.26),z])
  const loose=hold(t,.02,.16,.74,.86)
  hang(m,1.3*loose,3*hold(t,.85,.89,.92,1.05))
  steerTo(m,.7*sin(tau*1.7*t)*loose)
  const land=settle(t-.85,-2.6*f.squat,f.rate,f.freq)*end(.35)
  sprung(m,{y:.8*loose+land,dip:max(0,settle(t-.85,3*f.dive,f.rate,f.freq))*end(.35)})
 },
 slip(m){
  // Oil: the tail swings left and right with less and less grip lost, on opposite lock.
  const {t,k,f,set,end}=m,grip=exp(-1.5*t)*end(.4),s=sin(tau*1.25*t)*grip
  set('root','rotation',[0,34*s,0])
  set('root','position',[3.2*sin(tau*.625*t)*grip,0,0])
  steerTo(m,clamp(-1.3*s,-1,1))
  sprung(m,{roll:(k.bike?-10:-6)*f.roll*s,y:-.4*abs(s)})
 },
 bump(m){
  // Wall contact: the kart is thrown back and the frame dips forward on its springs.
  const {t,f,set,end}=m,back=t<.12?smooth(t/.12):1-smooth((t-.12)/.62)
  set('root','position',[0,0,5.5*back])
  const dip=hold(t,0,.09,.13,.42)
  steerTo(m,.5*settle(t,1,6,3)*end(.2))
  sprung(m,{dip:(4.4*dip+max(0,settle(t-.42,1.6,f.rate,2.6))*end(.15))*f.dive,y:-.6*dip,z:-1.4*dip})
 },
 ramp_jump(m){
  // Compress, fly with the wheels hanging, dip the nose for the landing, take the load.
  const {t,k,f,set,end}=m,nose=[4*f.dive*hold(t,.55,.85,.98,1.1),0,0]
  const [x,y,z]=about([0,k.center*.7,0],nose)
  set('root','rotation',nose)
  set('root','position',[x,y+14*arc(t,.2,.9),z])
  hang(m,1.4*hold(t,.18,.36,.95,1.1),3*hold(t,1.1,1.15,1.19,1.4))
  sprung(m,{y:-1.3*f.squat*hold(t,0,.12,.15,.24)+settle(t-1.1,-2.8*f.squat,f.rate,f.freq)*end(.3)})
 },
 respawn(m){
  // Dropped back onto the track: a fall, two bounces and a settle.
  const {t,f,set,end}=m,fall=t<.55?42*(1-(t/.55)**2):0
  set('root','position',[0,fall+4.6*arc(t,.55,.42)+1.3*arc(t,.97,.26),0])
  hang(m,1.4*(1-smooth((t-.48)/.08))+.9*hold(t,.62,.72,.88,.97),3*hold(t,.55,.59,.63,.76)+2*hold(t,.97,1,1.03,1.14))
  sprung(m,{y:-f.squat*(2.4*hold(t,.55,.6,.64,.78)+1.4*hold(t,.97,1.02,1.05,1.18))+settle(t-1.23,-.9,f.rate,f.freq)*end(.2)})
 },
 showoff(m){
  // Hydraulic pumps: a straight hop, a hop on the left springs, a hop on the right springs.
  const {t,k,f,set}=m,hop=[0,1,2].map(i=>arc(t,.24+.7*i,.5)),load=[0,1,2].reduce((n,i)=>n+hold(t,.06+.7*i,.18+.7*i,.21+.7*i,.3+.7*i),0)
  sprung(m,{y:3.4*f.hop*(hop[0]+hop[1]+hop[2])-.9*load,roll:(k.bike?-9:7)*f.roll*(hop[1]-hop[2])})
  // The fan screams between hops, and the booster peeks out once at the end.
  set('booster','position',[0,0,3*hold(t,2.2,2.32,2.42,2.6)])
 },
 finish(m){
  // A telescopic pole leaves the seat back, the banner unfolds and waves over two hops.
  const {t,k,f,set}=m,a=k.anchor,mast=a.mast??8,up=hold(t,.1,.36,2.3,2.58),tall=hold(t,.3,.56,2.06,2.34)
  set('flag','position',[0,(a.flagRise??mast-1)*up,0])
  set('flag_pole','position',[0,(mast-2)*tall,0])
  set('cloth','rotation',[0,24*sin(tau*2.2*t)*tall,0])
  set('cloth_tip','rotation',[0,32*sin(tau*2.2*t-1.2)*tall,0])
  sprung(m,{y:1.8*f.hop*(arc(t,.72,.42)+arc(t,1.24,.42))-.8*(hold(t,.56,.68,.7,.76)+hold(t,1.12,1.2,1.22,1.3)+hold(t,1.62,1.7,1.74,1.9))})
 },
 item(m){
  // The hatch opens, the orb climbs out, winds up and flies ahead. The shot pushes the frame
  // back, then the hatch closes on an empty bay.
  const {t,k,set}=m,open=hold(t,0,.2,1.15,1.42)
  set('hatch','rotation',[k.anchor.hatchSwing*open,0,0])
  const rise=smooth((t-.18)/.24),wind=hold(t,.42,.54,.54,.62),fly=clamp((t-.56)/.36)**1.6,gone=t>=.92&&t<1.5
  set('orb','position',t<.92?[0,6*rise+4*fly,1.6*wind-30*fly]:[0,0,0])
  set('orb','rotation',t<.92?[0,200*rise+520*fly,0]:[0,0,0])
  const back=smooth((t-1.5)/.15),grow=1+.5*rise-1.1*max(0,fly-.6)/.4
  set('orb','scale',(gone?[0,0,0]:t>=1.5?[back,back,back]:[grow,grow,grow]).map(v=>max(v,1e-3)))
  const shot=hold(t,.56,.64,.68,1)
  sprung(m,{z:1.2*shot,y:-.5*shot-.3*hold(t,.1,.2,.4,.56)})
 }
}
export function frame(k,clip,t,L,input=0){
 const P={},at=bone=>P[bone]??={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
 const m={k,clip,t,L,input,f:{...feel,...k.feel},...ease,about,lr,
  set(bone,channel,v){at(bone)[channel]=v.map(x=>+x||0)},
  add(bone,channel,v){const b=at(bone);b[channel]=b[channel].map((x,i)=>x+(v[i]||0))},
  // Fades the tail of a spring over the last moments of the clip.
  end:(lead=.25)=>1-smooth((t-(L-lead))/lead),
  steer:s=>steerTo(m,s),sprung:v=>sprung(m,v),hang:(drop,splay)=>hang(m,drop,splay)}
 shared[clip]?.(m)
 k.motion?.(m)
 return P
}
