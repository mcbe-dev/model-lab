import {clamp,ramp,fade,wave,bump,land,spring} from './curves.mjs'
import {stand,step} from './gait.mjs'

const {sin,cos,atan2,asin,hypot,round,floor,abs,max,exp,PI}=Math,rad=PI/180
// Rotations in the order boxes and bones turn, X then Y then Z in degrees, so a limb can be built along its own
// axis and set down at any angle.
const mat=([x,y,z])=>{
 const [a,b,c,d,e,f]=[x,y,z].flatMap(v=>[sin(v*rad),cos(v*rad)])
 return [[f*d,f*c*a-e*b,f*c*b+e*a],[e*d,e*c*a+f*b,e*c*b-f*a],[-c,d*a,d*b]]
}
const turn=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2])
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const mix=(...ms)=>ms.reduce((a,b)=>a.map(r=>[0,1,2].map(i=>r[0]*b[0][i]+r[1]*b[1][i]+r[2]*b[2][i])))
const angles=m=>[atan2(m[2][1],m[2][2]),asin(clamp(-m[2][0],-1,1)),atan2(m[1][0],m[0][0])].map(v=>v/rad)
const sum=(...v)=>v.reduce((a,b)=>a.map((n,i)=>n+b[i]))
const minus=(a,b)=>a.map((n,i)=>n-b[i])
// The shortest turn from one direction to another.
const swing=(a,b)=>{
 const [u,v]=[a,b].map(q=>q.map(n=>n/hypot(...q))),c=u[0]*v[0]+u[1]*v[1]+u[2]*v[2]
 const [x,y,z]=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],w=[[0,-z,y],[z,0,-x],[-y,x,0]],q=mix(w,w)
 return w.map((r,i)=>r.map((n,j)=>(i===j?1:0)+n+q[i][j]/(1+c)))
}
// The two claws. A pincer grows along +Y from its wrist with the thumb toward +X.
const claws={
 l:{shoulder:[-9,7,-8.3],elbow:[-14,5.5,-11.5],wrist:[-15,8,-13],set:[-20,0,10],hinge:[3.4,7,0]},
 r:{shoulder:[9,7,-8.3],elbow:[14,5,-11.5],wrist:[13.5,4.8,-14.5],set:[-46,0,52],hinge:[2.6,5.6,0]}
}
for(const c of Object.values(claws)){
 c.frame=mat(c.set)
 c.arm=minus(c.wrist,c.shoulder)
 c.rest=[...c.arm,...c.set,0]
}
const tag=s=>s<0?'l':'r'
const legs=[-1,1].flatMap(s=>[0,1,2].map(i=>({s,i,at:(i+(s<0?0:1))%2*.5,joints:{['femur_'+tag(s)+i]:'yz',['tibia_'+tag(s)+i]:'z'}})))

export function model({start,joint,use,box,sides}){
 start('coffer_crab','reveal','A greedy little crab wears a treasure chest that is far too big for it. It shakes the box, throws the lid open over a heap of coins and a coral ruby, and lifts both claws in pride.',58,15.5,1.35,1.6,'#de513c',.45,.3,true)
 // A box in a frame that stands at o and is turned by the matrix r.
 const set=(o,r)=>(paint,x,y,z,w,h,d,rz=0,rx=0,ry=0)=>{
  const [X,Y,Z]=angles(mix(r,mat([rx,ry,rz])))
  box(paint,...sum(o,turn(r,[x,y,z])),w,h,d,Z,X,Y)
 }
 // A bar from a to b. Its thickness t stays in the upright plane through both ends.
 const bar=(paint,a,b,t,d=t,over=0)=>{
  const v=minus(b,a),L=hypot(...v),s=v[0]<0?-1:1
  const [X,Y,Z]=angles(mix(mat([0,atan2(-v[2]*s,v[0]*s)/rad,0]),mat([0,0,asin(v[1]*s/L)/rad])))
  box(paint,...a.map((n,i)=>(n+b[i])/2),round(L+over),t,d,Z,X,Y)
 }
 // Shell. The scallops leave a notch for every leg.
 box('shell',0,7.2,0,23,5,15)
 box('shell',0,7.6,.5,26,3,11)
 box('belly',0,4.3,.5,16,2,12)
 box('shell',0,8.9,-7.9,17,3,2)
 for(const s of sides){
  for(const [x,z,a] of [[4.6,-8.7,0],[8.6,-8.3,-14],[11.9,-6,-52],[13,-.9,-90],[13,4.3,-90],[11.4,8,-140]])box('scallop',s*x,7,z,4,3,2,0,0,s*a)
  box('scallop',s*6.4,7,8,4,3,2)
  box('scallop',s*2.1,7,8.2,4,3,2)
 }
 box('dark',0,5.9,-7.9,7,3,1)
 // Chest
 box('plank',0,13.3,0,22,7,14)
 for(const s of sides){
  box('plank',0,18,s*6,22,2,2)
  box('plank',s*10,18,0,2,2,10)
  for(const t of sides){
   box('strap',s*7.2,14.5,t*7.2,2,9,1)
   box('brass',s*10.3,11.2,t*6.3,2,3,2)
   box('brass',s*11.5,16,t*2,1,2,1)
  }
  box('brass',s*12,15,0,1,1,5)
 }
 box('lock',0,15,-7.6,5,6,1)
 // Treasure. The gold and the ruby stay in the body.
 box('gold',0,17.8,0,18,1,10)
 box('gold',-.5,18.6,.3,13,2,7,0,0,4)
 for(const [x,y,z,rz,rx,ry] of [[-6.5,18.8,-2.6,12,-8,10],[-3.2,20,-2.2,-10,-14,30],[1.2,19.9,-3.2,6,-20,-10],[6.8,18.9,-2,-14,-6,20],[-5.6,19.9,1.6,16,8,0],[4.6,20.1,-1.6,-12,-10,40],[-1.6,20.3,2.4,-4,14,15],[7,19,2.4,-10,12,0]])box('gold',x,y,z,3,1,3,rz,rx,ry)
 box('gold',-3.4,20.9,.2,3,1,3,8,-6,50)
 // A goblet leans in the heap and the cut ruby lies on top.
 const goblet=set([4.4,19,1.6],mat([10,0,-24]))
 goblet('gold',0,.5,0,3,1,3)
 goblet('gold',0,2,0,1,2,1)
 goblet('cup',0,4.2,0,3,3,3)
 const ruby=set([-.4,21.6,-1],mat([-24,18,14]))
 ruby('pink',0,0,0,4,2,4)
 ruby('pink',0,1.5,0,2,1,2)
 ruby('pink',0,-1.5,0,2,1,2)
 box('pink',-6.4,19.8,-1,2,2,2,30,30)
 for(const [x,z] of [[2.6,-4],[3.8,-4.2],[5,-3.8]])box('pearl',x,18.9,z,1,1,1)
 joint('coin',[-1.6,21.4,-2.4],'body')
 box('coin',-1.6,21.4,-2.4,3,1,3,-8,-12,10)
 // Lid
 joint('lid',[0,19.2,7.4],'body')
 for(const s of sides){
  box('brass',0,19.8,s*6.8,24,1,2)
  box('brass',s*11.2,19.8,0,2,1,12)
  box('patina',0,21.8,s*6.2,23,3,2)
  box('patina',s*10.5,21.8,0,2,3,11)
  box('patina',0,23.9,s*4.6,23,3,2)
  box('patina',s*10.5,23.9,0,2,3,8)
  for(const t of sides){
   box('strap',s*7.2,21.9,t*7,2,4,1)
   box('strap',s*7.2,24.5,t*5.4,2,3,1)
  }
  box('strap',s*7.2,26.9,0,2,1,9)
 }
 box('patina',0,26,0,23,2,8)
 box('brass',0,20,-8.4,3,4,1)
 box('strap',0,18.7,-9,1,2,1)
 use('body')
 for(const s of sides){
  const t=tag(s)
  // Eyes
  joint('stalk_'+t,[s*4.5,9.6,-8.4],'body')
  box('leg',s*4.5,10.8,-8.9,2,3,2)
  box('dark',s*4.6,13.2,-10,4,4,3)
  box('eye',s*4.6,13.1,-11.5,3,3,1)
  box('shell',s*4.7,15.4,-10,5,1,4,s*9)
  // Mouth
  joint('mouth_'+t,[s*2.4,7.2,-8.8],'body')
  box('jaw',s*1.4,5.7,-9.1,2,4,1,s*6)
  box('pearl',s*.9,4.2,-9.5,1,1,1)
  // Legs
  for(let i=0;i<3;i++){
   const fan=[34,3,-33][i]*rad,hip=[s*11.8,6.6,[-2.4,2,6.8][i]],out=(r,y)=>[hip[0]+s*r*cos(fan),y,hip[2]-r*sin(fan)]
   const knee=out(5.7,11.8),shin=out(8,5),foot=out(9.6,0)
   joint('femur_'+t+i,hip,'body')
   bar('leg',hip,knee,3,3,1)
   joint('tibia_'+t+i,knee,'femur_'+t+i)
   bar('leg',knee,shin,2,2,1)
   bar('toe',shin,foot,1,1)
  }
 }
 for(const t of ['l','r']){
  const {shoulder,elbow,wrist,frame,hinge}=claws[t],part=set(wrist,frame),big=t==='l'
  joint('arm_'+t,shoulder,'body')
  bar('leg',shoulder,elbow,big?4:3,big?4:3,1)
  bar('leg',elbow,wrist,big?4:3,big?4:3,2)
  joint('claw_'+t,wrist,'arm_'+t)
  if(big){
   part('claw',0,.6,0,6,2,5)
   part('claw',0,4.4,0,9,7,6)
   part('claw',0,4.8,0,11,4,5)
   part('claw',-3.7,9.6,0,4,5,5,3)
   part('finger',-4,13.6,0,3,5,4,-9)
   part('pearl',-3.1,16.8,0,2,3,3,-24)
   part('pearl',-1.6,9.6,0,1,2,2)
   part('pearl',-2.2,12.6,0,1,2,2,-9)
   joint('thumb_'+t,sum(wrist,turn(frame,hinge)),'claw_'+t)
   part('claw',4,9.2,0,3,5,4,-3)
   part('finger',4.4,12.9,0,3,4,3,9)
   part('pearl',3.6,15.7,0,2,3,2,24)
   part('pearl',2.2,9.4,0,1,2,2)
   part('pearl',2.6,12.2,0,1,1,2,9)
  }else{
   part('claw',0,.6,0,4,2,3)
   part('claw',0,3.5,0,6,5,4)
   part('claw',-2.4,7.4,0,2,4,3,3)
   part('finger',-2.9,10.8,0,2,4,2,-4)
   part('pearl',-2.4,13.4,0,1,3,1,-20)
   part('pearl',-1.5,9.2,0,1,1,1)
   joint('thumb_'+t,sum(wrist,turn(frame,hinge)),'claw_'+t)
   part('claw',2.6,7.2,0,2,4,3,-3)
   part('finger',3.3,10.5,0,2,4,2,-2)
   part('pearl',3,13,0,1,3,1,16)
   part('pearl',1.9,8.8,0,1,1,1)
  }
 }
}

const hash=(a,b)=>{const v=sin(a*127.1+b*311.7)*43758.5453;return v-floor(v)}
const mod=(a,n)=>((a%n)+n)%n
// How far along its length a leg texel sits, 0 at the body and 1 at the outer end, on either side of the crab.
const along=({x,W,w,side,at})=>{
 const low=side==='back'?at[0]+x+.5-w:at[0]-x-.5,u=(at[0]-low)/w
 return W===w?low+w/2>0?u:1-u:.5
}
// Two-texel freckles, one in most cells of a loose grid.
const freckle=(u,v,cu=5,cv=4)=>{
 const a=floor(u/cu),b=floor(v/cv),h=hash(a,b),x=mod(u,cu)-floor(h*(cu-1)),y=mod(v,cv)-floor(hash(b,a)*(cv-1))
 return h>.25&&x>=0&&x<2&&y>=0&&y<2?x<1&&y>=1?2:1:0
}
const flat=side=>side==='top'||side==='bottom'
export const finishes={
 shell:({y,H,side,wave,at})=>{
  const f=freckle(flat(side)||side==='front'||side==='back'?at[0]+30:at[2]+30,flat(side)?at[2]+30:at[1]+31)
  if(f)return ['blush',f+1]
  return ['rose',y===H-1&&!flat(side)?1:wave>1.2?3:2]
 },
 scallop:({x,y,W,H,side})=>side==='top'||y===0?['rose',3,true]:y===H-1?['blush',x&&x<W-1?4:3,true]:['blush',x===0||x===W-1?1:2,true],
 belly:({y,side})=>side==='front'?['rose',y?1:0,true]:['blush',side==='bottom'?3:y?2:1],
 jaw:({x,y})=>y<1?['rose',1,true]:['blush',y===3?3:x?1:2,true],
 leg:q=>{
  const u=along(q)
  return u>.86?['blush',3]:u>.7?['rose',3]:['rose',q.y===q.H-1&&q.H>1&&!flat(q.side)?1:2]
 },
 toe:q=>{
  const u=along(q)
  return [u>.6?'pearl':'blush',u>.6?3:2,true]
 },
 // A claw darkens toward the wrist and carries rows of small bumps, the fingers pale toward their ivory tips.
 claw:({x,y,W,H,side,wave,at})=>{
  if(!flat(side)&&W>4&&H>3&&y>0&&y<H-2&&x>0&&x<W-1&&y%2&&(x+y)%4===2)return ['blush',y<3?3:2,true]
  return ['rose',!flat(side)&&y>H-3?1:wave>1.2?3:2]
 },
 finger:({y,side})=>flat(side)?['blush',2]:y<1?['blush',4]:y<2?['blush',2]:['rose',3],
 // Boards of two rows with a dark gap, staggered butt joints, a nail on both sides of each joint and long grain.
 plank:({x,y,H,side,at})=>{
  if(flat(side))return ['oak',side==='top'?mod(floor(at[2]),4)===3?1:3:0]
  const [u,out]=side==='front'||side==='back'?[at[0],at[2]*(side==='front'?-1:1)]:[at[2],at[0]*(side==='x+'?1:-1)]
  if(out<0)return ['oak',y%2,true]
  const row=floor(at[1]-10),board=floor(row/3),j=mod(floor(u)+board*5,12)
  if(row===8)return ['oak',1,true]
  if(row%3===2||j===0)return ['oak',0,true]
  if(row%3===1&&(j===1||j===11))return ['bronze',4,true]
  return ['oak',row%3===1?3:2+(hash(floor((u+board*3)/4),row)>.6?1:0)-(hash(floor((u+board)/3),row+9)>.8?1:0),true]
 },
 strap:({x,y,W,H})=>{
  const a=W>H?x:y,b=W>H?y:x
  return b===0&&a%3===1?['gold',4,true]:b===0&&a%3===2?['bronze',1,true]:['bronze',b?2:3]
 },
 brass:({x,y,W,H,wave})=>[wave>1.5?'reef':'bronze',(x+y)%5===0&&W>3?3:2],
 lock:({x,y,W,H,side})=>{
  if(side!=='front')return ['bronze',2]
  if(y===2&&x>0&&x<4&&x!==0||y===3&&x===2||y===4&&x===2)return ['dark',y===2&&x!==2?1:0,true]
  if((x===0||x===W-1)&&(y===0||y===H-1))return ['gold',4,true]
  return ['bronze',x===0||y===0?4:x===W-1||y===H-1?1:3,true]
 },
 // Verdigris runs along the lid in calm streaks. A few rust pits weep a pale drip.
 patina:({x,y,W,H,side,at})=>{
  const face=side==='front'||side==='back',u=face||flat(side)?at[0]:at[2],v=flat(side)?at[2]:at[1]
  const inner=side==='bottom'||side==='front'&&at[2]>0||side==='back'&&at[2]<0||side==='x+'&&at[0]<0||side==='x-'&&at[0]>0
  // The ends of the long bars show outside the lid, so the lining stops one texel short.
  if(inner&&W>12&&(x===0||x===W-1))return ['reef',1,true]
  if(inner)return ['rose',mod(floor(W>12?u:v),5)===2?0:side!=='bottom'&&y===H-1?2:1,true]
  const pit=(a,b)=>hash(floor(a/2)+3,floor(b)+7)>.93
  if(pit(u,v))return ['bronze',2]
  if(pit(u,v+1))return ['reef',4]
  return ['reef',2+(hash(floor((u+floor(v)*3)/5),floor(v))>.55?1:0)]
 },
 // Struck coins: a bright rim, a sunken face and a milled edge.
 gold:q=>coin(q),coin:q=>coin(q),
 cup:({x,y,W,H,side})=>side==='top'?[x===1&&y===1?'rose':'gold',x===1&&y===1?0:4,true]:['gold',y===0?5:x===0?4:x===W-1||y===H-1?2:3,true],
 pink:({x,y,W,H})=>['pink',x+y<W-1?4:x+y===W-1?3:x+y>W+H-4?1:2,true],
 eye:({x,y,side})=>side!=='front'?['light',1,true]:x===1&&y>0?['dark',0,true]:['light',y===0?4:3,true]
}
function coin({x,y,W,H,side}){
 if(!flat(side))return ['gold',H>1&&y===H-1?0:x%2?1:3,true]
 const u=x%3,v=(y+floor(x/3))%3
 return ['gold',u===1&&v===1?1:u===0&&v===0?5:u===2&&v===2?2:u+v<2?4:3,true]
}

// Motion. Eases through poses given as [time,values].
const path=(t,...keys)=>{
 const i=keys.findIndex(([a])=>t<a)
 if(i===0)return keys[0][1]
 if(i<0)return keys.at(-1)[1]
 const [a,u]=keys[i-1],[b,v]=keys[i],e=ramp(t,a,b)
 return u.map((n,j)=>n+(v[j]-n)*e)
}
const zero=[0,0,0]
// A claw pose is seven numbers: the direction from shoulder to wrist, the angles of the claw as set in the model and
// how far the thumb opens. The arm and the claw are turned to match, so a pose reads the same however it is reached.
function pose(k,t,f){
 const {arm,frame}=claws[t],back=flip(frame),lifted=v=>swing(arm,v.slice(0,3))
 k('arm_'+t,u=>angles(lifted(f(u))))
 k('claw_'+t,u=>{const v=f(u);return angles(mix(flip(lifted(v)),mat(v.slice(3,6)),back))})
 k('thumb_'+t,u=>angles(mix(frame,mat([0,0,-f(u)[6]]),back)))
}
const {l:{rest:L},r:{rest:R}}=claws
const plus=(v,...d)=>v.map((n,i)=>n+(d[i]??0))
const chew=(k,f)=>{for(const s of [-1,1])k('mouth_'+tag(s),t=>[0,0,s*f(t)])}
const still=(k,...names)=>{for(const n of names)k(n,()=>zero)}
// Tucked in front of the face, thrown up with open pincers, and dropped open on the seabed.
const guard={l:[-5,1.5,-8,-16,0,-34,0],r:[4,.5,-8,-20,0,38,0]}
const proud={l:[-5,8.5,-4,-6,0,16,18],r:[7.4,6.4,-3.2,-10,0,-24,22]}
const limp={l:[-5,.98,-7,-97.5,-6,0,20],r:[5.4,-2.6,-7,-91,-22,0,24]}

export const ticks={idle:72,walk:30,action:46,hit:10}
const gait={reach:5.4,duty:.54,lift:3.2},steps=3
export const pace=+(20*steps*gait.reach/(ticks.walk*gait.duty)).toFixed(3)

export const idle=(k,p)=>{
 const breath=t=>.5-.5*cos(4*PI*t),rattle=t=>bump(t,.74,.8)+.6*bump(t,.8,.85)
 k('body',t=>[.7*wave(2*t-.1)-1.2*rattle(t),0,.9*wave(t)])
 k('body',t=>[0,-.7*breath(t)-.3*rattle(t),0],'position')
 // One eye keeps watch outward while the other follows, then both check on the box.
 k('stalk_l',t=>path(t,[0,zero],[.08,[0,26,6]],[.26,[0,26,6]],[.32,[-4,-14,0]],[.5,[-4,-14,0]],[.56,zero],[.78,zero],[.84,[12,-10,-4]],[.92,[12,-10,-4]],[1,zero]))
 k('stalk_r',t=>path(t,[0,zero],[.14,zero],[.2,[0,-24,-5]],[.36,[0,-24,-5]],[.44,[-6,10,0]],[.68,[-6,10,0]],[.8,zero],[.87,[12,10,4]],[.94,[12,10,4]],[1,zero]))
 pose(k,'l',t=>plus(L,0,.35*wave(2*t-.2),0,2.5*wave(2*t-.28),0,1.5*wave(t-.2),10*bump(t,.16,.3)-6*bump(t,.3,.36)))
 // The cutter comes in and picks at the mouth three times.
 const pick=t=>ramp(t,.4,.47)*fade(t,.64,.72),tap=t=>pick(t)*(.5-.5*cos(2*PI*clamp((t-.46)/.06,0,3)))
 pose(k,'r',t=>plus(R,-2*pick(t),.3*wave(2*t-.24)+.6*pick(t),-.6*pick(t)+1.1*tap(t),2*wave(2*t-.3),0,9*pick(t),8*pick(t)-15*tap(t)))
 chew(k,t=>4*wave(2*t-.1)*fade(t,.35,.42)+9*tap(t)*pick(t)+4*wave(2*t-.1)*ramp(t,.75,.9))
 k('lid',t=>[10*bump(t,.74,.8)+5*bump(t,.8,.85),0,0])
 still(k,'coin')
 k('coin',t=>[0,.5*bump(t,.75,.82),0],'position')
 stand(k,p,legs)
}
export const walk=(k,p)=>{
 const n=steps
 k('body',t=>[1.5+.6*wave(2*n*t),1.6*wave(n*t+.1),2*wave(n*t-.05)])
 k('body',t=>[.5*wave(n*t-.05),-1.3+.35*wave(2*n*t+.1),0],'position')
 // The stance is wider than at rest, so the knees clear the corners of the chest.
 stand(k,p,legs,(t,leg)=>{
  const q=step(n*t-leg.at,gait)
  return {...q,x:leg.s*1.5,z:q.z+(leg.i-1)*.7}
 })
 for(const [s,d] of [[-1,.1],[1,.6]])k('stalk_'+tag(s),t=>[4*wave(2*n*t-.35),5*wave(t-d),3*wave(n*t-.25)])
 pose(k,'l',t=>plus(L,0,.5+.5*wave(2*n*t-.3),.5*wave(n*t-.2),4*wave(2*n*t-.42),0,3*wave(n*t-.3),4+4*wave(2*n*t-.5)))
 pose(k,'r',t=>plus(R,0,1+.6*wave(2*n*t-.45),.7*wave(n*t+.3),5*wave(2*n*t-.55),0,-6+4*wave(n*t+.2),6+6*wave(2*n*t-.1)))
 chew(k,t=>5*wave(2*n*t-.2))
 k('lid',t=>[1.3+1.3*wave(2*n*t-.35)+.8*max(0,wave(n*t-.1)),0,0])
 still(k,'coin')
 k('coin',()=>zero,'position')
}
export const ritual=(k,{p})=>{
 const crouch=t=>ramp(t,0,.12)*fade(t,.27,.32)
 // The shake reverses every other tick, the fastest the key rate can carry.
 const shake=t=>round(t*46)>4&&round(t*46)<13?sin(PI*(round(t*46)-4)/2):0
 const tall=t=>t<.27?0:spring(t,.27,3.2,11)*fade(t,.7,.8),look=t=>path(t,[.42,[0]],[.48,[1]],[.55,[1]],[.62,[-1]],[.69,[-1]],[.75,[0]])[0]
 const clack=t=>t<.8?0:exp(-14*(t-.8))*cos(2*PI*5*(t-.8))*fade(t,.9,1)
 k('body',t=>[-2*crouch(t)+4*tall(t)-2.5*clack(t),5*look(t),4*shake(t)])
 k('body',t=>[.6*shake(t),-2.2*crouch(t)+2.6*tall(t)-1.9*clack(t),0],'position')
 k('lid',t=>{
  const open=108*spring(t,.27,3.4,8)*(1-ramp(t,.7,.8)**2)
  return [max(0,(t<.8?open:7*bump(t,.82,.89))+2.5*abs(shake(t-.03))),0,0]
 })
 for(const [s,t] of [[-1,'l'],[1,'r']]){
  const up=u=>spring(u,.29+(s>0?.025:0),2.8,9),down=u=>ramp(u,.74+(s>0?.03:0),.93)
  const rest=claws[t].rest,wag=u=>path(u,[.5,[0]],[.54,[1]],[.58,[0]],[.62,[1]],[.66,[0]])[0]
  pose(k,t,u=>{
   const a=rest.map((n,i)=>n+(guard[t][i]-n)*.55*crouch(u)),e=up(u)*(1-down(u))
   const v=a.map((n,i)=>n+(proud[t][i]-n)*e)
   return plus(v,0,-.9*clack(u-.02)+.4*shake(u-.03),0,-5*clack(u-.03),0,s*4*look(u-.02),-14*wag(u)*e)
  })
  k('stalk_'+t,u=>[-14*crouch(u)+6*tall(u)-12*clack(u-.02),-24*look(u-(s>0?.02:0)),3*shake(u-.04)])
 }
 // One coin leaves the heap, turns over in the air and drops back. The turn resets under the closed lid.
 const air=t=>clamp((t-.31)/.3)
 k('coin',t=>[0,11*4*air(t)*(1-air(t)),-1.5*sin(PI*air(t))],'position')
 k('coin',t=>[t<.86?360*air(t):0,0,0])
 chew(k,t=>8*tall(t)-4*clack(t))
 stand(k,p,legs)
}
export const hit=(k,p)=>{
 const duck=t=>ramp(t,0,.2)*fade(t,.45,1),jolt=t=>exp(-4*t)*wave(1.6*t)*fade(t,.7,1)
 k('body',t=>[7*jolt(t),0,-5*jolt(t)])
 k('body',t=>[0,-2.6*duck(t),1.6*duck(t)],'position')
 for(const t of ['l','r']){
  const rest=claws[t].rest
  pose(k,t,u=>{const e=ramp(u,0,.25)*fade(u,.5,1);return rest.map((n,i)=>n+(guard[t][i]-n)*e)})
 }
 for(const s of [-1,1]){
  k('stalk_'+tag(s),t=>[-10*duck(t),0,s*-10*duck(t)])
  k('stalk_'+tag(s),t=>[0,-1.6*duck(t),0],'position')
 }
 chew(k,t=>-6*duck(t))
 k('lid',t=>[24*bump(t,.02,.42)+6*bump(t,.46,.72),0,0])
 still(k,'coin')
 k('coin',t=>[0,1.4*bump(t,.05,.45),0],'position')
 stand(k,p,legs)
}
export const death=[2.4,'The death clip folds the legs on one side and then the other, drops the shell onto the seabed, lets both claws fall open and leaves the lid hanging open over the treasure.',(k,p)=>{
 const side=s=>t=>s<0?land(t,.1,.32,.42):land(t,.34,.54,.66)
 const left=side(-1),right=side(1),down=t=>(left(t)+right(t))/2
 k('body',t=>[3*sin(PI*ramp(t,.05,.5)),-4*left(t)+2*right(t),7*(left(t)-right(t))+1.5*right(t)])
 k('body',t=>[0,-3.1*down(t),0],'position')
 stand(k,p,legs,(t,{s,i})=>{
  const e=ramp(t,...(s<0?[.08+.03*i,.34+.03*i]:[.32+.03*i,.56+.03*i]))
  return {x:s*6*e,z:[-2.5,.8,2.5][i]*e}
 })
 for(const [t,a] of [['l',.16],['r',.38]]){
  const rest=claws[t].rest
  pose(k,t,u=>{const e=land(u,a,a+.26,a+.36);return rest.map((n,i)=>n+(limp[t][i]-n)*(i<6?e:ramp(u,a+.2,a+.42)))})
 }
 for(const [s,a] of [[-1,.4],[1,.52]]){
  k('stalk_'+tag(s),t=>[-34*land(t,a,a+.2),s*-14*ramp(t,a,a+.2),s*-22*land(t,a,a+.2)])
  k('stalk_'+tag(s),t=>[0,-1.4*ramp(t,a,a+.2),0],'position')
 }
 chew(k,t=>-8*ramp(t,.5,.7))
 k('lid',t=>[max(0,5*bump(t,.3,.38)+104*spring(t,.5,2.2,9)*ramp(t,.5,.62)),0,0])
 still(k,'coin')
 k('coin',()=>zero,'position')
},0]
