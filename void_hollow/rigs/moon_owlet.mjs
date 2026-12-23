// Moon Owlet: a round owlet whose sunk eye sits in a disc of radiating feathers.
import {side,sides,smooth,wave,hold,beat,solid,corners,boneMatrices,cubeMatrix} from './kit.mjs'
import {rock,ivory,violet} from './paints.mjs'
import {mul,rotation,turnBack,linear,euler,add} from './matrix.mjs'
const {sin,cos,PI,abs,floor}=Math
// Rows of round feathers: a two texel tip between dark gaps, each row half a feather further.
// A spot ramp colors one feather in five.
const plumage=(ramp,{dark,mid,light,rim,spot})=>f=>{
 const u=f.side<4?f.around:f.x,row=floor(f.y/3),at=f.y%3,o=u+2*(row&1),c=o%4,mid2=c===1||c===2
 if(spot&&mid2&&(floor(o/4)*2+row*3)%5===0)return violet[at===2?3:at===1?2:1]
 return ramp[at===2?mid2?rim:dark:at===1?mid2?light:mid:mid2?mid:dark]
}
// The same rule under a lit upper edge.
const edged=(rule,top,low)=>f=>f.side<4&&f.y===0?f.around%5===2?low:top:rule(f)
// Mirrored pairs. The second argument counts texels from the outer edge of a part.
const pair=(name,rule)=>({[name+'_left']:f=>rule(f,f.W-1-f.i),[name+'_right']:f=>rule(f,f.i)})
const paints={
 owl_down:edged(plumage(rock,{dark:2,mid:4,light:5,rim:6,spot:true}),rock[6],rock[4]),
 owl_crown:edged(plumage(rock,{dark:3,mid:4,light:5,rim:6,spot:true}),rock[6],rock[5]),
 owl_breast:edged(plumage(violet,{dark:1,mid:2,light:3,rim:4}),violet[4],violet[3]),
 // Rows run from the eye to the rim of the disc. Three texels make one feather.
 owl_disc:f=>{
  if(f.face!=='front')return violet[f.face==='top'?f.x%3===0?3:4:f.y===0?3:1]
  const v=f.x%3
  return f.y===0?violet[v===0?2:4]:f.y===f.h-1?violet[0]:violet[v===0?1:3]
 },
 owl_brow:f=>f.face==='top'?rock[f.edge===0?6:5]:rock[f.y===0?6:3],
 owl_beak:f=>ivory[f.y===0?5:f.y===f.h-1?3:4],
 // Ear tufts: basalt feathers with a violet lining that ends in a split tip.
 owl_tuft:f=>f.face==='front'&&f.x>0&&f.x<f.w-1&&f.y>0?violet[f.y%2?2:3]:rock[f.y===0||f.x===0?6:f.noise(3)>.5?5:4],
 owl_tip:f=>ivory[f.y===0?5:4],
 owl_arm:f=>rock[f.face==='top'||f.y===0?f.x%4===1?5:6:f.x%3===1?3:4],
 ...pair('owl_covert',(f,o)=>f.side>=4?violet[f.side===4?o%3===2?1:2:o%3===2?2:4]:f.y===f.h-1?violet[o%3===2?1:4]:violet[o%3===2?1:f.y===0?2:3]),
 ...pair('owl_quill',(f,o)=>{
  const t=f.h-1-f.y
  if(f.side>=4)return f.side===4?rock[o===1?5:4]:violet[o===1?4:3]
  if(t===0)return violet[o===1?4:3]
  if(t===1)return violet[o===2?1:3]
  // Pale bars cross the feather up to its root.
  if(t%4===2)return rock[o===1?3:2]
  return t%4===0?violet[o===1?2:1]:rock[o===1?6:o===0?5:4]
 }),
 owl_pants:edged(plumage(violet,{dark:0,mid:1,light:2,rim:3}),violet[3],violet[1]),
 owl_shank:f=>rock[f.y===0?5:3],
 owl_toe:f=>f.k===0?ivory[f.y===0?5:3]:rock[f.y===0?6:4]
}
// Places boxes by their center in a turned frame at a joint.
const frame=(bone,at,angles)=>{
 const m=rotation(angles)
 return (x,y,z,w,h,d,paint,turn=[0,0,0])=>{
  const c=add(at,linear(m,[x,y,z]))
  bone(c[0],c[1]-h/2,c[2],w,h,d,paint,euler(mul(m,rotation(turn))).map(v=>+v.toFixed(2)))
 }
}
const wingTilt=36,tailTilt=52
// A turn inside the tilted plane of a wing or of the tail. bend leaves the plane towards its upper side.
const inPlane=(tilt,turn,bend=0)=>{const m=rotation([tilt,0,0]);return euler(mul(mul(m,rotation([0,-bend,turn])),turnBack(m)))}
// One wing pose. raise lifts it from the shoulder, sweep carries it back, pitch turns the feathers up behind,
// fold closes the wrist inside the feather plane and bend lifts the hand.
function wing(q,s,{raise=0,sweep=0,pitch=0,fold=0,bend=0}){
 const n=side(s)
 q.turn('wing_'+n,pitch,-s*sweep,-s*raise)
 q.turn('hand_'+n,...inPlane(wingTilt,s*fold,s*bend))
 q.turn('tip_'+n,...inPlane(wingTilt,s*fold*.45,s*bend*.8))
}
const closed=k=>({raise:-3*k,sweep:76*k,pitch:-32*k,fold:-6*k})
const spread=(q,a)=>{for(const s of sides){q.turn('tail_'+side(s),...inPlane(tailTilt,-s*a))}}
// A wing beat: 1 at the top, -1 at the bottom, with a quick way down and a slow way up.
const down=.4
const turnOf=p=>p-floor(p)
const stroke=p=>(p=turnOf(p))<down?cos(PI*p/down):-cos(PI*(p-down)/(1-down))
const lift=p=>(p=turnOf(p))<down?0:sin(PI*(p-down)/(1-down))**1.4
const drag=p=>(p=turnOf(p))<down?sin(PI*p/down):-.7*sin(PI*(p-down)/(1-down))
const flap=(p,amp,mid=0,more={})=>({raise:mid+amp*stroke(p-(more.late??0)),fold:amp*.75*lift(p)+(more.fold??0),bend:amp*.34*drag(p-.06),pitch:(more.pitch??0)+amp*.2*drag(p),sweep:(more.sweep??0)+amp*.22*lift(p)})
let rig
// Height of the lowest corner in the pose so far.
const lowest=q=>{
 const m=boneMatrices(solid(rig),q.bones)
 return Math.min(...solid(rig).flatMap(b=>b.cubes.flatMap(c=>corners(c,mul(m[b.name],cubeMatrix(c))))).map(v=>v[1]))
}
export default {
 id:'moon_owlet',center:17.5,span:56,icon:[19.5,.3,.12,36],paints,
 description:'A small owl with an obsidian mask, ivory-tipped ear tufts and a single violet eye.',
 attack:'The owlet lifts its wings, extends its talons and dives feet first.',
 props:{friend:true,airborne:true,collision:{width:.95,height:1.52},movement:'The wings sweep from the shoulders, with a slow upstroke and a quick downstroke.'},
 lengths:{fly:.6},
 build(joint,p){
  rig=p.bones
  // It hovers: everything stands two units above the heights written below.
  const part=(name,parent,[x,y,z])=>{const put=joint(name,parent,[x,y+2,z]);return (x,y,...rest)=>put(x,y+2,...rest)}
  const b=part('body',null,[0,10.5,1])
  b(0,8,.5,14,5,9,'owl_down')
  b(0,6.5,.5,12,7,11,'owl_down')
  b(0,4.75,.5,10,3,8,'owl_down')
  b(0,12.5,0,9,2,7,'owl_down')
  b(0,8.75,-5.5,10,5,1,'owl_breast',[-5,0,0])
  b(0,4.75,-4.9,8,5,1,'owl_breast',[14,0,0])
  b(0,6,5.75,8,4,4,'owl_down',[-25,0,0])
  const h=part('head','body',[0,14,0])
  // The skull is a cross of boxes, so its corners step instead of forming a cube.
  h(0,14,-1.5,14,10,11,'owl_crown')
  h(0,16.5,-1.5,16,6,8,'owl_crown')
  h(0,23.75,-1.75,12,2,9,'owl_crown')
  h(0,25.5,-2.25,8,1,6,'owl_crown')
  h(0,15.5,4,10,7,3,'owl_crown')
  h(0,14,-7,12,12,1,'iris')
  const disc=frame(h,[0,20,-8],[0,0,0])
  for(let i=1;i<8;i++){
   const a=i*45,r=a*PI/180
   disc(7.25*sin(r),7.25*cos(r),i%2?.25:0,6,3,2,'owl_disc',[0,0,a])
  }
  for(const s of sides)h(s*4.6,25,-8.75,9,2,3,'owl_brow',[0,0,-s*16])
  h(0,12.25,-9.75,2,3,2,'owl_beak',[-8,0,0])
  h(0,11.5,-10.75,1,2,1,'owl_beak')
  for(const s of sides){
   const e=part('tuft_'+side(s),'head',[s*6,26,-7])
   // Three feathers of different length make a tuft instead of a horn.
   const t=frame(e,[s*6,26,-7],[-8,0,s*24])
   t(0,1.25,0,4,5,2,'owl_tuft')
   t(s*.6,4.25,.25,3,3,2,'owl_tuft',[0,0,s*7])
   t(s*1.2,6.25,.25,1,2,1,'owl_tip',[0,0,s*12])
   t(-s*2.25,1.25,.6,2,4,1,'owl_tuft',[0,0,-s*14])
  }
  // Tail feathers lie in one tilted plane and open like a hand of cards.
  const fan=(bone,i,l,paint)=>{
   const a=i*17,r=a*PI/180
   frame(bone,[0,7.5,7],[52,0,0])(sin(r)*l/2,-cos(r)*l/2,-.25*abs(i),3,l,1,paint,[0,0,-a])
  }
  fan(part('tail','body',[0,7.5,7]),0,9,'owl_quill_left')
  for(const s of sides){
   const t=part('tail_'+side(s),'tail',[0,7.5,7]),paint='owl_quill_'+side(s)
   fan(t,s,8,paint);fan(t,2*s,7,paint)
  }
  for(const s of sides){
   const n=side(s),t=part('thigh_'+n,'body',[s*3,7,0])
   t(s*3,3.5,0,4,4,4,'owl_pants')
   const f=part('foot_'+n,'thigh_'+n,[s*3,4,0])
   f(s*3,2.25,0,2,2,2,'owl_shank')
   const toes=frame(f,[s*3,2.75,-.5],[42,0,0])
   for(const x of [-1,0,1])toes(x*1.1,0,-1.5,1,1,4,'owl_toe',[0,-x*14,0])
   toes(0,-.25,1.75,1,1,2,'owl_toe',[0,180,0])
  }
  for(const s of sides){
   const n=side(s),root=[s*7,11.5,1],tilt=[wingTilt,0,0]
   // Local axes of a wing: x runs to its tip, -y to the feather tips, z to its upper side.
   const place=(bone,at)=>{
    const f=frame(bone,at,tilt)
    const box=(x,y,z,w,h,d,paint,a=0)=>f(s*x,y,z,w,h,d,paint,[0,0,-s*a])
    // A flight feather hangs from its root and leans outward by an angle.
    box.quill=(x,y,z,a,l)=>{const r=a*PI/180;box(x+l/2*sin(r),y-l/2*cos(r),z,3,l,1,'owl_quill_'+n,a)}
    return box
   }
   const w=place(part('wing_'+n,'body',root),root)
   w(3.1,.4,0,8,2,3,'owl_arm',10)
   w(3.6,-1.75,0,7,3,2,'owl_covert_'+n,10)
   w.quill(1.5,-2,.5,-2,8);w.quill(4,-1.75,.25,2,9);w.quill(6.25,-1.25,0,6,9)
   const wrist=add(root,linear(rotation(tilt),[s*7,1,0]))
   const f=place(part('hand_'+n,'wing_'+n,wrist),wrist)
   f(1.75,-.5,-.25,5,2,2,'owl_arm',-14)
   f(1.25,-2.5,-.25,4,3,2,'owl_covert_'+n,-14)
   f.quill(.75,-1.5,-.25,11,10);f.quill(2,-1.5,-.5,22,10)
   const knuckle=add(wrist,linear(rotation(tilt),[s*3,-.9,0]))
   const p=place(part('tip_'+n,'hand_'+n,knuckle),knuckle)
   p.quill(.25,-.5,-.75,36,11);p.quill(.75,-.4,-1,52,10);p.quill(1,-.2,-1.25,70,8)
   f(0,.5,-.4,2,2,2,'crystal')
  }
 },
 follow:[
  {bone:'tuft_left',hz:3.3,damp:.3,limit:16},
  {bone:'tuft_right',hz:3.9,damp:.3,limit:16},
  {bone:'tail',hz:2.3,damp:.4,limit:14,gain:.7}
 ],
 pose(q){
  const {action,t,u,move,turn,key}=q
  const both=f=>{for(const s of sides)wing(q,s,f(s))}
  const legs=(thigh,foot)=>{for(const s of sides){turn('thigh_'+side(s),thigh*(1+s*.08),0,0);turn('foot_'+side(s),foot,0,0)}}
  // The head hangs almost still in space while the body works below it.
  const steady=(y,pitch,up=0)=>{move('head',0,up-y*.75,0);turn('head',-pitch,0,0)}
  if(action==='idle'){
   // Five shallow beats. They calm down while it looks aside.
   const calm=hold(t,.7,1.2,2.6,3.2),p=5*u+.21,amp=22-8*calm,y=-1.05*(1-.4*calm)*(stroke(p-.14)-stroke(.07))
   both(()=>flap(p,amp,2-3*calm))
   move('body',.3*wave(u),y,0)
   turn('body',1.2*drag(p),0,1.5*wave(u,.1))
   steady(y,1.2*drag(p),.9*hold(t,1.6,1.74,2.35,2.6))
   turn('head',key([[0,0],[1.6,0],[1.72,-5],[2.5,-5],[2.7,0]]),key([[0,0],[.95,0],[1.12,33,'out'],[2.7,33],[2.88,-14,'out'],[3.35,-14],[3.5,0,'out'],[4,0]]),key([[0,0],[1.6,0],[1.74,14,'out'],[2.35,14],[2.55,0],[4,0]]))
   legs(6+3*wave(u,.2,2),5*wave(u,.45,2))
   spread(q,2.5*drag(p-.1))
  }
  if(action==='fly'){
   const p=u+.72,y=-1.7*stroke(p-.13)
   both(()=>flap(p,40,2,{pitch:14}))
   move('body',0,y,-1)
   turn('body',15+3*drag(p),0,0)
   steady(y,14+3*drag(p))
   legs(44+4*wave(u,.3),26)
   turn('tail',14-6*drag(p-.12),0,0)
   spread(q,5+5*drag(p-.05))
  }
  if(action==='attack'){
   // It climbs, throws the talons forward, drops on its target and beats twice to get back.
   const climb=hold(t,.1,1.05,1.28,1.46),dive=hold(t,1.3,1.5,1.68,2.35),beats=(t-1.72)/.44
   const env=t<1.72?0:1-smooth((t-2.08)/.42),up=hold(t,.15,1.05,1.7,1.82)
   q.drift(0,4.5*climb-.8*dive+1.8*beat(t,2,.24),2.5*climb-9.5*dive)
   const lean=-10*climb-25*dive
   turn('body',lean,0,0)
   turn('head',.72*-lean,0,0)
   move('head',0,.4*dive,-1.2*dive)
   const grab=hold(t,.55,1.2,1.72,2.3)
   for(const s of sides){move('thigh_'+side(s),s*.5*grab,-.5*grab,-3.5*grab);turn('thigh_'+side(s),-52*grab-6*dive,0,-s*5*grab);turn('foot_'+side(s),-14*grab-10*dive,0,0)}
   const trail=hold(t,1.28,1.46,1.6,1.8)
   both(()=>{
    const f=flap(beats,32*env*(1-up))
    return {raise:f.raise+13*env*(1-up)+42*up-4*trail,fold:f.fold+12*climb+10*trail,bend:f.bend+7*up-12*trail,pitch:f.pitch,sweep:f.sweep+10*trail-6*climb}
   })
   turn('tail',8*climb+32*dive,0,0)
   spread(q,6*climb+10*dive)
  }
  if(action==='ranged'){
   // It brakes on spread wings, holds its breath and is thrown back by the shot.
   const load=hold(t,.1,.95,1.36,1.46),kick=key([[0,0],[1.38,0],[1.56,1,'out'],[1.75,.85],[2.45,0],[2.8,0]])
   const beats=(t-1.72)/.48,own=smooth((t-1.7)/.12),env=t<1.7?0:own*(1-smooth((t-2.1)/.6)),shake=load*Math.sin(t*38)
   move('body',0,-1.1*load+1.4*kick,.5*load+4.2*kick)
   turn('body',4*load-17*kick,0,0)
   turn('head',-3*load+9*kick,0,0)
   both(s=>{
    const f=flap(beats,28*env)
    return {raise:f.raise+7*env+26*load+28*kick*(1-own)+s*.5*shake,sweep:f.sweep-7*load-10*kick*(1-own),fold:f.fold-10*load,bend:f.bend+9*load+.8*shake,pitch:f.pitch-6*load}
   })
   legs(-14*load+30*kick,-8*load+12*kick)
   turn('tail',-5*load+14*kick,0,0)
   spread(q,9*load+3*kick)
  }
  if(action==='hit'){
   const k=key([[0,0],[.09,1,'out'],[.3,-.2],[.5,0]]),late=key([[0,0],[.04,0],[.15,1,'out'],[.34,-.15],[.5,0]])
   move('body',0,.7*k,2.3*k)
   turn('body',-12*k,0,5*k)
   turn('head',7*late,-9*late,-8*late)
   both(s=>({raise:(18+s*5)*(s>0?k:late),fold:12*late,bend:-6*k}))
   legs(-18*late,8*late)
   spread(q,6*k)
  }
  if(action==='death'){
   // The left wing gives out first. It tumbles, wraps itself in its wings and stays where it falls.
   const fail=smooth((t-.05)/.3),wrap=smooth((t-.35)/.5),fall=key([[0,0],[.22,-.12],[.82,1,'in'],[.92,.93],[1.03,1]])
   turn('body',key([[0,0],[.25,-12],[.8,18],[1.05,15]]),10*wrap,key([[0,0],[.35,16],[.6,22],[.84,2],[1.05,6]]))
   turn('head',key([[0,0],[.3,-10],[.8,8],[.95,17],[1.1,13]]),-10*wrap,key([[0,0],[.4,-9],[.85,6],[1.1,13]]))
   move('head',0,1.1*wrap,-1.2*wrap)
   wing(q,1,{raise:-34*fail*(1-wrap)+3*wrap,sweep:78*wrap,pitch:-36*wrap,fold:30*fail*(1-wrap)-4*wrap,bend:-10*fail*(1-wrap)})
   const flail=1-smooth((t-.3)/.35)
   wing(q,-1,{raise:18*beat(t,.24,.2)-18*beat(t,.46,.14)+3*wrap,sweep:78*wrap,pitch:-36*wrap,fold:10*fail*flail-4*wrap})
   legs(-64*wrap,-12*wrap)
   turn('tail',26*wrap,0,0)
   spread(q,-5*wrap)
   move('body',0,-lowest(q)*Math.max(0,fall)+(fall<0?-6*fall:0),0)
  }
  if(action==='summon'){
   // It rises wrapped in its wings, opens them near the top and catches itself with one beat.
   const wrap=1-smooth((t-.4)/.52),p=(t-.78)/.42,env=hold(t,.6,.84,.94,1.2)
   both(()=>{const c=closed(wrap),f=flap(p,20*env);return {raise:c.raise+f.raise,sweep:c.sweep+f.sweep*env,pitch:c.pitch+f.pitch,fold:c.fold+f.fold,bend:f.bend}})
   move('body',0,2.2*beat(t,.92,.22)-.5*beat(t,1.1,.1),0)
   turn('body',12*wrap-6*beat(t,.9,.2),0,0)
   turn('head',14*wrap,0,0)
   move('head',0,0,-1*wrap)
   legs(-48*wrap,-10*wrap)
   turn('tail',14*wrap,0,0)
   spread(q,-4*wrap+7*beat(t,.92,.2))
  }
 }
}
