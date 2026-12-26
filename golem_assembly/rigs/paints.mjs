// Surface rules for the golems. A rule takes one described texel and returns its color.
import {lit} from '../paint.mjs'
const {round,min,max,abs}=Math
export {lit}
export const ramp=text=>text.split(' ').map(h=>parseInt(h+'ff',16))
export const tone=(list,t)=>list[max(0,min(list.length-1,round(t)))]
// Column of a texel along its face: from the golem's right to its left, or from the front backward.
export const across=f=>f.side===0||f.side===2?f.k:f.i
export const span=f=>f.side===0||f.side===2?f.D:f.W
// One panel of a face. a and b are the texel inside the panel, w and h its size. Every panel has a lit upper
// edge, a shaded foot, worn patches and a short bright stroke that stops before the end.
export function panel(R,f,a,b,w,h,{base=2.4,seed=1,stroke=true,wear=1}={}){
 let t=base+(f.noise(seed,3)-.5)*1.5*wear+(f.noise(seed+9,2)>.8?-.7*wear:0)
 if(b===0)t+=1
 if(b===h-1&&h>2)t-=1
 if((a===0||a===w-1)&&w>4)t-=.7
 if(stroke&&h>3&&w>5){
  if(b===1&&a>1&&a<round(w*.5))t+=1.7
  if(a===w-3&&b>1&&b<max(3,round(h*.6)))t+=1
  if(a===2&&b===h-2)t-=1
 }
 return tone(R,t)
}
// A plain rule for a whole box.
export const plate=(R,o={})=>f=>f.side>=4
 ?panel(R,f,f.i,f.D-1-f.k,f.W,f.D,{...o,base:(o.base??2.4)+(f.side===5?-1.2:.3)})
 :panel(R,f,across(f),f.j,span(f),f.H,o)
// The body of a golem: a crown plate over a dark base, split by the slot with the eyes. deco may answer first.
// eye is the lit ramp, slot the ramp around it. The slot runs on around the corner for `wrap` texels.
export const slotTop=5,slotRows=3,eyeWide=5
export const shell=({up,low,eye,slot,band=slot,wrap=2,seed=1,deco,liner})=>f=>{
 // A dark line above and below the eyes keeps them readable on a pale face.
 if(liner&&(f.j===slotTop-1||f.j===slotTop+slotRows)&&(f.side===1?f.i<=eyeWide||f.i>=f.W-1-eyeWide:f.side!==3&&f.side<4&&f.k<wrap))return tone(liner,f.j<slotTop?.6:1.6)
 const own=deco?.(f)
 if(own!==undefined)return own
 if(f.side===4)return panel(up,f,f.i,f.D-1-f.k,f.W,f.D,{seed,base:2.7})
 if(f.side===5)return panel(low,f,f.i,f.k,f.W,f.D,{seed:seed+3,base:1.3,stroke:false})
 const a=across(f),w=span(f),j=f.j-slotTop
 if(j<0)return panel(up,f,a,f.j,w,slotTop,{seed})
 if(j<slotRows){
  if(f.side===1&&(a<eyeWide||a>=w-eyeWide)){
   // The outer end of an eye burns brightest, the row under the brow is shaded.
   const out=min(a,w-1-a)
   return lit(eye,3.4-(j===2?1.3:0)-(j===0?.6:0)+(out<3&&j===1?1.6:0)-(out===4?1.2:0))
  }
  if((f.side===0||f.side===2)&&a<wrap)return lit(eye,2.6-(j===2?1:0)-a*.7)
  if(f.side===1||(f.side!==3&&a===wrap))return tone(slot,.4)
  return panel(band,f,a,j,w,slotRows,{seed:seed+5,base:1.9,stroke:false})
 }
 return panel(low,f,a,j-slotRows,w,f.H-slotTop-slotRows,{seed:seed+2,base:2.1})
}
// A drawing over a base rule, one list of rows per face. ink maps letters to rules, a dot keeps the base.
export const map=(base,ink,faces)=>f=>{
 const name=f.side===0||f.side===2?'side':f.face,rows=faces[name]
 if(!rows)return base(f)
 const c=name==='side'?f.k:f.i,r=f.side>=4?f.D-1-f.k:f.y,v=ink[rows[r]?.[c]]
 return v?v(f):base(f)
}
