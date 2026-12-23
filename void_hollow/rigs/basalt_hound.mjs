import {sides,side,key,hold,beat,wave,smooth,mix,step,tau} from './kit.mjs'
import {patch,rock as R,violet as V,ivory as I} from './paints.mjs'
const {sin,cos,abs,max,min,PI}=Math,rad=PI/180

// ---- paint ----
// Sleek coat: a lit back line, a broad middle tone and a shaded belly. The borders between the tones
// break into short locks two texels wide, so a flank reads as one round muscle and not as patches.
const pelt=(ramp,{seed=1,high=.34,low=.74,crown=2}={})=>f=>{
 if(f.face==='bottom')return ramp[f.edge===0&&f.noise(seed,2)>.3||f.k===0?1:0]
 if(f.face==='top')return ramp[f.k===0||f.edge===0&&f.w>2&&f.noise(seed+1,3)>.45?3:crown]
 if(f.y===0&&f.h>1)return ramp[3]
 const y=(f.y+.5+2*patch(f.around>>1,0,seed,1)-1)/f.h
 return ramp[y<high?2:y<low?1:0]
}
const fell=pelt([R[3],R[5],R[6],R[6]],{seed:4,crown:1}),sock=pelt([R[1],R[2],R[3],R[5]],{seed:6}),wool=pelt([V[1],V[2],V[3],V[4]],{seed:9})
// Lower border of the saddle in texels under the back line, from the shoulder to the rump.
const hem=[2,2,3,3,4,4,5,4,4,4,3,3,3,2,2,1]
const saddle=(from,below=fell)=>f=>{
 if(f.face==='top')return wool(f)
 if(f.face==='bottom')return below(f)
 const row=hem[min(hem.length-1,from+f.k)]
 if(f.y===0)return V[4]
 if(f.y<row-1)return V[f.y>1||f.noise(3,3)>.5?2:3]
 if(f.y===row-1)return V[1]
 return f.y===row?R[2]:below(f)
}
// Ribs show through the short coat of the chest.
const ribs=f=>f.side%2===0&&f.y<f.h-1&&f.k>0&&f.k%2===1?R[4]:fell(f)
// A violet crest runs from the brow over the skull into the nape.
const crest=f=>(f.face==='top'||f.face==='back')&&f.X<1.6?V[f.face==='back'?(f.y<2?3:2):f.k===0?4:f.X<1?3:2]:fell(f)
// Ears are violet velvet inside. The coat outside runs out in long locks, then violet silk, and only
// the last row is ivory. Part 0 is the root, part 2 the tip.
const ear=(s,part)=>f=>{
 const up=f.H-1-f.y,lock=patch(f.around,0,8,1)
 if(part===2&&(f.face==='bottom'||f.side<4&&up===0))return I[(f.side<4?f.around:f.x+f.y)%2?3:2]
 if(f.side>=4)return V[f.edge===0?2:1]
 if(f.face===(s>0?'right':'left'))return V[f.edge===0?1:(f.y+part)%4===3?2:3]
 if(f.face==='front')return f.y===0&&part===0?V[3]:V[(s>0?f.x:f.w-1-f.x)?2:1]
 if(part===2)return V[up<2?1:lock>.5?2:3]
 if(part===1&&up<(lock>.6?4:lock>.3?3:2))return V[up<2?2:3]
 return part?R[f.k===0?6:lock>.45?5:4]:pelt([R[4],R[5],R[6],R[6]],{seed:12,high:.3})(f)
}
const paints={
 hound_fell:fell,
 hound_sock:sock,
 hound_wool:wool,
 hound_crest:crest,
 hound_chest:saddle(0,ribs),
 hound_barrel:saddle(6),
 hound_loin:saddle(11),
 hound_haunch:f=>f.side<4&&f.y===(f.k<1||f.k>3?1:2)?R[3]:f.face==='top'||f.side<4&&f.y<(f.k<1||f.k>3?1:2)?V[f.side<4&&f.y===0||f.k===0?4:f.face==='top'&&f.edge?3:2]:fell(f),
 hound_brow:f=>f.face==='bottom'?V[f.edge===0?1:0]:f.side<4&&f.y===0?V[4]:f.face==='top'?V[f.k===0?4:f.noise(5)>.55?3:2]:V[f.i%3===1?3:2],
 hound_cheek:f=>f.face==='front'?R[f.y===0?3:f.y>f.h-3?6:5]:f.y===0?R[6]:R[f.k===0?6:f.y>f.h-3?4:5],
 hound_jowl:f=>f.face==='bottom'?R[f.edge===0?2:1]:f.side>=4?R[f.k<2?5:4]:R[f.y===0?5:f.y===f.h-1?2:f.k<1?5:4],
 // Violet bridge, basalt lips with whisker dots.
 hound_muzzle:f=>{
  if(f.face==='top')return V[f.k===0?4:f.X<f.W/2-1?3:2]
  if(f.face==='bottom')return R[f.edge===0?2:1]
  if(f.y===0)return R[6]
  return f.y===f.h-1?R[2]:f.k%3===1?R[3]:R[5]
 },
 hound_nose:f=>f.face==='top'?R[f.k===0?4:2]:f.face==='front'&&f.y===0?R[f.X<1?2:0]:R[0],
 hound_jaw:f=>f.face==='top'?V[f.edge===0?0:1]:f.face==='bottom'?R[f.X<1?2:1]:R[f.y===0?4:2],
 hound_tongue:f=>V[f.k<2?4:3],
 hound_fang:f=>I[f.side>=4||f.y===0?4:3],
 hound_collar:f=>f.side<4&&f.y===0?V[4]:f.side<4?f.x%2===1?R[1]:V[2]:V[f.edge===0?3:1],
 hound_paw:f=>f.x===1&&(f.face==='front'||f.face==='top'&&f.k<2)?R[0]:f.face==='top'?R[f.k===0?5:4]:f.face==='bottom'?R[f.edge?1:2]:R[f.k<2?4:3]
}
for(const s of sides)[0,1,2].forEach(i=>paints['hound_ear_'+side(s)+'_'+i]=ear(s,i))

// ---- model ----
// Lays a box along a line in the side plane and returns the far end. a is its rise towards the back.
const along=(put,[y,z],a,w,h,l,paint,x=0)=>{
 const c=cos(a*rad),n=sin(a*rad)
 put(x,y+n*(l-1)/2-h/2,z+c*(l-1)/2,w,h,l,paint,[a,0,0])
 return [y+n*(l-1),z+c*(l-1)]
}
const tail=[[2,2,4,-4],[2,2,4,28],[1,1,4,58],[1,1,4,82]]
function build(part){
 const body=part('body',null,[0,11.5,3.5])
 body(0,9.4,3.8,5,5,6,'hound_barrel')
 body(0,8.7,2.3,4,2,4,'hound_fell')
 const chest=part('chest','body',[0,12,1.5])
 chest(0,8.1,-1.5,6,6,7,'hound_chest')
 chest(0,7.2,-1.7,4,2,6,'hound_fell')
 chest(0,8.6,-5.4,5,5,2,'hound_fell')
 chest(0,13.5,-1.8,3,1,5,'hound_wool')
 const loin=part('loin','body',[0,12.6,5.6])
 loin(0,10.7,8.2,5,4,5,'hound_loin')
 loin(0,14.2,6.6,3,1,6,'hound_wool')
 loin(0,10.9,10.6,4,3,2,'hound_loin')
 // neck, collar and tag
 const neck=part('neck','chest',[0,13,-3.2])
 neck(0,11.4,-4.6,4,6,4,'hound_fell',[38,0,0])
 neck(0,14.1,-6.4,3,5,4,'hound_fell',[15,0,0])
 neck(0,13,-3.2,2,6,1,'hound_wool',[38,0,0])
 neck(0,13.9,-5.4,5,2,5,'hound_collar',[30,0,0])
 const tag=part('tag','neck',[0,13.2,-7.8])
 tag(0,12.4,-7.5,1,1,1,'hound_nose')
 tag(0,9.7,-7.8,2,3,1,'crystal')
 // The head steps down from the brow over the skull to the nape, and from the brow to the long muzzle.
 // No face of the eye may share a plane with its frame, or the exporter would swell it.
 const head=part('head','neck',[0,17,-6.6])
 head(0,14,-12.5,8,8,1,'iris')
 head(0,14.4,-10.3,7,7,3,'hound_crest')
 head(0,15.6,-7.9,6,5,4,'hound_crest')
 head(0,15.9,-5.7,5,4,2,'hound_crest')
 head(0,21.1,-10,4,1,2,'hound_wool')
 for(const s of sides){
  head(s*2.4,21.1,-12.6,4,2,3,'hound_brow',[0,0,s*8])
  head(s*4.3,15,-12.55,1,6,2,'hound_cheek')
  head(s*3.75,12.6,-11.25,1,4,4,'hound_jowl')
 }
 head(0,11.2,-10.9,6,4,3,'hound_jowl')
 head(0,10.7,-14,5,4,4,'hound_muzzle')
 head(0,10.9,-16.7,4,3,4,'hound_muzzle',[3,0,0])
 head(0,10.5,-18.5,3,3,2,'hound_muzzle',[3,0,0])
 head(0,12.1,-19.4,2,2,1,'hound_nose',[3,0,0])
 const jaw=part('jaw','head',[0,11.1,-11.4])
 jaw(0,9.8,-13.2,4,1,5,'hound_jowl')
 jaw(0,9.4,-16.6,2,1,5,'hound_jaw',[3,0,0])
 jaw(0,10.1,-15.2,1,1,5,'hound_tongue',[3,0,0])
 for(const s of sides)jaw(s*.75,9.9,-18.4,1,1,1,'hound_fang')
 for(const s of sides){
  const n=side(s)
  const flap=part('ear_'+n,'head',[s*3.8,21,-8.8])
  flap(s*4.1,19.9,-8.8,2,2,3,'hound_wool',[0,-s*12,-s*40])
  flap(s*5,15.2,-8.7,2,6,3,'hound_ear_'+n+'_0',[3,-s*16,-s*7])
  const lobe=part('lobe_'+n,'ear_'+n,[s*5.4,15.8,-8.6])
  lobe(s*5.75,10.6,-8.5,2,6,4,'hound_ear_'+n+'_1',[4,-s*16,-s*4])
  const tip=part('silk_'+n,'lobe_'+n,[s*6,11.2,-8.4])
  tip(s*6.15,6.4,-8.3,2,5,3,'hound_ear_'+n+'_2',[4,-s*16,-s*2])
 }
 // tail
 let at=[13.7,10.8],up='loin'
 tail.forEach(([w,h,l,a],i)=>{
  const link=part('tail_'+i,up,[0,...at])
  at=along(link,at,a,w,h,l,i<2?'hound_wool':'hound_fell')
  if(i===3)link(0,at[0]-.5,at[1],2,2,2,'crystal',[a,0,0])
  up='tail_'+i
 })
 // legs. The hind pair stands wider, so its paws can pass outside the forelegs.
 for(const s of sides){
  const n=side(s),x=s*2.3,X=s*3.4
  const arm=part('thigh_'+n+'_0','chest',[x,11.6,-3.2])
  arm(s*2.9,8.3,-3,2,5,4,'hound_fell',[8,0,0])
  arm(s*1.75,6,-1.8,2,4,3,'hound_sock')
  const fore=part('shin_'+n+'_0','thigh_'+n+'_0',[x,7.2,-.7])
  fore(x,1.5,-2.6,2,6,2,'hound_sock')
  const paw=part('foot_'+n+'_0','shin_'+n+'_0',[x,1.8,-2.9])
  paw(x+s*.3,.4,-3.4,2,2,3,'hound_sock')
  paw(x+s*.2,0,-3.5,3,1,4,'hound_paw')
  const ham=part('thigh_'+n+'_1','loin',[X,12.6,7.4])
  ham(s*3.5,8,7.6,3,6,5,'hound_haunch')
  ham(s*3.7,6.8,5.7,2,5,3,'hound_fell',[16,0,0])
  const shank=part('shin_'+n+'_1','thigh_'+n+'_1',[X,8.2,5.1])
  shank(X,5.6,7.7,2,2,7,'hound_sock',[-33,0,0])
  const hock=part('foot_'+n+'_1','shin_'+n+'_1',[X,4.9,10.2])
  hock(X-s*.25,1,9.9,2,5,2,'hound_sock')
  hock(X,3.6,11,1,2,1,'hound_sock')
  const toe=part('toe_'+n+'_1','foot_'+n+'_1',[X,1.3,9.6])
  toe(X,.4,9,2,2,3,'hound_sock')
  toe(X,0,8.8,3,1,4,'hound_paw')
 }
}

// ---- motion ----
const names=['left_0','right_0','left_1','right_1'],front=n=>n.endsWith('0'),sign=n=>n.startsWith('left')?1:-1
const ears=['left','right'],tails=['tail_0','tail_1','tail_2','tail_3']
// A foot that rolls over its toes. The ankle travels forward while the heel rises, so the toes stay put.
// sit also lets the heel sink behind the toes.
const tread=(q,n,{pitch=0,z=0,sit=false,...f})=>{
 if(!front(n)&&sit)q.turn('toe_'+n,-min(0,pitch))
 return q.foot(n,{...f,pitch,z:z-(front(n)?1.9:3.6)*sin((sit?pitch:max(0,pitch))*rad)})
}
// One paw of a gait. The heel peels off late in the stance, the paw folds back while it swings
// forward, and the toes lift shortly before they land.
function pace(q,n,{at,duty,stride,mid=0,lift,peel=9,fold=30,reach=8,wide=0}){
 const p=((q.u-at)%1+1)%1,s=(p-duty)/(1-duty),f=step(q.u,{at,duty,stride,lift})
 const pitch=p<duty?peel*smooth((p/duty-.5)/.5):key(s,[[0,peel],[.34,fold],[.8,-reach],[1,0]])
 return tread(q,n,{x:sign(n)*wide,y:f.y,z:f.z+mid,pitch})
}
// Steps by hand. Each entry swings a paw from t0 to t1 onto a new mark. In between it stands still.
function march(q,n,list){
 let z=0
 for(const [a,b,to,up=1.6,fold=26] of list){
  if(q.t<=a)break
  const s=min(1,(q.t-a)/(b-a))
  if(s<1)return tread(q,n,{z:mix(z,to,smooth(s)),y:up*sin(PI*s),pitch:fold*sin(PI*min(1,s*1.3))})
  z=to
 }
 return tread(q,n,{z})
}
// Ears and tag keep hanging down whatever the head does.
function hang(q,k=.85){
 const sum=axis=>['body','chest','neck','head'].reduce((v,b)=>v+(q.bones[b]?.rotation[axis]??0),0)
 const a=-k*sum(0),r=-k*.6*sum(2)
 for(const s of ears){q.turn('ear_'+s,a*.6,0,r*.6);q.turn('lobe_'+s,a*.25,0,r*.25);q.turn('silk_'+s,a*.15,0,r*.15)}
 q.turn('tag',-.8*(sum(0)-(q.bones.head?.rotation[0]??0)))
}
// Both ears by three angles from root to tip. x swings the tips back, out spreads them away from the head.
const ear3=(q,[a,b,c],[o=0,m=0,e=0]=[])=>{for(const n of ears){const s=n==='left'?-1:1;q.turn('ear_'+n,a,0,s*o);q.turn('lobe_'+n,b,0,s*m);q.turn('silk_'+n,c,0,s*e)}}
const curl=(q,x,y=0)=>tails.forEach((n,i)=>q.turn(n,x*(.6+.2*i),y*(.6+.25*i)))
const clips={
 // It breathes and scans the horizon in two quick looks with long rests. One ear flicks, and once the
 // tail wags three times and takes the hips along.
 idle(q){
  const {t,u}=q,b=wave(u,-.25,2),late=wave(u,-.33,2)
  const lean=q.key([[1.2,0],[2,1],[3,1],[3.9,0]])
  q.move('body',.35*lean,.14*b-.1*lean)
  q.turn('body',0,0,-1*lean)
  q.turn('chest',-1*b,0,.6*lean)
  q.turn('loin',.7*late,0,-.8*lean)
  const look=q.key([[.45,0],[.8,-1.06],[.95,-1],[1.95,-1],[2.35,.86],[2.5,.8],[3.15,.8],[3.6,0]])
  const tilt=q.key([[2.45,0],[2.7,1],[3.05,1],[3.4,0]])
  q.turn('neck',1.3*late-2*abs(look),9*look)
  q.turn('head',-.8*wave(u,-.42,2)+1.5*abs(look),14*look,2*look+7*tilt)
  ear3(q,[-3*abs(look),0,0],[5*abs(look),2*abs(look),0])
  const wag=hold(t,3.45,3.6,4.25,4.5)*sin((t-3.5)*tau*3.1)
  q.turn('loin',0,-3.5*wag,2*wag)
  curl(q,2*wave(u,-.45,2)+5*hold(t,3.3,3.55,4.3,4.8))
  tails.forEach((n,i)=>q.turn(n,0,(11+4*i)*hold(t,3.45,3.6,4.25,4.5)*sin((t-3.5-.035*i)*tau*3.1)))
  const flick=beat(t,1.45,.11)-.45*beat(t,1.6,.09)+.5*beat(t,1.72,.09)
  q.turn('ear_left',-8*flick,0,-34*flick);q.turn('lobe_left',0,0,-16*flick)
  q.turn('ear_right',4*hold(t,3.3,3.5,4.2,4.6),0,5*hold(t,3.3,3.5,4.2,4.6))
 },
 // A loose trot. Diagonal pairs land together, the body dips over them and floats between them.
 walk(q){
  const {u}=q,yaw=wave(u,.22),roll=wave(u,-.02)
  const at={left_0:0,right_1:.04,right_0:.5,left_1:.54}
  for(const n of names){
   pace(q,n,{at:at[n],duty:.48,stride:7,mid:front(n)?-.3:-.7,lift:front(n)?2.7:2.2,fold:front(n)?46:30,reach:front(n)?10:6,wide:front(n)?-.5:.5})
   if(front(n))q.move('thigh_'+n,0,0,-.9*wave(u-at[n],.22))
  }
  q.move('body',.15*roll,.05+.42*wave(u,.2,2),.15*wave(u,.05,2))
  q.turn('body',.8*wave(u,.05,2),0,.6*roll)
  q.turn('chest',0,3.2*yaw,-2.4*roll)
  q.turn('loin',1.2*wave(u,.1,2),-4*yaw,2.6*roll)
  q.turn('neck',2.6+2.6*wave(u,.02,2),-2*yaw,1*roll)
  q.turn('head',-2-2*wave(u,-.03,2),-1.2*yaw,.8*roll)
  ear3(q,[7+3*wave(u,-.05,2),3+4*wave(u,-.17,2),2+5*wave(u,-.29,2)],[2+4*wave(u,.02,2),1+3*wave(u,-.1,2),0])
  curl(q,-3+2.5*wave(u,-.05,2))
  q.chain(tails,1,{amp:5,grow:1.3,lag:.09,phase:.1})
 },
 // A rotary gallop with two flights. Both hind legs drive, the spine opens and the hound sails
 // stretched, then the forelegs catch it and the back folds for the next bound.
 run(q){
  const {u}=q,fold=wave(u,.29),dip=wave(u,.55)
  const at={right_1:0,left_1:.08,left_0:.5,right_0:.6}
  for(const n of names){
   const f=front(n)
   pace(q,n,{at:at[n],duty:.28,stride:8.4,mid:f?-.9:-.4,lift:4.4,peel:f?12:6,fold:f?74:40,reach:f?12:4,wide:f?-1:1.5})
   if(f)q.move('thigh_'+n,0,0,-1.1*wave(u-at[n],.2))
  }
  q.move('body',0,-.3+.4*fold+.85*wave(u,.39,2),-.5*wave(u,.1))
  q.turn('body',4*dip,0,1.5*wave(u,.1))
  q.turn('chest',9*fold,1.5*wave(u,.4))
  q.turn('loin',-19*fold-2,-2*wave(u,.1))
  q.turn('neck',17-7*fold-2*dip)
  q.turn('head',-15-2.5*fold-2*dip)
  ear3(q,[50+9*wave(u,.02),12+13*wave(u,-.12),8+17*wave(u,-.26)],[13+5*wave(u,.1,2),3,0])
  tails.forEach((n,i)=>q.turn(n,[-6,-14,-20,-18][i]+[9,8,10,12][i]*wave(u,.1-.13*i),3*wave(u,-.1*i)))
 },
 // The haunches load and throw the hound up in a long stretch. In the air the forelegs tuck and the
 // hind legs trail.
 jump(q){
  const load=q.key([[0,0],[.1,1],[.22,0]]),up=q.key([[.08,0],[.3,1,'out'],[.5,.8]]),tuck=q.key([[.24,0],[.5,1]]),reach=q.key([[.1,0],[.25,1],[.5,.25]])
  q.move('body',0,-1.6*load+2.2*up,-1.4*up)
  q.turn('body',3*load-19*up+9*tuck)
  q.turn('chest',4*load-5*reach+3*tuck);q.turn('loin',-14*load+15*reach+4*tuck)
  q.turn('neck',-4*load+14*reach+6*tuck);q.turn('head',2*load-2*reach-2*tuck)
  for(const n of names){
   const s=q.key([[.08,0],[.2,1]])
   if(front(n))q.foot(n,{hang:s,z:-4.5*reach+2.6*tuck,y:1.4*reach+4.2*tuck+(n==='left_0'?.6*tuck:0),pitch:18*reach+58*tuck})
   else q.foot(n,{hang:s,z:5.2*reach+3*tuck,y:1.5*reach+1.6*tuck+(n==='left_1'?.7*tuck:0),pitch:42*reach+44*tuck,x:sign(n)*.3*tuck})
  }
  ear3(q,[24*up+10*tuck,8*up+8*tuck,6*up+8*tuck],[10*tuck,4*tuck,0])
  curl(q,-16*up+6*tuck)
 },
 // It bows with the chest on the floor and the rump high, trembles, leaps with open jaws and snaps
 // them shut at 1.5 s. Then it shakes the head twice and trots backwards to its mark.
 attack(q){
  const {t}=q
  const notice=hold(t,0,.14,.2,.4),low=q.key([[.2,0],[.72,1],[1.24,1],[1.36,1.12],[1.47,0,'in']])
  const leap=q.key([[1.36,0],[1.46,1],[1.56,0]]),land=q.key([[1.5,0],[1.6,1,'out'],[1.86,.25],[2.1,.3],[2.4,0]])
  const z=q.key([[.2,0],[.7,1.2],[1.2,1.2],[1.35,2.2],[1.5,-8.4,'in'],[1.62,-10.4,'out'],[1.88,-10],[2.38,0]])
  const shiver=q.key([[.72,0],[1.2,1],[1.3,1],[1.38,0]])*sin(t*tau*6.7)
  q.move('body',.18*shiver,-1*low+1.7*leap-1.2*land,z)
  q.turn('body',-3*notice+18*low-13*leap+5*land,0,1.3*shiver)
  q.turn('chest',12*low-7*leap+4*land,0,-1*shiver)
  q.turn('loin',4*low+12*leap-8*land,3.5*shiver)
  q.turn('neck',-5*notice-15*low+17*leap+7*land)
  q.turn('head',3*notice-13*low-4*leap+6*q.key([[1.44,0],[1.5,1,'in'],[1.66,0]])-6*land)
  const swing=q.key([[1.6,0],[1.7,1],[1.86,.8],[2.04,0]]),shake=swing*sin((t-1.6)*tau*4.6)
  q.turn('neck',0,9*shake,0);q.turn('head',0,18*shake,-12*shake);q.turn('chest',0,-2.5*shake,2*shake)
  q.turn('jaw',q.key([[.8,0],[1.15,5],[1.3,7],[1.44,30,'in'],[1.5,0,'in'],[1.62,0],[1.75,0]]))
  const flat=q.key([[.25,0],[.7,1],[1.36,1.1],[1.5,1.3],[2,0]])
  ear3(q,[44*flat,8*flat,6*flat],[12*swing-3*flat,5*swing,0])
  curl(q,16*low-13*leap-6*land,5*shiver)
  march(q,'left_0',[[.26,.44,-3.4,1.2],[1.36,1.56,-12.2,3,50],[1.94,2.1,-6.4],[2.2,2.36,0]])
  march(q,'right_0',[[.4,.58,-3.4,1.2],[1.38,1.54,-12.2,3,50],[2.05,2.22,0]])
  march(q,'right_1',[[1.36,1.6,-9.4,2.6,48],[1.88,2.04,-4.4],[2.18,2.34,0]])
  march(q,'left_1',[[1.38,1.62,-9.8,2.6,48],[2.02,2.18,0]])
 },
 // It sits back, lifts the muzzle to the sky and howls. The head swings down level, and the rings leave
 // the open jaws at 1.4 s.
 ranged(q){
  const {t}=q,sit=q.key([[.12,0],[.68,1],[1.85,1],[2.5,0]]),howl=q.key([[.3,0],[.86,1],[1.19,1],[1.4,0]])
  const kick=q.key([[1.4,0],[1.48,1,'out'],[1.8,0]]),aim=q.key([[1.2,0],[1.38,1],[1.75,1],[2.4,0]]),hum=hold(t,.75,.9,1.15,1.25)*sin(t*tau*5.5)
  q.move('body',0,-2.6*sit-.3*kick,1.1*sit+.9*kick)
  q.turn('body',-20*sit-2*kick);q.turn('chest',2*sit-3*howl-2*kick);q.turn('loin',-13*sit)
  q.turn('neck',7*sit-11*howl-7*kick+4*aim);q.turn('head',11*sit-46*howl+1.2*hum-11*kick)
  q.turn('jaw',15*hold(t,.5,.8,1.2,1.3)+2*hum+27*q.key([[1.25,0],[1.4,1],[1.58,1],[1.85,0]]))
  curl(q,6*sit-16*sit)
  for(const n of names)if(!front(n))tread(q,n,{pitch:-34*sit,sit:true})
  ear3(q,[6*howl-16*kick,4*howl,2*howl],[4*howl])
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.75],[.45,0]]),late=q.key([[.04,0],[.16,1,'out'],[.45,0]])
  q.move('body',.5*k,-.7*k,1.1*k)
  q.turn('body',-2*k,0,-3*k);q.turn('chest',-3*k,-5*k,-3*k);q.turn('loin',-7*k,4*k)
  q.turn('neck',-5*k,-7*late);q.turn('head',6*k,-15*late,8*late)
  ear3(q,[-14*k,-6*late,-4*late],[12*k,5*late])
  curl(q,-20*late,8*late)
 },
 // It rises curled up like a sleeping dog, opens from the forelegs to the tail, and shakes itself dry.
 summon(q){
  const {t}=q,late=(a,b)=>1-smooth((t-a)/(b-a)),k=late(.42,.86),h=late(.5,.92),e=late(.55,.98)
  const over=beat(t,.96,.12)
  q.move('body',0,-1.5*k)
  q.turn('body',6*k);q.turn('chest',13*k-3*over);q.turn('loin',-19*k)
  q.turn('neck',20*h-5*over);q.turn('head',22*h-3*over)
  curl(q,-26*e)
  ear3(q,[-10*h,0,0],[-4*h]);q.turn('tag',48*h)
  const shake=i=>hold(t,.88+.03*i,.95+.03*i,1.02+.02*i,1.17)*sin((t-.88-.03*i)*tau*6)
  q.turn('head',0,4*shake(0),13*shake(0));q.turn('chest',0,0,6*shake(1));q.turn('loin',0,0,-6*shake(2));curl(q,0,9*shake(3))
  for(const n of names)q.foot(n,{hang:late(.6,.86),x:sign(n)*(front(n)?-1:1.2)*k,y:(front(n)?4.2:3.4)*k,z:(front(n)?1.5:-3)*k,pitch:(front(n)?60:30)*k})
 },
 // The forelegs buckle and the chest sinks. The hound tips onto its left side and its paws slide out
 // over the floor. The head comes down last, onto the ear below it, and the upper ear drops over the cheek.
 death(q){
  const {t}=q
  const gasp=beat(t,.1,.12),kneel=q.key([[.08,0],[.4,1,'in'],[.75,0]]),roll=q.key([[.32,0],[.74,1,'in'],[.8,.965,'out'],[.88,1,'in']])
  const fall=q.key([[.5,0],[.86,1,'in'],[.92,.86,'out'],[1,1,'in']]),flop=q.key([[.6,0],[.92,1.08,'in'],[1.03,1]])
  q.move('body',3*roll,.4*gasp+q.key([[.08,0],[.38,-3.2,'in'],[.74,-6.4],[.8,-6.2,'out'],[.88,-6.4,'in']]),-1*kneel)
  q.turn('body',-4*gasp+13*kneel,0,90*roll)
  q.turn('chest',4*kneel+5*roll);q.turn('loin',-10*roll)
  // The neck holds the head upright a moment longer than the body.
  const keep=q.key([[.36,0],[.62,1],[.95,0,'in']])
  q.turn('neck',-10*gasp-14*kneel+8*roll,30*roll-14*fall,-8*keep)
  q.turn('head',-6*gasp-8*kneel+4*roll,8*roll-14*fall,-10*keep)
  q.turn('tag',0,0,-60*roll)
  q.turn('jaw',q.key([[0,0],[.14,16],[.5,8],[.95,12]]))
  // The paws keep to the floor in world space while the body turns over them.
  const side=(n,x,y,z,pitch)=>q.foot(n,{x:x*roll,y:y*sin(PI*roll/2),z:z*roll-(front(n)?1.5*kneel:0),pitch:pitch*roll,roll:90*roll})
  side('left_0',-7,0,1.5,20);side('right_0',-3.5,3.2,-2.5,10)
  side('left_1',-7,0,-2,0);side('right_1',-2,3.4,1.5,0)
  const tuck=q.key([[.34,0],[.56,1.25],[.86,.95],[1,.6]])
  q.turn('ear_left',0,0,2*flop);q.turn('lobe_left',0,0,14*tuck);q.turn('silk_left',0,0,22*tuck)
  q.turn('ear_right',-2*flop-26*beat(t,.66,.22),0,-6*flop);q.turn('lobe_right',0,0,-30*flop);q.turn('silk_right',0,0,-9*flop)
  ;[12,10,5,-4].forEach((v,i)=>q.turn('tail_'+i,-6*gasp-4*flop,v*flop))
 }
}
// Springs let loose parts trail. A dead weight swings less.
let clip='idle'
const loose=(bone,hz,damp,limit,still=.3)=>({bone,hz,damp,get limit(){return clip==='death'?still:clip==='attack'?limit*.5:limit}})
export default {
 id:'basalt_hound',
 description:'A lean, noble sighthound of basalt with a matte violet saddle, very long hanging ears and a crystal tag on its collar.',
 attack:'The hound bows with its chest low and its rump high, trembles, then leaps forward and snaps its long jaws shut.',
 center:12,span:44,
 props:{friend:true,airborne:false,collision:{width:.8,height:1.3},muzzle:[12,-19.5],movement:'A loose trot turns into a stretched gallop. The spine folds and opens while the long ears stream a beat behind the head.'},
 lengths:{idle:5,walk:.7,run:.5},
 paints,
 legs:Object.fromEntries(names.map(n=>[n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'foot_'+n,...!front(n)&&{toe:'toe_'+n}}])),
 follow:[
  loose(['ear_left','ear_right'],2.8,.34,30),
  loose(['lobe_left','lobe_right'],2.4,.3,34),
  loose(['silk_left','silk_right'],2.2,.28,34),
  loose('tag',3.2,.2,40),
  loose(['tail_2','tail_3'],3,.3,26)
 ],
 touch:[['jaw','head']],
 build,
 pose(q){clip=q.action;clips[clip](q);if(clip!=='death')hang(q)}
}
