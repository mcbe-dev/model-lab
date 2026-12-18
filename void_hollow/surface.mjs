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
 if(style==='iris'&&w===38&&side===1){
  const r=Math.hypot(X,Y),angle=Math.atan2(Y,X)
  if(r>18)return rgba(shell(x,y,w,h,side))
  if(r>15)return Math.min(X,Y)<1||Math.abs(X-Y)<1?horn[3]:stone[lit?5:2]
  if(r>13)return light[lit?4:1]
  if(r>11)return stone[0]
  if(Math.max(X,Y)<5)return stone[0]
  const tooth=Math.floor(angle*8/Math.PI)%2
  return light[(lit?4:2)+tooth+(r>9?1:0)+(Math.min(X,Y)<1?1:0)]
 }
 if(style==='seal'){
  const r=Math.hypot(X,Y)
  if(r>6||r<4.3)return 0
  return light[Math.min(X,Y)<1?7:r<5?5:2]
 }
 if(style==='ember')return light[edge===0?lit?4:2:lit?7:6]
 if(style==='beam'){
  const across=side>=4?X:side%2?Math.max(X,Y):Y
  return light[across<1?7:(x+y)%6<2?5:3]
 }
 if(style==='coil')return edge===0?stone[5]:edge===1?light[2]:X+Y<2?light[7]:light[4]
 if(style==='rib'&&side<4&&y===Math.floor(h/2))return light[X<w*.25?4:1]
 if(style==='sail'&&side<4&&edge>0){
  const band=Math.floor(y/5)+Math.floor(X/2)
  if(y>=h-5)return light[y===h-3?4:1]
  if(X<2&&Y<3)return light[Y<1?4:2]
  if(X<3&&Y<6)return light[0]
  return stone[band%4===0?5:band%4===1?4:2]
 }
 if(style==='housing'&&edge>0){
  if(edge===2)return stone[6]
  if(edge===3)return stone[0]
  if(edge===5&&Math.min(X,Y)<4)return light[3]
  if(Math.max(X,Y)<3)return stone[1]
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
  if(top&&w>=5)return horn[edge===0?3:lit?5:4]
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
