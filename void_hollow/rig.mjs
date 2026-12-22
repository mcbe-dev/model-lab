import {radians} from '../_build/sides.mjs'
// Bone chains of any depth. Matrices are 3×4 affine rows: [r00,r01,r02,x, r10,…].
const {sin,cos}=Math
export const mul=(a,b)=>{
 const o=new Array(12)
 for(let i=0;i<3;i++){
  for(let j=0;j<3;j++)o[4*i+j]=a[4*i]*b[j]+a[4*i+1]*b[4+j]+a[4*i+2]*b[8+j]
  o[4*i+3]=a[4*i]*b[3]+a[4*i+1]*b[7]+a[4*i+2]*b[11]+a[4*i+3]
 }
 return o
}
export const apply=(m,[x,y,z])=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
export const linear=(m,[x,y,z])=>[m[0]*x+m[1]*y+m[2]*z,m[4]*x+m[5]*y+m[6]*z,m[8]*x+m[9]*y+m[10]*z]
const shift=([x,y,z])=>[1,0,0,x,0,1,0,y,0,0,1,z]
const identity=shift([0,0,0])
// Bedrock turns X first, then Y, then Z, with the signs of the exported angles.
export function rotation(degrees){
 const [a,b,c]=radians(degrees)
 return mul([cos(c),-sin(c),0,0,sin(c),cos(c),0,0,0,0,1,0],
  mul([cos(b),0,sin(b),0,0,1,0,0,-sin(b),0,cos(b),0],[1,0,0,0,0,cos(a),-sin(a),0,0,sin(a),cos(a),0]))
}
// World matrix of every bone. A child follows its whole parent chain.
export function boneMatrices(bones,pose){
 const out={}
 for(const {name,parent,pivot} of bones){
  const {position:p=[0,0,0],rotation:r=[0,0,0],scale:[x,y,z]=[1,1,1]}=pose[name]??{}
  const local=mul(mul(shift(pivot.map((v,i)=>v+p[i])),rotation(r)),mul([x,0,0,0,0,y,0,0,0,0,z,0],shift(pivot.map(v=>-v))))
  out[name]=parent?mul(out[parent],local):local
 }
 return out
}
// A box keeps its own turn about its own pivot inside the bone.
export const cubeMatrix=c=>c.rotation?mul(mul(shift(c.pivot),rotation(c.rotation)),shift(c.pivot.map(v=>-v))):identity
// Editor groups at any depth.
export const groups=list=>list.flatMap(g=>typeof g==='string'?[]:[g,...groups(g.children)])
