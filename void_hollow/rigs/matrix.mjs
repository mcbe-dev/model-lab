// Turns and inverses for jointed rigs. The affine base and the sign rules live in ../rig.mjs.
import {mul,apply,linear,rotation,boneMatrices,cubeMatrix} from '../rig.mjs'
export {mul,apply,linear,rotation,boneMatrices,cubeMatrix}
const {sin,cos,asin,atan2,hypot,PI}=Math
export const identity=[1,0,0,0,0,1,0,0,0,0,1,0]
// Rotation part only, transposed. It inverts every matrix without a scale.
export const turnBack=m=>[m[0],m[4],m[8],0,m[1],m[5],m[9],0,m[2],m[6],m[10],0]
export const invert=m=>{
 const r=turnBack(m),[x,y,z]=linear(r,[m[3],m[7],m[11]])
 r[3]=-x;r[7]=-y;r[11]=-z
 return r
}
export const turnOnly=m=>[m[0],m[1],m[2],0,m[4],m[5],m[6],0,m[8],m[9],m[10],0]
// The angles an animation file needs for a rotation matrix.
export function euler(m){
 const y=asin(Math.max(-1,Math.min(1,-m[8])))
 return [-atan2(m[9],m[10]),y,-atan2(m[4],m[0])].map(v=>v*180/PI)
}
export const sub=(a,b)=>a.map((v,i)=>v-b[i])
export const add=(a,b)=>a.map((v,i)=>v+b[i])
export const times=(a,k)=>a.map(v=>v*k)
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const unit=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)}
// Right-handed turn about a unit axis.
export function about([x,y,z],a){
 const c=cos(a),s=sin(a),t=1-c
 return [t*x*x+c,t*x*y-s*z,t*x*z+s*y,0,t*x*y+s*z,t*y*y+c,t*y*z-s*x,0,t*x*z-s*y,t*y*z+s*x,t*z*z+c,0]
}
// Shortest turn that carries one direction onto another.
export function arc(from,to){
 const a=unit(from),b=unit(to),n=cross(a,b),s=hypot(...n),c=dot(a,b)
 if(s<1e-7)return c>0?identity:about(Math.abs(a[0])<.9?unit(cross(a,[1,0,0])):unit(cross(a,[0,1,0])),PI)
 return about(n.map(v=>v/s),atan2(s,c))
}
export const boneMatrix=(bone,pose={})=>boneMatrices([{name:'one',pivot:bone.pivot}],{one:pose}).one
