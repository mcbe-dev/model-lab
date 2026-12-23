// Crystal Dragonfly: four glass wings on a humped thorax, a needle abdomen of seven links and one
// large eye sunk between two faceted lobes.
import {sides,side,hold,beat,wave,smooth,mix,tau} from './kit.mjs'
import {fur,coat,rock,violet,gem,ivory} from './paints.mjs'
import {mul,linear,rotation,turnBack,euler,arc,sub} from './matrix.mjs'
const {sin,cos,asin,atan2,hypot,floor,round,abs,max,PI}=Math
const deg=PI/180
// Each wing is one drawing seen from above. Columns u run from the hinge to the tip, rows v back from
// the leading edge. Every panel is a window into it: first column, length, rows.
// stance: degrees up, forward and leading edge down.
const wings=[
 {hinge:[2.5,17,-3],lead:-2.5,joint:8.5,stance:[15,8,24],droop:5,spot:14,panes:[[0,9,4],[8,8,5],[16,3,3]],split:1},
 {hinge:[2.5,16,2.5],lead:-2,joint:8.5,stance:[3,-11,20],droop:4,spot:12,panes:[[0,2,4],[2,7,6],[8,7,5],[15,2,3]],split:2}
]
const rowsAt=(w,u)=>max(0,...w.panes.map(([from,long,rows])=>u>=from&&u<from+long?rows:0))
// Dark leading edge with one crystal spot, a light hem along the outline, calm glass between thin veins.
const glass=(w,u,v,face)=>{
 if(v===0)return u===w.spot?gem[5]:u===w.spot+1?gem[6]:rock[face==='top'?3:face==='bottom'?1:2]
 if(v===rowsAt(w,u)-1||v>=rowsAt(w,u+1)||u>1&&v>=rowsAt(w,u-1))return violet[4]
 // Veins slant outward to the rear. The cell behind each one catches the light near the leading edge.
 const c=(u-(v>>1)+9)%5
 if(u<2||c===0)return violet[1]
 return violet[c<3&&v<3?3:2]
}
const attitude=([up,fore,dip],s)=>rotation([dip,s*fore,-s*up])
const paints={}
for(const s of sides)wings.forEach((w,i)=>w.panes.forEach(([from],n)=>{
 paints['fly_pane_'+side(s)+i+'_'+n]=f=>glass(w,from+(s>0?f.i:f.W-1-f.i),f.k,f.face)
}))
// Two violet bands climb the flanks backwards and cross the back.
const hair=fur([rock[2],rock[4],rock[5],rock[6]],{seed:4})
const pelt=(front,top)=>f=>{
 const z=front+f.k,y=top-f.j,q=z+(16-y)*.6+(f.face!=='top'&&f.noise(5,1)>.6?.5:0)
 for(const at of [-3.5,1.5])if(q>=at&&q<at+2)return f.face==='bottom'?violet[1]:violet[q<at+1?4:3]
 return hair(f)
}
// Facets of a compound eye: staggered cells, a lit crown and a dark lower edge.
const lobe=f=>{
 const top=f.side>=4,row=floor((top?f.y:f.j)/2),c=((top?f.x:f.around)+(row&1)*2)%4
 if(f.face==='bottom')return violet[c?1:0]
 const n=top||f.j<2?3:f.j<f.H-3?2:1
 return violet[max(0,n-(c===0?1:0)+(top&&f.edge===0?1:0))]
}
Object.assign(paints,{
 fly_core:pelt(-7,16),fly_hump:pelt(-5,19),fly_rump:pelt(1,15),
 fly_chest:coat([rock[1],rock[2],rock[3],rock[5]],{seed:6}),
 fly_skull:coat([rock[1],rock[3],rock[4],rock[6]],{seed:3}),
 fly_lobe:lobe,
 // The lobes meet over the brow and leave a dark seam and a dark front edge.
 fly_brow:f=>f.face==='bottom'?rock[f.k===0?3:f.X<1?0:1]:f.k===0||f.X<1&&f.side!==0&&f.side!==2?rock[f.face==='top'?5:f.face==='front'?4:2]:violet[f.face==='top'?f.k<4?4:3:2],
 // Glossy links: a streak on the back, a dark belly and a violet ring at the rear edge.
 fly_link:f=>{
  const ring=f.k===f.D-1&&(f.face!=='back'||f.edge===0)
  if(ring)return violet[f.face==='top'?4:f.face==='bottom'?1:f.j===0?4:f.j<f.H/2?3:2]
  if(f.face==='top')return rock[f.k===0?3:f.X<1?6:5]
  if(f.face==='bottom')return rock[f.k===0?0:1]
  if(f.face==='back')return rock[1]
  return rock[f.j===0?(f.k===1?6:4):f.j===f.H-1?1:f.j===1?3:2]
 },
 fly_thigh:f=>f.j===f.H-1?violet[3]:rock[f.j===0?2:f.side===1||f.side===2?5:4],
 fly_shin:f=>f.j===f.H-1?ivory[2]:f.j===0?violet[2]:rock[f.j===f.H-2?3:f.side===1||f.side===2?5:4],
 fly_jaw:f=>rock[f.j===0?5:2],
 fly_fang:f=>ivory[f.k===0?4:f.k===1?3:1]
})
// Hip, knee and claw of the left legs from front to back. Folded they form a basket.
const legs=[
 [[2,9.5,-5],[4.8,7.4,-8.2],[2.2,3.9,-11]],
 [[2.2,9.2,-2.5],[5.6,6,-4],[2.4,2.6,-6]],
 [[2,9.2,0],[5,6.2,1.6],[2.2,3,-1.6]]
]
const flip=(p,s)=>[s*p[0],p[1],p[2]]
// Rise of each abdomen link in degrees. Together they form a slight arch.
const arch=[10,7,3,-2,-6,-10,-13],girth=[[4,4],[3,4],[3,3],[2,3],[2,2],[2,2],[3,2]],tail=arch.map((_,i)=>'tail_'+i)
// Boxes of a tilted part are laid out flat around its joint and turned together.
const lay=(put,from,m)=>(x,y,z,w,h,d,paint)=>{
 const c=linear(m,[x,y+h/2,z]).map((v,i)=>v+from[i])
 put(c[0],c[1]-h/2,c[2],w,h,d,paint,euler(m).map(v=>+v.toFixed(2)))
}
// A thin rod between two points.
const rod=(put,a,b,paint)=>{
 const v=a[1]>b[1]?sub(a,b):sub(b,a),l=hypot(...v),h=round(l)
 put((a[0]+b[0])/2,(a[1]+b[1]-h)/2,(a[2]+b[2])/2,1,h,1,paint,[asin(-v[2]/l)/deg,0,atan2(v[0],v[1])/deg])
}
// One wing beat after n strokes. The hind pair answers half a beat later. Each wing sweeps forward on
// its way down, dips the leading edge into the stroke and drags its outer panel behind.
const stroke=(n,i,amp,flex=.5,feather=.5)=>{
 const a=tau*(n+i/2)
 return {up:amp*sin(a),fore:-amp*.2*sin(a),dip:-amp*feather*cos(a),bend:-amp*flex*cos(a)}
}
// Turns one wing away from its stance, in the wing's own terms. lift tips a folded wing up at its far end.
function wing(q,s,i,{up=0,fore=0,dip=0,bend=0,twist=0,lift=0}){
 const a=wings[i].stance,rest=attitude(a,s),name=side(s)+'_'+i
 const now=mul(rotation([lift,0,0]),attitude([a[0]+up,a[1]+fore,a[2]+dip],s))
 q.turn('wing_'+name,...euler(mul(now,turnBack(rest))))
 q.turn('tip_'+name,...euler(mul(mul(rest,rotation([twist,0,-s*bend])),turnBack(rest))))
}
const each=(q,rule)=>{for(const s of sides)for(const i of [0,1])wing(q,s,i,rule(s,i))}
// 1 stretches the abdomen into a straight line behind the thorax.
const straighten=(q,k)=>arch.forEach((a,i)=>q.turn(tail[i],-k*(i?a-arch[i-1]:a),0,0))
// Bends the abdomen evenly. Positive up lifts its tip.
const curl=(q,up,left=0)=>tail.forEach((name,i)=>q.turn(name,up*(.6+.13*i),left*(.6+.13*i),0))
// Front legs: 0 rests in the basket, 1 reaches past the chin.
function reach(q,s,k,close=0){
 const [hip,knee,claw]=legs[0].map(p=>flip(p,s)),a=sub(knee,hip),b=sub(claw,knee)
 const one=arc(a,mix(a,[s*(2.4-close),-1.4,-4.6],k)),two=arc(b,linear(turnBack(one),mix(b,[s*(-1-close),-.4,-5.2],k)))
 q.turn('leg_'+side(s)+'_0',...euler(one));q.turn('shin_'+side(s)+'_0',...euler(two))
}
// Every clip in its own function. Times are seconds, distances units, angles degrees.
const clips={
 // Hovering on the spot. A glance, a lean and a sideways dart, a long hold, then the way back.
 idle(q){
  const {t,u}=q,a=t/.25
  const x=q.key([[0,0],[1,0],[1.2,4.7,'out'],[1.4,3.8],[1.65,4],[2.6,3.8],[2.8,-1.2,'out'],[3,-.2],[3.25,-.4],[4,0]])
  const lean=q.key([[0,0],[.85,0],[1,12],[1.2,-10],[1.38,4],[1.55,0],[2.45,0],[2.6,-13],[2.8,11],[2.98,-4],[3.15,0]])
  q.move('body',x,.45*wave(u,0,2)+.2*wave(u,.3,3)-.12*sin(tau*a)-.04*abs(lean),.3*wave(u,.2))
  q.turn('body',1.5*wave(u,.1,2),q.key([[0,0],[.85,0],[1,-6],[1.25,-2],[1.55,0],[2.45,0],[2.6,6],[2.85,2],[3.15,0]]),lean)
  const tilt=q.key([[0,0],[.3,0],[.4,14,'out'],[.7,13],[.8,0,'out'],[1.75,0],[1.85,-12,'out'],[2.15,-11],[2.25,0,'out'],[3.4,0],[3.5,-14,'out'],[3.75,-13],[3.85,0,'out']])
  const look=q.key([[0,0],[.75,0],[.85,-14,'out'],[1.2,-10],[1.4,0],[2.35,0],[2.45,14,'out'],[2.8,10],[3,0]])
  q.turn('head',2*wave(u,.4,2),look,tilt-lean*.8)
  curl(q,q.key([[0,0],[.6,-4],[1,-1],[1.2,3],[1.55,-1],[2.2,-5],[2.6,-1],[2.85,3.5],[3.25,-2],[4,0]]),q.key([[0,0],[1,0],[1.15,-3],[1.4,2],[1.7,0],[2.6,0],[2.75,3],[3,-2],[3.3,0]]))
  const chew=beat(t,1.95,.1)+beat(t,2.1,.1)
  for(const s of sides)q.turn('mandible_'+side(s),0,-s*13*chew,0)
  each(q,(s,i)=>{const w=stroke(a,i,15);w.up+=s*lean*.3;return w})
 },
 // Nose down, abdomen stretched into a rudder, legs swept back. Three beats per loop.
 fly(q){
  const {u}=q,a=q.t/.2
  q.move('body',0,.4*wave(u,.1)-.3*sin(tau*a),0)
  q.turn('body',14+1.2*wave(u,.3),0,1.8*wave(u))
  q.turn('head',-9-1.2*wave(u,.4),0,-1.6*wave(u))
  straighten(q,.9)
  q.turn(tail[0],-5+wave(u,.6),1.5*wave(u,.7),0)
  for(const s of sides){
   q.turn('leg_'+side(s)+'_0',14,0,0)
   for(const i of [1,2])q.turn('leg_'+side(s)+'_'+i,26+3*wave(u,.2*i),0,0)
  }
  each(q,(s,i)=>{const w=stroke(a,i,20);w.fore+=i?-3:2;return w})
 },
 // Backs up and climbs, takes aim, dives along one straight line, strikes, brakes and backs home.
 attack(q){
  const {t}=q
  const z=q.key([[0,0],[.15,-.4],[.5,3],[.85,6.2],[1.1,7],[1.25,7.8],[1.5,-10.6,'in'],[1.55,-11.2,'out'],[1.65,-11],[2.1,.8],[2.35,0]])
  const y=q.key([[0,0],[.15,-.6],[.5,2.6],[.85,6],[1.1,6.8],[1.25,7.4],[1.5,1.2,'in'],[1.6,1,'out'],[1.85,2.2],[2.15,.8],[2.4,0]])
  const pitch=q.key([[0,0],[.15,4],[.45,-10],[.8,-5],[1.05,17],[1.2,26],[1.3,23],[1.5,19],[1.62,-2],[1.78,-15],[2.05,-6],[2.3,1.5],[2.45,0]])
  const roll=q.key([[0,0],[.4,0],[.62,6.5],[.87,-5],[1.07,0]])
  q.move('body',0,y,z)
  q.turn('body',pitch,0,roll)
  // The chin stays clear of the front legs while the body rears up.
  q.turn('head',-(pitch>0?.55:.15)*pitch-9*hold(t,1.48,1.58,1.68,1.95),0,-roll*.8)
  straighten(q,hold(t,.9,1.2,1.46,1.74)*.9)
  curl(q,q.key([[0,0],[.35,-4],[.8,3],[1.1,1],[1.46,0],[1.7,-7.5],[1.92,3.5],[2.15,-1.5],[2.45,0]]))
  const strike=q.key([[0,0],[.9,-.12],[1.25,-.2],[1.47,1,'in'],[1.62,.9],[1.95,0]])
  const bite=q.key([[0,0],[1,0],[1.25,1],[1.45,1.1],[1.5,-.3,'in'],[1.7,0]])
  for(const s of sides){
   reach(q,s,strike,hold(t,1.46,1.52,1.6,1.8))
   q.turn('mandible_'+side(s),0,-s*24*bite,0)
   for(const i of [1,2])q.turn('leg_'+side(s)+'_'+i,(i>1?22:-14)*hold(t,1.05,1.25,1.5,1.7),0,0)
  }
  const power=q.key([[0,0],[.15,1],[1.05,1],[1.25,.2],[1.45,.1],[1.6,1],[2.25,.9],[2.5,0]])
  const back=hold(t,1.05,1.25,1.42,1.66),flare=beat(t,1.68,.18)
  each(q,(s,i)=>{const w=stroke(t/.2,i,19*power);w.up+=(i?6:9)*back+12*flare;w.fore+=(i?-14:-26)*back+10*flare;w.dip-=10*back+16*flare;return w})
 },
 // The wings brace edge-on in one plane and hum, then snap over and show their glass.
 ranged(q){
  const {t}=q,charge=hold(t,.1,1,1.36,1.44),kick=q.key([[0,0],[1.38,0],[1.5,1,'out'],[1.75,.7],[2.15,-.12],[2.5,0]])
  q.move('body',0,.8*charge+.4*kick,.8*charge+3.2*kick)
  q.turn('body',3*charge-11*kick,0,0)
  q.turn('head',-3*charge+6*kick,0,0)
  curl(q,q.key([[0,0],[.1,0],[1,5],[1.34,5],[1.62,-5],[1.9,-2.5],[2.25,1],[2.6,0]]))
  for(const s of sides)q.turn('mandible_'+side(s),0,-s*(10*charge+14*kick),0)
  const brace=hold(t,.1,.55,1.29,1.43),open=q.key([[0,0],[1.3,0],[1.47,1,'out'],[1.7,.9],[2.25,0]])
  const power=hold(t,.02,.12,.3,.5)+hold(t,1.75,2.1,2.55,2.8)
  each(q,(s,i)=>{
   const w=stroke(t/.2,i,17*power),hum=3*brace*smooth(t/1.3)*cos(tau*(t/.1+i/2))
   w.up+=(i?0:-12)*brace+hum+(i?10:16)*open;w.fore+=(i?-3:6)*brace+(i?4:8)*open;w.dip+=(i?-19:-23)*brace+28*open;w.bend+=-hum-4*brace+5*open
   return w
  })
 },
 // Knocked over sideways. The wings catch the air and roll it back.
 hit(q){
  const push=q.key([[0,0],[.1,1,'out'],[.25,.35],[.38,-.12],[.45,0]]),roll=q.key([[0,0],[.1,27,'out'],[.25,-10],[.38,3],[.45,0]])
  q.move('body',3.4*push,-1.2*push,push)
  q.turn('body',-7*push,-9*push,roll)
  q.turn('head',8*push,6*push,-roll*.5)
  curl(q,-7*push,-5*push)
  for(const s of sides)for(const i of [0,1,2])q.turn('leg_'+side(s)+'_'+i,0,0,s*14*push)
  each(q,(s,i)=>({up:s*roll*.6+(i?-5:7)*push,fore:-6*push,bend:s*roll*.3}))
 },
 // Comes up nose first with the wings folded along the back, levels out and opens them.
 summon(q){
  const {t}=q,tuck=1-smooth((t-.45)/.45)
  q.turn('body',-24*tuck,0,0)
  q.turn('head',20*tuck,0,q.key([[0,0],[.93,0],[.98,7],[1.04,-7],[1.1,4],[1.18,0]]))
  curl(q,-4*tuck)
  for(const s of sides)for(const i of [0,1,2])q.turn('leg_'+side(s)+'_'+i,30*tuck,0,0)
  each(q,(s,i)=>{
   const late=i*.05,k=1-q.key([[0,0],[.58+late,0],[.82+late,1.12,'out'],[.92+late,.95],[1.02+late,1]]),w=stroke(t/.2,i,13*hold(t,.88,.95,1.05,1.18))
   w.up+=(i?-48:-62)*k;w.fore+=(i?-60:-76)*k;w.dip+=(i?-14:-18)*k;w.lift=(i?-2:7)*k
   return w
  })
 },
 // The wings stop, it drops in half a turn, lands on its belly and the wings settle on the floor.
 death(q){
  const {t}=q,spin=q.key([[0,0],[.12,0],[.85,1],[1,1]])
  q.move('body',4*sin(PI*spin),q.key([[0,0],[.14,.7,'out'],[.8,-6.9,'in'],[.88,-6,'out'],[.95,-6.7,'in']]),-3*sin(PI*spin))
  q.turn('body',q.key([[0,0],[.12,-8],[.4,8],[.68,2],[.84,-3],[.95,-2]]),-165*spin,q.key([[0,0],[.42,10],[.75,2],[.92,0]]))
  q.turn('head',q.key([[0,0],[.3,-14],[.68,-14],[.8,-6],[.86,-2],[.96,-6]]),0,0)
  curl(q,q.key([[0,0],[.15,3],[.5,5],[.76,4.5],[1,-1.8]]))
  const flop=smooth((t-.76)/.2),up=hold(t,.05,.35,.7,.84)
  each(q,(s,i)=>({up:(i?40:32)*up+(i?-42:-58)*flop,dip:-(i?16:20)*flop,bend:14*up+(i?24:30)*flop}))
  for(const s of sides)for(const i of [0,1,2])q.turn('leg_'+side(s)+'_'+i,0,0,-s*70*smooth((t-.25)/.45))
 }
}
export default {
 id:'crystal_dragonfly',
 description:'A darting dragonfly with four long glass wings, a fuzzy humped thorax and a needle-thin abdomen of seven glossy links. One large eye glows between two faceted lobes.',
 attack:'The dragonfly backs up and rises, tilts its nose down, dives in a straight line and strikes with its front legs and mandibles.',
 center:13,span:46,
 props:{friend:true,airborne:true,flutter:true,collision:{width:.9,height:1.2},movement:'The front and hind wings beat in turn and their outer panels trail behind. In flight the body noses down and the abdomen stretches into a straight rudder.'},
 lengths:{idle:4,fly:.6},
 paints,
 follow:[
  {bone:['tail_2','tail_4','tail_6'],hz:3,damp:.42,limit:16,gain:.55},
  {bone:sides.flatMap(s=>[1,2].map(i=>'leg_'+side(s)+'_'+i)),hz:3.4,damp:.3,limit:22}
 ],
 touch:[],
 build(part){
  const body=part('body',null,[0,14,0])
  body(0,10,-2.5,8,6,9,'fly_core')
  body(0,15,-1,6,4,8,'fly_hump')
  body(0,10.5,2.75,6,5,4,'fly_rump')
  body(0,9,-2.5,6,2,7,'fly_chest')
  body(0,11.5,-8,4,4,4,'fly_chest')
  const head=part('head','body',[0,13.5,-8.5])
  head(0,9.5,-11.25,8,8,4,'fly_skull')
  head(0,9.5,-13.75,8,8,1,'iris')
  head(0,17.5,-12,8,1,6,'fly_brow')
  head(0,7.5,-12,6,2,5,'fly_skull')
  // Three crossed boxes round each lobe off.
  for(const s of sides){
   head(s*5,10,-12,2,7,4,'fly_lobe')
   head(s*4.5,9,-12,1,9,4,'fly_lobe')
   head(s*4.5,10,-12,1,7,6,'fly_lobe')
   const jaw=part('mandible_'+side(s),'head',[s*2,8,-14])
   jaw(s*2,6,-14.5,2,2,2,'fly_jaw')
   jaw(s*1.25,5.5,-15.75,1,1,3,'fly_fang',[0,s*18,0])
  }
  let at=[0,13.2,4]
  arch.forEach((a,i)=>{
   const [w,h]=girth[i],go=n=>[0,at[1]+n*sin(a*deg),at[2]+n*cos(a*deg)],mid=go(1.15)
   const link=part(tail[i],i?tail[i-1]:'body',at)
   link(0,mid[1]-h/2,mid[2],w,h,3,'fly_link',[a,0,0])
   if(i===6){const end=go(3.2);link(0,end[1]-1,end[2],2,2,3,'crystal',[a,0,45])}
   at=go(2.3)
  })
  for(const s of sides)wings.forEach((w,i)=>{
   const name=side(s)+'_'+i,hinge=flip(w.hinge,s),m=attitude(w.stance,s),far=linear(m,[s*w.joint,0,0]).map((v,k)=>v+hinge[k])
   const links=[lay(part('wing_'+name,'body',hinge),hinge,m),lay(part('tip_'+name,'wing_'+name,far),far,mul(m,rotation([0,0,s*w.droop])))]
   w.panes.forEach(([from,long,rows],n)=>links[+(n>=w.split)](s*(from+long/2-(n<w.split?0:w.joint)),-.5,w.lead+rows/2,long,1,rows,'fly_pane_'+side(s)+i+'_'+n))
  })
  for(const s of sides)legs.forEach((points,i)=>{
   const [hip,knee,claw]=points.map(p=>flip(p,s)),leg=part('leg_'+side(s)+'_'+i,'body',hip)
   rod(leg,hip,knee,'fly_thigh')
   rod(i?leg:part('shin_'+side(s)+'_0','leg_'+side(s)+'_0',knee),knee,claw,'fly_shin')
  })
 },
 pose:q=>clips[q.action](q)
}
