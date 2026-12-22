import {surface} from './surface.mjs'
import {PNG} from 'pngjs'
export function paint(model){
 const dup=new Map()
 const cubes=model.bones.flatMap(b=>b.cubes)
 const key=c=>c.paint+':'+c.size.join(',')
 const unique=cubes.filter(c=>{if(dup.has(key(c)))return false;dup.set(key(c),c);return true})
 function pack(width){
  const heights=Array(width).fill(0)
  for(const c of unique.sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])){
   const [w,h,d]=c.size,W=2*(w+d)
   let best=1e6,x
   for(let j=0;j+W<=width;j++){
    const y=Math.max(...heights.slice(j,j+W))
    if(y<best){best=y;x=j}
   }
   c.uv=[x,best];heights.fill(best+h+d,x,x+W)
  }
  return Math.max(...heights)
 }
 let width=model.mob?128:64,height=pack(width)
 while(height>width&&width<1024){width*=2;height=pack(width)}
 height=2**Math.ceil(Math.log2(Math.max(64,height)))
 if(unique.some(c=>c.uv[1]+c.size[1]+c.size[2]>height))throw Error('Atlas overflow')
 for(const c of cubes)c.uv=dup.get(key(c)).uv
 const im=new PNG({width,height})
 function face(u,v,w,h,style,side,size){
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   im.data.writeUInt32BE(surface(style,side,i,j,w,h,size),4*((v+j)*width+u+i))
  }
 }
 for(const {size,uv:[u,v],paint} of unique){
  const [w,h,d]=size
  face(u,v+d,d,h,paint,0,size);face(u+d,v+d,w,h,paint,1,size);face(u+d+w,v+d,d,h,paint,2,size)
  face(u+2*d+w,v+d,w,h,paint,3,size);face(u+d,v,w,d,paint,4,size);face(u+d+w,v,w,d,paint,5,size)
 }
 return im
}
