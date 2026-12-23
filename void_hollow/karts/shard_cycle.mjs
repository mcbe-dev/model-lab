import {kart,sides,name,turn,finish,effects} from './kit.mjs'
import {steel,coat,stone,light} from '../finish.mjs'
import {mul,rotation} from '../rig.mjs'
import {radians} from '../../_build/sides.mjs'
const {sin,cos,abs,max,min,atan2,asin,hypot,sqrt,sign,exp,PI}=Math

// Shard Cycle: a long, low cruiser. The fork leans back by 26.6 degrees, so its legs, the
// steering head and the fork travel all share the line through `reach`.
const k=kart('shard_cycle','A basalt cruiser with its violet eye in a round headlight. The rider sits astride a long tank in front of a tall backrest, and an ivory-tipped flywheel spins on the side of the engine.',
 'Cycle riders carry messages between the terraces when the paths are too narrow for a kart. Their flywheels hum loud enough to warn the buns ahead.',
 {bike:true,rotorAxis:0,center:12,span:56,collision:{width:.9,height:1.3},seat:[0,.75,-.25],wheels:{front:[0,6,-17,6,4],rear:[0,6,13,6,5]}})
const {bone}=k,r3=v=>+v.toFixed(3),rad=PI/180
// A turned box placed by its center.
const at=(x,y,z,w,h,d,paint,turned=[0,0,0])=>turn(r3(x),r3(y-h/2),r3(z),w,h,d,paint,turned)
const rake=26.565,axle=[6,-17],reach=t=>[axle[0]+t*cos(rake*rad),axle[1]+t*sin(rake*rad)]
const leg=(x,t,w,h,d,paint)=>at(x,...reach(t),w,h,d,paint,[-rake,0,0])
// Eight boxes around an axis along X. Every second one steps aside, so no faces share a plane.
const hoop=(add,x,y,z,r,w,h,d,paint,from=0,to=7,step=-.3)=>{
 for(let i=from;i<=to;i++)add(at(x-(i%2?step:0),y+r*cos(i*PI/4),z-r*sin(i*PI/4),w,h,d,paint,[i*45,0,0]))
}

// Enamel cut like a crystal: a lit facet above the diagonal, a shaded one below it.
finish('shard_cycle_shell',(side,x,y,w,h)=>{
 if(min(x,y,w-1-x,h-1-y)===0)return coat[y===0&&side<4||side===4&&x+y<(w+h)/2?3:x===0||y===0?2:0]
 if(side===5)return coat[0]
 if(y===1&&x>0&&x<3&&w>4)return coat[3]
 return coat[(x+.5)/w+(y+.5)/h<1.05?2:1]
})
// Polished tubes and rings: light along the upper edge, shade along the lower one.
finish('shard_cycle_chrome',(side,x,y,w,h)=>{
 if(w===h)return steel[min(x,y,w-1-x,h-1-y)===0?(x+y<w?4:2):3]
 const [q,n,a,m]=w>h?[x,w,y,h]:[y,h,x,w],end=q===0||q===n-1?1:0
 if(m===1)return steel[4-end]
 return steel[(a===0?5:a===m-1?2:4)-end]
})
// Cooling fins: a pale rim around a darker web.
finish('shard_cycle_fin',(side,x,y,w,h)=>side===5?steel[1]:h===1?steel[x===0?5:x===w-1?3:4]:steel[min(x,y,w-1-x,h-1-y)===0?4:2])
// The closed shutter in the tail: six dark blades around a glowing core.
finish('shard_cycle_shutter',(side,x,y,w,h)=>{
 const X=x+.5-w/2,Y=y+.5-h/2
 if(max(abs(X)-.5,abs(Y))<.6)return light[3]
 return stone[(X>0)===(Y>0)?(abs(X)>2?3:5):abs(X)>2?1:2]
})
finish('shard_cycle_tread',(side,x,y,w,h)=>{
 if(side===0||side===2)return stone[y===0?(x===0||x===w-1?2:4):(x===0||x===w-1?1:2)]
 return stone[side===4?((x+y)%4<2?4:1):1]
})
finish('shard_cycle_rim',(side,x,y,w,h)=>{
 if(side!==0&&side!==2)return steel[1]
 const X=abs(x+.5-w/2),Y=abs(y+.5-h/2)
 if(max(X,Y)>3||X+Y>=5)return steel[x+y<w?5:3]
 if(max(X,Y)<1)return steel[1]
 if(min(X,Y)<1)return coat[x+y<w?3:1]
 return stone[0]
})
const shell='shard_cycle_shell',chrome='shard_cycle_chrome',fin='shard_cycle_fin'
function wheel(add,[x,y,z,r,w]){
 for(let i=0;i<8;i++)add(at(x,y+(r-1)*cos(i*PI/4),z-(r-1)*sin(i*PI/4),w-i%2,2,5,'shard_cycle_tread',[i*45,0,0]))
 add(x,y-4,z,w-2,8,8,'shard_cycle_rim')
 add(x,y-1,z,w+1,2,2,'steel')
}
bone('root',null,0,0,0)
bone('lean','root',0,0,0)

// Front end. The sliders and the fender stay with the wheel, the tubes and the cowl ride above.
const fork=bone('fork','lean',0,...axle)
for(const s of sides){
 fork(leg(s*3.5,2.5,2,9,3,chrome))
 fork(leg(s*3.5,6.8,3,2,4,'rock'))
}
hoop(fork,0,...axle,7.3,5,1,7,shell,0,1,0)
fork(at(0,6+7.3*cos(PI/4),-17+7.3*sin(PI/4),5,1,4,shell,[-45,0,0]))
fork(at(0,8.2,-24.4,3,1,4,shell,[80,0,0]))
wheel(bone('wheel_f','fork',0,...axle),k.wheels.front)
const top=bone('cowl','fork',0,...reach(13))
for(const s of sides)top(leg(s*3.5,10.5,1,13,2,'pipe'))
top(leg(0,11.2,9,1,2,'rock'))
top(leg(0,15,9,1,3,'steel'))
// The eye: a round lamp in a steel ring under a half closed lid.
const cowl=top(0,17.5,-13.5,7,7,5,shell),eye=[21,-16.5]
const bowl=[top(0,19.5,-10.5,5,4,2,'rock'),top(0,eye[0]-3,-16,6,6,1,'lamp')]
const ring=[...Array(8).keys()].map(i=>top(at(3.75*sin(i*PI/4),eye[0]+3.75*cos(i*PI/4),eye[1]+(i%2)/2,4,2,2,chrome,[0,0,i*45])))
const brow=[0,-1,1].map(s=>top(at(s*3.7,eye[0]+5.3-abs(s)*1.5,-15.8+abs(s)*.3,s?4:5,1,5,shell,[s?5:7,0,-s*45])))
for(const s of sides){
 top(at(s*2,21.2,-9.3,1,5,1,'steel',[-rake,0,0]))
 top(at(s*5.2,23.4,-8,8,1,1,'pipe',[0,-s*16,s*8]))
 top(at(s*10,23.6,-5.8,5,2,2,'rock',[0,-s*32,s*4]))
 // A shard on a wire swings from each end of the bar.
 const charm=bone('charm_'+name(s),'cowl',s*11,22.7,-5.2)
 charm(s*11,21,-5.2,1,2,1,'pipe')
 charm(at(s*11,19.6,-5.2,1,3,1,'crystal',[0,45,0]))
}

// Frame, tank and seat. The body turns about the steering head.
const head=reach(13),body=bone('body','lean',0,...head)
body(at(0,head[0]-.45,head[1]+.9,3,3,5,'rock',[-rake,0,0]))
body(at(0,10.5,-7,2,12,2,'rock',[14.5,0,0]))
body(at(0,17.4,-3.4,8,5,8,shell,[-14,0,0]))
body(at(0,18,-6.2,6,4,3,shell,[-14,0,0]))
body(at(0,15.3,2,6,4,5,shell,[-26,0,0]))
body(at(0,20,-3.8,5,1,8,shell,[-14,0,0]))
body(at(0,20.6,-3.7,2,1,6,'trim',[-14,0,0]))
for(const s of sides)body(at(s*3.8,17.6,-4,1,2,2,'amethyst',[31,0,0]))
body(0,10,4.75,6,2,4,'rock')
body(0,12,3,8,2,6,'seat')
body(at(0,16,7.6,6,4,3,'seat',[24,0,0]))
const back=body(0,17,10.5,8,8,2,'plate')
body(at(0,20.5,9.2,6,7,2,'seat',[-6,0,0]))
for(const s of sides)body(s*4.5,13,12.5,1,13,1,'pipe')
body(0,25.5,12.5,10,1,1,'pipe')
body(0,4,3.5,5,7,3,'plate')

// Engine: two finned cylinders in a V on one crankcase, held in soft mounts of its own.
const crank=[8,-1.5],block=bone('block','body',0,4,-1.5)
block(0,3.5,-1.5,6,6,9,'plate')
for(const a of [30,-30]){
 const c=(d,w,h,dd,paint)=>block(at(0,6.5+d*cos(a*rad),-1.5-d*sin(a*rad),w,h,dd,paint,[a,0,0]))
 c(5.5,4,5,4,'rock')
 for(const d of [4.3,5.8,7.3])c(d,6,1,5,fin)
 c(8.8,5,2,4,shell)
}
block(at(-3.6,11.5,-1.5,2,3,3,'steel',[45,0,0]))
hoop(block,4.7,...crank,4.7,2,1,5,chrome)
const rotor=bone('rotor','block',4,...crank)
rotor(at(4,...crank,1,4,4,'steel',[45,0,0]))
rotor(5,4,-1.5,1,8,2,'blade')
rotor(5,7,-1.5,1,2,8,'blade')
rotor(6,7,-1.5,1,2,2,'crystal')

// One long exhaust on the right.
const exhaust=bone('exhaust','block',-4,9,-5)
exhaust(at(-4.5,10.9,-6.4,2,2,6,chrome,[58,0,0]))
exhaust(at(-5.4,7.4,-6,2,2,6,chrome,[-49,0,0]))
exhaust(at(-5.25,9.2,2.2,2,2,7,chrome,[68,0,0]))
exhaust(-6.8,4.5,5,3,3,18,chrome)
exhaust(-8.3,5,5.5,1,2,9,'vent')
exhaust(at(-6.8,6,14.5,4,4,3,'steel'))
exhaust(-6.8,5,15.6,2,2,1,'bore')

// Swing arm. The spring pushes into a sleeve on the frame, the fender follows the wheel.
const pivot=[7.5,3],swing=bone('swing','body',0,...pivot)
swing(0,6.5,3.25,8,2,2,'rock')
for(const s of sides){
 swing(at(s*3.75,6.6,9,1,2,10,chrome,[-8.53,0,0]))
 swing(at(s*4.2,9.6,10.2,2,6,2,'spring',[rake,0,0]))
 body(at(s*4.2,12.7,8.65,3,4,3,'steel',[rake,0,0]))
 swing(at(s*3.5,9,16,1,8,1,'rock',[-45,0,0]))
}
swing(0,12.8,14,6,1,5,shell)
swing(at(0,6+7.3*cos(PI/4),13+7.3*sin(PI/4),6,1,7,shell,[-45,0,0]))
wheel(bone('wheel_r','lean',0,6,13),k.wheels.rear)

// Tail with the booster, and two shard shells that hinge like wings over the nitro canisters.
const tail=body(0,17,15,7,6,7,shell)
body(at(0,23,14.6,5,1,7,shell,[5,0,0]))
body(0,23.5,18.6,4,1,1,'pink')
// The shutter lets the booster through and closes behind it.
const shutter=body(0,17.5,18.5,6,5,1,'shard_cycle_shutter')
for(const y of [16.5,22.5])body(0,y,19,8,1,2,'steel')
for(const s of sides)body(s*3.5,17.5,19,1,5,2,'steel')
body(0,17.5,14.5,10,1,5,'rock')
const pods=sides.flatMap(s=>[body(s*5.5,14,14,3,4,9,'plate'),body(s*5.5,15,18.3,2,2,1,'bore')])
for(const s of sides){
 const lid=bone('shell_'+name(s),'body',s*7,18.5,14)
 lid(at(s*7.5,16,14,1,5,8,shell,[8,0,0]))
 lid(at(s*7.5,15.4,9.8,1,4,4,shell,[53,0,0]))
 lid(at(s*7.5,16.6,18.2,1,4,4,shell,[53,0,0]))
 lid(at(s*8.1,16,14,1,1,7,'amethyst',[8,0,0]))
}
// The kickstand folds back under the left side.
body(2.75,3.25,5,3,2,2,'rock')
const stand=bone('stand','body',4,3.9,5)
stand(4,3.5,7.5,1,1,5,'pipe')
stand(4.3,3.1,10,1,1,2,'steel')
effects(k,{booster:[0,20,17.4],nitro:[5.5,16,14],hatch:[0,24.5,-13,5,4],orb:[0,19.4,-14],orbSize:3,front:'cowl',base:'lean',flag:[-3,17.3,10.5],mast:7,cloth:[4,2,5],puff:[-6.8,6,15],rear:[0,6,13],
 flameShift:4.8,rod:false,nitroOut:2,nitroRise:0,nitroReach:-.5,nitroShift:5.5,hatchSwing:-105})
for(const c of [cowl,...bowl,...ring,...brow,tail,shutter,back,...pods])k.mark(c)

// Motion ----------------------------------------------------------------------
// One pose of the chassis. `front` and `rear` shorten the springs, `steer` turns the fork about
// its raked axis, `lean` tips the bike over the edge of its tires (positive to its left).
// Fork, steering head and frame pitch together, so the tubes always stay in line.
const pitched=(a,[y,z])=>[y*cos(a)+z*sin(a),z*cos(a)-y*sin(a)]
const from=(a,b)=>[b[0]-a[0],b[1]-a[1]]
const hub=[6,13],arm=from(pivot,hub),armLength=hypot(...arm)
const angles=m=>[atan2(m[9],m[10]),-asin(m[8]),atan2(m[4],m[0])].map((v,i)=>v/radians([1,1,1])[i])
function chassis({front=0,rear=0}){
 let a=0,top
 const placed=p=>{const q=pitched(a,from(head,p));return [top[0]+q[0],top[1]+q[1]]}
 for(let i=0;i<6;i++){
  const q=pitched(a,from(axle,reach(13-front)))
  top=[axle[0]+q[0],axle[1]+q[1]]
  a-=(placed(hub)[0]-hub[0]+rear)/(hub[1]-head[1])
 }
 const p=placed(pivot),drop=hub[0]-p[0],back=sqrt(armLength**2-drop**2)
 return {a,top,swing:atan2(drop,back)-atan2(arm[0],arm[1]),slide:p[1]+back-hub[1]}
}
const tread=2.6
const tipped=(m,lean)=>m.about([tread*sign(lean),0,0],[0,0,lean])
function place(m,{front=0,rear=0,lean=0,steer=0}){
 const {a,top,swing,slide}=chassis({front,rear}),deg=a/rad
 m.set('fork','rotation',angles(mul(mul(rotation([deg-rake,0,0]),rotation([0,steer,0])),rotation([rake,0,0]))))
 m.set('cowl','position',[0,-front*cos(rake*rad),-front*sin(rake*rad)])
 m.set('body','position',[0,...from(head,top)])
 m.set('body','rotation',[deg,0,0])
 m.set('swing','rotation',[swing/rad-deg,0,0])
 m.set('wheel_r','position',[0,0,slide])
 m.set('lean','rotation',[0,0,lean])
 m.set('lean','position',tipped(m,lean))
}
// A spring that is still stretched when the ground arrives, then takes the load.
const landing=(t,from,deep)=>t<.07?from+(deep-from)*(t/.07):deep*cos(2*PI*1.7*(t-.07))*exp(-5*(t-.07))
// The shells swing up like wings.
const wings=(m,open)=>{for(const s of sides)m.set('shell_'+name(s),'rotation',[0,0,-s*open])}
// It falls into a corner slowly at first.
const corner=s=>-16*s*(.7+.3*abs(s))
// Three revs in neutral, each louder.
const revs=t=>[0,1,2].reduce((n,i)=>n+(.7+.15*i)*max(0,1-abs(t-.36-.6*i)/.3)**.6,0)
const ride={
 steer:({input:s})=>({lean:corner(s),steer:12*s,front:.2*abs(s),rear:.2*abs(s)}),
 pitch:({input:s})=>({front:s<0?-.8*s:.2*s,rear:s<0?.4*s:.7*s}),
 start(m){
  const {t,hold,set,add}=m,rev=revs(t),shake=rev*sin(m.tau*5*t),go=hold(t,1.94,2.04,2.1,2.4)
  // The torque of the flywheel twists the engine in its mounts and rocks the whole bike. Each
  // rev lifts the shells a little farther.
  wings(m,16*revs(t-.05)+3*shake)
  set('block','rotation',[-1.3*rev+.7*shake,0,0])
  set('block','position',[.2*shake,0,0])
  add('exhaust','rotation',[0,0,.8*rev*sin(m.tau*5*(t-.05))])
  return {lean:3*rev-1.5*go,rear:.6*rev+1.3*go,front:.2*rev+.4*go,steer:1.2*shake}
 },
 boost({t,hold,settle,end}){
  const push=hold(t,.16,.28,1.14,1.36),relax=hold(t,1.2,1.42,1.46,1.78)
  return {rear:1.6*push-.7*relax,front:.4*push+1.2*relax,steer:settle(t-.2,3,4,2.4)*end(.3)}
 },
 nitro(m){
  const {t,key,hold,settle,end}=m
  // The shells flip up before the canisters slide out under them, and flutter in the thrust.
  wings(m,key(t,[[.2,0],[.44,68,'over'],[2.3,68],[2.56,0,'in']])+3*sin(m.tau*5*t)*hold(t,.86,.96,1.8,2))
  // The whole canister slides back, so its nozzle never leaves it.
  for(const s of sides)m.add('nitro_'+name(s),'position',[0,0,key(t,[[.52,0],[.74,6,'over'],[2.04,6],[2.24,0]])])
  const push=hold(t,.16,.28,1.9,2.14),second=hold(t,.84,.94,1.86,2.1),relax=hold(t,1.98,2.2,2.26,2.66)
  return {rear:.9*push+.7*second-.8*relax,front:.2*push+.2*second+1.2*relax,steer:settle(t-.86,3,3,2.4)*end(.5)}
 },
 spin(m){
  const {t,clamp,settle,end}=m,u=clamp(t/1.25)
  return {lean:-10*sin(PI*u)**.8+settle(t-1.2,8,4.5,1.8)*end(.2),steer:-13*sin(PI*u),front:.4*sin(PI*u),rear:.6*sin(PI*u)}
 },
 hit(m){
  const {t,hold,settle,end}=m,air=hold(t,.02,.14,.76,.85)
  return {
   front:-1.3*air+settle(t-.84,2.2,4.5,1.9)*end(.35),rear:-1.3*air+settle(t-.87,2.4,4.5,1.9)*end(.35),
   steer:11*sin(m.tau*1.7*t)*air,lean:settle(t-.9,6,4,1.7)*end(.3)
  }
 },
 slip(m){
  const {t,exp,end}=m,grip=exp(-1.1*t)*end(.5),s=sin(m.tau*1.25*t)*grip,after=sin(m.tau*1.25*max(0,t-.09))*grip
  m.set('root','rotation',[0,34*s,0])
  m.set('root','position',[3.2*sin(m.tau*.625*t)*grip,0,0])
  return {lean:-13*after,steer:-15*s,front:.3*abs(s),rear:.4*abs(s)}
 },
 bump(m){
  // The wall stops the front wheel, so the tail lifts and drops back onto its springs.
  const {t,key,settle,end,set,smooth}=m,back=5.5*(t<.12?smooth(t/.12):1-smooth((t-.2)/.6))
  const tail=[6.5*key(t,[[.02,0],[.14,1,'out'],[.34,0,'in']]),0,0],[x,y,z]=m.about([0,0,k.wheels.front[2]],tail)
  set('root','rotation',tail)
  set('root','position',[x,y,z+back])
  return {
   front:key(t,[[0,0],[.1,1.3,'out'],[.3,-.6],[.5,.4],[.72,0]]),rear:key(t,[[0,0],[.12,-1.2],[.32,-1],[.42,1.6,'out'],[.6,-.4],[.8,0]]),
   steer:settle(t-.04,8,5,3)*end(.2),lean:settle(t-.06,3,4,2)*end(.2)
  }
 },
 ramp_jump(m){
  const {t,key,settle,end}=m
  return {
   front:t<1.08?key(t,[[0,0],[.14,1.4,'out'],[.26,-1.3]]):landing(t-1.08,-1.3,1.4)*end(.25),
   rear:t<1.12?key(t,[[0,0],[.14,1.6,'out'],[.28,-1.3]]):landing(t-1.12,-1.3,1.6)*end(.25),
   steer:4*m.hold(t,.3,.5,.7,.95),lean:-5*m.hold(t,.3,.55,.7,1.02)+settle(t-1.16,2.5,4,1.8)*end(.25)
  }
 },
 respawn(m){
  const {t,key,settle,end}=m
  return {
   front:key(t,[[0,-1.3],[.55,-1.3],[.62,1.4,'out'],[.78,-.9],[.97,-.6],[1.04,1.2,'out'],[1.2,-.3],[1.4,0]]),
   rear:key(t,[[0,-1.3],[.55,-1.3],[.64,1.6,'out'],[.8,-.9],[.97,-.6],[1.06,1.4,'out'],[1.24,-.3],[1.44,0]]),
   lean:settle(t-1,7,3.2,1.3)*end(.3),steer:settle(t-1,-5,3.2,1.3)*end(.3)
  }
 },
 showoff(m){
  // The stand flips out, the bike rests on it and revs with open shells, then it flicks upright.
  const {t,key,set,add,hold}=m,out=key(t,[[.02,0],[.2,1,'over'],[2.16,1],[2.36,0,'in']])
  set('booster','position',[0,0,0]) // the shared clip shows it here
  set('stand','rotation',[-25*out,0,-3*out])
  const rev=hold(t,.92,1,1.06,1.24)+hold(t,1.32,1.4,1.5,1.74),shake=rev*sin(m.tau*5*t)
  wings(m,key(t,[[.6,0],[.84,38,'over'],[1.86,38],[2.06,0,'in']])+16*rev+3*shake)
  set('block','rotation',[-1.3*rev+.7*shake,0,0])
  set('block','position',[.2*shake,0,0])
  add('exhaust','rotation',[0,0,.8*shake])
  return {
   lean:key(t,[[.14,0],[.28,-2],[.5,7.3,'in'],[.58,6.4],[.68,7],[1.88,7],[1.98,7.6],[2.2,-4],[2.38,1.4],[2.56,0]]),
   steer:key(t,[[.2,0],[.62,-12,'over'],[1.86,-12],[2.12,2],[2.36,0]]),
   front:.5*hold(t,.44,.52,.56,.72)
  }
 },
 finish(m){
  // A lap of honor: two lazy weaves under the banner, each ended by a quick flick.
  const {t,key}=m,weave=key(t,[[.5,0],[.6,.12],[.92,-1],[1.18,-.92],[1.44,1],[1.72,.92],[2,-.3],[2.2,.08],[2.36,0]])
  // The banner has to clear the bar behind it while the pole slides in.
  for(const [part,sway,lag] of [['cloth',16,0],['cloth_tip',26,1.2]])m.set(part,'rotation',[0,sway*sin(m.tau*2.2*t-lag)*m.hold(t,.3,.56,2.06,2.34),0])
  return {lean:11*weave,steer:-9*key(t-.06,[[.5,0],[.92,-1],[1.18,-.8],[1.44,1],[1.72,.8],[2,-.3],[2.2,0]]),front:.3*abs(weave),rear:.5*abs(weave)}
 },
 item(m){
  // The orb climbs straight out of the bowl, grows and winds up above the lid, then shoots ahead.
  const {t,key,set,smooth}=m,fly=m.clamp((t-.58)/.34)**1.6
  if(t<.92){
   set('orb','position',[0,key(t,[[.16,0],[.36,8.5,'over'],[.92,8.5]]),1.8*m.hold(t,.42,.55,.56,.64)-30*fly])
   set('orb','rotation',[0,360*smooth((t-.34)/.3)+540*fly,0])
   const size=1+.5*smooth((t-.3)/.14)-1.2*max(0,fly-.6)
   set('orb','scale',[size,size,size])
  }
  return {front:key(t,[[.06,0],[.2,.7],[.44,0],[.54,-.3],[.64,1.2,'out'],[.88,-.3],[1.08,0]]),rear:key(t,[[.54,0],[.66,1.3,'out'],[.92,-.2],[1.1,0]])}
 }
}
k.motion=m=>{
 const pose=ride[m.clip]?.(m)
 if(pose)place(m,pose)
 if(m.clip==='drift'){
  // The driver steers against the slide, which would stand the bike up. The drift takes that
  // lean back and adds its own, both measured from the ground.
  const s=m.input,counter=corner(-.8*s),lean=-17*s
  place(m,{lean:lean-counter,steer:-5*s,front:.2*abs(s),rear:.6*abs(s)})
  const [a,b]=[tipped(m,lean),tipped(m,counter)]
  m.set('lean','position',a.map((v,i)=>v-b[i]))
 }
}
k.loose={charm_r:{arm:[0,-4,0],stiff:2.6,damp:.16,limit:16},charm_l:{arm:[0,-4,0],stiff:2.3,damp:.16,limit:16}}
