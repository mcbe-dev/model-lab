// Apep: the serpent of chaos who swallows the sun. A heavy cobra rears out of a long floor trail. A wide hood
// with two burning eye-spots frames a viper head, and broken tomb gold still hangs around its neck.
import {sides,side,wave,smooth,hold,beat,ring,key,mix,lowest,bone} from './kit.mjs'
import {mul,rotation,euler} from './matrix.mjs'
import {colors,ramp,tone,plate,glow,on,draw,relief} from './paints.mjs'
const {gold,lapis,dark,linen,red,blaze}=colors
const {sin,cos,abs,min,max,PI,floor}=Math
// Near-black violet that climbs into a cool lapis sheen.
const violet=ramp('0b0914 18132c 271f48 3b3372 5663b2 98b0ea')
const Z=-12,H0=4.5
// Floor chain: width, height, length to the next joint.
const trail=[[11,9,9],[11,9,9],[11,9,9],[10,8,9],[10,8,9],[9,7,9],[8,6,9],[7,6,8],[5,5,8],[4,4,8],[3,3,7]]
const floorChain=trail.map((_,i)=>i?'tail_'+(i-1):'body')
// Neck: width, depth, length to the next joint.
const neckSize=[[10,9,6],[9,8,6.5],[7,7,6.5],[7,6,6],[6,6,4.5]],neck=neckSize.map((_,i)=>'neck_'+i)
const neckY=neckSize.reduce((l,n)=>[...l,l.at(-1)+n[2]],[H0])
const HY=neckY[5]
// Scales in offset rows. a runs along the body, b around it. Only the rims and the spine catch the lapis sheen.
const scales=(a,b,base)=>{
 const row=floor(b/3),c=(((a+(row&1)*3)%6)+6)%6,r=((b%3)+3)%3
 return tone(violet,base+(r===2&&c!==3?-.6:0)+(r===1&&(c===3||c===4)?.7:0))
}
const flat=(list,base)=>f=>tone(list,floor(base)+((f.k+f.i)%4<2&&f.k%3>0?1:0))
const long=f=>f.side===1||f.side===3?f.i:f.k
// One zigzag runs along the whole flank: black above, violet below, a lapis line between.
const hide=f=>{
 if(f.side===5)return flat(violet,.6)(f)
 if(f.side===4)return tone(violet,f.x===0||f.x===f.w-1?3:f.k%5===0?1:1.9)
 return tone(violet,f.y===0?2.8:f.y===f.h-1?.8:long(f)%5===0?1:1.7)
}
const flank=f=>{
 if(f.side>3)return hide(f)
 const run=f.side%2?f.i:f.wz,line=Math.round(abs((run%10+10)%10-5)/5*(f.h-1)),d=f.y-line
 return tone(violet,d===0?4:d<0?1:2)
}
const ridge=f=>{
 if(f.side===5)return flat(violet,1)(f)
 if(f.side!==4)return tone(violet,long(f)%4===0?1.6:2.6)
 const m=abs(f.i-(f.W-1)/2),k=f.k%4
 return tone(violet,m+abs(k-1.5)<1.8?4:m<1&&k===3?2:2.8)
}
const upright=f=>f.wall?f.x===0||f.x===f.w-1?tone(violet,f.y%4?2.6:1.6):scales(f.y,f.around,1.9):flat(violet,1.6)(f)
const spine=f=>f.wall?tone(violet,f.side===3?(f.y%4===3?2:abs(f.x-(f.w-1)/2)+abs(f.y%4-1)<1.6?4:3):f.y%4===3?1.6:2.6):flat(violet,2)(f)
const belly=f=>f.wall?tone(red,(f.y===0?2:1.2)-(long(f)%4===3?.8:0)):flat(red,.8)(f)
const scute=f=>f.wall?tone(red,3+(f.y%3===0?1:f.y%3===2?-1.2:0)-(f.x===0||f.x===f.w-1?.8:0)):flat(red,2)(f)
// The hood drawing is pinned to the standing model and runs over all layers. y counts up from its lower tip.
const hoodWide=y=>y<2?6:y<4?9:y<8?12:y<17?13.5:y<19?12:9
const spot=[
 '..kkk..',
 '.kCCCk.',
 'kCooock',
 'kCokoCk',
 'kCokoCk',
 'kcokoCk',
 '.kCCck.',
 '..kkk..']
const ink={k:dark[0],c:blaze[1],C:blaze[2],o:blaze[4]}
const hoodFront=f=>{
 const x=abs(f.wx+.5),y=f.wy-12,v=ink[spot[17-y]?.[floor(x)-5]]
 if(v)return v
 if(x>hoodWide(y)-1.6)return tone(violet,floor(y)%4===3?3:4)
 return tone(red,1.8+(floor(y+x*.5)%4===0?-1:0)+(x<5?.7:0))
}
const hoodBack=f=>{
 const x=abs(f.wx+.5),y=f.wy-12,r=abs(y-12)+abs(x-8)
 if(hoodWide(y)-x<1.6)return tone(violet,floor(y)%4===3?2:3)
 if(r<1.6)return tone(gold,3)
 if(r>3&&r<4.6)return tone(violet,4)
 return scales(floor(y)+40,floor(x)+2,1.8)
}
const at=(name,s)=>name+'_'+side(s)
export default {
 id:'apep_serpent',color:'#1a142e',size:{width:1.6,height:2},view:{span:78,center:15,yaw:.48,pitch:.4},
 story:'The serpent of chaos who swallows the sun each night. It rears over the tomb floor and spreads a hood with two burning eyes.',
 strike:.45,lengths:{idle:3.6,walk:1.5,attack:1.6,hit:.45,death:2.6},
 notes:{
  attack:'The neck draws into a tight S and the hood flares wide, then the head shoots forward and bites.',
  death:'The serpent convulses, its hood folds and the neck falls sideways onto the floor while the tail curls once and goes limp.'},
 paints:{
  hide,flank,ridge,neck:upright,spine,belly,scute,
  gold:plate(gold,{base:2.9,seed:3,mottle:.7}),lapis:plate(lapis,{base:2.8,seed:4}),
  band:f=>f.wall&&(f.y===1||f.y===2)?tone(lapis,2.6+(f.around%4===0?1.5:0)):plate(gold,{base:3,seed:5})(f),
  // The inner side of every layer is red like the front, so the steps do not draw dark lines.
  hood:f=>f.side===1?hoodFront(f):f.side===3?hoodBack(f):f.side===(f.wx>0?0:2)?tone(red,f.y%4===3?1:2):tone(violet,(f.side===5?1:3)-(long(f)%3===2||f.wall&&f.y%4===3?1:0)),
  head:f=>f.side===4?tone(violet,f.k%4===3?2:f.x===0||f.x===f.w-1?3.4:2.7):f.side===5?flat(violet,.6)(f):tone(violet,f.y===0?3:f.y===f.h-1?1:long(f)%4===3?1.4:2.2),
  brow:f=>f.side===5?flat(violet,0)(f):tone(violet,f.side===4?(f.k%3===2?3:4):f.y===0?4:2.4),
  snout:f=>f.side===1&&f.y===1&&(f.x===0||f.x===f.w-1)?dark[0]:f.side===4?tone(violet,f.k===0?4:f.x===0||f.x===f.w-1?3.4:2.6):f.side===5?flat(red,.6)(f):tone(violet,f.y===0?3.4:f.y===f.h-1?1:2.4),
  lid:f=>tone(violet,f.side===4?3:f.wall&&f.y===1?.6:1.8),
  socket:f=>dark[(f.i+f.k)%3===0?1:0],
  eye:f=>(f.side===1||f.side===3)&&f.x===1||f.wall&&f.side%2===0&&f.k===1?dark[0]:tone(blaze,f.side===4?2:4.6-f.y*.8),
  jaw:on({top:glow(blaze,{base:1.2,power:2.8}),bottom:f=>tone(red,f.k%3===2?1:2),rest:f=>tone(violet,f.y===0?2.8:long(f)%3===2?.8:1.6)}),
  mouth:f=>tone(red,f.k%2?1:2),
  throat:glow(blaze,{base:2.2,power:2.6}),
  tongue:f=>tone(red,4),
  fang:f=>tone(linen,f.wall?5-f.y*.6:4)
 },
 build(part){
  let z=Z,parent='root'
  trail.forEach(([w,h,n],i)=>{
   const name=floorChain[i],box=part(name,parent,[0,h/2,z]),last=i===trail.length-1,front=i?2:3,len=n+front+(last?0:2),c=z-front+len/2
   if(last){box(0,.1,z+1.5,3,2,8,'hide');box(0,.35,z+7,2,2,6,'gold')}
   else{
    // Every other segment is a touch slimmer, so neighbors never share a plane.
    const slim={inflate:i%2?-.25:0}
    box(0,.1,c,w,2,len,'belly',slim)
    box(0,.9,c,w-(w>5?2:1),h-2,len-1,'hide',slim)
    if(w>5)box(0,1.8,c,w-1,max(3,h-5),len-2,'flank',slim)
    if(w>4)box(0,h-1.5,c,max(2,w-6),2,len-3,'ridge',slim)
   }
   parent=name;z+=n
  })
  neckSize.forEach(([w,d,n],i)=>{
   const y=neckY[i],box=part(neck[i],i?neck[i-1]:'body',[0,y,Z]),h=floor(n+2.5)
   box(0,y-1.5,Z,w,h,d,'neck')
   box(0,y-1.2,Z-d/2,w-2,h-1,2,'scute')
   box(0,y-1,Z+d/2,max(3,w-5),h-1,2,'spine')
   if(i===0){
    // The lowest collar broke open: the right side ends in a stump and the back is gone.
    box(0,y+1.3,Z-5.8,12,3,2,'gold')
    box(5.6,y+2,Z-.8,2,2,9,'gold')
    box(-5.6,y+2,Z-3.4,2,2,4,'gold')
   }
   if(i===1){box(0,y+1.5,Z,11,4,11,'band');box(0,y+1,Z-5.8,3,5,2,'gold')}
  })
  // The hood curves forward layer by layer.
  for(const s of sides){
   const hood=part(at('hood',s),'neck_3',[s*3,24,Z+3])
   hood(s*4,12,Z+3,4,20,3,'hood')
   hood(s*7,14,Z+2.8,4,18,2,'hood',{turn:[0,s*4,0]})
   hood(s*10,16,Z+2.4,4,15,2,'hood',{turn:[0,s*8,0]})
   hood(s*12.5,20,Z+1.9,2,9,2,'hood',{turn:[0,s*13,0]})
  }
  // Viper wedge: broad venom glands behind, a narrow step down to the snout.
  const head=part('head','neck_4',[0,HY,Z])
  head(0,HY-1,Z-1.5,8,5,7,'head')
  head(0,HY+2.6,Z-1.8,6,2,6,'head')
  head(0,HY-1.1,Z-6.5,5,4,5,'head')
  head(0,HY-.9,Z-10,5,3,5,'snout')
  head(0,HY+1.3,Z-9.6,3,1,4,'snout')
  head(0,HY-1.5,Z-8,4,1,8,'mouth')
  head(0,HY-2.6,Z-4.6,3,2,1,'throat')
  head(0,HY+4.2,Z-4.6,2,1,5,'gold')
  head(0,HY+4,Z+.4,2,1,2,'gold')
  for(const s of sides){
   head(s*4.7,HY-1.3,Z-.7,3,4,5,'head',{turn:[0,s*9,0]})
   head(s*3.6,HY-.3,Z-4,3,4,3,'socket')
   head(s*4,HY+.2,Z-4.9,3,3,3,'eye')
   head(s*3.9,HY+2.8,Z-4,4,2,6,'brow',{turn:[8,0,-s*15]})
   head(s*5.1,HY+3.3,Z+.4,2,2,4,'brow',{turn:[-12,-s*12,-s*15]})
   head(s*2.9,HY-3.2,Z-10.6,1,3,2,'fang')
   head(s*2.85,HY-5,Z-10.2,1,2,1,'fang',{inflate:-.12})
  }
  const jaw=part('jaw','head',[0,HY-1,Z])
  jaw(0,HY-3.3,Z-2.6,7,2,5,'jaw')
  jaw(0,HY-3.4,Z-8,5,2,7,'jaw')
  jaw(0,HY-4,Z-6.6,3,1,6,'jaw')
  // The lids wait inside the cheeks and close over the eyes in death.
  const lids=part('lids','head',[0,HY+1,Z-2])
  for(const s of sides)lids(s*4,HY+.2,Z-1.6,3,3,3,'lid',{inflate:.12})
  const tongue=part('tongue','head',[0,HY-1.6,Z-4])
  tongue(0,HY-2.4,Z-7,1,1,8,'tongue')
  for(const s of sides)tongue(s*.7,HY-2.35,Z-10,1,1,3,'tongue',{turn:[0,s*14,0]})
 },
 pace:{distance:56,most:3},
 touch:[['hood','neck'],['lids','head'],['lids','neck']],
 pose(q){
  q.lean=[34,12,-15,-16,2];q.look=[0,0,0];q.slide=0;q.cup=3;q.path=rest
  motion[q.action](q)
  if(q.fall)return
  crawl(q,q.path,q.slide)
  neck.forEach((n,i)=>q.turn(n,q.lean[i]-(i?q.lean[i-1]:0)))
  for(const s of sides)q.turn(at('hood',s),0,s*q.cup)
  q.level('head',q.look)
 }
}
// The trail always lies on a track on the floor, given as points [x,z] behind the neck. A slide moves the whole
// snake along its own track, so the body follows its head like a real serpent.
function crawl(q,track,slide){
 let p=slide,[x,z]=track(p),last=0
 q.move('body',x,0,z)
 floorChain.forEach((name,i)=>{
  const n=trail[i][2],from=[x,z],far=v=>{const [a,b]=track(v);return Math.hypot(a-from[0],b-from[1])}
  let a=p,b=p
  while(far(b)<n){a=b;b+=1}
  for(let k=0;k<20;k++){const m=(a+b)/2;if(far(m)<n)a=m;else b=m}
  p=b;[x,z]=track(p)
  const own=Math.atan2(x-from[0],z-from[1])*180/PI,turn=((own-last)%360+540)%360-180
  q.turn(name,0,turn,0)
  // The neck keeps facing ahead while the first coil already swings aside.
  if(!i)q.turn('neck_0',0,-turn)
  last=own
 })
}
// The standing track: headings along its length, summed up once per unit.
const bends=[[0,0],[3,0],[23,108],[24,108],[67,-100],[75,-95],[95,-10],[130,-10]]
const points=[[0,0]]
for(let i=0;i<130;i++){const h=key(i+.5,bends.map(([s,v])=>[s,v,'linear']))*PI/180,[x,z]=points[i];points.push([x+sin(h),z+cos(h)])}
const rest=s=>{if(s<=0)return [0,s];const i=min(128,floor(s));return mix(points[i],points[i+1],s-i)}
// A side-to-side ripple that runs from the neck to the tip of the tail.
const ripple=(q,amp,hz,lag=.07)=>floorChain.forEach((n,i)=>{if(i>1)q.turn(n,0,amp*(.3+i*.09)*sin(2*PI*(hz*q.t-lag*i)))})
const motion={
 idle(q){
  const w=(phase,cycles)=>wave(q.u,phase,cycles)-wave(0,phase)
  neck.forEach((n,i)=>q.turn(n,1.6*w(-.1*i),0,2.2*w(-.09*i)))
  q.cup+=4.5*w(-.3)
  flick(q,2.1);flick(q,2.5)
  q.turn('tail_8',0,5*w(-.3));q.turn('tail_9',0,9*w(-.42))
  q.look=[1.5*w(-.2),0,0]
 },
 walk(q){
  const u=q.u
  q.path=d=>[12.5*smooth(d/46)*sin(2*PI*(d/56-u)),d]
  neck.forEach((n,i)=>q.turn(n,1.2*wave(u,-.08*i,2),0,2*wave(u,.2-.08*i)))
  q.lean=q.lean.map((v,i)=>v+[4,6,5,2,0][i])
  q.cup+=4+3*wave(u,.1)
 },
 attack(q){
  const t=q.t,S=q.strike,go=S-.3,stand=q.lean
  // The neck folds into a tight S over its own coil, trembles there and throws the head forward.
  // The lower joints lead and the head whips after them.
  const poses=[[0,stand],[.3,[29,-18,-52,-24,14]],[go,[28,-20,-56,-25,16]],[S,[48,69,85,92,96],'in'],[.92,[48,70,85,91,93]],[1.32,[26,-4,-26,-20,4]],[1.56,stand]]
  q.lean=stand.map((_,i)=>key(t+(2-i)*.012,poses)[i])
  q.slide=q.key([[0,0],[.3,2.4],[go,2.8],[S,-5,'in'],[.95,-4.6],[1.4,.8],[1.6,0]])
  q.turn('jaw',q.key([[0,0],[.25,6],[.32,38],[go,46],[S-.03,50],[S+.05,7,'in'],[.95,6],[1.15,14],[1.4,0]]))
  q.look=[q.key([[0,0],[.3,-13],[go,-20],[S,16,'in'],[.92,12],[1.3,-5],[1.6,0]]),0,0]
  const shake=hold(t,.23,.3,go,go+.06)*sin(t*62),worry=hold(t,S+.03,S+.08,.88,.98)*sin(t*44)
  q.look[2]+=1.6*shake+5*worry;q.look[1]+=3*worry
  q.cup=q.key([[0,q.cup],[.28,-12],[go,-14],[S,24,'in'],[.95,18],[1.32,-3],[1.6,q.cup]])
  // The shock runs out through the tail.
  ;['tail_6','tail_7','tail_8','tail_9'].forEach((n,i)=>q.turn(n,0,(5+3*i)*ring(t,S-.05+i*.05,2.6,5)*(1-smooth((t-1.35)/.25))))
 },
 hit(q){
  const k=sin(PI*q.u**.55)
  q.lean=q.lean.map((v,i)=>v-k*[6,13,17,14,7][i])
  q.look=[-22*k,9*k,5*k]
  q.turn('jaw',20*k)
  q.cup-=22*k
  q.slide=2.2*k
  ripple(q,5*k,2.2)
 },
 death(q){
  const t=q.t,jerk=1-smooth((t-.15)/.75),writhe=sin(2*PI*2.6*t),late=sin(2*PI*2.6*t-1.1)
  q.fall=true
  crawl(q,rest,0)
  // Convulsion: the neck whips from side to side, then stretches up once more.
  const up=hold(t,.6,.85,.9,1.2),back=hold(t,0,.12,.2,.5)
  neck.forEach((n,i)=>{
   const lean=v=>v-14*back*(i>0)-up*[14,8,-4,-8,-6][i]
   q.turn(n,lean(q.lean[i])-(i?lean(q.lean[i-1]):0),0,jerk*smooth(t/.1)*(7+i*1.5)*sin(2*PI*2.6*t-i*.7))
  })
  // The neck topples to its left and stops where it meets the floor.
  const down=(a,b)=>q.key([[0,0],[a,0],[b,1,'in'],[b+.1,.95,'out'],[b+.22,1,'in']])
  const lie=[[-24,86,-24],[-34,92,-28],[-48,97,-36],[-58,95,-46],[-62,80,-54]]
  // Its root rides up on the collar, so the whole neck lies flat.
  q.move('neck_0',0,2.6*down(.92,1.42),-1.6*down(.92,1.42))
  neck.forEach((n,i)=>topple(q,n,...lie[i],down(.92+i*.02,1.42+i*.02)))
  for(const s of sides){
   q.turn(at('hood',s),0,s*(6-14*back+jerk*10*smooth(t/.1)*writhe)-s*24*smooth((t-1)/.4))
   // The slack hood slips down the neck, clear of the brow spikes.
   q.move(at('hood',s),0,-3*smooth((t-.95)/.4),0)
   q.lay(at('hood',s),1,s*66,smooth((t-1.3)/.4))
  }
  q.turn('jaw',q.key([[0,0],[.18,22],[.4,12],[.6,28],[.9,8],[1.4,8],[1.75,19],[1.9,15],[2,16]]))
  const w=down(.98,1.52)
  q.level('head',[-14*back-21*up,8*jerk*late*smooth(t/.1),10*jerk*late*smooth(t/.1)])
  settle(q,'head',-58,24,-22,w)
  q.move('lids',0,0,-3.3*smooth((t-1.75)/.35))
  // The tail thrashes, curls once and goes limp.
  ripple(q,9*jerk*smooth(t/.12),2.2)
  const curl=q.key([[0,0],[1.1,0],[1.65,1],[2.4,.12],[2.6,.12]])
  ;['tail_5','tail_6','tail_7','tail_8','tail_9'].forEach((n,i)=>q.turn(n,0,curl*(14+7*i)))
 }
}
// Tip a joint toward a heading in plan. pitch 90 lies flat, a twist equal to the heading keeps the belly on the
// floor. The joint stops where its own boxes meet the floor.
function topple(q,name,heading,pitch,twist,w){
 if(w<=0)return
 const own=q.bones[name],start=own.rotation,goal=euler(mul(mul(rotation([0,heading,0]),rotation([pitch,0,0])),rotation([0,twist-heading,0])))
 search(v=>{own.rotation=start;q.level(name,goal,v);return lowest(q.p,q.bones,[bone(q.p,name)])},0,w)
}
// Lay the head down with a heading and a roll. The nose sinks up to `most` degrees or until the chin finds the floor.
function settle(q,name,heading,most,roll,w){
 if(w<=0)return
 const own=q.bones[name],start=own.rotation,list=['head','jaw'].map(n=>bone(q.p,n))
 search(v=>{own.rotation=start;q.level(name,euler(mul(rotation([0,heading,0]),mul(rotation([0,0,roll]),rotation([v,0,0])))),w);return lowest(q.p,q.bones,list)},-40,most)
}
// The largest value up to `most` that stays above the floor.
function search(low,least,most){
 if(low(most)>=0)return
 for(let k=0;k<12;k++){const m=(least+most)/2;if(low(m)<0)most=m;else least=m}
 low(least)
}
// The tongue slips out, dips twice and slips back.
function flick(q,at){
 const k=beat(q.t,at,.2)
 q.move('tongue',0,-.2*k,-6.5*k)
 q.turn('tongue',8*k)
 q.turn('jaw',9*k)
}
