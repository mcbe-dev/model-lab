import {PNG} from 'pngjs'
import {describe} from './rigs/face.mjs'
// Steps of the light in eyes, runes and lamps: awake, fading, powered down.
export const levels=['awake','fading','dark']
const keep=[1,.5,.2],night=[22,20,30]
let step=0
// A lit texel. It carries alpha 254 through the painter, which turns it into light in the exported sheet.
export function lit(ramp,t){
 const c=ramp[Math.max(0,Math.min(ramp.length-1,Math.round(t)))],k=keep[step]
 const [r,g,b]=[24,16,8].map((s,i)=>Math.round((c>>>s&255)*k+night[i]*(1-k)))
 return (r*2**24+g*2**16+b*2**8+254)>>>0
}
export function paint(p,level=0){
 const boxes=p.bones.flatMap(b=>b.cubes).sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])
 let width=32,height
 do{
  width*=2
  let x=0,y=0,line=0
  for(const c of boxes){
   const [w,h,d]=c.size
   if(x+2*(w+d)>width){x=0;y+=line;line=0}
   c.uv=[x,y];x+=2*(w+d);line=Math.max(line,h+d)
  }
  height=2**Math.ceil(Math.log2(y+line))
 }while(height>width)
 const im=new PNG({width,height})
 im.lit=new Set()
 step=level
 for(const cube of boxes){
  const [u,v]=cube.uv,[w,h,d]=cube.size,rule=p.paints[cube.paint]
  for(const [side,a,b,W,H] of [[0,0,d,d,h],[1,d,d,w,h],[2,d+w,d,d,h],[3,w+2*d,d,w,h],[4,d,0,w,d],[5,d+w,0,w,d]])
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const color=rule(describe(side,x,y,W,H,cube)),at=(v+b+y)*im.width+u+a+x
    if(!(color&255))throw Error(cube.paint+' leaves a hole at '+[side,x,y])
    if((color&255)===254)im.lit.add(at)
    im.data.writeUInt32BE((color|255)>>>0,4*at)
   }
 }
 step=0
 return im
}
// Lit texels carry a low alpha, which the emissive material reads as light. A golem without power has none.
export function emissive(im,level=0){
 const data=Buffer.from(im.data)
 if(level<levels.length-1)for(const at of im.lit)data[4*at+3]=32
 return PNG.sync.write({width:im.width,height:im.height,data})
}
