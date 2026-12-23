import {sculpt} from './kit.mjs'
import {ramps} from './paint.mjs'
import {wave,ramp,pulse,key,ring,land,bump} from './curves.mjs'

// A wet sea green for the back, a hot coral for the fins and a turquoise for the few spots. The shared reef ramp is verdigris metal.
const hues=(name,list)=>ramps[name]=list.split(' ').map(h=>parseInt(h+'ff',16))
hues('tide','143a47 1c5b60 28807a 3fa68d 74cba0 b9ebbf')
hues('fin','8a2436 c63c3c ec5a45 ff7d57 ffa377 ffcfa4')
hues('lagoon','136672 1c98a6 2cc6c9 63e6da a9f5e6 e2fff6')
// Spots by center and radius, mirrored on both flanks.
const spots=[[4,7.9,-.4,1.2],[4,5.9,2.3,1],[2.4,9.4,1.6,1.1],[3,6.3,5.4,1.2],[2,5,9.2,1.1],[4.6,9.4,-6.2,1.3],[4.5,8,-10.4,.9],[1.6,4,11.8,.8]]
// Sea green above and sand below, with one dark texel row between them.
const skin=({x,y,z,normal:[,up]})=>{
 const edge=z<-5?4.9:4.5-.17*z
 if(up<-.7||y<edge)return ['sand',4,'hide']
 if(spots.some(([a,b,c,r])=>Math.hypot(Math.abs(x)-a,y-b,z-c)<r))return ['lagoon',3,'flat']
 return ['tide',y<edge+1&&up<.7?2:3,'hide']
}
// Fins are coral with a lemon hem. `far` counts texels from the free edge, `out` from the leading ray.
const web=(far,out=()=>9)=>c=>{
 const d=far(c),f=out(c)
 if(d<1)return ['gold',4,'flat']
 if(c.H>6&&(d===3||d===4)&&(f===1||f===2))return ['lagoon',3,'flat']
 return ['fin',d<c.H-2||c.H<5?3:2,'hide']
}
const sail=web(({j,side})=>side==='top'?0:side==='bottom'?9:j,({i,W,side})=>side==='left'?W-1-i:side==='right'?i:9)
const fan=web(({i,W,side})=>side==='left'?i:side==='right'?W-1-i:side==='back'?0:9)
const hand=({i,j,W,H,side})=>{
 const d={top:H-1-j,bottom:j,left:W-1-i,right:i,front:0,back:9}[side]
 return d<2?['fin',4-d,'hide']:['tide',4,'hide']
}
// The mouth is a dark line over a coral lip.
const lip=({j,side})=>side==='top'||j<1&&side!=='bottom'?['tide',0,'flat']:['coral',3,'hide']
// The rays of the sail: place on the back, height and lean.
const rays=[[-2.9,9.1,9,3],[-1.3,8.9,10,18],[.3,8.5,9,34],[1.9,8.1,7,50]]
export const model=sculpt({id:'periscope_mudskipper',action:'hop',
 story:'A mudskipper keeps watch over the tide pool through two bronze periscopes that turn on their own. It rows ashore on its fins, and a good view is worth a high hop with the sail wide open.',
 span:42,center:9.8,size:[.9,1.05],color:'#3fa68d',yaw:.8,pitch:.2,
 paints:{skin,sail,fan,hand,lip,arm:({normal})=>['tide',normal[1]>.7?3:4,'hide'],belly:['sand',4,'hide'],band:['rose',2,'cast'],lid:({j})=>['tide',j?3:4,'flat'],spine:({j,side})=>side==='top'||j<1&&side!=='bottom'?['gold',4,'flat']:['fin',1,'hide'],mouth:['tide',0,'flat']},
 inks:{n:['tide',0]}},
({bone,box,bar,within,eyes,sides,tag})=>{
 bone('trunk',[0,4,1])
 box('skin',[0,5.9,-1.2],[7,6,8],{pitch:10})
 box('skin',[0,5.4,-1.6],[8,4,6],{pitch:10,inflate:.15})
 box('skin',[0,9.05,-.9],[5,1,7],{pitch:10})
 box('belly',[0,2.8,-1.9],[6,2,7],{pitch:10})
 // Each ray of the sail is its own bone, so the sail folds back like a fan. The leaves lean a little left and right in turn.
 rays.forEach(([z,y,tall,lean],k)=>{
  bone('ray_'+k,[0,y,z],'trunk')
  within([[0,0,-.35,.35][k],y-.3,z],{pitch:lean},()=>within([0,0,0],{roll:k%2?4:-4},()=>{
   box('sail',[0,tall/2,1.5],[1,tall,4],{inflate:-.12,quiet:true})
   box('spine',[0,(tall+1)/2,-.7],[1,tall+1,1],{inflate:.13,quiet:true})
  }))
 })
 bone('tail_0',[0,4.4,2.8],'trunk')
 box('skin',[0,4.6,4.9],[6,5,5],{pitch:12,inflate:-.1})
 box('skin',[0,7.25,5.1],[4,1,5],{pitch:13})
 box('belly',[0,2,4.7],[4,1,5],{pitch:9})
 bone('crest',[0,7,5.6],'tail_0')
 within([0,6.9,5.4],{pitch:40},()=>{
  box('sail',[0,2,.6],[1,5,3],{quiet:true})
  box('sail',[.3,1.6,3],[1,4,3],{inflate:-.04,pitch:14,quiet:true})
 })
 bone('tail_1',[0,3.5,7.2],'tail_0')
 box('skin',[0,3.4,8.8],[4,4,4],{pitch:10,inflate:.25})
 bone('tail_2',[0,2.6,10.4],'tail_1')
 box('skin',[0,2.6,11.5],[3,3,3],{pitch:5})
 bone('tail_fin',[0,2.8,12.4],'tail_2')
 for(const [i,a] of [-8,18,44,70].entries())within([[0,.3,-.3,.05][i],2.8,12.2],{pitch:-a},()=>box('fan',[0,0,2.3],[1,3,5-(i>2)],{inflate:i%2?-.04:0,quiet:true}))
 for(const s of sides){
  const k=tag(s)
  bone('leg_'+k,[s*4.6,6.2,-2.7],'trunk')
  box('arm',[s*5,6,-2.3],[3,4,4],{pitch:-34})
  bar('arm',[s*5.3,5.4,-2.1],[s*6.1,4,-.6],3,3)
  bone('shin_'+k,[s*6,4,-.6],'leg_'+k)
  bar('arm',[s*6.1,3.9,-.6],[s*6.6,1.5,-4],2,2)
  bone('paw_'+k,[s*6.6,1.2,-4],'shin_'+k)
  // Three broad fingers, each at its own slope, so that the webs overlap cleanly.
  for(const [a,h,tilt] of [[-12,.7,2],[24,1.2,8],[60,.95,5]])within([s*6.6,h,-4],{yaw:-s*a},()=>box('hand',[0,-.05,-2.2],[2,1,5],{pitch:-tilt}))
 }
 bone('head',[0,7,-4.6],'trunk')
 box('skin',[0,7.8,-7.6],[9,5,6])
 box('skin',[0,6.4,-7.5],[10,3,5],{inflate:.12})
 box('skin',[0,10.4,-7.6],[8,1,5])
 box('skin',[0,7.4,-11.2],[7,4,2],{art:{front:['.......','.n...n.','.......','.......']}})
 box('skin',[0,9.5,-10.9],[7,1,2],{pitch:-30,inflate:.25})
 box('mouth',[0,5.44,-9.8],[7,1,4],{inflate:-.1})
 for(const s of sides)box('band',[s*3.25,11.2,-7.5],[4,1,4],{inflate:.1})
 bone('jaw',[0,5,-5.6],'head')
 box('lip',[0,4.7,-11.5],[6,2,2])
 for(const s of sides)box('lip',[s*3.6,5.15,-11.2],[2,2,2],{roll:s*24,yaw:-s*18})
 box('belly',[0,3.9,-8.9],[8,2,5])
 box('belly',[0,3,-8.95],[6,1,4])
 for(const s of sides){
  bone('cheek_'+tag(s),[s*4.4,6,-7],'head')
  box('skin',[s*5.2,5.75,-7.7],[2,4,4],{inflate:-.1})
 }
 for(const s of sides){
  const k=tag(s),x=s*3.25,y=14.5
  // The collar stays on the head, so the tube can slide up through it.
  bone('scope_'+k,[x,11,-7.5],'head')
  box('bronze',[x,12,-7.65],[3,4,3])
  box('bronze',[x,y,-7.8],[4,4,4])
  box('band',[x,y,-5.5],[3,3,1])
  // The rim: eight blocks around the lens, every other one a little further out.
  for(let i=0;i<8;i++){
   const a=(22.5+45*i)*Math.PI/180
   box('bronze',[x+2.3*Math.sin(a),y+2.3*Math.cos(a),-9.9-.28*(i%2)],[2,1,2],{roll:-22.5-45*i,inflate:.14})
  }
  box('lid',[x,y,-9.5],[3,3,1],{inflate:.15,quiet:true})
  eyes([3.25,y,-10.2],'scope_'+k,{w:4,h:4,only:s,rows:['LLLL','LWKL','LKKL','LLLL'],inflate:-.1})
 }
})
// Fold the sail (k from 0 to 1) or snap it wider and taller than at rest (k below 0). A folding ray lifts a
// little out of the back, because its leaf would sink into the body otherwise.
const furl=(q,k)=>{
 rays.forEach((_,i)=>{
  q.turn('ray_'+i,k>0?[62,52,42,33][i]*k:[11,5,-2,-9][i]*k)
  if(k<0)q.size('ray_'+i,1,1-.2*k,1)
  else q.move('ray_'+i,0,[1.5,1.5,1.1,.6][i]*k)
 })
 q.turn('crest',k>0?30*k:10*k)
}
// Bend the tail sideways and up, link by link.
const coil=(q,yaw,rise=0)=>{for(const i of [0,1,2])q.turn('tail_'+i,-rise,yaw)}
const puff=(q,k)=>{for(const s of ['l','r'])q.size('cheek_'+s,1+.4*k,1+.16*k,1+.16*k)}
// Each periscope turns and slides up through its collar on its own.
const scope=(q,k,yaw,up=0,rise=0)=>{q.turn('scope_'+k,rise,yaw);q.move('scope_'+k,0,up)}
export const loose={ray_0:{hz:3.5,limit:8},ray_1:{hz:3.4,limit:8},ray_2:{hz:3.3,limit:8},ray_3:{hz:3.2,limit:8},crest:{hz:3.5,limit:9},tail_fin:{hz:3.2,swing:.7,limit:14}}
export const acts={
 // The left periscope goes up and looks around, then the right one. The body only breathes.
 idle:[4,(q,t,u)=>{
  const breath=wave(2*u)
  q.move('trunk',0,.15*breath)
  q.turn('trunk',.8*breath)
  q.turn('head',-.8*breath,key(u,[0,0],[.56,0],[.63,-8],[.84,-8],[.92,0],[1,0]))
  scope(q,'l',key(u,[0,0],[.06,0],[.12,36],[.26,36],[.32,6],[.4,6],[.46,0],[1,0]),1.2*pulse(u,.03,.1,.4,.47))
  scope(q,'r',key(u,[0,0],[.3,0],[.36,-38],[.52,-38],[.6,0],[.68,0],[.73,-30],[.82,-30],[.9,0],[1,0]),1.2*pulse(u,.28,.35,.84,.92))
  puff(q,pulse(u,.2,.25,.31,.35)+pulse(u,.7,.75,.83,.87))
  furl(q,.3*(bump(u,.48,.55)+bump(u,.55,.62)))
  coil(q,4*wave(u+.1))
  q.blink(t,.1,2.1,3.65)
 }],
 // Crutching: both hands plant together, the body vaults over them and drops on its belly, the tail drags.
 walk:[.95,(q,t,u)=>{
  q.walk(u,{l:0,r:0},{stride:6,lift:1.7,duty:.6,toe:10,side:.6})
  const vault=wave(u-.05)
  q.move('trunk',0,.35+.95*vault,-.7*wave(u+.18))
  q.turn('trunk',5*vault)
  q.turn('head',-4.5*wave(u-.12))
  // The tail lies on the floor: it bends down as the body rises.
  q.turn('tail_0',1-1*vault,3*wave(u+.1));q.turn('tail_1',1-2*vault,7*wave(u));q.turn('tail_2',1-2*vault,9*wave(u-.12))
  furl(q,.1+.1*wave(u+.4))
  puff(q,.5*pulse(u,.6,.72,.86,.98))
 },{travel:10,pin:0}],
 // It crouches and coils, leaps with the sail snapping open, lands with a squash and looks around proudly.
 hop:[2.4,(q,t,u)=>{
  const crouch=pulse(t,0,.34,.4,.52),air=pulse(t,.44,.58,.84,1),squash=pulse(t,.94,1.04,1.08,1.34),proud=pulse(t,1.26,1.5,2.05,2.36)
  const s=(t-.45)/.53,up=s>0&&s<1?4*s*(1-s):0,jig=ring(t-1,3.4,5),look=key(t,[1.3,0],[1.48,.5],[1.66,.5],[1.86,-1],[2.12,-1],[2.36,0])
  q.move('body',0,10*up)
  q.turn('body',key(t,[.4,0],[.54,26],[.72,2],[.88,-12],[1,0]),14*air,-13*air)
  q.move('trunk',0,-1.3*crouch-1.3*squash+.7*proud,1.4*crouch)
  q.turn('trunk',-4*crouch+3*proud+2.5*jig)
  for(const [k,d] of [['l',-1],['r',1]])q.foot(k,{x:d*2.4*air,y:2.6*air,z:1.4*air,pitch:-8*air})
  // The tail lifts in the crouch and the landing, so that the belly takes the weight.
  coil(q,24*crouch-6*air+5*jig,3*crouch+9*air+5*squash)
  furl(q,.85*crouch-1.1*air-.35*squash-proud)
  q.turn('head',5*crouch+6*proud-4*jig,look*12)
  const peek=-.5*crouch-.7*squash+1.4*proud
  scope(q,'l',20*look,peek,8*jig);scope(q,'r',20*look,peek,8*jig)
  puff(q,.9*crouch+.7*squash+.3*proud)
  q.turn('jaw',-12*pulse(t,.5,.6,.78,.92))
  q.shut(pulse(t,.96,1.02,1.08,1.18))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-.6*jolt,1.5*jolt)
  q.turn('trunk',7*jolt,0,-5*jolt)
  q.turn('head',8*jolt,-10*jolt,6*jolt)
  scope(q,'l',22*jolt,-.6*jolt);scope(q,'r',-22*jolt,-.6*jolt)
  coil(q,-12*jolt)
  furl(q,.6*jolt)
  puff(q,.8*jolt)
  q.turn('jaw',-12*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // Two flops, each weaker than the last. Then it tips over onto its left side and the arms fall open.
 death:[2.4,(q,t,u)=>{
  const one=bump(u,.03,.22),two=bump(u,.28,.41),fall=land(u,.43,.61,.75),pull=bump(u,.43,.6),tuck=ramp(u,.46,.6),limp=ramp(u,.54,.8),drop=land(u,.55,.74,.86)
  // The belly slaps down after each flop and the body stays low for a moment.
  const slap=key(u,[0,0],[.2,0],[.235,1],[.27,.7],[.31,0],[.395,0],[.43,.9],[.5,0],[1,0])
  q.move('body',3.5*fall,4*one+1.8*two)
  q.turn('body',12*one-3*two,-4*fall,20*one-15*two+83*fall)
  q.move('trunk',0,-1.1*slap)
  q.turn('trunk',-2*slap)
  coil(q,18*one-16*two,8*one+5*two+2*slap)
  for(const [i,yaw] of [-8,-5,-2].entries())q.turn('tail_'+i,0,yaw*limp)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('leg_'+k,26*one+16*two,0,s*(22*one+13*two+16*slap)),q.move('leg_'+k,0,1.1*slap)
  // The left arm pulls in as the body tips over it, then slides out flat below the belly. The right one drops
  // across it, with the hand near the floor.
  q.move('leg_l',.9*tuck+.6*pull,-1.1*tuck+1.4*pull);q.size('leg_l',1-.45*tuck,1,1)
  q.turn('leg_l',38*tuck,2*tuck,25*tuck);q.turn('shin_l',-55*tuck,-17*tuck,-21*tuck);q.turn('paw_l',-4*tuck,-57*tuck,-92*tuck)
  q.move('leg_r',0,-1.2*limp,.4*limp)
  q.turn('leg_r',36*drop,-3*drop,-19*drop);q.turn('shin_r',-99*drop,-31*drop,-20*drop);q.turn('paw_r',-40*limp,-19*limp,-79*limp)
  furl(q,-.8*one-.4*two+.3*slap+limp)
  for(const i of [0,1,2,3])q.turn('ray_'+i,0,0,9*limp)
  q.turn('head',8*one-6*slap,6*limp)
  q.turn('jaw',-14*one-10*two-8*pulse(u,.45,.55,.62,.78))
  puff(q,.8*one+.5*two-1.4*ramp(u,.44,.58))
  scope(q,'l',2*limp,-.6*limp);q.turn('scope_l',0,0,-5*limp);scope(q,'r',-10*limp,-.6*limp)
  q.shut(.55*slap+ramp(u,.66,.8))
 },{pin:.62,summary:'The death clip gives two flops, each weaker than the last, then the mudskipper tips onto its side with its arms spread, the sail folds and the eyes close.'}]
}
