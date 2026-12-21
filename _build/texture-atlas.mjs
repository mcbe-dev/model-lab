import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'

export const boxKey = (uv, size) => [...uv,...size].join(',')
const keyFor = ({uv,size}) => boxKey(uv,size)
const pixel = (image,x,y) => 4*(y*image.width+x)
const tight = (tiles,width,order) => {
 const rows=new Int32Array(width), slots=new Map()
 let maxY=0
 for(const tile of order){
  const w=tile.w+2,h=tile.h+2
  let bx=-1,by=Infinity
  for(let x=0;x+w<=width;x++){
   let y=0
   for(let i=x;i<x+w&&y<by;i++)y=Math.max(y,rows[i])
   if(y<by){bx=x;by=y;if(!by)break}
  }
  if(bx<0)return
  slots.set(tile,[bx+1,by+1])
  rows.fill(by+h,bx,bx+w)
  maxY=Math.max(maxY,by+h)
 }
 return {width,height:Math.max(16,Math.ceil(maxY/4)*4),slots}
}

// Integer box UV sheets only. Keep all six sampled rectangles at 1:1 texel
// scale. Use a shared slot only if every PNG (including editor and glow
// variants) has identical RGBA at the same local coordinates.
export function compactBoxes(boxes,images){
 const {width,height}=images[0]
 assert(images.every(p=>p.width===width&&p.height===height))
 const original=new Map(), group=new Map()
 for(const {uv,size} of boxes){
  const [u,v]=uv,[a,b,c]=size
  const w=2*(a+c),h=b+c
  if(![u,v,a,b,c].every(Number.isInteger)||u<0||v<0||a<0||b<0||c<0||!w||!h||u+w>width||v+h>height)return
  const key=boxKey(uv,size)
  if(original.has(key))continue
  // Preserve the box rectangle, including corners of existing templates.
  const digest=createHash('sha256')
  for(const image of images)for(let j=0;j<h;j++){
   const start=pixel(image,u,v+j)
   digest.update(image.data.subarray(start,start+w*4))
  }
  const signature=size.join(',')+':'+digest.digest('hex')
  if(!group.has(signature))group.set(signature,{u,v,w,h})
  original.set(key,group.get(signature))
 }
 const tiles=[...group.values()]
 if(!tiles.length)return
 const rowWidth=Math.max(...tiles.map(t=>t.w+2))
 const stride=width>=512?32:width>=128?16:8
 const candidates=new Set([width,...Array.from({length:Math.ceil(width/stride)},(_,i)=>(i+1)*stride).filter(n=>n>=Math.max(16,rowWidth)&&n<=width)])
 // All trials preserve orientation. Multiple shelf widths and sort orders
 // find a compact layout even if the original editor canvas was very wide.
 let best
 const area=width*height
 const orders=[t=>t.h,t=>t.w,t=>t.w*t.h,t=>Math.max(t.w,t.h)].map(key=>tiles.slice().sort((a,b)=>key(b)-key(a)||b.h-a.h||b.w-a.w))
 for(const W of candidates)for(const order of orders){
  const next=tight(tiles,W,order)
  if(!next||next.width*next.height>area)continue
  if(!best||next.width*next.height<best.width*best.height)best=next
 }
 const merged=original.size-tiles.length
 if(!best){
  if(!merged)return
  // Small already tight sheets can still share identical original slots.
  best={width,height,slots:new Map(tiles.map(t=>[t,[t.u,t.v]])),inPlace:true}
 }
 if(best.width*best.height===area&&!merged)return
 const {slots}=best
 const offsets=new Map([...original].map(([key,tile])=>[key,slots.get(tile)]))
 const updated=images.map(image=>{
  const packed=new PNG({width:best.width,height:best.height})
  if(best.inPlace){
   // Keep each referenced original rectangle and its original one-texel border.
   // No old duplicate artwork remains unless another live island samples it.
   for(const t of tiles){
    const x=Math.max(0,t.u-1),end=Math.min(width,t.u+t.w+1)
    for(let y=Math.max(0,t.v-1);y<Math.min(height,t.v+t.h+1);y++){
     const from=pixel(image,x,y)
     image.data.copy(packed.data,from,from,from+(end-x)*4)
    }
   }
   return packed
  }
  for(const [t,[u,v]] of slots){
   for(let y=-1;y<=t.h;y++)for(let x=-1;x<=t.w;x++){
    const from=pixel(image,t.u+Math.min(t.w-1,Math.max(0,x)),t.v+Math.min(t.h-1,Math.max(0,y)))
    image.data.copy(packed.data,pixel(packed,u+x,v+y),from,from+4)
   }
  }
  return packed
 })
 let texels=0
 for(const {uv:[u,v],size} of boxes){
  const [a,b,c]=size,w=2*(a+c),h=b+c,[x,y]=offsets.get(keyFor({uv:[u,v],size}))
  for(let i=0;i<images.length;i++)for(let j=0;j<h;j++){
   const old=pixel(images[i],u,v+j),now=pixel(updated[i],x,y+j)
   assert(images[i].data.subarray(old,old+w*4).equals(updated[i].data.subarray(now,now+w*4)),'Repacked UV would change RGBA')
  }
  texels+=w*h*images.length
 }
 return {...best,offsets,images:updated,merged,texels}
}
