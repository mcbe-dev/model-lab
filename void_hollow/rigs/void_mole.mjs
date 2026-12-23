import {sides,side,key,hold,beat,wave,smooth,mix,step,tau} from './kit.mjs'
import {slab,patch,rock,violet,gem,ivory} from './paints.mjs'
import {mul,linear,rotation,turnBack,euler} from './matrix.mjs'
const {sin,cos,abs,floor,max,min,PI}=Math

// Velvet: short strokes that lie back along the body, a lit upper edge and a shaded belly line.
// `band` is the half width of the violet sheen on the back, `drop` how far it runs down the walls.
const basalt=[rock[2],rock[4],rock[5],rock[6]],dusk=[rock[1],rock[2],rock[3],rock[5]],sheen=[violet[0],violet[1],violet[2],violet[3]]
const velvet=({tone=basalt,seed=1,band=0,drop=0,fade=.62}={})=>f=>{
 const wall=f.side<4,u=wall?f.around:f.i,v=wall?f.y:f.k
 const lock=patch(u,0,seed,2),n=patch(u>>1,floor((v+floor(lock*3))/3),seed+5,1)
 const mid=abs(f.i+.5-f.W/2),jag=floor(patch(f.side%2===1?f.i:f.k,1,seed+9,2)*2.99)
 const glossy=f.side===4?mid<band-1+jag:f.side===5?false:f.side%2?mid<band-1+(jag>>1)&&f.y<drop+jag-1:band>=f.W/2&&f.y<drop+jag-1
 const ramp=glossy?sheen:tone
 if(f.side===5)return ramp[n>.5||f.w*f.h<16&&f.x+f.y<3?1:0]
 if(wall){
  if(f.y===0)return ramp[n>.85?2:3]
  if(f.y===f.H-1)return ramp[0]
  if(f.y>=f.H*fade+jag-1)return ramp[n>.7?1:0]
  return ramp[n>.76?2:n>.12?1:0]
 }
 if(f.edge===0&&f.w>4)return ramp[n>.2?3:2]
 return ramp[n>.8?3:n>.2?2:1]
}
// Bare skin of the nose, tail and hind feet: matte violet with dark folds every `ring` texels.
const skin=({ring=0,seed=1}={})=>f=>{
 if(f.side===5)return violet[f.noise(seed)>.5?1:0]
 if(ring&&f.side!==1&&f.side!==3&&f.k%ring===ring-1)return violet[f.side===4?1:0]
 if(f.side===4)return violet[f.edge===0?4:3]
 if(f.y===0)return violet[4]
 if(f.y===f.h-1)return violet[1]
 return violet[f.noise(seed)>.72?3:2]
}
// The spade paw. `inner` is the side of the palm, the other one is the back of the hand.
const palm=inner=>f=>{
 if(f.side===4)return violet[f.k%3===2?2:f.i===0||f.i===f.W-1?4:3]
 if(f.side===5)return violet[f.k%3===1?0:1]
 if(f.side%2)return violet[f.y===0?4:f.y===f.h-1?1:2]
 if(f.j===0)return violet[4]
 if(f.j===f.H-1)return violet[1]
 if(f.side===inner){
  // A round heel pad and a crease under every finger.
  const a=f.k-(f.D-1)*.62,b=f.j-(f.H-1)*.55,r=a*a+b*b
  if(f.k===0)return violet[f.j%2?2:4]
  if(f.k===1)return violet[f.j%2?1:3]
  return violet[r<1.4?4:r<5?3:r<7.5?1:2]
 }
 return violet[f.k<2?(f.j%2?1:3):f.k>=f.D-1?1:f.noise(4)>.7?3:2]
}
// Dark violet claws. A separate narrow box makes the point, and only its last texel is light.
const claw=f=>violet[f.side===5?0:f.k===f.D-1?2:f.j===0?1:0]
const point=f=>f.k===0?ivory[f.side===5?3:4]:violet[f.side===5?0:1]
// Hind foot: four toes with dark clefts in front of a calm sole.
const toes=f=>f.side===5?violet[f.noise(6)>.5?1:0]:f.side===4?violet[f.k<2?(f.i%2?1:4):f.edge===0?3:2]:f.side===1?violet[f.i%2?0:4]:violet[f.k<1?4:2]
const feeler=f=>f.side===4?ivory[2]:f.side===5?violet[1]:f.j===0?(f.side===2?violet[4]:ivory[2]):violet[f.j===1?4:3]
const wet=f=>f.side===1?gem[f.x+2*f.y===0?7:f.x+2*f.y===1?5:f.y===f.h-1&&f.x?2:3]:gem[f.side===4?4:1]

// The boxes of a limb are laid out straight ahead and turned together about its joint.
const turned=(put,[X,Y,Z],m)=>(x,y,z,w,h,d,paint,own=[0,0,0])=>{
 const [a,b,c]=linear(m,[x,y+h/2,z])
 put(X+a,Y+b-h/2,Z+c,w,h,d,paint,euler(mul(m,rotation(own))).map(v=>+v.toFixed(3)))
}
// A spade stands on its edge. out: heading away from straight ahead, lift: claws up, lean: top edge outward.
const OUT=60,LEAN=10
const spade=(s,out=OUT,lift=0,lean=LEAN)=>mul(rotation([0,-s*out,0]),mul(rotation([-lift,0,0]),rotation([0,0,s*lean])))
const home={[-1]:spade(-1),1:spade(1)},WRIST=s=>[s*8.25,3.75,-5]
// Aim one paw by offsets from its standing pose: [outward,up,back,out,lift,lean,curl].
function paw(q,s,[x=0,y=0,z=0,out=0,lift=0,lean=0,curl=0],hang=0){
 const [pitch,yaw,roll]=euler(mul(spade(s,OUT+out,lift,LEAN+lean),turnBack(home[s])))
 q.foot(side(s)+'_0',{x:s*x,y,z,pitch,yaw,roll,hang})
 if(curl)q.turn('claws_'+side(s),0,s*curl,0)
}
const rest=[0,0,0,0,0,0,0]
// Height of the body in the death roll, one value for each tick that needs it.
const LIFT=[[0,0],[.3,1.8],[.4,1.5],[.5,3.6,'in'],[.55,5.5,'linear'],[.6,7.15,'linear'],[.65,7.35],[.7,5.7],[.85,5.2],[.95,5.42],[2.4,5.42]]
// The star opens and closes like a flower. Positive opens.
function fan(q,a,b=a){
 q.turn('star_top',-a,0,0);q.turn('star_bottom',b,0,0)
 q.turn('star_left',0,-(a+b)/2,0);q.turn('star_right',0,(a+b)/2,0)
}

export default {
 id:'void_mole',
 description:'A plump star-nosed mole in basalt velvet with enormous outward-turned spade paws. A star of little feelers around its wet nose sniffs out buried shards.',
 attack:'The mole scoops the ground three times, rears up and lunges, clapping both spade paws together in front.',
 center:7,span:38,
 props:{friend:true,airborne:false,collision:{width:.9,height:.6},movement:'The spade paws swim over the ground in alternating strokes while the body rocks forward on each pull and the hind feet patter. At speed both paws row together and the body slides.'},
 lengths:{idle:4.6,walk:.9,run:.6},
 paints:{
  mole_flank:velvet({seed:3}),
  mole_back:velvet({seed:7,band:9,drop:3,fade:.7}),
  mole_ridge:velvet({seed:11,band:9,drop:9,fade:.8}),
  mole_crown:velvet({seed:23,fade:.8}),
  mole_face:velvet({tone:dusk,seed:5}),
  mole_brow:velvet({seed:13,fade:2}),
  mole_arm:velvet({tone:dusk,seed:17}),
  mole_snout:skin({ring:2}),mole_tail:skin({ring:3,seed:4}),mole_foot:toes,
  mole_palm_left:palm(0),mole_palm_right:palm(2),
  mole_claw:claw,mole_point:point,mole_feeler:feeler,mole_nose:wet,
  mole_tuft:velvet({seed:19,fade:.5}),
  mole_clod:slab(rock,{seed:21,dark:1,mid:2,light:4,rim:6})
 },
 legs:{
  left_0:{hip:'arm_left',knee:'fore_left',foot:'hand_left'},right_0:{hip:'arm_right',knee:'fore_right',foot:'hand_right'},
  left_1:{hip:'thigh_left',foot:'foot_left'},right_1:{hip:'thigh_right',foot:'foot_right'}
 },
 follow:[{bone:'tail_1',hz:3.6,damp:.5,limit:20},{bone:'tail_2',hz:3.4,damp:.5,limit:24},{bone:['star_top','star_left','star_right','star_bottom'],hz:5,damp:.3,limit:12}],
 // Shoulders, elbows and haunches slide under the loose velvet. The claws meet in the clap.
 touch:[['arm','chest'],['arm','body'],['fore','body'],['thigh','rump'],['thigh','chest'],['claws_left','claws_right']],
 build(part){
  const body=part('body',null,[0,5,2])
  body(0,2,3,14,8,6,'mole_flank')
  body(0,1,3,11,12,6,'mole_back')
  body(0,7,3,7,7,6,'mole_ridge')
  const chest=part('chest','body',[0,6,0])
  chest(0,2.5,-.5,16,7,6,'mole_flank')
  chest(0,2.5,-2,13,10,7,'mole_back')
  chest(0,7.5,-1.25,9,7,6,'mole_ridge')
  const rump=part('rump','body',[0,5,5])
  rump(0,1.5,6.5,12,7,4,'mole_flank')
  rump(0,1,6.5,9,10,5,'mole_back')
  rump(0,2.5,9,7,6,2,'mole_back')
  // Clods and one chip stuck in the fur.
  const chip=part('chip','chest',[2.5,13.5,-1])
  chip(2.75,13.5,-1,2,4,2,'crystal',[-12,20,22])
  chest(-3.25,12.9,-.5,3,2,3,'mole_clod',[8,25,-10])
  body(-1.5,13.1,4,2,1,2,'mole_clod',[0,35,0])
  body(3.25,12.25,3.75,3,2,2,'mole_clod',[-10,-20,12])
  const head=part('head','chest',[0,6,-4])
  head(0,4,-6.5,10,8,5,'mole_face')
  head(0,1.5,-6,9,4,5,'mole_face')
  head(0,10,-6,9,3,5,'mole_crown')
  head(0,4.5,-9.5,8,8,1,'iris')
  head(0,1.5,-9,8,3,3,'mole_face')
  for(const s of sides)head(s*5,3.5,-8.5,2,9,4,'mole_flank')
  const brow=part('brow','head',[0,12.5,-7])
  for(const s of sides)brow(s*2.5,11.9,-8.75,6,2,4,'mole_brow',[0,0,s*7])
  const snout=part('snout','head',[0,3,-9.5])
  snout(0,.75,-11.5,6,4,3,'mole_snout')
  snout(0,1.5,-13.25,4,4,3,'mole_snout')
  snout(0,2.5,-15,2,2,1,'mole_nose')
  // Ten feelers in four groups. The lower ones are shorter and stay clear of the floor.
  const groups=Object.fromEntries(['top','left','right','bottom'].map(n=>[n,part('star_'+n,'snout',[0,3.5,-14.5])]))
  for(const s of sides)for(const a of [18,54,90,126,162]){
   const long=a===162?2:3,put=turned(groups[a===18?'top':a===162?'bottom':side(s)],[0,3.5,-14.4],rotation([35,0,s*a]))
   put(0,1,0,1,long,1,'mole_feeler')
  }
  for(const s of sides){
   const n=side(s)
   part('arm_'+n,'chest',[s*7,6.5,-2])(s*8,4,-.25,5,5,5,'mole_arm',[0,s*20,s*8])
   part('fore_'+n,'arm_'+n,[s*9.5,6,1.25])(s*8.5,2.75,-1.9,4,4,7,'mole_arm',[21,s*18,0])
   const hand=turned(part('hand_'+n,'fore_'+n,WRIST(s)),WRIST(s),home[s])
   hand(0,-3,0,4,5,3,'mole_arm')
   hand(0,-3.5,-2.75,3,7,4,'mole_palm_'+n)
   hand(0,-2.5,-2.5,2,5,6,'mole_palm_'+n)
   const claws=turned(part('claws_'+n,'hand_'+n,[s*(8.25+4*sin(OUT*PI/180)),3.75,-5-4*cos(OUT*PI/180)]),WRIST(s),home[s])
   for(const [a,long] of [[-22,3],[0,4],[22,4],[44,4],[66,3]]){
    const S=sin(a*PI/180),C=cos(a*PI/180),r=3+long/2,tip=3.5+long
    claws(0,.5+r*S-1,-1.5-r*C,1,2,long,'mole_claw',[-a,0,0])
    claws(0,.5+tip*S-.5*C-.5,-1.5-tip*C-.5*S,1,1,2,'mole_point',[-a,0,0])
   }
   part('thigh_'+n,'rump',[s*5,4.5,6.5])(s*5.5,1,6.5,4,5,5,'mole_flank')
   part('foot_'+n,'thigh_'+n,[s*6,1,6])(s*6.5,0,4.5,4,1,5,'mole_foot',[0,-s*18,0])
  }
  const tail=part('tail_0','rump',[0,5,9.5]);turned(tail,[0,5,9.5],rotation([18,0,0]))(0,-1.5,1.25,3,3,3,'mole_tail')
  const tail1=part('tail_1','tail_0',[0,5.8,12]);turned(tail1,[0,5.8,12],rotation([32,0,0]))(0,-1,1.25,2,2,3,'mole_tail')
  const tail2=part('tail_2','tail_1',[0,7.4,14.4]),tuft=turned(tail2,[0,7.4,14.4],rotation([44,0,0]))
  tuft(0,-1.5,1,3,3,2,'mole_tuft')
  tuft(0,-1,2.5,2,2,2,'mole_tuft')
 },
 pose(q){
  const {t,u}=q
  if(q.action==='idle'){
   const b=wave(u,0,2)
   q.move('body',0,.12*b,0);q.turn('chest',-.9*b);q.turn('head',.7*wave(u,-.06,2));q.turn('rump',.7*wave(u,-.1,2))
   // Two sniffs, left and right. The nose leads, the head follows, the star beats fast.
   const left=hold(t,.6,.95,1.5,1.85),right=hold(t,1.75,2.1,2.6,3),lead=hold(t,.5,.75,1.4,1.7)-hold(t,1.62,1.95,2.5,2.85),busy=left+right,sniff=busy*sin(tau*4*t)
   q.turn('head',-3*busy+1.3*sniff,-9*left+9*right,4*left-4*right);q.turn('chest',0,-2.5*left+2.5*right)
   q.turn('snout',-5*busy+4*sniff,-15*lead,0)
   fan(q,12*busy*sin(tau*4*t+1)+16*beat(t,.3,.12)+12*beat(t,.48,.1)-14*beat(t,4.2,.16)+3*b)
   // One paw scratches the floor three times.
   const dig=hold(t,3.05,3.25,3.95,4.2),drag=sin(tau*3*(t-3.1))
   paw(q,-1,[.7*dig,(1+drag)*1.1*dig,-2*dig*(1+.8*drag),-18*dig,(8+11*drag)*dig,0,-12*dig*drag])
   paw(q,1,rest)
   q.turn('body',0,0,-1.6*dig);q.turn('head',4*dig,5*dig,0)
   q.chain(['tail_0','tail_1','tail_2'],1,{amp:5,grow:1.3,lag:.08,cycles:2})
  }else if(q.action==='walk'){
   for(const s of sides){
    const at=s>0?0:.5,f=step(u,{at,duty:.56,stride:7,lift:3,roll:0,heel:0}),p=((u-at)%1+1)%1
    const air=p>.56?sin((p-.56)/.44*PI):0,out=key(p,[[0,-34],[.56,14],[.78,0],[1,-34]])
    paw(q,s,[1+1.5*air,f.y,f.z-1.5,out,18*air,0,6*wave(p,.1)])
    const g=step(2*u%1,{at:s>0?.1:.6,duty:.56,stride:3.5,lift:1,roll:10,heel:8})
    q.foot(side(s)+'_1',{z:g.z+.6,y:g.y,pitch:g.pitch})
   }
   // The body leans over the pulling paw. The head turns against the shoulders and stays level.
   const c=wave(u,.25),n=wave(u)
   q.move('body',.5*wave(u,.02),.3+.35*wave(u,.1,2),-.6*wave(u,-.12,2))
   q.turn('body',1.5*wave(u,.05,2),0,3.5*n);q.turn('chest',0,6*c,2*n);q.turn('head',-1.2*wave(u,0,2),-5*c,-4.5*n);q.turn('rump',0,5*wave(u,.17),-3*n)
   q.turn('snout',2.5*wave(u,.2,2),4*wave(u,.1));fan(q,8*wave(u,0,3));q.chain(['tail_0','tail_1','tail_2'],1,{amp:9,grow:1.3,lag:.1,phase:.1})
  }else if(q.action==='run'){
   for(const s of sides){
    const at=s>0?0:.03,f=step(u,{at,duty:.42,stride:8,lift:3.5,roll:0,heel:0}),p=((u-at)%1+1)%1
    const air=p>.42?sin((p-.42)/.58*PI):0,out=key(p,[[0,-30],[.42,16],[.7,6],[1,-30]])
    paw(q,s,[1.2+2.5*air,f.y,f.z-1.5,out,22*air,0,8*wave(p,.1)])
    const g=step(u,{at:s>0?.42:.46,duty:.26,stride:5,lift:1.4,roll:12,heel:12})
    q.foot(side(s)+'_1',{z:g.z+.8,y:g.y,pitch:g.pitch})
   }
   q.move('body',0,1+.7*wave(u,-.3),-1.2*wave(u,-.2));q.turn('body',3*wave(u,.02))
   q.turn('chest',5*wave(u,-.45));q.turn('head',-5*wave(u,-.4));q.turn('rump',6*wave(u,-.2))
   fan(q,-12+5*wave(u,.2));q.turn('tail_0',10*wave(u,-.4));q.turn('tail_1',12*wave(u,-.55))
  }else if(q.action==='jump'){
   const up=smooth((t-.12)/.36),k=key(t,[[0,0],[.1,-1],[.28,.7,'out'],[.5,1]])
   q.move('body',0,k<0?.6*k:2.4*k,-1.5*max(0,k));q.turn('body',-12*beat(t,.24,.18)+8*smooth((t-.25)/.25));q.turn('chest',4*up);q.turn('head',-7*up);fan(q,-16*up)
   for(const s of sides){
    paw(q,s,mix(rest,[.2,3.6,-6.5,-78,4,0,0],up),up)
    q.foot(side(s)+'_1',{y:.8*up,z:2*up,pitch:34*up,hang:up})
   }
  }else if(q.action==='attack'){
   const drift=key(t,[[0,0],[1.22,0],[1.47,-7],[2.02,-7],[2.3,0],[2.5,0]]),leap=beat(t,1.37,.12)+beat(t,2.16,.14)
   q.drift(0,0,drift)
   const [y,z,pitch,chest,head]=key(t,[[0,[0,0,0,0,0]],[.2,[-.1,0,2,4,-7]],[.86,[-.1,-.4,2,4,-7]],[1.2,[1.8,1.5,-16,-13,17]],[1.28,[1.8,1.6,-17,-14,18]],[1.5,[.8,-1.6,3,5,-7]],[1.6,[.4,-1,2,5,-6]],[1.9,[0,0,2,4,-4]],[2.35,[0,0,0,0,0]]])
   q.move('body',0,y+1.5*leap,z);q.turn('body',pitch);q.turn('chest',chest);q.turn('head',head)
   // The body swings towards the digging paw.
   const sway=beat(t,.4,.2)-beat(t,.58,.2)+beat(t,.76,.2)
   q.turn('body',0,0,3.5*sway);q.turn('chest',0,-6*sway);q.turn('head',0,5*sway,-3*sway)
   q.move('snout',0,.6*beat(t,1.52,.22),2*beat(t,1.52,.22))
   const scoop=[[.15,rest],[.27,[1,2.5,-3.5,-35,16,0,-8]],[.35,[.5,0,-4.5,-30,-6,0,4],'in'],[.52,[2.5,1.2,1,20,10,0,16]]]
   const again=scoop.slice(1).map(([a,b,e])=>[a+.36,b,e])
   const wide=[3.5,8,-2,2,34,10,-14],clap=[.1,4.5,-7.6,-103,6,0,8]
   const end=[[1.18,wide],[1.3,[3.8,8,-2.6,-12,32,9,-14]],[1.35,[3,7.4,-3.6,-34,25,6,-9],'linear'],[1.5,clap,'linear'],[1.56,clap],[1.65,[.4,4.4,-6,-74,10,0,0]],[1.76,[.5,0,-3,-20,0,0,0],'in'],[1.84,[.5,1.8,-3,-20,12,0,0]],[1.93,[.5,0,-3,-20,0,0,0],'in'],[2.03,[.5,0,-3,-20,0,0,0]],[2.15,[.5,1.8,-1,-8,8,0,0]],[2.3,rest]]
   paw(q,1,key(t,[[0,rest],...scoop,...again,...end]));paw(q,-1,key(t,[[0,rest],...scoop.map(([a,b,e])=>[a+.18,b,e]),...end]))
   for(const s of sides)q.foot(side(s)+'_1',{y:1.5*leap,pitch:16*leap})
   fan(q,key(t,[[0,0],[.9,4],[1.25,16],[1.45,-26],[1.65,-20],[1.9,8],[2.3,0]]))
   q.turn('tail_0',key(t,[[0,0],[1.2,12],[1.5,-14],[1.8,6],[2.2,0]]))
  }else if(q.action==='ranged'){
   const [y,z,pitch,chest,head]=key(t,[[0,[0,0,0,0,0]],[.25,[-.2,0,1,3,-3]],[.95,[-.2,.3,1,3,-3]],[1.2,[-.3,1.2,2,4,-6]],[1.4,[.3,-.4,-3,-5,7]],[1.54,[.3,1.6,-5,-6,8]],[2,[-.2,.6,1.5,2.5,-3]],[2.55,[0,0,0,0,0]]])
   q.move('body',0,y,z);q.turn('body',pitch);q.turn('chest',chest);q.turn('head',head)
   const sway=beat(t,.46,.26)-beat(t,.76,.26)
   q.turn('body',0,0,3*sway);q.turn('chest',0,-4*sway);q.turn('head',0,4*sway,-3*sway)
   const dig=[[.15,rest],[.3,[2,2.5,-3,-30,16,0,-8]],[.4,[1.5,0,-4,-26,-6,0,4],'in'],[.58,[4,2.5,2.5,40,14,0,18]],[.78,rest]]
   const end=[[.98,rest],[1.2,[2.5,0,0,22,-5,0,14]],[1.26,[2.6,1,-.8,16,4,0,8],'linear'],[1.4,[3,8,-5,-30,44,0,-10],'linear'],[1.55,[4,8.6,-3,-10,50,0,-14],'out'],[1.95,[1,1.2,-.6,-6,8,0,0]],[2.08,rest,'in'],[2.8,rest]]
   paw(q,1,key(t,[[0,rest],...dig,...end]));paw(q,-1,key(t,[[0,rest],...dig.slice(0,4).map(([a,b,e])=>[a+.3,b,e]),...end.slice(1,-3),[2.08,[1.2,1.8,-.8,-8,10,0,0]],[2.22,rest,'in'],[2.8,rest]]))
   fan(q,key(t,[[0,0],[.4,-10],[1.2,-20],[1.4,20],[1.7,8],[2.2,0]]))
  }else if(q.action==='hit'){
   // The body flinches first, the paws come up as a shield just behind it.
   const k=key(t,[[0,0],[.1,1,'out'],[.22,.85],[.45,0]]),guard=key(t,[[0,0],[.2,1,'linear'],[.25,1],[.45,0]])
   q.move('body',0,.1*k,1.4*k);q.turn('body',-2*k,0,2.5*k);q.turn('head',3*k,5*k);q.move('snout',0,.8*k,1.8*k);fan(q,-24*k)
   for(const s of sides)paw(q,s,mix(rest,[.7,2.6,-6,-98,8,0,6],guard))
   q.turn('tail_0',-14*k)
  }else if(q.action==='summon'){
   const k=1-smooth((t-.55)/.45),reach=1-smooth((t-.6)/.35),shake=beat(t,1.02,.16)*sin(tau*9*t)
   q.turn('body',-46*k+4*beat(t,1,.12),0,5*shake);q.move('body',0,2*k-9*(1-smooth(t/.35)),2*k);q.turn('head',10*k,0,-3*shake)
   for(const s of sides){
    paw(q,s,mix(rest,[.3,4+2*s*wave(t,0,2.6),-6.5,-72,10,0,0],reach),reach)
    q.foot(side(s)+'_1',{y:.6*k,z:2*k,pitch:30*k,hang:k})
   }
   fan(q,-24*k)
  }else if(q.action==='death'){
   // Sits up, tips over its right side and lands on its back. LIFT keeps the lowest part on the floor.
   const roll=key(t,[[0,0],[.3,6],[.74,-174,'in'],[.84,-186],[.95,-180]]),up=key(t,[[0,0],[.3,1],[.7,0]])
   q.turn('body',-22*up,0,roll);q.move('body',0,key(t,LIFT),0);q.turn('head',10*up-8*smooth((t-.6)/.25))
   // The chip is pressed into the fur.
   q.move('chip',0,-3.6*smooth((t-.45)/.2),0)
   // The paws reach up, cross on the belly and fall open. The feet stay down until the body tips.
   const flop=smooth((t-.36)/.3),limp=smooth(t/.2),sit=[[0,rest],[.25,[.6,2.5,-2,-14,26,0,0]],[.42,[1.6,-2,1,-60,0,50,0]]]
   for(const s of sides){
    const cross=[-.4,s>0?-3.2:-4.6,s>0?3:1.8,-150,0,76,0]
    // The right paw lies flat along the cheek while the body rolls over it.
    const flat=[-.3,.5,-1,-62,0,0,0],tuck=s>0?[...sit,[.56,cross]]:[...sit.slice(0,2),[.42,flat],[.58,flat],[.67,[1.4,-1.5,1.6,-90,0,40,0]]]
    paw(q,s,key(t,[...tuck,[.76,cross],[.87,[2.6,0,1.5,-70,0,74,0]],[.98,[2,5.5,-.5,16,6,72,-10],'in']]),limp)
    q.foot(side(s)+'_1',{x:s*1.5*flop,y:1.8*flop,pitch:20*flop,roll:s*30*flop,hang:flop})
   }
   const open=smooth((t-.76)/.22)
   fan(q,-24*smooth(t/.4)+34*open);q.turn('tail_0',-20*open)
  }
 }
}
