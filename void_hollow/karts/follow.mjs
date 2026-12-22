// Parts of a kart that answer the motion of its frame. Loose parts swing after it and the
// springs shorten under it.
import {boneMatrices,apply} from '../rig.mjs'
import {swing,lean} from '../follow.mjs'
import {frame} from './motion.mjs'
const {PI,atan2,min,max,abs}=Math
const degrees=180/PI,runs=new Map()
// Steady pushes of the layers, in units per second squared.
const steady={steer:s=>[-260*s,0,0],drift:s=>[-320*s,0,0],pitch:s=>[0,0,-300*s]}
export function follow(k,clip,t,L,input,P){
 const names=Object.keys(k.loose),key=k.id+' '+clip
 if(!names.length||steady[clip]&&!input)return
 if(!steady[clip]&&!runs.has(key))runs.set(key,swing({bones:k.bones,loose:k.loose,length:L,pose:t=>frame(k,clip,t,L)}))
 for(const name of names){
  const angle=steady[clip]?lean(k.loose[name],steady[clip](input)):runs.get(key)(name,t)
  const b=P[name]??={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
  b.rotation=b.rotation.map((v,i)=>v+(angle[i]||0))
 }
}
// A spring stands on its axle. It follows the axle down, reaches for its seat under the frame
// and scales to the distance between them.
export function compress(k,P){
 for(const {bone,on='body',axle,x,y,z,h} of k.shocks){
  const seat={...k.bones.find(b=>b.name===on),parent:undefined}
  const top=apply(boneMatrices([seat],P)[on],[x,y+h,z]),drop=P[axle]?.position[1]??0
  const [dx,dy,dz]=[top[0]-x,top[1]-y-h-drop,top[2]-z]
  if(max(abs(dx),abs(dy),abs(dz),abs(drop))<1e-3)continue
  const reach=h+dy
  P[bone]={position:[0,drop,0],rotation:[-atan2(dz,reach)*degrees,0,atan2(dx,reach)*degrees],scale:[1,min(2.2,max(.3,reach/h)),1]}
 }
}
