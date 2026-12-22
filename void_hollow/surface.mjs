import {shell,rock,gem,eye,ivory,membrane} from './void_watcher/palette.mjs'
import {styles} from './styles.mjs'
const rgba=hex=>parseInt(hex+'ff',16)
const web=membrane.map(rgba)
const stone=rock.map(rgba),light=gem.map(rgba),horn=ivory.map(rgba)
export const machinePanelPalette={iron:['221b2d','342a46','544365','746080','a491a9','c3afba'],violet:['35223f','57365d','754c80','9467a0']}
const panelIron=machinePanelPalette.iron.map(rgba),panelViolet=machinePanelPalette.violet.map(rgba)
export function surface(style,side,x,y,w,h,size){
 if(styles[style])return rgba(styles[style](side,x,y,w,h,size))
 const X=Math.abs(x+.5-w/2),Y=Math.abs(y+.5-h/2)
 const edge=Math.min(x,y,w-1-x,h-1-y),top=side===4
 const lit=x+y<(w+h)/2
 if(style.startsWith('web_')){
  // A connected, scalloped violet border runs across the entire wing.
  const [,j,s,base]=style.split('_').map(Number),hem=h-y-1
  const u=4*j+((side===3)===(s>0)?w-x-1:x)
  const v=hem+Math.floor(Math.abs(4-u%8)/2)
  if(side===1||side===3){
   for(const [cx,cy,size] of [[19,67,6],[48,73,9],[76,55,6]]){
    const d=Math.abs(u-cx)+Math.abs(base+hem-cy)*.67
    if(d<=size)return d>size-2?light[4]:d<size*.34?light[6]:stone[1]
   }
   if(v===10||v===11)return light[3]
   if(hem<2)return stone[hem?4:1]
   if(hem<5)return hem===3?light[4]:web[2]
   if(hem<9)return web[hem===7?2:1]
   return web[base+hem>75?0:base+hem>62?1:2]
  }
  return web[y<h*.33?0:y<h*.65?1:2]
 }
 // Purpose-built panels: a removable auger cowl, the reel service hatch and catcher lid.
 // Reserve brighter violet for upper bevels; bolts are iron, and recessed seams stay dark.
 if(style==='auger_cowl'||style==='mower_service'||style==='mower_catcher'){
  const iron=panelIron,violet=panelViolet
  if(!top)return surface(style==='mower_catcher'?'trim':'enamel',side,x,y,w,h)
  const center=x===w/2-1||x===w/2
  if(edge===0)return lit?iron[3]:iron[0]
  if(style==='mower_catcher'){
   if(y===h-2&&(x===2||x===w-3))return iron[4] // catcher hinges
   if(y===1&&center)return iron[5] // release latch
   return y===2?iron[0]:violet[y<h/2?2:1]
  }
  if((x===1||x===w-2)&&(y===1||y===h-2))return iron[y===1?5:4]
  if(edge===1)return iron[lit?2:0]
  if(style==='auger_cowl'){
   if(center)return iron[y===2?5:y===h-3?3:1] // lift spine
   if((x===3||x===w-4)&&y>1&&y<h-2)return iron[y%2===0?0:3] // paired cooling slots
   if(y===2||y===h-3)return violet[y===2?3:0]
   return (x<w/2)===(y<h/2)?violet[1]:violet[2]
  }
  if(y===2&&(x===3||x===w-4))return iron[5] // two latch pins
  if(center)return y===3?iron[4]:y===4?iron[0]:violet[1]
  if(y===h-3&&(x===2||x===3||x===w-3||x===w-4))return iron[3]
  if(x===2||x===w-3)return violet[x<w/2?3:0]
  return y<h/2?violet[2]:violet[1]
 }
 // Machine enamel is the matte violet of the closed eyelid seam, so it never glows.
 if(style==='enamel'){
  const E=['51265d','824596','a562bb','794079'].map(rgba)
  if(edge===0)return (side<4?y===0:lit)?E[2]:x===0||y===0?E[1]:E[0]
  if(w>=6&&h>=5&&(x===1||x===w-2)&&(y===1||y===h-2))return horn[4]
  return (x*7+y*13+side*5)%9===0?E[0]:(x+2*y+side)%7===0?E[3]:E[1]
 }
 // Kart parts. Tread grooves cross the rolling faces, exhaust flames glow from a white core,
 // smoke is matte violet ash and the finish flag alternates basalt and ivory checks.
 if(style==='tread'){
  if(side>=4)return stone[edge===0?4:2]
  return stone[(x+y)%3===0?1:edge===0?5:3]
 }
 // A headlight eye: a violet lens with a slit pupil and one catchlight.
 if(style==='lamp'&&side===1){
  const ex=(x+.5-w/2)/(w/2),ey=(y+.5-h/2)/(h/2),r=ex*ex+ey*ey
  if(r>1.1)return stone[1]
  if(Math.abs(x+.5-w/2)<1&&Math.abs(ey)<.8)return rgba('080411')
  if(x===1&&y===1)return light[7]
  return light[r>.75?(lit?3:1):y<h/2?6:4]
 }
 if(style==='flame')return light[edge===0?(lit?5:3):7]
 if(style==='smoke')return rgba(side===4?'a87a92':'815975')
 if(style==='checker')return (Math.floor(x/2)+Math.floor(y/2))%2?stone[1]:horn[4]
 // Basalt blades end in an ivory tip behind a matte violet band.
 if(style==='blade'){
  const long=w>=h,q=long?x:y,n=long?w:h,across=long?y:x,m=long?h:w
  const d=Math.min(q,n-1-q)
  if(n>=8&&d<2)return horn[across===0?5:3]
  if(n>=8&&d===3)return rgba(across===0?'a562bb':'824596')
  if(m>1&&across===0)return stone[5]
  return stone[m>1&&across===m-1?1:(q+across)%5===0?4:3]
 }
 // A drill thread runs diagonally around every face in two basalt tones.
 if(style==='auger'){
  const band=(x+y+side*2)%4
  if(side>=4)return stone[edge===0?5:3]
  return stone[band===0?5:band===1?4:band===2?2:3]
 }
 if(style==='vein')return light[edge===0?lit?3:1:lit?6:4]
 if(style==='tusk'||style==='quill'){
  const ridge=x===Math.floor(w/3)
  if(style==='quill'&&y>h*.6)return stone[edge===0?2:4]
  return horn[Math.min(5,(y<h*.3?4:y<h*.72?3:2)+(ridge?1:0)+(x===0?1:0))]
 }
 if(style==='mail'){
  if(edge===0)return stone[y===0?6:x===0?5:1]
  if(edge===1)return stone[lit?4:2]
  if(h>=8&&w>=6&&Y<1&&X<w*.23)return light[X<1?3:1]
  return stone[lit?3:2]
 }
 if(style==='plate'&&side<4){
  if(edge===0)return stone[y===0?5:1]
  if(w>12&&X<w*.22&&y===Math.floor(h/2))return light[X<2?3:1]
  return stone[Math.min(x,w-x-1)<3?5:lit?3:2]
 }
 if(style==='scalehide'&&edge>0&&w>6&&h>5){
  const row=Math.floor(y/6),dx=Math.abs((x+row*4)%8-4)
  const band=(y+Math.floor(dx/2))%6
  return stone[band===0?1:band===1?5:band<=3?3:2]
 }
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
 const eyeFace=(style==='eye'||style==='iris')&&side===1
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
 if(style==='wingmark'&&(side===1||side===3)){
  const r=X/(w*.43)+Y/(h*.46)
  if(r<1)return light[r>.77?2:r<.32?7:lit?5:3]
 }
 if(style==='wing'||style==='wingmark'){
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
