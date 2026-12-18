import {fracturePixel} from './void_watcher/fracture.mjs'
import {shell,rock,gem,eye,ivory} from './void_watcher/palette.mjs'
const rgba=hex=>parseInt(hex+'ff',16)
const stone=rock.map(rgba),light=gem.map(rgba),horn=ivory.map(rgba)
export function surface(style,side,x,y,w,h){
 if(style==='spent'||style==='flash')return rgba(fracturePixel(style,x,y,w,h))
 const X=Math.abs(x+.5-w/2),Y=Math.abs(y+.5-h/2)
 const edge=Math.min(x,y,w-1-x,h-1-y),top=side===4
 const lit=x+y<(w+h)/2
 // Use the Watcher's shell for the base and inlay only the exposed ridges.
 if(style==='brim'){
  if(top&&Math.abs(X-2.5)+Math.abs(Y-2.5)<=1)return light[2]
  if(side<4&&y===h-1&&X<w*.32)return light[X<1?4:1]
 }
 if(style==='petal'&&side===1&&X<1&&y>0&&y<h-1)return light[Y<2?3:1]
 if(style==='tile'&&side<4&&y>0&&y<h-1){
  const seam=Math.abs(X-w*.25)
  if(seam<1)return light[y===1?3:1]
  if(X<1)return stone[5]
 }
 if(style==='plume'){
  if(side<4&&y===h-1)return light[X<w*.25?3:1]
  if(top&&X+Y<2)return light[X+Y<1?5:2]
  if(side<4&&h>=5&&X+Y<2)return light[X+Y<1?5:3]
 }
 const eyeFace=(style==='eye'||style==='iris')&&side===1||style==='wingeye'&&(side===1||side===3)
 if(eyeFace&&edge>0){
  // Keep a whole, centered pupil on even-width masks with an odd height.
  const mask=style==='iris'
  const n=Math.min(w,h)-2-(mask?h%2:0)
  const dy=y+.5-h/2+(mask?h%2/2:0)
  if(X>n/2||Math.abs(dy)>n/2)return stone[1]
  const a=Math.floor(6+(x+.5-w/2)*12/n),b=Math.floor(6+dy*12/n)
  const pixel=eye[b][a]
  return pixel==='.'?rgba('080411'):light[+pixel]
 }
 if(style==='portal'){
  if(side<4)return 0
  const r=Math.hypot(X,Y),angle=Math.atan2(y+.5-h/2,x+.5-w/2)
  if(r>12)return 0
  const arc=Math.cos(angle*6+r*.55)
  if(r>10.7)return light[arc>.6?6:arc>-.5?4:2]
  if(r>9.5)return light[arc>.4?4:1]
  if(r>7.8&&arc>0)return light[arc>.8?5:3]
  if(r>3&&Math.cos(3*angle+r*1.5)>.6)return light[1]
  return stone[r<4?0:1]
 }
 if(style==='crystal'){
  // A long refracted highlight crosses the vertical facets.
  if(side>=4)return light[(top?4:1)+(edge===0?0:1)]
  const base=y<h*.25?3:y<h*.65?2:1
  const facet=x===1?2:x===0?1:x===w-1?-1:0
  return light[base+facet+(y+Math.floor(x/2)===Math.floor(h*.33)?2:0)]
 }
 if(style==='cap'){
  // Place clustered spores in a ring around a darker crown.
  if(side>=4){
   const r=Math.max(X,Y)
   if(side===4&&w>=6&&X<1.5&&Y<1.5)return light[5]
   if(w>=8&&Math.abs(X-2.5)+Math.abs(Y-2.5)<=1)return horn[5]
   return light[(top?3:0)+(edge>0?1:0)+(top&&r<1?1:0)]
  }
  if(w>=5&&Math.abs(X-w*.25)<.9&&y===0)return horn[5]
  return light[y===0?4:X<w*.25?2:1]
 }
 if(style==='stem')return horn[(x===0?4:x===w-1?2:3)+(y===0?-1:0)]
 if(style==='gills')return light[side>=4?Math.floor(Math.atan2(X,Y)*8)%2?5:3:x%2?6:y===0?3:4]
 if(style==='spark')return light[side%2?6:5]
 if(style==='bone'||style==='ivory'){
  const shade=top||y===0?1:y===h-1?-1:0
  return horn[Math.min(5,(style==='ivory'?4:3)+shade+(x===0?1:0))]
 }
 if(style==='pink'||style==='amethyst')return light[(style==='pink'?4:1)+(top||y===0?1:0)+(X<w/4?1:0)]
 if(style==='sigil'&&(side===1||side===3)){
  const d=X+Y
  if(d<w*.5)return light[d<1.3?7:d<w*.31?lit?5:4:d<w*.39?2:5]
 }
 if(style==='wing'||style==='wingeye'){
  if(edge===0)return stone[y===0?5:1]
  const vein=Math.abs(X-Y)
  return vein<.6?light[1]:stone[vein<1.6?4:2]
 }
 if(style==='trim'||style==='crest'){
  if(side<4&&X<1)return light[y===0?5:2]
  if(side>=4)return stone[X<1?5:edge===0?4:2]
  return stone[y===0?5:y===h-1?1:3]
 }
 return rgba(shell(x,y,w,h,side,style==='rock'))
}
