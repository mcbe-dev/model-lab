// Boxes and paint of the Watcher. Boxes are measured from the pivot of their bone.
import {rock as R,gem,eye,ivory} from './palette.mjs'
// Matte violet enamel, as on the machines. It never glows.
const V=['34163f','51265d','794079','824596','a562bb']

// Visit every texel of a box. X runs right, Y down and Z back in model space,
// so one rule can carry a line around the corners.
export function carve([u,v],[W,H,D],rule,put){
 for(let side=0;side<6;side++){
  const w=side>3||side%2?W:D,h=side>3?D:H
  const left=side>3?D+(side-4)*W:[0,D,D+W,2*D+W][side],top=side>3?0:D
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const X=side===0?0:side===2?W-1:side===3?W-1-x:x
   const Y=side===4?0:side===5?H-1:y
   const Z=side===0?D-1-x:side===1?0:side===2?x:side===3?D-1:side===4?D-1-y:y
   put(u+left+x,v+top+y,rule({side,x,y,w,h,X,Y,Z,W,H,D}))
  }
 }
}
// Chipped basalt: a lit upper edge, a dark foot and broad facets between them.
function basalt({side,x,y,w,h},lift=0){
 const tone=n=>R[Math.max(0,Math.min(6,n+lift))]
 if(side===5)return tone(y===0?3:x===0||y===h-1||x===w-1?2:(x+y>>2)%2?1:2)
 if(side===4){
  if(y===h-1||x===0)return tone(6)
  if(y===0||x===w-1)return tone(3)
  return tone(((x>>1)+(y>>1)*2)%5===0?4:5)
 }
 if(y===0)return tone(x===w-1?5:6)
 if(y===h-1)return tone(x===0?2:1)
 if(x===0)return tone(5)
 if(x===w-1)return tone(2)
 const facet=(x+2*y+side*3)%9
 return tone(y<h/2?facet<3?5:4:facet<2?2:facet<6?3:4)
}
function enamel({side,x,y,w,h}){
 if(side===5)return V[Math.min(x,y,w-1-x,h-1-y)===0?0:1]
 if(side===4?y===h-1||x===0:y===0)return V[4]
 if(side===4?y===0||x===w-1:y===h-1)return V[1]
 const chip=((x>>1)*3+(y>>1)*5+side)%7
 return V[chip===0?1:chip===3?2:3]
}

// The first box carries the iris. The eyelid tracks find it by its width.
function heart(f){
 const {side,x,y,w}=f
 if(side===1){
  if(x<2||y<2||x>13||y>13)return R[Math.min(x,y,15-x,15-y)?0:2]
  const z=eye[y-2][x-2]
  return z==='.'?'080411':gem[+z]
 }
 // A violet seam runs around the waist, between the upper and the lower plates.
 if(side<4&&(y===7||y===8))return V[y===8?1:(x+side)%5<2?3:4]
 if(side<4&&(y===6||y===9))return R[y===6?1:5]
 if(side<4&&(x===0||x===w-1))return R[y===0?6:4]
 return basalt(f)
}
// Raised frame around the sunk eye. Its inner walls catch a little violet.
const bezel=edge=>f=>{
 const {side,x,y,w,h}=f
 if({top:5,bottom:4,right:2,left:0}[edge]===side)return V[(edge==='top'||edge==='bottom'?y:x)===(side===2||side===5?0:side===0||side===4?1:0)?2:0]
 if(side!==1)return basalt(f)
 const outer={top:y===0,bottom:y===h-1,right:x===0,left:x===w-1}[edge]
 const long=edge==='top'||edge==='bottom'?x:y
 if(edge==='bottom')return R[outer?2:long%6===4?4:5]
 if(edge==='top')return R[outer?6:long%6===1?4:3]
 if(edge==='right')return R[outer?long%6===4?4:5:2]
 return R[outer?3:long%6===2?4:5]
}
// Corner armor steps out over the bezel and pins it with one ivory stud.
const corner=front=>f=>{
 const {side,x,y,Z,D}=f
 if(front&&side===1&&x===1&&y===1)return ivory[4]
 if(side!==1&&side!==3&&Z===(front?D-1:0)&&(side<4||side===4))return V[side===4?3:y===0?4:y===2?1:3]
 return basalt(f,1)
}
const plate=f=>{
 const {side,x,y,w,h}=f
 if((side===0||side===2||side===3)&&w>6&&(x===1||x===w-2)&&y===h-2)return R[1]
 return basalt(f)
}
// Two violet roof plates meet at a dark ridge. A socket holds each horn.
const roof=f=>{
 const {side,X,Z,W,D}=f
 if(side!==4)return enamel(f)
 const horn=Math.min(Math.abs(X-2),Math.abs(X-11))
 if(horn<=2&&Math.abs(Z-4.5)<=2.5)return R[Math.abs(Z-4.5)>2&&Z>4?5:2]
 if(X===6||X===7)return R[X===6?1:4]
 if((X===1||X===W-2)&&(Z===1||Z===D-2))return R[1]
 return enamel(f)
}
const keel=f=>{
 const {side,x,y,w,h}=f
 if(side!==5)return basalt(f,-1)
 const ring=Math.min(x,y,w-1-x,h-1-y),r=Math.abs(x-w/2+.5)+Math.abs(y-h/2+.5)
 return w>6?R[ring===0?4:r<6?2:3]:ring===0?V[3]:r<2?R[1]:V[ring===1?1:2]
}
// A shut violet eye sits on the seam of each flank and the back.
const boss=f=>{
 const {side,x,y,w}=f
 if(w<4||side>3)return enamel(f)
 return y===2?x===0||x===w-1?V[1]:R[0]:V[y===0?4:y===3?1:x===0?4:3]
}
const horn=i=>f=>{
 const {side,x,y,w}=f,shade=x===0?1:0
 const tone=side===4?3+i:side===5?2:i===0?2:i===1?(y===0?4:3):5
 return ivory[Math.min(5,tone+shade)]
}
export const coreParts=[
 {key:'heart',at:[-8,-8,-8],size:[16,16,16],uv:[0,0],rule:heart},
 {key:'bezel_top',at:[-6,6,-10],size:[12,2,2],uv:[0,47],rule:bezel('top')},
 {key:'bezel_bottom',at:[-6,-8,-10],size:[12,2,2],uv:[28,47],rule:bezel('bottom')},
 {key:'bezel_right',at:[-8,-6,-10],size:[2,12,2],uv:[0,52],rule:bezel('right')},
 {key:'bezel_left',at:[6,-6,-10],size:[2,12,2],uv:[8,52],rule:bezel('left')},
 ...[-1,1].flatMap(s=>[1,-1].flatMap((h,j)=>{
  const x=s<0?-9:6,y=h>0?6:-9,name=(s<0?'right_':'left_')+(h>0?'upper':'lower')
  return [
   {key:'corner_front_'+name,at:[x,y,-11],size:[3,3,6],uv:[16+18*j,52],rule:corner(true)},
   {key:'corner_back_'+name,at:[x,y,5],size:[3,3,4],uv:[16+14*j,61],rule:corner(false)}
  ]
 })),
 ...[-1,1].flatMap(s=>[
  {key:'flank_upper_'+(s<0?'right':'left'),at:[s<0?-9:8,1,-6],size:[1,5,12],uv:[0,92],rule:plate},
  {key:'flank_lower_'+(s<0?'right':'left'),at:[s<0?-9:8,-6,-6],size:[1,5,12],uv:[26,92],rule:plate},
  {key:'flank_boss_'+(s<0?'right':'left'),at:[s<0?-9.5:7.5,-2,-2],size:[2,4,4],uv:[52,52],rule:boss}
 ]),
 {key:'back_upper',at:[-6,1,8],size:[12,5,1],uv:[52,92],rule:plate},
 {key:'back_lower',at:[-6,-6,8],size:[12,5,1],uv:[52,98],rule:plate},
 {key:'back_boss',at:[-2,-2,7.5],size:[4,4,2],uv:[44,61],rule:boss},
 {key:'roof',at:[-7,8,-5],size:[14,1,10],uv:[64,61],rule:roof},
 {key:'keel_upper',at:[-5,-9,-5],size:[10,1,10],uv:[64,73],rule:keel},
 {key:'keel_lower',at:[-3,-10,-3],size:[6,1,6],uv:[78,92],rule:keel},
 // Each stepped horn belongs to the core.
 ...[-1,1].flatMap(s=>[
  [4.5,8,0,3,2,3,0,86],
  [5,10,.5,2,2,2,12,86],
  [5.5,12,1,1,1,1,20,86]
 ].map(([x,y,z,w,h,d,u,v],i)=>({key:'ivory_'+s+'_'+i,at:[s*x-w/2,y,z-d/2],size:[w,h,d],uv:[u,v],rule:horn(i)})))
]

// A satellite is a small copy of the shell: a frame, a violet groove, a block and a rear pad.
const cut=['3553','5764','4653','2332']
const frame=edge=>f=>{
 const {side,x,y,w,h}=f
 if({top:5,bottom:4,right:2,left:0}[edge]===side)return V[f.Z?1:2]
 if(side!==1)return basalt(f,1)
 if(edge==='top')return R[y===0?6:x>1&&x<w-2?2:4]
 if(edge==='bottom')return R[y===0?x>1&&x<w-2?6:4:2]
 return R[(edge==='right')===(x===0)?5:edge==='right'?2:4]
}
function groove({side,x,y,w,h}){
 if(side===1){
  const edge=Math.min(x,y,w-1-x,h-1-y)
  if(edge)return gem[+cut[y-1][x-1]]
  return (x===0||x===w-1)&&(y===0||y===h-1)?gem[4]:R[0]
 }
 return V[side===4?4:side===5?0:y===0?4:y===h-1?1:3]
}
const block=f=>{
 const {side,x,y,w,h}=f
 // Broken frames show the crystal below. The other corners stay covered.
 if(side===1)return Math.min(x,w-1-x)<2&&Math.min(y,h-1-y)<2?gem[(x+y)%2?2:3]:R[1]
 return basalt(f,1)
}
const pad=f=>f.side===3?f.x===0||f.y===0?V[4]:f.x===3||f.y===3?V[1]:R[f.y===1?1:4]:enamel(f)
// Corner lost by each satellite, as signs along X and Y.
const lost=[[-1,1],[-1,-1],[1,-1],[1,1]]
export function moonParts(i){
 const [sx,sy]=lost[i]
 const bar=(edge,y)=>sy===Math.sign(y+1)?
  {key:'frame_'+edge,at:[sx<0?-2:-4,y,-4],size:[6,2,2],uv:[38,edge==='top'?37:42],rule:frame(edge)}:
  {key:'frame_'+edge,at:[-4,y,-4],size:[8,2,2],uv:edge==='top'?[38,33]:[0,109],rule:frame(edge)}
 return [
  {key:'block',at:[-4,-4,-1],size:[8,8,4],uv:[0,33],rule:block},
  {key:'groove',at:[-3,-3,-2],size:[6,6,1],uv:[24,33],rule:groove},
  bar('top',2),bar('bottom',-4),
  {key:'frame_right',at:[-4,-2,-4],size:[2,4,2],uv:[24,40],rule:frame('right')},
  {key:'frame_left',at:[2,-2,-4],size:[2,4,2],uv:[20,109],rule:frame('left')},
  {key:'pad',at:[-2,-2,3],size:[4,4,1],uv:[28,109],rule:pad}
 ]
}
