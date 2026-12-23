// Starfin: a whale calf with a blunt basalt head, a pleated violet throat and a broad fluke.
import {side,sides,wave,hold,beat,key,mix,smooth,solid,corners,boneMatrices} from './kit.mjs'
import {rock,gem,ivory,violet,patch} from './paints.mjs'
import {rotation,euler,mul,apply,linear,add,sub} from './matrix.mjs'
const {atan2,hypot,round,ceil,floor,abs,min,max,PI}=Math
// Rings of the hull from the brow to the tail. The back is basalt, the belly violet.
// front, length, width, height of the crown, size of the bevel, depth of the flank, texels hidden in the ring before
const back={
 head:[-14.5,7,16,23,[3,3],10,0],
 chest:[-10,8,18,24,[3.5,4],9,0],
 loin:[-4.5,7,15,22.25,[3,3.5],9,2],
 rump:[.5,6,11,20,[2.5,2.5],7,2],
 hip:[5,6,8,18,[2,2],3,2]
}
const belly={
 throat:[-14,9,17,4.5,[3.5,3],3,0],
 chest:[-7.5,6,16,4.75,[3,3],4,0],
 loin:[-4.5,7,14,6,[3,3],3,2],
 rump:[.5,6,10,8.75,[2.5,2.5],3,2],
 hip:[5,6,7,11,[2,2],2,2]
}
// Stars and the threads between them: [z, texels below the flank's upper edge].
const chain=[[-13,6],[-9,3],[-5,6],[-1,2],[4,3]]
const thread=new Set()
for(let i=1;i<chain.length;i++){
 const [a,b]=chain[i-1],[c,d]=chain[i],n=max(abs(c-a),abs(d-b))
 for(let k=1;k<n;k++)thread.add(round(a+(c-a)*k/n)+' '+round(b+(d-b)*k/n))
}
const at=list=>(z,n)=>list.some(p=>p[0]===z&&p[1]===n)
const star=at(chain),near=(z,n)=>star(z-1,n)||star(z+1,n)||star(z,n-1)||star(z,n+1)
const crownStar=at([[-11,2],[-6,-3],[0,1]])
// Basalt skin. Streaks and stars use the place on the hull, so they run on from ring to ring.
const skin=(lane,[front,,,,,,hidden],s=1)=>f=>{
 const z=floor(front+f.k+.5)
 if(f.face==='back'||f.face==='front')return rock[f.y===0?4:f.noise(4)>.6?3:2]
 // Faces that only show between two rings
 if(lane==='flank'?f.side>=4:f.side%2===0||f.face==='bottom')return rock[(lane==='flank'?1:4)+(f.noise(5,1)>.6?1:0)]
 const across=lane==='bevel'?(s>0?f.i:f.W-1-f.i):lane==='flank'?f.j:abs(f.i-(f.W-1)/2)
 const n=patch(floor((z+64)/2),across+(lane==='bevel'?20:lane==='flank'?40:f.i),9,2)
 const shade=hidden&&f.k<=hidden?-2:0,fleck=f.noise(9,1)>.88?1:0
 if(lane==='flank'){
  if(shade)return rock[f.j<3?2:1]
  if(star(z,f.j))return gem[7]
  if(near(z,f.j))return gem[2]
  if(thread.has(z+' '+f.j))return violet[2]
  if(f.j===0)return rock[5]
  if(f.j===f.H-1)return rock[1]
  return rock[(f.j<f.H*.55?4:3)+(n>.78?1:n<.24?-1:0)]
 }
 if(lane==='bevel'){
  if(across===0)return rock[6+(shade&&-1)]
  return rock[4+shade+(n>.74?1:n<.22?-1:fleck)]
 }
 if(crownStar(z,f.i-(f.W>>1)))return gem[6]
 if(across>f.W/2-1)return rock[5+shade]
 return rock[4+shade+(n>.74?1:n<.3?-1:fleck)]
}
// Violet belly with long pleats: two lit texels and a groove.
const pleat=(lane,[front,,,,,,hidden])=>f=>{
 const z=floor(front+f.k+.5),n=f.side<4&&f.side%2===0?f.j:f.i-floor(f.W/2)
 if(f.face==='back'||f.face==='front'||f.face==='top')return violet[f.noise(3)>.65?1:0]
 const p=((n+(lane==='bevel'?1:0))%3+3)%3,run=patch(floor((z+64)/3),n+30,5,1)
 const dim=hidden&&f.k<=hidden?1:0
 if(p===0)return violet[run>.85?1:0]
 return violet[max(0,(p===1?3:2)-dim-(run<.2?1:0))]
}
const rim=(ramp,{seed=3,field=3,low=1,top=5}={})=>f=>{
 const n=f.noise(seed)
 if(f.side<4){
  if(f.y===0)return ramp[n>.8?top-1:top]
  if(f.y===f.h-1&&f.h>1)return ramp[low]
 }else if(f.edge===0&&f.face==='top')return ramp[top-(f.noise(seed,1)>.6?1:0)]
 return ramp[field+(n>.76?1:n<.26?-1:0)]
}
const blade=(s,end)=>f=>{
 const out=s>0?f.W-1-f.i:f.i,n=patch(floor((s>0?f.i:out)/2),f.k,6,2)
 if(end&&out===0)return f.k<2?ivory[4]:violet[f.k%2?3:4]
 if(f.face==='bottom')return violet[n>.66?2:1]
 if(f.k===0)return violet[f.y===0||f.face==='top'?4:2]
 if(f.k===f.D-1)return violet[f.face==='top'||f.y===0?3:2]
 return rock[f.face==='top'?(n>.7?5:n<.26?3:4):3]
}
const fluke=(s,seam,end)=>f=>{
 const c=blade(s,end)(f)
 return f.face==='top'&&f.k===seam?gem[3]:c
}
const paints={
 fin_face:f=>rock[f.edge===0?1:0],
 fin_brow:rim(rock,{seed:8,field:4,low:1,top:6}),
 fin_cheek:f=>{const n=f.noise(4);return rock[f.y===0?5:f.y===f.h-1?1:f.x===0||f.x===f.w-1?5:n>.7?4:3]},
 fin_lip:rim(violet,{seed:4,field:3,low:2,top:4}),
 fin_chin:f=>f.face==='front'?violet[f.i%3===0?0:f.y===0?1:f.y<3?3:2]:violet[f.noise(2)>.55?1:0],
 fin_ridge:rim(violet,{seed:6,field:2,low:1,top:4}),
 fin_stock:f=>{const n=f.noise(7);return f.face==='bottom'?violet[n>.5?2:1]:rock[f.edge===0&&f.face==='top'?5:n>.7?5:n<.3?3:4]},
 fin_keel:f=>violet[f.side%2===0&&f.side<4?(f.noise(2,1)>.5?2:1):f.i%3===0?0:f.i%3===1?3:2]
}
for(const [name,r] of Object.entries(back)){
 for(const lane of ['crown','flank'])paints['fin_'+name+'_'+lane]=skin(lane,r)
 for(const s of sides)paints['fin_'+name+'_bevel_'+side(s)]=skin('bevel',r,s)
}
for(const [name,r] of Object.entries(belly))for(const lane of ['keel','side','bevel'])paints['fin_'+name+'_'+lane]=pleat(lane,r)
for(const s of sides){
 paints['fin_blade_'+side(s)]=blade(s)
 paints['fin_tip_'+side(s)]=blade(s,true)
 paints['fin_fluke_'+side(s)]=fluke(s,3)
 paints['fin_lobe_'+side(s)]=fluke(s,3)
 paints['fin_point_'+side(s)]=fluke(s,-1,true)
}
// Boxes that turn together about a point. Positions are given as if the part were straight.
const lean=(put,at,turn)=>{
 const m=rotation(turn)
 return (x,y,z,w,h,d,paint,own=[0,0,0])=>{
  const c=add(at,linear(m,sub([x,y+h/2,z],at)))
  put(c[0],c[1]-h/2,c[2],w,h,d,paint,euler(mul(m,rotation(own))))
 }
}
// Half of a round hull: a crown, a wider band behind it and two bevels over the corner between them.
// `up` is 1 for the back and -1 for the belly.
const half=(put,up,name,[front,d,wide,y,[dx,dy],deep])=>{
 const z=front+d/2,box=(at,w,h,paint)=>put(0,up>0?at-h:at,z,w,h,d,'fin_'+name+'_'+paint)
 box(y-up*dy,wide,deep,up>0?'flank':'side')
 box(y,wide-2*dx,ceil(dy)+2,up>0?'crown':'keel')
 const l=hypot(dx,dy),a=atan2(dy,dx)*180/PI
 for(const s of sides)put(s*(wide/2-dx/2-1.5*dy/l),y-up*(dy/2+1.5*dx/l)-1.5,z,round(l),3,d,'fin_'+name+'_bevel'+(up>0?'_'+side(s):''),[0,0,s*up*a])
}
let bones
// Put the lowest corner of the posed body on the floor. k moves it there.
const settle=(q,k)=>{
 const mats=boneMatrices(bones,q.bones)
 q.move('body',0,-k*min(...bones.flatMap(b=>b.cubes.flatMap(c=>corners(c)).map(v=>apply(mats[b.name],v)[1]))),0)
}
// Bend the tail joint by joint. Positive lifts the fluke. `at` gives the bend of one joint for its delay.
const tail=(q,at,[a,b,c,d]=[.3,.8,1,.9])=>{
 q.turn('tail_0',a*at(0),0,0);q.turn('tail_1',b*at(1),0,0);q.turn('tail_2',c*at(2),0,0)
 for(const s of sides)q.turn('fluke_'+side(s),d*at(3),0,0)
}
// Flippers: dip lowers the tip, sweep carries it back, twist lowers the leading edge.
const flipper=(q,s,dip,sweep=0,twist=0,late=dip*.5)=>{
 q.turn('flipper_'+side(s),twist,-s*sweep,s*dip)
 q.turn('tip_'+side(s),0,0,s*late)
}
const loop=x=>(x%1+1)%1
// Two strokes of the fluke, the second one softer, then a glide.
const stroke=x=>key(loop(x),[[0,0],[.13,1],[.32,-1],[.48,.8],[.66,-.75],[.84,.12],[1,0]])
const clips={
 idle(q,t,u){
  // It hangs in the dark, breathes and rolls lazily onto one side once.
  const roll=key(t,[[0,0],[.9,0],[1.9,13],[2.4,12],[3.5,-2],[4,0]])
  q.move('body',.12*roll,.7*wave(u,0),0)
  q.turn('body',1.4*wave(u,.2),.35*roll,roll)
  q.turn('jaw',1.3+1.3*wave(u,-.25),0,0)
  tail(q,i=>5*wave(u,.1-.11*i)+1.5*wave(u,.4-.08*i,2))
  for(const s of sides)flipper(q,s,(s>0?6*wave(u,.3):5*wave(u,.05,2))-.5*s*roll,3*wave(u,s>0?.6:.15),5*wave(u,s>0?.5:.8))
 },
 fly(q,t,u){
  const push=stroke(u-.02)
  q.move('body',0,-1.1*stroke(u-.05),-.7*push)
  q.turn('body',2+3.2*stroke(u+.03),1.5*wave(u,.2),2.5*wave(u,.05))
  q.turn('jaw',.6,0,0)
  tail(q,i=>17*stroke(u-.045*i))
  // One flipper steers while the other trims. Both open for the glide.
  const glide=hold(u,.6,.74,.88,1)
  for(const s of sides)flipper(q,s,-7+6*glide+7*wave(u,s>0?.12:.02,s>0?1:2),12-14*glide,(s>0?1:-1)*4*wave(u,.05)-5*push)
 },
 attack(q,t){
  // Rise nose first, hang, plunge, then swing round in a wide curve.
  const y=key(t,[[0,0],[.95,7],[1.28,7.6],[1.5,1.2,'in'],[1.72,.9],[2.1,3.2],[2.5,0]])
  const z=key(t,[[0,0],[.95,4],[1.28,4.8],[1.5,-10,'in'],[1.72,-12.5,'out'],[2.1,-6],[2.5,0]])
  const pitch=key(t,[[0,0],[.95,-30],[1.24,-24],[1.46,17],[1.7,8],[2.05,-9],[2.5,0]])
  const swept=key(t,[[0,0],[.9,-16],[1.2,-20],[1.42,30],[1.72,32],[2.15,-6],[2.5,0]])
  const beatUp=x=>key(x,[[0,0],[.5,-10],[1.15,17],[1.42,-19],[1.68,13],[2,-5],[2.5,0]])
  q.move('body',1.6*hold(t,1.6,1.95,2.05,2.5),y,z)
  q.turn('body',pitch,-7*hold(t,1.65,1.95,2.05,2.5),12*hold(t,1.62,1.92,2.05,2.5))
  q.turn('jaw',4*hold(t,.7,1.1,1.3,1.45),0,0)
  tail(q,i=>beatUp(t-.05*i)*smooth((2.5-t)/.2))
  for(const s of sides){
   q.move('flipper_'+side(s),s*1.4*max(0,swept)/32,0,0)
   flipper(q,s,key(t,[[0,0],[.6,16],[1.15,-30],[1.42,6],[1.72,4],[2.1,-12+5*s],[2.5,0]]),swept,key(t,[[0,0],[1.1,-12],[1.42,0],[2.1,8],[2.5,0]]))
  }
 },
 ranged(q,t){
  // Swell and hold with the tail curled under. The shot runs back down the body.
  const load=hold(t,.1,1.1,1.36,1.5),kick=x=>key(x,[[1.4,0],[1.54,1,'out'],[1.85,-.35],[2.2,.12],[2.6,0]])
  q.move('body',0,.7*load+.8*kick(t),.9*load+4.2*kick(t))
  q.turn('body',2.5*load-11*kick(t),0,0)
  q.turn('jaw',4*load,0,0)
  tail(q,i=>-13*hold(t,.1+.08*i,1.1,1.38+.05*i,1.58+.05*i)+15*kick(t-.07*i),[.5,.9,1,1])
  for(const s of sides)flipper(q,s,-15*load+6*kick(t-.04)+load*1.3*wave(t,s>0?0:.4,4),-14*load+20*kick(t-.03),-9*load)
 },
 hit(q,t){
  const jolt=x=>key(x,[[0,0],[.1,1,'out'],[.3,-.22],[.44,0]])
  q.move('body',0,.4*jolt(t),1.9*jolt(t))
  q.turn('body',-7*jolt(t),3*jolt(t),5*jolt(t))
  tail(q,i=>9*jolt(t-.018*i),[.4,.8,1,1])
  for(const s of sides)flipper(q,s,(s>0?-12:-8)*jolt(t-.02),7*jolt(t))
 },
 death(q,t){
  // The tail sinks first and pulls the nose up. The calf rolls over and settles on its belly side.
  const limp=x=>key(x,[[.1,0],[.62,.62],[.98,1,'in'],[1.1,.94],[1.2,1]])
  const fall=key(t,[[.22,0],[.92,1,'in'],[1,.955,'out'],[1.09,1,'in']])
  q.turn('body',key(t,[[.1,0],[.5,-13],[.92,-2],[1.05,2],[1.15,2]]),key(t,[[.2,0],[1,-9]]),key(t,[[.25,0],[.92,17],[1.08,21]]))
  q.turn('jaw',3*smooth((t-.3)/.5)*(1-smooth((t-.8)/.12)),0,0)
  tail(q,i=>-24*limp(t-.03*i),[.35,.95,1.15,.6])
  for(const s of sides){
   const f=smooth((t-.25-(s>0?.06:0))/.75)
   flipper(q,s,mix(0,s>0?-35:6,f)-14*beat(t,.55,.3),-6*f,0,mix(0,s>0?6:9,f))
  }
  settle(q,fall)
 },
 summon(q,t){
  // It breaches: nose first out of the rift, tail tucked, then the fins open and it settles.
  const tucked=1-smooth((t-.45)/.42),hop=key(t,[[.4,0],[.86,3.2],[1.06,-.7],[1.2,0]])
  q.move('body',0,hop,0)
  q.turn('body',key(t,[[0,-26],[.55,-26],[.88,-6],[1.05,4],[1.2,0]]),0,-7*tucked)
  tail(q,i=>-15*(1-smooth((t-.5-.04*i)/.4))+8*beat(t,.95+.03*i,.14),[.4,1,1.1,.9])
  for(const s of sides)flipper(q,s,22*(1-smooth((t-.5)/.3))-18*beat(t,.9+(s>0?.03:0),.22),8*tucked)
 }
}
export default {
 id:'starfin',center:15,span:49,icon:[16.2,.3,.34,44],paints,
 description:'A whale calf that swims through the dark. A crystal crowns its back and a violet seam traces each half of its fluke.',
 attack:'The calf rises nose first, then sweeps both flippers back in a plunging ram.',
 props:{friend:true,airborne:true,collision:{width:1.16,height:1.45},movement:'The flippers bank in opposite directions while the broad fluke beats up and down.'},
 lengths:{fly:2.8},
 build(part,rig){
  const b=part('body',null,[0,14.5,-3])
  half(b,1,'chest',back.chest)
  half(b,-1,'chest',belly.chest)
  // Head. The brow, the cheeks and the lip stand proud of the sunk eye.
  half(b,1,'head',back.head)
  b(0,9,-12.25,14,11,4,'fin_face')
  b(0,9.5,-14.5,10,10,1,'iris')
  b(0,19.4,-14.6,9,3,5,'fin_brow',[14,0,0])
  for(const s of sides){
   b(s*6.4,18.4,-14.2,5,3,5,'fin_brow',[14,-16*s,26*s])
   b(s*6.6,9.5,-13.6,4,10,4,'fin_cheek',[0,-38*s,0])
  }
  // Lower jaw: a lip that climbs to the corners of the mouth over a pleated throat
  const j=part('jaw','body',[0,10,-5])
  j(0,7.5,-15.25,11,2,4,'fin_lip')
  j(0,4.75,-14.75,11,4,3,'fin_chin')
  for(const s of sides){
   j(s*6.9,7.6,-13.9,5,2,4,'fin_lip',[0,-40*s,-5*s])
   j(s*6.6,5,-13.6,5,4,3,'fin_chin',[0,-40*s,0])
   j(s*8.3,8.7,-8.2,2,2,8,'fin_lip',[17,0,0])
  }
  half(j,-1,'throat',belly.throat)
  // Tail
  const t0=part('tail_0','body',[0,14.5,-2])
  half(t0,1,'loin',back.loin)
  half(t0,-1,'loin',belly.loin)
  half(t0,1,'rump',back.rump)
  half(t0,-1,'rump',belly.rump)
  t0(0,21.75,1,3,2,6,'fin_ridge')
  t0(0,23,2,2,5,3,'crystal',[-28,0,0])
  const t1=part('tail_1','tail_0',[0,14.5,5.5])
  half(t1,1,'hip',back.hip)
  half(t1,-1,'hip',belly.hip)
  const c=lean(t1,[0,15,8],[8,0,0])
  c(0,13,11.5,6,4,6,'fin_stock')
  c(0,14.5,11.5,4,3,6,'fin_stock')
  c(0,11.75,11,4,3,6,'fin_keel')
  const t2=part('tail_2','tail_1',[0,15.6,12.5])
  const k=lean(t2,[0,15.6,12.5],[26,0,0])
  k(0,13.8,15,5,4,7,'fin_stock')
  // Fluke
  for(const s of sides){
   const n='_'+side(s),at=[s,18,17],f=lean(part('fluke'+n,'tail_2',at),at,[38,0,-7*s])
   f(s*3.75,17,19.2,7,2,8,'fin_fluke'+n,[0,-12*s,0])
   f(s*9,17.25,20.8,6,1,6,'fin_lobe'+n,[0,-28*s,0])
   f(s*12.2,17.25,23,4,1,4,'fin_point'+n,[0,-50*s,0])
  }
  // Flippers
  for(const s of sides){
   const n='_'+side(s),at=[s*7.5,9.5,-3.5],turn=[0,-34*s,28*s]
   const f=lean(part('flipper'+n,'body',at),at,turn)
   f(s*10.5,8.5,-3,7,2,5,'fin_blade'+n)
   const t=lean(part('tip'+n,'flipper'+n,add(at,linear(rotation(turn),[s*6,0,.5]))),at,turn)
   t(s*16,8.5,-2.5,7,2,7,'fin_blade'+n,[0,-6*s,0])
   t(s*20.8,8.75,-1,5,1,5,'fin_tip'+n,[0,-24*s,0])
  }
  bones=solid(rig.bones)
 },
 follow:[
  {bone:'fluke_left',hz:2.3,damp:.4,limit:18,gain:.7},
  {bone:'fluke_right',hz:2.5,damp:.4,limit:18,gain:.7},
  {bone:'tip_left',hz:2.9,damp:.36,limit:16},
  {bone:'tip_right',hz:2.6,damp:.36,limit:16}
 ],
 pose:q=>clips[q.action](q,q.t,q.u)
}
