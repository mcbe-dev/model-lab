import {sides,side,hold,beat,wave,smooth,mix,step,clamp,corners,boneMatrices} from './kit.mjs'
import {apply,mul,rotation,euler} from './matrix.mjs'
import {rock,violet,gem,ivory} from './paints.mjs'
const {sin,cos,PI,abs,hypot,asin,atan2,min,max,exp,round}=Math
const deg=180/PI
// Left half of the wing case as hollow plates: corner x, y, z and size. Steps of one or two units round the dome.
const plates=[
 [.5,15,1.2,4,2,6],      // crown
 [.5,12.6,-.9,5,3,10],   // roof
 [4.5,10,-1.6,2,4,11],   // shoulder
 [5,8.4,-1.2,2,3,10],    // flank
 [.5,9.6,8,4,5,3],       // upper rear
 [.5,5.8,9.6,4,5,3],     // lower rear
 [4,7.6,8,2,5,3]         // rear corner
]
// Broad shield over the front legs: full boxes, same order of numbers.
const shields=[[-6,6.8,-7.3,12,6,5],[-4.5,11.8,-6.8,9,2,4],[5.2,8.2,-6.9,2,4,4],[-7.2,8.2,-6.9,2,4,4]]
// One light plays over a whole vault, so the shine runs on from plate to plate.
const sheen=(ramp,mid,radius,cut,[x0,y0,z0],under)=>f=>{
 const hidden=under?.(f)
 if(hidden)return hidden
 const p=[x0+f.i+.5,y0+f.H-f.j-.5,z0+f.k+.5],n=p.map((v,i)=>(v-mid[i])/radius[i]**2)
 const d=(abs(n[0])*.42+n[1]*.8-n[2]*.42)/hypot(...n)
 let tone=cut.filter(c=>d>c).length
 if(f.side<4&&f.y===0)tone++
 if(f.face==='top'&&f.H===5&&f.D===3&&f.k<2)tone-- // shadow of the plate above
 if(abs(d-.86)<.035)tone=ramp.length-1
 return ramp[clamp(tone,0,ramp.length-1)]
}
const lining=s=>f=>f.face==='bottom'||f.face===(s>0?'right':'left')||f.face==='front'&&f.H>3?f.y===0&&f.side<4?violet[0]:f.noise(4)>.55?'181421':'10091b':0
const case_=(s,[x,y,z,w])=>sheen(violet,[0,5,5.4],[7,12,7.6],[-.1,.3,.76],[s>0?x:-x-w,y,z],lining(s))
const shield=at=>sheen(rock.slice(1),[0,3,-3.4],[7.4,10.6,6],[-.2,.12,.42,.74],at,f=>f.face==='bottom'?rock[f.noise(3)>.5?1:0]:0)
const belly=f=>{
 const band=f.k%3
 if(f.face==='bottom'||f.face==='top')return band===0?rock[0]:rock[f.X<1?3:band===1?2:1]
 return f.y===0?rock[3]:band===0?rock[0]:rock[f.y>f.h-2?1:2]
}
const chitin=(dark,mid,light,rim)=>f=>{
 if(f.face==='top')return rock[f.k===0||f.edge===0&&f.D>3?rim:light]
 if(f.face==='bottom')return rock[f.noise(2)>.6?mid:dark]
 return rock[f.y===0?rim:f.y===f.h-1?dark:f.x===0?light:mid]
}
// Crystal facets: a bright left edge, a dark right edge and one refracted streak on the front.
const prism=(from,to)=>f=>{
 if(f.side>=4)return gem[clamp(round(f.side===4?to:from-1)+(f.edge===0?0:1),0,7)]
 const up=1-(f.y+.5)/f.h,facet=f.w<2?0:f.x===0?.9:f.x===f.w-1?-.9:0
 const streak=f.face==='front'&&f.w>1&&f.y+f.x===f.h-2?2:0
 return gem[clamp(round(mix(from,to,up)+facet+streak-(f.face==='back'?.6:0)),0,7)]
}
const joint=f=>violet[f.face==='top'?4:f.face==='bottom'?1:f.y===0?3:2]
const club=f=>violet[f.side<4?f.y%2===0?4:1:f.face==='top'?4:1]
const dusk=f=>f.side<4?violet[1]:f.i===0||f.k===0?violet[2]:(f.i+f.k)%4===0?violet[1]:f.noise(6)>.6?'201a2b':violet[0]
const fang=f=>ivory[f.side===5?1:f.k===0?4:f.face==='top'?3:2]
// Turn that lays the x side (or the y side) of a box along a direction.
const alongX=([x,y,z])=>{const l=hypot(x,y,z);return [0,-asin(z/l)*deg,-atan2(y,x)*deg]}
const alongY=([x,y,z])=>{const l=hypot(x,y,z);return [-asin(z/l)*deg,0,atan2(x,y)*deg]}
const between=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)
const mirror=(s,v)=>[s*v[0],v[1],v[2]]
const turned=(s,v)=>[v[0],s*v[1],s*v[2]]
// The horn as one bent rod: points of the shaft, then of one prong. x, y, z.
const shaft=[[0,13,-9.6],[0,15.3,-12.7],[0,18.3,-15],[0,20.9,-16]],prong=[[.6,20.5,-15.9],[3,22.7,-16.7],[3.7,24.8,-16.7]]
// Hip, knee and ankle of the left legs, front to back, and the heading of the foot.
const joints=[
 [[4,4,-3.7],[8.8,5.8,-6],[9.7,1.4,-8.7],-42],
 [[4,4,.2],[9.2,5.9,.2],[10.2,1.4,.3],-88],
 [[4,4,4.1],[8.7,5.9,6.8],[9.7,1.4,9.4],-136]
]
const legs=Object.fromEntries(sides.flatMap(s=>joints.map((_,i)=>[side(s)+'_'+i,{hip:'femur_'+side(s)+'_'+i,knee:'tibia_'+side(s)+'_'+i,foot:'foot_'+side(s)+'_'+i,splay:true}])))
// Landing times of the two tripods. The hind foot of each tripod lands a moment before the front one.
const tripod={left_2:0,right_1:.03,left_0:.06,right_2:.5,left_1:.53,right_0:.56}
const first=n=>tripod[n]<.4
// Everything except the legs, used to rest the overturned shell on the floor.
let trunk=[]
export default {
 id:'prism_beetle',
 description:'A heavy rhinoceros beetle with a high domed violet wing case and a broad basalt shield. One tall crystal horn sweeps forward from its brow and forks at the end.',
 attack:'The beetle lowers its horn to the floor, scrapes the ground twice with a foreleg, charges and scoops the horn upwards.',
 center:11,span:40,
 props:{friend:true,airborne:false,collision:{width:1,height:.85},movement:'Six legs step in alternating tripods. The shell rocks only slightly.'},
 lengths:{idle:5,walk:.9,run:.4},
 paints:{
  ...Object.fromEntries(plates.flatMap((p,i)=>sides.map(s=>['beetle_case_'+side(s)+'_'+i,case_(s,p)]))),
  ...Object.fromEntries(shields.map((p,i)=>['beetle_shield_'+i,shield(p)])),
  beetle_belly:belly,beetle_head:chitin(1,3,4,6),beetle_brow:chitin(1,4,5,6),beetle_root:chitin(2,5,5,6),beetle_leg:chitin(1,2,4,5),beetle_hook:chitin(0,1,2,4),
  beetle_prism_0:prism(1.4,2.6),beetle_prism_1:prism(2.4,3.6),beetle_prism_2:prism(3.4,4.4),beetle_prism_3:prism(3.8,5.2),beetle_prism_4:prism(5.4,6.6),
  beetle_joint:joint,beetle_club:club,beetle_dusk:dusk,beetle_fang:fang
 },
 legs,
 follow:[{bone:['antenna_left','antenna_right'],hz:3.2,damp:.3,limit:30}],
 build(part,p){
  // A box of whole length from a to b.
  const rod=(put,a,b,w,d,paint,extra=0)=>{
   const v=b.map((n,i)=>n-a[i]),l=round(hypot(...v)+extra),m=between(a,b,.5)
   put(m[0],m[1]-l/2,m[2],w,l,d,paint,alongY(v))
  }
  const body=part('body',null,[0,5,0])
  body(0,2.6,-2.8,9,5,6,'beetle_belly')
  body(0,3,4,9,6,9,'beetle_belly')
  body(0,3.6,9.4,7,5,4,'beetle_belly')
  body(0,7,-1.8,9,5,3,'beetle_leg')
  body(0,12.4,-1.6,3,1,3,'beetle_brow',[0,45,0])
  const chest=part('pronotum','body',[0,8,-2.6])
  shields.forEach(([x,y,z,w,h,d],i)=>chest(x+w/2,y,z+d/2,w,h,d,'beetle_shield_'+i))
  const head=part('head','pronotum',[0,6,-6.5])
  head(0,3.6,-7.4,9,8,4,'beetle_head')
  head(0,4.6,-5,7,6,3,'beetle_leg')
  head(0,3.5,-9.75,8,8,1,'iris')
  head(0,2.5,-9.6,8,1,4,'beetle_brow')
  head(0,11.8,-9,5,3,5,'beetle_root',[28,0,0])
  rod(head,shaft[0],shaft[1],3,3,'beetle_prism_0',1)
  rod(head,shaft[1],shaft[2],3,3,'beetle_prism_1')
  rod(head,shaft[2],shaft[3],2,2,'beetle_prism_2',1)
  for(const s of sides){
   head(s*2.9,11.4,-9.2,5,2,4,'beetle_brow',[0,0,-s*9])
   head(s*5,4,-9.1,2,7,4,'beetle_head')
   rod(head,mirror(s,prong[0]),mirror(s,prong[1]),2,2,'beetle_prism_3')
   rod(head,mirror(s,prong[1]),mirror(s,prong[2]),1,1,'beetle_prism_4',1)
   const jaw=part('mandible_'+side(s),'head',[s*5,3.4,-10.6])
   jaw(s*5,2.3,-11.8,2,2,3,'beetle_brow')
   jaw(s*4.4,2.5,-13.8,1,1,2,'beetle_fang',[0,s*30,0])
   const feeler=part('antenna_'+side(s),'head',[s*5.6,9.6,-10.4])
   const a=[5.4,9.4,-10.2],b=[8.6,12.4,-12.6]
   feeler(...between(a,b,.5).map((v,i)=>i===1?v-.5:i?v:s*v),5,1,1,'beetle_leg',turned(s,alongX(b.map((v,i)=>v-a[i]))))
   feeler(s*9,11.9,-12.9,2,3,2,'beetle_club',[14,s*30,s*24])
   const shell=part('elytron_'+side(s),'body',[s*5,13,-1.4])
   plates.forEach(([x,y,z,w,h,d],i)=>shell(s*(x+w/2),y,z+d/2,w,h,d,'beetle_case_'+side(s)+'_'+i))
   const wing=part('hindwing_'+side(s),'body',[s*3.2,9.8,-.2])
   wing(s*2.6,9.3,4.2,4,1,9,'beetle_dusk')
   const tip=part('wingtip_'+side(s),'hindwing_'+side(s),[s*2.6,10.8,8.2])
   tip(s*2.4,10.5,4.8,4,1,7,'beetle_dusk')
   joints.forEach(([hip,knee,ankle,heading],i)=>{
    const n=side(s)+'_'+i,up=knee.map((k,q)=>k-hip[q]),down=knee.map((k,q)=>k-ankle[q])
    const femur=part('femur_'+n,'body',mirror(s,hip)),tibia=part('tibia_'+n,'femur_'+n,mirror(s,knee)),foot=part('foot_'+n,'tibia_'+n,mirror(s,ankle))
    const u=between(hip,knee,.42),v=between(knee,ankle,.55)
    femur(s*u[0],u[1]-1,u[2],6,2,2,'beetle_leg',turned(s,alongX(up)))
    tibia(s*knee[0],knee[1]-1.2,knee[2],2,2,2,'beetle_joint',turned(s,alongY(down)))
    tibia(s*v[0],v[1]-2.5,v[2],2,5,2,'beetle_leg',turned(s,alongY(down)))
    // The tarsus rises to a dark hook that grips the floor.
    const h=heading/deg,along=(k,y)=>[s*(ankle[0]-k*sin(h)),y,ankle[2]-k*cos(h)],sole=(h,d,a)=>(h*cos(a/deg)+d*sin(a/deg)-h)/2
    foot(...along(.5,sole(1,3,12)),2,1,3,'beetle_leg',[-12,s*heading,0])
    foot(...along(2.3,sole(2,1,24)),1,2,1,'beetle_hook',[-24,s*heading,0])
   })
  }
  trunk=p.bones.filter(b=>!/^(femur|tibia|foot)_/.test(b.name))
 },
 pose(q){
  ({idle,walk:march,run:march,jump,attack,ranged,hit,summon,death})[q.action](q)
 }
}
const each=fn=>sides.forEach(s=>fn(s,side(s)))
// A folded leg lies along the belly: front feet swing back, hind feet forward.
const folded=[[-5,.4,5],[-5.6,.6,0],[-5,.4,-3.4]]
// Pressed flat against the flank while the shell rolls over them.
const pressed=[[-5.5,1.5,4],[-7,3,0],[-8,2,-4]]
const names=Object.keys(legs),sign=n=>n[0]==='l'?1:-1,row=n=>+n.at(-1)
// Open the wing case. 1 is the full spread of a take-off.
const open=(q,a,b=a)=>{q.turn('elytron_left',38*a,46*a,-14*a);q.turn('elytron_right',38*b,-46*b,14*b)}
// Unfold the dusky wings from under the case: out, up, and turned so the membrane faces the front.
const wings=(q,a,flap=0)=>each((s,n)=>{
 const out=mul(mul(rotation([0,0,-s*(11*a+flap)]),rotation([0,s*82*a,0])),rotation([0,0,s*(34*a-.5*flap)]))
 q.move('hindwing_'+n,0,-1.1*a,1.3*a);q.turn('hindwing_'+n,...euler(out));q.turn('wingtip_'+n,0,s*158*a**1.7,-s*.5*flap)
})
// Lowest corner of the shell, the head and the horn in the current pose.
const lowest=q=>{
 const mats=boneMatrices(trunk,q.bones)
 return min(...trunk.flatMap(b=>b.cubes.flatMap(c=>corners(c).map(v=>apply(mats[b.name],v)[1]))))
}
// Single steps of one foot: start, end, x, z and lift. Each adds to the ones before.
const steps=(q,name,list)=>{
 for(const [a,b,x,z,lift=2] of list){
  const k=clamp((q.t-a)/(b-a))
  q.foot(name,{x:x*smooth(k),z:z*smooth(k),y:lift*sin(PI*k)})
 }
}
const feel=(q,s,x,y=0,z=0)=>q.turn('antenna_'+side(s),x,s*y,s*z)
function idle(q){
 const {t,u}=q
 // Breath lifts the shell first, the shield and the heavy horn follow.
 q.move('body',0,.2*wave(u,0,2),0)
 q.turn('body',.7*wave(u,-.1,2),0,0)
 q.turn('pronotum',-.6*wave(u,-.2,2),0,0)
 q.turn('head',1.1*wave(u,-.28,2),0,0)
 // The feelers probe on their own, now and then a quick tap.
 feel(q,1,9*wave(u,.1,3)+16*beat(t,.55,.16)+14*beat(t,2.5,.2),7*wave(u,.4,2),4*wave(u,.2,1))
 feel(q,-1,9*wave(u,.45,2)+15*beat(t,.95,.16)-10*beat(t,2.6,.3),7*wave(u,.05,3),4*wave(u,.7,1))
 // Chewing, the left jaw a little ahead of the right one.
 const chew=d=>beat(t,1.3+d,.16)+beat(t,1.62+d,.16)+.7*beat(t,1.94+d,.18)
 q.turn('mandible_left',0,-16*chew(0),0);q.turn('mandible_right',0,16*chew(.05),0)
 q.turn('head',3*hold(t,1.05,1.3,2,2.3),0,0)
 // A look to the side, then the wing case lifts once, shivers and drops shut.
 const look=hold(t,2.25,2.55,2.85,3.15)
 q.turn('head',-2*look,-8*look,3*look)
 const lift=hold(t,3.2,3.5,3.95,4.15),shiver=lift*sin(t*2*PI*6.7)*.03
 open(q,.24*lift+shiver-.02*beat(t,4.2,.1),.24*lift-shiver-.02*beat(t,4.2,.1))
 q.move('body',0,.35*lift-.3*beat(t,4.22,.14),0)
 q.turn('body',-1.6*lift,0,0)
}
function march(q){
 const {u}=q,fast=q.action==='run'
 for(const n of names){
  const {z,y,pitch}=step(u,{at:tripod[n],duty:fast?.46:.6,stride:fast?4.8:4.4,lift:fast?1.8:1.6,roll:fast?4:4,heel:fast?3:3})
  q.foot(n,{x:sign(n)*(fast&&row(n)===1?.8:0),z,y,pitch})
 }
 // Highest over the middle of each tripod. The side carried by one leg dips.
 q.move('body',.2*wave(u,-.05),(fast?.8:.3)+(fast?.45:.22)*wave(u,fast?-.3:-.35,2),0)
 q.turn('body',(fast?5:0)+(fast?1:.6)*wave(u,-.1,2),1.4*wave(u,.05),-1.7*wave(u,-.05))
 q.turn('pronotum',-.5*wave(u,-.15,2),-.8*wave(u,0),.7*wave(u,-.1))
 q.turn('head',(fast?6:0)+(fast?1.8:1.2)*wave(u,.4,2),-1.1*wave(u,-.05),.9*wave(u,-.15))
 each(s=>feel(q,s,(fast?-14:4)+(fast?5:9)*wave(u,s*.25),(fast?-10:0)+5*wave(u,s*.25+.2)))
 const rattle=fast?.045:.018
 open(q,(fast?.07:.02)+rattle*wave(u,.05,2),(fast?.07:.02)+rattle*wave(u,.17,2))
}
function jump(q){
 const {t}=q
 q.move('body',0,q.key([[0,0],[.1,-1,'out'],[.25,2.6],[.5,1.6]]),0)
 q.turn('body',q.key([[0,0],[.1,3],[.28,-15],[.5,-11]]),0,0)
 q.turn('head',q.key([[0,0],[.1,5],[.3,-8],[.5,4]]),0,0)
 open(q,q.key([[0,0],[.03,0],[.33,1.1],[.45,1.06]]))
 wings(q,smooth((t-.08)/.36),t>.26?7*(round(t*20)%2?.2:-1.4)*smooth((t-.26)/.12):0)
 for(const n of names){
  const tuck=smooth((t-.24)/.22)
  q.foot(n,{hang:smooth((t-.14)/.1),x:-sign(n)*2*tuck,y:1.3*tuck,z:[1,0,-1.4][row(n)]*tuck})
 }
 each(s=>feel(q,s,q.key([[0,0],[.1,12],[.3,-22],[.5,-12]])))
}
function attack(q){
 const {t}=q
 // The head bows until the horn lies along the floor, the weight draws back for the charge.
 q.turn('body',q.key([[0,0],[.5,6],[1.12,7],[1.26,9],[1.5,-3,'linear'],[1.66,-17,'out'],[1.8,-13],[1.98,3,'in'],[2.12,-1],[2.28,0]]),0,q.key([[0,0],[.55,0],[.7,3],[1.1,3],[1.25,0]]))
 q.turn('pronotum',q.key([[0,0],[.5,10],[1.24,12],[1.5,-1,'linear'],[1.66,-6,'out'],[2.04,0]]),0,0)
 q.turn('head',q.key([[0,0],[.12,-6],[.55,42],[1.24,44],[1.5,3,'linear'],[1.68,-17,'out'],[1.84,-11],[2.02,7],[2.28,0]]),q.key([[0,0],[.58,0],[.74,4],[.92,-3],[1.08,4],[1.22,0]]),0)
 // The neck stretches so the bowed chin clears the forelegs.
 const bow=hold(t,.14,.5,1.26,1.46)
 q.move('head',0,.9*bow,-2.4*bow)
 q.move('body',0,q.key([[0,0],[.12,-.4],[.5,.3],[1.28,.2],[1.5,.6],[1.64,1.2],[1.98,-.8],[2.14,0]]),q.key([[0,0],[.5,1.4],[1.1,1.6],[1.26,2.2],[1.5,-4.6],[1.64,-6,'out'],[1.86,-5.6],[2.3,0]]))
 // The jaws rise in a threat, clear of the floor, and snap shut with the hit.
 each((s,n)=>q.turn('mandible_'+n,-62*bow,-s*q.key([[0,0],[.5,10],[1.36,12],[1.52,-14,'in'],[1.8,8],[2.1,0]]),0))
 const gap=.15-lowest(q)
 q.move('body',0,max(gap*hold(t,.3,.52,1.22,1.32),gap,0),0)
 // Two scrapes with the left foreleg: reach, dig, drag.
 steps(q,'left_0',[[.52,.66,.6,-1.5,2.2],[.68,.84,-.3,3.7,0],[.84,.96,.3,-3.7,2.2],[.98,1.12,-.3,3.5,0],[1.12,1.24,-.3,-2,1.4]])
 // The charge: each tripod leaps once, then the beetle scuttles back.
 for(const n of names)steps(q,n,first(n)?[[1.28,1.46,0,-5.6,1.8],[1.86,2,0,2.8],[2.1,2.24,0,2.8]]:[[1.34,1.5,0,-5.6,1.8],[1.96,2.14,0,5.6]])
 // The upward scoop pulls the forelegs off the floor.
 const rear=hold(t,1.48,1.6,1.74,1.9)
 for(const n of ['left_0','right_0'])q.foot(n,{hang:rear,y:-.8*rear,x:sign(n)*.6*rear,z:4.8*rear})
 open(q,.16*hold(t,1.44,1.58,1.86,2.06)+.03*beat(t,2.04,.1))
 each(s=>feel(q,s,q.key([[0,0],[.5,-18],[1.25,-24],[1.45,10],[1.7,-10],[2.2,0]])))
}
function ranged(q){
 const {t}=q
 // Both tripods step wide and the belly drops between them.
 for(const n of names){
  const s=sign(n),z=[-.6,0,.6][row(n)],a=first(n)?0:.14
  steps(q,n,[[.08+a,.24+a,s*1.2,z,1.4],[2.28+a,2.44+a,-s*1.2,-z,1.4]])
 }
 const strain=smooth((t-.6)/.75)*(1-smooth((t-2.08)/.1)),shake=strain*sin(t*2*PI*7.3)
 q.move('body',.09*shake,q.key([[0,0],[.42,-1],[1.36,-1.1],[1.5,-.5,'out'],[2.1,-.8],[2.26,-.9],[2.6,0]]),q.key([[0,0],[.42,.2],[1.3,-.8],[1.4,-.7],[1.5,1.7,'out'],[2.1,2.2],[2.26,-.7],[2.6,0]]))
 q.turn('body',q.key([[0,0],[.42,1],[1.36,2],[1.5,-5,'out'],[1.75,-2],[2.1,-2.5],[2.26,2],[2.6,0]]),0,.5*shake)
 q.turn('head',q.key([[0,0],[.42,2],[1.3,4],[1.4,3],[1.5,-7,'out'],[1.75,-3],[2.1,-2.5],[2.26,5],[2.62,0]])+.6*shake,0,0)
 open(q,q.key([[0,0],[1.4,0],[1.5,.12,'out'],[2.1,.07],[2.3,.26],[2.42,.22],[2.62,0]]))
 each(s=>feel(q,s,q.key([[0,0],[.4,-14],[1.38,-22],[1.5,-34],[2.1,-26],[2.3,8],[2.65,0]])))
 each((s,n)=>q.turn('mandible_'+n,0,-s*q.key([[0,0],[.5,14],[1.36,22],[2.1,24],[2.3,-6],[2.5,0]]),0))
}
function hit(q){
 const k=q.key([[0,0],[.1,1,'out'],[.28,-.16],[.45,0]])
 q.move('body',-.4*k,-.4*k,1.2*k);q.turn('body',-6*k,3*k,-4*k)
 q.turn('pronotum',3*k,2*k,0);q.turn('head',9*k,5*k,-3*k)
 open(q,max(0,.14*k),max(0,.2*k))
 each((s,n)=>q.turn('mandible_'+n,0,-s*16*max(0,k),0))
}
function summon(q){
 const {t}=q,k=1-smooth((t-.62)/.4)
 q.move('body',0,-1.4*k-.4*beat(t,1.06,.08),0)
 q.turn('body',-4*k,0,0)
 q.turn('pronotum',8*k,0,0);q.turn('head',22*k-4*beat(t,1.04,.12),0,0)
 // Folded legs come out one pair after another.
 for(const n of names){
  const a=1-smooth((t-.58-row(n)*.07)/.3)
  const [x,y,z]=folded[row(n)]
  q.foot(n,{hang:a,x:sign(n)*x*a,y:(y+.8)*a,z:z*a})
 }
 const lift=hold(t,.82,.95,1.04,1.18),shake=lift*sin((t-.8)*2*PI*8)
 open(q,.16*lift+.05*shake,.16*lift-.05*shake)
 q.turn('body',0,0,1.6*shake)
 each(s=>feel(q,s,-30*k))
}
function death(q){
 const {t}=q
 // Over the left legs onto the dome, which rocks to a stop.
 const over=q.key([[0,0],[.14,9],[.5,180,'in']]),rocks=t>.5?15*exp(-4.6*(t-.5))*sin((t-.5)*2*PI*2.6)*(1-smooth((t-.86)/.18)):0
 q.turn('body',q.key([[0,0],[.3,0],[.55,4]]),0,over+rocks)
 q.turn('head',q.key([[0,0],[.14,8],[.34,16],[.42,18],[.62,45]]),0,0)
 // The neck stretches so the brow passes the forelegs under the roll.
 q.move('head',0,0,-1.2*hold(t,.1,.2,.42,.55))
 open(q,.05*beat(t,.55,.14))
 for(const n of names){
  const s=sign(n),i=row(n),at=.6+.06*(first(n)?i:i+2.5),fold=smooth((t-at)/.16)
  // The legs under the roll buckle at once, the others paddle in the air before they fold.
  const under=s>0?hold(t,.05,.15,.38,.52):0,flail=hold(t,.2,.35,.6,.9)*(1-max(fold,under))
  const slip=i?0:smooth((t-.3)/.08),flat=[pressed[i][0],pressed[i][1],pressed[i][2]-slip]
  const [x,y,z]=folded[i].map((v,k)=>mix(flat[k]*under,v,fold))
  q.foot(n,{hang:smooth((t-.05)/.1),x:s*(x+1.2*flail*sin(t*21+i*2)),y:y-.6*flail+1.2*flail*sin(t*17+i*2.4+s),z:z+(1.4*sin(t*19+i)+(i?0:2.6))*flail})
 }
 q.move('body',5*smooth((t-.12)/.4)+.17*rocks,mix(0,-lowest(q),smooth((t-.06)/.14)),0)
}
