import {radians} from '../_build/sides.mjs'
// Racing karts for the Void Hollow track. They are machines in the Ember Rotor mold:
// a basalt frame, one violet eye behind a basalt bezel as the headlight, dusty violet
// enamel, basalt blades with ivory tips and an engine fan that keeps turning. Every kart
// keeps an open seat for the rider. Nothing on them moves like an animal: the body only
// rolls, squats and dips on its suspension, and the nose never rears up.
// Coordinates use the horizontal center and the bottom of each box. The front faces -Z.
// Right is -X, as in the rest of the collection.
export const karts=[]
const sides=[-1,1]
const {sin,cos,PI,min,max,abs,exp}=Math
const tau=2*PI
const clamp=x=>min(1,max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
// Rise over a..b, stay, fall over c..d.
const hold=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)))
const name=s=>s<0?'r':'l'

function kart(id,description,lore,spec){
 const bones=[],housing=new Set()
 const k={id,title:id.split('_').map(x=>x[0].toUpperCase()+x.slice(1)).join(' '),description,lore,bones,housing,kart:true,mob:true,...spec}
 karts.push(k)
 // Every bone after the root names its parent. Cubes return themselves so a
 // housing that hides a deployable part can be marked.
 k.bone=(bone,parent,x,y,z)=>{
  const cubes=[]
  bones.push({name:bone,...(parent?{parent}:{}),pivot:[x,y,z],cubes})
  return (x,y,z,w,h,d,paint='rock')=>{
   const cube=typeof x==='object'?x:{origin:[x-w/2,y,z-d/2],size:[w,h,d],paint}
   cubes.push(cube)
   return cube
  }
 }
 return k
}
// A box turned around its own center.
const turn=(x,y,z,w,h,d,paint,rotation)=>({origin:[x-w/2,y,z-d/2],size:[w,h,d],paint,rotation,pivot:[x,y+h/2,z]})
// An octagonal racing tire in the YZ plane with an enamel hub. The hub center hides
// the drift smoke and sparks at rest.
function tire(add,x,y,z,r,w){
 add(x,y-r,z,w,2*r,3,'tread')
 add(x,y-1.5,z,w,3,2*r,'tread')
 add(turn(x,y-r+1.5,z,w,2*r-3,2*r-3,'tread',[45,0,0]))
 add(x,y-1.5,z,w+1,3,3,'enamel')
}
// The headlight eye sits in front of a face at depth f, framed by a basalt bezel.
// Ivory only caps the four corners.
function headlight(add,y,f,w,h){
 add(0,y,f-.5,w,h,1,'lamp')
 add(0,y+h,f-1,w+2,1,2,'rock')
 add(0,y-1,f-1,w+2,1,2,'rock')
 for(const s of sides){
  add(s*(w/2+.5),y,f-1,1,h,2,'rock')
  for(const t of [y-1,y+h])add(s*(w/2+.5),t,f-2.5,1,1,1,'ivory')
 }
}
// Four wheels: the front pair turns on steering knuckles.
function wheels(k){
 const {bone}=k,[fx,fy,fz,fr,fw]=k.wheels.front,[rx,ry,rz,rr,rw]=k.wheels.rear
 for(const s of sides){
  bone('steer_'+name(s),'root',s*fx,fy,fz)
  tire(bone('wheel_f'+name(s),'steer_'+name(s),s*fx,fy,fz),s*fx,fy,fz,fr,fw)
  tire(bone('wheel_r'+name(s),'root',s*rx,ry,rz),s*rx,ry,rz,rr,rw)
 }
}
// A steering wheel facing the seat, turning about the column.
function helm(k,y,z,r=3){
 const add=k.bone('helm','body',0,y,z)
 add(0,y+r-1,z,2*r,1,1,'rock')
 add(0,y-r,z,2*r,1,1,'rock')
 for(const s of sides)add(s*(r+.5),y-r,z,1,2*r,1,'rock')
 add(0,y-1,z,2,2,1,'crystal')
}
// A flywheel in the YZ plane for the side of an engine.
function flywheel(add,x,y,z,span){
 add(x,y-2,z,1,4,4,'enamel')
 add(x+.5,y-span/2,z,1,span,2,'blade')
 add(x+.5,y-1,z,1,2,span,'blade')
 add(x+1.5,y-1,z,1,2,2,'crystal')
}
// The engine fan: a basalt cross with ivory tips over an enamel hub.
function fan(add,x,y,z,span){
 add(x,y,z,4,1,4,'enamel')
 add(x,y+.5,z,span,1,2,'blade')
 add(x,y+.5,z,2,1,span,'blade')
 add(x,y+1.5,z,2,1,2,'crystal')
}
// Shared effect rig. Each part rests inside a housing and only leaves it during its clip.
function effects(k,a){
 const {bone,housing}=k
 // Hidden booster in the engine bay: a sliding enamel housing, a threaded nozzle and its flame.
 const [bx,by,bz]=a.booster
 const boost=bone('booster','body',bx,by,bz)
 boost(bx,by-2.5,bz-3,6,5,5,'enamel')
 boost(bx,by-2,bz,4,4,1,'auger')
 // The flame tapers from a white core to a dark violet tip. It rests inside the housing.
 const flame=bone('flame_b','booster',bx,by,bz-4)
 flame(bx,by-1.5,bz-3.5,3,3,1,'flame')
 flame(bx,by-1,bz-2,2,2,2,'pink')
 flame(bx,by-.5,bz-1,1,1,2,'amethyst')
 // Two nitro canisters wait inside the side pods. They rise, then push their nozzles back.
 for(const s of sides){
  const [nx,ny,nz]=a.nitro,x=s*nx
  // A piston rod follows a canister that climbs straight up, so it never floats free of the pod.
  if(a.rod)bone('nitro_rod_'+name(s),'body',x,ny,nz)(x,ny-2,nz,1,4,1,'rock')
  const tank=bone('nitro_'+name(s),'body',x,ny,nz)
  tank(x,ny-1.5,nz-1,2,3,6,'enamel')
  const tip=bone('nitro_tip_'+name(s),'nitro_'+name(s),x,ny,nz+2.5)
  tip(x,ny-1,nz+3,2,2,1,'auger')
  const fire=bone('flame_'+name(s),'nitro_tip_'+name(s),x,ny,nz-2)
  fire(x,ny-.5,nz-1,1,1,2,'flame')
  fire(x,ny-.5,nz+1,1,1,2,'amethyst')
 }
 // Item launcher: a hatch over the nose and a crystal orb inside it.
 const [hx,hy,hz,hw,hd]=a.hatch
 bone('hatch',a.front??'body',hx,hy,hz+hd/2)(hx,hy,hz,hw,1,hd,'plate')
 const [ox,oy,oz]=a.orb
 bone('orb',a.front??'body',ox,oy+1,oz)(ox,oy,oz,2,2,2,'crystal')
 // Finish flag folded inside the seat back.
 const [fx,fy,fz]=a.flag
 const mast=a.mast??8
 bone('flag','body',fx,fy,fz)(fx,fy,fz,1,mast,1,'rock')
 bone('cloth','flag',fx+.5,fy+mast-2,fz)(fx+2,fy+mast-3.5,fz,3,3,1,'checker')
 // Exhaust puff inside the right exhaust pipe.
 const [px,py,pz]=a.puff
 bone('puff','body',px,py+.5,pz)(px,py,pz,1,1,1,'smoke')
 // Drift smoke and three spark stages wait in the rear hubs.
 for(const s of sides){
  const [wx,wy,wz]=a.rear,x=s*wx
  const x2=k.bike?0:x
  for(const n of [1,2])bone('smoke_'+name(s)+'_'+n,a.base??'root',x2,wy,wz)(x2,wy-.5,wz,1,1,1,'smoke')
  for(const [n,paint] of [[1,'amethyst'],[2,'pink'],[3,'spark']])bone('spark_'+name(s)+'_'+n,a.base??'root',x2,wy,wz)(x2,wy-.5,wz,1,1,1,paint)
 }
 k.anchor=a
 k.mark=cube=>housing.add(cube)
}

// Rift Racer: the classic low kart.
{
 const k=kart('rift_racer','A low basalt racing kart with one violet eye in the nose. An open bucket seat sits between enamel side pods, and an ivory-tipped fan turns on the engine bay behind the driver.',
  'The first racers were lamp boxes that learned to roll. Their eyes still watch the track, and the fan behind the seat hums a little faster on every lap.',
  {center:9,span:52,collision:{width:1.4,height:.9},seat:[0,.35,.15],wheels:{front:[9.5,3,-11,3,3],rear:[10,4.5,10,4.5,4]},engine:[0,4,13,12,7,8]})
 const {bone}=k
 bone('root',null,0,0,0)
 const body=bone('body','root',0,4,0),pods=[],pipes=[]
 body(0,2,4,14,2,22,'plate')
 body(0,2,-11,12,2,8,'plate')
 const nose=body(0,3,-17.5,12,5,5,'enamel')
 headlight(body,3.5,-20,8,4)
 body(0,1.5,-24,18,2,1,'blade')
 for(const s of sides)body(s*5,1.5,-22,1,1,3,'rock')
 for(const s of sides){
  pods.push(body(s*5.5,4,1,4,5,14,'enamel'))
  body(s*5.5,9,1,3,1,12,'trim')
  body(s*6.5,6,13,1,3,6,'enamel')
  pipes.push(body(s*4,4.5,18,2,2,2,'rock'))
  body(s*5,11,15.5,1,6,1,'rock')
 }
 body(0,4,-10,10,4,6,'plate')
 body(0,8,-8,1,2,2,'rock')
 body(0,4,3,8,2,6,'rock')
 const back=body(0,6,7,9,9,2,'enamel')
 body(0,15,7,7,1,2,'trim')
 for(const s of sides)body(s*4,15,7,1,1,2,'ivory')
 const engine=body(0,4,13,12,7,8,'plate')
 body(0,17,16,20,1,4,'blade')
 helm(k,11,-6.5)
 fan(bone('rotor','body',0,11.5,13),0,11,13,8)
 wheels(k)
 effects(k,{booster:[0,7.5,16],nitro:[6,6.5,2],hatch:[0,8,-17.5,8,4],orb:[0,4.5,-18],flag:[0,6.5,7],puff:[-4,5,18],rear:[10,4.5,10],
  flameShift:4.8,rod:true,nitroRise:8,nitroReach:8,nitroShift:5.5,flagRise:11,hatchSwing:-105})
 for(const c of [nose,engine,back,...pods,pipes[0]])k.mark(c)
}

// Geode Buggy: a tall off-road buggy in a basalt roll cage, raw geodes on its pods.
{
 const k=kart('geode_buggy','A tall basalt buggy on four big tread wheels. A roll cage of basalt bars surrounds the open seat, raw geodes ride on the side pods and a fan turns on the engine deck.',
  'Buggies were built to haul geodes up from the lower terraces. Racing started when two drivers took the long way home at the same time.',
  {center:12,span:60,collision:{width:1.6,height:1.2},seat:[0,.5,-.2],wheels:{front:[11,5,-11,5,4],rear:[11,5,11,5,4]}})
 const {bone}=k
 bone('root',null,0,0,0)
 const body=bone('body','root',0,7,0),pods=[],pipes=[]
 body(0,4,0,14,3,30,'plate')
 const nose=body(0,5,-17,12,6,6,'enamel')
 headlight(body,6,-20,8,4)
 body(0,3,-24,20,2,1,'blade')
 for(const s of sides)body(s*5,3.5,-22,1,1,3,'rock')
 for(const s of sides){
  pods.push(body(s*5.5,7,3,4,5,12,'enamel'))
  body(s*5.5,12,-1.5,2,2,2,'crystal')
  body(s*5,12,-2.5,1,3,1,'pink')
  body(s*6,7,-5,1,12,1,'rock')
  body(s*6,7,11,1,13,1,'rock')
  body(s*6,19,3,1,1,15,'rock')
  pipes.push(body(s*4.5,8,20,2,2,2,'rock'))
  body(s*5,14,18,2,3,2,'crystal')
 }
 body(0,19,-5,11,1,1,'rock')
 body(0,20,11,11,1,1,'rock')
 for(const s of sides)body(s*6,20,-5,1,1,1,'ivory')
 body(0,7,-9,10,4,6,'plate')
 body(0,11,-7,1,2,3,'rock')
 body(0,7,4,8,2,6,'rock')
 const back=body(0,9,8,9,9,2,'enamel')
 body(0,18,8,7,1,2,'trim')
 const engine=body(0,7,15,10,7,8,'plate')
 for(const s of sides)body(s*5.5,9,15,1,3,6,'enamel')
 helm(k,13,-4.5)
 fan(bone('rotor','body',0,14.5,15),0,14,15,8)
 wheels(k)
 effects(k,{booster:[0,10.5,18],nitro:[6,9.5,4],hatch:[0,11,-17,8,4],orb:[0,7,-17.5],flag:[0,9.5,8],puff:[-4.5,8.5,20],rear:[11,5,11],
  flameShift:4.8,rod:false,nitroOut:4,nitroRise:4,nitroReach:8,nitroShift:5.5,flagRise:11,hatchSwing:-105})
 for(const c of [nose,engine,back,...pods,pipes[0]])k.mark(c)
}

// Halo Roadster: a long-nosed roadster with its fan on the hood and a bladed halo behind the seat.
{
 const k=kart('halo_roadster','A long basalt roadster with the engine fan turning in its hood. Side pipes run along the flanks and a ring of ivory-tipped blades stands behind the open seat.',
  'Roadsters copy the halo beacons that float over the shrine paths. Drivers say the ring slows the wind at their backs on the long straight.',
  {center:11,span:66,collision:{width:1.6,height:1},seat:[0,.4,-.25],wheels:{front:[10.5,4,-15,4,3],rear:[10.5,6,12,6,4]}})
 const {bone}=k
 bone('root',null,0,0,0)
 const body=bone('body','root',0,6,0),pods=[],pipes=[]
 body(0,3,4,14,3,30,'plate')
 body(0,3,-15,12,3,8,'plate')
 const hood=body(0,6,-14,12,5,16,'enamel')
 headlight(body,6.5,-22,10,3)
 body(0,2.5,-25,20,2,1,'blade')
 for(const s of sides)body(s*5,3,-23.5,1,1,2,'rock')
 body(0,11,-10.5,6,1,6,'plate')
 body(0,9,-6,1,2,1,'rock')
 body(0,11,-7,10,1,1,'trim')
 for(const s of sides){
  pods.push(body(s*6,6,1,4,5,10,'enamel'))
  pipes.push(body(s*6.5,6,16,2,2,6,'rock'))
  body(s*2,12,11,1,3,1,'rock')
 }
 body(0,6,4,8,2,6,'rock')
 const back=body(0,8,8,10,9,2,'enamel')
 body(0,17,8,8,1,2,'trim')
 for(const s of sides)body(s*4.5,17,8,1,1,2,'ivory')
 const deck=body(0,6,15,12,6,8,'plate')
 // The halo: eight blades in an octagon above the rear deck.
 for(let i=0;i<8;i++){
  const a=i*PI/4
  body(turn(+(5*sin(a)).toFixed(3),+(19.5+5*cos(a)).toFixed(3),11,5,1,1,'blade',[0,0,i*45%180]))
 }
 helm(k,11,-5)
 fan(bone('rotor','body',0,12,-10.5),0,12,-10.5,6)
 wheels(k)
 effects(k,{booster:[0,9,18],nitro:[6,8,2],hatch:[0,11,-18,6,4],orb:[0,7,-18.5],flag:[0,8.5,8],puff:[-6.5,6.5,18],rear:[10.5,6,12],
  flameShift:4.8,rod:false,nitroOut:4,nitroRise:6.5,nitroReach:8,nitroShift:5.5,flagRise:11,hatchSwing:-105})
 for(const c of [hood,deck,back,...pods,pipes[0]])k.mark(c)
}

// Shard Cycle: a basalt motorbike. The fork, cowl and lamp steer together.
{
 const k=kart('shard_cycle','A basalt motorbike with its violet eye in the steering cowl. The rider sits astride a long tank in front of a tall backrest, and an ivory-tipped flywheel spins on the side of the engine.',
  'Cycle riders carry messages between the terraces when the paths are too narrow for a kart. Their flywheels hum loud enough to warn the buns ahead.',
  {bike:true,rotorAxis:0,center:12,span:56,collision:{width:.9,height:1.3},seat:[0,.75,-.25],wheels:{front:[0,5,-13,5,3],rear:[0,5,12,5,3]}})
 const {bone}=k
 bone('root',null,0,0,0)
 // The bike leans on its own bone so a spin turns the leaning bike, not a tilted turntable.
 bone('lean','root',0,0,0)
 // The fork legs steer with the wheel. The cowl, lamp and bars ride on them and compress.
 const fork=bone('fork','lean',0,10,-13)
 for(const s of sides)fork(s*2.5,5,-13,1,9,1,'rock')
 const top=bone('cowl','fork',0,14,-13)
 const cowl=top(0,11,-14.5,8,6,5,'enamel')
 headlight(top,12.5,-17,6,3)
 top(0,17,-10.5,12,1,1,'rock')
 for(const s of sides)top(s*6.5,17,-10.5,1,1,1,'ivory')
 top(0,14,-11,1,3,1,'rock')
 tire(bone('wheel_f','fork',0,5,-13),0,5,-13,5,3)
 const body=bone('body','lean',0,8,0),pods=[],pipes=[]
 body(0,11,-5,6,5,10,'plate')
 body(0,16,-5,4,1,6,'trim')
 body(0,5,0,6,6,8,'plate')
 body(0,12,4,6,2,8,'enamel')
 const back=body(0,14,9,6,7,2,'enamel')
 body(0,21,9,4,1,2,'trim')
 const tail=body(0,12,14,8,6,8,'plate')
 for(const s of sides){
  pods.push(body(s*6,11,13,4,5,10,'enamel'))
  body(s*2.5,7,7,1,1,10,'rock')
 }
 pipes.push(body(-3,7,13,2,2,8,'rock'))
 body(0,10,-9.5,2,2,2,'rock')
 flywheel(bone('rotor','body',3.5,8,0),3.5,8,0,8)
 tire(bone('wheel_r','lean',0,5,12),0,5,12,5,3)
 effects(k,{booster:[0,15,17.2],nitro:[6,13.5,13],hatch:[0,17,-14.5,6,3],orb:[0,12.5,-15],front:'cowl',base:'lean',flag:[-1,14.5,9],mast:6,puff:[-3,7.5,16],rear:[0,5,12],
  flameShift:4.8,rod:false,nitroOut:4,nitroRise:0,nitroReach:6,nitroShift:5.5,flagRise:10,hatchSwing:-105})
 for(const c of [cowl,tail,back,...pods,pipes[0]])k.mark(c)
}

// Pose helpers -------------------------------------------------------------
const zero=()=>[0,0,0]
const blank=()=>({position:zero(),rotation:zero(),scale:[1,1,1]})
export function compose(...poses){
 const out={}
 for(const pose of poses)for(const [bone,p] of Object.entries(pose)){
  const o=out[bone]??=blank()
  for(let i=0;i<3;i++){
   o.position[i]+=p.position?.[i]??0
   o.rotation[i]+=p.rotation?.[i]??0
   o.scale[i]*=p.scale?.[i]??1
  }
 }
 return out
}
// Point rotation in the same order and signs as the preview renderer.
export function rotate([x,y,z],rotation){
 const [a,b,c]=radians(rotation)
 ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
 ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
}
// The root pivots on the ground. Turning about a raised center needs a matching shift.
const about=(center,rotation)=>{
 const r=rotate(center,rotation)
 return center.map((v,i)=>v-r[i])
}
// A spring settling from an impulse. It starts and ends at rest.
const settle=(t,amp,rate=6,freq=2.2)=>t<=0?0:amp*sin(tau*freq*t)*exp(-rate*t)
const end=(t,length,lead=.25)=>1-smooth((t-(length-lead))/lead)

// Clips --------------------------------------------------------------------
// Base loops carry the wheel and fan turns. Layers and actions add to them.
export const clips={
 idle:{length:2,loop:true,base:'idle'},
 drive:{length:.9,loop:true,base:'drive'},
 reverse:{length:1.8,loop:true,base:'reverse'},
 steer:{length:1.8,layer:'time',over:'drive',time:'0.9 + 0.9 * v.steer'},
 pitch:{length:1.8,layer:'time',over:'drive',time:'0.9 + 0.9 * v.accel'},
 drift:{length:.9,loop:true,layer:'weight',over:'drive'},
 drift_fx:{length:2.7,layer:'time',over:'drive',time:'v.drift_fx'},
 start:{length:2.4,over:'idle',rotor:1500},
 boost:{length:1.8,over:'drive',rotor:2400},
 nitro:{length:2.7,over:'drive',rotor:2400},
 spin:{length:1.8,over:'drive'},
 hit:{length:1.8,over:'drive'},
 slip:{length:1.8,over:'drive'},
 bump:{length:.9,over:'drive'},
 ramp_jump:{length:1.8,over:'drive'},
 respawn:{length:2,over:'idle'},
 showoff:{length:2.7,over:'idle',rotor:2000},
 finish:{length:2.7,over:'drive'},
 item:{length:1.8,over:'drive'}
}
// Rear wheel turns per second for each base, chosen so every loop ends on whole turns
// of both axles. The fan runs on its own engine speed.
const roll={idle:0,drive:800,reverse:-400}
const fanRate={idle:360,drive:1200,reverse:400}
export const actions=Object.keys(clips).filter(c=>!clips[c].base&&!clips[c].layer)
export function spinning(k){
 const out={rotor:{axis:k.rotorAxis??1,rate:base=>fanRate[base]}}
 const [,,,fr]=k.wheels.front,[,,,rr]=k.wheels.rear
 if(k.bike)return {...out,wheel_f:{axis:0,radius:fr,rate:base=>roll[base]*rr/fr},wheel_r:{axis:0,radius:rr,rate:base=>roll[base]}}
 for(const s of sides){
  out['wheel_f'+name(s)]={axis:0,radius:fr,rate:base=>roll[base]*rr/fr}
  out['wheel_r'+name(s)]={axis:0,radius:rr,rate:base=>roll[base]}
 }
 return out
}
// Turn rate of each spinning part during a clip, for the editor and the previews.
export function rate(k,part,clip){
 const c=clips[clip],base=c.base??c.over,spin=spinning(k)[part]
 if(part==='rotor'&&c.rotor)return c.rotor
 return spin.rate(base)
}

// Each clip pose at time t, without the base loop underneath.
export function clipPose(k,clip,t){
 const L=clips[clip].length,a=k.anchor,P={}
 const set=(bone,channel,v)=>{(P[bone]??=blank())[channel]=v.map(x=>+x||0)}
 const add=(bone,channel,v)=>{const b=P[bone]??=blank();b[channel]=b[channel].map((x,i)=>x+(v[i]||0))}
 const lr=fn=>{for(const s of sides)fn(s,name(s))}
 const bike=!!k.bike
 const [fx,fy,fz,fr]=k.wheels.front,[rx,ry,rz,rr]=k.wheels.rear
 const center=[0,k.center*.7,0]
 if(clip==='idle'){
  set('body','position',[0,.12*sin(tau*10*t/1),0])
  set('body','rotation',[0,0,.3*sin(tau*5*t)])
 }
 if(clip==='drive'){
  set('body','position',[0,.15*sin(tau*6*t/L),0])
  set('body','rotation',[.25*sin(tau*4*t/L),0,.2*sin(tau*3*t/L)])
 }
 if(clip==='reverse'){
  set('body','position',[0,.1*sin(tau*4*t/L),0])
  set('body','rotation',[.15*sin(tau*2*t/L),0,0])
 }
 if(clip==='steer'){
  const s=(t-.9)/.9
  if(bike){
   set('lean','rotation',[0,0,-16*s])
   set('lean','position',[0,.5*abs(s),0])
   set('fork','rotation',[0,9*s,0])
  }else{
   lr(s2=>set('steer_'+name(s2),'rotation',[0,20*s,0]))
   set('helm','rotation',[0,0,-90*s])
   set('body','rotation',[0,0,3*s])
  }
 }
 if(clip==='pitch'){
  const s=(t-.9)/.9,brake=max(0,-s),gas=max(0,s)
  // Braking dips the nose. Throttle only squats the frame. Neither lifts the nose.
  set('body','rotation',[2.5*brake,0,0])
  set('body','position',[0,-.6*gas-.3*brake,.5*gas-.6*brake])
  if(bike)set('cowl','position',[0,-.8*brake,0])
 }
 if(clip==='drift'){
  const j=sin(tau*6*t/L)
  if(bike){
   set('root','rotation',[0,8,0])
   set('lean','rotation',[0,0,-14])
   set('fork','rotation',[0,-8,0])
   set('body','position',[0,.15*j,0])
  }else{
   set('root','rotation',[0,22,0])
   lr(s=>set('steer_'+name(s),'rotation',[0,-12,0]))
   set('helm','rotation',[0,0,50])
   set('body','rotation',[0,0,4+.4*j])
   set('body','position',[0,.15*j,0])
  }
 }
 if(clip==='drift_fx'&&t>=.05){
  // Smoke cycles every 0.3 s from the tire patch. Sparks change color every 0.85 s.
  const stage=t<.9?1:t<1.8?2:3
  lr((s,n)=>{
   const q=((t-.05+.15)%.3)/.3
   const fade=v=>(2+4.5*v)*(1-smooth((v-.7)/.3))
   const tread=[s*.5,-ry+1,rr+.8]
   for(const m of [1,2]){
    const p=((t-.05+.15*(m-1))%.3)/.3
    set('smoke_'+n+'_'+m,'position',[tread[0]+s*(1+2.5*p),tread[1]+1.5+4*p,tread[2]+2+7*p])
    set('smoke_'+n+'_'+m,'scale',Array(3).fill(fade(p)||1e-3))
   }
   for(const m of [1,2,3]){
    const on=m===stage,flick=(Math.floor(t*20)+m+(s>0?1:0))%2
    set('spark_'+n+'_'+m,'position',on?[tread[0]-s*.4*flick,tread[1]+.3*flick,tread[2]+1.5+.8*q]:[0,0,0])
    set('spark_'+n+'_'+m,'scale',on?[2+.6*flick,2,4+2*flick]:[1,1,1])
   }
  })
 }
 if(clip==='start'){
  // Three revs on the line, each louder, then the clutch drops.
  const rev=[0,1,2].reduce((n,i)=>n+(1+.5*i)*hold(t,.2+.6*i,.32+.6*i,.5+.6*i,.75+.6*i),0)
  const calm=end(t,L,.3)
  set('body','position',[0,.1*sin(tau*12*t)*(1+rev)*calm-.25*rev,.2*rev])
  set('body','rotation',[0,0,1.2*rev+.25*sin(tau*9*t)*calm])
  const launch=hold(t,1.95,2.05,2.15,2.4)
  add('body','position',[0,-.7*launch,.6*launch])
  const puff=[0,1,2].map(i=>clamp((t-.3-.6*i)/.45)).find(v=>v>0&&v<1)
  if(puff!==undefined){
   set('puff','position',[0,1.5+3*puff,2+3*puff])
   set('puff','scale',Array(3).fill(1.5+2*puff))
  }
 }
 if(clip==='boost'||clip==='nitro'){
  const big=clip==='nitro',out=big?hold(t,0,.2,2.2,2.5):hold(t,0,.2,1.35,1.6)
  set('booster','position',[0,0,7*out])
  const f=big?hold(t,.15,.3,2.05,2.25):hold(t,.15,.3,1.15,1.35),flick=1+.12*sin(tau*15*t)
  set('flame_b','position',[0,0,a.flameShift*smooth(f*3)])
  set('flame_b','scale',[1+.6*f*(big?1.4:1),1+.6*f*(big?1.4:1),1+(big?4:2.6)*f*flick])
  const squat=big?hold(t,.1,.35,2,2.4):hold(t,.1,.3,1.1,1.5)
  set('body','position',[0,-.5*squat,(big?.9:.6)*squat])
  if(big){
   // Stage two: the canisters climb out of the pods, then the nozzles slide back and fire.
   const rise=hold(t,.35,.6,2.2,2.45),reach=hold(t,.55,.8,2.05,2.25),fire=hold(t,.75,.9,1.95,2.1)
   lr((s,n)=>{
    set('nitro_'+n,'position',[s*(a.nitroOut??0)*rise,a.nitroRise*rise,0])
    if(a.rod)set('nitro_rod_'+n,'position',[0,a.nitroRise*rise*.55,0])
    set('nitro_tip_'+n,'position',[0,0,a.nitroReach*reach])
    set('flame_'+n,'position',[0,0,a.nitroShift*smooth(fire*3)])
    set('flame_'+n,'scale',[1+.8*fire,1+.8*fire,1+4*fire*(1+.15*sin(tau*13*t+s))])
   })
  }
 }
 if(clip==='spin'){
  // A banana spin: two full turns that ease out, a wobble, then the body settles.
  const u=clamp(t/1.25),turnY=720*(1-(1-u)**2.2)
  set('root','rotation',[0,turnY,0])
  set('body','rotation',[0,0,((bike?0:5)*sin(PI*u)+settle(t-1.25,2,7,2))*end(t,L,.2)])
  if(bike){
   set('lean','rotation',[0,0,-8*sin(PI*u)])
   set('lean','position',[0,.4*sin(PI*u),0])
  }
 }
 if(clip==='hit'){
  // Launched by an item: up, one barrel roll about the frame center, then a hard landing.
  const u=clamp(t/.85),roll=360*smooth((u-.1)/.8),r=[0,0,roll]
  const shift=about(center,r)
  set('root','rotation',r)
  set('root','position',[shift[0],shift[1]+15*sin(PI*u),shift[2]])
  const land=settle(t-.85,-1.8,5,2)*end(t,L,.35)
  set('body','position',[0,u<1?.8*sin(PI*u):land,0])
 }
 if(clip==='slip'){
  const w=exp(-1.6*t)*end(t,L,.4)
  set('root','rotation',[0,32*sin(tau*1.25*t)*w,0])
  if(bike)set('lean','rotation',[0,0,-8*sin(tau*1.25*t)*w])
  set('root','position',[2.5*sin(tau*.625*t)*w,0,0])
  set('body','rotation',[0,0,(bike?0:-3)*sin(tau*1.25*t)*w])
 }
 if(clip==='bump'){
  // Wall contact: the kart is pushed back and the frame dips forward on its springs.
  const hitBack=sin(PI*clamp(t/.4))*(1-clamp((t-.4)/.45))
  set('root','position',[0,0,3.5*hitBack])
  set('body','rotation',[2.5*sin(PI*clamp(t/.35))+max(0,settle(t-.35,1,6,2.5))*end(t,L,.2),0,0])
  set('body','position',[0,-.5*sin(PI*clamp(t/.35)),-.8*sin(PI*clamp(t/.35))])
 }
 if(clip==='ramp_jump'){
  // Compress, fly level with the wheels hanging on their springs, land and settle.
  const air=clamp((t-.15)/.9),up=t>.15&&t<1.05
  set('root','position',[0,13*sin(PI*air),0])
  const crouch=-.9*hold(t,0,.08,.1,.18),hang=up?.9*sin(PI*air):0,land=settle(t-1.05,-1.8,5,2)*end(t,L,.3)
  set('body','position',[0,crouch+hang+land,0])
 }
 if(clip==='respawn'){
  // Dropped back onto the track: a fall, two bounces and a settle.
  const fallen=t<.55?40*(1-(t/.55)**2):0
  const bounce=t>=.55?3.5*abs(sin(PI*(t-.55)/.35))*exp(-3.2*(t-.55))*(t<1.25?1:0):0
  set('root','position',[0,fallen+bounce,0])
  const squash=[.55,.9].reduce((n,at)=>n-1.4*hold(t,at,at+.05,at+.08,at+.2),0)
  set('body','position',[0,squash+settle(t-1.25,-.6,6,2)*end(t,L,.2),0])
 }
 if(clip==='showoff'){
  // Hydraulic pumps: a straight hop, a hop on the left springs, a hop on the right springs.
  const hops=[0,1,2].map(i=>abs(sin(PI*clamp((t-.15-.75*i)/.6))))
  set('body','position',[0,2.4*(hops[0]+hops[1]+hops[2]),0])
  set('body','rotation',[0,0,bike?0:5*(hops[1]-hops[2])])
  if(bike)set('lean','rotation',[0,0,6*(hops[2]-hops[1])])
  // The fan screams between hops, and the booster peeks out once at the end.
  const peek=hold(t,2.2,2.32,2.4,2.6)
  set('booster','position',[0,0,2.5*peek])
 }
 if(clip==='finish'){
  const up=hold(t,.15,.5,2.2,2.6)
  set('flag','position',[0,a.flagRise*up,0])
  set('cloth','rotation',[0,25*sin(tau*2.5*t)*up,0])
  set('cloth','scale',[1+.6*up,1+.6*up,1])
  const cheer=[0,1].reduce((n,i)=>n+abs(sin(PI*clamp((t-.7-.55*i)/.45))),0)
  set('body','position',[0,1.2*cheer,0])
 }
 if(clip==='item'){
  // The hatch opens, the orb climbs out and flies ahead, then the hatch closes on an empty bay.
  const open=hold(t,0,.22,1.15,1.45)
  set('hatch','rotation',[a.hatchSwing*open,0,0])
  const rise=smooth((t-.25)/.25),fly=smooth((t-.5)/.4),gone=t>=.9&&t<1.5
  set('orb','position',t<.9?[0,5*rise+6*fly,-24*fly]:[0,0,0])
  set('orb','rotation',t<.9?[0,540*fly,0]:[0,0,0])
  const back=smooth((t-1.5)/.15),grow=1+.6*rise-1.2*fly
  set('orb','scale',gone?[1e-3,1e-3,1e-3]:t>=1.5?[back,back,back].map(v=>v||1e-3):[grow,grow,grow].map(v=>max(v,1e-3)))
 }
 // A motorbike has no frame squat: the fork compresses instead, and the body never pitches.
 if(bike&&P.body){
  const [x,y,z]=P.body.position
  if(clip!=='idle'&&clip!=='drive'&&clip!=='reverse'){
   P.cowl??=blank()
   P.cowl.position=P.cowl.position.map((v,i)=>v+(i===1?min(0,y)*.6:0))
   P.body.position=[x,max(0,y)*.25+min(0,y)*.4,max(0,z)]
  }
  P.body.rotation=[0,0,0]
 }
 return P
}
// The loop under an action or a layer, at the same time.
const basePose=(k,clip,t)=>{
 const c=clips[clip],base=c.base??c.over
 return clipPose(k,base,t%clips[base].length)
}
// Preview inputs for the layers: the steering sweeps right, left and back to center.
export const sweep=t=>sin(tau*t/1.8)
// Everything the GIF of a clip shows at time t, with baked turns of the wheels and fan.
export function previewPose(k,clip,t,{turns=true}={}){
 const c=clips[clip],parts=[basePose(k,clip,t)]
 if(clip==='steer')parts.push(clipPose(k,'steer',.9+.9*sweep(t)))
 else if(clip==='pitch')parts.push(clipPose(k,'pitch',.9+.9*sweep(t)))
 else if(clip==='drift')parts.push(clipPose(k,'steer',.9+.45),clipPose(k,'drift',t))
 else if(clip==='drift_fx')parts.push(clipPose(k,'steer',.9+.45),clipPose(k,'drift',t%.9),clipPose(k,'drift_fx',t))
 else if(!c.base)parts.push(clipPose(k,clip,t))
 const pose=compose(...parts)
 if(turns)for(const [part,{axis}] of Object.entries(spinning(k))){
  const b=pose[part]??=blank()
  b.rotation[axis]+=rate(k,part,clip)*t
 }
 return pose
}
