import {menagerie} from './menagerie.mjs'
import {custodians,install} from './custodians.mjs'
export const products=[]
function rig(id,story,span,center,width,height,yaw=.44,pitch=.24,action){
 const bones=[],p={id,action,title:id.split('_').map(x=>x[0].toUpperCase()+x.slice(1)).join(' '),story,span,center,collision:{width,height},bones,mob:true,yaw,pitch}
 products.push(p)
 let current
 function joint(name,x=0,y=center,z=0,parent='heart'){
  current={name,pivot:[x,y,z],cubes:[],...(parent?{parent}:{})}
  bones.push(current)
 }
 function box(paint,x,y,z,w,h,d,roll=0,pitch=0,yaw=0){
  const inflate=({bronze:.014,ivory:.024,gold:.042,jade:.06,star:.07,face:.05,robe:.008,sigil:.016}[paint]??0)
  current.cubes.push({paint,...(inflate?{inflate}:{}),origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(roll||pitch||yaw?{rotation:[-pitch,yaw,-roll],pivot:[x,y,z]}:{})})
 }
 function dial(x,y,z,r){
  box('gold',x,y,z,r,r,2,45)
  box('ink',x,y,z-1,r-1,r-1,1,45)
  box('jade',x,y,z-1.6,r-2,r-2,1,45)
  if(r>=5)box('star',x,y,z-2.2,2,2,1,45)
 }
 joint('heart',0,center,0,null)
 return [joint,box,dial]
}
for(const {id} of custodians)install(rig,products,id)
menagerie(rig,products)
