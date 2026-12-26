// Affine helpers for jointed rigs. A matrix is three rows of four: [r00,r01,r02,x, r10,…].
// Exported angles turn X and Z against the axes and Y with them. The game applies X, then Y, then Z.
import {radians} from '../../_build/sides.mjs'
const {sin,cos,acos,asin,atan2,hypot,abs,min,max,PI}=Math
export const identity=[1,0,0,0,0,1,0,0,0,0,1,0]
export const mul=(a,b)=>{
 const o=new Array(12)
 for(let i=0;i<3;i++){
  for(let j=0;j<3;j++)o[4*i+j]=a[4*i]*b[j]+a[4*i+1]*b[4+j]+a[4*i+2]*b[8+j]
  o[4*i+3]=a[4*i]*b[3]+a[4*i+1]*b[7]+a[4*i+2]*b[11]+a[4*i+3]
 }
 return o
}
export const linear=(m,[x,y,z])=>[m[0]*x+m[1]*y+m[2]*z,m[4]*x+m[5]*y+m[6]*z,m[8]*x+m[9]*y+m[10]*z]
export const apply=(m,[x,y,z])=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
export const shift=([x,y,z])=>[1,0,0,x,0,1,0,y,0,0,1,z]
export const sub=(a,b)=>a.map((v,i)=>v-b[i])
export const add=(a,b)=>a.map((v,i)=>v+b[i])
export const times=(a,k)=>a.map(v=>v*k)
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const unit=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)}
// Rotation part only, and its transpose. The transpose undoes a turn without a scale.
export const turnOnly=m=>[m[0],m[1],m[2],0,m[4],m[5],m[6],0,m[8],m[9],m[10],0]
export const turnBack=m=>[m[0],m[4],m[8],0,m[1],m[5],m[9],0,m[2],m[6],m[10],0]
export const invert=m=>{
 const r=turnBack(m),[x,y,z]=linear(r,[m[3],m[7],m[11]])
 r[3]=-x;r[7]=-y;r[11]=-z
 return r
}
export function rotation(degrees){
 const [a,b,c]=radians(degrees)
 return mul([cos(c),-sin(c),0,0,sin(c),cos(c),0,0,0,0,1,0],
  mul([cos(b),0,sin(b),0,0,1,0,0,-sin(b),0,cos(b),0],[1,0,0,0,0,cos(a),-sin(a),0,0,sin(a),cos(a),0]))
}
// The exported angles of a rotation matrix.
export function euler(m){
 const y=asin(max(-1,min(1,-m[8])))
 return [-atan2(m[9],m[10]),y,-atan2(m[4],m[0])].map(v=>v*180/PI)
}
// Right-handed turn about a unit axis.
export function about([x,y,z],a){
 const c=cos(a),s=sin(a),t=1-c
 return [t*x*x+c,t*x*y-s*z,t*x*z+s*y,0,t*x*y+s*z,t*y*y+c,t*y*z-s*x,0,t*x*z-s*y,t*y*z+s*x,t*z*z+c,0]
}
// Axis and angle of a rotation matrix.
export function spin(m){
 const a=acos(max(-1,min(1,(m[0]+m[5]+m[10]-1)/2)))
 if(a<1e-7)return [[0,1,0],0]
 if(PI-a>1e-4)return [unit([m[9]-m[6],m[2]-m[8],m[4]-m[1]]),a]
 const d=[m[0],m[5],m[10]].map(v=>max(0,(v+1)/2)**.5),k=d.indexOf(max(...d)),row=[[m[0]+1,m[1],m[2]],[m[4],m[5]+1,m[6]],[m[8],m[9],m[10]+1]]
 return [unit(row.map(r=>r[k])),a]
}
// Share u of the shortest turn from one orientation to another.
export function between(a,b,u){
 if(u<=0)return a
 if(u>=1)return b
 const [axis,angle]=spin(mul(b,turnBack(a)))
 return mul(about(axis,angle*u),a)
}
// Shortest turn that carries one direction onto another.
export function arc(from,to){
 const a=unit(from),b=unit(to),n=cross(a,b),s=hypot(...n),c=dot(a,b)
 if(s<1e-7)return c>0?identity:about(abs(a[0])<.9?unit(cross(a,[1,0,0])):unit(cross(a,[0,1,0])),PI)
 return about(n.map(v=>v/s),atan2(s,c))
}
export function boneMatrix({pivot},{position:p=[0,0,0],rotation:r=[0,0,0],scale:[x,y,z]=[1,1,1]}={}){
 return mul(mul(shift(add(pivot,p)),rotation(r)),mul([x,0,0,0,0,y,0,0,0,0,z,0],shift(times(pivot,-1))))
}
// World matrix of every bone. A child follows its whole parent chain.
export function boneMatrices(bones,pose){
 const out={}
 for(const b of bones){
  const local=boneMatrix(b,pose[b.name])
  out[b.name]=b.parent?mul(out[b.parent],local):local
 }
 return out
}
// A box keeps its own turn about its own pivot inside the bone.
export const cubeMatrix=c=>c.rotation?mul(mul(shift(c.pivot),rotation(c.rotation)),shift(times(c.pivot,-1))):identity
export const corners=(cube,m=cubeMatrix(cube))=>[...Array(8).keys()].map(n=>apply(m,cube.origin.map((v,i)=>n>>i&1?v+cube.size[i]+(cube.inflate??0):v-(cube.inflate??0))))
