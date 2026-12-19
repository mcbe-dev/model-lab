import {PNG} from 'pngjs'
// Archive furniture and masonry. The palette repeats the custodians' ramps so
// the blocks read as the same brass, marble, vellum and blue fire.
const ramp=s=>s.split(' ')
export const palette={
 ink:ramp('110f20 1e192e 2b243b 393147 51445f 716181'),
 robe:ramp('101728 192234 243249 34455b 455e70 648497'),
 gold:ramp('59372c 865134 b97940 e2a95a f8d78c fff1bb'),
 bronze:ramp('352227 543636 784b36 98643e bf904e eac680'),
 ivory:ramp('535255 85836d aaa987 d5c8a0 ece0bc fff4d5'),
 wax:ramp('857450 b4a06a d6bf86 f0d89c fce8b9 fff6d7'),
 teal:ramp('034f60 016575 037b87 009ca1 0bc2bb 22e7de'),
 jade:ramp('006168 009887 16c7aa 4df4ce 9effdf dcffef'),
 star:ramp('4affcc 96ffdd afffe8 efffff efffff ffffff')
}
const {ink,robe,gold,bronze,ivory,wax,teal,jade,star}=palette
const seal='b74932'
const sides=[-1,1]
const cube={origin:[-8,0,-8],size:[16,16,16]}
export const blocks=[]

function block(id,options){
 const title=id.split('_').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')
 const bones=[{name:'block',pivot:[0,0,0],cubes:[]}]
 const p={id,title,bones,light:0,solid:cube,category:'construction',yaw:.62,pitch:.36,span:31,center:8,...options}
 blocks.push(p)
 return function box(paint,x,y,z,w,h,d,{pitch=0,yaw=0,roll=0}={}){
  bones[0].cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(pitch||yaw||roll?{rotation:[-pitch,yaw,-roll],pivot:[x,y,z]}:{})})
 }
}

block('archive_marble',{story:'Pale marble ashlar from the vault walls. Masons cut a small star into every third stone so the custodians can count the courses in the dark.'})('marble',0,8,0,16,16,16)
block('gear_tile',{story:'Slate tile with a brass escapement wheel set into its face. Laid in rows, the wheels form the floor of the clock gallery.'})('gear',0,8,0,16,16,16)
{
 const box=block('star_scroll_shelf',{story:'A walnut case of rolled star charts. A painted night sky lines the back board, and each scroll is tied with the ribbon of its century.',category:'items'})
 box('backing',0,8,7,16,16,2)
 for(const s of sides)box('wood',s*7,8,-1,2,16,14)
 box('board',0,1,-1,12,2,14)
 box('board',0,8,-1,12,1,14)
 box('board',0,15,-1,12,2,14)
 // Lower bay: four scrolls with two stacked on top.
 // The front ends are staggered so the rolls read as separate scrolls from the aisle.
 for(const [i,x] of [-4.5,-1.5,1.5,4.5].entries())box('scroll:'+(i%2),x,3.5,[-2,-.5,-1.5,0][i],3,3,11)
 for(const [i,x] of [-3,3].entries())box('scroll:'+(i?0:1),x,6.5,0,3,3,10)
 // Upper bay: a brass map case and three more scrolls.
 box('case',-3.5,11,0,5,5,12)
 for(const [i,x] of [1.5,4.5].entries())box('scroll:'+i,x,10.5,-.5+i,3,3,11)
 box('scroll:1',3,13.2,.5,3,2,10)
}
{
 const box=block('blue_fire_brazier',{
  story:'A brass bowl that holds the cold blue fire of the reading rooms. It gives light without heat, so the charts never scorch.',
  category:'items',light:14,render:'alpha_test',solid:{origin:[-6,0,-6],size:[12,10,12]},pick:{origin:[-6,0,-6],size:[12,16,12]}
 })
 box('plinth',0,.5,0,12,1,12)
 for(const x of sides)for(const z of sides){
  box('bronze',x*4,3.5,z*4,2,5,2)
  // A brass shoe clamps each leg to the plinth.
  box('ring',x*4,1.5,z*4,3,1,3)
 }
 box('ring',0,6.5,0,8,1,8)
 box('bowl',0,8,0,12,2,12)
 box('bowl',0,9.5,0,10,1,10)
 box('coal',0,10.2,0,9,1,9)
 // Two carrying loops on the east and west rim.
 for(const s of sides){
  for(const z of sides)box('ring',s*6.5,8.5,z*1.5,1,2,1)
  box('ring',s*7.5,9,0,1,1,4)
 }
 // Blue fire is two pairs of crossed planes with jagged alpha tips, so it
 // reads as flame from every side instead of a stack of glowing boxes.
 for(const yaw of [45,-45])box('flame:'+(yaw>0?0:1),0,13,0,10,6,0,{yaw})
 for(const yaw of [0,90])box('flame:2',0,13,0,6,6,0,{yaw})
}
{
 const box=block('meridian_column',{
  story:'One drum of the meridian colonnade. Brass collars clamp the fluted marble, so the drums stack into columns of any height.',
  solid:{origin:[-7,0,-7],size:[14,16,14]}
 })
 // The shaft runs the full height so stacked drums join on the same profile.
 // A heavy base band and a thin collar clamp every joint in pairs.
 box('flute',0,8,0,12,16,12)
 box('band',0,1,0,14,2,14)
 box('collar',0,14.5,0,13,1,13)
}

// Hashes wrap at 16 so full-cube faces tile across neighbours.
export const hash=(x,y,s=0)=>{
 let n=((x&15)*374761393+(y&15)*668265263+s*2246822519)>>>0
 n=Math.imul(n^n>>>13,1274126177)>>>0
 return ((n^n>>>16)>>>0)/4294967296
}
export const pick=(r,t)=>r[Math.max(0,Math.min(r.length-1,Math.round(t)))]
export function metal(r,base,f){
 const {x,y,W,H,side}=f
 let t=base+(hash(x,y,side+7)<.25?-1:hash(x,y,side+3)>.9?1:0)
 if(y===0&&side<4)t=base+1
 if(y===H-1&&side<4&&H>2)t=base-1
 if((x===0||x===W-1)&&side>3)t=base-1
 return pick(r,t)
}
const wheel=[
 '....##....',
 '.#.####.#.',
 '..######..',
 '.##oooo##.',
 '###ohho###',
 '###ohho###',
 '.##oooo##.',
 '..######..',
 '.#.####.#.',
 '....##....']
export const styles={
 marble(f){
  // Ashlar in two eight-row courses. Stones are 16 long and staggered by 8,
  // so the joints wrap around corners and tile across neighbours.
  const {x,y,side}=f,course=y>>3,row=y&7,run=x+(course&1)*8,u=run&15
  const stone=side*4+course*2+((run>>4)&1),seed=stone*7
  if(row===7||u===15)return ivory[1]
  const b=hash(stone,course,side+40)<.4?4:3
  // Chipped arrises at a few corners, a crack from the upper edge in some stones.
  const corner=(row===0||row===6)&&(u===0||u===14)
  if(corner&&hash(u,row,seed+1)<.45)return ivory[2]
  const c0=3+Math.floor(hash(stone,1,side+50)*9)
  if(hash(stone,2,side+51)<.22&&(row===1&&u===c0||row===2&&u===c0+1||row===3&&u===c0+1))return ivory[2]
  // A small carved star in about one stone in five: the custodians' course mark.
  if(hash(stone,3,side+52)<.2){
   const cx=u-7,cy=row-3
   if(Math.abs(cx)+Math.abs(cy)===1||cx===0&&cy===0)return ivory[2]
   if(cx===1&&cy===1)return ivory[5]
  }
  if(row===0)return pick(ivory,b+1)
  if(row===6||u===14)return pick(ivory,b-1)
  // Broad low-contrast patches, three to four texels across, crossed by
  // faint diagonal veins and 2x1 specks so large faces keep their grain.
  let t=hash((u>>2)+stone*3,(row/3|0)+course*3,side+60)<.3?(b===3?4:3):b
  const vein=(x+2*y+((y>>2)&1)*3+side*5)&15
  if(vein===0||vein===1&&hash(x,y,seed)<.5)t=Math.min(t,b)-1
  else if(hash(x>>1,y,seed+11)<.08)t-=1
  else if(hash(x>>1,y,seed+13)<.06)t+=1
  return pick(ivory,t)
 },
 gear(f){
  // Slate tile: light brass outer frame, dark inner line, quiet field.
  const {x,y,side}=f,edge=Math.min(x,y,15-x,15-y)
  if(edge===0)return x===15||y===15?bronze[2]:bronze[4]
  if(edge===1)return robe[0]
  // Slate keeps a fine grain: 2x1 lighter flecks, a few dark pits and soft patches.
  const slate=(x,y)=>{
   let t=2+(hash(x>>2,y>>2,side+20)<.25?1:0)
   if(hash(x>>1,y,side+22)<.22)t+=1
   else if(hash(x,y,side+21)<.1)t-=1
   return pick(robe,Math.min(t,4))
  }
  // Every face carries a ten-texel escapement wheel, clear of the frame by
  // a texel, lit from the upper left with a one-texel shadow to the lower right.
  const at=(x,y)=>x<3||y<3||x>12||y>12?'.':wheel[y-3][x-3]
  const c=at(x,y)
  if(c==='.')return at(x-1,y-1)==='#'?robe[0]:slate(x,y)
  if(c==='h')return x===7&&y===7?jade[4]:jade[3]
  if(c==='o')return bronze[1]
  if(at(x,y-1)==='.'||at(x-1,y)==='.')return x+y<12?gold[5]:gold[4]
  if(at(x,y+1)==='.'||at(x+1,y)==='.')return gold[2]
  return gold[3]
 },
 wood(f){
  // Walnut planks four rows deep: a light upper edge, a dark seam, long grain
  // clusters and a few 1x2 nicks. Rows continue around every corner.
  const {x,y,side}=f
  if(side>3)return x===0?bronze[4]:hash(x,y>>1,side+4)<.3?bronze[2]:hash(x,y>>1,side+5)<.15?bronze[4]:bronze[3]
  const r=y&3,plank=y>>2,narrow=f.W<=2
  if(r===0)return narrow||hash(x>>2,plank,side+7)<.3?bronze[3]:bronze[4]
  if(r===3)return narrow?bronze[2]:bronze[1]
  if(r===1&&hash(x>>1,plank,side+6)<.06)return bronze[1]
  const b=hash(plank,side,8)<.5?3:2
  if(hash(x>>1,y,side+10)<.12)return pick(bronze,b+1)
  return hash(x>>2,y,side+9)<.35?pick(bronze,b===3?2:3):pick(bronze,b)
 },
 board(f){
  const {x,y,side}=f
  // A brass nosing on the front edge and a contact shadow underneath.
  if(side===1)return y===0?(hash(x,0,14)<.2?gold[3]:gold[4]):hash(x,y,15)<.25?gold[3]:gold[2]
  if(side===5)return hash(x>>2,y>>2,12)<.3?bronze[2]:bronze[1]
  if(side===4)return (x&3)===3?bronze[2]:y===0?bronze[4]:hash(x,y>>1,9)<.3?bronze[2]:hash(x,y>>1,10)<.12?bronze[4]:bronze[3]
  return styles.wood(f)
 },
 backing(f){
  const {x,y,W,H,side}=f
  if(side!==1)return styles.wood(f)
  // A night chart: two constellations joined by faint teal lines.
  const stars=[[3,3],[6,5],[9,4],[12,6],[4,10],[7,12],[11,11],[13,9]]
  if(stars.some(([a,b])=>a===x&&b===y))return star[1]
  const line=(a,b,c,d)=>{for(let i=0;i<=8;i++){const px=Math.round(a+(c-a)*i/8),py=Math.round(b+(d-b)*i/8);if(px===x&&py===y)return true}return false}
  if(line(3,3,6,5)||line(6,5,9,4)||line(9,4,12,6)||line(4,10,7,12)||line(7,12,11,11)||line(11,11,13,9))return teal[1]
  if(x===0||x===W-1||y===0||y===H-1)return bronze[1]
  return hash(x,y,31)<.06?robe[4]:pick(robe,1+(hash(x>>2,y>>2,2)<.4?1:0))
 },
 scroll(f,tie){
  const {x,y,W,H,side}=f
  if(W===3&&H===3&&(side===1||side===3)){
   // Dark corners round off the end and a dark core shows the roll.
   if(x!==1&&y!==1)return wax[2]
   return x===1&&y===1?wax[1]:x+y<2?wax[5]:wax[4]
  }
  const along=side>3?y:x,length=side>3?H:W
  if(Math.abs(along-Math.floor(length/2))<1)return tie?seal:teal[3]
  if(along===0||along===length-1)return wax[2]
  return pick(wax,(side===4?4:3)+(hash(along,side,tie)<.25?-1:0)-(side===5?1:0))
 },
 case(f){
  const {x,y,W,H,side}=f
  const along=side>3?y:x,length=side>3?H:W
  if(W===5&&H===5&&(side===1||side===3)){
   const r=Math.hypot(x-2,y-2)
   return r<1?jade[3]:r<1.6?gold[2]:x+y<4?gold[4]:gold[2]
  }
  if(along<=1||along>=length-2)return pick(gold,along===0||along===length-1?2:4)
  return metal(bronze,3,f)
 },
 bronze:f=>metal(bronze,3,f),
 plinth(f){
  const {x,y,W,H,side}=f
  if(side===4&&(x===0||y===0||x===W-1||y===H-1))return bronze[4]
  if(side===4&&(x+y)%4===0)return bronze[2]
  return metal(bronze,2,f)
 },
 ring:f=>metal(gold,3,f),
 bowl(f){
  const {x,y,W,H,side}=f
  if(side<4&&H>1&&y===H-1)return gold[1]
  if(side<4&&H>1&&x%3===1)return gold[4]
  if(side===4&&(x===0||y===0||x===W-1||y===H-1))return gold[5]
  return metal(gold,3,f)
 },
 coal(f){
  const {x,y,side}=f
  if(side===4&&hash(x,y,5)<.25)return hash(x,y,6)<.5?jade[2]:teal[4]
  return pick(ink,1+(hash(x,y,side)<.4?1:0))
 },
 flame(f,shape){
  // Planes only show their front and back. Columns end in jagged tips over a
  // pale core, and the second pair is mirrored so the tips never line up.
  const {x,y,W,H}=f
  const tips=[[1,3,5,4,6,5,6,4,3,1],[2,3,5,6,4,6,5,4,2,1],[2,4,5,5,3,1]][shape]
  const c=shape===1?W-1-x:x,top=tips[c],b=H-1-y
  if(b>=top)return null
  if(b===top-1)return teal[4]
  if(b<=1&&c>0&&c<W-1)return shape===2?jade[5]:star[1]
  return b===top-2?jade[3]:jade[4]
 },
 band(f){
  const {x,y,W,H,side}=f
  if(side<4&&y===Math.floor(H/2)&&x%4===1)return gold[5]
  if(side>3&&(x===0||y===0||x===W-1||y===H-1))return gold[2]
  if(side>3)return Math.min(x,y,W-1-x,H-1-y)===2?gold[2]:x+y<W/2?gold[4]:gold[3]
  return metal(gold,3,f)
 },
 collar(f){
  const {x,W,side}=f
  // One teal stud at the middle of each face.
  if(side<4&&x===(W-1)/2)return teal[4]
  if(side<4&&Math.abs(x-(W-1)/2)===1)return gold[2]
  return metal(gold,3,f)
 },
 flute(f){
  const {x,y,W,H,side}=f
  if(side>3){
   // A brass dowel in the bed joint so the drums lock when stacked.
   const cx=x-(W-1)/2,cy=y-(H-1)/2
   if(Math.abs(cx)<1&&Math.abs(cy)<1)return cx+cy<0?gold[4]:gold[2]
   if(Math.abs(cx)<2&&Math.abs(cy)<2)return ivory[2]
   if(x===0||y===0||x===W-1||y===H-1)return (x+y)%3===1?ivory[2]:ivory[4]
   return hash(x>>2,y>>2,side)<.3?ivory[4]:ivory[3]
  }
  // Three-texel flutes: lit arris, dark groove, mid return.
  const k=x%3
  let t=k===0?4:k===1?2:3
  // Contact shadow under the collar and above the base band.
  if(y===2||y===13)t-=1
  if(((x*2+y+side*3)%11)===0)t-=1
  else if(k!==1&&hash(x,y>>1,side+30)<.18)t-=1
  else if(k===2&&hash(x,y>>1,side+32)<.15)t+=1
  return pick(ivory,t)
 }
}

function color(paint,face){
 const [style,option]=paint.split(':')
 return styles[style](face,option===undefined?undefined:Number(option))
}

// Identical boxes share one Box UV island, packed into the narrowest power of two.
export function paintBlock({bones}){
 const islands=new Map()
 for(const c of bones.flatMap(b=>b.cubes??[])){
  const key=c.paint+c.size
  if(!islands.has(key))islands.set(key,{paint:c.paint,size:c.size,uv:[]})
  c.uv=islands.get(key).uv
 }
 const tiles=[...islands.values()].sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])
 const span=({size:[w,,d]})=>2*Math.ceil(w+d)
 let width=32,height=Infinity
 while(height>width){
  width*=2
  const sky=Array(width).fill(0)
  height=0
  for(const tile of tiles){
   const [,h,d]=tile.size,need=span(tile)
   if(need>width){height=Infinity;break}
   let best=Infinity,left=0
   for(let x=0;x+need<=width;x++){
    const top=Math.max(...sky.slice(x,x+need))
    if(top<best)[best,left]=[top,x]
   }
   tile.uv.splice(0,2,left,best)
   sky.fill(best+Math.ceil(h+d),left,left+need)
   height=Math.max(height,best+Math.ceil(h+d))
  }
 }
 const image=new PNG({width,height:Math.ceil(height/16)*16})
 for(const {paint,size:[w,h,d],uv:[u,v]} of tiles){
  const faces=[[0,d,d,h],[d,d,w,h],[d+w,d,d,h],[2*d+w,d,w,h],[d,0,w,d],[d+w,0,w,d]]
  faces.forEach(([left,top,W,H],side)=>{
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const hex=color(paint,{side,x,y,W,H})
    // null leaves a texel clear for alpha-tested planes.
    if(hex===null)continue
    if(!hex)throw Error('No color for '+[paint,side,x,y,W,H])
    image.data.writeUInt32BE(parseInt(hex+'ff',16),4*((v+top+y)*width+u+left+x))
   }
  })
 }
 return image
}
