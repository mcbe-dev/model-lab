import {fracturePixel} from './void_watcher/fracture.mjs'
import {shell,rock,gem,eye,ivory} from './void_watcher/palette.mjs'
const rgba=hex=>parseInt(hex+'ff',16)
const stone=rock.map(rgba),light=gem.map(rgba),horn=ivory.map(rgba)
const velvet='1c142e 302044 472e60 664485 9465ae c79adb f1c8ff'.split(' ').map(rgba)
const ocean='17183a 272753 374079 525ca0 7589cc a0d9ef e2ffff'.split(' ').map(rgba)
const gold='914354 d56c4c f2a951 ffdf87 fff0bf'.split(' ').map(rgba)
const black=rgba('100922'),pink=rgba('ff87ac')
// Draw the same facial disc on both shutters so only the eyes change at death.
function portrait(style,x,y,w,h){
 const [face,mode]=style.split('_'),owl=face==='owlFace',kit=face==='kitFace',sea=face==='seaFace'
 const u=Math.min(x,w-1-x),a=w/2-u-1,b=y-Math.floor(h/2)
 const dist=u-(w===12?1:2)
 if(dist>=0&&dist<3&&b>=-1&&b<=1){
  if(mode==='flash')return light[b===0?7:5]
  if(mode==='spent')return b===(dist===0?-1:0)?black:horn[4]
  if(b===-1&&dist===(x<w/2?1:2))return rgba('ffffff')
  if(b===1&&dist>0)return light[dist===2?5:2]
  return black
 }
 if(b===2&&u>=1&&u<=2)return pink
 if(!owl&&a===0&&b===1)return kit?black:pink
 if(!owl&&b===2&&a===0)return black
 if(b===-3&&a<2||a===0&&Math.abs(b+3)===1)return sea?gold[3]:light[6]
 const mask=owl?u>0&&b>=-3+(a<2?2:0)&&b<6-Math.floor(a/2):kit?b>=Math.min(a,3)-1:sea?b>=2+Math.floor(a/4):b>=0&&a<3
 if(mask)return horn[y===h-1?3:b>=3?4:5]
 const ramp=sea?ocean:velvet
 return ramp[u===0||y===h-1?2:y<=1?4:b===-2&&u>=2&&u<=4?5:3]
}
export function surface(style,side,x,y,w,h){
 if(style==='spent'||style==='flash')return rgba(fracturePixel(style,x,y,w,h))
 const X=Math.abs(x+.5-w/2),Y=Math.abs(y+.5-h/2)
 const edge=Math.min(x,y,w-1-x,h-1-y),top=side===4
 const lit=x+y<(w+h)/2
 if(style.includes('Face')&&side===1)return portrait(style,x,y,w,h)
 if(style==='gold')return gold[top?4:y===0?3:x===0?2:1]
 if(style==='petal'&&side===1)return x===0||x===w-1?velvet[3]:light[y===0?6:4]
 if(style==='tile'){
  const line=(x+Math.floor(y/2))%6
  if(top)return light[Math.abs(X-Y)<1?4:edge===0?1:2]
  return light[line===0?1:y===0?5:line===3&&y===1?6:line<3?3:2]
 }
 if(style==='plume')return light[top?edge?6:5:y===0?6:y+Math.floor(X/2)<h?4:2]
 if(style==='down'||style==='sock'){
  if(h===2&&side<4)return horn[y===0?5:Math.floor(x/3)%2?3:4]
  const band=y+Math.floor(X)%3
  return horn[top?edge?5:4:style==='sock'&&y<h-2?1:edge===0?3:band%4===0?4:5]
 }
 if(style.includes('Face')||['tide','fleece','petal'].includes(style)){
  const ramp=style.startsWith('sea')||style==='tide'?ocean:velvet
  const d=X+Y,mid=Math.floor(Math.min(w,h)/3)
  if(side===3&&mid>=2&&d<=mid)return d>=mid-1?light[5]:ramp[1]
  if(side<4&&w>6&&y===h-2-Math.floor(X%4/2))return ramp[5]
  if((side===0||side===2)&&w>8&&h>6){
   if(Math.abs(X-2)+Math.abs(Y)<1.5)return ramp[5]
   if(X<1&&Y<1)return light[4]
  }
  return ramp[edge===0?top?4:2:top?X+Y<3?5:3:y<h/3?4:3]
 }
 const eyeFace=style==='eye'&&side===1||style==='wingeye'&&(side===1||side===3)
 if(eyeFace&&edge>0){
  const n=Math.min(w,h)-2
  if(Math.max(X,Y)>n/2)return stone[1]
  const a=Math.floor(6+(x+.5-w/2)*12/n),b=Math.floor(6+(y+.5-h/2)*12/n)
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
