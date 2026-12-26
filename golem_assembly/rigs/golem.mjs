// The shared plan of every golem: one block with an eye slot, a nose, two loose arms and one topper that tells
// the theme. A theme file adds paints, a topper and a habit. This file moves them.
//   stomp golems stand on their base and swing between their fists like on crutches.
//   float golems hover and let the arms trail.
import {sides,side,wave,smooth,hold,beat,ring,step,mix,lowest,bone} from './kit.mjs'
import {slotTop,slotRows,eyeWide} from './paints.mjs'
const {sin,cos,abs,PI,max,hypot}=Math,rad=PI/180
export const both=f=>sides.forEach(s=>f(s,side(s)))
const lengths={
 stomp:{idle:4,walk:1.1,run:.7,attack:1.3,settle:1.3,sleep:4,wake:1.3,hit:.45,death:2.4},
 float:{idle:4,walk:1.6,run:.9,attack:1.4,settle:1.4,sleep:4,wake:1.4,hit:.45,death:2.4}
}
export const hover=5
// Turns of a spinner over a clip. A loop needs whole turns, a clip that comes to rest eases out.
export const turns=(q,list)=>360*(list[q.action]??0)*({settle:1-(1-q.u)**2,wake:q.u**2,death:1-(1-q.u)**3}[q.action]??q.u)
export function golem({style,body:[w,h,d]=[14,14,14],arm:[aw,ah]=[6,13],cuff=2,nose=[4,6,3],build,topper,view={},pose,...def}){
 const float=style==='float',base=float?hover:0,top=base+h,ax=w/2+.75+aw/2,slot=top-slotTop-slotRows,shoulder=top-3
 const dims={w,h,d,aw,ah,ax,base,top,slot,shoulder,float}
 const out={
  ...def,style,dims,lengths:{...lengths[style],...def.lengths},strike:.46,
  size:{width:1.1,height:1.3},view:{span:float?48:46,center:float?13.5:11,yaw:.6,pitch:.3,...view},
  build(part){
   const B=part('body','root',[0,base+h/2,0])
   B(0,base,0,w,h,d,'body')
   B(0,slot-2,-d/2-nose[2]/2+.5,...nose,'nose')
   both((s,n)=>part('fx_lid_'+n,'body',[s*(w-eyeWide)/2,slot+slotRows,-d/2])(s*(w-eyeWide)/2,slot,-d/2+1.5,eyeWide,slotRows,3,'lid',{inflate:.25}))
   build({part,body:B,cap:part('cap','body',[0,top,0]),...dims})
   both((s,n)=>{
    const A=part('arm_'+n,'body',[s*ax,shoulder,0]),y=top-1-ah
    A(s*ax,y,0,aw,ah,aw,'arm')
    A(s*ax,y+cuff,0,aw+1,3,aw+1,'cuff')
   })
  },
  // The knuckles of a stomper hold the ground. Their sockets are loose, so an arm slides instead of bending.
  ...float?{}:{legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'arm_'+side(s),tip:[s*ax,top-1-ah,0]}])),
   pace:{walk:{distance:11/.54,most:3},run:{distance:12/.5,most:8}}},
  loose:['cap','arm_left','arm_right',...def.loose??[]],
  drops:['cap','arm_left','arm_right'],
  follow:def.follow??[],
  pose(q){
   q.dims=dims
   moves[style][q.action](q)
   topper?.(q)
   pose?.(q)
   if(q.after)q.after()
  }
 }
 return out
}
// 0 leaves the shutters open, 1 closes them.
const lids=(q,k,m=k)=>both((s,n)=>{const v=s<0?k:m;q.grow('fx_lid_'+n,v>.01?1:0,v>.01?max(.05,v):0,v>.01?1:0)})
const blink=(q,...times)=>lids(q,max(...times.map(t=>hold(q.t,t-.1,t-.03,t+.04,t+.12))))
// Turn a loose arm: forward lifts the hand to the front, out to the side. x, y and z shift the socket.
const arm=(q,s,{forward=0,out=0,yaw=0,x=0,y=0,z=0})=>{
 q.turn('arm_'+side(s),-forward,-s*yaw,-s*out)
 q.move('arm_'+side(s),s*x,y,z)
}
// Put the knuckles down at an offset from their mark. A leaning fist rides on its edge, so it is raised by the
// part of the corner that would dig in. Call it after the body has its pose.
function fist(q,s,{x=0,y=0,z=0,free=0}={}){
 const n=side(s),{aw,ax,shoulder}=q.dims,[X,Y,Z]=q.spot('arm_'+n),r=(aw+1)/2
 const dx=s*(ax+x)-X,dz=z-Z,l=hypot(dx,Y,dz)
 q.foot(n,{x:s*x,z,y:y+r*(abs(dx)+abs(dz))/l*.86,free})
}
const splay=2.4
const rest=q=>both(s=>fist(q,s,{x:splay,z:-1.2}))
// Powered down: base on the floor, both arms drawn in against the walls.
function fold(q,k,{lift=0}={}){
 const {float,base}=q.dims
 q.move('body',0,-base*k+lift,0)
 if(float)both(s=>arm(q,s,{y:(base-q.dims.top+1+q.dims.ah)*k*1}))
}
// A part that breaks off, falls and stays down. It leaves at t0 and lands `fall` seconds later at x, z with the
// given turn.
function shed(q,name,t0,fall,[x,z],turn,bounce=1.4){
 if(q.t<=t0)return
 const {p,bones}=q,list=[...branch(p,name)],k=Math.min(1,(q.t-t0)/fall),from=lowest(p,bones,list)
 const at=q.spot(name),e=1-(1-k)**1.6,to=[mix(at[0],x,e),at[1],mix(at[2],z,e)]
 // The turn is a share of the way, the place is exact.
 q.loose(name,to,turn,k)
 const turned=bones[name].rotation
 q.loose(name,to,turn,1)
 bones[name].rotation=turned
 const late=q.t-t0-fall,y=k<1?from*(1-k*k):bounce*abs(sin(PI*late/.3))*Math.exp(-5*late)
 lift(q,name,y-lowest(p,bones,list))
}
const branch=(p,name)=>{const own=new Set([name]);for(const b of p.bones)if(own.has(b.parent))own.add(b.name);return p.bones.filter(b=>own.has(b.name))}
// Move a part straight up in model space.
function lift(q,name,y){
 const parent=bone(q.p,name).parent,o=q.spot(parent,[0,0,0]),up=[[1,0,0],[0,1,0],[0,0,1]].map(v=>q.spot(parent,v)[1]-o[1])
 q.move(name,...up.map(v=>v*y))
}
// Keep a swung arm out of the floor.
const clear=(q,name)=>lift(q,name,max(0,-lowest(q.p,q.bones,branch(q.p,name))))
const moves={stomp:{
 idle(q){
  const {u,t}=q,look=q.key([[0,0],[.9,0],[1.12,1,'out'],[1.75,1],[2.05,-.7],[2.5,-.7],[2.8,0]])
  const breath=.25*(1-cos(4*PI*u)),knock=max(beat(t,3.12,.13),beat(t,3.4,.13))
  q.move('body',0,breath,0)
  q.turn('body',-.5*breath,-9*look,0)
  both(s=>fist(q,s,{x:splay,z:-1.2,y:s>0?2.6*knock:0}))
  blink(q,.5,1.95,3.7)
 },
 walk(q){swing(q,{stride:11,duty:.54,lift:2.6,lean:7})},
 run(q){swing(q,{stride:12,duty:.5,lift:4.2,lean:10})},
 // Both fists go up over the head and come down together. The body hops with the blow.
 attack(q){
  const {t}=q,S=q.strike,up=q.key([[0,0],[.3,1],[.4,1.05],[S,0,'in']]),down=q.key([[0,0],[.4,0],[S,1,'in'],[.85,1],[1.2,0]])
  const jolt=ring(t,S,4,8)
  q.turn('body',-9*up+7*down*(1-smooth((t-S)/.2))+2*jolt)
  q.rest(['body'])
  q.move('body',0,1.6*beat(t,S+.09,.09),1.5*up-1.5*down)
  both(s=>{
   const lift=smooth(t/.12)*(1-smooth((t-1.1)/.15)),late=s>0?0:.02
   const a=q.key([[0,0],[.3,160],[.38+late,166],[S,62,'in'],[.8,58],[1.2,0]])
   arm(q,s,{forward:a,out:6*up,x:1*lift,y:-5.5*down*smooth((t-.5)/.1)})
   fist(q,s,{x:splay,z:-1.2,free:lift})
   if(lift>.99)clear(q,'arm_'+side(s))
  })
  blink(q,S+.05,1.1)
 },
 settle(q){
  const {t}=q,k=q.key([[0,0],[.25,0],[.85,1]]),up=1.2*hold(t,.05,.3,.4,.62)
  q.move('body',0,up+.5*beat(t,.72,.1),0)
  q.turn('body',0,6*hold(t,.05,.25,.4,.7),0)
  both(s=>fist(q,s,{x:splay*(1-k),z:-1.2*(1-k),y:1.4*beat(t,.62+(s>0?0:.1),.14)}))
  lids(q,smooth((t-.65)/.35),smooth((t-.8)/.35))
 },
 sleep(q){
  q.move('body',0,.22*(1-cos(4*PI*q.u)),0)
  both(s=>fist(q,s))
  const peek=hold(q.t,2.5,2.7,2.95,3.1)
  lids(q,1-.35*peek,1)
 },
 wake(q){
  const {t}=q,k=q.key([[0,0],[.45,0],[.95,1.15],[1.3,1]]),shake=sin(2*PI*9*t)*hold(t,.12,.2,.34,.46)
  q.turn('body',0,2.4*shake,0)
  q.move('body',0,1.8*hold(t,.5,.72,.85,1.08),0)
  both(s=>fist(q,s,{x:splay*k,z:-1.2*k,y:1.6*beat(t,.66+(s>0?0:.12),.15)}))
  lids(q,1-smooth((t-.3)/.2),1-smooth((t-.42)/.2))
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.18,.8],[.42,0]])
  q.turn('body',-9*k,0,4*k)
  q.rest(['body'])
  q.move('body',0,.7*beat(q.t,.1,.09),1.2*k)
  both(s=>{fist(q,s,{x:splay+2*k,z:-1.2-1.5*k,y:2*k})})
  lids(q,q.t>.02&&q.t<.4?k:0)
 },
 death(q){topple(q)}
},float:{
 idle(q){
  const {u,t}=q,look=q.key([[0,0],[1,0],[1.3,1,'out'],[1.9,1],[2.3,-.8],[2.8,-.8],[3.2,0]])
  q.move('body',0,.45*wave(u,0,2),0)
  q.turn('body',1*wave(u,.1,2),-10*look,1.2*wave(u,.2))
  both(s=>arm(q,s,{forward:12+5*wave(u,-.12,2),out:15+4*wave(u,s>0?-.2:-.28,2),x:.8,y:-.8+.6*wave(u,-.2,2),yaw:6}))
  blink(q,.6,2.1,3.5)
 },
 walk(q){
  const {u}=q
  q.move('body',.4*wave(u),.5*wave(u,.1,2),0)
  q.turn('body',9+1.2*wave(u,.2,2),2.5*wave(u),2*wave(u,.1))
  both(s=>arm(q,s,{forward:-14+22*s*wave(u,-.05),out:14+3*wave(u,.2,2),x:.8,y:-.6+.5*wave(u,-.1,2)}))
  lids(q,0)
 },
 // Head first with the arms swept back, as in a glide.
 run(q){
  const {u}=q
  q.move('body',0,1.5+.5*wave(u,.1),0)
  q.turn('body',27+2*wave(u,.2),0,4*wave(u))
  both(s=>arm(q,s,{forward:-52+5*wave(u,-.1),out:20+5*wave(u,s>0?.1:.25),x:1.2,y:-.5}))
  lids(q,0)
 },
 // It spreads its arms, winds up and spins once with both fists out.
 attack(q){
  const {t}=q,open=hold(t,0,.32,1,1.35),wind=q.key([[0,0],[.34,-30],[.42,-32],[.48,-14,'in'],[1,330,'linear'],[1.16,360,'out'],[1.4,360]])
  q.move('body',0,1.5*open-1*beat(t,.4,.2),0)
  q.turn('body',-5*hold(t,.05,.3,.4,.6)+4*hold(t,.45,.6,.9,1.2),wind,0)
  both(s=>arm(q,s,{forward:12*(1-open),out:15+68*open,x:.8+1.4*open,y:-.8-2.2*open,yaw:6*(1-open)}))
  blink(q,1.15)
 },
 settle(q){
  const {t}=q,k=q.key([[0,0],[.3,0],[.85,1,'in']]),lift=1.2*hold(t,.05,.28,.34,.6)+.8*beat(t,.95,.1)
  fold(q,k,{lift})
  q.turn('body',0,7*hold(t,.05,.25,.4,.75),2*ring(t,.85,3,7))
  tucked(q,1-smooth((t-.3)/.5))
  lids(q,smooth((t-.7)/.35),smooth((t-.85)/.35))
 },
 sleep(q){
  fold(q,1,{lift:.22*(1-cos(4*PI*q.u))})
  tucked(q,0)
  const peek=hold(q.t,2.5,2.7,2.95,3.1)
  lids(q,1-.35*peek,1)
 },
 wake(q){
  const {t}=q,k=q.key([[0,1],[.48,1],[1.05,-.16],[1.4,0]]),shake=sin(2*PI*9*t)*hold(t,.12,.2,.34,.46)
  fold(q,k)
  q.turn('body',0,2.4*shake,0)
  tucked(q,q.key([[0,0],[.5,0],[.95,1.25],[1.4,1]]))
  lids(q,1-smooth((t-.3)/.2),1-smooth((t-.42)/.2))
 },
 hit(q){
  const k=q.key([[0,0],[.1,1],[.18,.8],[.42,0]])
  q.move('body',0,.8*k,2*k)
  q.turn('body',-15*k,0,6*k)
  both(s=>arm(q,s,{forward:12+34*k,out:15+18*k,x:.8+.8*k,y:-.8+.5*k,yaw:6}))
  lids(q,q.t>.02&&q.t<.4?k:0)
 },
 death(q){topple(q)}
}}
// Arms of a floater between the folded pose at 0 and the resting pose of idle at 1.
const tucked=(q,k)=>both(s=>arm(q,s,{forward:12*k,out:15*k,x:.8*k,y:-.8*k,yaw:6*k}))
// The gait of a stomper. Fists plant and the body swings through, then the body lands and the fists reach out.
function swing(q,{stride,duty,lift,lean}){
 const {u}=q,b=step(u,{at:duty-.02,duty:1-duty,stride:stride*(1-duty)/duty,lift,heel:0,curl:0,toe:0})
 const air=hold(u,0,.12,duty-.2,duty)
 q.turn('body',lean*air*cos(2*PI*(u/duty*.5)))
 q.rest(['body'])
 q.move('body',0,max(0,b.y),b.z*.8)
 both(s=>{
  const f=step(u,{duty,stride,lift:lift*.9,heel:0,curl:0,toe:0,shift:-.8})
  fist(q,s,{x:1.6,y:f.y,z:f.z})
 })
 lids(q,0)
}
// The light goes out, the arms drop to both sides and the topper rolls off to the front.
function topple(q){
 const {t}=q,{float,base,ax,d,w}=q.dims,shake=sin(2*PI*8*t)*hold(t,.02,.1,.35,.55),reel=q.key([[0,0],[.12,1,'out'],[.5,.4],[.8,0]])
 const drop=q.key([[0,0],[.35,0],[.72,1,'in']])
 q.turn('body',-6*reel,4*shake+7*smooth((t-.4)/.4),3*shake)
 if(float){
  q.move('body',0,-base*drop+1.2*beat(t,.82,.1),0)
  if(t>=.72)q.rest(['body'],1);if(t>=.72)q.move('body',0,1.2*beat(t,.84,.1),0)
  tucked(q,1)
 }else{
  q.rest(['body'])
  both(s=>fist(q,s,{x:splay+1.5*reel,z:-1.2,y:1.5*reel*(s>0?1:.4),free:t>.3?1:0}))
  if(t>.3)both(s=>arm(q,s,{out:12,x:.8}))
 }
 const {fall={}}=q.p.rig
 shed(q,'arm_left',.42,.42,[ax+2.5,-1],[0,-12,-90])
 shed(q,'arm_right',.56,.42,[-ax-2.5,1],[0,16,90])
 q.shed=()=>shed(q,'cap',.7,.55,fall.at??[4,-d/2-7],fall.turn??[96,20,0])
 q.after=q.shed
 lids(q,.55*smooth((t-.7)/.4),.8*smooth((t-.9)/.4))
}
