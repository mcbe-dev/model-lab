import {side,sides,key,hold,beat,wave,smooth,mix,clamp,step,gaits,tau} from './kit.mjs'
import {patch,rock,violet,gem,ivory} from './paints.mjs'
const {sin,cos,asin,atan2,hypot,abs,floor,max,PI}=Math
const deg=PI/180,ink='05030b',pitch='0a0611',tar='10091b'

// ---------------------------------------------------------------- paint
const dusk=[rock[2],rock[4],rock[5],rock[6]],shade=[rock[1],rock[2],rock[4],rock[5]],night=[rock[0],rock[1],rock[2],rock[4]]
// Short smooth hair. Strokes of three texels run back and down, a sheen lies under the lit upper
// edge and the lower rows fall into shade.
const sleek=(ramp,seed=1)=>f=>{
 const wall=f.side<4,flank=wall&&f.side%2===0
 if(f.face==='bottom')return ramp[f.noise(seed)>.62?1:0]
 if(wall&&f.y===0&&f.h>1)return ramp[3]
 const along=flank?f.k-f.y:f.i,down=wall?f.y:f.k,lock=patch(along,0,seed,1)
 const n=patch(along,floor((down+lock*4)/3),seed+5,1)
 const level=wall?f.y<=f.h*.34?2:f.y>=f.h-1-lock*1.5?0:1:2
 return ramp[clamp(level+(n>.8?1:n<.2?-1:0),0,3)]
}
// A drawn mark on top of another rule. The mark returns nothing where the coat shows.
const over=(base,mark)=>f=>mark(f)??base(f)
// Woven saddle blanket. `from` is the distance of a panel from the front hem, so the chain of stepped
// diamonds runs through all four panels.
const rug=(from,length=13)=>f=>{
 const K=f.k+from,end=K===0||K===length-1,m=((K%4)+4)%4,row=Math.min(m,4-m)
 if(f.face==='top'){
  if(f.i===0||f.i===f.W-1||end)return violet[4]
  const d=abs(f.i-(f.W-1)/2)+row
  if(d<1)return violet[4]
  if(d<2)return violet[0]
  if(d<3)return violet[4]
  if(d<4)return violet[1]
  return violet[(K+f.i)%2?3:2]
 }
 if(f.face==='bottom')return violet[(f.x+f.y)%3?0:1]
 if(f.y===0)return violet[4]
 if(f.face==='front'||f.face==='back')return violet[f.y===1?2:(f.i+f.y)%3?1:0]
 if(f.y===f.h-1)return end||m%2===0?violet[4]:ivory[1]
 if(end)return violet[3]
 if(f.y===f.h-2)return row<2?violet[0]:violet[1]
 return row===0&&f.y===f.h-3?violet[0]:violet[(K>>1)%2?3:2]
}
const tan=(seed=3)=>f=>{
 if(f.face==='bottom')return violet[f.noise(seed)>.5?1:0]
 if(f.side<4&&f.y===0)return violet[3]
 if(f.side<4&&f.y===f.h-1)return violet[1]
 return violet[f.noise(seed)>.45?3:2]
}
const paints={
 dachs_ribs:over(sleek(dusk,2),f=>f.side%2===0&&f.side<4&&f.y===f.h-3&&f.k>5?rock[2]:undefined),
 dachs_coat:sleek(dusk,4),
 dachs_loin:over(sleek(dusk,6),f=>f.side%2===0&&f.side<4?f.y===3?rock[2]:f.y===4?rock[(f.k>>1)%2?4:5]:undefined:undefined),
 dachs_belly:sleek(night,7),
 dachs_keel:over(sleek(shade,8),f=>f.face==='bottom'?rock[(f.x+f.y>>1)%2?1:2]:undefined),
 // The two chest marks of a black and tan.
 dachs_breast:over(sleek(dusk,9),f=>{
  if(f.face!=='front')return
  const e=Math.min(f.i,f.W-1-f.i)
  if(f.y===0)return rock[6]
  if(f.y===1&&e<2)return violet[4]
  if(f.y===2&&e<2)return violet[e?3:2]
  if(f.y===3&&e===1)return violet[2]
  if(e===2)return rock[2]
 }),
 dachs_muscle:over(sleek(dusk,11),f=>{
  if(f.side>=4||f.side%2)return
  const e=Math.min(f.k,f.D-1-f.k)
  if(e===0&&f.y===0)return rock[4]
  if(f.y===f.h-1||e===0&&f.y===f.h-2)return rock[1]
  if(f.y===1&&f.k>0&&f.k<4)return rock[6]
 }),
 // Pale patch under the tail.
 dachs_rump:over(sleek(dusk,12),f=>{
  if(f.face==='bottom')return violet[(f.x+f.y)%3?1:2]
  if(f.face!=='back'||f.y<1)return
  const e=abs(f.i-(f.W-1)/2)
  if(e<(f.y===1?1:2))return violet[f.y===1?4:f.y<4?3:2]
  if(e<3&&f.y>1)return violet[1]
 }),
 dachs_neck:sleek(shade,13),
 dachs_collar:f=>f.side>=4||f.side%2===0?(f.k===0?violet[4]:violet[1]):f.edge===0?violet[3]:violet[1],
 dachs_tag:f=>f.side===1||f.side===3?f.edge?gem[7]:gem[f.x+f.y<2?6:f.x+f.y>2?3:5]:gem[f.side===4?6:3],
 dachs_skull:over(sleek(dusk,14),f=>f.face==='bottom'?violet[f.noise(3)>.5?1:0]:undefined),
 dachs_crown:sleek(dusk,15),
 // Two pips above the eye give the face its earnest look.
 dachs_brow:over(sleek(dusk,16),f=>{
  if(f.side===1&&f.y===0&&f.x>0&&f.x<f.w-1)return violet[4]
  if(f.side===1&&f.y===1&&f.x>0&&f.x<f.w-1)return violet[2]
  if(f.side===4&&f.k===0&&f.i>0&&f.i<f.W-1)return violet[4]
 }),
 dachs_cheek:over(sleek(dusk,17),f=>{
  if(f.side>=4)return f.face==='bottom'?violet[1]:undefined
  const line=3+(f.side%2?f.i%2:f.k>>1)
  if(f.y<line)return
  if(f.y===line)return violet[4]
  if(f.y===f.h-1)return violet[1]
  return violet[f.noise(5)>.5?3:2]
 }),
 dachs_muzzle:f=>{
  const mid=f.i>0&&f.i<f.W-1
  if(f.face==='top')return mid?rock[f.k<2?6:f.k%3?5:4]:violet[4]
  if(f.face==='bottom')return [ink,tar][(f.x+f.y>>1)%2]
  if(f.y===f.h-1)return violet[f.side%2===0&&f.k%3===2?0:1]
  if(f.face==='front')return violet[mid?1:2]
  if(f.y===0)return violet[f.k<3?4:3]
  return (f.k===1||f.k===3)?violet[0]:violet[f.k>4?2:3]
 },
 dachs_nose:f=>{
  if(f.face==='front')return f.y===0?[rock[4],rock[6],rock[4]][f.x]:[ink,rock[2],ink][f.x]
  if(f.face==='top')return f.k===0?rock[f.i===1?6:4]:tar
  return f.y===0?rock[2]:pitch
 },
 dachs_jaw:f=>{
  if(f.face==='top')return f.i===0||f.i===f.W-1||f.k===0?violet[1]:f.k>4?ink:violet[(f.i+f.k)%3?4:3]
  if(f.face==='bottom')return violet[f.edge===0?1:f.noise(4)>.5?1:0]
  return violet[f.face==='front'?3:f.k%3===1?1:2]
 },
 // Long leather ears. The tips fade into deep violet and the inside is matte violet.
 dachs_ear:f=>ear(f,0),
 dachs_ear_tip:f=>ear(f,1),
 dachs_leg:over(sleek(night,18),f=>f.side<4&&f.y>=f.h-2-(f.around%3===0?1:0)?violet[f.y===f.h-1?1:2]:undefined),
 dachs_paw:f=>{
  const w=f.W,cleft=w>4?f.i===1||f.i===3:f.i===1||f.i===2
  if(f.face==='bottom')return f.k<2?f.i%2?tar:violet[0]:f.edge?pitch:violet[0]
  if(f.face==='front')return f.y===0?(w>4&&cleft?violet[0]:violet[4]):cleft?(w>4?ink:violet[1]):violet[2]
  if(f.face==='top')return f.k<2&&w>4&&cleft?violet[0]:violet[f.k===0||f.edge===0?4:3]
  return violet[f.y===0?3:f.k%2?1:0]
 },
 dachs_tail:over(sleek(dusk,20),f=>f.face==='bottom'?violet[f.y%3?2:3]:f.side<4&&f.y===f.h-1&&f.h>1?violet[1]:undefined)
}
function ear(f,tip){
 const leaf=f.side<4&&f.side%2===0,v=f.y+(tip?5:0)
 if(f.face==='bottom')return violet[f.x%2?1:0]
 if(f.face==='top')return rock[f.edge?5:6]
 if(!leaf)return tip&&f.y>1?violet[1]:rock[f.y===0&&!tip?6:4]
 const e=Math.min(f.k,f.D-1-f.k)
 if(tip&&f.y===f.h-1)return violet[2]
 if(tip&&f.y>=f.h-2-(e>1?1:0))return violet[e?1:2]
 if(e===0)return rock[f.k===0?6:2]
 const n=patch(f.k,floor((v+patch(f.k,0,31,1)*4)/3),33,1)
 return rock[n>.7?5:n>.25?4:2]
}

// ---------------------------------------------------------------- pose helpers
// The trunk is four links. The clips say where shoulders and croup are and how strongly the joints
// bend. The loin takes the slope that fits, so an arched back rises between two ends that stay put.
const base=([a,b,c],rise)=>{
 const parts=[[4.5,a],[4,0],[4,-b],[3.5,-b-c]].map(([l,d])=>[l*sin(d*deg),l*cos(d*deg)])
 const A=parts.reduce((s,p)=>s+p[0],0),B=parts.reduce((s,p)=>s+p[1],0)
 return (asin(clamp(-rise/hypot(A,B),-1,1))-atan2(A,B))/deg
}
function trunk(q,{front=[0,0],rear=[0,0],z=0,pin=.5,arch=[0,0,0],sway=[0,0,0],roll=[0,0,0,0],reach=0}={}){
 const P=base(arch,front[1]-rear[1]),Y=base(sway,front[0]-rear[0]),S=v=>sin(v*deg),C=v=>cos(v*deg)
 const fore=2*C(P)+4.5*C(P+arch[0])-6.5,aft=2*C(P)+4*C(P-arch[1])+3.5*C(P-arch[1]-arch[2])-9.5
 q.move('body',front[0]+2*S(Y)+4.5*S(Y+sway[0]),front[1]+2*S(P)+4.5*S(P+arch[0]),z+pin*fore-(1-pin)*aft)
 q.turn('body',P,Y,roll[1])
 q.turn('chest',arch[0],sway[0],roll[0]-roll[1]);q.move('chest',0,0,-reach)
 q.turn('waist',-arch[1],-sway[1],roll[2]-roll[1]);q.move('waist',0,0,reach)
 q.turn('hips',-arch[2],-sway[2],roll[3]-roll[2]);q.move('hips',0,0,reach)
 return {chest:[P+arch[0],Y+sway[0],roll[0]],hips:[P-arch[1]-arch[2],Y-sway[1]-sway[2],roll[3]]}
}
// Point the face. The neck takes a share of the turn that the chest has not made. Ears and tag keep
// hanging down while the head nods, but an ear never swings through the cheek.
function gaze(q,{chest},[x=0,y=0,z=0]=[],share=.35,hang=.8){
 const d=[x-chest[0],y-chest[1],z-chest[2]],neck=k=>chest[k]+d[k]*share
 q.turn('neck',...d.map(v=>v*share));q.turn('head',...d.map(v=>v*(1-share)))
 q.turn('tag',-hang*neck(0),0,-hang*neck(2))
 for(const s of sides)q.turn('ear_'+side(s),-hang*x,0,s*z>0?-hang*z:0)
}
// Ears swing back by x and away from the cheek by `out`.
const ears=(q,x,out,tip=.4)=>{for(const s of sides){q.turn('ear_'+side(s),x,0,-s*out);q.turn('ear_tip_'+side(s),x*tip,0,-s*out*tip)}}
// The tail keeps most of its carriage while the hips tilt below it. Positive x lifts it.
const tail=(q,{hips},x,y=0,k=1)=>[0,1,2].forEach(i=>q.turn('tail_'+i,x*k**i-(i?0:.75*hips[0]),y*k**i-(i?0:.4*hips[1]),0))
// Steps of one foot: [[from,to,mark,lift],...]. Between two steps it stands still.
function paces(t,list){
 let z=0
 for(const [a,b,to,lift=1.6] of list){
  if(t<=a)break
  const p=(t-a)/(b-a)
  if(p<1)return {z:mix(z,to,smooth(p)),y:lift*sin(PI*p),pitch:18*sin(PI*p)*(to>z?-1:1)}
  z=to
 }
 return {z}
}
const legs=['left_0','right_0','left_1','right_1']

const clips={
 // Breathing, one deep play-bow stretch with a yawn, a sniff to the right and the tail tip as a metronome.
 idle(q){
  const {t,u}=q,breath=wave(u,-.05,2)
  const bow=key(t,[[.6,0],[.85,-.1],[1.4,1],[1.95,1.05],[2.4,-.06],[2.65,0]])
  const yawn=hold(t,1.3,1.55,1.75,2),shiver=hold(t,1.45,1.6,1.85,2)*sin(tau*5*t)
  const sniff=hold(t,3,3.35,4.1,4.5),whiff=sniff*max(0,sin(tau*4*t))
  const back=trunk(q,{front:[-.6*sniff,-2.1*bow+.13*breath-.9*sniff],rear:[.3*sniff,.7*bow+.07*breath+.06*shiver],z:2*bow-.4*sniff,arch:[-10*bow+1.2*breath,-5*bow,2*bow],sway:[9*sniff,4*sniff,2*sniff]})
  gaze(q,back,[-10*bow-9*yawn+.8*wave(u,-.17,2)+13*sniff+2*whiff,30*sniff+4*sniff*wave(u,0,5),-5*sniff+shiver])
  q.turn('jaw',24*yawn+3*whiff)
  const beatAt=t/.5,n=floor(beatAt+1e-6),tick=(n%2?-1:1)*(1-2*smooth((beatAt-n)/.4))
  tail(q,back,1.6*breath+7*bow,0);q.turn('tail_1',0,6*tick*(1-abs(bow)*.4));q.turn('tail_2',0,18*tick,0)
  q.turn('ear_right',-8*sniff,0,6*sniff)
  q.turn('ear_left',0,0,-18*beat(t,4.7,.1));q.turn('ear_tip_left',0,0,-14*beat(t,4.75,.1))
 },
 // Short scurrying steps. The bend starts at the chest and runs down the long back to the tail.
 walk(q){
  const {u}=q,c=(at,n=1)=>cos(tau*n*(u-at))
  for(const [leg,at] of Object.entries(gaits.walk))q.foot(leg,step(u,{at,duty:.6,stride:4.8,lift:1.4,roll:22,heel:14}))
  const back=trunk(q,{front:[.35*c(.55),.1+.3*c(.55,2)],rear:[.5*c(.3),.1+.35*c(.3,2)],
   sway:[5*c(.27),5*c(.42),7*c(.56)],arch:[3*c(.1,2),3*c(.22,2),3*c(.34,2)],roll:[-3*c(.55),-1*c(.45),-2*c(.35),-5*c(.3)]})
  gaze(q,back,[-1+1.5*c(.5,2),1.5*c(.3),1.2*c(.6)])
  tail(q,back,3*c(.1,2));q.chain(['tail_0','tail_1','tail_2'],1,{amp:7,grow:1.4,lag:.13,phase:.1})
  ears(q,4,4+2*c(.2,2))
 },
 // Inchworm bounds. The back folds while the hind feet land beside the front ones, then shoots flat.
 run(q){
  const {u}=q,c=(at,n=1)=>cos(tau*n*(u-at)),gather=.5+.5*c(.93),duty=.3
  for(const [leg,at] of Object.entries(gaits.bound)){
   const hind=leg.endsWith('1'),f=step(u,{at,duty,stride:6.8,roll:22,heel:8}),s=f.down?0:((u-at+1)%1-duty)/(1-duty)
   // Front paws fold up at once, hind paws reach low and wide around them.
   q.foot(leg,{...f,y:hind?2.4*sin(PI*s**1.2):3.4*sin(PI*s**.75),x:(leg[0]==='l'?1:-1)*(hind?1:-.7)})
  }
  const bend=mix(-7,21,gather)
  const back=trunk(q,{front:[0,1+1.4*c(.17)],rear:[0,1.15+1.35*c(.67)],z:-.7*c(.4),arch:[bend,bend,bend*.8],reach:mix(1.1,-.5,gather),sway:[2*c(.1),0,-2*c(.1)]})
  gaze(q,back,[-3+5*c(.75),0,0],.4)
  tail(q,back,-6+12*c(.6),0,1.1)
  ears(q,26+8*c(.7),44+14*c(.45),.5)
 },
 jump(q){
  const {t}=q,go=smooth((t-.08)/.14),kick=smooth((t-.16)/.14)
  const bend=key(t,[[0,0],[.1,15],[.26,-9,'out'],[.5,-6]])
  const back=trunk(q,{front:[0,key(t,[[0,0],[.08,-1.4],[.22,2.2],[.5,1.1]])],rear:[0,key(t,[[0,0],[.12,-1.6],[.3,0],[.5,.5]])],z:key(t,[[0,0],[.1,.8],[.3,-1],[.5,-.6]]),arch:[bend,bend,bend],reach:key(t,[[0,0],[.1,-.5],[.28,1.4],[.5,1.2]])})
  gaze(q,back,[key(t,[[0,0],[.1,6],[.28,-12],[.5,-4]]),0,0])
  for(const s of sides){
   q.foot(side(s)+'_0',{hang:go,z:-3.2*go,y:.2*go,pitch:-6*go+s*3*go})
   q.foot(side(s)+'_1',{hang:kick,z:4.8*kick,y:1.5*kick,pitch:54*kick})
  }
  tail(q,back,key(t,[[0,0],[.1,12],[.35,-14],[.5,-10]]));ears(q,24*go,46*go,.5)
 },
 // Creeps down and long, walks the hind feet up until the back stands like a spring, flies, snaps,
 // and folds back into place link by link.
 attack(q){
  const {t}=q
  const low=key(t,[[.28,0],[.78,1],[1.26,1.05],[1.42,-.35],[1.6,.4],[1.9,.1],[2.3,0]])
  const coil=(lag=0)=>key(t,[[.6,0],[1.1,.85],[1.28,1],[1.3+lag,1],[1.46+lag*.5,-.35,'in'],[1.64,-.1],[1.92+lag,.45],[2.12+lag,.1],[2.3,0]])
  const load=hold(t,1.05,1.26,1.32,1.42),wag=hold(t,.85,1,1.2,1.34)*sin(tau*4*(t-.85))
  const z=key(t,[[.2,0],[.7,-1.4],[1.12,-1.2],[1.26,-.4],[1.4,-4.4,'in'],[1.5,-8.6,'linear'],[1.6,-9.4,'out'],[1.72,-8.6],[1.95,-4.4],[2.25,0]])
  for(const [i,s] of [[0,1],[1,-1]]){
   const d=i*.12
   q.foot(side(s)+'_0',paces(t,[[.16+d,.32+d,-2.4,1.1],[1.32+i*.02,1.56+i*.03,-10,1.4],[1.74+d,1.94+d,-4.4],[2+d*.7,2.18+d*.7,0]]))
   q.foot(side(s)+'_1',paces(t,[[.62+d,.8+d,-3],[.88+d,1.04+d,-4.6],[1.42+i*.02,1.66+i*.03,-7.8,2],[1.86+d,2.04+d,-4],[2.06+d,2.24+d,0]]))
  }
  const back=trunk(q,{front:[0,-2.3*low+.9*coil()],rear:[.8*wag,.9*low*(1-load)-1.2*load],z,pin:1,arch:[22*coil(.04)-5*low,26*coil(.02),22*coil()],sway:[0,-4*wag,-7*wag],roll:[0,wag,2*wag,4*wag],reach:key(t,[[.2,0],[.7,.5],[1.3,-.5],[1.4,.4],[1.5,1.5],[1.65,.8],[1.95,-.3],[2.25,0]])})
  const shake=hold(t,1.5,1.55,1.7,1.85)*sin(tau*5*(t-1.5))
  gaze(q,back,[key(t,[[.2,0],[.7,-6],[1.3,-4],[1.42,-13],[1.5,6],[1.7,2],[2.2,0]]),10*shake,8*shake])
  q.turn('jaw',key(t,[[1.2,0],[1.32,8],[1.43,34],[1.5,0,'in'],[1.6,3],[1.75,0]]))
  q.turn('tag',-60*low*hold(t,.3,.7,1.3,1.45))
  tail(q,back,key(t,[[.2,0],[.8,8],[1.3,12],[1.5,-16],[1.8,6],[2.2,0]]),5*wag)
  ears(q,key(t,[[.3,0],[1.2,4],[1.32,4],[1.5,34],[1.7,-6],[2.1,0]]),key(t,[[1.32,0],[1.5,30],[1.75,6],[2.1,0]]))
 },
 // Draws itself up with the chin tucked, rings the tag against its chest and barks the charge away.
 ranged(q){
  const {t}=q
  const lift=key(t,[[.15,0],[.35,-.12],[.95,1],[1.25,1.1],[1.4,.35,'in'],[1.55,.5],[1.9,.1],[2.3,0]])
  const bark=key(t,[[1.22,0],[1.32,-.3],[1.4,1,'in'],[1.52,.5],[1.8,0]])
  // The bark throws the light dog back onto its haunches, chest first.
  const kick=key(t,[[1.4,0],[1.54,1,'out'],[1.7,.7],[2.05,0]]),late=key(t,[[1.46,0],[1.62,1,'out'],[1.8,.6],[2.15,0]])
  const ring=hold(t,.35,.7,1.35,2.4)*sin(tau*2.5*(t-.35))
  const back=trunk(q,{front:[0,2.1*lift-.3*kick],rear:[0,-1.5*lift-.5*late],z:1.2*lift-.8*bark+1.5*kick,arch:[-6*lift+5*kick,3*lift+6*late,6*lift+4*late],roll:[3*ring,1*ring,0,0]})
  gaze(q,back,[2*lift-9*bark,0,-3*ring],.7)
  q.turn('jaw',key(t,[[1.2,0],[1.3,5],[1.4,30,'in'],[1.52,14],[1.66,0]]))
  q.turn('tag',0,0,25*ring);tail(q,back,8*lift,6*ring);ears(q,10*bark,20*max(0,bark))
 },
 hit(q){
  const {t}=q,k=key(t,[[0,0],[.1,1,'out'],[.2,.6],[.32,-.15],[.45,0]])
  const back=trunk(q,{front:[1*k,-.5*abs(k)],rear:[.8*k,-.3*abs(k)],sway:[17*k,13*k,12*k],roll:[-5*k,0,0,4*k],arch:[4*k,4*k,4*k]})
  gaze(q,back,[-6*k,-14*k,8*k]);q.turn('jaw',12*max(0,k));tail(q,back,10*k,-10*k);ears(q,-8*k,12*k)
 },
 // Arrives rolled up like a sleeping dog, unwinds from the head to the tail and shakes the rift off.
 summon(q){
  const {t}=q,curl=[.32,.38,.45,.52].map(a=>1-smooth((t-a)/.36)),tuck=1-smooth((t-.4)/.35)
  const shake=a=>hold(t,.68+a,.76+a,.92+a,1.02+a)*sin(tau*5*(t-.68-a))
  const back=trunk(q,{front:[0,-2.6*curl[1]],rear:[0,-2.6*curl[2]],sway:[24*curl[1],25*curl[2],25*curl[3]],roll:[8*shake(.04),7*shake(.08),7*shake(.11),8*shake(.14)]})
  q.turn('neck',3*curl[0],13*curl[0]);q.turn('head',4*curl[0],14*curl[0],12*shake(0))
  for(const leg of legs)q.foot(leg,{hang:tuck,y:2*tuck,z:(leg.endsWith('0')?-1:1)*-1.5*tuck})
  tail(q,back,-14*curl[3],-20*curl[3]);q.turn('tail_1',0,14*shake(.14),0);ears(q,0,8*curl[0])
 },
 // The front gives way, then the loin, then the hips. The long body tips over one link after another.
 death(q){
  const {t}=q,fall=(a,b)=>-88*key(t,[[a,0],[b,1,'in'],[b+.05,.96,'out'],[b+.1,1]])
  const roll=[fall(.38,.66),fall(.43,.71),fall(.48,.77),fall(.53,.83)]
  // Height of the spine while a link rolls over its own edge.
  const lie=(r,list)=>max(...list.map(([x,y])=>x*sin(r*deg)-y*cos(r*deg)))-7
  const kneel=key(t,[[.08,0],[.14,.3],[.36,-2.5,'in'],[.42,-2.3],[.48,-2.5]]),sit=key(t,[[.1,0],[.3,.4],[.52,-3,'in'],[.58,-2.8]])
  const front=mix(kneel,lie(roll[0],[[-4.8,-4.6],[-2.5,-4],[-5.4,-3],[-5.4,2],[-4.8,4]]),smooth((t-.38)/.1))
  const rear=mix(sit,lie(roll[3],[[-4,-3],[-5.4,-3.5],[-5.4,1.5],[-4.8,4]]),smooth((t-.53)/.08))
  const back=trunk(q,{front:[0,front],rear:[0,rear],roll}),over=smooth((t-.4)/.25)
  gaze(q,{chest:[back.chest[0],0,0]},[key(t,[[0,0],[.12,-14],[.38,3,'in'],[.7,0]]),0,6*over],.35,0)
  for(const s of sides)for(const i of [0,1]){
   // The paws stay down while the body sinks onto them, tuck in for the roll and fall loose after it.
   const h=smooth((t-(i?.42:.28))/.1),down=max(0,-(i?sit:kneel)),r=smooth((t-(i?.76:.67)-(s>0?.06:0))/.24)
   q.foot(side(s)+'_'+i,{hang:h,y:(down*(i?1:.8)+.9)*h*(1-r),z:(i?2:-.5)*h+(s>0?-2:1.5)*r,x:s>0?-1.2*r:(i?1.6:mix(1,1.6,r)+.8*hold(t,.54,.64,.7,.82))*h})
   // The lower elbow stays under the chest.
   if(s<0&&!i)q.move('leg_right_0',1.1*h*(1-r))
  }
  q.turn('ear_right',0,0,key(t,[[.26,0],[.56,184],[.74,200],[.95,174]]));q.turn('ear_tip_right',0,0,key(t,[[.4,0],[.7,30],[.95,2]]));q.turn('tag',key(t,[[.18,0],[.34,-34],[.44,-28],[.58,0]]))
  tail(q,{hips:[0,0,0]},-6*smooth((t-.5)/.3),key(t,[[.6,0],[.8,6],[.95,-17,'in'],[1,-15],[1.05,-17]]))
 }
}

export default {
 id:'dusk_dachshund',
 description:'A tireless little patrol dog with an absurdly long, flexible back under a woven violet blanket. Pale brow pips, muzzle, chest marks and paws stand out from its smooth basalt coat.',
 attack:'The dachshund stretches low, winds its hindquarters up like a spring, then shoots forward and snaps with its long muzzle.',
 center:8,span:48,
 props:{friend:true,airborne:false,collision:{width:.7,height:.9},muzzle:[10,-22],movement:'Short bowed legs scurry while the back ripples from chest to hips. At a run it bounds like an inchworm, arching up and stretching flat with flying ears.'},
 lengths:{idle:5,walk:.6,run:.55},
 paints,
 legs:Object.fromEntries(legs.map(n=>[n,{hip:'leg_'+n,foot:'paw_'+n}])),
 follow:[{bone:['ear_left','ear_right'],hz:2.5,damp:.34,limit:30},{bone:['ear_tip_left','ear_tip_right'],hz:3.1,damp:.4,limit:28},{bone:'tail_2',hz:3.2,damp:.32,limit:30},{bone:'tag',hz:3.2,damp:.22,limit:45}],
 touch:[['jaw','head']],
 build(part){
  const body=part('body',null,[0,7,-.5])
  body(0,5,-.5,8,5,7,'dachs_loin')
  body(0,4,-.5,6,2,6,'dachs_belly')
  body(0,7,-.5,9,4,5,'dachs_rug_1')
  const chest=part('chest','body',[0,7,-2.5])
  chest(0,4,-6,8,6,8,'dachs_ribs')
  chest(0,3,-6.5,5,3,7,'dachs_keel')
  chest(0,3.5,-10.5,6,4,2,'dachs_breast')
  chest(0,10,-7,6,1,5,'dachs_coat')
  chest(0,7,-3.5,9,4,3,'dachs_rug_0')
  const waist=part('waist','body',[0,7,1.5])
  waist(0,5,3.5,7,5,7,'dachs_loin')
  waist(0,4,3.5,5,2,6,'dachs_belly')
  waist(0,7,3.5,9,4,5,'dachs_rug_2')
  const hips=part('hips','waist',[0,7,5.5])
  hips(0,4,8.5,8,6,7,'dachs_ribs')
  hips(0,4.5,12,6,5,2,'dachs_rump')
  hips(0,7,6.5,9,4,3,'dachs_rug_3')
  const neck=part('neck','chest',[0,8,-8])
  neck(0,6.5,-9.75,5,6,5,'dachs_neck',[-40,0,0])
  neck(0,6,-9.5,7,7,2,'dachs_collar',[-40,0,0])
  const tag=part('tag','neck',[0,6.3,-12.3])
  tag(0,5.3,-12.4,1,1,1,'bone')
  tag(0,2.5,-12.4,3,3,1,'dachs_tag')
  const head=part('head','neck',[0,10.5,-10.5])
  head(0,7.5,-12.5,8,8,5,'dachs_skull')
  head(0,15.5,-12.5,6,1,4,'dachs_crown')
  head(0,6.25,-13.5,6,2,4,'dachs_skull')
  head(0,7.5,-15.5,8,8,1,'iris')
  head(0,5.5,-17,6,3,2,'dachs_muzzle')
  head(0,5.5,-19.5,4,3,6,'dachs_muzzle')
  head(0,6.75,-22.5,3,2,2,'dachs_nose')
  const jaw=part('jaw','head',[0,6,-14.5])
  jaw(0,4.5,-18,4,1,7,'dachs_jaw')
  jaw(0,4.8,-13.8,5,2,3,'dachs_jaw')
  for(const s of sides){
   head(s*2.6,14.5,-15.5,5,2,3,'dachs_brow',[0,0,s*4])
   head(s*4,7,-15,2,8,4,'dachs_cheek')
   const ear=part('ear_'+side(s),'head',[s*4.75,15,-12.5])
   ear(s*5.25,14,-12.5,2,2,3,'dachs_ear')
   ear(s*5.25,10,-12.5,2,5,4,'dachs_ear',[0,0,-s*5])
   const tip=part('ear_tip_'+side(s),'ear_'+side(s),[s*5.5,10.5,-12.5])
   tip(s*5.9,6.5,-12.5,2,5,5,'dachs_ear_tip',[0,0,-s*8])
   tip(s*6.3,5.6,-12.5,2,1,3,'dachs_ear_tip',[0,0,-s*8])
   chest(s*3.6,4,-7,3,5,5,'dachs_muscle')
   hips(s*3.6,3.5,9,3,5,6,'dachs_muscle')
   for(const i of [0,1]){
    const n=side(s)+'_'+i,x=i?3.6:3.8,z=i?9.25:-7
    part('leg_'+n,i?'hips':'chest',[s*x,6,z])(s*x,1.5,z,3,5,3,'dachs_leg',[0,0,s*(i?3:8)])
    const paw=part('paw_'+n,'leg_'+n,[s*(x+.2),2,z])
    paw(s*(x+.2),0,z-1,i?4:5,2,5,'dachs_paw',[0,-s*(i?4:10),0])
   }
  }
  // The tail curves up like a sabre.
  let at=[0,8.5,12.5],up='hips'
  for(const [i,[slope,length,w,h]] of [[30,3.2,2,2],[48,3,2,2],[62,2.5,1,1]].entries()){
   const a=slope*deg,d=Math.ceil(length),put=part('tail_'+i,up,at)
   put(0,at[1]+sin(a)*d/2-h/2,at[2]+cos(a)*d/2,w,h,d,'dachs_tail',[slope,0,0])
   at=[0,at[1]+sin(a)*length,at[2]+cos(a)*length];up='tail_'+i
   if(i===2)put(0,at[1]-1,at[2],2,2,2,'crystal',[slope-90,0,0])
  }
 },
 pose:q=>clips[q.action](q)
}
for(const [i,from] of [0,2,6,10].entries())paints['dachs_rug_'+i]=rug(from)
