// Hollow Sentinel: a guardian of dressed basalt. Loose rings carry its chest and two great fists hang in the air.
import {side,sides,clamp,smooth,mix,wave,beat,hold,tau,corners} from './kit.mjs'
import {rock,gem,ivory,violet,patch} from './paints.mjs'
import {mul,apply,linear,invert,rotation,euler,sub,boneMatrix} from './matrix.mjs'
const tone=n=>rock[clamp(n,0,6)]
// Joints that split a length into stones of about `size` texels. Every other course is shifted.
const cuts=(n,size,row)=>{
 const k=Math.max(1,Math.round(n/size))
 return [0,...Array.from({length:k-1},(_,i)=>Math.round((i+1+(row&1?.2:-.2))*n/k)),n]
}
const find=(list,v)=>list.findLastIndex(a=>a<=v)
// Dressed stone in large blocks with sunk joints. Each block has a lit upper and left edge, a calm field
// in three close tones and a shaded foot. A chip moves the lit edge down by one texel.
const stone=({seed=1,base=4,len=9,course=5}={})=>f=>{
 const n=f.noise(seed),field=base+(n>.8?1:n>.3?0:-1)
 if(f.face==='bottom')return tone(f.edge?field-2:n>.55?2:1)
 const flat=f.face==='top',rows=cuts(f.h,flat?99:course,1),row=find(rows,f.y)
 const cols=cuts(f.w,len,row),col=find(cols,f.x)
 const x=f.x-cols[col],w=cols[col+1]-cols[col],y=f.y-rows[row],h=rows[row+1]-rows[row]
 if(x===w-1&&col<cols.length-2)return tone(1)
 if(flat){
  if(f.y===f.h-1)return tone(6)
  if(f.y===0)return tone(base)
  return tone(x===0||f.x===f.w-1?5:field)
 }
 if(y===h-1&&row<rows.length-2)return tone(1)
 const chip=h>3&&patch(f.around,row,seed+9,2)>.86
 if(y===0)return tone(chip?base-2:row?5:6)
 if(chip&&y===1)return tone(6)
 if(f.y===f.h-1)return tone(base-3)
 if(x===0||f.side===0&&f.x===f.w-1)return tone(5)
 if(f.x===f.w-1)return tone(base-2)
 return tone(field)
}
// Matte violet enamel: a lit upper edge, a shaded foot and thin cell walls.
const enamel=({seed=5,cell=6}={})=>f=>{
 const n=f.noise(seed)
 if(f.face==='bottom')return violet[n>.8?2:n>.45?1:0]
 if(f.face==='top'){
  if(f.y===f.h-1||f.x===0)return violet[4]
  if(f.y===0||f.x===f.w-1)return violet[1]
  if(f.edge===1&&Math.min(f.w,f.h)>6)return violet[1]
  return violet[n>.76?4:n>.28?3:2]
 }
 if(f.h===1)return violet[n>.4?4:3]
 if(f.y===0)return violet[4]
 if(f.y===f.h-1)return violet[1]
 if(f.w>7&&f.x%cell===cell-1&&f.x<f.w-2)return violet[1]
 if(f.x===f.w-1)return violet[1]
 return violet[n>.34?3:2]
}
const glyph=[
 '...........',
 '.....o.....',
 '....o4o....',
 '...oo6oo...',
 '...oo7oo...',
 '....o5o....',
 '.....o.....'
]
const paints={
 sent_stone:stone(),
 sent_slab:stone({seed:2,len:11}),
 sent_plate:stone({seed:3,base:5,len:99,course:99}),
 // A crease halfway down turns each finger slab into two segments.
 sent_finger:f=>f.side<4&&f.h>6&&f.y===3?rock[1]:f.side<4&&f.h>6&&f.y===4?rock[f.edge?5:4]:stone({seed:4,base:5,len:99,course:99})(f),
 // A stone frame around a violet field.
 sent_inlay:f=>f.side<4&&f.edge>0?violet[f.y===1?4:f.y===f.h-2?1:f.noise(5)>.34?3:2]:stone({seed:3,base:5,len:99,course:99})(f),
 // Joints and necks stay in shadow.
 sent_dark:f=>rock[f.side<4&&f.y===0?3:f.noise(6)>.6?2:1],
 // The core of the chest: dark behind the head, masonry at the back.
 sent_core:f=>f.face==='front'||f.face==='top'?rock[f.noise(6)>.6?2:1]:stone({seed:8})(f),
 sent_glyph:f=>{
  const c=f.face==='front'?glyph[f.y]?.[f.x]:undefined
  if(c==='o')return rock[1]
  if(c&&c!=='.')return gem[+c]
  if(f.face==='front'&&f.y>1&&glyph[f.y-1]?.[f.x]==='o')return rock[6]
  return stone({seed:7,base:5,len:99,course:99})(f)
 },
 sent_enamel:enamel(),
 sent_glow:f=>f.side>=4?gem[f.edge===0?2:5]:gem[f.y===0?4:3],
 sent_tip:f=>ivory[f.face==='top'?5:f.y===0?4:3]
}
// A curve through marks [time,value,kind] that keeps its speed at every mark. A 'stop' rests there. A 'hit'
// arrives at full speed and then lies still. With `loop` the marks repeat after one whole turn.
const flow=(t,list,loop)=>{
 const n=list.length,at=i=>{const lap=loop?Math.floor(i/n):0,[a,b,kind]=list[loop?i-lap*n:clamp(i,0,n-1)];return [a+lap,b,kind]}
 if(loop)t-=Math.floor(t)
 else if(t<=list[0][0])return list[0][1]
 else if(t>=list[n-1][0])return list[n-1][1]
 const i=list.findLastIndex(m=>m[0]<=t),[a,b]=[at(i),at(i+1)],d=b[0]-a[0],x=(t-a[0])/d
 const speed=(k,into)=>{
  const [p,m,q]=[at(k-1),at(k),at(k+1)]
  if(m[2]==='hit')return into?1.6*(m[1]-p[1])/(m[0]-p[0]):0
  return m[2]==='stop'||!loop&&(k===0||k===n-1)?0:(q[1]-p[1])/(q[0]-p[0])
 }
 const x2=x*x,x3=x2*x
 return (2*x3-3*x2+1)*a[1]+(x3-2*x2+x)*d*speed(i,false)+(3*x2-2*x3)*b[1]+(x3-x2)*d*speed(i+1,true)
}
// A cosine over the loop with its crest at `at`.
const crest=(u,at,cycles=1)=>Math.cos(tau*cycles*(u-at))
// A bend of the waist is shared by the two rings and the chest.
const bend=(q,x,y=0,z=0)=>{for(const [name,k] of [['ring_0',.3],['ring_1',.3],['chest',.4]])q.turn(name,x*k,y*k,z*k)}
// The fists float: their place and turn are given in the world, and the motion of the hips is taken out again.
const hips=[0,13,0],wrist=s=>[s*16.5,13,-1]
let knuckles
const fist=(q,s,[x,y,z],turn=[0,0,0],open=0)=>{
 const n=side(s),at=wrist(s),r=rotation(turn),o=linear(r,at)
 const world=r.map((v,i)=>i%4===3?at[i>>2]+[x,y,z][i>>2]-o[i>>2]:v)
 const m=mul(invert(boneMatrix({pivot:hips},q.bones.body)),world)
 q.move('hand_'+n,...sub(apply(m,at),at))
 q.turn('hand_'+n,...euler(m))
 q.turn('fingers_'+n,-46*open,0,0)
 q.turn('thumb_'+n,-14*open,0,s*14*open)
}
// Height offset that lays a turned fist on the floor.
const laid=turn=>-13-Math.min(...knuckles.map(v=>linear(rotation(turn),v)[1]))
// A heavy foot: it slides back at a steady speed, then lifts late and comes down flat.
const stomp=(u,{duty=.64,stride=9,lift=2.6,toe=9})=>{
 const p=u-Math.floor(u)
 if(p<duty)return {z:stride*(p/duty-.5),pitch:toe*smooth((p/duty-.8)/.2)}
 const x=(p-duty)/(1-duty),v=stride*(1-duty)/duty,x2=x*x,x3=x2*x
 return {
  z:(2*x3-3*x2+1)*stride/2+(x3-2*x2+x)*v-(3*x2-2*x3)*stride/2+(x3-x2)*v,
  y:lift*Math.sin(Math.PI*x**1.35)**.85,
  pitch:toe*(1-smooth(x/.4))-toe*.7*beat(x,.72,.28)
 }
}
const clips={
 idle(q,t,u){
  const breath=at=>.5-.5*Math.cos(tau*(u-at))
  q.move('body',.6*wave(u),-.7*breath(0),0)
  q.turn('body',0,0,.8*wave(u))
  q.move('ring_0',0,.2*breath(.06),0)
  q.move('ring_1',0,.25*breath(.1),0)
  q.move('chest',0,.35*breath(.14),0)
  bend(q,-1.6*breath(.1),0,-1.2*wave(u,-.05))
  const scan=flow(t,[[1.9,0,'stop'],[2.45,-13,'stop'],[2.75,-13,'stop'],[3.35,12,'stop'],[3.55,12,'stop'],[3.95,0,'stop']])
  const after=flow(t,[[2,0,'stop'],[2.6,-13,'stop'],[2.85,-13,'stop'],[3.45,12,'stop'],[3.6,12,'stop'],[4,0,'stop']])
  bend(q,0,after*.25)
  q.turn('head',1.2*breath(.12),scan,.4*wave(u,-.1)+scan*.12)
  for(const s of sides){
   q.move('shoulder_'+side(s),0,.4*breath(s>0?.16:.24),0)
   q.turn('shoulder_'+side(s),0,0,-s*1.6*breath(s>0?.2:.28))
  }
  const grasp=flow(t,[[.5,0,'stop'],[1.05,1,'stop'],[1.5,.85,'stop'],[1.72,-.12],[1.95,0,'stop']])
  fist(q,1,[.5*wave(u,.1),1.1*wave(u,-.08),.8*wave(u,.2)],[4*wave(u,.05),3*wave(u,-.2),3*wave(u,.12)])
  fist(q,-1,[.4*wave(u,.4,2),.8*wave(u,.3)+.45*wave(u,.05,2)+.8*grasp,-.7*wave(u,.55)-1.2*grasp],[-3*wave(u,.4)-9*grasp,4*wave(u,.3),-3*wave(u,.15,2)],grasp)
 },
 walk(q,t,u){
  for(const s of sides)q.foot(side(s),stomp(u+(s>0?0:.5),{stride:8}))
  const sink=(w)=>flow(w,[[0,-1.1],[.15,-2],[.34,-1.35],[.66,-.5],[.86,-.55]],1)
  const w=2*u
  q.move('body',1.4*crest(u,.3),sink(w),0)
  q.turn('body',1.5,4*crest(u,0),3.4*crest(u,.3))
  bend(q,2.5+1.6*crest(w,.2),-11*crest(u,.05),-4.2*crest(u,.33))
  q.turn('head',-2.5-1.4*crest(w,.24),6.5*crest(u,.06),1.2*crest(u,.36))
  for(const s of sides){
   const n='shoulder_'+side(s),lag=s>0?.3:.36
   q.move(n,0,.45*crest(w,lag+.3),0)
   q.turn(n,0,0,s*1.8*crest(w,lag))
   const k=s*(s>0?3.8:3.3),d=s>0?.11:.16
   fist(q,s,[.5*crest(u,.3+d),.55*sink(w-2*d)+.5*crest(u,.7*s),k*crest(u,d)],[8*s*crest(u,d+.2),2*crest(u,d),2.6*crest(u,.35+d)])
  }
 },
 run(q,t,u){
  for(const s of sides)q.foot(side(s),stomp(u+(s>0?0:.5),{duty:.54,stride:9.6,lift:3,toe:8}))
  const w=2*u,sink=w=>flow(w,[[0,-1.3],[.16,-2.3],[.36,-1.7],[.68,-.4],[.86,-.5]],1)
  q.move('body',1.3*crest(u,.27),sink(w),-1)
  q.turn('body',8,5*crest(u,0),4.4*crest(u,.27))
  bend(q,13+2.6*crest(w,.2),-13*crest(u,.05),-5*crest(u,.3))
  q.turn('head',-15-2*crest(w,.24),7.5*crest(u,.06),1*crest(u,.32))
  for(const s of sides){
   const n='shoulder_'+side(s),lag=s>0?.3:.38
   q.move(n,0,.6*crest(w,lag+.3),0)
   q.turn(n,0,0,s*2.4*crest(w,lag))
   const k=s*(s>0?5.4:4.8),d=s>0?.1:.15
   fist(q,s,[s*2.5,1+.7*sink(w-2*d),2+k*crest(u,d)],[14+12*s*crest(u,d+.2),0,s*-6+3*crest(u,.3+d)])
  }
 },
 attack(q,t){
  const back=flow(t,[[0,0],[.55,-9],[1.1,-14,'stop'],[1.5,34,'hit'],[1.56,31],[1.72,34,'stop'],[2.2,9],[2.5,0]])
  bend(q,back)
  q.move('body',0,flow(t,[[0,0],[.5,-1.6],[1.05,-1.1],[1.5,-3.4,'hit'],[1.57,-2.2],[1.68,-3,'stop'],[2.15,-1.2],[2.5,0]]),flow(t,[[0,0],[1.05,1.6,'stop'],[1.5,-2,'hit'],[1.75,-2,'stop'],[2.5,0]]))
  q.turn('body',flow(t,[[0,0],[1.05,-4,'stop'],[1.5,9,'hit'],[1.75,8,'stop'],[2.5,0]]),0,0)
  q.turn('head',flow(t,[[0,0],[.6,-6],[1.05,-8,'stop'],[1.42,-26],[1.52,-20],[1.6,-23],[1.75,-20,'stop'],[2.5,0]]),0,0)
  for(const s of sides){
   const late=s>0?0:.05
   const x=flow(t,[[0,0],[.4,2.5],[.9,-8.6,'stop'],[1.5,-9.7,'hit'],[1.75,-9.7,'stop'],[2.1+late,-3],[2.5,0]])
   const y=flow(t,[[0,0],[.12,-.6],[.45,12],[.72,31],[.88,38.2],[.98,39,'stop'],[1.1,36],[1.2,30],[1.3,20.5],[1.4,8.5],[1.5,laid([0,0,0]),'hit'],[1.72+late,laid([0,0,0]),'stop'],[2.05+late,2.5],[2.25+late,1.2],[2.5,0]])
   const z=flow(t,[[0,0],[.2,-4],[.45,-15],[.72,-15],[.88,-5.5],[.98,-4.5,'stop'],[1.1,-8.5],[1.2,-16.5],[1.3,-23.5],[1.4,-26],[1.5,-25.5,'hit'],[1.72+late,-25.5,'stop'],[2.1+late,-14],[2.5,0]])
   const r=flow(t,[[0,0],[.45,-55],[.72,-105],[.88,-143],[.98,-150,'stop'],[1.1,-137],[1.2,-108],[1.3,-66],[1.4,-24],[1.5,0,'hit'],[1.75+late,0,'stop'],[2.1+late,-16],[2.5,0]])
   fist(q,s,[s*x,y,z],[r,0,0])
  }
 },
 ranged(q,t){
  const pull=hold(t,.1,.85,1.38,1.42)
  q.move('body',0,flow(t,[[0,0],[.6,-.8],[1.3,-1.1,'stop'],[1.48,-1.9],[1.9,-1],[2.8,0]]),flow(t,[[0,0],[1.3,-.5,'stop'],[1.5,2.2],[2,1],[2.8,0]]))
  bend(q,flow(t,[[0,0],[1.3,2.5,'stop'],[1.5,-15],[1.75,-10],[2.1,-4],[2.8,0]]))
  q.turn('head',flow(t,[[0,0],[1.3,-1,'stop'],[1.48,-9],[1.8,-2],[2.8,0]]),0,0)
  for(const s of sides){
   const d=s>0?0:.07
   const x=flow(t,[[0,0],[.35,3.5],[.8,-1.5],[1.35,-2.8,'stop'],[1.52,6],[1.8+d,11.5],[2.3+d,4],[2.8,0]])
   const y=flow(t,[[0,0],[.35,6],[.8,19],[1.35,21,'stop'],[1.52,19],[1.8+d,6],[2.3+d,-.8],[2.8,0]])
   const z=flow(t,[[0,0],[.35,-10],[.8,-17],[1.35,-16.5,'stop'],[1.52,-14],[1.8+d,2],[2.3+d,2],[2.8,0]])
   const k=flow(t,[[0,0],[.8,1],[1.35,1,'stop'],[1.55,.75],[2+d,.1],[2.8,0]])
   fist(q,s,[s*x,y,z],[-88*k,0,s*78*k],flow(t,[[.3,0],[.9,.8,'stop'],[1.35,.65,'stop'],[1.5,1.1],[2.1,0,'stop']]))
  }
 },
 hit(q,t){
  const jolt=flow(t,[[0,0],[.08,1],[.2,.45],[.34,-.12],[.5,0]]),late=flow(t,[[0,0],[.05,0],[.15,1],[.32,.2],[.42,-.1],[.5,0]])
  q.move('body',0,-.6*jolt,.8*jolt)
  bend(q,-11*jolt,5*jolt,0)
  q.turn('head',-8*late,-4*jolt,3*late)
  for(const s of sides){
   const k=s>0?jolt:late
   fist(q,s,[s*1.2*k,.8*late,3.4*k],[9*k,0,s*-4*k])
  }
 },
 death(q,t){
  const drop=flow(t,[[.3,0,'stop'],[.55,.35],[.86,1,'hit'],[.94,.95],[1.04,1,'stop']])
  q.move('body',0,-7.4*drop,2.5*drop)
  q.turn('body',flow(t,[[.3,0],[.86,-9],[1.1,-6,'stop']]),0,0)
  // The lowest ring rests on the folded knees.
  q.move('ring_0',0,drop,0)
  q.move('ring_1',0,-.9*drop,0)
  q.move('chest',0,-.2*drop,0)
  bend(q,flow(t,[[.1,0],[.3,-4],[.86,11],[1.1,18,'stop']]),0,flow(t,[[.5,0],[1.1,5,'stop']]))
  q.move('head',0,1.2*drop,-2.5*drop)
  q.turn('head',flow(t,[[.1,0],[.25,-5],[.86,4],[1.1,13,'stop']]),0,0)
  q.turn('keystone',-62*drop,0,0)
  for(const s of sides){
   const n=side(s),d=s>0?0:.06
   q.foot(n,{z:-9*drop,y:1.6*drop,pitch:-82*smooth((drop-.3)/.7),x:s*1.5*drop,yaw:-s*8*drop})
   q.move('shoulder_'+n,0,-1.1*smooth((t-.2-d)/.7),0)
   q.turn('shoulder_'+n,0,0,s*5*smooth((t-.2-d)/.7))
   const lean=smooth((t-.3-d)/.35),turn=[-10*lean,-s*7*lean,s*8*lean]
   const y=laid(turn),fall=clamp((t-.08-d)/.34)**2,hop=.9*beat(t,.53+d,.1)
   fist(q,s,[s*11*fall,y*fall+hop,-3*fall],turn,.45*smooth((t-.1)/.3))
  }
 },
 summon(q,t){
  const rise=smooth((t-.3)/.5),k=1-rise
  const up=flow(t,[[.3,0],[.85,1.1],[1.05,-1.1],[1.2,0]])
  q.move('body',0,-7.4*k+up,2.5*k)
  q.turn('body',-6*k,0,0)
  for(const [n,y] of [['ring_0',1],['ring_1',-.9],['chest',-.2]])q.move(n,0,y*k+.3*up,0)
  bend(q,18*k-3*up,0,5*k)
  q.move('head',0,1.2*k,-2.5*k)
  q.turn('head',13*k-4*up,0,0)
  q.turn('keystone',-62*k,0,0)
  for(const s of sides){
   const n=side(s),d=s>0?0:.05
   q.foot(n,{z:-9*k,y:1.6*k,pitch:-82*smooth((k-.3)/.7),x:s*1.5*k,yaw:-s*8*k})
   q.move('shoulder_'+n,0,-1.1*k+.5*up,0)
   q.turn('shoulder_'+n,0,0,s*5*k)
   const lie=1-smooth((t-.6-d)/.4),turn=[-10*lie,-s*7*lie,s*8*lie]
   fist(q,s,[s*11*lie,laid(turn)*lie+1.4*beat(t,1.04+d*.6,.12),-3*lie],turn,.45*lie)
  }
 }
}
export default {
 id:'hollow_sentinel',center:22,span:54,frame:{attack:1.62},paints,
 description:'A towering guardian assembled from the same stone as the Eye Reliquary. Its paired fists float free of the shoulder plates.',
 attack:'Both fists rise above the mask and slam into the floor together.',
 props:{},
 actions:['idle','walk','run','attack','ranged','hit','death','summon'],
 lengths:{walk:1.2,run:.8},
 build(part,rig){
  const b=part('body',null,[0,13,0])
  b(0,10.5,.5,12,4,8,'sent_stone')
  b(0,13.5,.5,14,2,10,'sent_enamel')
  const k=part('keystone','body',[0,14,-4.75])
  k(0,7.5,-5,4,7,2,'sent_inlay')
  b(0,9.75,5.75,4,5,2,'sent_inlay')
  // The rings hang one from the next, so a bend runs through the waist like a spine.
  const r0=part('ring_0','body',[0,16.5,.5])
  r0(0,16.25,.5,9,2,8,'sent_stone',[0,5,0])
  r0(0,14.5,.5,4,5,4,'sent_glow')
  const r1=part('ring_1','ring_0',[0,19,.5])
  r1(0,19,.5,10,2,8,'sent_stone',[0,-6,0])
  const c=part('chest','ring_1',[0,21.5,.5])
  c(0,18.75,.5,4,4,4,'sent_glow')
  c(0,21.75,.75,14,3,10,'sent_enamel')
  c(0,24.25,.5,18,6,11,'sent_stone')
  c(0,29.5,1,22,5,11,'sent_core')
  c(0,20.5,-6.25,11,7,3,'sent_glyph')
  c(0,25,6.25,5,6,2,'sent_inlay')
  c(0,32,6,20,7,8,'sent_stone',[-8,0,0])
  c(0,32.5,10,6,5,2,'sent_inlay',[-8,0,0])
  const h=part('head','chest',[0,32,-3])
  h(0,29,-4.5,14,12,11,'sent_stone')
  h(0,30,-10,10,10,1,'iris')
  h(0,40,-9,16,3,7,'sent_plate')
  h(0,28,-10.25,12,2,4,'sent_plate')
  h(0,28.5,-6.25,18,13,2,'sent_enamel')
  h(0,42.25,-5,4,2,12,'sent_enamel')
  for(const s of sides){
   const n=side(s)
   h(s*6.5,29.25,-10,3,11,5,'sent_plate')
   h(s*4,41,-3,8,2,10,'sent_stone',[0,0,s*10])
   h(s*9.25,38.25,-6.25,5,4,4,'sent_plate',[0,0,s*-28])
   h(s*11.4,40.25,-6.25,3,4,3,'sent_plate',[0,0,s*14])
   h(s*11.9,43.25,-6.25,2,3,2,'sent_tip',[0,0,s*2])
   const u=part('shoulder_'+n,'chest',[s*10.5,32,0])
   u(s*16,34.5,0,13,3,16,'sent_slab',[0,0,s*7])
   u(s*16.2,37,0,9,1,12,'sent_enamel',[0,0,s*7])
   u(s*15.75,32.5,0,12,2,14,'sent_enamel')
   u(s*15.75,28,0,10,5,12,'sent_slab')
   u(s*16,26.25,0,7,2,8,'sent_dark')
   u(s*16,25,0,3,2,3,'sent_glow')
   const a=part('hand_'+n,'body',[s*16.5,13,-1])
   a(s*17,8,-.5,10,9,9,'sent_stone')
   a(s*22,9,-.5,1,6,6,'sent_inlay')
   a(s*16.5,16,-1,13,3,11,'sent_enamel')
   a(s*16.5,18.5,-1,8,2,7,'sent_dark')
   a(s*16.5,19.5,-1,3,2,3,'sent_glow')
   const f=part('fingers_'+n,'hand_'+n,[s*16.5,11,-5])
   for(let i=0;i<4;i++){
    const x=s*(12+i*3),z=[.5,1,.75,0][i]
    f(x,4.75+[.25,0,.25,.5][i],-6.5-z,3,7,4,'sent_finger')
    f(x,4.25+[.25,0,.25,.5][i],-3.5-z,3,3,5,'sent_finger')
   }
   const t=part('thumb_'+n,'hand_'+n,[s*12,14,-3])
   t(s*11.5,9.5,-4,3,5,5,'sent_finger',[0,0,s*-8])
   t(s*11.5,5.5,-6,3,5,4,'sent_finger',[8,0,0])
   const l=part('thigh_'+n,'body',[s*5,13,.5])
   l(s*5,9,-1.25,6,5,4,'sent_stone')
   l(s*5,11,2,5,3,4,'sent_stone')
   l(s*5,6.5,.25,4,5,4,'sent_dark')
   const m=part('shin_'+n,'thigh_'+n,[s*5,8,-2.25])
   m(s*5,4.25,.25,7,2,6,'sent_stone')
   m(s*5,2.75,.5,4,3,4,'sent_dark')
   m(s*5,5.25,-1.75,6,3,3,'sent_stone')
   m(s*5,6,-4,5,4,2,'sent_plate',[-8,0,0])
   const p=part('foot_'+n,'shin_'+n,[s*5,2.75,.5])
   p(s*5,2.25,.5,8,2,9,'sent_enamel')
   p(s*5,0,-.5,8,3,11,'sent_stone')
   for(const i of sides)p(s*5+i*2.1,0,-6.75,4,2,3,'sent_finger')
  }
  knuckles=rig.bones.filter(b=>/^(hand|fingers|thumb)_left/.test(b.name)).flatMap(b=>b.cubes.flatMap(c=>corners(c))).map(v=>sub(v,wrist(1)))
 },
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'thigh_'+side(s),knee:'shin_'+side(s),foot:'foot_'+side(s),bend:1}])),
 // The dark cores of knee and ankle slide inside the stones around them.
 touch:[['thigh_','shin_'],['shin_','foot_']],
 pose:q=>clips[q.action](q,q.t,q.u)
}
