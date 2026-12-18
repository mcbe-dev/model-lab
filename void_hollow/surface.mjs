import {fracturePixel} from '../void_watcher/fracture.mjs'
import {rock,gem,eye,ivory} from '../void_watcher/palette.mjs'
const rgba=hex=>parseInt(hex+'ff',16)
const stone=rock.map(rgba),light=gem.map(rgba)
const horn=ivory.map(rgba)
const plate=[
 '4444555544443444',
 '3333333333333333',
 '3300033344333333',
 '3311133333330033',
 '3344433333334433',
 '3333333323333333',
 '3333333333000333',
 '3333003333111333',
 '3333443333444333',
 '3333333333333333',
 '3303333333330033',
 '3343333003334433',
 '3333333113333333',
 '3333333443333333',
 '3333233333333333',
 '2222222222222222']
export function surface(style,side,x,y,w,h){
 if(style==='spent'||style==='flash')return rgba(fracturePixel(style,x,y,w,h))
 const X=Math.abs(x+.5-w/2),Y=Math.abs(y+.5-h/2)
 const edge=Math.min(x,y,w-1-x,h-1-y)
 const u=(x+side*5+w)%16,v=(y+side*3+h)%16
 const mark=+plate[v][u],shine=x<w/2&&y<h/2?1:0
 const pit=mark<2,top=side===4
 const eyeFace=style==='eye'&&side===1||style==='wingeye'&&(side===1||side===3)
 if(eyeFace&&edge>0){
  const n=Math.min(w,h)-2
  if(Math.max(X,Y)>n/2)return stone[1]
  const a=Math.floor(6+(x+.5-w/2)*12/n),b=Math.floor(6+(y+.5-h/2)*12/n)
  const pixel=eye[b][a]
  return pixel==='.'?rgba('080411'):light[+pixel+shine]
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
  return pit?light[2]:stone[r<4?0:1]
 }
 if(style==='crystal'){
  const facet=(x+side)%w,band=(y+Math.floor(x/2))%6
  if(side>=4)return light[Math.max(0,(top?4:1)+(edge===0?0:1)-Number(pit))]
  const base=Math.floor(3*(1-y/h))
  return light[Math.min(7,base+(facet===1?3:facet===0?1:2)+(band===1?1:0)-(y===h-1?1:0))]
 }
 if(style==='cap'){
  // Offset clusters wrap around the cap, with a shadow just below each spot.
  const g=(x+side*3+Math.floor(y/4)*2)%7,t=(y+side)%5
  if((g===2||g===3)&&t===1||g===2&&t===2)return g===2?horn[5]:light[6]
  if(g===2&&t===3)return light[1]
  if(side===5)return light[1]
  if(side<4&&y===h-1)return light[g<2?2:1]
  return light[Math.min(5,(edge===0?2:3)+(g<3?1:0)+(mark===4?1:0))]
 }
 if(style==='stem')return horn[Math.min(5,2+(x%3===1?2:1)+(y===h-1?-1:0)+(pit?1:0))]
 if(style==='gills')return light[side>=4?Math.floor(Math.atan2(X,Y)*12)%2?5:3:x%2?6:y===0?3:4]
 if(style==='spark')return light[side%2?6:5]
 if(style==='bone'||style==='ivory'){
  const band=(x+2*y+side)%7
  return horn[Math.min(5,(style==='ivory'?4:3)+(x===0||y===0||top?1:0)-(y===h-1&&!top?1:0)-(band<2?1:0))]
 }
 if(style==='pink'||style==='amethyst')return light[Math.min(7,(style==='pink'?4:1)+(x===0||top?1:0)+(y===0?1:0)+(u%4===1?1:0))]
 if(style==='sigil'&&(side===1||side===3)){
  const d=X+Y
  if(d<w*.5)return light[d<1.3?7:d<w*.31?4+shine:d<w*.39?2:5]
 }
 if(style==='wing'||style==='wingeye'){
  if(edge===0)return stone[y===0?5:1]
  if((x+Math.floor(y/2))%6===0)return light[1]
  return stone[pit?1:mark+1]
 }
 if(style==='trim'||style==='crest'){
  if(side<4&&x%7===3)return light[y===0?5:2]
  return stone[y===0?u%5<2?6:5:y===h-1?1:pit?2:4]
 }
 if(edge>0&&w>=6&&h>=4){
  // A chipped plane carries a dark recess and a directional lip on small plates.
  const a=(side*3+h)%(w-4)+1,b=1+(side+w)%(h-3)
  if(x>=a&&x<a+2&&y===b)return stone[0]
  if(x>=a&&x<a+2&&y===b+1)return stone[4]
  if(x<=w/2&&y===1&&!pit)return stone[top?5:4]
 }
 if(y===0)return stone[u%7<2?4:5]
 if(y===h-1)return stone[u%5===0?2:1]
 if(x===0)return stone[4]
 if(x===w-1)return stone[1]
 return stone[pit?mark:Math.max(1,mark+(top?1:side===5||style==='rock'?-1:0))]
}
