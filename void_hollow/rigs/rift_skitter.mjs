// Rift Skitter: a low hunter under a tiled basalt shield, six arched legs and a pair of sickle jaws.
import {side,sides,step,wave,hold,beat} from './kit.mjs'
import {rock,gem,ivory,violet} from './paints.mjs'
import {sub,cross,unit,euler,add,times,mul,rotation,linear} from './matrix.mjs'
// Roof tile: lit rim all around, a lighter spine, a shaded trough in front of the rear rim.
const tile=f=>{
 if(f.face==='bottom')return rock[f.edge===0?1:2]
 if(f.face==='top'){
  if(f.edge===0)return violet[f.y===f.h-1?4:3]
  if(f.edge===1)return violet[f.y===1?0:1]
  return violet[f.noise(4)>.6?3:2]
 }
 return violet[f.y===0?4:f.y===f.h-1?0:2]
}
// Flanks are painted from the crown outward, so each side has its own rule.
const flank=(f,out)=>{
 if(f.face==='bottom')return rock[f.edge===0?1:2]
 if(f.face==='top'){
  if(out===0)return violet[0]
  if(out===f.W-1||f.y===0)return rock[6]
  if(f.y===1)return rock[3]
  const n=f.noise(4)
  return rock[n>.7?5:n>.25?4:3]
 }
 return rock[f.y===0?6:f.y===f.h-1?2:f.noise(2)>.55?5:4]
}
const paints={
 skit_crown:tile,
 skit_flank_left:f=>flank(f,f.i),
 skit_flank_right:f=>flank(f,f.W-1-f.i),
 skit_soft:f=>{
  if(f.face==='bottom')return violet[(f.k%3===2?0:1)+(f.X<1.6?1:0)]
  if(f.face==='top')return violet[f.noise(3)>.55?2:1]
  const fold=(f.y+(f.noise(9,3)>.6?1:0))%3
  if(f.h<3)return violet[f.y===0?f.k%3===1?3:2:f.k%3===1?1:0]
  return violet[f.y===0||f.y===f.h-1?0:fold===1?3:fold===2?2:1]
 },
 skit_joint:f=>f.face==='top'?violet[f.edge===0?3:2]:violet[f.y===0?3:f.y===f.h-1?0:f.noise(1)>.5?2:1],
 skit_skull:f=>f.face==='front'?rock[f.edge===0?1:0]:rock[f.y===0?4:f.y===f.h-1?1:f.noise(5)>.5?3:2],
 skit_cheek:f=>{
  if(f.side>=4)return rock[f.k===0?6:f.face==='top'?f.k===1?4:3:f.k===1?2:1]
  if(f.face==='front')return rock[f.y<2?1:f.y===f.h-1?6:f.X<1?5:f.x===0?4:2]
  return rock[f.y===0?3:f.y===f.h-1?1:f.noise(5)>.6?4:3]
 },
 skit_shard:f=>{
  if(f.side>=4)return gem[f.face==='top'?6:1]
  const up=(f.h-1-f.y)/(f.h-1||1)
  return gem[(up>.7?4:up>.3?3:1)+(f.x===0?1:0)]
 },
 skit_brow:f=>{
  if(f.face==='bottom')return rock[f.k===0?3:f.noise(6)>.5?2:1]
  if(f.face==='top')return rock[f.edge===0?6:f.noise(3)>.6?5:f.noise(3)>.2?4:3]
  return rock[f.y===0?6:f.y===f.h-1?2:4]
 },
 skit_limb:f=>{
  if(f.face==='bottom')return violet[f.edge===0?0:1]
  if(f.face==='top')return rock[f.X>.8||f.k===0?6:f.k%3===1?4:5]
  if(f.face==='front')return rock[f.y===0?6:f.y===f.h-1?3:5]
  return rock[f.y===0?6:f.y===f.h-1?2:f.k%4<2?4:3]
 },
 skit_shin:f=>{
  if(f.side>=4)return rock[5]
  const up=f.h-1-f.y
  if(up===1)return violet[f.x===0?4:3]
  return rock[up===0?2:f.x===0?5:f.y<3?4:3]
 },
 skit_jaw:f=>{
  if(f.face==='bottom')return rock[f.edge===0?2:3]
  if(f.face==='top')return rock[f.edge===0?6:4]
  return rock[f.y===0?6:f.y===f.h-1?2:4]
 },
 skit_spur:f=>f.side>=4?rock[2]:rock[f.y>f.h-3?2:5],
 // The seam between the two halves of the shield is the one place where the light inside shows.
 skit_seam:f=>f.face==='top'?f.k>1&&f.k<f.D-2?gem[f.k%3?3:2]:violet[1]:violet[f.k%3?1:0],
 skit_chin:f=>f.side>=4?violet[f.i%3===2?0:f.k===0?2:1]:violet[f.i%3===2?0:f.y===0?3:1],
 skit_feeler:f=>violet[f.side<4?f.k<1?4:2:3],
 skit_claw:f=>ivory[f.y===0?5:3]
}
// Everything is drawn for the left side and mirrored for the right.
const mirror=(put,s)=>(x,y,z,w,h,d,paint,turn)=>put(s*x,y,z,w,h,d,paint,turn&&[turn[0],s*turn[1],s*turn[2]])
const angles=(x,y,z)=>euler([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0])
const reach=(a,b)=>Math.hypot(...sub(b,a))
// Lays a box from a to b. Its front looks at b and its top stays up.
const link=(put,a,b,w,h,paint,more=0)=>{
 const z=unit(sub(a,b)),x=unit(cross([0,1,0],z)),c=times(add(a,b),.5)
 put(c[0],c[1]-h/2,c[2],w,h,Math.round(reach(a,b)+more),paint,angles(x,cross(z,x),z))
}
// Stands a box on b with its top at a. Its front looks outward.
const post=(put,a,b,w,d,paint,out,more=0)=>{
 const y=unit(sub(a,b)),x=unit(cross(y,times(out,-1))),c=times(add(a,b),.5),l=Math.round(reach(a,b)+more)
 put(c[0],c[1]-l/2,c[2],w,l,d,paint,angles(x,y,cross(x,y)))
}
// One armor segment: a crown with two flanks tucked under its edges. `at` is the middle of the crown's top.
const plate=(put,at,tip,crown,wing,fall,deep)=>{
 const m=rotation([tip,0,0]),c=add(at,linear(m,[0,-1,0]))
 put(c[0],c[1]-1,c[2],crown,2,deep,'skit_crown',[tip,0,0])
 for(const s of sides){
  const r=rotation([0,0,s*fall]),e=add(at,linear(m,add([s*(crown/2-1),-1.5,0],linear(r,[s*wing/2,0,0]))))
  put(e[0],e[1]-1,e[2],wing,2,deep-1,'skit_flank_'+side(s),euler(mul(m,r)))
 }
}
// Hip, direction outward (x,z), and distance and height of knee and claw for the front, middle and hind pair.
const limbs=[
 {hip:[5.5,5.5,-4],out:[.77,-.64],knee:[8.5,14],claw:12.4},
 {hip:[5.5,5.5,.5],out:[.995,-.1],knee:[7.6,13.2],claw:11.6},
 {hip:[6.75,5.5,4.5],out:[.78,.625],knee:[8.3,13.6],claw:12.4}
]
const at=(l,r,y)=>[l.hip[0]+l.out[0]*r,y,l.hip[2]+l.out[1]*r]
const feet=sides.flatMap(s=>[0,1,2].map(i=>side(s)+'_'+i))
export default {
 id:'rift_skitter',center:8,span:43,paints,
 description:'A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil.',
 attack:'The legs brace and the jaws open before a short forward bite.',
 props:{},
 lengths:{walk:.6,run:.4},
 build(part){
  const b=part('body',null,[0,7,0])
  b(0,4,0,10,9,12,'skit_soft')
  b(0,5,-6.5,8,8,4,'skit_soft')
  plate(b,[0,15,0],0,8,6,20,12)
  b(0,14.5,.5,2,1,9,'skit_seam')
  const h=part('head','body',[0,8,-5])
  h(0,3,-9,12,9,6,'skit_skull')
  h(0,3,-12,8,8,1,'iris')
  h(0,1.5,-11.5,9,2,4,'skit_chin')
  h(0,11.25,-11.5,3,2,7,'skit_brow',[6,0,0])
  for(const s of sides){
   const m=mirror(h,s)
   m(5.25,2.5,-11.75,3,9,4,'skit_cheek')
   m(4.2,11.2,-11.25,6,2,7,'skit_brow',[6,0,-9])
   m(6.5,4,-8.75,2,5,3,'skit_soft')
   const j=mirror(part('jaw_'+side(s),'head',[s*6.5,5,-11]),s)
   j(6.75,3,-11.75,3,4,3,'skit_joint')
   link(j,[7.2,5,-12],[10.4,5.25,-15.4],3,4,'skit_jaw',1)
   link(j,[10.2,5,-14.8],[9.5,4.5,-18.6],3,3,'skit_jaw',1)
   link(j,[9.3,4.4,-18.2],[6.8,4,-20.7],2,2,'skit_jaw',0)
   link(j,[7.4,4,-20.3],[5.2,3.6,-21.7],1,2,'skit_claw',0)
   const f=mirror(part('feeler_'+side(s),'head',[s*4.5,12.5,-10]),s)
   link(f,[4.5,12.5,-10],[6.5,16.5,-13],1,1,'skit_feeler')
   link(f,[6.5,16.5,-13],[9,17.5,-17],1,1,'skit_feeler')
  }
  let a=part('abdomen_0','body',[0,8,5])
  a(0,4.5,8,8,7,6,'skit_soft')
  plate(a,[0,13.4,8.5],9,6,5,20,7)
  a=part('abdomen_1','abdomen_0',[0,8,10.5])
  a(0,5,12.5,7,5,5,'skit_soft')
  plate(a,[0,11.8,13.25],13,5,4,20,6)
  a(1.75,11,13.5,2,5,2,'skit_shard',[-18,0,12])
  a(-1.5,11,13,2,3,2,'skit_shard',[-10,0,-18])
  a=part('abdomen_2','abdomen_1',[0,7,15])
  a(0,5.75,17,7,3,5,'skit_crown',[16,0,0])
  a(0,4.75,16.5,5,2,3,'skit_soft')
  a(-.5,8,17.5,2,3,2,'skit_shard',[-34,0,-8])
  for(const s of sides)for(const [i,l] of limbs.entries()){
   const n=side(s)+'_'+i,K=at(l,...l.knee),F=at(l,l.claw,2),out=[l.out[0],0,l.out[1]]
   const up=(p,name,q)=>mirror(part(name,p,[s*q[0],q[1],q[2]]),s),mid=(a,b,k)=>add(times(a,1-k),times(b,k))
   const t=up('body','thigh_'+n,l.hip)
   link(t,l.hip,mid(l.hip,K,.5),2,2,'skit_soft')
   link(t,mid(l.hip,K,.38),mid(l.hip,K,1.04),3,3,'skit_limb')
   const k=up('thigh_'+n,'shin_'+n,K)
   k(K[0],K[1]-2,K[2],2,3,2,'skit_joint',[0,Math.atan2(-l.out[1],l.out[0])*180/Math.PI,0])
   post(k,K,mid(K,F,.68),2,2,'skit_shin',out)
   post(k,mid(K,F,.6),F,1,1,'skit_spur',out)
   const c=up('shin_'+n,'claw_'+n,F)
   c(F[0],0,F[2],1,2,1,'skit_claw')
  }
 },
 legs:Object.fromEntries(feet.map(n=>[n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'claw_'+n,splay:true}])),
 follow:[
  {bone:'feeler_left',hz:3.1,damp:.24,limit:24},
  {bone:'feeler_right',hz:3.8,damp:.24,limit:24},
  {bone:'abdomen_1',hz:5,damp:.4,limit:7,gain:.7},
  {bone:'abdomen_2',hz:4,damp:.35,limit:9,gain:.8}
 ],
 pose(q){
  const {action,t,u}=q
  // Positive values spread the jaws, fold the feelers back and curl the abdomen upward.
  const jaws=(open,twist=0)=>{for(const s of sides)q.turn('jaw_'+side(s),0,-s*open+twist,0)}
  const feelers=back=>{for(const s of sides)q.turn('feeler_'+side(s),-back,0,0)}
  const curl=(...up)=>up.forEach((v,i)=>q.turn('abdomen_'+i,v,0,0))
  const lift=(n,at,wide,high)=>q.foot(n,{y:high*beat(t,at,wide)})
  const clips={
   idle(){
    q.move('body',0,.2*wave(u,-.25,2)-.05,0)
    curl(1.2*wave(u,-.4,2),1.6*wave(u,-.5,2),2*wave(u,-.6,2))
    // Two short scuttles: the weight goes over, three feet are set down again one after the other.
    const lean=q.key([[.7,0],[.9,1],[2.45,1],[2.7,-.8],[3.6,-.8],[3.85,0]])
    q.move('body',lean,-.25*Math.abs(lean),0)
    q.turn('body',0,-2.5*lean,1.6*lean)
    for(const [i,n] of ['right_0','left_1','right_2'].entries())lift(n,.76+.1*i,.1,1.5)
    for(const [i,n] of ['left_0','right_1','left_2'].entries())lift(n,2.5+.1*i,.1,1.5)
    lift('left_2',3.66,.1,1.1);lift('right_0',3.76,.1,1.1)
    const look=q.key([[1,0],[1.2,-5,'out'],[1.75,-5],[2.05,0],[2.75,0],[2.95,5,'out'],[3.4,5],[3.75,0]])
    q.turn('head',1.2*wave(u,-.35,2),look,look*.25)
    jaws(q.key([[1.3,0],[1.6,10],[1.7,-5,'in'],[1.8,5,'out'],[1.9,-3,'in'],[2.05,0]]))
    const a=hold(t,.1,.5,1.3,1.7)+hold(t,2.3,2.6,3.4,3.9),b=hold(t,1.1,1.5,2.9,3.3)
    q.turn('feeler_left',7*a*wave(u,.1,5),-8*a*wave(u,0,3),0)
    q.turn('feeler_right',6*b*wave(u,.3,7),9*b*wave(u,.2,4),0)
   },
   walk(){stride(.58,7,2.4,.3,3)},
   run(){
    stride(.45,9,2.8,.6,4)
    q.move('body',0,-.6,0)
    q.turn('body',4,0,0)
    q.turn('head',-3,0,0)
    jaws(-8);feelers(16);curl(3,3,3)
   },
   jump(){
    const out=q.key([[0,0],[.1,1,'out'],[.3,-1],[.5,-1]])
    q.turn('body',q.key([[0,0],[.1,-7,'out'],[.35,4],[.5,5]]),0,0)
    q.move('body',0,q.key([[0,0],[.1,.8,'out'],[.35,0]]),0)
    for(const n of feet){
     const s=n[0]==='l'?1:-1,k=n.at(-1)-1
     q.foot(n,{hang:1,x:s*(out>0?2.5:k>0?1:4)*out,z:k*(k>0&&out<0?-1:2.5)*out,y:q.key([[0,0],[.1,k>0?1.6:0,'out'],[.35,3.2],[.5,3]])})
    }
    jaws(q.key([[0,0],[.1,16,'out'],[.35,-6]]));const tail=q.key([[0,0],[.1,1,'out'],[.35,-1]]);curl(4*Math.max(tail,-.2),5*tail,7*tail)
   },
   attack(){
    const z=q.key([[0,0],[.75,3.6],[1.22,4.4],[1.5,-8,'in'],[1.7,-8.6,'out'],[2.3,.4],[2.5,0]])
    const y=q.key([[0,0],[.75,-1.8],[1.25,-2.3],[1.4,.8],[1.5,-.2,'in'],[1.7,-.5],[2.1,.2],[2.5,0]])
    q.move('body',.12*Math.sin(t*50)*hold(t,.9,1.2,1.25,1.3),y,z)
    q.turn('body',q.key([[0,0],[.75,-4],[1.25,-5],[1.5,5,'in'],[1.7,4.5],[2.2,-1.5],[2.5,0]]),0,0)
    q.turn('head',q.key([[0,0],[1.25,-3],[1.5,-2,'in'],[2,-1],[2.4,0]]),0,q.key([[1.5,0],[1.57,7],[1.64,-5],[1.75,0]]))
    jaws(q.key([[.1,0],[.8,28],[1.32,35],[1.5,-12,'in'],[1.75,-11],[2.1,5],[2.4,0]]))
    curl(...[1,1.2,1.4].map(k=>k*q.key([[0,0],[1.25,7],[1.5,-3,'in'],[1.7,-4],[2.2,2],[2.5,0]])))
    feelers(q.key([[0,0],[1,28],[1.3,30],[1.5,-6,'in'],[2.4,0]]))
    // The front pair steps back and apart to make room for the open jaws, then stabs forward.
    for(const [n,from,back] of [['left_0',.3,1.85],['right_0',.46,2.02]]){
     const s=n[0]==='l'?1:-1
     q.foot(n,{x:s*q.key([[from,0],[from+.24,2.5],[1.3,2.5],[1.5,.5],[back,.5],[back+.28,0]]),z:q.key([[from,0],[from+.24,4],[1.28,4],[1.5,-8],[back,-8],[back+.28,0]])})
     lift(n,from+.12,.12,2);lift(n,1.39,.11,3.2);lift(n,back+.14,.14,2.2)
    }
   },
   ranged(){
    const build=hold(t,.1,1.3,1.38,1.46),kick=q.key([[1.38,0],[1.5,1,'out'],[1.75,.75],[2.1,-.12],[2.45,0]])
    q.move('body',.1*Math.sin(t*46)*build*build,-1.3*build+.5*kick,1*build+4*kick)
    q.turn('body',2*build-7*kick,0,0)
    q.turn('head',-3*build-4*kick,0,0)
    jaws(20*build+14*kick);feelers(26*build-14*kick)
    curl(9*build-6*kick,9*build-7*kick,10*build-9*kick)
    for(const [i,n] of ['left_0','right_0'].entries()){
     q.foot(n,{x:(i?-1:1)*2*hold(t,1.4+.05*i,1.56+.05*i,2+.2*i,2.24+.2*i),z:4*hold(t,1.4+.05*i,1.56+.05*i,2+.2*i,2.24+.2*i)})
     lift(n,1.48+.05*i,.1,2.6-.6*i);lift(n,2.12+.2*i,.12,1.6)
    }
   },
   hit(){
    const k=q.key([[0,0],[.1,1,'out'],[.25,-.18],[.4,.05],[.5,0]])
    q.move('body',0,-.5*k,1.7*k)
    q.turn('body',-6*k,2*k,4*k)
    q.turn('head',-7*k,0,-3*k)
    jaws(16*k);feelers(-12*k);curl(3*k,-6*k,-8*k)
   },
   death(){
    q.move('body',0,q.key([[0,0],[.12,.8,'out'],[.35,-.9],[.55,-2,'in'],[.85,-3.5,'in'],[.95,-3.1,'out'],[1.05,-3.4]]),0)
    q.turn('body',q.key([[0,0],[.12,-7,'out'],[.4,3],[.6,-1],[.85,-4,'in'],[1.05,-4]]),q.key([[.1,0],[.9,-7]]),q.key([[.1,0],[.35,-5],[.6,4],[.85,8,'in'],[.95,6.5,'out'],[1.05,7]]))
    q.turn('head',q.key([[0,0],[.12,-10,'out'],[.5,4],[.85,-9],[1.05,-8]]),q.key([[.2,0],[.9,3]]),0)
    for(const s of sides)q.turn('jaw_'+side(s),0,-s*q.key([[0,0],[.12,26,'out'],[.5,14],[.9,s>0?20:6]]),0)
    feelers(q.key([[0,0],[.3,-14],[1,10]]))
    curl(q.key([[0,0],[.12,8,'out'],[.5,6],[.85,8.5],[1.05,9]]),q.key([[.12,0],[.9,-5]]),q.key([[.12,0],[1,-7]]))
    const fold=[['right_0',.12,-3,-1],['left_2',.24,-1,2],['right_1',.36,-5,0],['left_1',.46,-3,1],['right_2',.54,-1.5,1],['left_0',.62,2,-1]]
    for(const [n,from,x,z] of fold){
     const s=n[0]==='l'?1:-1,k=q.key([[from,0],[from+.34,1]])
     q.foot(n,{x:s*x*k,z:z*k,y:2.2*beat(t,from+.17,.17),roll:0})
    }
   },
   summon(){
    const tuck=q.key([[.35,1],[.8,-.25],[1.05,0]]),air=1-hold(t,.9,1.05,9,9)
    q.move('body',0,q.key([[.4,0],[.85,2],[1.05,-1.3,'in'],[1.2,0]]),0)
    q.turn('body',q.key([[.3,10],[.8,-5],[1.05,2],[1.2,0]]),0,0)
    q.turn('head',12*tuck,0,0);jaws(-10*tuck);feelers(30*tuck);curl(1.5*tuck,-13*tuck,-16*tuck)
    for(const n of feet){
     const s=n[0]==='l'?1:-1,k=n.at(-1)-1
     q.foot(n,{hang:air,x:-s*(k>0?1.5:5)*tuck,z:-k*(k>0?-1:3)*tuck,y:3*Math.max(0,tuck)-1*Math.max(0,-tuck)})
    }
   }
  }
  // Three feet carry while the other three swing. The body leans and turns into the leading three.
  function stride(duty,length,high,bob,turn){
   for(const [i,n] of feet.entries())q.foot(n,step(u,{at:i%2?0:.5,duty,stride:length,lift:high,roll:0,heel:0}))
   q.move('body',.5*wave(u),-bob*wave(u,.25+duty/2,2),0)
   q.turn('body',.8*wave(u,.1,2),turn*wave(u,.25),1.4*wave(u))
   q.turn('head',0,-turn*.8*wave(u,.22),-1*wave(u))
   q.chain(['abdomen_0','abdomen_1','abdomen_2'],1,{amp:turn*.7,grow:1.25,lag:.09,phase:.1})
   jaws(3*wave(u,0,2))
  }
  clips[action]()
 }
}
