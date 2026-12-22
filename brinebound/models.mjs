import {crew} from './crew/index.mjs'
import {fleet} from './fleet/index.mjs'
import {kit} from './fleet/kit.mjs'
export const products=[]
let p,b
const sides=[-1,1],rad=Math.PI/180
function start(id,action,story,span,center,width,height,color,yaw=.48,pitch=.26,ground=false){
 p={id,title:id.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' '),action,story,span,center,collision:{width,height},color,yaw,pitch,ground,mob:true,bones:[],joints:{}}
 products.push(p)
 joint('root',[0,0,0],null)
 joint('body',[0,center,0])
 return p
}
function joint(name,pivot,parent='root',wave=[0,0,0],accent=[0,0,0],phase=0,reach){
 b={name,pivot,cubes:[],...(parent?{parent}:{})}
 p.bones.push(b)
 // Reach slides a bone along its track during the signature motion.
 if(parent&&name!=='body')p.joints[name]={wave,accent,phase,...(reach?{reach}:{})}
 return b
}
function use(name){return b=p.bones.find(v=>v.name===name)}
function box(paint,x,y,z,w,h,d,rz=0,rx=0,ry=0,inflate=0){
 const cube={paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(inflate?{inflate}:{}),...(rz||rx||ry?{pivot:[x,y,z],rotation:[-rx,ry,-rz]}:{})}
 b.cubes.push(cube)
 return cube
}
function line(m,x,y,X,Y,z,t,d=t){
 box(m,(x+X)/2,(y+Y)/2,z,Math.round(Math.hypot(X-x,Y-y)) +1,t,d,Math.atan2(Y-y,X-x)/rad)
}
function port(x,y,z,r,eyes=false){
 const n=r*2-1
 box('dark',x,y,z,n,n,2)
 for(let i=0;i<8;i++){
  const a=i*45
  box('bronze',x+r*Math.sin(a*rad),y+r*Math.cos(a*rad),z-.6,Math.ceil(.84*r),r>5?2:1,2,-a)
 }
 if(eyes){
  for(const s of sides)box('light',x+s*r*.48,y,z-1.1,2,3,1)
 }else box('light',x,y,z-1,n-2,n-2,1)
 for(const s of (eyes?sides:[0])){
  box('dark',x,y+s*r*.38,z-1.6,n,1,1)
  box('dark',x+s*r*.2,y,z-1.85,1,n,1)
 }
}
function helmet(y,r){
 const w=2*r
 box('reef',0,y,0,w-4,w,w-3)
 box('reef',0,y,0,w,w-5,w-4)
 box('bronze',0,y,0,w-5,w-5,w)
 for(const s of sides){
  box('bronze',s*(r-2),y,0,1,w-3,w-2)
  box('bronze',s*r,y,0,2,r+1,r+1)
  box('dark',s*(r+1),y,0,1,r,r)
  box('light',s*(r+1.4),y,0,1,r-2,r-2)
  box('dark',s*(r+1.8),y,0,1,1,r)
  box('dark',s*(r+1.85),y,0,1,r,1)
 }
 box('bronze',0,y+r,0,r+1,2,r+1)
 box('dark',0,y+r+1,0,r,1,r)
 for(const s of sides)box('light',s*1.5,y+r+1.4,0,2,1,r-2)
 box('bronze',0,y-r+.3,0,w-1,3,w-2)
 box('reef',0,y-r+.3,0,w,2,w-1)
 for(const s of [-2,-1,0,1,2])box(s%2?'gold':'bronze',s*r*.36,y-r+.3,-r,2,2,2)
 port(0,y,-r-.7,r-2,r>7)
}
function lamp(x,y,z){
 box('light',x,y,z,4,5,4)
 for(const s of sides){
  box('bronze',x,y+s*2.7,z,5,1,5)
  for(const t of sides)box('dark',x+s*2,y,z+t*2,1,5,1)
 }
 box('oak',x,y+4,z,2,2,2)
}
// The second crew follows the root style guide: one exaggerated feature, a calm body, small wide-set
// eyes with one catchlight texel and a blink bone, and stride legs that swing only while walking.
function eyes(x,y,z,parent,side=false){
 for(const s of sides){
  joint('blink_'+(s<0?'l':'r'),[s*x,y,z],parent)
  box('dark',s*x,y,z,1,1,1)
  if(side)box('shine',s*x,y,z+1,1,1,1)
  else box('shine',s*(x+1),y,z,1,1,1)
 }
 use(parent)
}
const tag=s=>s<0?'l':'r'
// The first three crews live one to a file in crew/, the machines and the karts in fleet/.
const parts=kit({start,joint,use,box,line,port,helmet,lamp,eyes,tag,sides,rad})
for(const {model,ticks,finishes} of Object.values({...crew,...fleet})){
 model(parts)
 Object.assign(p,ticks&&{ticks},finishes&&{finishes})
}
