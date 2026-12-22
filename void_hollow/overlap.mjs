// Oriented box tests for the motion reviews of the machines and the racing karts.
import {mul,apply,boneMatrices,cubeMatrix} from './rig.mjs'
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
// Every cube of a pose in model space, with its axes and its bounds.
export function boxes(bones,pose){
 const mats=boneMatrices(bones,pose),out=[]
 for(const bone of bones)for(const cube of bone.cubes){
  const m=cube.rotation?mul(mats[bone.name],cubeMatrix(cube)):mats[bone.name]
  const c=cube.origin.map((o,i)=>o+cube.size[i]/2),corners=[]
  for(let n=0;n<8;n++)corners.push(apply(m,c.map((v,i)=>v+(n>>i&1?1:-1)*cube.size[i]/2)))
  const lengths=[0,1,2].map(i=>Math.hypot(m[i],m[4+i],m[8+i]))
  const axes=[0,1,2].map(i=>lengths[i]>1e-6?[m[i]/lengths[i],m[4+i]/lengths[i],m[8+i]/lengths[i]]:null)
  const lo=[0,1,2].map(i=>Math.min(...corners.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...corners.map(p=>p[i])))
  out.push({bone:bone.name,cube,corners,axes,lo,hi,center:apply(m,c),tiny:Math.min(...lengths.map((l,i)=>l*cube.size[i]))<.05})
 }
 return out
}
// Separating axis test. Returns the smallest overlap depth, or 0 when the boxes are apart.
export function depth(a,b){
 if([0,1,2].some(i=>a.hi[i]<=b.lo[i]||b.hi[i]<=a.lo[i]))return 0
 const axes=[...a.axes,...b.axes].filter(Boolean)
 for(const u of a.axes)for(const v of b.axes)if(u&&v){
  const c=cross(u,v),l=Math.hypot(...c)
  if(l>1e-4)axes.push(c.map(x=>x/l))
 }
 let best=Infinity
 for(const ax of axes){
  const pa=a.corners.map(p=>dot(p,ax)),pb=b.corners.map(p=>dot(p,ax))
  const o=Math.min(Math.max(...pa),Math.max(...pb))-Math.max(Math.min(...pa),Math.min(...pb))
  if(o<=0)return 0
  best=Math.min(best,o)
 }
 return best
}
// True when every corner of a lies inside b.
export function inside(a,b){
 return a.corners.every(p=>b.axes.every((ax,i)=>{
  if(!ax)return false
  const d=dot(p.map((v,j)=>v-b.center[j]),ax)
  const half=Math.max(...b.corners.map(q=>dot(q.map((v,j)=>v-b.center[j]),ax)))
  return Math.abs(d)<=half+1e-6
 }))
}
// The pose a controller shows part way through a blend. Angles take the shortest way around,
// as every blended state asks for.
const turned=(a,b,u)=>b-(((b-a)%360+540)%360-180)*(1-u)
export function mix(from,to,u){
 const out={}
 for(const bone of new Set([...Object.keys(from),...Object.keys(to)])){
  const a=from[bone]??{},b=to[bone]??{},rest={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
  out[bone]=Object.fromEntries(Object.entries(rest).map(([channel,v])=>[channel,v.map((r,i)=>{const p=a[channel]?.[i]??r,q=b[channel]?.[i]??r;return channel==='rotation'?turned(p,q,u):p*(1-u)+q*u})]))
 }
 return out
}
export const label=box=>box.bone+'('+box.cube.paint+' '+box.cube.size.join('x')+' @'+box.cube.origin.map(v=>+v.toFixed(1)).join()+')'
