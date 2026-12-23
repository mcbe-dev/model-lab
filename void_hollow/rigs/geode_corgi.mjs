import {sides,side,key,hold,beat,wave,smooth,mix,clamp,step,gaits,tau} from './kit.mjs'
import {fur,patch,rock as R,violet as V,gem as G,ivory as I,pupil} from './paints.mjs'
import {rotation,linear,mul,euler} from './matrix.mjs'
const {sin,cos,asin,PI,floor,abs,min,max}=Math
const paws=['left_0','right_0','left_1','right_1']
// Materials: a matte violet coat, smoky basalt fur for the corgi's white parts, and rough crust.
const smoke=fur([R[2],R[4],R[5],R[6]],{seed:9})
// The coat: quiet locks that fall back and down, lit along the upper edge, deeper toward the belly.
const pelt=f=>{
 if(f.face==='bottom')return V[f.noise(4)>.6?1:0]
 if(f.face==='top')return V[f.edge===0?min(f.W,f.D)<3&&f.i%4===2?3:4:f.noise(4,3)>.7?2:3]
 if(f.y===0)return V[4]
 const run=f.side%2?f.around:f.k+f.W-floor(f.y/2),n=patch(floor(run/2),floor((f.y+patch(floor(run/2),0,4,1)*3)/4),8,1)
 return V[clamp((f.y<f.h*.55?3:2)-(n<.2?1:0)+(n>.86&&f.y<4?1:0),1,4)]
}
// The bib is calm: one smoky tone in broad locks, lit along the top and broken only at the hem.
const bib=(seed=9,tone=4)=>f=>{
 if(f.face==='bottom')return R[f.noise(seed)>.6?2:1]
 if(f.face==='top')return R[f.edge===0?6:5]
 const lock=floor(f.around/3),c=f.around%3,drop=floor(patch(lock,0,seed,1)*3),hem=f.h-1-f.y
 if(f.y===0)return R[6]
 if(hem===0)return R[c===2?1:2]
 if(hem===1&&c===2)return R[2]
 if(c===0&&f.y<=2+drop)return R[tone+1]
 return R[c===2&&f.y>2+drop?tone-1:tone]
}
const rough=(f,seed=0)=>{
 const n=f.noise(11+seed),m=f.noise(5+seed,3)
 if(f.face==='bottom')return R[n>.5?1:2]
 if(f.side<4&&f.y===0)return R[n>.3?6:5]
 if(f.side<4&&f.y===f.h-1&&f.h>2)return R[1]
 return R[n>.78?5:n<.16?1:m>.5?4:3]
}
// A crust slab is stone outside and lined with crystal inside, with the pale violet band of a cut geode.
const lip=inner=>f=>{
 const deep=f.noise(3)
 if(f.face===inner)return f.y===0?V[4]:f.y===1?V[2]:G[deep>.7?2:deep>.3?1:0]
 if(f.face==='top')return (inner==='right')===(f.i<f.W/2)?V[deep>.4?4:3]:R[deep>.4?6:5]
 return rough(f)
}
// Crystals are dim at the root and burn at the tip. One long highlight runs down a facet.
const shard=f=>{
 if(f.face==='top')return G[f.edge===0?5:7]
 if(f.face==='bottom')return G[(f.x+f.y)%2]
 const k=f.y/f.h,x=f.x
 return G[clamp((k<.2?5:k<.45?4:k<.75?3:2)+(x===0?1:x===f.w-1&&f.w>1?-2:0)+(x===0&&k<.4?1:0),0,7)]
}
const hem=[1,2,2,1,1,2,3,2,1,1,2,3,2,1]
const paints={
 corgi_barrel:f=>f.face==='bottom'||f.side<4&&f.y>=f.h-1-hem[f.k%14]%2?smoke(f):pelt(f),
 corgi_flank:f=>{
  const from=f.h-hem[(f.side%2?f.i:f.k)%14]
  return f.face==='bottom'?smoke(f):f.side<4&&f.y>=from?R[f.y===from?5:3]:pelt(f)
 },
 corgi_chest:f=>{
  const from=f.h-1-hem[(f.k+3)%14]
  return f.side===1||f.face==='bottom'?bib(5)(f):f.side<4&&(f.y>=from||f.k<hem[f.y]-1)?R[f.y===from?5:4]:pelt(f)
 },
 corgi_smoke:smoke,
 corgi_bib:bib(9),
 corgi_ruff:bib(4),
 corgi_pelt:pelt,
 corgi_rump:f=>f.face==='bottom'||f.side===3&&f.y>3?smoke(f):pelt(f),
 corgi_haunch:f=>{
  if(f.face==='bottom'||f.side===3&&f.y>2)return smoke(f)
  if(f.side===0||f.side===2){
   const d=f.k+f.y
   if(d>9)return R[d===10?6:d===11?5:4]
   if(f.k===0&&f.y>0)return V[1]
   if(f.k===1&&f.y>0&&f.y<4)return V[4]
  }
  return pelt(f)
 },
 corgi_head:f=>{
  if(f.side===1)return f.y<1?V[2]:R[f.noise(2)>.5?1:2]
  if(f.face==='bottom')return R[f.noise(2)>.5?2:3]
  if((f.side===0||f.side===2)&&f.y>4+floor(f.k/2))return smoke(f)
  return pelt(f)
 },
 corgi_crown:f=>{const d=abs(f.i-4.5),w=2-f.k*.3;return f.face==='top'&&d<w-.6?I[d<1&&f.k<3?1:0]:pelt(f)},
 corgi_brow:f=>f.face==='bottom'?R[f.x%2+1]:f.side===1?V[f.y===0?4:f.x%3===1?2:3]:f.face==='top'?V[f.k===0||f.edge===0?4:3]:pelt(f),
 corgi_blaze:f=>f.face==='bottom'?I[0]:f.i===1?I[f.face==='top'&&f.k<2?2:1]:I[f.side%2===0&&f.side<4?0:f.face==='top'?1:0],
 corgi_cheek:f=>R[f.face==='top'?f.edge===0?6:5:f.face==='bottom'?f.edge===0?2:3:f.y===0?6:f.y===1?5:4],
 corgi_jowl:f=>{
  const from=2+(f.side%2?f.i:(f.k+1)>>1)%3
  return f.side<4&&f.y<from?pelt(f):f.side<4&&f.y===from?R[6]:bib(3,5)(f)
 },
 // The muzzle is mauve and light violet, so the true ivory stays at the ear tips.
 corgi_muzzle:f=>{
  const mid=abs(f.i-2.5)
  if(f.face==='top')return mid<1?V[4]:mid<2?V[f.k<4?4:3]:f.k===0?V[3]:I[1]
  if(f.face==='bottom')return R[f.edge===0?1:0]
  if(f.y===2)return f.side===1||f.k<4?R[1]:I[0]
  return f.y===0?V[f.side===1?4:3]:I[f.side!==1&&(f.k===1||f.k===3)?0:1]
 },
 corgi_snout:f=>f.face==='bottom'?R[1]:f.face==='top'?V[f.i===0||f.i===3?3:4]:f.y===0?V[f.side===1?4:3]:I[f.side===1&&(f.x===1||f.x===2)?0:1],
 corgi_nose:f=>f.face==='front'?f.y===0?R[f.x===0?6:f.x===1?4:1]:pupil:f.face==='top'?R[f.k===0&&f.i<2?6:2]:f.y===0?R[1]:pupil,
 corgi_jaw:f=>f.face==='top'?V[f.edge===0?0:1]:f.face==='bottom'?R[f.noise(2)>.5?3:4]:f.y===0?R[1]:I[f.side===1?1:f.k%2?0:1],
 corgi_tongue:f=>V[f.edge===0&&f.w>2?3:f.y===0?3:4],
 // A wide violet shell inside a thin basalt rim, dark only where it runs into the skull.
 corgi_ear:f=>{
  const e=min(f.x,f.w-1-f.x)
  if(f.side===1)return e===0?R[f.y<2?6:5]:f.y===f.h-1?V[1]:V[e===1&&f.y>0?3:4]
  if(f.side===3)return e===0?R[4]:V[f.y===0?3:f.y===f.h-1||e===1&&f.y>1?1:2]
  return R[f.face==='top'?f.edge===0&&f.x%4===3?5:6:f.face==='bottom'?f.x%3?2:1:f.y<2?5:4]
 },
 corgi_tip:f=>{
  const e=min(f.x,f.w-1-f.x)
  if(f.side===1)return e===0?R[6]:V[4]
  if(f.side===3)return e===0||f.y===0?R[4]:V[f.y===1?1:2]
  return R[f.face==='top'?6:f.y===0?5:4]
 },
 corgi_point:f=>f.side<4&&f.y>0?R[f.side===1?6:5]:I[f.face==='top'||f.side===1?3:2],
 corgi_leg:f=>f.side<4&&f.y<2?V[1+f.x%2]:R[f.face==='bottom'?1:f.x===0?4:f.y%2?3:2],
 corgi_paw:f=>{
  if(f.face==='bottom')return f.k===0||f.k===2||f.edge===0&&f.k!==1?R[1]:f.k===1?V[f.i%2?0:3]:V[f.k===3?3:2]
  if((f.side===1||f.face==='top'&&f.k===0)&&f.i%2)return R[f.y===1&&f.side===1?2:4]
  if(f.side<4)return R[f.y===0?6:4]
  return R[f.k<2?6:f.noise(2)>.5?5:4]
 },
 corgi_tail:pelt,
 corgi_tuft:f=>f.face==='bottom'?R[3+f.x%2]:f.face==='top'?R[f.edge===0?6:5]:R[f.y===0?6:f.y===f.h-1&&f.around%3===1?3:f.around%3===0?6:5],
 corgi_breech:bib(12,5),
 corgi_shingle:f=>R[f.face==='bottom'?2:f.face==='top'||f.y===0?f.noise(3)>.4?6:5:f.y===f.h-1?f.noise(8)>.5?3:2:f.noise(5)>.6?5:4],
 corgi_rock:rough,
 corgi_lip_left:lip('right'),
 corgi_lip_right:lip('left'),
 corgi_cap:f=>f.face==='top'?R[f.noise(1)>.5?6:5]:rough(f,4),
 corgi_bed:f=>{const n=f.noise(6);return f.face==='top'?G[n>.82?3:n>.55?2:n>.2?1:0]:G[f.x%2]},
 corgi_shard:shard
}
// A box that leans from its root. (x,y,z) is the middle of its lower end and up moves along the lean.
const rooted=put=>(x,y,z,w,h,d,paint,turn,up=0,spin=0)=>{
 const lean=rotation(turn),[a,b,c]=linear(lean,[0,up+h/2,0])
 put(x+a,y+b-h/2,z+c,w,h,d,paint,(spin?euler(mul(lean,rotation([0,spin,0]))):turn).map(v=>+v.toFixed(2)))
}
function build(part){
 const body=part('body',null,[0,6.5,2])
 body(0,3,2.5,10,7,13,'corgi_barrel')
 body(0,4,2,12,5,11,'corgi_flank')
 body(0,9.75,4,6,1,10,'corgi_bed')
 const chest=part('chest','body',[0,7,-2])
 chest(0,2.5,-4,11,8,6,'corgi_chest')
 chest(0,8,-4,8,4,5,'corgi_pelt')
 // The ruff puffs out under the chin and wraps the throat.
 const ruff=part('ruff','chest',[0,9,-5.5]),tuft=rooted(ruff)
 ruff(0,4.25,-7.75,8,5,3,'corgi_bib')
 ruff(0,2.75,-7.75,5,4,2,'corgi_bib',[-10,0,0])
 for(const s of sides)ruff(s*4.9,4,-6.9,3,5,3,'corgi_ruff',[0,-s*14,-s*12])
 const head=part('head','chest',[0,9.5,-5])
 head(0,6,-7.5,12,9,7,'corgi_head')
 head(0,14,-7,10,2,6,'corgi_crown')
 head(0,7.5,-4,9,6,2,'corgi_pelt')
 head(0,7,-11,8,8,1,'iris')
 head(0,14.75,-11.25,3,2,3,'corgi_blaze')
 for(const s of sides){
  head(s*5,7.5,-11.25,2,7,2,'corgi_temple_'+side(s))
  head(s*4.5,5.5,-11.25,3,3,3,'corgi_cheek')
  head(s*6.25,6,-8,2,6,5,'corgi_jowl',[0,0,-s*9])
  const brow=part('brow_'+side(s),'head',[s*1,15.5,-10.5])
  brow(s*3.6,14.5,-11.25,5,2,3,'corgi_brow',[0,0,s*9])
  const ear=part('ear_'+side(s),'head',[s*3.8,14.5,-7.5]),leaf=rooted(ear)
  leaf(s*4.1,13.75,-7.5,6,4,2,'corgi_ear',[-4,-s*10,s*17])
  leaf(s*4.1,13.75,-7.5,4,3,2,'corgi_tip',[-4,-s*10,s*17],3.75)
  leaf(s*4.1,13.75,-7.5,2,2,1,'corgi_point',[-4,-s*10,s*17],6.5)
 }
 head(0,4.5,-13.25,6,3,5,'corgi_muzzle')
 head(0,5,-15.75,4,2,2,'corgi_snout')
 head(0,5.75,-16.75,3,2,2,'corgi_nose')
 const jaw=part('jaw','head',[0,5,-11])
 jaw(0,3.25,-13,4,2,5,'corgi_jaw')
 const tongue=part('tongue','jaw',[.5,4.75,-14.5])
 tongue(.5,4.25,-15,2,1,3,'corgi_tongue')
 tongue(.5,3,-16,2,2,1,'corgi_tongue')
 // The crust: broken lips on both sides of the cleft and a rough course that grows into the coat.
 const rim={left:[[.8,3,4,16,6,10],[3,5,4,20,0,-4],[5.8,4,4,13,-4,5],[8.6,5,3,21,-6,-10]],right:[[1,4,4,18,6,-9],[3.4,4,4,12,2,6],[6,5,3,22,0,-4],[8.6,4,4,15,-8,12]]}
 const skirt={left:[[.5,3,4,38,0],[4.2,4,4,30,6]],right:[[1.5,4,5,33,-4],[5.4,3,3,40,5]]}
 for(const s of sides){
  const n=side(s),crust=part('crust_'+n,'body',[s*4.8,9.5,4]),slab=rooted(crust)
  for(const [z,h,d,lean,tip,turn] of rim[n])slab(s*3.9,9.25,z,2,h,d,'corgi_lip_'+n,[tip,turn,s*lean])
  for(const [z,h,d,lean,turn] of skirt[n])slab(s*5.5,7.75,z,2,h,d,'corgi_shingle',[0,turn,-s*lean])
 }
 const cap=rooted(body)
 cap(.3,9.25,-1.6,5,3,2,'corgi_cap',[10,4,3])
 cap(-.2,9.25,10,5,3,2,'corgi_cap',[-16,-4,-4])
 // Crystals: x, z, width, height, tip, then the lean forwards and aside.
 const bunch={a:[[-.2,3.1,3,9,2,-6,5],[1.6,1,2,5,1,7,17]],b:[[-1.8,1.3,2,7,1,4,-17],[-1.3,6.5,3,5,2,-16,-13]],c:[[1.8,5,2,6,1,-9,20],[.8,7.9,2,3,1,-14,8]]}
 for(const [n,list] of Object.entries(bunch)){
  const stone=rooted(part('crystal_'+n,'body',[list[0][0],9.5,list[0][1]]))
  for(const [x,z,w,h,tip,a,c] of list){
   stone(x,9,z,w,h,w,'corgi_shard',[a,0,c])
   if(tip)stone(x,9,z,w-1,tip,w-1,'corgi_shard',[a,0,c],h-.4,45)
  }
 }
 const rump=part('rump','body',[0,7,5])
 rump(0,3,8.5,10,7,4,'corgi_rump')
 for(const s of sides){
  rump(s*4.5,2.5,6.5,4,7,7,'corgi_haunch')
  rump(s*3.25,2.5,9.75,4,5,3,'corgi_breech',[0,s*8,-s*6])
 }
 const tail=part('tail','rump',[0,8.5,10.25]),stub=rooted(tail)
 stub(0,8.25,10,3,3,3,'corgi_tail',[-46,0,0])
 stub(0,8.25,10,4,3,3,'corgi_tuft',[-40,0,0],2.25)
 for(const s of sides)for(const i of [0,1]){
  const n=side(s)+'_'+i,x=s*(i?4:3.5),z=i?7.5:-3
  part('leg_'+n,i?'rump':'chest',[x,5,z])(x,1,z,3,4,3,'corgi_leg')
  part('foot_'+n,'leg_'+n,[x,1.5,z])(x,0,z-.75,5,2,5,'corgi_paw')
 }
}
for(const [n,inner] of [['left',0],['right',1]])paints['corgi_temple_'+n]=f=>{
 if(f.side===1)return f.x===inner?R[f.y===0?4:f.y>5?4:2]:f.y<5?V[f.y===0?4:3]:f.y===5?V[2]:R[6]
 return f.face==='bottom'?R[2]:f.y<5?pelt(f):R[f.y===5?6:5]
}
// ---------------------------------------------------------------- pose helpers
const deg=PI/180
// The trunk is three links. A clip says where the shoulders and the croup are, the barrel takes the
// slope between them. A positive arch rounds the back.
function trunk(q,{front=[0,0],rear=[0,0],z=0,arch=[0,0],sway=[0,0],roll=[0,0,0]}={}){
 const P=asin(clamp((rear[1]-front[1])/7,-.9,.9))/deg,Y=asin(clamp((rear[0]-front[0])/7,-.9,.9))/deg
 q.move('body',front[0]+4*sin(Y*deg),front[1]+4*sin(P*deg),z)
 q.turn('body',P,Y,roll[1])
 q.turn('chest',arch[0],sway[0],roll[0]-roll[1])
 q.turn('rump',-arch[1],-sway[1],roll[2]-roll[1])
 return [P+arch[0],Y+sway[0],roll[0]]
}
// Point the face in the world, whatever the chest does.
const gaze=(q,chest,[x=0,y=0,z=0]=[])=>q.turn('head',x-chest[0],y-chest[1],z-chest[2])
const ears=(q,x,out=0)=>{for(const s of sides)q.turn('ear_'+side(s),x,0,s*out)}
const brows=(q,up,frown=0)=>{for(const s of sides){q.move('brow_'+side(s),0,up,0);q.turn('brow_'+side(s),0,0,-s*frown)}}
// The cleft opens and closes, the crystals sit loosely in it.
const cleft=(q,open)=>{for(const s of sides)q.turn('crust_'+side(s),0,0,s*open)}
const rattle=(q,k,w=7)=>['a','b','c'].forEach((n,i)=>q.turn('crystal_'+n,k*sin(tau*(w*q.t+.31*i)),0,k*cos(tau*((w-1.5)*q.t+.23*i))))
// Steps of one foot: [[from,to,mark,lift],...]. Between two steps it stands still.
function paces(t,list){
 let z=0
 for(const [a,b,to,lift=1.4] of list){
  if(t<=a)break
  const p=(t-a)/(b-a)
  if(p<1)return {z:mix(z,to,smooth(p)),y:lift*sin(PI*p),pitch:12*sin(PI*p)*(to>z?-1:1)}
  z=to
 }
 return {z}
}
const clips={
 idle(q){
  const {t,u}=q,breath=wave(u,-.05,2),late=wave(u,-.13,2)
  const pant=hold(t,.2,.45,1.7,1.9),huff=pant*sin(tau*4*t),gulp=beat(t,2.06,.16)
  const tilt=key(t,[[2.3,0],[2.55,1.08],[2.7,1],[3.2,1],[3.5,0]])
  const glee=hold(t,3.62,3.8,4.4,4.68),swing=glee*sin(tau*4*(t-3.62)),drag=glee*sin(tau*4*(t-3.62)-1.2)
  const chest=trunk(q,{
   front:[.25*tilt-.3*drag,.13*breath+.1*huff-.3*glee],
   rear:[-.2*tilt+1*swing,.06*breath+.35*glee],
   arch:[1.1*breath+.9*huff,.5*breath],sway:[0,4*swing],roll:[-1.5*tilt,2*swing,6*swing]})
  gaze(q,chest,[-1.2*late-2*pant+1.6*huff+5*gulp-3*tilt-3*glee,-5*tilt+2*drag,13*tilt-2.5*drag])
  q.turn('jaw',15*pant+4*huff-1.5*gulp+9*glee)
  q.turn('tongue',6*pant+7*pant*sin(tau*4*t-1.1)+4*glee)
  ears(q,-7*pant+4*tilt-6*glee,3*pant-2*tilt)
  q.turn('ear_left',-6*beat(t,2.8,.12),0,20*beat(t,2.8,.1)-9*beat(t,2.92,.1))
  q.turn('ear_right',-6*beat(t,3.06,.12),0,-20*beat(t,3.06,.1)+9*beat(t,3.18,.1))
  q.turn('ear_right',0,0,-13*beat(t,4.9-5*(t<1),.09))
  brows(q,.35*tilt,-3*glee)
  q.turn('tail',2*breath+8*glee,-12*drag+3*pant*wave(u,0,10),-24*drag-7*pant*wave(u,0,10))
  cleft(q,.9*breath);rattle(q,.9*glee,4)
 },
 walk(q){
  const {u}=q,c=(at,n=1)=>cos(tau*n*(u-at))
  for(const n of paws)q.foot(n,step(u,{at:gaits.walk[n],duty:.6,stride:5,lift:1.5,roll:13,heel:8}))
  const chest=trunk(q,{
   front:[.4*c(.55),.22+.2*c(.55,2)],rear:[.85*c(.32),.2+.2*c(.3,2)],
   arch:[1*c(.1,2),1*c(.2,2)],sway:[3*c(.25),-5*c(.02)],roll:[-2.5*c(.55),-1*c(.45),-6*c(.3)]})
  gaze(q,chest,[-2+1.6*c(.7,2),1.5*c(.3),1.5*c(.62)])
  ears(q,-3+2*c(.8,2),1.5*c(.8,2))
  q.turn('tail',3*c(.5,2),9*c(.45),17*c(.42))
  q.turn('jaw',8+2.5*c(.15,2));q.turn('tongue',4*c(.3,2))
  cleft(q,.5*c(.4,2));q.turn('crystal_b',0,0,1.2*c(.5));q.turn('crystal_c',1*c(.2),0,-1*c(.6))
 },
 run(q){
  const {u}=q,c=(at,n=1)=>cos(tau*n*(u-at)),land={left_1:0,right_1:.05,left_0:.46,right_0:.53}
  // The hind paws swing past outside the front paws.
  for(const n of paws){q.foot(n,step(u,{at:land[n],duty:.3,stride:5.2,lift:2,roll:18,heel:9}));q.foot(n,n.endsWith('1')?{x:n[0]==='l'?.4:-.4,z:.2}:{z:-.5})}
  // The spine folds while the hind feet swing under and stretches after they push.
  const fold=c(.91)
  const chest=trunk(q,{front:[0,1.25+1.2*c(.22)],rear:[0,1.2+1.1*c(.72)],z:.4*c(.1),
   arch:[8*fold,9*fold],roll:[1*c(.6),0,-1*c(.1)]})
  gaze(q,chest,[-3+3.5*c(.72),0,1*c(.6)])
  q.move('ruff',0,.5,-.5)
  ears(q,-20+7*c(.55),3+3*c(.6))
  q.turn('tail',12*c(.5),0,6*c(.3))
  q.turn('jaw',11+4*c(.65));q.turn('tongue',-6+7*c(.75))
  cleft(q,1.2*c(.62));q.turn('crystal_a',1.4*c(.7),0,0);q.turn('crystal_c',-1.6*c(.66),0,0)
 },
 jump(q){
  const {t}=q,tuck=smooth((t-.2)/.26),air=smooth((t-.13)/.1)
  const chest=trunk(q,{
   front:[0,key(t,[[0,0],[.1,-1.3],[.24,2.6,'out'],[.5,1.3]])],
   rear:[0,key(t,[[0,0],[.1,-.8],[.16,-.6],[.34,1.7,'out'],[.5,1.4]])],
   z:key(t,[[0,0],[.1,.7],[.26,-1],[.5,-.3]]),
   arch:[key(t,[[0,0],[.1,4],[.24,-9],[.5,5]]),key(t,[[0,0],[.1,6],[.26,-10],[.5,9]])]})
  gaze(q,chest,[key(t,[[0,0],[.1,5],[.25,-13],[.5,-5]])])
  for(const s of sides){
   q.foot('left_0'.replace('left',side(s)),{hang:air,x:0,y:1.4*tuck,z:mix(-1.6*air,1.8,tuck),pitch:18*air+22*tuck})
   q.foot('left_1'.replace('left',side(s)),{hang:smooth((t-.18)/.1),y:1.8*tuck,z:mix(2.2*smooth((t-.16)/.1),-.9,tuck),pitch:mix(34*smooth((t-.14)/.1),6,tuck)})
  }
  ears(q,key(t,[[0,0],[.12,-14],[.28,-24],[.5,-10]]),key(t,[[0,0],[.5,7]]))
  q.turn('tail',key(t,[[0,0],[.12,-14],[.3,3],[.5,2]]))
  q.turn('jaw',key(t,[[.1,0],[.3,12],[.5,8]]))
  cleft(q,key(t,[[0,0],[.12,-1.5],[.5,2]]))
 },
 attack(q){
  const {t}=q
  // Three shakes of the rump, each with a step back, then a coil, the leap and a hop back.
  const shy=hold(t,.12,.34,1.2,1.34),shake=hold(t,.2,.32,1.02,1.16),swing=shake*sin(tau*(t-.2)/.6*1.5+0),drag=shake*sin(tau*(t-.2)/.6*1.5-.9)
  const coil=hold(t,1.06,1.24,1.26,1.4),fly=hold(t,1.28,1.45,1.5,1.66),squash=hold(t,1.49,1.6,1.61,1.76)
  const hop=t>1.62&&t<1.94?sin(PI*(t-1.62)/.32):0,land=beat(t,2.0,.12),proud=hold(t,2.02,2.12,2.2,2.4)
  const D=key(t,[[.2,0],[1.1,3.2],[1.26,4.2],[1.5,-6.4,'in'],[1.58,-7,'out'],[1.66,-6.4],[1.94,-1.4],[2.1,-.9],[2.3,0]])
  q.drift(0,0,D)
  const chest=trunk(q,{
   front:[-.35*drag,-1.5*shy-.3*coil+3*fly+.5*squash+1.9*hop-1.1*land],
   rear:[1.5*swing,.6*shy-1.4*coil+.6*fly+.3*squash+2*hop-.9*land],
   arch:[-9*shy+6*coil-4*fly+9*squash,-4*shy+9*coil-9*fly+12*squash+6*hop],
   sway:[0,6*swing],roll:[-1.5*drag,2*swing,8*swing]})
  gaze(q,chest,[2*shy+4*coil-24*fly+8*squash-4*hop+5*land-6*proud,3*drag,3*drag])
  q.move('head',0,.7*shy,-.5*shy)
  // Hind feet back up while the hips carry the other leg, the front feet follow.
  const back={right_1:[[.24,.38,1.6],[.86,1,3.2]],left_1:[[.55,.69,3.2]],left_0:[[.4,.54,1.8,.8],[.98,1.1,3.2,.8]],right_0:[[.7,.84,3.2,.8]]}
  const home={left_1:[2.02,2.14],right_1:[2.1,2.22],left_0:[2.12,2.24],right_0:[2.2,2.32]}
  for(const n of paws){
   const hind=n.endsWith('1'),off=hind?1.38:1.27,step=paces(t,back[n])
   if(t<=off)q.foot(n,{...step,z:step.z-D})
   else if(t<1.94){
    // In the air the leg belongs to the body: it trails, tucks and reaches for the floor.
    const from=3.2-key(off,[[1.26,4.2],[1.5,-6.4,'in']])
    q.foot(n,{hang:hold(t,off,off+.06,1.86,1.94),
     z:hind?key(t,[[1.38,from],[1.47,2.6],[1.6,-.8],[1.66,0],[1.8,-1],[1.94,0]]):key(t,[[1.27,from],[1.4,.6],[1.5,-1.2],[1.6,-.6],[1.78,.8],[1.94,0]]),
     y:hind?key(t,[[1.38,0],[1.49,.6],[1.58,0],[1.64,0],[1.8,1.3],[1.94,0]]):key(t,[[1.27,0],[1.42,.8],[1.5,.8],[1.6,.2],[1.78,1.4],[1.94,0]]),
     pitch:hind?key(t,[[1.38,8],[1.47,36],[1.6,0],[1.8,12],[1.94,0]]):key(t,[[1.27,0],[1.42,30],[1.52,20],[1.62,0],[1.8,18],[1.94,0]])})
   }else{
    const [a,b]=home[n],p=smooth((t-a)/(b-a)),mark=mix(-1.4,0,p)
    q.foot(n,{z:mark-D,y:1.1*sin(PI*clamp((t-a)/(b-a)))})
   }
  }
  // The bib bunches up where it meets the paws in the bow.
  q.move('ruff',0,2*shy+.4*fly,-.9*shy-.9*fly+1*squash)
  ears(q,6*shy-24*coil-16*fly+12*squash-10*hop+4*proud,-3*shy+5*coil+4*squash)
  brows(q,-.3*shy-.3*coil+.4*proud,7*shy+4*coil)
  q.turn('tail',10*shy-10*coil+4*fly-8*hop,-10*drag,-19*drag-18*proud*sin(tau*5*t))
  q.turn('jaw',5*shake+10*fly+4*squash+9*proud)
  cleft(q,-1.5*coil+5*squash-2*land);rattle(q,1.2*shake+3*squash,4)
 },
 ranged(q){
  const {t}=q
  const low=hold(t,.08,.45,1.2,1.38),build=smooth((t-.35)/.75)*(1-smooth((t-1.38)/.08))
  const wet=hold(t,.92,1.02,1.27,1.37),wag=(lag)=>wet*sin(tau*5*(t-.92)-lag)
  const thrust=key(t,[[1.26,0],[1.4,1,'in'],[1.46,.4,'out'],[1.6,0]]),kick=key(t,[[1.4,0],[1.5,1,'out'],[1.62,.8],[2.2,0]])
  const sway=key(t,[[1.5,0],[1.72,1],[1.95,-.45],[2.2,.15],[2.45,0]])
  const chest=trunk(q,{
   front:[.5*wag(.5),-1.1*low-.5*kick+.2*thrust],rear:[.8*wag(2),-1.1*low+.3*thrust-1.1*kick],
   z:.7*low-1.3*thrust+1.9*kick,
   arch:[4*low-5*thrust-6*kick,7*low-6*thrust+7*kick],sway:[0,4*wag(2)],
   roll:[9*wag(.6),9*wag(1.1),11*wag(1.6)]})
  gaze(q,chest,[4*low-2*thrust-13*kick-3*sway,0,19*wag(0)+4*sway])
  ears(q,-15*low-6*build+16*thrust-18*kick,7*low)
  brows(q,-.4*low+.5*kick,6*low)
  q.turn('jaw',2*low+15*kick);q.turn('tongue',5*kick)
  q.turn('tail',-8*low+14*kick,-14*wag(2.8),-28*wag(2.8)-10*sway)
  cleft(q,5*build-9*thrust+4*kick+1.5*sway)
  rattle(q,2.6*build+3*wet+4*thrust,7)
 },
 hit(q){
  const {t}=q,jolt=key(t,[[0,0],[.1,1,'out'],[.24,.35],[.36,-.12],[.45,0]]),lag=key(t,[[.04,0],[.14,1,'out'],[.28,.3],[.38,-.15],[.46,0]])
  const chest=trunk(q,{front:[-.7*jolt,-.9*jolt],rear:[.5*lag,-1.2*lag],z:1.7*jolt,arch:[-6*jolt,9*lag],roll:[-5*jolt,-3*lag,4*lag]})
  gaze(q,chest,[-9*jolt+4*lag,17*jolt,-9*lag])
  ears(q,-24*jolt,7*jolt);brows(q,.3*jolt,-6*jolt)
  q.turn('jaw',9*jolt);q.turn('tail',-16*lag,0,12*lag);cleft(q,-3*jolt+3*lag);rattle(q,3*lag,6)
 },
 death(q){
  const {t}=q
  // The forelegs slip first, the rump wobbles and follows, the chin lands last.
  const front=key(t,[[0,0],[.12,.5,'out'],[.42,-2.3,'in'],[.5,-2,'out'],[.6,-2.5,'in']])
  const rear=key(t,[[0,0],[.18,.5],[.34,.4],[.62,-2.4,'in'],[.7,-2.1,'out'],[.8,-2.3,'in'],[.95,-2.45]])
  const wob=key(t,[[0,0],[.16,-.5],[.34,.9],[.5,-.5],[.64,0]])
  const slip=key(t,[[.1,0],[.44,1,'in'],[.6,1.06],[.75,1]]),split=key(t,[[.3,0],[.64,1,'in'],[.8,1.01],[.95,1]])
  const chest=trunk(q,{front:[.3*wob,front],rear:[1.1*wob,rear],arch:[-11.5*hold(t,.2,.4,.48,.7),-2*split],roll:[2*wob,3*wob,5*wob]})
  gaze(q,chest,[key(t,[[0,0],[.12,-13,'out'],[.4,-10],[.74,6,'in'],[.82,2,'out'],[.92,5,'in']]),key(t,[[.3,0],[.8,5]]),key(t,[[.15,0],[.4,-7],[.76,3],[.95,4]])])
  for(const s of sides){
   q.foot(side(s)+'_0',{x:s*3.9*slip,z:-.2*slip,yaw:-s*32*slip,pitch:-14*slip})
   // Rolling the shoulder up keeps the sprawled leg on top of the floor.
   q.move('leg_'+side(s)+'_0',0,.7*slip,0);q.move('leg_'+side(s)+'_1',0,1.9*split,0)
   q.foot(side(s)+'_1',{x:s*1.2*split,z:3*split,yaw:s*12*split,pitch:160*split})
  }
  q.move('ruff',0,1.7*slip,-.9*slip)
  const sag=key(t,[[.2,0],[.45,-.4],[.9,1,'in'],[.98,.86],[1.05,1]])
  ears(q,-22*sag,30*sag);brows(q,-.3*sag,-9*sag)
  q.turn('tail',key(t,[[.1,0],[.3,14],[.75,-34],[.95,-28]]))
  q.turn('jaw',key(t,[[0,0],[.14,14],[.6,3],[.76,-3]]));q.turn('tongue',-26*slip);q.move('tongue',0,.5*slip,0)
  cleft(q,key(t,[[0,0],[.42,-2],[.66,8,'out'],[.9,6]]))
  q.turn('crystal_a',key(t,[[.4,0],[.66,4],[.9,3]]));q.turn('crystal_b',0,0,key(t,[[.4,0],[.68,-7],[.95,-5]]));q.turn('crystal_c',0,0,key(t,[[.4,0],[.68,7],[.95,6]]))
 },
 summon(q){
  const {t}=q,ball=1-smooth((t-.42)/.36),land=beat(t,.92,.13),pop=beat(t,.74,.2)
  const wet=hold(t,.9,.97,1.05,1.17),wag=lag=>wet*sin(tau*5*(t-.9)-lag)
  const chest=trunk(q,{front:[.3*wag(.5),-.6*ball+1.1*pop-1.2*land],rear:[.6*wag(2),-.4*ball+.7*pop-1.1*land],
   arch:[14*ball-5*pop+3*land,16*ball-6*pop+4*land],roll:[8*wag(.8),7*wag(1.4),9*wag(2.1)]})
  gaze(q,chest,[24*ball-9*pop+4*land,0,13*wag(0)])
  for(const n of paws){const hind=n.endsWith('1');q.foot(n,{hang:1-smooth((t-.72)/.13),y:(hind?1.9:1.4)*ball,z:(hind?-1.4:1.8)*ball,pitch:(hind?8:30)*ball})}
  ears(q,-34*ball+6*pop,10*ball);brows(q,.4*pop)
  q.turn('tail',-24*ball+8*pop,0,-20*wag(2.8));q.turn('jaw',9*hold(t,.7,.8,1.02,1.18))
  cleft(q,-6*ball+5*pop);rattle(q,3*wet,6)
 }
}
const pose=q=>clips[q.action](q)
export default {
 id:'geode_corgi',
 description:'A stout corgi whose back has split open like a geode. Violet crystals lean out of the broken basalt crust between its big ears and its stub of a tail.',
 attack:'The corgi backs up with three shakes of its rump, then bowls forward and bumps its target with its fluffy chest.',
 center:10,span:36,
 props:{friend:true,airborne:false,collision:{width:.85,height:1.1},movement:'Short legs patter under a level back while the hips sway. At speed it bounds like a rabbit, low over the ground.'},
 lengths:{idle:5,walk:.5,run:.45},
 paints,
 legs:Object.fromEntries(paws.map(n=>[n,{hip:'leg_'+n,foot:'foot_'+n}])),
 follow:[
  {bone:['ear_left','ear_right'],hz:3.2,damp:.34,limit:24},
  {bone:'tail',hz:3.6,damp:.3,limit:26},
  {bone:'ruff',hz:3.4,damp:.4,limit:7},
  {bone:'tongue',hz:4,damp:.3,limit:22}
 ],
 touch:[['ruff','head']], // the chin and jowls press into loose chest fur
 build,pose
}
