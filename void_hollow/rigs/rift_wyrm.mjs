// Rift Wyrm: the adult dragon. Neck and tail are chains, and each wing is a screen of three panels
// that folds along its finger bones, so the membrane never tears open.
import {side,sides,tau,clamp,smooth,hold,beat,wave} from './kit.mjs'
import {rock,gem,violet} from './paints.mjs'
import {membrane} from '../void_watcher/palette.mjs'
import {mul,about,apply,euler,sub,add,times,unit,cross} from './matrix.mjs'
const {PI,atan2,hypot,round,ceil,abs,max,sin,cos,floor}=Math
const rad=PI/180
// ---- Paint
const plate=f=>{
 const lit=f.x+f.y<(f.w+f.h)/2,n=f.noise(7)
 if(f.edge===0)return rock[f.y===0?6:f.x===0?5:1]
 if(f.edge===1)return rock[lit?4:2]
 return rock[n>.72?4:lit?3:2]
}
const scute=f=>{
 const n=f.noise(8)
 if(f.side<4){
  if(f.y===0)return violet[f.x===0||f.x===f.w-1?2:3]
  if(f.y===f.h-1)return violet[0]
  return violet[f.x===0?2:f.y===1?2:n>.7?2:1]
 }
 if(f.edge===0)return violet[f.y===0||f.x===0?3:0]
 return violet[n>.6?2:1]
}
// Fins and spikes grow out of basalt and end in matte violet.
const fin=f=>{
 if(f.side===4)return violet[f.edge===0&&f.y===0||f.noise(4)>.6?4:3]
 if(f.side===5)return rock[f.noise(4)>.5?1:2]
 const v=f.y/f.h
 if(v<.34)return violet[f.x===0?4:3]
 if(v<.6)return violet[f.x===0?3:1]
 return rock[f.x===0?5:f.noise(9)>.5?3:2]
}
const mouth=f=>gem[f.side<4?f.x%4===1?4:2:f.edge===0?2:f.noise(3)>.55?5:3]
const tooth=f=>['c7a9a0','a98b8c'][f.y===0||f.x===0?0:1]
const fire=f=>gem[f.edge===0?4:6]
// ---- Wing plan. Column j is four units wide. The finger bones run from the leading edge to the hem.
const hem=[53,52,52,52,51,50,47,42,36,29,41,49,53,54,52,45,36,26,38,42,41,35,29,24]
const colX=j=>18+4*j,colZ=x=>-6+.215*(x-18)
const lead=j=>j<=8?64+5*j:104-1.35*(j-8)-.145*(j-8)**2
const at=(x,y)=>[x,y,colZ(x)]
const spars=[[at(51.5,103),at(54,25)],[at(74,90),at(86,21)],[at(110.5,53),at(113.5,20)]]
const hinge=spars.map(([a,b])=>unit(sub(a,b)))
// Columns that a finger bone crosses are cut there. Each piece belongs to the panel on its side.
const panels=hem.flatMap((base,j)=>{
 const top=round(lead(j)),x=colX(j)
 if(j<9)return [[0,j,base,top]]
 if(j<15)return [[1,j,base,top]]
 if(j>16)return [[2,j,base,top]]
 const cut=round(90-(x-74)*69/12)
 return [[1,j,base,cut],[2,j,cut,top]]
})
const hash=(x,y)=>{const n=sin(x*12.9898+y*78.233)*43758.5453;return n-floor(n)}
const ribs=[[35,103,6,52],[35,103,22,50],[36,103,48,51],[57,90,56,53],[59,89,78,41],[59,89,90,33]]
const off=(x,y,[a,b,c,d])=>{const k=clamp(((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2));return hypot(x-a-k*(c-a),y-b-k*(d-b))}
const web=(j,s,from)=>f=>{
 const Y=from+f.h-f.y-1,d=Y-hem[j]
 if(f.side===5)return from===hem[j]?rock[f.x%2?1:3]:membrane[f.x%2]
 const u=4*j+(f.side%2?((f.side===3)===(s>0)?f.w-f.x-1:f.x):2)
 if(f.side%2)for(const [cx,cy,size] of [[19,67,6],[48,73,9],[76,55,6]]){
  const r=abs(u-cx)+abs(Y-cy)*.67
  if(r<=size)return r>size-2?gem[4]:r<size*.34?gem[6]:rock[1]
 }
 const v=d+floor(abs(4-u%8)/2)
 if(f.side===4)return rock[f.x%2?2:4]
 if(d<2)return rock[d?4:1]
 if(v===10)return gem[3]
 if(d<5)return d===3?violet[3]:membrane[2]
 if(v===11||d<8)return violet[2]
 if(ribs.some(r=>off(u,Y,r)<.75))return violet[2]
 const r=hypot(u-36,(Y-103)*1.1)+7*hash(u>>1,Y>>1)
 return membrane[r<33?0:r<55?1:2]
}
const paints={wyrm_plate:plate,wyrm_scute:scute,wyrm_fin:fin,wyrm_mouth:mouth,wyrm_tooth:tooth,wyrm_fire:fire}
for(const s of sides)for(const [,j,from] of panels)paints[['wyrm_web',j,s>0?1:0,from].join('_')]=web(j,s,from)
// ---- Placing boxes
const mid=put=>(x,y,z,w,h,d,paint,turn)=>put(x,y-h/2,z,w,h,d,paint,turn)
// Boxes in a turned frame around an origin, mirrored for the other side.
const inside=(put,frame,origin,s=1)=>(u,v,n,w,h,d,paint,[tilt=0,spin=0,roll=0]=[])=>{
 const [x,y,z]=apply(frame,[u,v,n]).map((k,i)=>k+origin[i])
 const turn=mul(about([0,0,1],roll*rad),mul(about([0,1,0],spin*rad),about([1,0,0],tilt*rad)))
 const [a,b,c]=euler(mul(frame,turn)).map(k=>+k.toFixed(3))
 put(s*x,y-h/2,z,w,h,d,paint,[a,s*b,s*c])
}
const climb=a=>about([1,0,0],a*rad)
// ---- Neck and tail
const neck=[
 ['neck_0',[0,52.5,-13],[[0,54.5,-18],30,31,31]],
 ['neck_1',[0,56.5,-22],[[0,59.5,-25.5],42,26,26]],
 ['neck_2',[0,62,-29],[[0,65,-31.5],44,22,23],[[0,69.5,-38],36,20,20]]
]
const tailAt=j=>[.74*j*j-.042*j**3,40-7.6*j+.56*j*j,36+6*j]
const tail=[...Array(11).keys()].map(j=>{
 const a=tailAt(j),d=sub(tailAt(j+1),a),z=unit(d),x=unit(cross([0,1,0],z)),y=cross(z,x)
 return {name:'spine_'+j,at:a.map(v=>+v.toFixed(3)),x,y,L:hypot(...d),w:20-round(1.5*j),frame:[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0],slope:atan2(d[1],hypot(d[0],d[2]))/rad}
})
function build(part){
 const body=mid(part('body',null,[0,49,0]))
 for(const [z,y,w,h] of [[30,42,23,22],[21,43,28,26],[11,45,31,29],[1,48,35,33],[-9,51,37,35]]){
  body(0,y,z,w,h,13,'scalehide',[8,0,0])
  body(0,y-h/2+.4,z-1,w-9,5,12,'wyrm_scute',[11,0,0])
  body(0,y+h/2+2,z,4,11,7,'wyrm_fin',[-34,0,0])
  for(const s of sides){
   body(s*w*.46,y+1,z,6,h-9,10,'wyrm_plate',[18,0,-s*10])
   body(s*w*.41,y+h*.34,z,6,12,8,'wyrm_plate',[-28,0,s*36])
   body(s*w*.37,y-h*.38,z-.5,5,10,11,'wyrm_scute',[10,0,s*48])
  }
 }
 body(0,39,36,19,19,12,'scalehide',[-26,0,0])
 for(const s of sides){
  body(s*15,59,0,9,16,18,'scalehide',[0,0,-s*14])
  body(s*13,68,-2,9,5,15,'wyrm_plate',[0,0,s*24])
 }
 let parent='body'
 for(const [name,pivot,...segs] of neck){
  const put=part(name,parent,pivot);parent=name
  segs.forEach(([c,a,w,h],i)=>{
   for(const s of sides){
    const n=inside(put,climb(a),c,s)
    n(w*.46,1,0,5,h-9,10,'wyrm_plate',[0,0,8])
    n(w*.38,h*.36,0,5,10,9,'wyrm_plate',[14,0,-38])
    n(w*.37,-h*.36,0,5,9,11,'wyrm_scute',[0,0,-46])
   }
   const n=inside(put,climb(a),c)
   n(0,0,0,w,h,14,'scalehide')
   n(0,-h/2+.4,0,w-8,5,12,'wyrm_scute')
   n(0,h/2+2,1,4,10-i,6,'wyrm_fin',[34])
   if(name==='neck_0'){
    n(0,-h/2-2,-2,11,4,11,'wyrm_plate',[0,45])
    n(0,-h/2-3.4,-2,7,3,7,'coil',[0,45])
   }
  })
 }
 buildHead(part)
 for(const s of sides){buildWing(part,s);for(const i of [0,1])buildLeg(part,s,i)}
 tail.forEach((g,j)=>{
  const put=part(g.name,j?tail[j-1].name:'body',g.at),{L,w}=g,m=L/2
  const c=inside(put,g.frame,g.at)
  c(0,0,m,w,w,round(L+5),'scalehide')
  c(0,-w/2+.6,m,max(3,w-6),3,round(L+2),'wyrm_scute')
  c(0,w/2+2,m,3,10-round(j*.35),j<6?6:5,'wyrm_fin',[34])
  for(const s of sides){
   const e=inside(put,g.frame,g.at,1)
   e(s*(w/2-.4),-1,m,3,max(3,round(w*.42)),round(L),'wyrm_scute')
   if(j<9)e(s*w*.4,w*.36,m,4,max(5,8-round(j*.4)),round(L-2),'wyrm_plate',[8,0,-s*40])
  }
  if(j===10){
   for(const k of [-1,1]){
    c(0,k*4,L+6,4,5,14,'wyrm_plate',[-k*20])
    c(0,k*9,L+17,3,5,13,'wyrm_scute',[-k*28])
    c(0,k*14.4,L+26,2,3,9,'tusk',[-k*34])
   }
   c(0,0,L+9,3,4,12,'wyrm_scute')
  }
 })
}
function buildHead(part){
 const h=mid(part('head','neck_2',[0,71,-43]))
 h(0,76,-49,29,22,22,'scalehide')
 h(0,73,-39,22,18,9,'wyrm_plate',[-8,0,0])
 h(0,59.5,-43.5,17,9,12,'wyrm_scute',[-10,0,0])
 h(0,75,-61,27,20,7,'wyrm_plate')
 h(0,75.5,-65,20,18,4,'iris')
 // The brow comes down over the eye. A keel runs from it to the nape.
 h(0,89.4,-55,10,5,22,'wyrm_scute',[-7,0,0])
 h(0,93.4,-52,4,9,7,'wyrm_fin',[-38,0,0])
 h(0,91.8,-43,4,10,7,'wyrm_fin',[-46,0,0])
 // Snout: three steps that narrow to the nose.
 h(0,64.6,-68,25,8,17,'scalehide',[3,0,0])
 h(0,64,-78,21,7,12,'wyrm_plate',[4,0,0])
 h(0,63.4,-85,16,6,7,'scalehide',[7,0,0])
 h(0,68.2,-76,8,3,18,'wyrm_scute',[7,0,0])
 h(0,60.8,-70,13,2,26,'wyrm_mouth')
 for(const s of sides){
  h(s*8.4,87.4,-62,19,6,12,'wyrm_plate',[10,s*6,-s*13])
  h(s*13,75,-63,5,19,8,'wyrm_plate',[0,s*22,0])
  h(s*15.2,74,-53,6,14,17,'scalehide',[0,s*7,0])
  h(s*16.6,79,-54,4,6,15,'wyrm_plate',[-8,s*7,-s*12])
  h(s*12.4,64.6,-65,5,9,19,'wyrm_plate',[0,s*9,-s*6])
  h(s*10,62.2,-78,3,5,14,'wyrm_plate',[2,s*11,0])
  h(s*13,62.6,-49.4,6,14,13,'scalehide',[-14,0,s*8])
  h(s*5.8,67.2,-84.4,5,3,7,'wyrm_plate',[8,0,s*14])
  h(s*5.8,65.6,-88.2,2,2,2,'wyrm_fire')
  h(s*8.4,57.6,-84,3,9,3,'tusk',[6,0,s*5])
  for(const [x,z] of [[9.8,-77.5],[10.6,-71.5],[11.2,-65.5]])h(s*x,59.6,z,2,5,2,'wyrm_tooth',[0,0,s*4])
  // Crown: a long swept horn with a prong and a small horn below it.
  for(let j=0;j<8;j++){
   const w=10-j,x=12+3*j-.18*j*j,y=86+2.4*j+.22*j*j,z=-48+5*j-.16*j*j
   h(s*x,y,z,w,8,w+1,j<3?'wyrm_plate':'tusk',[4*j-54,0,s*(28-j*2)])
   if(j===3)h(s*(x+2.6),y+6,z,3,9,4,'tusk',[-14,0,s*24])
  }
  for(const [x,y,z,w,p] of [[16.5,80,-42,6,'wyrm_plate'],[19.6,83,-35.5,5,'wyrm_plate'],[22.4,87,-29.8,3,'tusk']])h(s*x,y,z,w,w,10,p,[32,s*26,0])
  // A frill of three spines behind the cheek.
  const f=part('frill_'+side(s),'head',[s*16,70,-45])
  const yaw=about([0,1,0],-50*rad),o=[15,70,-46]
  const r=inside(f,yaw,o,s)
  for(const [a,len] of [[30,22],[-2,20],[-32,16]]){
   const c=cos(a*rad),d=sin(a*rad)
   r(c*len*.32,d*len*.32,0,round(len*.7),4,4,'wyrm_plate',[0,0,a])
   r(c*len*.82,d*len*.82,0,round(len*.42),3,3,'wyrm_scute',[0,0,a])
  }
  for(const [a,len,w] of [[19,17,6],[8,16,5],[-12,15,6],[-23,13,4]]){
   const c=cos(a*rad),d=sin(a*rad)
   r(c*len*.55,d*len*.55,.8,len,w,2,'wyrm_scute',[0,0,a])
  }
 }
 const j=mid(part('jaw','head',[0,61,-49]))
 j(0,54.6,-54,21,8,11,'scalehide',[4,0,0])
 j(0,55.2,-67,18,6,24,'scalehide',[1,0,0])
 j(0,55,-81,14,6,8,'wyrm_plate',[-7,0,0])
 j(0,58.2,-68,14,2,25,'wyrm_mouth')
 j(0,51.8,-65,11,4,26,'wyrm_scute',[2,0,0])
 for(const s of sides){
  j(s*9.4,56,-66,4,6,25,'wyrm_plate',[2,s*5,s*5])
  j(s*11.4,54.6,-52,4,7,13,'wyrm_plate',[-10,-s*8,0])
  j(s*14,54.4,-46.6,3,4,8,'wyrm_fin',[-16,s*16,0])
  j(s*5.6,49.4,-77,3,8,4,'wyrm_fin',[150,0,-s*8])
  j(s*5,48.6,-68,3,7,4,'wyrm_fin',[146,0,-s*8])
  for(const [x,z] of [[6.4,-83.2],[7.8,-74.6],[8.4,-68.4]])j(s*x,59,z,2,4,2,'wyrm_tooth',[0,0,-s*4])
 }
}
function buildWing(part,s){
 const id='wing_'+side(s)
 const list=[part(id,'body',[s*16,60,0]),part(id+'_tip',id,spars[0][0].map((v,i)=>i?+v.toFixed(3):s*v)),part(id+'_finger',id+'_tip',spars[1][0].map((v,i)=>i?+v.toFixed(3):s*v))].map(mid)
 const [arm,hand,finger]=list
 arm(s*18.6,61.8,.4,11,11,10,'scalehide',[0,0,-s*51])
 for(const [k,j,from,to] of panels){
  const x=colX(j)
  list[k](s*x,(from+to)/2,colZ(x)+2,5,to-from,3,['wyrm_web',j,s>0?1:0,from].join('_'))
 }
 for(let j=0;j<24;j++){
  const x=colX(j),slope=atan2(lead(j+.5)-lead(j-.5),4)/rad*(j===8?.15:1)
  const long=round(hypot(4,lead(j+.5)-lead(j-.5))+3),put=j<9?arm:j<15?hand:finger
  const size=j<9?8:j<15?7:j<20?6:5
  put(s*x,lead(j),colZ(x),long,size,size,'wyrm_plate',[0,0,-s*slope])
  if(j<9&&j%2)arm(s*x,lead(j),colZ(x)-4.4,9,5,2,'wyrm_scute',[0,0,-s*51])
  if(j>9&&j%3===1)put(s*x,lead(j),colZ(x)-size/2-.4,7,4,2,'wyrm_scute',[0,0,-s*slope])
 }
 for(const [j,size] of [[5,7],[7,9]])arm(s*(colX(j)-5),lead(j)+4.6,colZ(colX(j)),3,size,5,'wyrm_fin',[-14,0,-s*30])
 // Finger bones taper to a claw.
 spars.forEach(([a,b],i)=>{
  const put=i?finger:hand,d=sub(b,a),slant=atan2(d[0],-d[1])/rad,n=i<2?5:3,len=hypot(...d)
  for(let k=0;k<n;k++){
   const c=add(a,times(d,(k+.5)/n)),w=(i<2?6:5)-floor(k/2)
   put(s*c[0],c[1],c[2]-.4,w,ceil(len/n)+2,w+1,'wyrm_plate',[0,0,-s*slant])
  }
  put(s*(b[0]+.3),b[1]-3,b[2]-.4,3,8,3,'tusk',[0,0,-s*slant])
 })
 hand(s*51,103,.6,9,9,10,'wyrm_plate',[0,0,s*45])
 hand(s*51,103,-4.6,6,6,3,'coil',[0,0,s*45])
 finger(s*74,90,5.4,8,8,8,'wyrm_plate',[0,0,s*45])
 finger(s*74,90,.8,5,5,3,'wyrm_scute',[0,0,s*45])
 for(let j=0;j<4;j++)hand(s*(52+1.6*j),108+3.6*j,2+j,6-j,6,6-j,j?'tusk':'wyrm_plate',[-13,0,s*24])
}
const legAt=(s,i)=>{
 const [y,z]=i?[32,22]:[39,-15]
 return {y,z,hip:[s*15,y+6,z-1],knee:[s*20.5,y-9,z+4],ankle:[s*21.5,y-18,z-3]}
}
function buildLeg(part,s,i){
 const {y,z,hip,knee,ankle}=legAt(s,i),n=side(s)+'_'+i
 const t=mid(part('claw_'+n,'body',hip))
 t(s*18,y+.4,z+1,13,20,16,'scalehide',[14,0,-s*14])
 t(s*16,y+7,z,10,9,14,'scalehide',[0,0,-s*10])
 for(let k=0;k<3;k++)t(s*(22.4+k*.9),y+5-5*k,z-.4+k*1.4,4,7,13-k,'wyrm_plate',[14,0,-s*(24-k*3)])
 t(s*20.5,y-9,z+4,11,10,11,'wyrm_plate',[20,0,0])
 t(s*20.6,y-7.4,z-2.4,7,7,3,'wyrm_scute',[20,0,0])
 const k=mid(part('shin_'+n,'claw_'+n,knee))
 k(s*21,y-13.5,z+.6,8,15,9,'scalehide',[-38,0,-s*4])
 k(s*21,y-14.6,z-4,6,10,3,'wyrm_scute',[-38,0,0])
 k(s*21,y-13,z+8,3,9,4,'wyrm_fin',[-62,0,0])
 const f=mid(part('paw_'+n,'shin_'+n,ankle))
 f(s*21.5,y-19.6,z-4.6,12,7,12,'wyrm_plate',[8,0,0])
 f(s*21.5,y-17.6,z-7.4,8,4,8,'wyrm_scute',[16,0,0])
 f(s*21.5,y-20.6,z+2.6,4,4,6,'wyrm_plate',[-20,0,0])
 f(s*21.5,y-23,z+5.6,2,5,2,'tusk',[-24,0,0])
 for(const a of [-1,0,1]){
  f(s*21.5+4.2*a,y-21,z-11.4,3,5,8,'wyrm_plate',[14,-a*9,0])
  f(s*21.5+4.8*a,y-23,z-15.4,2,6,3,'tusk',[-18,-a*9,0])
 }
}
// ---- Motion
// A curve through [time,value] that never overshoots its points. With a period it closes.
const flow=(list,period)=>{
 const n=list.length
 const p=i=>{
  if(!period)return i<0?[list[0][0]-1,list[0][1]]:i>=n?[list[n-1][0]+1,list[n-1][1]]:list[i]
  const k=floor(i/n);return [list[i-k*n][0]+k*period,list[i-k*n][1]]
 }
 const rise=i=>(p(i+1)[1]-p(i)[1])/(p(i+1)[0]-p(i)[0])
 const slope=i=>{const a=rise(i-1),b=rise(i);return a*b<=0?0:2*a*b/(a+b)}
 return t=>{
  if(period)t=((t-list[0][0])%period+period)%period+list[0][0]
  if(!period&&t<=list[0][0])return list[0][1]
  if(!period&&t>=list[n-1][0])return list[n-1][1]
  let i=0;while(p(i+1)[0]<t)i++
  const [t0,a]=p(i),[t1,b]=p(i+1),d=t1-t0,u=(t-t0)/d,v=u*u,c=v*u
  return a*(2*c-3*v+1)+d*slope(i)*(c-2*v+u)+b*(3*v-2*c)+d*slope(i+1)*(c-v)
 }
}
const speed=(f,t)=>(f(t+.03)-f(t-.03))/.06
// One wing. raise lifts it, sweep draws it back, pitch lets the hem trail. hand and finger close the
// screen at its two hinges: positive tips drop toward the front of the panel, negative the other way.
function wing(q,s,{raise=0,sweep=0,pitch=0,hand=0,finger=0}){
 const id='wing_'+side(s)
 q.turn(id,pitch,-s*sweep,-s*raise)
 for(const [name,axis,a] of [['_tip',hinge[0],hand],['_finger',hinge[1],finger]]){
  const [x,y,z]=euler(about(axis,a*rad))
  q.turn(id+name,x,s*y,s*z)
 }
}
// The neck bends at three joints and the head cancels the sum, so the eye keeps its level. nod adds to it.
function crane(q,[a,b,c],yaw=0,nod=0,roll=0){
 q.turn('neck_0',a,yaw*.25,0);q.turn('neck_1',b,yaw*.25,0);q.turn('neck_2',c,yaw*.2,0)
 q.turn('head',nod-a-b-c,yaw*.3,roll)
}
// Tail joints bend in their own frame: lift raises the end, swing turns it to the left.
function lash(q,lift,swing=()=>0,twist=()=>0){
 tail.forEach((g,j)=>{
  const z=cross(g.x,g.y)
  q.turn(g.name,...euler(mul(about(g.y,swing(j)*rad),mul(about(g.x,-lift(j)*rad),about(z,twist(j)*rad)))))
 })
}
const frills=(q,a)=>{for(const s of sides)q.turn('frill_'+side(s),0,s*a,0)}
// `out` shrugs a hip away from the flank, so a tucked thigh lies beside the belly.
const legs=(q,f)=>{for(const s of sides)for(const i of [0,1]){
 const n=side(s)+'_'+i,{out=0,...to}=f(s,i)
 q.move('claw_'+n,s*out);q.foot(n,{hang:1,...to,x:(to.x??0)+s*out})
}}
// Idle holds the air with one slow beat and a long glide.
const beatIdle=flow([[0,0],[.7,1],[1.5,-.85],[2.2,.14],[2.95,-.1],[3.5,.02]],4)
const heave=flow([[0,-.5],[.7,-1],[1.65,1],[2.6,.45],[3.3,-.1]],4)
const flat=[45.5,-5.8,-7.3,-8.4,-9,-9,-8,-7,-5,-5,-4]
const clips={
 idle(q,t,u){
  const a=beatIdle(t),v=k=>speed(beatIdle,t-k)/2.9,h=heave(t-.05)
  q.move('body',0,2.6*h,.8*wave(u,.2))
  q.turn('body',-1.4*heave(t-.15),0,1.1*wave(u,.1))
  const look=q.key([[0,0],[1.7,0],[2.4,1],[3.1,1],[3.85,0],[4,0]]),breath=hold(t,2.35,2.75,2.95,3.45)
  const late=heave(t-.3)
  crane(q,[1.5*h-1.5*breath,1.2*h-breath,-1.4*late+1.5*breath],-17*look,1.4*heave(t-.15)-2.5*breath,4*look)
  q.turn('jaw',8*breath+1.2*wave(u,.4)+1.2,0,0)
  frills(q,5*breath+1.5*wave(u,.15,2))
  for(const s of sides){
   const w=k=>v(k+(s>0?0:.03))
   wing(q,s,{raise:4.5+18.5*a,sweep:5+5*max(0,v(0)),pitch:13-9*w(.05),hand:15*w(.12)+3,finger:19*w(.27)+2})
  }
  lash(q,j=>1.1*1.1**j*wave(u,.2-.05*j)+(j?0:1.5*late),j=>1.15*1.13**j*wave(u,.62-.055*j))
  legs(q,(s,i)=>({y:.9*heave(t-.25)*-1+(i?.6:0),z:1.3*wave(u,(s>0?0:.12)+i*.2),pitch:3*wave(u,.3+(s>0?0:.12)+i*.2)}))
 },
 fly(q,t,u){
  const S=v=>sin(tau*v+.35*sin(tau*v)),V=v=>(S(v+.01)-S(v-.01))/.02/8.2
  const a=S(u),chest=-S(u-.07),late=-S(u-.16)
  q.move('body',0,4.2*chest,1.6*wave(u,.1))
  q.turn('body',7-2.6*chest,0,0)
  crane(q,[4-3.2*chest,3-1.4*late,-2+1.6*late],0,-7+2.6*chest-1,0)
  q.turn('jaw',2+1.2*late,0,0)
  frills(q,-6+2*late)
  for(const s of sides){
   const up=k=>max(0,V(u-k)),down=k=>max(0,-V(u-k))
   wing(q,s,{raise:4+29*a,sweep:24+6*up(.03)+3*(1+a)**2,pitch:43-13*V(u-.05),hand:6+30*up(.06)-13*down(.06),finger:5+30*up(.13)-17*down(.13)})
  }
  const calm=[17,3,0,-3,-5,-5,-3,-2,-1,0,0]
  lash(q,j=>calm[j]+1.3*1.12**j*wave(u,.45-.075*j),j=>.8*1.1**j*wave(u,.1-.05*j)-2)
  legs(q,(s,i)=>({out:i?1:5.5,z:(i?7:6)+1.2*wave(u,(s>0?0:.08)-.1*i),y:-1.4+.7*wave(u,.4+(s>0?0:.08)),pitch:(i?24:18)+4*wave(u,.2-.1*i)}))
 },
 // The neck draws back like a bow, the jaw drops, and the head stays put while the fire burns.
 attack(q,t){
  const bow=q.key([[0,0],[.3,-.06],[1.35,1],[1.68,1.06],[1.98,-1,'in'],[2.25,-.86],[3.25,-.8],[3.8,.05],[4,0]])
  const spread=q.key([[0,0],[1.4,1],[1.72,1.05],[2.1,-.7,'in'],[2.55,-.35],[3.2,-.55],[3.7,.08],[4,0]])
  const burn=q.key([[0,0],[1.86,0],[2.1,1],[3.25,1],[3.65,0]]),shake=burn*(.6*sin(t*31)+.4*sin(t*47+1))
  const back=max(0,bow),push=max(0,-bow),open=max(0,spread),brace=max(0,-spread)
  // The push puts the open mouth on the muzzle point.
  q.move('body',0,2.5*back+5.2*push+.25*shake,8*back+.6*push)
  q.turn('body',-7*back-3*push,0,0)
  crane(q,[-10*back+7*push,-7*back+2*push,5*back-3*push],0,7*back-3*push+.35*shake,0)
  q.turn('jaw',q.key([[0,0],[1,4],[1.7,9],[1.96,30,'in'],[2.12,26],[3.22,27],[3.5,2],[3.62,3.5],[4,0]])+.8*shake,0,0)
  frills(q,-6*back+17*burn+.8*shake)
  for(const s of sides)wing(q,s,{raise:23*open-9*brace,sweep:15*open-7*brace,pitch:8*open+19*brace,hand:-7*open+13*brace+.5*shake,finger:-9*open+16*brace+.8*shake})
  lash(q,j=>(j?1.9:8)*back+(j?.5:4)*push,j=>1.5*1.06**j*burn*sin(t*2.4-j*.45)+1.2*back)
  legs(q,(s,i)=>({out:(i?2:4)*back+burn,y:1.5*back+burn,z:i?4*burn-2*back:-5*burn+2*back,pitch:i?8*burn:-10*burn+6*back}))
 },
 // Three heaves bring the orb up the throat. The fourth throws the whole head after it.
 ranged(q,t){
  const gag=.5*beat(t,.5,.3)+.75*beat(t,.95,.3)+beat(t,1.4,.32)
  const coil=q.key([[0,0],[1.45,.5],[1.76,1],[2,-.85,'in'],[2.14,-1],[2.8,.14],[3.4,-.03],[4,0]])
  const kick=q.key([[0,0],[1.98,0],[2.22,1],[2.9,-.14],[3.6,0]])
  const back=max(0,coil),push=max(0,-coil)
  q.move('body',0,1.2*gag+2*back+8.5*push-3*kick,2*gag+5*back+5*kick)
  q.turn('body',-2*gag-5*back+2*push-3.5*kick,0,0)
  crane(q,[-4*gag-9*back+9*push-3*kick,2.5*gag-5*back+5*push-2*kick,4*gag+6*back-3*push],0,4*gag+6*back-6.5*push-2*kick,1.5*gag*sin(t*13))
  q.turn('jaw',q.key([[0,0],[.5,5],[.7,2],[.95,7],[1.15,3],[1.4,9],[1.6,6],[1.78,9],[1.98,30,'in'],[2.2,24],[2.75,2],[3.1,0],[4,0]]),0,0)
  frills(q,-5*back+4*gag+15*kick)
  for(const s of sides)wing(q,s,{raise:5*gag+17*back-8*kick,sweep:4*gag+11*back-6*kick,pitch:6*back+15*kick,hand:-6*back+12*kick,finger:-7*back+5*gag+13*kick})
  lash(q,j=>(j?1.4:6)*back+(j?.8:3)*gag+(j?.3:3)*kick+q.key([[0,0],[2+.045*j,0],[2.25+.045*j,-1],[2.75+.045*j,1.5],[3.5,0]]),j=>1.1*back)
  legs(q,(s,i)=>({out:(i?2:4)*back+gag+.8*kick,y:gag+1.2*back+kick,z:i?3*kick-2*back:-4*kick+1.5*back,pitch:i?6*kick:-8*kick+5*back}))
 },
 // Too heavy to be thrown: the neck recoils, the wings catch the weight.
 hit(q,t){
  const k=q.key([[0,0],[.1,1,'out'],[.32,-.18],[.5,0]]),late=q.key([[0,0],[.05,0],[.2,1],[.38,-.12],[.5,0]])
  q.move('body',0,1.2*k,3.2*k)
  q.turn('body',-2.6*k,0,2.2*k)
  crane(q,[-7*k,-5*k,4*late],7*k,-2.5*k+3*late,-6*late)
  q.turn('jaw',12*k,0,0)
  frills(q,9*late)
  for(const s of sides)wing(q,s,{raise:(s>0?11:7)*k,sweep:-3*k,pitch:7*late,hand:13*late,finger:12*late})
  lash(q,j=>j?-.5*late:2*k,j=>.9*k)
  legs(q,(s,i)=>({y:1.5*late,z:-2*late}))
 },
 // The wings buckle, it drops on its belly, and neck and tail go limp joint by joint.
 death(q,t){
  const flail=beat(t,.32,.32),drop=q.key([[0,0],[.3,-.05],[1.12,1,'in'],[1.22,.95],[1.34,1]])
  const limp=(from,k=.42)=>q.key([[from,0],[from+k,1,'in'],[from+k+.1,.93],[from+k+.2,1]])
  q.move('body',0,-27*drop,0)
  q.turn('body',-5*beat(t,.45,.45),0,3*limp(.8))
  const [a,b,c]=[limp(.72,.5),limp(.84,.5),limp(.94,.5)],fall=beat(t,1,.42)
  crane(q,[24*a-10*flail,11*b-4*flail,2*c],-9*c,6*flail-9*fall+3*c,-9*c)
  q.turn('jaw',13*flail+6*c,0,0)
  frills(q,10*flail-8*c)
  for(const s of sides){
   const l=s>0?0:.07,air=hold(t,.35,.95,1.08,1.42+l),down=limp(1+l,.5)
   wing(q,s,{raise:15*flail+24*air-(s>0?12:10)*down,sweep:(s>0?14:24)*down+5*air,pitch:74*down+16*air,hand:14*flail+20*air+(s>0?8:-9)*down,finger:12*flail+22*air-(s>0?12:-9)*down})
  }
  lash(q,j=>flat[j]*limp(.78+.05*j,.4)+(j?-.5:-3)*flail,j=>-1.5*limp(.9+.05*j),j=>j>8?42*limp(1.2):0)
  legs(q,(s,i)=>({out:(i?3:5)*drop,hang:1-drop,x:s*(i?14:11)*drop,y:(i?-5.5:-12.5)*drop,z:(i?-9:-9)*drop,yaw:-s*26*drop}))
 },
 // It rises wrapped in its wings, opens them panel by panel and catches itself with one beat.
 summon(q,t){
  const shut=(from,to)=>1-smooth((t-from)/(to-from)),curl=shut(.85,1.75),tuck=shut(1.05,1.9)
  const beatOne=q.key([[1.2,0],[1.72,1],[2.06,-.75],[2.4,0]]),v=k=>q.key([[1.3+k,0],[1.5+k,1],[1.75+k,0],[1.9+k,-.8],[2.1+k,0],[2.2+k,.35],[2.38,0]])
  q.move('body',0,q.key([[1.5,0],[1.8,-1.5],[2.1,3.2],[2.4,0]]),0)
  q.turn('body',10*curl-3*beat(t,2.05,.33),0,0)
  crane(q,[13*curl,10*curl,6*curl],0,-10*curl+7*tuck-3*beat(t,2.05,.33),0)
  q.turn('jaw',9*beat(t,1.98,.36),0,0)
  frills(q,-9*curl+10*beat(t,2,.38))
  for(const s of sides)wing(q,s,{raise:22*beatOne-4*shut(1,1.6),sweep:60*shut(.95,1.65),pitch:9*max(0,-beatOne)+4*curl,hand:150*shut(1.08,1.76)+10*v(.05)*(1-shut(1.08,1.76)),finger:-150*shut(1.2,1.9)+10*v(.1)*(1-shut(1.2,1.9))})
  lash(q,j=>(j?1.5:14)*curl,j=>6*shut(.9+.05*j,1.7+.05*j))
  legs(q,(s,i)=>({out:(i?1:5)*curl,y:1.5*curl,z:(i?-2:2)*curl,pitch:6*curl}))
 }
}
export default {
 id:'rift_wyrm',center:60,span:248,icon:[66,.42,.14,186],paints,
 description:'An adult Rift Wyrm carries a crown of swept horns, a hinged furnace jaw and two ribbed wings veined with violet fire.',
 attack:'**Nightfall breath** · The wings brace and the jaw opens. A widening torrent of violet fire rolls out between the fangs.',
 props:{adult:true,boss:true,airborne:true,muzzle:[59,-84],collision:{width:3.8,height:7},movement:'The shoulders lift before the wing tips. The neck steadies the eye while a wave runs along eleven tail joints to the split blade.'},
 build,
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>{const n=side(s)+'_'+i;return [n,{hip:'claw_'+n,knee:'shin_'+n,foot:'paw_'+n}]}))),
 // The panels of a closing wing lie against each other.
 touch:[['wing_left','wing_left'],['wing_right','wing_right']],
 follow:[
  {bone:'frill_left',hz:2,damp:.32,limit:9},
  {bone:'frill_right',hz:1.7,damp:.32,limit:9},
  {bone:['spine_8','spine_9','spine_10'],hz:1.3,damp:.5,limit:7,gain:.4}
 ],
 pose(q){clips[q.action](q,q.t,q.u)}
}
