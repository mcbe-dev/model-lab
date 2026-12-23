// A mountain ram under a thick duskmoss fleece. Two ringed horns wind a full turn around the ears.
import {sides,side,key,hold,beat,wave,smooth,mix,step,gaits,clamp,tau} from './kit.mjs'
import {fur,rock,violet,ivory} from './paints.mjs'
import {euler,cross,unit,sub} from './matrix.mjs'
const {sin,cos,PI,min,max,abs,exp}=Math
const ink='05030b'

// ---- Wool ----
// Curls on a calm ground. '#' is a lit strand, 'o' the hollow of the curl, '@' its eye.
const curls=[
 '.###........',
 '#oo.#..###..',
 '#o@#o.#.oo#.',
 '.##o..o#@o#.',
 '.......o##..',
 '....###.....',
 '#..#.oo#..##',
 '.#.o#@o#.#oo',
 '#o..o##..#o@',
 'o.........##']
const weight={'#':1,'.':0,o:-1,'@':-2}
// The ground tone falls from the back to the belly. Curls sit one tone above and below it.
const wool=(seed=0,{high=3,mid=2,low=1}={})=>f=>{
 const wall=f.side<4,a=(wall?f.around:f.i)+seed*5,b=(wall?f.j:f.k)+seed*3
 const mark=weight[curls[b%10][a%12]]
 if(f.face==='bottom')return violet[clamp(mark,0,1)]
 if(!wall)return violet[clamp(high+mark,1,4)]
 if(f.j===0)return violet[mark<0?3:4]
 const tone=f.j<f.H*.34?high:f.j<f.H*.72?mid:low
 return violet[clamp(tone+mark,0,4)]
}

// ---- Horns ----
// Center line of the left horn by angle: 0 above the ear, 90 behind it, 180 below, 270 beside the cheek.
const plane=40*PI/180
const coil=a=>{
 const u=clamp((a+40)/370),r=mix(5.2,3.1,u),t=a*PI/180,back=r*sin(t)
 return [5.4+back*sin(plane)+4.4*u**1.3,15.4+r*cos(t),-7.4+back*cos(plane)-2.2*u]
}
// Angle, width, height and length of each link from the brow to the tip.
const links=[[-36,4,5,5],[6,4,5,5],[48,4,5,5],[92,4,4,5],[138,4,4,5],[184,3,4,4],[230,3,3,4],[276,2,3,4],[316,1,2,3]]
function horn(put,s){
 links.forEach(([a,w,h,l],i)=>{
  const at=coil(a),ahead=unit(sub(coil(a+3),coil(a-3))),out=sub(coil(a),coil(a+180))
  // Local -z runs to the tip and local +y points away from the center of the coil.
  const Z=ahead.map(v=>-v),X=unit(cross(out,Z)),Y=cross(Z,X)
  const turn=euler([X[0],Y[0],Z[0],0,X[1],Y[1],Z[1],0,X[2],Y[2],Z[2],0]).map(v=>+v.toFixed(1))
  put(s*at[0],at[1]-h/2,at[2],w,h,l,i===links.length-1?'ram_tip':'ram_horn',[turn[0],s*turn[1],s*turn[2]])
 })
}

// ---- Legs ----
const fore=['left_0','right_0'],rear=['left_1','right_1'],all=[...fore,...rear]
const cannon=2.6
// A hind foot. The cannon leans with the stride while the hoof keeps its own angle to the floor.
function hind(q,name,{x=0,y=0,z=0,lean=0,tilt=0,hang=0}={}){
 const a=lean*PI/180,b=tilt*PI/180
 // A tipped hoof stands on its toe or its heel, so the leg gives way by that much.
 const raise=max(0,(b>0?2.6:-1.4)*sin(b)-1.8*(1-cos(b)))
 q.foot(name,{x,y:y+raise+.8*(1-cos(a))-1.5*abs(sin(a)),z:z-cannon*sin(a),pitch:lean,hang})
 q.turn('hoof_'+name,tilt-lean+max(0,lean)*.8)
}

// ---- Fleece ----
// Every clump of wool answers the body late, from the chest to the rump. The delays are in seconds.
const clumps=[['fleece_chest',0,0],['fleece_left',.05,1],['fleece_right',.05,-1],['fleece_back',.07,0],['fleece_rump',.12,0]]
const heave=(q,name,s,v)=>q.move(name,s*v*.6,v*(s?.5:1),0)
// A steady gait: `motion(u)` is the lift of the body, the wool repeats it a moment behind.
const jiggle=(q,amp,motion,lag=.06)=>{for(const [name,late,s] of clumps)heave(q,name,s,amp*motion(q.u-(lag+late)/q.length))}
// A blow runs through the wool and dies away.
const shock=(q,at,amp)=>{
 for(const [name,late,s] of clumps){
  const t=q.t-at-late
  if(t>0)heave(q,name,s,amp*sin(tau*3.6*t)*exp(-6*t)*(1-smooth((q.t-q.length+.3)/.25)))
 }
}
// One dog-like shake: the turn starts at the head and reaches the rump last.
const shake=(q,from,to,amp,hz=4)=>{
 const roll=late=>sin(tau*hz*(q.t-late-from))*hold(q.t-late,from,from+.08,to-.16,to)
 q.turn('head',0,amp*.6*roll(0),amp*roll(.02))
 q.turn('neck',0,0,amp*.35*roll(.04))
 q.turn('chest',0,0,amp*.22*roll(.07))
 q.turn('rump',0,0,amp*.3*roll(.12))
}
// Fold a foreleg under the chest: the knee swings forward, the hoof tucks back and the wool gives way.
const fold=(q,name,k,hang=k)=>{
 q.foot(name,{hang,y:3*k,z:.3*k,pitch:55*k})
 q.move('thigh_'+name,0,-.3*k,.4*k)
 q.turn('fleece_chest',-5*k)
}
// Down on the floor: the forelegs kneel, the hocks lie flat behind the hind hooves.
const kneel=(q,name,k,z=.6)=>{q.foot(name,{z:z*k,pitch:92*k});q.turn('fleece_chest',-4*k)}
const squat=(q,name,k,to={})=>hind(q,name,{lean:-62*k,...to})

const clips={
 idle(q){
  const t=q.t
  // Two breaths, each with a quick rise, a slower fall and a rest.
  const air=(late=0)=>key(((t-late)%2.5+2.5)%2.5,[[0,0],[.85,1],[1.05,1],[2.05,0],[2.5,0]])
  const lean=hold(t,3.55,3.95,4.3,4.9),jolt=x=>t>x?sin(tau*3*(t-x))*exp(-7*(t-x)):0
  q.move('body',-.55*lean,-.22+.2*air()-.45*jolt(4.3),0)
  q.turn('body',.6*jolt(4.3),0,-1.4*lean)
  q.turn('chest',-1.1*air(.05),0,.5*lean)
  q.turn('rump',.7*air(.15))
  q.turn('neck',.9*air(.2)+2.2*jolt(4.34))
  for(const [name,late,s] of clumps)heave(q,name,s,.3*air(.22+late*2)+.7*jolt(4.3+late))
  // Chewing the cud: the jaw drops, slides aside and grinds back up.
  const chew=hold(t,.2,.45,1.55,1.75)+hold(t,2.75,2.95,3.6,3.8),c=tau*1.9*t
  q.turn('jaw',chew*(5+5*sin(c)),chew*7*cos(c),chew*2*cos(c))
  // Between the bouts it listens to the side.
  const listen=hold(t,1.75,2.15,2.45,2.95)
  q.turn('neck',-1.5*listen,4*listen)
  q.turn('head',-.8*air(.3)+chew*.9*sin(c-.8)+2*lean,5*listen,-3*listen+chew*.6*cos(c))
  const flick=beat(t,2.2,.12)+.8*beat(t,2.42,.1),twitch=beat(t,3.95,.12)
  q.turn('ear_right',0,7*listen-24*flick,8*flick)
  q.turn('ear_left',0,-8*listen+20*twitch,-7*twitch)
  q.turn('tail',0,14*sin(tau*4*(t-3))*hold(t,3,3.1,3.35,3.55),0)
  // One stamp of the left forefoot.
  const lift=key(t,[[3.9,0],[4.12,1],[4.22,1],[4.3,0,'in']])
  q.foot('left_0',{y:2.6*lift,z:-.9*lift,pitch:26*lift})
  for(const name of rear)hind(q,name)
 },
 walk(q){
  const u=q.u,at=gaits.walk
  for(const name of fore){
   const f=step(u,{at:at[name],duty:.64,stride:7,lift:2.3})
   q.foot(name,{...f,z:f.z-.5})
   // The shoulder blade slides on the ribs with the foot.
   q.move('thigh_'+name,0,-.35*(f.z/3.5)**2,f.z*.36)
  }
  for(const name of rear){
   const f=step(u,{at:at[name],duty:.64,stride:7,lift:1.8,roll:0,heel:0}),p=((u-at[name])%1+1)%1
   hind(q,name,{z:f.z+.5,y:f.y,lean:p<.64?mix(-8,26,p/.64):key((p-.64)/.36,[[0,26],[.4,42],[1,-8]]),tilt:p<.64?0:26*sin(PI*clamp((p-.64)/.24))})
  }
  // The forehand is highest over each front leg, the croup over each hind leg.
  const rise=u=>cos(2*tau*(u-.195))
  q.move('body',.35*cos(tau*(u-.45)),-.42+.16*rise(u),0)
  q.turn('body',-1.4*cos(2*tau*(u-.07)))
  q.turn('chest',0,3*cos(tau*(u-.25)),-2.4*cos(tau*(u-.57)))
  q.turn('rump',0,3.2*cos(tau*u),-2.6*cos(tau*(u-.32)))
  // The horns are heavy: the neck gives way after each footfall and hauls them up again.
  q.move('neck',0,-.35*cos(2*tau*(u-.33)),0)
  q.turn('neck',5.5*cos(2*tau*(u-.33)),-1.6*cos(tau*(u-.27)),1.4*cos(tau*(u-.6)))
  q.turn('head',1.8*cos(2*tau*(u-.42)),-1*cos(tau*(u-.3)),1*cos(tau*(u-.64)))
  q.turn('tail',0,9*wave(u,-.1),0)
  jiggle(q,.32,rise,.07)
 },
 run(q){
  const u=q.u,at={left_1:0,right_1:.05,left_0:.46,right_0:.53},duty=.21,stride=5.2
  // The hind feet land wide, outside the front ones. They push, the ram flies stretched, the front feet catch it and it gathers in the air.
  const flex=late=>cos(tau*(u-.92-late)),rise=u=>.85*cos(2*tau*(u-.43))+.35*cos(tau*(u-.9))
  for(const name of fore){
   const f=step(u,{at:at[name],duty,stride,lift:3.6,roll:36,heel:4})
   q.foot(name,{...f,x:name==='left_0'?-.35:.35,z:f.z-.7})
   q.move('thigh_'+name,0,-1.1*(f.z/2.6)**2,f.z*.46)
  }
  for(const name of rear){
   const f=step(u,{at:at[name],duty,stride,lift:2.6,roll:0,heel:0}),p=((u-at[name])%1+1)%1
   hind(q,name,{x:name==='left_1'?1.1:-1.1,z:f.z+1.4,y:f.y,lean:p<duty?mix(-10,26,p/duty):key((p-duty)/(1-duty),[[0,26],[.35,50],[1,-10]]),tilt:p<duty?0:key((p-duty)/(1-duty),[[0,0],[.3,42],[.9,0]])})
  }
  q.move('body',0,.05+rise(u),0)
  q.turn('body',-7.5*wave(u,-.04))
  q.turn('chest',7*flex(0))
  q.turn('rump',-9*flex(.04))
  q.turn('neck',-4*flex(.06)+4*wave(u,-.1))
  q.turn('head',-3*flex(.12)+3*wave(u,-.14))
  q.turn('tail',-14*flex(.15))
  jiggle(q,.55,rise,.07)
 },
 jump(q){
  const t=q.t,tuck=smooth((t-.16)/.24)
  q.move('body',0,q.key([[0,0],[.12,-1.5],[.26,1.6,'in'],[.5,1.4]]),q.key([[0,0],[.12,.8],[.28,-1],[.5,0]]))
  q.turn('body',q.key([[0,0],[.12,2],[.28,-22],[.5,-13]]))
  q.turn('chest',q.key([[.1,0],[.28,-5],[.5,3]]))
  q.turn('rump',q.key([[.1,0],[.28,6],[.5,-9]]))
  q.turn('neck',q.key([[0,0],[.12,2],[.3,-3],[.5,2]]))
  q.turn('head',q.key([[0,0],[.12,2],[.3,4],[.5,7]]))
  q.turn('beard',26*beat(t,.12,.12))
  for(const name of fore)fold(q,name,tuck*(name==='left_0'?1:.86),smooth((t-.12)/.1))
  // The hind legs drive to the last moment, then trail and fold.
  const off=smooth((t-.24)/.08),late=smooth((t-.3)/.2)
  for(const name of rear)hind(q,name,{hang:off,y:2.2*late,z:1.6*off*(1-late)-.4*late,lean:q.key([[0,0],[.12,-6],[.26,48],[.5,40]]),tilt:q.key([[.14,0],[.28,34],[.5,46]])})
 },
 attack(q){
  const t=q.t
  // Up on the hind legs. The top keeps drifting a little so that it hangs instead of freezing.
  const up=q.key([[0,0],[.26,-.06],[.92,.97],[1.17,1.03],[1.48,0,'in']])
  // Weight thrown at the target, a short rebound, then the way back.
  const go=q.key([[1.12,0],[1.5,1,'in'],[1.58,.84,'out'],[1.8,.8],[2.24,0]])
  const chin=q.key([[0,0],[.26,.1],[.8,-.2],[1.15,.25],[1.5,1,'in'],[1.62,.88],[1.82,.8],[2.02,-.22],[2.35,0]])
  const crouch=hold(t,.04,.26,.3,.6)
  q.turn('body',-47*up+4*go)
  q.move('body',0,3.1*up-.3*go-.8*crouch,3*up-3.9*go+.5*crouch)
  q.turn('chest',-5*up+2*go);q.turn('rump',5*up-2*go)
  q.turn('neck',20*up+14*chin)
  q.move('neck',0,.7*max(0,chin),-1.3*max(0,chin))
  q.turn('head',24*up+28*chin)
  q.move('head',0,0,-1*max(0,chin))
  q.turn('beard',62*max(0,chin)*go)
  const air=smooth((t-.34)/.22)*(1-smooth((t-1.38)/.12))
  for(const [name,late,high] of [['left_0',0,1],['right_0',.05,.8]]){
   fold(q,name,high*smooth((t-.4-late)/.36)*(1-smooth((t-1.2)/.2)),air)
   // Both hooves catch the fall ahead of their marks and step home one after the other.
   const home=clamp((t-1.88-late*3)/.17),out=smooth((t-1.24)/.2)*(1-smooth(home))
   q.foot(name,{z:-3.8*out,y:1.5*sin(PI*home),pitch:18*sin(PI*home)})
   q.move('thigh_'+name,0,-.4*out,-.7*out)
  }
  for(const name of rear)hind(q,name,{lean:-4*up+34*go})
  shock(q,1.5,1.5)
  shake(q,1.86,2.36,11,3.6)
 },
 ranged(q){
  const t=q.t
  // The head draws a slow arc, low then high, and throws the ring as it comes level.
  const arc=q.key([[0,0],[.5,1],[.66,1],[1.1,-1],[1.25,-1.08],[1.4,0,'in'],[1.5,.6,'out'],[1.8,-.3],[2.15,.08],[2.4,0]])
  const low=max(0,arc),high=max(0,-arc)
  const back=q.key([[0,0],[.5,-.3],[1.2,1],[1.4,-.5,'in'],[1.52,1.1,'out'],[2.3,0]])
  q.move('body',0,-.3*hold(t,.1,.5,1.9,2.3)-.4*beat(t,1.44,.14),1.1*back)
  q.turn('body',1.5*arc)
  q.turn('chest',2*arc)
  q.turn('neck',9*low-9*high)
  q.move('neck',0,.3*low+.9*high,-.6*low+.4*high)
  q.turn('head',10*low-9*high)
  q.turn('beard',30*low)
  const lift=q.key([[.76,0],[.98,1],[1.05,1],[1.13,0,'in']]),lean=hold(t,.6,.85,1.05,1.3)
  q.move('body',-.5*lean);q.turn('body',0,0,-1.3*lean)
  q.foot('left_0',{y:2.6*lift,z:-1*lift,pitch:28*lift})
  for(const name of rear)hind(q,name)
  shock(q,1.13,.5);shock(q,1.42,.9)
  shake(q,1.85,2.35,5,3.6)
 },
 hit(q){
  // Braces low behind its horns and shakes the blow off.
  const k=q.key([[0,0],[.1,1,'out'],[.18,.8],[.45,0]]),ring=sin(tau*4.2*q.t)*(1-smooth(q.t/.45))
  q.move('body',0,-.9*k,1.3*k)
  q.turn('body',-1.5*k,0,2.5*ring)
  q.turn('chest',0,-3*k,-1.5*ring)
  q.turn('neck',3*k,-5*k);q.move('neck',0,.5*k,-.4*k)
  q.turn('head',6*k,-9*ring,6*ring)
  q.turn('beard',20*k)
  for(const s of sides)q.turn('ear_'+side(s),0,s*-7*k,s*-6*k)
  for(const name of rear)hind(q,name)
  shock(q,.04,.8)
 },
 summon(q){
  const t=q.t
  // Lies folded, then gets up like a sheep: hindquarters first, forehand after. Then it shakes off the dust.
  const h=1-smooth((t-.4)/.34),f=1-smooth((t-.54)/.34)
  q.move('body',0,-2.4*h-2.3*f,0)
  q.turn('body',9*(f-h))
  q.turn('neck',-4*f);q.turn('head',-3*f+5*h);q.turn('beard',70*f)
  for(const name of fore)kneel(q,name,f)
  for(const name of rear)squat(q,name,h)
  shake(q,.72,1.07,9,4)
 },
 death(q){
  const t=q.t
  // The front knees buckle, the hindquarters follow, then the ram leans over onto its left side.
  const front=q.key([[0,0],[.1,.05],[.36,1,'in']]),back=q.key([[0,0],[.3,.06],[.62,1,'in']])
  const over=q.key([[.46,0],[.8,1,'in'],[.88,.93,'out'],[.97,1]])
  // The head tries to stay up, then the horns drag it down onto the chin.
  const head=q.key([[.5,0],[.9,1,'in'],[.96,.93,'out'],[1.03,1]]),fight=q.key([[0,0],[.14,1],[.4,.4],[.6,0]])
  q.move('body',1.6*over,-2.6*front-2.6*back+2.6*over**.6,-.6*front)
  q.turn('body',20*front-20*back+4*over,0,26*over)
  q.turn('chest',8*over)
  q.turn('neck',-12*front+12*back+10*head,4*head,-7*head)
  q.move('neck',0,-2.2*head,-1.4*head)
  q.turn('head',-12*fight-8*front+8*back-30*head,4*head,-10*head)
  q.turn('beard',86*front+8*over)
  q.turn('drip_left',0,0,-60*over)
  // The legs below follow the body and stay folded, the upper ones slide down onto the floor.
  for(const name of fore){kneel(q,name,front);q.foot(name,name==='left_0'?{hang:over,y:4.3*over,x:-.8*over}:{x:2.3*over,z:-.2*over})}
  for(const name of rear)squat(q,name,back,name==='left_1'?{hang:over,y:3.9*over,x:-.8*over}:{x:2.2*over,z:-.6*over})
 }
}

export default {
 id:'moss_ram',
 description:'A sturdy mountain ram overgrown with duskmoss. Massive ringed horns wind a full turn around its ears beside the single eye.',
 attack:'The ram rears up on its hind legs, tucks its chin and drops into a butt with both horns.',
 center:11,span:38,
 props:{friend:true,airborne:false,collision:{width:.95,height:1.3},movement:'A steady walk with a nodding, heavy head that breaks into a bounding run. The fleece bounces a moment behind every step.'},
 lengths:{idle:5,walk:1,run:.6},
 paints:{
  ram_wool:wool(0),
  ram_wool_b:wool(1),
  ram_wool_c:wool(2,{high:3,mid:3,low:2}),
  ram_belly:wool(3,{high:2,mid:1,low:0}),
  // Moss strands: dark roots, light tips.
  ram_moss:f=>{
   if(f.side>=4)return violet[f.face==='top'?3:4]
   const v=(f.around+(f.j>1?1:0))%3
   return violet[f.j===f.H-1?4:f.j===0?3:v===0?1:v===1?3:2]
  },
  ram_beard:fur([violet[0],violet[1],violet[2],violet[3]],{seed:4}),
  // Every link carries one raised violet ring between bands of basalt.
  ram_horn:f=>{
   const wall=f.side===0||f.side===2,keel=f.face==='top',k=f.k
   if(f.side===1||f.side===3)return f.edge===0?rock[4]:rock[3]
   const lit=keel||wall&&f.j===0,dim=f.face==='bottom'||wall&&f.j===f.H-1
   if(k===1)return violet[dim?1:2]
   if(k===2)return violet[dim?0:1]
   if(k===0)return rock[dim?1:lit?3:2]
   return rock[(k===3||lit?4:3)-(dim?1:0)]
  },
  ram_tip:f=>ivory[f.k<2?4:2],
  ram_face:f=>{
   if(f.side<4&&f.j===0)return rock[5]
   if(f.face==='bottom')return rock[f.edge===0?1:2]
   if(f.side<4&&f.j===f.H-1)return rock[2]
   const n=f.noise(3)
   return rock[f.face==='top'?n>.5?5:4:n>.45?4:3]
  },
  ram_frame:f=>{
   if(f.side<4&&f.j===0||f.face==='top')return rock[f.edge===0?6:5]
   if(f.face==='bottom')return rock[f.X<3?2:1]
   if(f.side<4&&f.j===f.H-1)return rock[2]
   return rock[f.noise(5)>.6?5:4]
  },
  ram_nose:f=>{
   if(f.face==='top')return rock[f.X<1?6:f.X<2?5:4]
   if(f.face==='bottom')return rock[f.edge===0?1:2]
   if(f.side<4&&f.j===0)return rock[6]
   return rock[f.j===f.H-1?2:f.noise(6)>.6?5:4]
  },
  // Broad nose pad with two slanted nostrils and a lip seam.
  ram_pad:f=>{
   if(f.face==='top')return violet[f.k===0?2:1]
   if(f.face==='front'){
    if(f.j===0)return violet[f.X<1?3:2]
    if(f.j===1)return f.X>1&&f.X<3?ink:violet[1]
    return f.X<1?ink:violet[f.j===f.H-1?0:1]
   }
   return f.j===0?violet[2]:f.face==='bottom'?rock[1]:rock[3]
  },
  ram_jaw:f=>f.side<4&&f.j===0?rock[5]:f.face==='bottom'?rock[f.edge?2:1]:rock[f.noise(7)>.5?3:2],
  ram_ear:f=>{
   if(f.face==='front')return f.j===0?rock[6]:f.edge===0?rock[4]:violet[3]
   return rock[f.side<4&&f.j===0||f.face==='top'?6:f.face==='bottom'?2:4]
  },
  // Dark legs, darkest where they enter the wool, with a lit shin.
  ram_leg:f=>{
   if(f.side>=4)return rock[f.edge===0?2:1]
   const front=f.face==='front',n=f.noise(8)
   if(f.j<2)return rock[1]
   if(front&&f.X<1)return rock[5]
   return rock[f.j===f.H-1?2:f.face==='back'?2:n>.62?4:3]
  },
  ram_hoof:f=>{
   if(f.face==='bottom')return rock[f.edge===0?1:0]
   if(f.face==='top')return rock[f.edge===0?6:5]
   return rock[f.j===0?6:f.face==='front'?5:f.k<2?4:3]
  }
 },
 legs:Object.fromEntries(all.map(n=>[n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'foot_'+n,...n.endsWith('1')&&{toe:'hoof_'+n}}])),
 follow:[
  {bone:['ear_left','ear_right'],hz:3.2,damp:.36,limit:14},
  {bone:'beard',hz:2.4,damp:.28,limit:26},
  {bone:'tail',hz:2.6,damp:.3,limit:24},
  {bone:['drip_left','drip_right'],hz:2.2,damp:.3,limit:16},
  {bone:['fleece_left','fleece_right','fleece_rump','fleece_chest','fleece_back'],hz:2.6,damp:.32,limit:7}
 ],
 // The wool is soft: knees, hocks and the chin sink into its clumps, the moss strands lie on the
 // thighs, and the thighs swing inside the wool of the neck and the chest.
 // A foreleg that folds all the way lays the shin against its own thigh.
 touch:[['fleece','fleece'],['fleece','chest'],['fleece','rump'],['fleece','thigh'],['fleece','shin'],['fleece','foot'],['fleece','neck'],['fleece','head'],['drip','thigh'],['neck','thigh'],['chest','thigh'],['thigh_left_0','shin_left_0'],['thigh_right_0','shin_right_0']],
 build(part){
  const body=part('body',null,[0,10,3])
  body(0,8,3.5,13,7,11,'ram_wool')
  body(0,7,3.5,10,10,12,'ram_wool_b')
  const chest=part('chest','body',[0,11,-1])
  chest(0,7.5,-1.5,12,8,7,'ram_wool_b')
  chest(0,9,-2,9,9,7,'ram_wool')
  const rump=part('rump','body',[0,11,7.5])
  rump(0,8,8,12,8,5,'ram_wool')
  rump(0,9,9.5,9,6,4,'ram_wool_b')
  const back=part('fleece_back','body',[0,14,2])
  back(-.6,16.2,1,8,2,5,'ram_wool_c',[0,6,3])
  back(.8,15.8,5.5,7,2,5,'ram_wool_c',[3,-8,-3])
  back(3,16.6,3.4,2,4,2,'crystal',[-10,20,14])
  back(1.4,17,5,1,2,1,'crystal',[14,0,-8])
  const bib=part('fleece_chest','chest',[0,11,-2])
  bib(0,6.5,-5.2,9,7,3,'ram_wool_c',[-8,0,0])
  const stern=part('fleece_rump','rump',[0,12,7])
  stern(0,14.8,8.4,8,2,5,'ram_wool_c',[-12,0,0])
  for(const s of sides){
   bib(s*5.6,9,-1.6,3,6,6,'ram_wool_c',[0,s*5,s*8])
   stern(s*5.3,8.4,8,3,6,5,'ram_wool_c',[0,s*-8,s*6])
   const flank=part('fleece_'+side(s),'body',[s*4,12.5,3.5])
   flank(s*6.3,9.4,3.4,2,5,6,'ram_wool_c',[0,0,s*5])
   const drip=part('drip_'+side(s),'fleece_'+side(s),[s*7,10.5,3])
   drip(s*7,6.4,.4,1,4,2,'ram_moss')
   drip(s*7.2,5,3,1,6,2,'ram_moss')
   drip(s*7,7,5.6,1,3,2,'ram_moss')
  }
  const neck=part('neck','chest',[0,12.5,-4])
  neck(0,10,-5.2,8,8,5,'ram_wool',[-18,0,0])
  const head=part('head','neck',[0,14.5,-5.5])
  head(0,11,-8.5,10,9,6,'ram_face')
  head(0,12,-11.75,8,8,1,'iris')
  head(0,19.5,-11.2,10,2,3,'ram_frame',[6,0,0])
  for(const s of sides)head(s*5,11.6,-10.8,2,8,4,'ram_frame',[0,0,s*-3])
  head(0,8.4,-13.6,6,3,5,'ram_nose',[20,0,0])
  head(0,7.4,-15.8,5,3,2,'ram_pad',[14,0,0])
  const cap=part('cap','head',[0,19.5,-8])
  cap(0,19.6,-8.4,5,3,6,'ram_wool_c')
  cap(0,20.2,-11.4,4,2,2,'ram_wool_c',[18,0,0])
  const jaw=part('jaw','head',[0,9.5,-10])
  jaw(0,6.6,-12.8,5,2,6,'ram_jaw',[6,0,0])
  const beard=part('beard','jaw',[0,7,-13.6])
  beard(0,3.6,-13.8,3,4,2,'ram_beard')
  beard(0,2.4,-13.6,1,2,1,'ram_beard')
  for(const s of sides){
   const ear=part('ear_'+side(s),'head',[s*5,16,-7.4])
   ear(s*7,14.8,-7.4,5,2,1,'ram_ear',[0,s*12,s*20])
   horn(part('horn_'+side(s),'head',[s*4,19,-9]),s)
  }
  const tail=part('tail','rump',[0,13.5,11])
  tail(0,9.4,11.8,3,5,2,'ram_wool_c',[-14,0,0])
  for(const s of sides){
   const f=side(s)+'_0',h=side(s)+'_1',x=s*3.8
   part('thigh_'+f,'chest',[x,9.5,-1.5])(x,5,-1.6,4,6,4,'ram_leg')
   part('shin_'+f,'thigh_'+f,[x,5.4,-1.9])(x,1.6,-1.6,3,4,3,'ram_leg')
   const toes=part('foot_'+f,'shin_'+f,[x,2,-1.5])
   for(const k of sides)toes(x+k*1.05,0,-2,2,2,4,'ram_hoof',[0,k*-6,0])
   part('thigh_'+h,'rump',[x,10.5,6.5])(s*4,6.4,5.8,4,6,5,'ram_leg',[-20,0,0])
   part('shin_'+h,'thigh_'+h,[s*4,7.6,5])(s*4,3.2,6.7,3,6,3,'ram_leg',[45,0,0])
   part('foot_'+h,'shin_'+h,[x,4.4,8.4])(x,1,8.4,3,4,3,'ram_leg')
   const hoof=part('hoof_'+h,'foot_'+h,[x,1.8,8.4])
   for(const k of sides)hoof(x+k*1.05,0,7.8,2,2,4,'ram_hoof',[0,k*-6,0])
  }
 },
 pose(q){clips[q.action]?.(q)}
}
