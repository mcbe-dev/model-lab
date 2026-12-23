// Duskcap Bun: a crouched basalt rabbit that wears a violet toadstool like a hat.
import {side,sides,wave,hold,beat,step,smooth} from './kit.mjs'
import {rotation,linear,turnBack,add,sub,times,identity} from './matrix.mjs'
import {rock,gem,ivory,violet,patch,register} from './paints.mjs'
const {round,floor,hypot,atan2,PI,abs,min}=Math
// Light is baked from the standing creature. A texel is lit where an upper edge is open and shaded in a crease
// or under an overhang, so boxes that form one shape show no seam between them.
const boxes=[]
const filled=v=>boxes.some(({at,half,back})=>linear(back,sub(v,at)).every((n,i)=>abs(n)<half[i]))
const out=[[-1,0,0],[0,0,-1],[1,0,0],[0,0,1],[0,1,0],[0,-1,0]]
function light(f,p,turn){
 const [N,A,B]=(f.side<4?[out[f.side],[0,1,0],f.side%2?[1,0,0]:[0,0,1]]:[out[f.side],[1,0,0],[0,0,1]]).map(v=>linear(turn,v))
 const near=(...v)=>filled(v.reduce(add,p))
 if(near(N,A)||near(N,B)||near(N,times(B,-1))||f.side>3&&near(N,times(A,-1)))return -1
 if(f.side<4)return f.y===0&&!near(A)?1:0
 return f.side===4&&f.edge===0&&[A,B,times(A,-1),times(B,-1)].some(v=>!near(v))?1:0
}
// A paint rule gets the face texel, its place on the creature and its light.
function pelt(f,[x,y,z],lit){
 const n=patch(f.side<4?f.around:f.x+30,f.y,3)
 if(f.face==='bottom')return lit<0?rock[n>.5?4:3]:n>.62?violet[0]:rock[n>.3?5:4]
 // Spores from the cap settle on the upper edges and thin out down the flanks.
 if(lit>0)return n>.72-.025*min(y,13)?violet[n>.75&&y>5?2:1]:rock[6]
 if(lit<0)return rock[n>.45?4:3]
 return n>1-.013*min(y,13)?violet[1]:rock[n<.22?4:n>(y>5.5?.42:.6)?6:5]
}
function plush(f,p,lit){
 const n=patch(f.around,f.y,5)
 if(f.face==='bottom')return violet[(f.x>>1)+(f.y>>1)&1]
 if(lit>0)return violet[4]
 if(lit<0)return violet[(f.side<4?f.y%3<2:f.x%3<2)?1:0]
 return violet[f.y===f.h-1&&f.h>2?1:n>.45?3:2]
}
// The spots are small cubes inside the dome, so they wrap over its steps.
const spots=[[3.5,21.5,-14.5,1.5],[-3,24,-13,1],[-9.5,21.5,-7,1],[8,23.5,-6.5,1],[3,26,-10.5,1],[-5.5,25.5,-5.5,1],[-8,21.5,-1,1],[4.5,23.5,-.5,1],[-2,21.5,1.5,1.5]]
function dome(f,p,lit){
 if(f.face==='bottom')return violet[floor(atan2(p[0],p[2]+6.5)*9)&1]
 for(const [x,y,z,r] of spots)if(abs(p[0]-x)<r&&abs(p[1]-y)<1.1&&abs(p[2]-z)<r)return ivory[f.face==='top'||p[1]>y?4:3]
 if(lit>0)return violet[4]
 if(lit<0)return violet[2]
 const n=patch(f.side<4?f.around:floor(p[0])+30,f.side<4?f.y:floor(p[2])+30,8)
 return violet[f.side<4?f.y===f.h-1?1:n>.5?3:2:n>.8?4:3]
}
const gills=(f,p)=>f.side<4?gem[f.around%2?3:1]:violet[f.x&1]
const ear=(f,p,lit)=>f.face==='front'&&f.x>0&&f.x<f.w-1?violet[f.x===1?1:2]:f.face==='back'&&f.x===f.w>>1?rock[f.y%3?5:6]:pelt(f,[p[0],3,p[2]],lit)
const tip=f=>ivory[f.side===4?5:f.y?3:4]
const nose=f=>rock[f.y||f.side>3?1:2]
const teeth=f=>ivory[f.y===f.h-1?3:f.x?4:5]
// Opens a brush on a bone: boxes by horizontal center and bottom, painted by one rule.
const brush=(bone,rule)=>(x,y,z,w,h,d,turn)=>{
 const name='bun_'+rule.name+'_'+boxes.length,at=[x,y+h/2,z],m=turn?rotation(turn):identity
 boxes.push({at,half:[w/2,h/2,d/2],back:turnBack(m)})
 register({[name](f){
  const p=add(at,linear(m,[f.i+.5-w/2,h/2-f.j-.5,f.k+.5-d/2]))
  return rule(f,p,light(f,p,m))
 }})
 bone(x,y,z,w,h,d,name,turn)
}
// A box that runs from one joint to the next in the plane of the leg.
const rod=(put,a,b,w,d,more=1)=>{
 const h=round(hypot(b[1]-a[1],b[2]-a[2]))+more,[x,y,z]=a.map((v,i)=>(v+b[i])/2)
 put(x,y-h/2,z,w,h,d,[atan2(b[2]-a[2],a[1]-b[1])*180/PI,0,0])
}
const up=(root,turn,by)=>add(root,linear(rotation(turn),[0,by,0]))
// A box that starts `from` units up a leaning ear.
const on=(put,root,turn)=>(from,w,h,d)=>{
 const [x,y,z]=up(root,turn,from+h/2)
 put(x,y-h/2,z,w,h,d,turn)
}
// Both ears lean back by `fold` and outward by `open`.
const ears=(q,fold,open=0)=>{for(const s of sides)q.turn('ear_'+side(s),-fold,0,s*open)}
const paces={
 walk:{front:{duty:.5,stride:3.3,lift:1.1,shift:-.45},hind:{land:.42,duty:.52,stride:3.432,lift:1.6,shift:-.7},stretch:9,rise:.65},
 run:{front:{duty:.28,stride:4.27,lift:1.3,shift:-.1},hind:{land:.42,duty:.4,stride:6.1,lift:2.2,shift:-1},stretch:11.5,rise:.8}
}
// One hop: the front paws land in turn, then both hind feet swing past them and land outside.
function hop(q,u,{front,hind,stretch,rise}){
 for(const s of sides){
  const n=side(s)
  q.foot('front_'+n,step(u,{at:s>0?0:.09,roll:10,heel:8,...front}))
  q.foot('front_'+n,{z:front.shift})
  q.foot('hind_'+n,step(u,{at:hind.land+(s>0?0:.02),roll:20,heel:34,...hind}))
  q.foot('hind_'+n,{x:s*.5,z:hind.shift})
 }
 // The chest dips on landing, the rump rises with the push and tucks under when the hind feet reach forward.
 q.turn('body',stretch*.55*wave(u,.22),0,0)
 const push=.2+wave(u,.33)
 q.turn('rump',stretch*push,0,0)
 q.move('rump',0,0,stretch*.08*(.6+push))
 q.move('body',0,rise*(.6+wave(u,.36)),rise*.5*wave(u,.1))
 q.turn('head',-stretch*.55*wave(u,.18),0,0)
 q.move('head',0,1.5-.5*wave(u,.18),-.9)
 q.turn('tail',10*wave(u,.1),0,0)
}
const clips={
 idle(q,t,u){
  // It sits up on its haunches, looks both ways with folded paws and drops back.
  const up=hold(t,1.75,2.2,3.05,3.45),sniff=hold(t,.1,.3,1.3,1.6)+up
  q.move('body',0,.18*wave(u,.75,2)+2.6*up,.6*up)
  q.turn('body',.5*wave(u,0,2)-20*up,0,.8*wave(u))
  q.move('rump',0,-1.7*up,0)
  q.move('head',0,1.5*up,-1.9*up)
  q.turn('rump',18*up,0,0)
  q.turn('head',.8*wave(u,.1,2)+17*up+2.5*beat(t,3.5,.2),q.key([[0,0],[.55,0],[.8,13],[1.4,13],[1.75,0],[2.25,0],[2.45,-19],[2.7,-19],[2.92,15],[3.1,15],[3.45,0]]),q.key([[0,0],[.6,0],[.85,-5],[1.4,-5],[1.7,0],[4,0]]))
  const look=hold(t,.5,.8,1.4,1.75)
  q.move('head',0,.5*look,-1*look)
  q.move('muzzle',0,.16*sniff*wave(u,0,14),0)
  for(const s of sides)q.foot('front_'+side(s),{hang:up,x:-s*.5*up,y:.3*up,z:1.7*up,pitch:30*up})
  // The left ear turns toward a sound, the right one only twitches.
  q.turn('ear_left',-5*hold(t,.5,.68,1.35,1.6),-26*hold(t,.5,.68,1.35,1.6),7*hold(t,.5,.68,1.35,1.6))
  q.turn('eartip_right',0,0,-15*beat(t,1.05,.12)-10*beat(t,1.3,.1)-14*beat(t,2.6,.12))
  q.turn('tail',0,12*beat(t,3.55,.1)-12*beat(t,3.7,.1),0)
 },
 walk(q,t,u){hop(q,u,paces.walk)},
 run(q,t,u){
  hop(q,u,paces.run)
  q.move('body',0,.45+.3*wave(u,.1,2),0)
  ears(q,20+6*wave(u,.05),3)
 },
 jump(q,t){
  const up=smooth(t/.12),tuck=smooth((t-.13)/.24)
  q.turn('body',-13*up+17*tuck,0,0)
  q.turn('rump',9*up-15*tuck,0,0)
  q.turn('head',8*up-9*tuck,0,0)
  ears(q,24*up-10*tuck,4*tuck)
  for(const s of sides){
   q.foot('hind_'+side(s),{hang:up,y:1.5*up+.4*tuck,z:4.4*up-5*tuck,pitch:44*up-30*tuck})
   q.foot('front_'+side(s),{hang:up,y:.6*up+.5*tuck,z:-1.6*up+1.8*tuck,pitch:12*up+20*tuck})
  }
 },
 attack(q,t){
  const coil=hold(t,.1,.75,1.18,1.4),shake=coil*wave(t/2.5,0,10),leap=q.key([[0,0],[1.2,0],[1.5,1,'linear'],[1.76,1],[2.18,0,'linear'],[2.5,0]])
  const air=beat(t,1.36,.17),back=beat(t,1.97,.2),butt=hold(t,1.28,1.52,1.62,1.95)
  q.drift(0,3.6*air+1.9*back,-8.5*leap)
  q.move('body',0,-1.3*coil+1.3*butt,1.4*coil)
  q.turn('body',-3*coil-5*beat(t,1.28,.18)+7*butt-5*back,0,.8*shake)
  q.turn('rump',4*coil+8*beat(t,1.38,.18)-6*butt,0,0)
  q.move('head',0,1*coil+1.6*butt,-.4*coil-1.4*butt)
  q.turn('head',6*coil+8*butt,0,1.5*shake)
  // The ears stay folded through the leap, trail behind the butt and spring up after the contact.
  const fold=hold(t,.1,.75,1.5,1.74)
  ears(q,36*fold+17.5*hold(t,1.34,1.46,1.51,1.97)-beat(t,1.8,.14)+3*back,5*fold+5*beat(t,1.8,.14))
  for(const s of sides){
   const n=side(s),flight=Math.min(1,air*2+back*1.6)
   q.foot('hind_'+n,{hang:flight,z:3.4*air-1.2*back,y:.3*air+.6*back,pitch:36*air+8*back})
   q.foot('front_'+n,{hang:flight,z:-1.8*air,y:.6*air+.4*back,pitch:10*back})
  }
 },
 ranged(q,t){
  const load=hold(t,.1,1.05,1.32,1.44),kick=hold(t,1.36,1.54,1.66,2.35)
  q.move('body',0,-.8*load-.5*kick,.7*load+2*kick)
  q.turn('body',2*load-6*kick,0,0)
  q.turn('rump',-3*load+4*kick,0,0)
  q.move('head',0,.4*kick,-.8*kick)
  q.turn('head',-2*load-3*kick+2.5*beat(t,2.05,.3),0,0)
  // The ears close in while the orb grows and are thrown back by the shot.
  ears(q,-3*load+24*kick,-2*load+6*kick)
  q.turn('tail',-14*load+18*kick,0,0)
  for(const s of sides)q.foot('front_'+side(s),{x:s*.5*hold(t,.2,.5,2.2,2.5)})
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.36,-.12],[.5,0]])
  q.move('body',0,-.7*Math.abs(k),1.5*k)
  q.turn('body',-4*k,0,3*k)
  q.turn('head',-5*k,6*k,-3*k)
  ears(q,6*k,3*k)
 },
 death(q,t){
  // The front gives way first, then the haunches. The chin rests on the paws and the cap slides over the eye.
  const fore=q.key([[0,0],[.16,-.1],[.55,1,'in'],[.68,.9],[.8,1]]),hind=q.key([[0,0],[.3,0],[.78,1,'in'],[.9,.93],[1.02,1]]),slip=q.key([[0,0],[.7,0],[1.08,1,'in'],[1.18,.86],[1.28,1]])
  q.move('body',0,-2.7*(.45*fore+.55*hind),0)
  q.turn('body',6*fore-6*hind,0,3*hind)
  q.turn('rump',-3*fore+3*hind,0,0)
  q.move('head',0,.9*fore+.5*hind,-.8*hind)
  q.turn('head',2*fore,0,-7*hind)
  q.move('cap',0,.2*slip,-1.4*slip)
  q.turn('cap',9*slip,0,3*slip)
  for(const s of sides){
   const n=side(s)
   q.turn('ear_'+n,-26*hind,0,s*(s>0?26:18)*hind)
   q.turn('eartip_'+n,-18*slip,0,s*16*slip)
   q.foot('front_'+n,{x:s*1.6*fore,z:-2.6*fore,yaw:-s*16*fore})
   q.foot('hind_'+n,{x:s*.6*hind,z:-1.2*hind,yaw:-s*5*hind})
  }
  q.turn('tail',10*hind,0,0)
 },
 summon(q,t){
  // It hops out of the rift with its ears laid back, lands and lets them spring up.
  const air=1-smooth((t-.9)/.13),land=beat(t,1.06,.1),open=smooth(t/.45)
  q.drift(0,2.8*beat(t,.85,.2),0)
  q.move('body',0,-1.1*land,0)
  q.turn('body',-10*air*open,0,0)
  q.turn('rump',7*air*open-8*air*(1-open),0,0)
  q.turn('head',6*air*open,0,0)
  ears(q,38*(1-smooth((t-.72)/.3)),0)
  for(const s of sides){
   q.foot('hind_'+side(s),{hang:air,z:1.8*air*open,y:-.6*air*open,pitch:28*air*open})
   q.foot('front_'+side(s),{hang:air,z:-1*air,y:-.4*air,pitch:16*air})
  }
 }
}
export default {
 id:'duskcap_bun',lengths:{run:.4},center:16.5,span:40,icon:[16.6,.3,.12,40],
 description:'A silent burrower with long, ivory-tipped ears. A Duskcap grows on its head like a hat and shades its single eye.',
 attack:'The ears fold back as the bun crouches, then spring upright on a bounding headbutt.',
 props:{friend:true,airborne:false,collision:{width:.85,height:1.65},movement:'The front paws land one after the other. The long hind feet swing past them and land together, and the ears trail behind.'},
 build(part){
  const open=(name,parent,at)=>{const bone=part(name,parent,at);return rule=>brush(bone,rule)}
  const body=open('body',null,[0,8,-1])
  body(pelt)(0,3.5,-1,10,9,8)
  body(plush)(0,3,-5,8,6,2)
  const rump=open('rump','body',[0,8,2])
  rump(pelt)(0,3,6.75,12,11,10)
  rump(pelt)(0,13.5,6.5,8,2,7)
  rump(pelt)(0,4,12,9,8,2)
  const head=open('head','body',[0,10,-2])
  head(pelt)(0,7,-6,13,11,9)
  head(pelt)(0,8,-5.75,16,6,6)
  head(pelt)(0,9.5,-.5,11,7,4)
  head(pelt)(0,17.5,-11,13,1,3)
  const iris=part('eye','head',[0,12,-10])
  iris(0,7.5,-10.5,10,10,1,'iris')
  for(const s of sides)head(pelt)(s*6,8.5,-11,2,8,2)
  head(pelt)(0,6.5,-11,11,1,2)
  const muzzle=open('muzzle','head',[0,6,-11])
  for(const s of sides)muzzle(plush)(s*1.9,3.75,-12.25,4,3,3,[0,s*-8,0])
  muzzle(nose)(0,5.5,-14,2,1,1)
  muzzle(plush)(0,2.75,-11.5,5,2,3)
  muzzle(teeth)(0,2.25,-13,2,2,1)
  const cap=open('cap','head',[0,18.5,-6.5])
  cap(gills)(0,18,-6.5,18,1,8)
  cap(gills)(0,18,-6.5,12,1,14)
  // Four rings of a dome. Two or three boxes round off the corners of each.
  for(const [y,h,list] of [
   [19,3,[[20,8],[17,13],[12,17]]],
   [22,2,[[17,6],[14,11],[9,14]]],
   [24,2,[[12,5],[8,9]]],
   [26,1,[[6,4]]]
  ])for(const [k,[w,d]] of list.entries())cap(dome)(0,y+k*.25,-6.5,w,h,d)
  for(const s of sides){
   // The right ear folds over at the tip.
   const root=[s*5.5,15.5,2.25],lean=[-12,0,s*9],high=s>0?[-17,0,15]:[34,0,-24],bend=up(root,lean,9)
   const low=on(open('ear_'+side(s),'head',root)(ear),root,lean)
   low(-1,3,4,2)
   low(2,5,8,2)
   const tall=open('eartip_'+side(s),'ear_'+side(s),bend),above=on(tall(ear),bend,high)
   above(0,5,5,2)
   above(5,3,2,2)
   on(tall(tip),bend,high)(7,2,1,2)
  }
  const tail=open('tail','rump',[0,8,12.5])(plush)
  tail(0,6.5,15,6,4,4)
  tail(0,5.5,15,4,6,4)
  tail(0,6.5,16.5,4,4,3)
  const spore=(name,x,z,w)=>{
   const bone=open(name,'rump',[x,15,z])
   bone(plush)(x,15,z,w>3?2:1,3,w>3?2:1)
   bone(dome)(x,17.5,z,w,2,w)
   if(w>3)bone(dome)(x,19.5,z,3,1,3)
  }
  spore('spore_0',1,5.5,5)
  spore('spore_1',-2.5,9.5,3)
  for(const s of sides){
   const n=side(s)
   // Hind leg: the haunch is a stepped disc around the hip, the long foot lies flat under it.
   const hip=[s*6.5,7.75,6.5],knee=[s*6.75,4.25,2],heel=[s*6.75,1.5,8.5]
   const thigh=open('thigh_'+n,'rump',hip)(pelt)
   thigh(s*6.75,2.5,6.5,3,10,5)
   thigh(s*6.75,3.5,6.5,3,8,8)
   thigh(s*6.75,5,6.5,3,5,10)
   thigh(s*7.25,4,6.5,4,7,4)
   thigh(s*7.25,5,6.5,4,5,7)
   rod(open('shin_'+n,'thigh_'+n,knee)(pelt),knee,heel,2,2)
   open('foot_'+n,'shin_'+n,heel)(pelt)(s*6.75,.25,5.75,3,2,7)
   open('toe_'+n,'foot_'+n,[s*6.75,1,2.5])(plush)(s*6.75,0,.75,4,2,4)
   // Front leg
   const top=[s*3.25,6,-2.75],elbow=[s*3.5,4.25,-.25],wrist=[s*3.5,1.5,-5.75]
   rod(open('arm_'+n,'body',top)(pelt),top,elbow,3,3,2)
   rod(open('wrist_'+n,'arm_'+n,elbow)(pelt),elbow,wrist,2,2)
   open('paw_'+n,'wrist_'+n,wrist)(plush)(s*3.5,0,-6.75,3,2,4)
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>{const n=side(s);return [
  ['hind_'+n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'foot_'+n,toe:'toe_'+n,bend:1}],
  ['front_'+n,{hip:'arm_'+n,knee:'wrist_'+n,foot:'paw_'+n,bend:-1}]
 ]})),
 follow:[
  {bone:'ear_left',hz:2.9,damp:.34,limit:18},{bone:'ear_right',hz:2.5,damp:.34,limit:18},
  {bone:'eartip_left',hz:3.8,damp:.3,limit:22},{bone:'eartip_right',hz:3.3,damp:.3,limit:22},
  {bone:'tail',hz:4.3,damp:.3,limit:12},{bone:'cap',hz:3.6,damp:.4,limit:3},
  {bone:'spore_0',hz:5,damp:.3,limit:7},{bone:'spore_1',hz:5.8,damp:.3,limit:7}
 ],
 pose:q=>clips[q.action](q,q.t,q.u)
}
