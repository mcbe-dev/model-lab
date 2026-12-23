// Lantern Kit: a fox cub in a basalt coat. Mask, bib and ear lining are matte violet, the brush ends in an ember.
import {side,sides,wave,hold,beat,step,gaits,smooth} from './kit.mjs'
import {rock,gem,ivory,violet,patch} from './paints.mjs'
import {rotation,linear,mul,add,euler} from './matrix.mjs'
// Length 0 to 2 of the lock of hair that covers column n. Two columns make a lock.
const lock=(n,seed)=>Math.floor(patch(n,0,seed)*3)
// Coat: a lit ridge, a pale saddle that ends in locks, a darker flank and a violet hem.
const hide=(seed,saddle=1,hem=0)=>f=>{
 const n=patch(f.around,Math.floor((f.y+lock(f.around,seed+1))/3),seed+3)
 if(f.face==='top')return rock[Math.abs(f.i-(f.W-1)/2)<1?6:f.noise(seed)>.45?5:4]
 if(f.face==='bottom')return hem?violet[f.noise(seed)>.5?2:1]:rock[f.noise(seed)>.5?3:2]
 const up=f.h-1-f.y,tip=lock(f.around,seed)
 if(hem&&up<hem+(tip>1))return violet[up?3:1]
 if(f.y===0)return rock[6]
 if(f.y<saddle+tip)return rock[n>.5?6:5]
 return rock[!hem&&up===0?3:n>.5?5:4]
}
// Violet fur runs down from a shaded root to lit tips.
const tuft=seed=>f=>{
 const up=f.h-1-f.y,tip=lock(f.around,seed)
 if(f.face==='top')return violet[f.noise(seed)>.5?3:2]
 if(f.face==='bottom')return violet[f.y*2<f.h?2:1]
 return violet[up===0?4:f.y<1+tip?1:f.y===1+tip?2:3]
}
// A length of the brush. Locks run towards the tip and end in the colors of the next length.
const length=(ramp,next,seed,reach=1)=>f=>{
 const across=f.side<4&&f.side%2===0?f.j:f.i,out=f.D-1-f.k,tip=lock(across+f.side*3,seed)
 if(f.face==='front')return ramp[f.edge?1:2]
 if(f.face==='back')return next[f.edge?2:0]
 if(out<reach+tip)return next[f.face==='bottom'?0:out?1:2]
 const n=patch(across+f.side*3,Math.floor((f.k+tip)/3),seed+1)
 const lit=f.face==='top'||f.side<4&&f.j===0?2:f.face==='bottom'||f.j===f.H-1?0:1
 return ramp[lit+(n>.5?1:0)]
}
const dusk=rock.slice(3),plum=[violet[0],violet[1],violet[3],violet[4]]
const paints={
 kit_chest:hide(11,2,1),kit_waist:hide(14,1,1),kit_hips:hide(17,2),kit_neck:hide(21,1),kit_thigh:hide(23,1),
 kit_skull:hide(27,1),kit_mane:hide(29,1),
 kit_crown:f=>f.face==='top'?Math.abs(f.i-(f.W-1)/2)<=1&&f.k<f.D-2?violet[f.i===(f.W-1)/2?3:1]:rock[f.noise(4)>.5?5:4]:rock[f.y?4:6],
 kit_brow:f=>f.face==='top'?rock[f.noise(6)>.5?5:4]:f.face==='bottom'?rock[f.i%3?2:1]:rock[f.y===0?6:4],
 kit_cheek:f=>{
  if(f.side>=4)return f.face==='top'?rock[f.k%2?4:5]:violet[f.k%2?1:2]
  const y=f.y-3-lock(f.around,8)
  if(y<0)return rock[f.y===0?6:f.x===0?5:4]
  return violet[y===0?1:f.y===f.h-1?4:y===1?2:3]
 },
 kit_jowl:tuft(12),kit_ruff:tuft(9),kit_ruff_tip:f=>violet[f.side>=4||f.y?4:3],kit_bib:tuft(13),
 kit_muzzle:f=>f.face==='top'?violet[Math.abs(f.i-(f.W-1)/2)<1?4:3]:f.face==='bottom'?violet[(f.i+f.k)%3?1:0]:violet[f.y===0?4:f.y===f.h-1?1:3],
 kit_jaw:f=>f.side<4?violet[1]:violet[f.edge?0:1],
 kit_nose:f=>rock[f.face==='top'?5:f.y===0&&f.x===0?4:1],
 kit_ear:f=>f.side>=4?rock[5]:f.side%2?rock[f.y<2?6:f.x===0?5:4]:rock[f.y<2?6:f.x===0?5:3],
 kit_lining:f=>f.face==='front'?violet[f.w<4?2:Math.min(f.x,f.w-1-f.x)===0?3:f.y<4?2:1]:rock[f.y%3?4:3],
 kit_tip:f=>ivory[f.face==='top'?5:f.y===0?4:3],
 kit_sock:f=>f.side>=4?rock[3]:rock[f.y<1+lock(f.around,31)?5:f.noise(32)>.6?4:3],
 kit_paw:f=>f.face==='top'?rock[f.k===0?6:5]:f.face==='bottom'?rock[f.k%2]:f.y===0?rock[5]:rock[f.face==='front'&&f.x===1?0:3],
 kit_brush_root:length(dusk,dusk,41),kit_brush:length(dusk,dusk,43),kit_brush_end:length(dusk,[violet[0],violet[1],violet[1]],47,2),
 kit_flame:length(plum,[violet[1],violet[3],violet[4]],51),kit_flame_end:length(plum,[gem[0],gem[2],violet[4]],53),
 // The flame burns brightest in its core and at the crown.
 kit_ember:f=>gem[f.face==='top'?f.edge?7:6:f.face==='bottom'?2:Math.max(3,(f.h>3?[6,5,4,2]:[7,5,4])[f.y]+(f.w>2&&f.x===1?1:0)-(f.w===2&&f.x===1?1:0))]
}
// Opens a turned frame at a joint. Boxes in it are given by their center.
const frame=(bone,at,angles)=>{
 const m=rotation(angles)
 return (x,y,z,w,h,d,paint,turn=[0,0,0])=>{
  const c=add(at,linear(m,[x,y,z]))
  bone(c[0],c[1]-h/2,c[2],w,h,d,paint,euler(mul(m,rotation(turn))))
 }
}
const brush=['tail_0','tail_1','tail_2','tail_3']
const ears=(q,back,out=0)=>{for(const s of sides)q.turn('ear_'+side(s),-back,0,s*out)}
const every=(q,fn)=>{for(const n in q.legs)q.foot(n,fn(n.endsWith('0'),n.startsWith('left')?1:-1))}
// Lying on the belly: front paws forward, haunches folded, chin and brush on the floor.
function lie(q,k,late=k){
 q.move('body',0,-5.7*k,0)
 q.turn('body',-2*k,0,2*k)
 q.turn('hips',-3*k,0,2*k)
 q.turn('neck',6*k,0,0)
 q.turn('head',7*k,0,-7*k)
 every(q,(front,s)=>front?{z:-1.5*k,x:s*2.1*k}:{z:1.4*k,x:s*2*k})
 ears(q,30*k,14*k)
 q.turn('tail_0',-3*late,6*late,0)
 q.turn('tail_1',-10*late,10*late,0)
 q.turn('tail_2',-22*late,16*late,0)
 q.turn('tail_3',-22*late,14*late,0)
}
const clips={
 idle(q,t,u){
  const {move,turn,key}=q,breath=wave(u,0,2)
  move('body',.3*wave(u,.02),-.25+.2*wave(u,.75,2),0)
  turn('body',.7*breath,0,1.1*wave(u,.02))
  turn('hips',-.6*breath,1.4*wave(u,.1),0)
  // It listens to its left, tilts the head and turns back with a sniff.
  turn('neck',-1.5*breath,.4*key([[0,0],[.7,-16],[1.6,-16],[2.2,8],[3,8],[3.7,0]]),0)
  turn('head',key([[0,0],[2.4,0],[2.55,-4],[2.7,1],[2.82,-3],[3.1,0],[4,0]]),.5*key([[0,0],[.7,-16],[1.6,-16],[2.2,8],[3,8],[3.7,0]]),key([[0,0],[.9,0],[1.15,9.5,'out'],[1.7,9.5],[2.1,-3],[3,-3],[3.6,0]]))
  turn('jaw',5*beat(t,2.62,.16),0,0)
  turn('ear_left',0,0,12*beat(t,1.3,.12)+8*beat(t,1.52,.1))
  turn('ear_right',-10*beat(t,3.2,.16),0,-10*beat(t,.45,.14))
  q.chain(brush,1,{amp:5,grow:1.25,lag:.09})
  q.chain(brush,0,{amp:1.6,grow:1.3,lag:.08,cycles:2})
  turn('tail_3',9*beat(t,1.9,.6),0,0)
 },
 walk(q,t,u){
  const {move,turn,foot}=q
  for(const n in gaits.trot)foot(n,step(u,{at:gaits.trot[n],duty:.54,stride:5,lift:2,roll:18}))
  // An elastic back: it dips on every diagonal contact and the hips counter the shoulders.
  move('body',0,-.25+.4*wave(u,.02,2),0)
  turn('body',1.1*wave(u,.2,2),2.6*wave(u,.1),2*wave(u))
  turn('hips',-1.2*wave(u,.15,2),-4.5*wave(u,.1),-2.6*wave(u,.04))
  turn('neck',-1.6*wave(u,.12,2),-1.6*wave(u,.1),-.8*wave(u))
  turn('head',.8*wave(u,.05,2),-1*wave(u,.1),-1.2*wave(u))
  q.chain(brush,1,{amp:5.5,grow:1.2,lag:.1,phase:.55})
  q.chain(brush,0,{amp:1.6,grow:1.2,lag:.1,cycles:2,phase:.2})
 },
 run(q,t,u){
  const {move,turn,foot}=q
  for(const n in gaits.bound){
   const front=n.endsWith('0'),s=n.startsWith('left')?1:-1
   foot(n,step(u,{at:gaits.bound[n],duty:.32,stride:4.7,lift:3,roll:26}))
   foot(n,front?{z:-1.5,x:-s*.4}:{z:2.6,x:s*1.7})
  }
  // The back folds while the hind feet reach under it and stretches as they push off.
  const fold=wave(u,.32)
  move('body',0,.6*wave(u,-.02,2)+.6*wave(u,.62)+0,.5*wave(u,.1))
  turn('body',-6.5*wave(u,.02),0,0)
  turn('hips',-10*fold,0,0)
  turn('neck',4+5*wave(u,.02),0,0)
  turn('head',-4+2.5*wave(u,.08),0,0)
  ears(q,22+4*wave(u,.2),-2)
  turn('tail_0',9+6*wave(u,.2),0,0)
  turn('tail_1',-10+7*wave(u,.1),-8,0)
  turn('tail_2',-18+8*wave(u,0),-10,0)
  turn('tail_3',-20+9*wave(u,-.1),-10,0)
 },
 jump(q,t){
  // Stretched off the ground, then tucked and held while it falls.
  const {turn,key}=q,up=smooth(t/.1),tuck=smooth((t-.12)/.24)
  turn('body',-13*up+17*tuck,0,0)
  turn('hips',7*up-15*tuck,0,0)
  turn('neck',6*up-9*tuck,0,0)
  turn('head',3*up-4*tuck,0,0)
  every(q,front=>({hang:up,z:(front?-2.6:3)*up+(front?1.4:-4)*tuck,y:(front?1:2)*up+(front?2:.6)*tuck,pitch:(front?-12:34)*up+(front?30:-14)*tuck}))
  ears(q,key([[0,0],[.1,22],[.4,-6]]))
  turn('tail_0',-2*up+8*tuck,0,0)
  turn('tail_1',-10*up+8*tuck,0,0)
  turn('tail_2',-12*up+6*tuck,0,0)
 },
 attack(q,t){
  const {move,turn,key}=q
  // Coiled on the haunches, a high pounce onto both front paws, then a spring back.
  const coil=key([[0,0],[.5,1],[.98,1.12],[1.14,0,'in'],[2.5,0]])
  const land=key([[1.44,0],[1.54,1,'out'],[1.68,.85],[1.95,0]])
  const lash=coil*wave(t/2.5,0,5)
  const forth=key([[0,0],[1.04,0],[1.5,1,'linear'],[1.76,1],[2.16,0,'linear'],[2.5,0]])
  const high=key([[1.04,0],[1.27,1,'out'],[1.5,0,'in'],[1.78,0],[1.97,.42,'out'],[2.16,0,'in']])
  q.drift(0,7.5*high,-10*forth)
  move('body',0,-2*coil-1.7*land,1.7*coil-.6*land)
  turn('body',5*coil+key([[.98,0],[1.16,-22],[1.3,-10],[1.5,10],[1.7,7],[1.95,-6],[2.2,3],[2.5,0]]),0,0)
  turn('hips',-15*coil+key([[.98,0],[1.18,10],[1.5,5],[1.64,-6],[1.9,-8],[2.2,-3],[2.5,0]]),1.5*lash,0)
  turn('neck',-7*coil+key([[.98,0],[1.18,9],[1.5,1],[1.75,-2],[2.1,2],[2.5,0]]),0,0)
  turn('head',2*coil+key([[.98,0],[1.18,6],[1.5,0],[1.75,-3],[2.5,0]]),0,-3*lash)
  turn('jaw',key([[1.06,0],[1.28,20],[1.44,18],[1.52,0,'in']]),0,0)
  every(q,(front,s)=>{
   const air=front?hold(t,1.04,1.14,1.38,1.5):hold(t,1.08,1.2,1.5,1.6),back=hold(t,1.82,1.9,2.08,2.16)
   return front?{hang:.8*air,z:-2.4*air,y:1.2*air,pitch:-16*air+14*back,x:s*.4*land}
    :{hang:.8*air,z:3*air-1*back,y:.9*air+.8*back,pitch:36*air+12*back}
  })
  ears(q,24*coil+key([[.98,0],[1.2,24],[1.42,22],[1.6,-6],[1.8,4],[2.1,14],[2.5,0]]),7*coil)
  // The brush trails the leap and whips over only after the paws are down.
  turn('tail_0',key([[0,0],[.5,5],[.98,5],[1.2,9],[1.5,-9],[1.74,13],[2,5],[2.5,0]]),9*lash,0)
  turn('tail_1',key([[0,0],[.5,-4],[.98,-4],[1.24,-9],[1.5,-9],[1.8,9],[2.1,3],[2.5,0]]),7*coil*wave(t/2.5,-.12,5),0)
  turn('tail_2',key([[.98,0],[1.28,-10],[1.54,-9],[1.86,8],[2.2,2],[2.5,0]]),9*coil*wave(t/2.5,-.24,5),0)
  turn('tail_3',key([[.98,0],[1.32,-9],[1.58,-8],[1.92,8],[2.3,0]]),11*coil*wave(t/2.5,-.36,5),0)
 },
 ranged(q,t){
  const {move,turn,key}=q
  // It sits back while the brush curls up behind it, then everything snaps forward at the release.
  const sit=key([[0,0],[.85,1],[1.32,1.06],[1.46,-.35,'in'],[1.75,-.2],[2.4,0]])
  const kick=key([[1.38,0],[1.5,1,'out'],[1.75,.5],[2.3,0]]),hum=hold(t,.7,1.1,1.3,1.4)*wave(t*9)
  move('body',0,-.7*sit-.4*kick,.9*sit+1.1*kick)
  turn('body',-3*sit-4*kick,0,0)
  turn('hips',-13*sit+3*kick,0,0)
  turn('neck',5*sit-7*kick,0,0)
  turn('head',-2*sit-4*kick,0,.5*hum)
  turn('jaw',12*kick,0,0)
  ears(q,-8*sit+26*kick,3*sit)
  const curl=key([[0,0],[.9,1],[1.34,1.06],[1.62,-.5],[1.95,-.12],[2.5,0]])
  turn('tail_0',14*curl,4*sit,0)
  turn('tail_1',12*curl,3*sit+.7*hum,0)
  turn('tail_2',12*curl,.9*hum,0)
  turn('tail_3',12*curl,1.1*hum,0)
 },
 hit(q){
  const {move,turn,key}=q
  const k=key([[0,0],[.1,1,'out'],[.32,-.2],[.5,0]]),late=key([[0,0],[.06,0],[.17,1,'out'],[.38,-.15],[.5,0]])
  move('body',0,-.5*k,1.5*k)
  turn('body',-4*k,0,3*k)
  turn('hips',-4*late,-3*k,0)
  turn('neck',-5*k,3*k,0)
  turn('head',-4*late,3*late,-6*k)
  turn('jaw',12*k,0,0)
  ears(q,26*k,6*k)
  turn('tail_0',-7*k,0,0);turn('tail_1',-6*late,-5*late,0);turn('tail_2',-6*late,-6*late,0)
 },
 death(q,t){
  const {turn,key}=q
  // Hind legs first, then the chest, the chin and last the brush.
  const k=key([[0,0],[.16,-.1],[.62,1,'in'],[.74,.93],[.86,1]])
  lie(q,k,key([[0,0],[.3,0],[.82,1.04,'in'],[.95,.94],[1.08,1]]))
  turn('hips',-9*beat(t,.42,.3),0,0)
  turn('neck',-9*beat(t,.4,.34),0,0)
  turn('head',key([[0,0],[.2,-6],[.5,-6],[.8,2],[.95,0]]),0,0)
 },
 summon(q,t){
  const {move,turn,key}=q
  // It pops out of the rift, lands on all fours and shakes its ears.
  const k=key([[0,1],[.36,1],[.86,0]]),air=hold(t,.45,.72,.88,1),land=key([[.94,0],[1.03,1,'out'],[1.2,0]])
  lie(q,k)
  q.drift(0,2.8*key([[.5,0],[.84,1,'out'],[1,0,'in']]),0)
  move('body',0,-1.2*land,0)
  turn('body',-6*air+3*land,0,0)
  turn('hips',5*air-4*land,0,0)
  every(q,front=>({hang:.7*air,z:(front?-1:1)*air,pitch:(front?6:20)*air}))
  const shake=hold(t,.98,1.03,1.1,1.2)*wave((t-.98)*8)
  turn('head',2*land,0,6*shake)
  ears(q,18*air-8*land,5*shake)
  turn('tail_1',-8*air+5*land,0,0);turn('tail_2',-9*air+6*land,0,0)
 }
}
export default {
 id:'lantern_kit',center:14.5,span:43,icon:[15.6,.42,.2,45],paints,
 description:'An obsidian fox with a blade-like ruff. A violet ember burns at the tip of its brush.',
 attack:'The kit leans back, lashes its brush and pounces with both front paws.',
 props:{friend:true,airborne:false,collision:{width:.82,height:1.26},movement:'Diagonal steps turn into a gallop. The tail swings wide to balance the landing.'},
 lengths:{walk:.7,run:.45},
 build(part){
  const b=part('body',null,[0,12,-4])
  b(0,8.5,-5,7,7,8,'kit_chest')
  b(0,10.25,1.5,6,5,7,'kit_waist')
  b(0,10,-9.25,6,5,2,'kit_bib',[-14,0,0])
  b(0,6.5,-8,4,5,2,'kit_bib',[-22,0,0])
  const r=part('hips','body',[0,13.5,1.5])
  r(0,9.75,5,7,6,6,'kit_hips')
  const n=part('neck','body',[0,13,-4.5])
  n(0,12,-3.5,6,6,8,'kit_neck',[-30,0,0])
  const h=part('head','neck',[0,14.5,-7.5])
  h(0,11.5,-10,12,11,8,'kit_skull')
  h(0,13,-5.25,9,8,2,'kit_skull')
  h(0,21.9,-9.5,9,2,7,'kit_crown')
  h(0,12,-14,10,10,1,'iris')
  h(0,8.3,-15.25,6,4,4,'kit_muzzle')
  h(0,8.5,-18.5,4,3,5,'kit_muzzle',[5,0,0])
  h(0,9.9,-21.1,2,2,1,'kit_nose')
  const j=part('jaw','head',[0,8.6,-14])
  j(0,7.6,-17,3,1,6,'kit_jaw')
  for(const s of sides){
   h(s*3.4,21.5,-14.1,7,2,3,'kit_brow',[8,0,s*-9])
   h(s*6.7,11.3,-13.9,3,10,4,'kit_cheek',[-7,0,s*-11])
   h(s*4,8.2,-14.4,6,3,4,'kit_jowl',[0,0,s*-42])
   for(const [x,y,z,flare,sweep] of [[7.2,15,-12,52,26],[6,12,-12.25,24,16]]){
    const f=frame(h,[s*x,y,z],[sweep,0,s*-flare])
    f(0,-1.75,0,5,4,2,'kit_ruff')
    f(s*.4,-4.25,.3,3,3,2,'kit_ruff')
    f(s*.4,-5.75,.3,2,2,1,'kit_ruff_tip')
   }
   const at=[s*5.2,22,-9.2],e=part('ear_'+side(s),'head',at),f=frame(e,at,[-13,s*-14,s*9])
   f(s*-2.1,4.2,0,2,9,2,'kit_ear',[0,0,s*19])
   f(s*2.1,3.9,0,2,8,2,'kit_ear',[0,0,s*-19])
   f(0,1.9,1.3,3,4,2,'kit_ear')
   f(0,2.7,.2,4,5,1,'kit_lining')
   f(0,6,.2,2,3,1,'kit_lining')
   f(0,8.4,0,2,2,2,'kit_tip')
  }
  let at=[0,12.5,6.5],up='hips'
  const brush=[
   [[3.5,-22,8,4,4,'kit_brush_root']],
   [[3,-8,24,6,6,'kit_brush'],[3,10,40,8,8,'kit_brush']],
   [[3.5,30,54,9,9,'kit_brush'],[3.5,50,64,8,8,'kit_brush_end']],
   [[3,68,70,7,7,'kit_flame'],[2.5,80,72,5,5,'kit_flame_end']]
  ]
  for(const [i,list] of brush.entries()){
   const k=part('tail_'+i,up,at)
   for(const [len,rise,out,w,t,paint] of list){
    const f=frame(k,at,[rise,out,0]),L=Math.round(len)+2
    if(w>6){f(0,0,len/2,w,t-2,L,paint);f(0,0,len/2,w-2,t,L-1,paint)}
    else f(0,0,len/2,w,t,L,paint)
    at=add(at,linear(rotation([rise,out,0]),[0,0,len]))
   }
   if(i===3){
    const f=frame(k,at,[-6,0,-8])
    f(0,1.5,0,3,4,3,'kit_ember')
    f(.25,4.25,.25,2,3,2,'kit_ember',[0,38,0])
    f(1.6,2.25,-.5,1,3,1,'kit_ember',[0,0,20])
   }
   up='tail_'+i
  }
  for(const s of sides){
   const n=side(s)+'_0',x=s*2.6
   part('thigh_'+n,'body',[x,11.5,-5.5])(s*2.9,6.5,-4.4,3,5,4,'kit_thigh')
   part('shin_'+n,'thigh_'+n,[x,7.4,-3.4])(x,1.5,-5.4,2,7,2,'kit_sock')
   part('paw_'+n,'shin_'+n,[x,2.2,-5.6])(x,0,-6,3,2,4,'kit_paw')
  }
  for(const s of sides){
   const n=side(s)+'_1',x=s*2.8
   part('thigh_'+n,'hips',[x,12.5,4])(s*3.2,7.5,3.4,3,6,5,'kit_thigh')
   part('shin_'+n,'thigh_'+n,[x,8,1.9])(x,3.4,3.8,2,6,2,'kit_sock',[42,0,0])
   const p=part('paw_'+n,'shin_'+n,[x,4,5.6])
   p(x,1.2,5.6,2,4,2,'kit_sock')
   p(x,0,4.4,3,2,4,'kit_paw')
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>{const n=side(s)+'_'+i;return [n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'paw_'+n,bend:i?-1:1}]}))),
 // The shoulders slide under the root of the neck, behind the ruff.
 touch:[['neck','thigh_']],
 follow:[
  {bone:'ear_left',hz:3.5,damp:.3,limit:20},
  {bone:'ear_right',hz:3,damp:.28,limit:20},
  {bone:'tail_1',hz:2.4,damp:.36,limit:14,gain:.6},
  {bone:'tail_2',hz:2,damp:.34,limit:16,gain:.6},
  {bone:'tail_3',hz:1.7,damp:.3,limit:20,gain:.7}
 ],
 pose:q=>clips[q.action](q,q.t,q.u)
}
