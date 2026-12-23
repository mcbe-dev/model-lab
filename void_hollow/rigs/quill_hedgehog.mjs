import {sides,side,hold,beat,wave,smooth,step,gaits,tau,corners,solid} from './kit.mjs'
import {patch,rock,violet,gem,ivory} from './paints.mjs'
import {arc,euler,unit,mul,boneMatrices,cubeMatrix} from './matrix.mjs'
// A small round hedgehog. The dome is dark basalt under rows of violet quills, the face and the skirt of
// belly fur are soft violet, the paws are dark again.
const V=violet,R=rock,ink='05030b'
// Soft fur: light falls from above and breaks up in clumps two texels wide.
const pelt=(f,seed=1,{lit=0,rim=4}={})=>{
 const n=f.noise(seed)
 if(f.face==='bottom')return V[n>.6?1:0]
 if(f.face==='top')return V[f.edge===0&&Math.min(f.w,f.h)>3?(n>.35?rim:3):n>.42?3:2]
 if(f.y===0)return V[n>.12?rim:3]
 const v=f.y/Math.max(1,f.h-1)+(n-.5)*.36-lit
 return V[v<.38?3:v<.8?2:1]
}
const hard=(f,seed=5,{rim=6,lit=0}={})=>{
 const n=f.noise(seed)
 if(f.face==='bottom')return R[n>.6?2:1]
 if(f.face==='top')return R[f.edge===0&&Math.min(f.w,f.h)>2?rim:n>.5?5:4]
 if(f.y===0&&f.h>1)return R[rim]
 const v=f.y/Math.max(1,f.h-1)+(n-.5)*.4-lit
 return R[v<.4?4:v<.8?3:2]
}
// Painted quills between the real ones. The strokes run back over the top and the flanks and down the
// rump, in staggered rows with a violet point.
const bed=(f,seed=1)=>{
 if(f.face==='bottom')return R[f.noise(seed)>.6?2:1]
 const end=f.face==='front'||f.face==='back',along=end?f.j:f.k,across=f.face==='top'||end?f.i:f.j
 const row=Math.floor(along/4),at=along%4,c=(across+(row&1)*2)%4,n=patch(across+2*(row&1),row,seed,4)
 if(at===3)return c===1?V[n>.4?3:2]:c===2?V[1]:R[1]
 if(at===0)return R[c===1||c===2?3:1]
 return R[c===0?1:c===1?at===1?5:6:c===2?at===1?4:5:3]
}
// One quill: basalt root, violet shaft, pale or glowing point. f.j counts down from the tip.
const quill=(glow,wide)=>f=>{
 const j=f.j,k=j/(f.H-1),lit=f.side===4||f.side===1||wide&&f.side===3&&f.x===0?1:0
 if(f.face==='bottom')return R[1]
 if(glow&&j===0)return gem[lit?6:5]
 if(glow&&j===1)return gem[lit?4:3]
 if(wide&&j===0)return V[f.i===0?3:4]
 if(j===0)return V[4]
 if(k<.3)return V[lit?3:2]
 if(k<.55)return V[lit?2:1]
 return R[k<.8?4+lit:2]
}
const legs=Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>[side(s)+'_'+i,{hip:'leg_'+side(s)+'_'+i,foot:'foot_'+side(s)+'_'+i}])))
const top=['quills_front','quills_crown','quills_mid','quills_back','quills_rear','quills_rump']
// The lowest corner of a pose without the legs. The ball and the fallen body rest on it. The build adds
// effect bones of its own to the list, they do not count.
let parts=[]
const lowest=q=>{
 const own=solid(parts),mats=boneMatrices(own,q.bones)
 return Math.min(...own.filter(b=>!/^(leg|foot)_/.test(b.name)).flatMap(b=>b.cubes.flatMap(c=>corners(c,mul(mats[b.name],cubeMatrix(c))))).map(v=>v[1]))
}
// The roll: angle, way and height over the floor. It springs up for the somersault and again after the hit.
// From 2.04 on the ball rolls on the floor, there the way is the angle times the radius.
const spin=[[.36,0],[.65,54,'in'],[1.42,360,'linear'],[1.48,360],[2.04,118,'linear'],[2.24,46,'linear'],[2.49,0,'out']]
const way=[[.38,0],[.65,4,'in'],[1.42,15.5,'linear'],[1.5,16,'out'],[2.04,14.2,'linear'],[2.24,5.6,'linear'],[2.49,0,'out']]
const hop=[[.38,0],[.6,1,'out'],[1.02,5.5,'out'],[1.42,1.5,'in'],[1.5,1.5],[1.76,4,'out'],[2.04,.2,'in'],[2.3,0],[2.44,1.1]]
export default {
 id:'quill_hedgehog',
 description:'A small round hedgehog under a dome of layered quills, basalt at the root and violet at the point. A few old quills glow at the tip.',
 attack:'The hedgehog tucks into a ball, springs forward in one full somersault, hits with its bristling quills, bounces off and rolls home.',
 center:8,span:36,
 props:{friend:true,airborne:false,collision:{width:.7,height:.75},movement:'Tiny feet patter under the round body. The quills bounce a little behind every step.'},
 lengths:{idle:5,walk:.8,run:.4},
 paints:{
  hedgehog_bed:f=>bed(f,1),
  hedgehog_rump:f=>bed(f,2),
  hedgehog_quill:quill(false),
  hedgehog_broad:quill(false,true),
  hedgehog_spark:quill(true),
  hedgehog_belly:f=>pelt(f,3,{rim:2}),
  hedgehog_skirt:f=>f.side<4&&f.y===f.h-1&&f.around%3===0?V[0]:pelt(f,4,{lit:.2}),
  hedgehog_face:f=>pelt(f,5,{lit:.1}),
  hedgehog_socket:f=>f.face==='front'?R[f.noise(2)>.5?2:1]:pelt(f,6),
  hedgehog_cheek:f=>pelt(f,7,{lit:.3}),
  hedgehog_hood:f=>f.side<4&&f.y===f.h-1&&f.face==='front'?V[f.x%3?2:3]:bed(f,3),
  hedgehog_snout:f=>f.face==='top'?V[f.X<1?2:4]:pelt(f,9,{lit:.45}),
  hedgehog_nose:f=>f.face==='front'?(f.y===0?R[f.x===0?6:5]:ink):R[f.face==='top'?6:1],
  hedgehog_ear:f=>f.face==='front'&&(f.y===1||f.y===2)?V[f.y-1]:pelt(f,10,{lit:.35}),
  hedgehog_ear_rim:f=>pelt(f,10,{lit:.35}),
  hedgehog_leg:f=>hard(f,11),
  // Dark paws. Only the claw of the middle toe is pale.
  hedgehog_paw:f=>f.face==='front'?f.x===1?ivory[1]:R[3]:f.face==='top'&&f.k<2?R[f.i===1?2:5]:hard(f,12)
 },
 legs,
 follow:[
  {bone:['ear_left','ear_right'],hz:3.4,damp:.4,limit:24},
  {bone:top,hz:3.6,damp:.32,limit:9},
  {bone:['quills_left','quills_right','quills_hip_left','quills_hip_right'],hz:3.4,damp:.38,limit:7}
 ],
 // The limp fringe of the forehead lies over the ears.
 touch:[['quills_brow','ear_']],
 build(part,p){
  parts=p.bones
  const body=part('body',null,[0,7.5,1])
  // Remember the boxes of the dome, so that every quill can grow out of the real surface.
  const shell=[]
  const mass=(bone,x,y,z,w,h,d,paint)=>{bone(x,y,z,w,h,d,paint);shell.push([[x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2]])}
  mass(body,0,3,0,12,8,9,'hedgehog_bed')
  mass(body,0,4,.4,14,5,7,'hedgehog_bed')
  mass(body,0,9,.3,10,3,8,'hedgehog_bed')
  mass(body,0,11,.5,7,2,6,'hedgehog_bed')
  mass(body,0,4,-4,10,7,2,'hedgehog_bed')
  body(0,2,0,9,2,9,'hedgehog_belly')
  for(const s of sides){
   body(s*6.2,2.3,-1.9,2,3,3,'hedgehog_skirt',[0,0,-s*16])
   body(s*6.4,2,1.6,2,3,4,'hedgehog_skirt',[0,0,-s*20])
  }
  const rump=part('rump','body',[0,8,3.5])
  mass(rump,0,3,5,11,7,4,'hedgehog_rump')
  mass(rump,0,4,7.2,8,5,2,'hedgehog_rump')
  mass(rump,0,9,4.6,8,2,3,'hedgehog_rump')
  rump(0,2.5,5.2,8,2,4,'hedgehog_belly')
  for(const s of sides)rump(s*5.4,2.3,5.4,2,3,3,'hedgehog_skirt',[0,-s*20,-s*16])
  const tail=part('tail','rump',[0,4,7.8])
  tail(0,2.8,8.4,2,2,2,'hedgehog_skirt',[-24,0,0])
  // A quill leaves the dome at the angles a (from the top to the side) and b (towards the front), leans
  // back by `lean` and keeps one unit of its root in the hide.
  const mid=[0,6.6,1.2]
  const grow=(bone,a,b,length,{lean=1.1,thick=[1,1],paint='hedgehog_quill',drop=0}={})=>{
   const A=a*Math.PI/180,B=b*Math.PI/180
   const d=[Math.sin(A)*Math.cos(B)+1e-6,Math.cos(A)*Math.cos(B)+1e-6,-Math.sin(B)+1e-6]
   const reach=Math.max(...shell.map(([lo,hi])=>{
    let near=0,far=99
    for(let i=0;i<3;i++){const p=(lo[i]-mid[i])/d[i],q=(hi[i]-mid[i])/d[i];near=Math.max(near,Math.min(p,q));far=Math.min(far,Math.max(p,q))}
    return far>near?far:0
   }))
   const way=unit([d[0],d[1]-drop,d[2]+lean]),c=mid.map((v,i)=>v+d[i]*(reach-.6)+way[i]*(length/2-.4))
   bone(c[0],c[1]-length/2,c[2],thick[0],length,thick[1],paint,euler(arc([0,1,0],way)).map(v=>+v.toFixed(2)))
  }
  // Rows from the shoulders to the tail: angle to the side, length, and 1 for a wide, 2 for a glowing quill.
  const rows=[
   ['quills_front','body',[0,11.4,-3],44,[[0,5,2],[-30,5],[30,5,1],[-60,4,1],[60,4]]],
   ['quills_crown','body',[0,12.6,-1.2],21,[[-14,5,1],[15,6],[-43,5],[42,5,1]]],
   ['quills_mid','body',[0,12.8,.8],0,[[0,6,2],[-29,5,1],[29,5],[-57,5],[57,5,2]]],
   ['quills_back','body',[0,12.4,2.8],-20,[[-15,6],[14,5,1],[-43,5,2],[43,5]]],
   ['quills_rear','rump',[0,10.6,4.6],-40,[[0,6,1],[-31,5],[31,5,2],[-62,4],[62,4]]],
   ['quills_rump','rump',[0,8.6,7],-62,[[-24,5],[24,5],[-74,4,1],[74,4,1],[0,4,1]]]
  ]
  const looks=[{},{thick:[2,1],paint:'hedgehog_broad'},{paint:'hedgehog_spark'}]
  for(const [name,up,at,b,list] of rows){
   const row=part(name,up,at)
   for(const [a,l,look=0] of list)grow(row,a,name==='quills_rump'&&!a?-84:b,l,{...looks[look],lean:b<-30?.7:1.1,drop:b<-30?.15:0})
  }
  for(const s of sides){
   const flank=part('quills_'+side(s),'body',[s*6.4,7,-1])
   for(const [a,b,l,look=0] of [[84,32,4],[74,9,5,1],[100,12,4]])grow(flank,s*a,b,l,{...looks[look],drop:.15})
   const hip=part('quills_hip_'+side(s),'rump',[s*5.6,7,4.4])
   for(const [a,b,l,look=0] of [[74,-16,5],[100,-14,4,1],[88,-40,4]])grow(hip,s*a,b,l,{...looks[look],lean:.8,drop:.15})
  }
  // The face is a short cone: skull, round cheeks and a pointed snout around the deep socket. The dark
  // hood of the dome comes down over the forehead, so the soft violet mask stands out below it.
  const head=part('head','body',[0,8.4,-3])
  head(0,4.5,-4.8,10,9,5,'hedgehog_socket')
  head(0,4.7,-4.3,12,6,3,'hedgehog_face')
  head(0,12.3,-4.9,8,2,5,'hedgehog_hood')
  head(0,4.2,-7.2,8,8,1,'iris')
  head(0,3.2,-6.4,8,1,3,'hedgehog_belly')
  for(const s of sides){
   head(s*5.1,4,-6.8,2,5,3,'hedgehog_cheek',[0,0,-s*8])
   head(s*4.9,8.4,-6.6,2,4,2,'hedgehog_face',[0,0,s*7])
   head(s*6.5,4.6,-5.2,2,3,2,'hedgehog_cheek',[0,-s*18,-s*20])
  }
  const lids=part('brow','head',[0,12.4,-6.6])
  for(const s of sides)lids(s*2.6,11.9,-7.1,5,2,2,'hedgehog_hood',[0,0,s*9])
  const fringe=part('quills_brow','head',[0,13.4,-5.4])
  for(const [x,z,l,look=0,t=38] of [[0,-6.6,4,1],[-2.5,-6.4,4],[2.5,-6.4,4],[-4.6,-5.8,4],[4.6,-5.8,4],[-1.4,-4.4,5,0,34],[1.4,-4.4,5,0,34],[-3.6,-4,4,1,34],[3.6,-4,4,1,34]]){
   const n=unit([Math.sin(x*.12),1,Math.tan(t*Math.PI/180)]),y=13.5-Math.abs(x)*.14
   fringe(x+n[0]*(l/2-1),y+n[1]*(l/2-1)-l/2,z+n[2]*(l/2-1),looks[look].thick?.[0]??1,l,1,looks[look].paint??'hedgehog_quill',euler(arc([0,1,0],n)).map(v=>+v.toFixed(2)))
  }
  const snout=part('snout','head',[0,3.4,-7])
  snout(0,1.6,-7.8,5,3,4,'hedgehog_snout',[-5,0,0])
  snout(0,2,-10.2,4,2,3,'hedgehog_snout',[-9,0,0])
  snout(0,1.2,-7.6,3,1,5,'hedgehog_belly',[-7,0,0])
  const nose=part('nose','snout',[0,3.4,-11.4])
  nose(0,2.7,-12,2,2,1,'hedgehog_nose',[-9,0,0])
  for(const s of sides){
   const ear=part('ear_'+side(s),'head',[s*4.9,11.4,-5.4])
   // Two crossed plates make a round ear.
   ear(s*5.9,11.4,-5.7,2,4,1,'hedgehog_ear',[0,-s*14,s*22])
   ear(s*5.9,12.4,-5.4,4,2,1,'hedgehog_ear_rim',[0,-s*14,s*22])
   for(const i of [0,1]){
    const z=i?5.2:-1.4,x=s*(i?4:3.7),n=side(s)+'_'+i
    const leg=part('leg_'+n,i?'rump':'body',[x,3.2,z])
    leg(x,.8,z,3,3,3,'hedgehog_leg')
    const foot=part('foot_'+n,'leg_'+n,[x,1,z])
    foot(x,0,z-.6,3,1,4,'hedgehog_paw')
   }
  }
 },
 pose(q){
  const {t,u,move:m,turn:r}=q
  // Positive a raises the quills on end, negative a lays them flat along the back.
  const bristle=(a,rows=top)=>{
   for(const n of rows)r(n,a)
   r('quills_brow',a*.7)
   for(const s of sides){r('quills_'+side(s),0,s*a*.6);r('quills_hip_'+side(s),0,s*a*.6)}
  }
  // The ball: the head swings down in front of the chest and comes to rest under it. The paws are drawn up between the head and the belly, the snout lies along the belly.
  const tuck=a=>{
   const out=Math.sin(Math.PI*a)
   r('head',72*a);m('head',0,-2.2*a-.6*out,-1.2*out);r('snout',36*a);m('snout',0,0,2.2*a);r('tail',-30*a);r('quills_brow',-30*a)
   for(const n in q.legs){const fore=n.endsWith('0');q.foot(n,{hang:Math.min(1,a*3),y:(fore?1.7:2.1)*a,z:(fore?4.8:2.8)*a,pitch:-4*a})}
   for(const s of sides)r('ear_'+side(s),-42*a,0,s*8.5*a)
  }
  // Put the body on the floor, or `over` above it. k fades from standing on the feet.
  const settle=(k=1,over=0)=>m('body',0,(over-lowest(q))*k,0)
  if(q.action==='idle'){
   // Two slow breaths, two bouts of sniffing, one ripple of the quills and one twitch of an ear.
   const b=wave(u,0,2),sniff=hold(t,.5,.75,1.5,1.8)+hold(t,3.15,3.35,3.8,4.1),look=hold(t,.4,1,1.7,2.3),peer=hold(t,2.9,3.4,3.9,4.6)
   m('body',0,.16*b,0);r('rump',.8*wave(u,.12,2));m('head',0,.1*wave(u,-.08,2),0)
   r('head',-1.2*wave(u,-.08,2)-5*look+4*peer,-9*look+7*peer,-3*look+4*peer)
   r('snout',-4*sniff+4.5*sniff*wave(t,0,5),3*sniff*wave(t,.1,2.5));r('nose',9*sniff*wave(t,.15,5))
   top.forEach((n,i)=>r(n,16*beat(t,2.3+.11*i,.24)-1.2*wave(u,-.04*i,2)));r('quills_brow',14*beat(t,2.2,.22))
   for(const s of sides){r('quills_'+side(s),0,s*9*beat(t,2.55,.26));r('quills_hip_'+side(s),0,s*9*beat(t,2.75,.26))}
   r('ear_left',-8*beat(t,4.45,.12),0,24*beat(t,4.42,.1)+14*beat(t,4.62,.09));r('ear_right',0,0,-6*beat(t,4.5,.1))
   r('tail',0,12*beat(t,2.95,.12)-12*beat(t,3.12,.12))
  }else if(q.action==='walk'){
   // Two quick rounds of tiny steps. The round body waddles over whichever side carries it.
   for(const n in gaits.walk){const s=step(2*u,{at:gaits.walk[n],duty:.6,stride:3.2,lift:1.1,heel:6,roll:9});q.foot(n,{z:s.z,y:s.y,pitch:s.pitch*.6})}
   m('body',.4*wave(u,.08,2),.15+.22*wave(u,.1,4),0);r('body',.8*wave(u,.02,4),2.4*wave(u,0,2),3.4*wave(u,.1,2))
   r('rump',0,-3.4*wave(u,-.04,2),1.2*wave(u,0,2));r('tail',0,9*wave(u,-.2,2))
   r('head',1.4*wave(u,.22,4),-1.6*wave(u,0,2),-3*wave(u,.08,2));r('snout',1.6*wave(u,.05,4));r('nose',3*wave(u,.3,4))
   top.forEach((n,i)=>r(n,2.4*wave(u,-.05*i-.1,4)))
  }else if(q.action==='run'){
   // A low bound. The back rounds while the feet gather and stretches while they reach.
   const reach=wave(u,.18)
   for(const n in gaits.bound){const s=step(u,{at:gaits.bound[n],duty:.36,stride:3.8,lift:1.5,heel:3,roll:8}),fore=n.endsWith('0');q.foot(n,{z:s.z+(fore?-.8:1),y:s.y,pitch:s.pitch*.45})}
   m('body',0,.5+.55*wave(u,-.02,2)+.2*reach,-.3*reach);r('body',3.5*wave(u,.4))
   r('rump',6*wave(u,.12));r('head',-3-3.4*wave(u,.36));r('snout',-3+2*wave(u,.1));r('tail',10*wave(u,0))
   bristle(-15);top.forEach((n,i)=>r(n,3*wave(u,-.07*i)))
   for(const s of sides)r('ear_'+side(s),16,0,s*8)
  }else if(q.action==='jump'){
   // Squat, pop off all four feet, gather the paws.
   const down=hold(t,0,.1,.1,.2),up=smooth((t-.12)/.12),a=smooth((t-.24)/.24)
   for(const n in q.legs){const fore=n.endsWith('0');q.foot(n,{hang:up,y:(1.1*a-.5*up*(1-a)),z:(fore?.7:-.9)*a+(fore?-.3:.6)*up*(1-a),pitch:(fore?-10:16)*a+(fore?0:20)*up*(1-a)})}
   m('body',0,-.9*down+1.6*up,0);r('body',1.5*down-9*up*(1-a)-2*a);r('head',2*down-8*up*(1-a)+16*a);r('snout',-7*down);r('rump',-9*a)
   bristle(-8*up*(1-a)+12*a-6*down)
  }else if(q.action==='attack'){
   // Crouches, springs into a somersault, bounces off the target and rolls home on its back.
   const a=hold(t,.28,.6,2.13,2.48),low=hold(t,0,.22,.24,.42)
   // It opens in a little hop and the paws come down with the body.
   tuck(a);for(const n in q.legs)q.foot(n,{hang:hold(t,.3,.42,2.4,2.5)})
   m('body',0,-.7*low,.8*low);r('body',3*low)
   bristle(8*low-18*a+38*hold(t,1.34,1.5,1.54,1.84))
   r('body',q.key(spin));settle(hold(t,.24,.36,2.42,2.5),q.key(hop));q.drift(0,0,-q.key(way))
  }else if(q.action==='ranged'){
   // The brow drops and row after row stands up and shivers. At 1.40 all rows snap forward.
   const a=hold(t,.25,1.1,1.3,1.4),b=q.key([[1.32,0],[1.4,1,'in'],[1.5,1.1],[1.75,.5],[2.3,0]]),back=q.key([[1.38,0],[1.5,1,'out'],[1.75,-.15],[2.2,0]]),shiver=hold(t,.8,1.15,1.3,1.38)*wave(t,0,8)
   r('head',6*a-5*back);m('body',0,-.5*a+.2*b,.7*a+1.1*back);r('body',2.4*a-4*back);r('rump',-4*a+4*back);r('snout',-5*a+4*back)
   top.forEach((n,i)=>r(n,-20*hold(t,.35+.09*i,.8+.09*i,1.3,1.4)+(i?26-2*i:19)*b+3*shiver*(i%2?-1:1)))
   r('quills_brow',-14*a+18*b+2.4*shiver)
   for(const s of sides){r('quills_'+side(s),0,s*(-16*a+26*b+3*shiver));r('quills_hip_'+side(s),0,s*(-14*a+22*b-3*shiver));r('ear_'+side(s),18*a-14*back)}
   r('tail',-14*a+16*back)
  }else if(q.action==='hit'){
   const a=q.key([[0,0],[.08,1,'out'],[.15,.85],[.32,-.12],[.45,0]]),flare=q.key([[0,0],[.07,1,'out'],[.2,.9],[.45,0]])
   m('body',.3*a,-.35*a,1.1*a);r('body',-5*a,3*a,3*a);r('head',11*a,-6*a,-4*a);r('snout',-6*a);r('rump',-6*a);bristle(24*flare);r('tail',-16*a)
   for(const s of sides)r('ear_'+side(s),18*a,0,-s*10*a)
  }else if(q.action==='death'){
   // Shrinks into half a ball, rolls over its side onto its back and opens again. The quills lose their
   // hold and the paws stay in the air.
   const a=q.key([[.2,0],[.53,.5,'in'],[.8,1.02,'out'],[.92,1]]),flat=smooth((t-.4)/.45),half=hold(t,.05,.35,.6,1)
   tuck(.38*half);for(const n in q.legs)q.foot(n,{hang:smooth((t-.2)/.25),y:1.5*flat})
   m('body',-6*a,0,0);r('body',0,0,-180*a);r('snout',-10*flat);m('snout',0,.9*flat,0);bristle(-22*flat);r('quills_brow',-19*flat)
   for(const s of sides){r('quills_'+side(s),0,-s*4*flat);r('quills_hip_'+side(s),0,-s*6*flat);r('ear_'+side(s),0,0,-s*60*flat)}
   settle(smooth(half*2+a*2),.1)
  }else if(q.action==='summon'){
   // Rises as a ball, opens from the nose to the tail and shakes the quills into place.
   const a=1-smooth((t-.62)/.36),shake=hold(t,.86,.94,1,1.17)*Math.sin(tau*(t-.86)*9)
   tuck(a);bristle(6*a+10*beat(t,1,.14))
   r('body',0,3*shake,5*shake);r('head',0,-3*shake,-4*shake);settle(smooth(a*2))
  }
 }
}
