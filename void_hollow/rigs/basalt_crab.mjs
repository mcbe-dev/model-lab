// Basalt crab: a low slab of a crab with one huge pincer and one small one.
// The arms are posed by the place of the wrist and the heading of the claw. A two-link solver finds the elbow.
import {sides,side,key,hold,beat,wave,smooth,mix,step,clamp} from './kit.mjs'
import {mul,apply,linear,boneMatrix,rotation,euler,turnBack,add,sub,times,dot,cross,unit} from './matrix.mjs'
import {rock,violet,gem,ivory} from './paints.mjs'
const {sin,cos,PI,abs,hypot,asin,atan2,min,max,round,sqrt,floor}=Math
const deg=180/PI,ink='080411',soot='10091b'

// ---- paint ----
// Carapace tile. The outer and the front edge catch the light, the inner edges fall into the seam.
const tile=(s,seed=1)=>f=>{
 const o=s>0?f.W-1-f.i:s<0?f.i:min(f.i,f.W-1-f.i)
 if(f.face==='bottom')return violet[f.edge===0?0:1]
 if(f.side<4)return f.y===0?rock[f.around%7===3?5:6]:f.y===f.h-1?rock[1]:rock[4]
 if(f.k===0||s&&o===0)return rock[6]
 if(f.k===f.D-1||s&&o===f.W-1)return rock[2]
 if(!s&&o===0)return rock[3]
 // one broken shine per tile, high on the slope
 if(f.k===1)return rock[o<f.W-3?5:4]
 if(o===1+(f.k&1)&&f.k<f.D-2)return rock[6]
 return rock[f.noise(seed,2)>.62?3:f.k<f.D-2?5:4]
}
// Violet lip of the shell. It runs around every wall and turns to shadow under the tiles.
const lip=f=>{
 if(f.face==='bottom')return rock[f.edge===0?1:f.noise(4)>.5?2:1]
 if(f.face==='top'){
  const e=min(f.i,f.W-1-f.i,f.k)
  return e===0?violet[4]:e===1?violet[(f.i+f.k)%5===0?2:3]:e===2?violet[1]:rock[f.noise(5)>.5?2:1]
 }
 const c=f.around%5
 return f.y===0?violet[c===4?3:4]:f.y===f.h-1?violet[c===4?0:1]:violet[c===4?1:c===0?3:2]
}
const belly=f=>{
 if(f.face==='bottom')return f.X<1?violet[1]:f.k%3===0?violet[2]:violet[f.edge===0?3:4]
 if(f.face==='top')return violet[f.noise(2)>.5?1:0]
 return f.y===0?violet[0]:f.y===f.h-1?violet[4]:violet[f.around%4===0?1:3]
}
// Limb: the front is the far end. It darkens towards the body and carries a lit ridge.
const limb=f=>{
 const far=f.k/max(1,f.D-1)
 if(f.face==='bottom')return rock[far<.4?2:1]
 if(f.face==='top')return rock[f.k===0?6:far<.5?5:far<.8?4:3]
 if(f.side%2)return rock[f.y===0?6:f.y===f.h-1?1:3]
 return rock[f.y===0?far<.7?6:5:f.y===f.h-1?1:far<.5?4:3]
}
const joint=f=>{
 if(f.face==='top')return violet[f.k===0?4:f.k===f.D-1?2:3]
 if(f.face==='bottom')return violet[f.edge===0?0:1]
 return violet[f.y===0?3:f.y===f.h-1?1:2]
}
const toe=f=>f.side===1||f.k===0?soot:rock[f.face==='top'?4:f.face==='bottom'?0:f.k>f.D-2?3:2]
// Eye housing: a lit basalt frame in front, a violet cap behind it with an uneven border.
const housing=f=>{
 const border=3+[0,0,1,0,0,-1,0,1][(f.side<4?f.j:f.i)%8]
 if(f.side===1)return rock[f.y===0||f.x===0?6:f.y===f.h-1||f.x===f.w-1?3:5]
 if(f.side===3)return violet[f.y===0?3:f.edge===0?1:f.noise(6)>.6?1:2]
 if(f.k<border-1){
  if(f.face==='bottom')return rock[f.k===0?3:1]
  if(f.face==='top')return rock[f.k===0?6:5]
  return rock[f.y===0?6:f.y===f.h-1?2:f.k===0?5:4]
 }
 if(f.k===border-1)return f.face==='bottom'?rock[0]:rock[2]
 if(f.face==='bottom')return violet[f.edge===0?0:1]
 if(f.face==='top')return violet[f.k===border?4:3]
 return violet[f.y===0?4:f.y>=f.h-2?1:f.k===border?3:2]
}
const socket=f=>f.side===1?f.edge===0?soot:ink:housing(f)
// Palm: basalt at the wrist, violet towards the fingers, with a drawn uneven border.
const palm=cut=>f=>{
 const n=[0,0,1,1,0,-1,-1,0,1,0][(f.side<4?f.j:f.i)%10],k=f.k+n,v=k<cut
 if(f.face==='bottom')return v?violet[k<cut-2?1:0]:rock[1]
 if(f.face==='top')return v?violet[f.edge===0?4:3]:rock[f.edge===0?6:5]
 if(k===cut)return rock[f.y===0?4:1]
 if(f.y===0)return v?violet[4]:rock[6]
 if(f.y===f.h-1)return v?violet[0]:rock[1]
 if(v)return violet[f.y<=f.h*.36?3:f.y<f.h*.75?2:1]
 return rock[f.y<f.h*.5?5:3]
}
// Pincer finger: bright ridge, dark cutting edge. `up` marks the lower finger, whose edge lies on top.
const nip=up=>f=>{
 const y=up?f.h-1-f.y:f.y
 if(f.side>=4)return violet[(f.face==='top')===!up?f.edge===0?4:3:f.edge===0?1:0]
 return violet[y===0?up?2:4:y===f.h-1?up?3:1:up?2:3]
}
const tooth=f=>rock[f.face==='top'?6:f.face==='bottom'?3:5]
// Only the outermost texel of a finger is ivory. The rest belongs to the violet finger.
const tip=f=>f.side===1||f.k===0?ivory[f.face==='bottom'?2:f.side===1||f.face==='top'?4:3]:violet[f.face==='top'?4:f.face==='bottom'?2:f.k===1?4:3]
const prism=f=>{
 if(f.side>=4)return gem[f.face==='top'?6:2]
 const up=1-f.y/max(1,f.h-1)
 return gem[clamp(round(2+3*up+(f.x===0?1:f.x===f.w-1?-1:0)+((f.x+f.y)%4===1?1:0)),0,7)]
}
// Barnacle: ribbed cone with a dark mouth.
const crust=f=>f.face==='top'?f.edge===0?violet[4]:ink:f.face==='bottom'?rock[f.edge===0?1:0]:f.around%2?violet[f.y===0?4:3]:rock[f.y===0?6:4]
const mouth=f=>f.face==='bottom'?violet[1]:f.face==='top'?violet[4]:violet[f.y===0?4:f.y===f.h-1?2:3]
const maw=f=>f.side===4||f.side===5?rock[f.k===0?1:0]:f.y===0?rock[1]:f.x%3===1?rock[0]:ink
const serration=f=>f.face==='top'?rock[f.edge===0?6:5]:f.face==='bottom'?rock[1]:rock[f.y===0?6:2]

// ---- geometry ----
// A local frame: boxes are placed by their center in it and turn with it. The nose points to -z.
const frame=(at,turn)=>({at,R:rotation(turn)})
const inner=(f,at,turn=[0,0,0])=>({at:add(f.at,linear(f.R,at)),R:mul(f.R,rotation(turn))})
const fill=(put,f,s,list)=>list.forEach(([x,y,z,w,h,d,paint,tilt=[0,0,0]])=>{
 const c=add(f.at,linear(f.R,[s*x,y,z]))
 put(c[0],c[1]-h/2,c[2],w,h,d,paint,euler(mul(f.R,rotation([tilt[0],s*tilt[1],s*tilt[2]]))))
})
// A bar from a to b. `from` and `to` move its ends along the line.
const bar=(put,a,b,w,h,d,paint,at=.5)=>{
 const v=sub(b,a),l=hypot(...v),c=mix(a,b,at)
 put(c[0],c[1]-h/2,c[2],w,h,d,paint,[-asin(v[1]/l)*deg,atan2(-v[0],-v[2])*deg,0])
}
// Claws in their own frame: wrist at the origin, broad side outwards. Values: center, size, paint, tilt.
const big={
 turn:[3,48,0],hinge:[0,3,-7],gap:-7,
 palm:[
  [0,.3,.2,4,4,4,'crab_joint'],
  [0,.6,-4.3,5,9,7,'crab_palm'],
  [2.1,.8,-4.6,3,7,6,'crab_palm'],
  [0,5.3,-3.7,4,2,6,'crab_palm',[-7,0,0]],
  [0,-4.1,-5.5,4,2,6,'crab_palm'],
  [.4,-2.5,-9.5,4,4,6,'crab_nip_low'],
  [.4,-2,-13.2,3,3,4,'crab_nip_low',[-15,0,0]],
  [.4,-.5,-15.4,2,2,3,'crab_tip',[-42,0,0]],
  [.4,-.4,-9.4,2,1,2,'crab_tooth'],[.4,-.4,-12.2,2,1,1,'crab_tooth']],
 finger:[
  [0,.3,.5,5,4,3,'crab_joint'],
  [.4,1.3,-3,4,4,5,'crab_nip',[-10,0,0]],
  [.4,1.5,-6.6,3,3,5,'crab_nip',[16,0,0]],
  [.4,-.5,-9.2,2,2,3,'crab_tip',[52,0,0]],
  [.4,-1,-3.4,2,1,2,'crab_tooth'],[.4,-.7,-6.2,2,1,1,'crab_tooth',[14,0,0]]]
}
const small={
 turn:[-26,10,0],hinge:[0,1.7,-4.6],gap:-12,
 palm:[
  [0,.1,.2,3,3,3,'crab_joint'],
  [0,.3,-2.7,3,6,5,'crab_palm_small'],
  [1.2,.2,-2.9,3,4,4,'crab_palm_small'],
  [.1,-1.6,-6.3,2,2,4,'crab_nip_low'],
  [.1,-1.3,-8.6,2,2,2,'crab_nip_low',[-16,0,0]],
  [.1,-.4,-10,1,1,2,'crab_tip',[-40,0,0]]],
 finger:[
  [0,.2,.3,4,2,2,'crab_joint'],
  [.1,.8,-1.9,2,2,4,'crab_nip',[-8,0,0]],
  [.1,.7,-4.4,2,2,2,'crab_nip',[18,0,0]],
  [.1,-.3,-5.7,1,1,2,'crab_tip',[44,0,0]]]
}
const arms={
 left:{s:1,shoulder:[8,5,-5.6],elbow:[13.4,5.8,-6.2],wrist:[15.2,5.9,-10.4],...big},
 right:{s:-1,shoulder:[-8,5,-5.6],elbow:[-13,6,-6],wrist:[-14,6.4,-10],...small}
}
// Hip, knee, ankle and toe tip of the left legs, front to back.
const joints=[
 [[8,4.4,-.4],[13.6,8.2,-.8],[16.7,3.2,-1.2],[17.6,.1,-1.4]],
 [[8,4.4,2.8],[13.8,8.6,4],[16.9,3.2,5],[17.8,.1,5.2]],
 [[6.6,4.4,6],[11.1,8.2,9.6],[13.5,3.2,12.2],[14.1,.1,12.9]]
]
const legs=Object.fromEntries(sides.flatMap(s=>joints.map((_,i)=>[side(s)+'_'+i,{hip:'femur_'+side(s)+'_'+i,knee:'tibia_'+side(s)+'_'+i,foot:'foot_'+side(s)+'_'+i,splay:true}])))
// The two tripods. The hind foot lands a moment before the front one.
const tripod={left_2:0,right_1:.03,left_0:.06,right_2:.5,left_1:.53,right_0:.56}

export default {
 id:'basalt_crab',
 description:'A wide, stubborn crab like a walking slab of basalt. One pincer is huge, the other small, and a single eye peers out on a short stalk.',
 attack:'The crab raises both pincers high and wide, clacks them once, lunges and snaps them shut in front of its eye.',
 center:8,span:46,
 props:{friend:true,airborne:false,collision:{width:1.2,height:.9},movement:'Six legs step in alternating tripods. The shell stays low and level while the pincers sway against the steps.'},
 lengths:{idle:5,walk:.8,run:.4},
 paints:{
  crab_tile_left:tile(1),crab_tile_right:tile(-1,2),crab_tile:tile(0,3),crab_lip:lip,crab_socket:socket,crab_belly:belly,crab_limb:limb,crab_joint:joint,crab_toe:toe,crab_serration:serration,
  crab_housing:housing,crab_palm:palm(3),crab_palm_small:palm(3),crab_nip:nip(false),crab_nip_low:nip(true),crab_tooth:tooth,crab_tip:tip,
  crab_prism:prism,crab_crust:crust,crab_mouth:mouth,crab_maw:maw
 },
 legs,
 follow:[{bone:['feeler_left','feeler_right'],hz:3.4,damp:.28,limit:32}],
 build(part){
  const body=part('body',null,[0,5,0])
  // pale belly and three violet tiers, wide in front and narrow behind
  body(0,2,-.4,14,3,11,'crab_belly')
  body(0,2.5,5.6,9,3,4,'crab_belly')
  body(0,4.6,-3.6,24,3,7,'crab_lip')
  body(0,4.4,1.8,21,3,7,'crab_lip')
  body(0,4.1,6,15,3,5,'crab_lip')
  // crown and the sloped tiles around it
  body(0,7.2,1,17,2,11,'crab_lip')
  body(0,8.6,-2.8,8,2,6,'crab_tile',[5,0,0])
  body(0,9.3,1.8,9,2,6,'crab_tile',[-3,0,0])
  body(0,7.7,6.3,9,2,6,'crab_tile',[-22,0,0])
  for(const s of sides){
   const n='crab_tile_'+side(s)
   body(s*7.6,7.4,-3.9,8,2,6,n,[5,0,-s*17])
   body(s*7.4,7.6,1.4,7,2,6,n,[-2,0,-s*21])
   body(s*5.9,6.4,6,5,2,5,n,[-17,0,-s*22])
   // side teeth
   body(s*11.8,5,-6,3,2,3,'crab_serration',[0,45,0])
   body(s*12,4.9,-2.6,3,2,3,'crab_serration',[0,45,0])
   body(s*10.5,4.7,3.4,3,2,3,'crab_serration',[0,45,0])
  }
  body(6.4,8.4,3.6,2,7,2,'crab_prism',[-16,0,-14])
  body(8.8,7.4,1.4,2,5,2,'crab_prism',[6,20,-34])
  body(4.4,8.4,6.4,1,4,1,'crab_prism',[-30,0,-6])
  body(-8,8,-1.6,4,3,4,'crab_crust',[0,20,18])
  body(-6,8.7,2.2,3,2,3,'crab_crust',[0,-12,16])
  // eye on its stalk
  const stalk=part('stalk','body',[0,6.6,-4.6])
  stalk(0,6.6,-6.2,6,4,5,'crab_joint',[24,0,0])
  const head=part('head','stalk',[0,9.4,-7.2])
  head(0,9.1,-8.3,8,8,5,'crab_socket')
  head(0,9.1,-10.9,8,8,1,'iris')
  head(0,8,-8.4,8,2,7,'crab_housing')
  for(const s of sides){
   head(s*5,9.6,-8.5,2,7,7,'crab_housing')
   head(s*2.6,16.8,-8.6,5,2,7,'crab_housing',[0,0,-s*9])
  }
  head(0,10,-5.4,6,6,2,'crab_housing')
  body(0,2.6,-6.2,6,3,2,'crab_maw')
  for(const s of sides){
   const n=side(s)
   const jaw=part('mouth_'+n,'body',[s*2.8,5,-6.8])
   jaw(s*1.6,2.4,-7.4,3,3,1,'crab_mouth')
   jaw(s*1.1,1.4,-7.8,1,2,1,'crab_mouth')
   const feeler=part('feeler_'+n,'body',[s*7,7.4,-6.4])
   feeler(s*8.1,7.9,-7.8,1,1,4,'crab_joint',[-24,-s*38,0])
   const arm=arms[n],f=frame(arm.wrist,arm.turn)
   const heavy=s>0
   const upper=part('arm_'+n,'body',arm.shoulder),lower=part('wrist_'+n,'arm_'+n,arm.elbow)
   bar(upper,arm.shoulder,arm.elbow,heavy?4:3,heavy?4:3,6,'crab_limb')
   bar(lower,arm.elbow,arm.wrist,heavy?4:3,heavy?5:4,4,'crab_limb',.45)
   const claw=part('claw_'+n,'wrist_'+n,arm.wrist)
   fill(claw,f,s,arm.palm)
   const g=inner(f,arm.hinge,[arm.gap,0,0]),finger=part('finger_'+n,'claw_'+n,g.at)
   fill(finger,g,s,arm.finger)
   joints.forEach((points,i)=>{
    const [hip,knee,ankle,end]=points.map(([x,y,z])=>[s*x,y,z]),id=n+'_'+i
    const femur=part('femur_'+id,'body',hip),tibia=part('tibia_'+id,'femur_'+id,knee),foot=part('foot_'+id,'tibia_'+id,ankle)
    bar(femur,hip,knee,2,3,7,'crab_limb')
    bar(tibia,knee,ankle,2,3,2,'crab_joint',0)
    bar(tibia,knee,ankle,2,2,6,'crab_limb',.55)
    bar(foot,ankle,end,1,2,2,'crab_joint',.1)
    bar(foot,ankle,end,1,1,3,'crab_toe',.56)
   })
  }
 },
 pose(q){acts[q.action](q)}
}

// ---- motion ----
const basis=(u,n)=>{const w=cross(u,n);return [u[0],n[0],w[0],0,u[1],n[1],w[1],0,u[2],n[2],w[2],0]}
// Elbow that lies towards the pole, and the frames of both links.
const bend=(S,T,A,B,pole)=>{
 const aim=sub(T,S),D=clamp(hypot(...aim),abs(A-B)+.05,A+B-.05),u=unit(aim)
 const p=unit(sub(pole,times(u,dot(pole,u)))),c=clamp((A*A+D*D-B*B)/(2*A*D),-1,1)
 const a=add(times(u,A*c),times(p,A*sqrt(1-c*c))),b=sub(times(u,D),a),n=unit(cross(p,u))
 return [basis(unit(a),n),basis(unit(b),n)]
}
// Corners of each claw in its own frame, palm and finger apart.
const shells=Object.fromEntries(Object.entries(arms).map(([n,{s,palm,finger}])=>[n,[palm,finger].map(list=>list.flatMap(([x,y,z,w,h,d,,tilt=[0,0,0]])=>{
 const R=rotation([tilt[0],s*tilt[1],s*tilt[2]])
 return [...Array(8).keys()].map(i=>add([s*x,y,z],linear(R,[w,h,d].map((v,k)=>(i>>k&1?.5:-.5)*v))))
}))]))
// Lowest point of a claw above the floor, for a wrist place, a heading and an opening.
const lowest=(n,body,at,R,open)=>{
 const {s,hinge,gap}=arms[n],G=mul(R,rotation([gap-open,0,0])),H=linear(R,[s*hinge[0],hinge[1],hinge[2]]),[palm,finger]=shells[n]
 return min(...[...palm.map(v=>linear(R,v)),...finger.map(v=>add(H,linear(G,v)))].map(v=>apply(body,add(at,v))[1]))
}
const trunk={pivot:[0,5,0]},level={position:[0,0,0],rotation:[0,0,0]}
const spare=Object.fromEntries(Object.entries(arms).map(([n,a])=>[n,min(.2,lowest(n,boneMatrix(trunk,level),a.wrist,rotation(a.turn),0))]))
// Pose of one arm: wrist outwards, up and back, claw pitch, inward yaw and roll, opening of the finger.
// A claw never enters the floor: the wrist gives way upwards. Pose the body first.
function reach(q,n,[x=0,y=0,z=0,pitch=0,yaw=0,roll=0,open=0]){
 const {s,shoulder,elbow,wrist,turn,gap}=arms[n],A=hypot(...sub(elbow,shoulder)),B=hypot(...sub(wrist,elbow)),pole=sub(elbow,shoulder)
 const [u0,v0]=bend(shoulder,wrist,A,B,pole)
 const R=rotation(turn),heading=rotation([turn[0]+pitch,turn[1]+s*yaw,turn[2]+s*roll]),to=add(wrist,[s*x,y,z])
 to[1]+=max(0,spare[n]-lowest(n,boneMatrix(trunk,q.bones.body??level),to,heading,open))
 const [u,v]=bend(shoulder,to,A,B,pole),upper=mul(u,turnBack(u0)),lower=mul(v,turnBack(v0))
 const claw=mul(heading,turnBack(R))
 q.turn('arm_'+n,...euler(upper))
 q.turn('wrist_'+n,...euler(mul(turnBack(upper),lower)))
 q.turn('claw_'+n,...euler(mul(turnBack(lower),claw)))
 const H=mul(R,rotation([gap,0,0]))
 q.turn('finger_'+n,...euler(mul(mul(H,rotation([-open,0,0])),turnBack(H))))
}
const each=fn=>sides.forEach(s=>fn(s,side(s)))
const chew=(q,k,phase=0)=>each((s,n)=>q.turn('mouth_'+n,0,-s*(9+9*sin(q.t*13+s*1.2+phase))*k,s*4*k))
const plus=(...list)=>list.reduce((a,b)=>a.map((v,i)=>v+(b[i]??0)),[0,0,0,0,0,0,0])
const calm=[0,0,0,0,0,0,0],outward=name=>name.startsWith('left')?1:-1
// Steps of one foot along z: [from, to, mark, lift]. The first tripod leads.
const pace=(q,name,list)=>{
 let z=0,y=0
 for(const [a,b,mark,lift] of list){const u=clamp((q.t-a)/(b-a));z=mix(z,mark,smooth(u));y+=lift*sin(PI*u)}
 q.foot(name,{z,y})
}
const leads=name=>tripod[name]<.4
const acts={idle,walk:q=>march(q,false),run:q=>march(q,true),jump,attack,ranged,hit,summon,death}
// Rests with working mouth parts, looks around in stops, picks at the mouth with the small claw and tests the big one.
function idle(q){
 const {t,u}=q
 q.move('body',.15*wave(u,.3),.25*wave(u,0,2),0)
 q.turn('body',.6*wave(u,.2,2),.5*wave(u,.6),.5*wave(u,.1))
 const look=q.key([[0,0],[.5,0],[.65,22],[1.25,22],[1.45,-6],[2.5,-6],[2.65,-26],[3.05,-26],[3.25,16],[4.2,16],[4.45,0]])
 q.turn('stalk',1.5*wave(u,.12,2)+q.key([[0,0],[1.4,0],[1.6,4],[2.4,4],[2.65,0]]),.3*look,-.12*look)
 q.turn('head',q.key([[0,0],[1.4,0],[1.55,7],[2.4,7],[2.6,-5],[3.1,-5],[3.3,5],[4.1,5],[4.4,0]])+wave(u,.3,2),.75*look,.08*look)
 chew(q,.25+.75*hold(t,1.5,1.8,2.7,3.2))
 // three small picks at the mouth
 const pick=hold(t,1,1.5,2.2,2.7),nibble=beat(t,1.6,.13)+beat(t,1.86,.13)+beat(t,2.12,.13)
 reach(q,'right',plus([.1*wave(u,.3),.25*wave(u,.1,2),0,1.5*wave(u,.2,2),0,0,0],[-1.6*pick,-.6*pick,1.6*pick,16*pick-5*nibble,54*pick+5*nibble,0,8*pick-14*nibble]))
 const lift=hold(t,2.9,3.4,3.9,4.6),snap=q.key([[0,0],[2.95,0],[3.45,26],[3.75,28],[3.85,-6,'in'],[4.1,-5],[4.6,0]])
 reach(q,'left',plus([.1*wave(u,.4),.3*wave(u,.05,2),0,1.3*wave(u,.15,2),0,0,1.5*wave(u,.3,2)],[.6*lift,.9*lift,0,-9*lift,-8*lift,0,snap]))
}
// Alternating tripods. The run tips the shell and turns it a little across its way, as crabs do.
function march(q,fast){
 const {u}=q
 for(const [name,at] of Object.entries(tripod)){
  const {z,y,pitch}=step(u,{at,duty:fast?.45:.58,stride:fast?5.2:4.8,lift:fast?2.6:2.1,roll:5,heel:5})
  q.foot(name,{z:z+(fast?[-.5,0,.4][name.at(-1)]:0),y,pitch,x:outward(name)*.5*sin(PI*clamp(y/2))})
 }
 q.move('body',(fast?.5:.35)*wave(u,.05),(fast?.55:.22)*wave(u,.12,2)-(fast?.05:.3),fast?.3*wave(u,.3,2):0)
 q.turn('body',(fast?4:0)+(fast?1.6:.7)*wave(u,.3,2),(fast?5:0)+(fast?2:1.8)*wave(u,.1),(fast?4:0)+(fast?2:1.6)*wave(u,.02))
 // the eye stays level and looks where it goes
 q.turn('stalk',(fast?5:0)-.8*wave(u,.45,2),0,(fast?-2:0)-.9*wave(u,.1))
 q.turn('head',(fast?-8:0)-.5*wave(u,.4,2),(fast?-5:0)-1.8*wave(u,.13),(fast?-2:0)-.7*wave(u,.06))
 chew(q,fast?.2:.35)
 const a=fast?1.5:1,up=fast?2.2:.2
 reach(q,'left',[.3*a*wave(u,.2),up+.55*a*wave(u,.3,2),1*a*wave(u,.05),(fast?-6:0)+2.4*a*wave(u,.18,2),(fast?5:0)+3*a*wave(u,.1),2*a*wave(u,.25),3*wave(u,.4,2)-(fast?6:0)])
 reach(q,'right',[.3*a*wave(u,.7),up+.6*a*wave(u,.52,2),-1*a*wave(u,.08),(fast?-4:0)+3*a*wave(u,.4,2),(fast?5:0)-3.4*a*wave(u,.12),-2*a*wave(u,.3),4*wave(u,.1,2)-(fast?6:0)])
}
// Squats, kicks off with all six and folds legs and claws under the shell.
function jump(q){
 const {t}=q,k=smooth((t-.2)/.28),squat=beat(t,.1,.1)
 q.move('body',0,q.key([[0,0],[.1,-1.2],[.25,1.7,'out'],[.5,.8]]),0)
 q.turn('body',q.key([[0,0],[.1,3],[.27,-9],[.5,-4]]),0,0)
 q.turn('head',q.key([[0,0],[.1,-4],[.27,8],[.5,3]]),0,0)
 for(const name in legs)q.foot(name,{hang:smooth((t-.17)/.1),y:1.8*k,x:-outward(name)*2*k,pitch:14*k})
 each((s,n)=>reach(q,n,[-1.2*k,-1*squat+.6*k,1*k,-6*k+5*squat,8*k,0,(s>0?-5:-9)*k]))
}
// Settles, throws both pincers up and clacks once, leans back, rushes in and shuts them before the eye.
function attack(q){
 const {t}=q
 q.move('body',0,q.key([[0,0],[.28,-1.2],[.65,1.1],[.9,.8],[1.25,1.3],[1.5,-.9,'in'],[1.75,-.7],[2,-.2],[2.3,0]]),q.key([[0,0],[.28,.3],[1.2,1.8],[1.5,-6.4],[1.7,-6.8,'out'],[2.2,0]]))
 q.turn('body',q.key([[0,0],[.28,4],[.65,-9],[1.22,-12],[1.48,6],[1.75,4],[2.3,0]]),0,q.key([[0,0],[.65,-2],[1.25,2],[1.5,0],[2,1.5],[2.3,0]]))
 q.turn('stalk',q.key([[0,0],[.28,5],[.7,-3],[1.25,-6],[1.5,3,'in'],[1.8,0],[2.3,0]]),0,0)
 q.turn('head',q.key([[0,0],[.28,-6],[.65,11],[1.25,15],[1.5,-7,'in'],[1.8,-3],[2.3,0]]),0,q.key([[0,0],[.9,4],[1.25,-3],[1.5,0]]))
 for(const name in legs)pace(q,name,leads(name)?[[1.27,1.43,-6.4,1.7],[1.72,1.87,-3.2,1.4],[2.01,2.17,0,1.3]]:[[1.34,1.5,-6.4,1.7],[1.85,2.03,0,1.6]])
 chew(q,hold(t,.3,.5,1.2,1.5))
 const clack=beat(t,.92,.12)
 each((s,n)=>{
  const big=s>0,late=big?.05:0
  const up=big?[.8,3.6,1,-56,-26,0,0]:[1.2,3.4,1.4,-40,-20,0,0],back=plus(up,[.4,.4,1.2,-10,-6,0,0])
  const shut=big?[-.6,4.2,-.2,-2,9,0,0]:[-1.8,3.6,-2.4,12,52,0,0]
  const list=q.key([[0,calm],[.28+late,[-.6,-1,.4,6,8,0,0]],[.68+late,up],[1.17,back],[1.5,shut],[1.62,plus(shut,[0,-.5,0,4,0,0,0])],[1.8,shut],[2.3,calm]])
  list[6]=q.key([[0,0],[.3,big?-5:-8],[.7,24],[1.24,30],[1.4,30],[1.5,big?-9:-12,'in'],[1.85,big?-8:-11],[2.3,0]])-(big?34:38)*clack
  reach(q,n,list)
 })
}
// The open pincers hold the charge between them, tremble while it grows and spring apart when it leaves.
function ranged(q){
 const {t}=q,charge=hold(t,.5,1.3,1.36,1.42),buzz=sin(t*47)*charge
 q.move('body',0,q.key([[0,0],[.45,-1],[1.36,-1.2],[1.5,.6,'out'],[1.9,-.3],[2.6,0]]),q.key([[0,0],[.5,.4],[1.36,.8],[1.52,2.4,'out'],[2,1.6],[2.6,0]]))
 q.turn('body',q.key([[0,0],[.45,3],[1.36,4],[1.5,-7,'out'],[1.95,-2],[2.6,0]]),0,.4*buzz)
 q.turn('stalk',q.key([[0,0],[.45,-2],[1.38,-3],[1.52,-9,'out'],[2,-2],[2.6,0]]),0,0)
 q.turn('head',q.key([[0,0],[.45,-1],[1.38,-1],[1.52,12,'out'],[2.05,1],[2.6,0]]),0,0)
 each((s,n)=>{
  const big=s>0
  const near=big?[1.2,2.6,.6,-4,-19,0,9]:[1.4,2.4,-.4,10,14,0,9],full=plus(near,[.3,.3,-.3,-3,3,0,11]),far=big?[2.4,4,2.6,-30,-48,0,24]:[2.6,4.2,2.8,-26,-46,0,26]
  const list=q.key([[0,calm],[.55+(big?.06:0),near],[1.38,full],[1.54,far,'out'],[2.05,plus(far,[-.4,-1.6,-.6,12,12,0,-12])],[2.7,calm]])
  reach(q,n,plus(list,[0,.12*buzz,0,1.4*buzz*s,.8*buzz,0,2*buzz]))
 })
}
// Ducks behind the pincers.
function hit(q){
 const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.45,0]])
 q.move('body',-.5*k,-.9*k,1.1*k);q.turn('body',-3*k,4*k,4*k)
 q.move('stalk',0,-1.5*k,.6*k);q.turn('stalk',-4*k,0,0);q.turn('head',11*k,-8*k,-4*k)
 reach(q,'left',[-.6*k,1.5*k,.4*k,-8*k,5*k,0,-7*k])
 reach(q,'right',[-1*k,1.6*k,-.4*k,2*k,18*k,0,-12*k])
}
// Comes up as a folded slab, plants its legs, opens the pincers and shakes the dust off.
function summon(q){
 const {t}=q,limbs=1-smooth((t-.5)/.4),claws=1-smooth((t-.62)/.38),peek=q.key([[0,1],[.7,1],[.92,-.15],[1.08,0]])
 const shake=sin((t-.86)*42)*hold(t,.86,.94,1,1.16)
 q.move('body',0,-.6*beat(t,.92,.12),0)
 q.turn('body',0,2.4*shake,2.6*shake)
 for(const name in legs)q.foot(name,{hang:limbs,y:1.8*limbs,x:-outward(name)*2*limbs})
 q.move('stalk',0,-1.8*peek,.6*peek);q.turn('head',8*peek,-3*shake,0)
 each((s,n)=>reach(q,n,[-1.2*claws,.4*claws+.3*abs(shake),.8*claws,4*claws,(s>0?6:14)*claws,3*shake,(s>0?-6:-10)*claws+5*shake]))
}
// The right legs give way first, then the shell drops flat. The pincers fall open and the eye sinks to the floor.
function death(q){
 const {t}=q,drop=q.key([[0,0],[.14,-.2,'out'],[.5,1,'in'],[.58,.88,'out'],[.68,1,'in']])
 q.move('body',0,-1.9*drop,0)
 q.turn('body',0,0,q.key([[0,0],[.14,1.5],[.36,-5],[.52,0,'in']]))
 for(const name in legs){
  const first=name.startsWith('right')?0:.1,k=q.key([[0,0],[.12+first,0],[.46+first,1,'in']])
  q.foot(name,{x:outward(name)*2.6*k,y:.5*beat(t,.24+first,.12)})
 }
 each((s,n)=>q.move('mouth_'+n,0,.5*clamp(drop),2.3*clamp(drop)))
 const nod=q.key([[0,0],[.14,-.12,'out'],[.42,.25],[.74,1,'in'],[.82,.93,'out'],[.92,1,'in']])
 q.turn('stalk',54*nod,0,-8*nod);q.turn('head',-34*nod,0,-14*nod)
 const fall=q.key([[0,0],[.16,-.25,'out'],[.6,1,'in'],[.7,.94,'out'],[.8,1,'in']])
 const slack=q.key([[0,0],[.16,1],[.62,.2,'in'],[1,1]])
 reach(q,'left',times7([1.4,-1,1,4,-34,-58,0],fall,22*slack))
 reach(q,'right',times7([1.6,-2.2,1,26,-22,-50,0],fall,24*slack))
}
const times7=(list,k,open)=>[...list.slice(0,6).map(v=>v*k),open]
