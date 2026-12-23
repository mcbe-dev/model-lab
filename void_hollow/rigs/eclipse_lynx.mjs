// The eclipse lynx: a stalking cat with tall tufted ears, a wide forked cheek ruff and a thin moon on its brow.
import {sides,side,key,hold,beat,wave,smooth,clamp,step,tau} from './kit.mjs'
import {patch,rock,violet,gem,ivory} from './paints.mjs'
import {mul,apply,linear,turnBack,invert,rotation,euler,identity,boneMatrix} from './matrix.mjs'
const {sin,cos,PI,max,min,floor,round,abs}=Math
const ink='05030b'
// Hair lies in locks of two texels. A lock shifts every border it crosses, so tones fray like fur.
const lock=(f,seed)=>floor(3*patch(f.side>3?f.i:f.around,0,seed,2))
const stroke=(f,seed)=>patch(f.side>3?f.i:f.around,floor(((f.side>3?f.k:f.y)+lock(f,seed))/3),seed+3,1)
// Coat marks, drawn once and stamped where the coat needs them. # is the dark ring, o and O the lighter core.
const shapes={
 rose:['.##..','#oO#.','#ooo#','.#.#.'],
 open:['.##.','#oO.','#oo#','..#.'],
 spot:['##','.#'],
 dash:['###'],
 bar:['####'],
 band:['###.','..##']
}
const inks={'#':rock[2],o:violet[1],O:violet[2]}
// a runs along the body from front to back, g counts down from the spine over the back and the flank.
// Both flanks and the back share one drawing, so a mark can fold over the edge.
function mark(f,list){
 const g=f.side===4?floor(f.X):floor(f.W/2)+f.j
 const a=f.side===1?-1-floor(f.W/2-f.X):f.side===3?f.D+floor(f.W/2-f.X):f.k
 for(const [x,y,name] of list){const c=shapes[name][g-y]?.[a-x];if(inks[c])return inks[c]}
}
// Pelt: a lit edge along the back, two calm tones down the flank and a hem of violet belly fur.
const pelt=({seed=1,hem=0,rear=0,marks=[]}={})=>f=>{
 const n=lock(f,seed),s=stroke(f,seed)
 if(f.side===5)return hem?violet[s>.55?1:0]:rock[s>.55?3:2]
 const up=f.h-1-f.y
 // The back of the thigh is as pale as the rump.
 if(rear&&f.side!==4&&(f.side===3||f.side!==1&&f.k>=f.D-rear+(floor(patch(f.y,0,seed,2)*2.9)-1)))return violet[s>.7?2:s>.2||f.y<2?1:0]
 if(hem&&f.side<4&&up<hem+n-1)return violet[up===hem+n-2?1:2]
 const spot=mark(f,marks)
 if(spot)return spot
 if(f.side===4)return rock[f.W>2&&f.X>f.W/2-1||s>.84?6:s>.12?5:4]
 if(f.y===0)return rock[6]
 const t=(f.y+n*.7)/f.h
 return rock[t<.5?(s>.88?6:5):t<.95?(s>.9?5:4):3]
}
// Violet fur from tone `from` at the root to tone `to` at the ends, with dark points if asked.
const fleece=(from,to,{seed=5,tip=0}={})=>f=>{
 const n=lock(f,seed),s=stroke(f,seed),up=f.h-1-f.y
 if(f.side===5)return tip?rock[s>.5?2:1]:violet[s>.5?1:0]
 if(f.side===4)return violet[clamp(from+(f.i%4===1||s>.7?-1:0),0,4)]
 if(tip&&up<tip+n-1)return rock[up<tip+n-2?1:2]
 const t=(f.y+.5+(n-1)*.8)/f.h
 return violet[clamp(round(from+(to-from)*t+(s>.86?.6:s<.12?-.6:0)),0,4)]
}
// The leg turns from the coat into a dark sock along a frayed border.
const sock=({seed=3,from=2}={})=>f=>{
 const n=lock(f,seed),s=stroke(f,seed)
 if(f.side===5)return rock[s>.5?2:1]
 if(f.side===4)return rock[s>.5?5:4]
 if(f.y<from+n-1)return rock[f.y===0?5:4]
 return rock[f.side===1&&f.x===1?4:s>.7?3:2]
}
// Broad snowshoe paws: two toes stand out in front of the pad, a dark cleft sets off each outer toe.
const paw=f=>{
 if(f.side===5)return f.edge===0?rock[f.k%2?1:2]:violet[f.k===1?1:0]
 if(f.side===4)return violet[f.k===0?1:f.edge===0?2:f.noise(4)>.6?3:2]
 if(f.side===1)return f.edge===0&&f.y===0?violet[2]:rock[1]
 return violet[f.y===0?2:f.noise(5)>.6?1:0]
}
const toes=f=>f.side===5?violet[f.k===0?1:0]:f.side===4?violet[f.k===0?4:3]:f.side===1?violet[f.y===0?3:f.x===0?1:2]:violet[f.y===0?3:1]
const cuff=f=>f.side===4?rock[f.edge===0?4:3]:f.y===0?rock[f.around%3===0?3:4]:violet[f.around%3===1?0:1]
const moon=['.4..3.','.5..4.','..54..','......']
const paints={
 lynx_chest:pelt({seed:11,hem:2,marks:[[1,0,'dash'],[5,0,'dash']]}),
 lynx_withers:pelt({seed:10,marks:[[1,0,'dash']]}),
 lynx_blade:pelt({seed:12,marks:[[1,2,'open']]}),
 lynx_waist:pelt({seed:13,hem:2,marks:[[2,0,'dash'],[2,3,'open']]}),
 lynx_hips:pelt({seed:14,hem:1,marks:[[1,0,'dash'],[5,0,'dash']]}),
 lynx_haunch:pelt({seed:15,rear:2,marks:[[1,2,'rose'],[1,7,'spot']]}),
 lynx_knee:pelt({seed:16}),
 lynx_rump:fleece(3,1,{seed:17}),
 lynx_belly:fleece(2,1,{seed:18}),
 lynx_bib:fleece(3,1,{seed:19}),
 lynx_bibtip:fleece(2,0,{seed:29}),
 lynx_neck:pelt({seed:20,hem:3,marks:[[1,0,'dash']]}),
 lynx_arm:pelt({seed:21,marks:[[0,3,'band']]}),
 lynx_fore:sock({seed:22}),
 lynx_shin:sock({seed:23,from:1}),
 lynx_hock:sock({seed:24,from:0}),
 lynx_paw:paw,
 lynx_toe:toes,
 lynx_cuff:cuff,
 lynx_skull:pelt({seed:26,hem:2,marks:[[2,8,'bar']]}),
 lynx_crown:pelt({seed:25}),
 lynx_dome:pelt({seed:27,marks:[[2,1,'bar']]}),
 lynx_brow:f=>f.side===4?rock[f.k===0?6:5]:f.side===5?rock[f.k===0?2:1]:rock[f.y===0?6:f.i%3===1?3:4],
 // A thin crescent rests on the forehead. The unlit disc of the moon stays black.
 lynx_moon:f=>{
  if(f.side!==1)return rock[f.noise(4)>.5?5:4]
  const c=moon[f.y][f.x]
  return c==='.'?rock[f.y===0||f.x===0?4:3]:gem[+c]
 },
 lynx_cheek:f=>f.y===0?rock[6]:f.y<3?rock[f.side===1?4:5]:f.y===3?rock[f.x%2?2:4]:violet[f.y===f.h-1?1:f.side===1?3:2],
 lynx_pad:f=>{
  if(f.side===5)return violet[f.noise(2)>.5?1:0]
  if(f.side===4)return violet[f.k===0?4:3]
  if(f.y===f.h-1)return violet[f.x%2?1:2]
  if(f.side===1)return f.y===1&&f.x===1?violet[1]:violet[4]
  return violet[f.y===0?4:f.k===1&&f.y===1?1:3]
 },
 lynx_nose:f=>f.side===4||f.y===0&&f.x===0?rock[4]:ink,
 lynx_maw:f=>f.side===1?(f.edge===0&&f.y===0?rock[0]:ink):f.side===3?rock[f.y===0?3:2]:f.side>3?violet[f.edge===0?0:1]:violet[f.y===0?2:f.around%2?1:0],
 lynx_jaw:f=>{
  if(f.side===4)return f.edge===0?violet[1]:f.k>0&&f.i>0&&f.i<f.W-1?violet[f.i===2?3:2]:ink
  if(f.side===5)return violet[f.edge===0?0:1]
  return violet[f.y===0?1:f.noise(8)>.4?2:1]
 },
 lynx_fang:f=>ivory[f.side===4||f.side===1?5:4],
 // Open ear: a lit dark rim around a violet shell. Its back carries the pale spot of a lynx.
 lynx_ear:f=>{
  const rim=f.x===0||f.x===f.w-1
  if(f.side===1)return f.w<3?rock[f.x===0?6:5]:rim?rock[6]:violet[f.X<1?(f.w>4&&f.y>0?0:1):2]
  if(f.side===3)return f.w>2&&f.w<5&&!rim?violet[f.y===0?3:2]:rock[f.noise(3)>.5?3:2]
  return f.side===4?rock[rim?6:5]:f.side===5?rock[f.k===0?2:1]:rock[f.k===0?6:4]
 },
 lynx_tuft:f=>rock[f.side===4?2:f.side===1?1:0],
 lynx_ruff:fleece(4,2,{seed:31}),
 lynx_lock:fleece(3,1,{seed:32}),
 lynx_prong:fleece(3,1,{seed:33}),
 lynx_point:f=>f.side===4?violet[1]:f.side===5?rock[1]:rock[f.y===0?3:f.x%2?1:2],
 lynx_strand:fleece(3,1,{seed:35,tip:2}),
 lynx_tail:pelt({seed:34,marks:[[1,0,'bar'],[1,1,'bar']]}),
 // The black tip of the tail is set off by one ring of matte violet.
 lynx_bob:f=>f.side===3?rock[f.edge===0?2:1]:f.side!==1&&f.k===0?violet[f.side===4?3:f.side===5?0:2]:rock[f.side===4?(f.edge===0?3:2):f.side===1?4:f.y===0?3:1],
 lynx_tip:f=>rock[f.side===4?2:f.side===3?1:f.y===0?2:0]
}
// Joints that the poses need again to keep the head level.
const joint={body:[0,12,1],chest:[0,12.6,-1],neck:[0,13.6,-5.6],head:[0,14.8,-7.6]}
// Hold the head on its own path while the trunk rolls beneath it. share 1 cancels every motion of the trunk.
function level(q,share=1,slide=share){
 const world=['body','chest','neck'].reduce((m,n)=>mul(m,boneMatrix({pivot:joint[n]},q.bones[n])),identity)
 const back=invert(world),goal=apply(back,joint.head),turn=euler(turnBack(world))
 q.move('head',...goal.map((v,i)=>(v-joint.head[i])*slide))
 q.turn('head',...turn.map(v=>v*share))
}
// A stalking cat sets the hind paw down just after the forepaw of the same side has left.
const stalk={left_1:0,left_0:.2,right_1:.5,right_0:.7}
const each=(q,run)=>{for(const s of sides)for(const i of [0,1])run(side(s)+'_'+i,s,i)}
// Boxes along one tilted axis. `at` runs from the root up, or down when it is negative.
const spike=(put,root,turn)=>{
 const m=rotation(turn)
 return (at,w,h,d,paint,dx=0,dz=0)=>{
  const [x,y,z]=linear(m,[dx,at+h/2,dz])
  put(root[0]+x,root[1]+y-h/2,root[2]+z,w,h,d,paint,turn)
 }
}
export default {
 id:'eclipse_lynx',
 description:'A silent lynx with tall tufted ears, a wide forked cheek ruff and dark rosettes on a basalt coat. A thin moon glows on its brow, and it stalks the garden walls at dusk.',
 attack:'The lynx crouches, wiggles its haunches three times and pounces in a high arc. Both forepaws slam down and rake back before it hops home.',
 center:13.5,span:43,
 props:{friend:true,airborne:false,collision:{width:.8,height:1.25},
  movement:'A low stalking walk with rolling shoulder blades and a perfectly level head. At speed the spine bends and stretches in long bounds.'},
 lengths:{idle:5,walk:1.2,run:.6},
 paints,
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>[side(s)+'_'+i,{hip:'thigh_'+side(s)+'_'+i,knee:'shin_'+side(s)+'_'+i,foot:'foot_'+side(s)+'_'+i,...i&&{toe:'toe_'+side(s)}}]))),
 follow:[
  {bone:['ear_left','ear_right'],hz:4.5,damp:.5,limit:12},
  {bone:['tuft_left','tuft_right'],hz:3.8,damp:.42,limit:30},
  {bone:['ruff_left','ruff_right'],hz:3.6,damp:.45,limit:10},
  {bone:['fork_left','fork_right'],hz:3,damp:.42,limit:20},
  {bone:['tail_1'],hz:2.8,damp:.3,limit:35}
 ],
 touch:[['jaw','head']],
 build(part){
  // Trunk: chest and hips hang from a slim waist, so the spine can fold and stretch. The rump stands higher.
  const body=part('body',null,joint.body)
  body(0,9.3,1.6,6,6,7,'lynx_waist')
  body(0,8.5,1.4,4,1,6,'lynx_belly')
  const chest=part('chest','body',joint.chest)
  chest(0,8.2,-3.3,8,7,7,'lynx_chest')
  chest(0,14.8,-3,4,1,6,'lynx_withers')
  chest(0,8.4,-7,6,6,2,'lynx_bib')
  chest(0,6.9,-6.3,4,3,2,'lynx_bibtip')
  const hips=part('hips','body',[0,13,4])
  hips(0,9.6,7,8,7,7,'lynx_hips')
  hips(0,16.2,6.8,6,1,5,'lynx_withers')
  hips(0,10.4,10.8,6,5,2,'lynx_rump')
  const neck=part('neck','chest',joint.neck)
  neck(0,10.8,-7,6,6,5,'lynx_neck',[22,0,0])
  // Head: the eye lies in a socket between brow, cheeks and the short muzzle.
  const head=part('head','neck',joint.head)
  head(0,11.2,-10.7,10,8,7,'lynx_skull')
  head(0,19,-10,8,1,5,'lynx_crown')
  head(0,19.8,-9.3,6,2,6,'lynx_dome')
  head(0,11.1,-14.2,8,8,1,'iris')
  head(0,18.6,-12.7,6,4,2,'lynx_moon',[-42,0,0])
  head(0,9.6,-11.8,6,2,5,'lynx_maw')
  head(0,11.2,-17,2,1,1,'lynx_nose')
  const jaw=part('jaw','head',[0,10,-11])
  jaw(0,7.8,-13.7,5,2,5,'lynx_jaw')
  for(const s of sides){
   const n=side(s)
   head(s*3,18.5,-14.3,5,2,3,'lynx_brow',[-6,0,-8*s])
   head(s*4.9,11.3,-13.9,2,7,3,'lynx_cheek')
   head(s*1.5,9.1,-15.6,3,3,3,'lynx_pad',[0,-6*s,0])
   head(s*1.6,7.9,-15.6,1,2,1,'lynx_fang')
   // The ruff is a fan of fur that grows from the whole cheek. It widens downward and ends in two dark points.
   const ruff=part('ruff_'+n,'head',[s*4.8,15,-9.6])
   ruff(s*5.3,14.8,-9.6,3,4,2,'lynx_ruff',[0,-18*s,-12*s])
   ruff(s*6.2,10.4,-9.4,5,6,2,'lynx_ruff',[0,-18*s,-9*s])
   ruff(s*8.4,11.2,-8.5,2,5,2,'lynx_lock',[0,-24*s,-20*s])
   const fork=part('fork_'+n,'ruff_'+n,[s*6.6,11,-9.2])
   fork(s*8.2,8.2,-8.7,3,4,2,'lynx_prong',[0,-20*s,-24*s])
   fork(s*9.2,6.7,-8.4,2,2,1,'lynx_point',[0,-20*s,-30*s])
   fork(s*5.1,8,-9.9,3,4,2,'lynx_prong',[0,-14*s,-5*s])
   fork(s*5.3,6.4,-9.9,2,2,1,'lynx_point',[0,-14*s,-8*s])
   // Tall open ears: wide at the root, stepping in to a sharp tip that ends in a short dark tuft.
   const lean=[-5,-16*s,14*s],lobe=[s*3.7,19.2,-9.2],ear=part('ear_'+n,'head',lobe),up=spike(ear,lobe,lean)
   // Every step keeps .3 between parallel planes, so no face is shrunk to part them.
   up(-.4,5,3,3,'lynx_ear')
   up(2.1,4,3,2,'lynx_ear',0,-.1)
   up(4.6,3,2,2,'lynx_ear',0,.2)
   up(6.2,2,2,1,'lynx_ear',0,.05)
   const crest=linear(rotation(lean),[0,7.8,0]).map((v,i)=>v+lobe[i])
   const tuft=part('tuft_'+n,'ear_'+n,crest),hair=spike(tuft,crest,[-8,-16*s,18*s])
   hair(-.4,1,3,1,'lynx_tuft')
   hair(-.7,1,2,1,'lynx_tuft',s*.6,.4)
   // The shoulder blade slides over the ribs and carries the foreleg.
   const blade=part('shoulder_'+n,'chest',[s*3.9,14.2,-3])
   blade(s*4.1,8.8,-3.2,2,7,6,'lynx_blade')
   blade(s*3.6,15.3,-2.8,2,1,4,'lynx_blade')
   const arm=part('thigh_'+n+'_0','shoulder_'+n,[s*3.6,11,-5])
   arm(s*3.8,6.2,-3.6,3,5,4,'lynx_arm')
   const fore=part('shin_'+n+'_0','thigh_'+n+'_0',[s*3.6,7.4,-2.6])
   fore(s*3.6,1.9,-3.4,3,6,3,'lynx_fore',[-10,0,0])
   const foot=part('foot_'+n+'_0','shin_'+n+'_0',[s*3.6,2.4,-4])
   foot(s*3.7,0,-4.7,5,2,4,'lynx_paw')
   foot(s*3.6,1.4,-4.3,4,2,4,'lynx_cuff')
   for(const e of sides)foot(s*3.7+e*1.2,0,-7,2,2,2,'lynx_toe',[0,-9*e,0])
   const thigh=part('thigh_'+n+'_1','hips',[s*3.6,13.6,7.4])
   thigh(s*4.2,8.4,7.2,3,8,7,'lynx_haunch')
   thigh(s*4,7,5.6,3,3,4,'lynx_knee')
   const shin=part('shin_'+n+'_1','thigh_'+n+'_1',[s*3.9,8.4,5])
   shin(s*3.9,5.1,7.7,3,3,7,'lynx_shin',[-34,0,0])
   const hock=part('foot_'+n+'_1','shin_'+n+'_1',[s*3.9,5,10.2])
   hock(s*3.9,1,9.4,2,5,2,'lynx_hock',[-16,0,0])
   const toe=part('toe_'+n,'foot_'+n+'_1',[s*3.9,1.4,9])
   toe(s*3.9,0,8,4,2,4,'lynx_paw')
   toe(s*3.9,1.4,8.3,3,1,4,'lynx_cuff')
   for(const e of sides)toe(s*3.9+e*1.05,0,5.8,2,2,2,'lynx_toe',[0,-7*e,0])
  }
  // A short bobbed tail, carried high.
  const tail=part('tail_0','hips',[0,14.6,10.8])
  tail(0,13.9,12,3,3,4,'lynx_tail',[32,0,0])
  const bob=part('tail_1','tail_0',[0,16.4,13.2])
  bob(0,15.7,14.1,3,3,3,'lynx_bob',[46,0,0])
  bob(0,17.5,15.5,2,2,2,'lynx_tip',[46,0,0])
 },
 pose(q){
  const {action,t,u}=q
  if(action==='idle'){
   const breath=wave(u,-.25,2),late=wave(u,-.33,2)
   q.move('body',0,.14*breath,0)
   q.turn('chest',-1*breath)
   q.move('head',0,.2*late,0);q.turn('head',.9*late)
   // One slow look to the side. The weight follows a moment later.
   const look=hold(t,2.5,3.2,3.9,4.6),lean=hold(t,2.65,3.4,3.95,4.75)
   q.turn('neck',2*look,-9*look,0);q.turn('head',2*look,-19*look,-5*look);q.move('head',0,.3*look,-1.5*look)
   q.move('body',.5*lean,0,0);q.turn('hips',0,2*lean,1.5*lean)
   for(const s of sides)q.move('shoulder_'+side(s),0,.35*lean*s+.12*breath,0)
   // Each ear listens on its own.
   q.turn('ear_left',0,-34*hold(t,.6,.8,1.5,1.8),0)
   q.turn('ear_right',-10*beat(t,1.35,.14),36*hold(t,1.9,2.05,2.4,2.7),0)
   q.turn('tail_0',0,3*wave(u,.1));q.turn('tail_1',0,28*(beat(t,1.15,.17)-beat(t,1.5,.17)),0)
  }else if(action==='walk'){
   const feet={}
   each(q,(name,s,i)=>{
    const f=feet[name]=step(u,{at:stalk[name],duty:.62,stride:7.2,lift:i?1.6:1.7,roll:i?12:24,heel:i?20:12})
    q.foot(name,f);q.foot(name,{x:i?s*.2:-s*.1})
   })
   q.move('body',0,-1.05+.2*wave(u,-.05,2),0);q.turn('body',-1*wave(u,.11,2))
   q.move('hips',.6*wave(u,-.07),0,0);q.turn('hips',0,5*wave(u,.25),-4*wave(u,-.07))
   q.move('chest',.35*wave(u,-.32),0,0);q.turn('chest',0,4*wave(u,0),-3*wave(u,-.32))
   // The blade over the loaded leg stands up above the spine.
   for(const s of sides){
    const n=side(s),mid=stalk[n+'_0']+.31
    q.move('shoulder_'+n,0,.35+.95*wave(u,.25-mid),0);q.turn('shoulder_'+n,feet[n+'_0'].z*2)
   }
   q.turn('neck',8)
   level(q);q.move('head',0,-1.2,-1.2);q.turn('head',2)
   q.turn('tail_0',-16,6*wave(u,-.1));q.turn('tail_1',-6,10*wave(u,-.25))
  }else if(action==='run'){
   const at={left_1:.94,right_1:.02,left_0:.4,right_0:.49},duty=.26,stride=7.6
   // bend 1 gathers the trunk while the hind legs reach past, -1 is the long stretch in the air.
   const bend=wave(u,.3)
   each(q,(name,s,i)=>{
    const p=((u-at[name])%1+1)%1,mid=i?.4:-1
    if(p<duty)q.foot(name,{z:mid+stride*(p/duty-.5),pitch:12*smooth((p/duty-.6)/.4)})
    else{
     const k=(p-duty)/(1-duty),v=stride*(1-duty)/duty*.4,a=k*k,c=a*k
     q.foot(name,{z:mid+(2*c-3*a+1)*stride/2+(c-2*a+k)*v-(3*a-2*c)*stride/2+(c-a)*v,y:(i?3.4:2.7)*sin(PI*k),pitch:12*(1-smooth(k/.2))+(i?40:52)*sin(PI*clamp(k/.7))-14*sin(PI*clamp((k-.6)/.4))})
    }
    q.foot(name,{x:i?s*.3:0})
   })
   q.move('body',0,.2+.6*wave(u,-.4,2),0);q.turn('body',5*wave(u,-.36))
   q.turn('chest',5*bend);q.turn('hips',-15*bend)
   q.move('chest',0,.3+.8*bend,-.4-.4*bend);q.move('hips',0,.3*bend,.3-.3*bend)
   for(const s of sides)q.turn('shoulder_'+side(s),-10*bend)
   level(q,.7,.4);q.move('head',0,0,-.8);q.turn('head',4)
   for(const s of sides)q.turn('ear_'+side(s),-24,0,0)
   q.turn('tail_0',10-14*wave(u,-.04));q.turn('tail_1',-12*wave(u,-.16))
  }else if(action==='jump'){
   const push=beat(t,.06,.1),reach=hold(t,.08,.2,.26,.46),tuck=smooth((t-.22)/.26),air=smooth((t-.06)/.12)
   q.move('body',0,-2.2*push+1.6*air,-.6*push);q.turn('body',-18*reach-4*tuck)
   q.turn('chest',-6*reach+7*tuck);q.turn('hips',8*reach-12*tuck)
   each(q,(name,s,i)=>q.foot(name,i?{z:3.6*reach-1.6*tuck,y:1.6*air+3*tuck,pitch:44*reach+12*tuck}:{z:-3.4*reach-.4*tuck,y:3.4*reach+4.6*tuck,pitch:-12*reach+46*tuck}))
   level(q,.6,0)
   for(const s of sides)q.turn('ear_'+side(s),-20*air)
   q.turn('tail_0',14*reach-10*tuck)
  }else if(action==='attack'){
   // Crouch, three wiggles, one high arc, slam at 1.50, rake back, hop home.
   const go=key(t,[[0,0],[1.18,0],[1.5,-10,'linear'],[1.96,-10],[2.24,0,'linear']])
   q.drift(0,0,go)
   q.move('body',0,key(t,[[0,0],[.36,-3.2],[1.06,-3.4],[1.18,-4],[1.36,4.6,'out'],[1.5,-1.4,'in'],[1.6,-2.8,'out'],[1.86,-1.8],[1.96,-2.6],[2.1,1.6,'out'],[2.24,-1.4,'in'],[2.44,0]]),
    key(t,[[0,0],[.36,.9],[1.18,1.5],[1.3,0],[1.54,0],[1.84,1.6],[2,0]]))
   const wig=t>.42&&t<1.14?sin(tau*(t-.42)/.24)*hold(t,.42,.52,1.04,1.14):0
   q.move('hips',1.1*wig,1.3*hold(t,.2,.5,1.1,1.22),0);q.turn('hips',key(t,[[1.18,0],[1.32,9],[1.5,-12],[1.7,0]]),-7*wig,5*wig)
   q.move('body',-.35*wig,0,0)
   q.turn('body',key(t,[[0,0],[.36,3],[1.18,1],[1.3,-24],[1.4,-6,'linear'],[1.5,13,'linear'],[1.7,3],[1.98,0],[2.1,-7],[2.24,4],[2.44,0]]))
   each(q,(name,s,i)=>{
    const lag=s>0?0:.03,home={z:-.6*hold(t,1.98,2.06,2.14,2.24),y:key(t,[[1.98-lag/2,0],[2.1,2.2],[2.24,0]]),pitch:key(t,[[1.96,0],[2.06,i?24:-8],[2.24,0]])}
    if(i){
     // The hind paws push against their old place until the body has gone.
     const off=1.27,stay=t<off?-go:key(t,[[off,2.8],[1.38,3.4],[1.58+lag,0]])
     q.foot(name,{z:stay,y:key(t,[[off,0],[1.4,3.6],[1.58+lag,0,'in']]),pitch:key(t,[[1.16,0],[off,34],[1.38,52],[1.58,0]])})
    }else q.foot(name,{z:t<1.2?-go:key(t,[[1.2,.6],[1.36,-3.6],[1.5,-3.8],[1.62,-3.8],[1.9,1.2],[1.98,1.2],[2.12,0]]),x:-s*key(t,[[1.2,0],[1.4,.5],[1.62,.5],[1.9,0]]),y:key(t,[[1.18,0],[1.35,6.4,'out'],[1.5,0,'in']]),pitch:key(t,[[1.16,0],[1.24,26],[1.38,-34],[1.5,0,'in'],[1.64,10],[1.86,0]])})
    q.foot(name,home)
   })
   for(const s of sides)q.move('shoulder_'+side(s),0,1.5*hold(t,.1,.4,1.1,1.24)+.9*hold(t,1.48,1.54,1.7,2),0)
   q.turn('neck',key(t,[[0,0],[.36,4],[1.18,6],[1.34,-6],[1.5,3],[1.7,0]]))
   level(q,.6*hold(t,0,.3,1.9,2.4),0);q.move('head',0,0,-1.2*hold(t,.1,.4,1.8,2.2))
   for(const s of sides)q.turn('ear_'+side(s),-24*hold(t,1.05,1.2,1.7,2.1))
   q.turn('jaw',22*hold(t,1.3,1.46,1.6,1.8))
   q.turn('tail_0',-12*hold(t,.2,.5,1.1,1.25)+16*hold(t,1.2,1.32,1.4,1.6),-10*wig);q.turn('tail_1',0,-18*wig)
  }else if(action==='ranged'){
   const lift=hold(t,.3,.8,1.36,1.66),cock=hold(t,1.0,1.24,1.31,1.4),hiss=hold(t,1.26,1.4,1.62,1.9),swipe=hold(t,1.34,1.46,1.54,1.76),kick=key(t,[[1.4,0],[1.52,1,'out'],[2.1,0]])
   // Three legs carry the weight, so the trunk leans away from the raised paw.
   q.move('body',-.8*lift,-.7*lift,.6*lift+1.3*kick);q.turn('body',-3*lift-3*kick,0,-3*lift)
   q.foot('left_0',{x:-.6*lift-2.3*swipe,y:3.8*lift+.5*cock,z:-5*lift-.4*cock-1.4*swipe,pitch:44*lift-56*cock-30*swipe})
   q.turn('shoulder_left',-6*lift);q.move('shoulder_left',.4*lift,.6*lift,0)
   level(q,.9,.8)
   q.move('head',0,-.3*hiss,-.6*lift+.8*kick);q.turn('head',-3*hiss-5*kick,0,3*lift)
   q.turn('jaw',34*hiss)
   // The cheek fur swings out of the way of the raised paw.
   q.turn('ruff_left',0,0,-10*lift);q.turn('fork_left',0,0,-20*lift)
   for(const s of sides){q.turn('ear_'+side(s),-34*hold(t,.7,1.3,1.6,2.2),0,s*8*hiss);q.turn('ruff_'+side(s),0,s*8*hiss,s*7*hold(t,.9,1.38,1.6,2.2))}
   // The tail lashes while it charges and once more when the anger fades.
   q.turn('tail_0',8*hiss,5*(beat(t,2,.24)-beat(t,2.34,.24)));q.turn('tail_1',0,16*(beat(t,.7,.2)-beat(t,1.05,.2))+18*(beat(t,2.06,.24)-beat(t,2.4,.24)))
  }else if(action==='hit'){
   const k=key(t,[[0,0],[.1,1,'out'],[.2,.7],[.44,0]])
   // The back arches: chest and hips dip while the waist rises.
   q.move('body',0,.9*k,.9*k);q.turn('chest',9*k,4*k,0);q.turn('hips',-11*k)
   q.turn('neck',-6*k);q.turn('head',-5*k,9*k,6*k);q.move('head',0,.3*k,-.6*k);q.turn('jaw',16*k)
   for(const s of sides)q.turn('ear_'+side(s),-42*k,0,s*12*k)
   q.turn('tail_0',22*k)
  }else if(action==='summon'){
   // A curled ball that rises, unfolds and shakes the dust off, from the head to the hips.
   const k=1-smooth((t-.46)/.42),shake=at=>t>at&&t<at+.3?sin(tau*(t-at)/.15)*hold(t,at,at+.07,at+.18,at+.3):0
   const a=shake(.84),b=shake(.89)
   q.move('body',0,-4*k,0);q.turn('chest',8*k);q.turn('hips',-10*k)
   each(q,(name,s,i)=>q.foot(name,{z:(i?-1.6:1)*k}))
   q.turn('neck',4*k);q.turn('head',6*k,0,-8*a);q.move('head',0,0,-1*k)
   for(const s of sides)q.turn('ear_'+side(s),-46*k)
   q.turn('body',0,0,4*b);q.turn('hips',0,0,-6*b);q.turn('tail_0',-24*k);q.turn('tail_1',0,14*b,0)
  }else if(action==='death'){
   const front=smooth((t-.05)/.3),roll=smooth((t-.3)/.5),ease=smooth((t-.62)/.36),over=sin(PI*roll)
   // Down on the forelegs first, then over onto the right side, and the legs stretch out.
   const high=12-3.2*front-2.4*roll+1.6*over,tilt=86*roll*PI/180
   q.move('body',-2*roll,high-12,0);q.turn('body',8*front*(1-roll),0,-86*roll)
   each(q,(name,s,i)=>{
    // While the trunk turns over, each leg folds just far enough to pass above the floor.
    const fold=clamp(12-(high-(s>0?-1.2:6.2-1.2*roll)*sin(tilt))/max(.05,cos(tilt)),0,7)
    q.foot(name,{hang:smooth((t-.1)/.25),x:s>0?-.6*roll:1.2*roll+(i?0:.5*over),y:fold-(i?0:1.2)*ease+(i?.2:1.5)*front*(1-roll),z:(i?2:-1.6)*ease+(s>0?(i?-3*roll:0):(i?0:3.4*ease-4.7*over)),pitch:(i?24:28)*ease})
   })
   q.turn('head',4*front*(1-roll),0,7*roll);q.move('head',1.2*roll,0,-1.6*roll)
   // The lower foreleg reaches ahead of the chest while the trunk comes down.
   // The fur on the lower side folds back flat beneath the cheek.
   q.turn('ruff_right',0,84*roll,0);q.turn('fork_right',-20*over,10*roll,-62*roll);q.turn('ruff_left',0,0,-8*roll)
   q.turn('ear_right',-24*roll,0,18*roll);q.turn('ear_left',-30*roll)
   q.turn('tail_0',-20*roll)
  }
 }
}
