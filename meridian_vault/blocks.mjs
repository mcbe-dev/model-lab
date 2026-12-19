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
 for(const [i,x] of [-4.5,-1.5,1.5,4.5].entries())box('scroll:'+(i%2),x,3.5,-.5+(i%3)*.5,3,3,11)
 for(const [i,x] of [-3,3].entries())box('scroll:'+(i?0:1),x,6.5,0,3,3,10)
 // Upper bay: a brass map case and three more scrolls.
 box('case',-3.5,11,0,5,5,12)
 for(const [i,x] of [1.5,4.5].entries())box('scroll:'+i,x,10.5,-.5+i,3,3,11)
 box('scroll:1',3,13.2,.5,3,2,10)
}
{
 const box=block('blue_fire_brazier',{
  story:'A brass bowl that holds the cold blue fire of the reading rooms. It gives light without heat, so the charts never scorch.',
  category:'items',light:14,solid:{origin:[-6,0,-6],size:[12,10,12]},pick:{origin:[-6,0,-6],size:[12,16,12]}
 })
 box('plinth',0,.5,0,12,1,12)
 for(const x of sides)for(const z of sides)box('bronze',x*4,3.5,z*4,2,5,2)
 box('ring',0,6.5,0,8,1,8)
 box('bowl',0,8,0,12,2,12)
 box('bowl',0,9.5,0,10,1,10)
 box('coal',0,10.2,0,9,1,9)
 box('flame',0,11.5,0,6,3,6,{yaw:45})
 box('flame',0,13.5,0,4,3,4)
 box('flame',.5,15,-.5,2,2,2,{yaw:45})
 for(const [x,z,h] of [[-2.4,1.4,3],[2.4,1.6,2],[-1.2,-2.6,2],[2.2,-2,3]])box('flame',x,12+h/2,z,2,h,2)
}
{
 const box=block('meridian_column',{
  story:'One drum of the meridian colonnade. Brass collars clamp the fluted marble, so the drums stack into columns of any height.',
  solid:{origin:[-7,0,-7],size:[14,16,14]}
 })
 box('band',0,1,0,14,2,14)
 box('flute',0,8,0,10,12,10)
 box('band',0,15,0,14,2,14)
 for(const y of [4,12])box('collar',0,y,0,11,1,11)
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
export const styles={
 marble(f){
  const {x,y,side}=f,course=y>>3,shift=(x+(course&1)*8)&15,stone=(course&1)*2+(((x+(course&1)*8)>>4)&1)
  if((y&7)===7||shift===15)return ivory[1]
  const row=y&7,seed=side*5+stone
  // A carved four-point star sits in every third stone.
  const cx=shift-7,cy=row-3,engraved=hash(stone,course,side)<.4
  if(engraved&&(Math.abs(cx)+Math.abs(cy)<=2&&(cx===0||cy===0)))return cx===0&&cy===0?ivory[2]:Math.abs(cy)===2||cx===-2||cy===-1&&cx===0?ivory[1]:ivory[2]
  if(engraved&&(cx===1&&cy===1||cx===3&&cy===0||cx===0&&cy===3))return ivory[5]
  const vein=((x+2*y+((y>>2)&1)*3+side*5)&15)
  let t=3+(hash(stone,seed,1)<.5?0:1)
  if(row===0||shift===0)t+=1
  if(row===6)t-=1
  if(vein===0||vein===1&&hash(x,y,seed)<.5)t=2
  else if(hash(x>>1,y,seed+11)<.05)t-=1
  return pick(ivory,t)
 },
 gear(f){
  const {x,y,side}=f
  if(x===0||y===0)return hash(x,y,side)<.2?bronze[3]:bronze[2]
  if(x===1||y===1)return robe[1]
  const dx=x-8.5,dy=y-8.5,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx)
  const reach=4.4+(Math.cos(8*a+Math.PI/8)>0?1.7:0)
  if(r<=reach){
   if(r<1.5)return dx+dy<0?jade[4]:jade[2]
   if(r<2.3)return bronze[1]
   let t=dx+dy<-1?4:dx+dy>2?2:3
   if(r<3.1)t=dx+dy<0?3:2
   if(r>reach-.9)t=dx+dy<-1?5:t-1
   return pick(gold,t)
  }
  if(r<=reach+.9)return robe[1]
  return pick(robe,2+(hash(x,y,side+20)<.3?1:0)+(hash(x>>1,y>>1,side)<.15?-1:0))
 },
 wood(f){
  const {x,y,W,H,side}=f
  if(W<=2)return y%5===side%5?bronze[1]:x?bronze[2]:bronze[3]
  if(side>3)return metal(bronze,2,{...f,side:side+2})
  if(x===0||x===W-1)return bronze[1]
  if(y===0||y===H-1)return bronze[3]
  return pick(bronze,(hash(x,0,side)<.3?1:2)+(hash(x,y>>2,side+4)<.06?-1:0))
 },
 board(f){
  const {x,y,W,side}=f
  if(side===1)return y===0?gold[3]:x%5===2?bronze[2]:bronze[3]
  if(side===4)return x%4===0?bronze[2]:pick(bronze,3+(hash(x,y,9)<.15?-1:0))
  return metal(bronze,2,f)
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
   if(x!==1&&y!==1)return x+y<2?wax[3]:wax[2]
   return x===1&&y===1?bronze[3]:x+y<2?wax[5]:wax[4]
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
  if(side===4&&hash(x,y,5)<.35)return hash(x,y,6)<.5?jade[2]:teal[4]
  return pick(ink,1+(hash(x,y,side)<.4?1:0))
 },
 flame(f){
  const {x,y,W,H,side}=f
  if(side===5)return (x+y)%3?jade[2]:teal[5]
  const edge=Math.min(x,W-1-x)
  if(side===4)return edge===0?jade[3]:star[1]
  let t=(H-1-y)/(H-1||1)*2+edge*.8
  if(hash(x,y,W+side)<.2)t-=1
  return t>2.5?star[2]:t>1.5?jade[4]:t>.6?jade[3]:teal[5]
 },
 band(f){
  const {x,y,W,H,side}=f
  if(side<4&&y===Math.floor(H/2)&&x%4===1)return gold[5]
  if(side>3&&(x===0||y===0||x===W-1||y===H-1))return gold[2]
  if(side>3)return Math.min(x,y,W-1-x,H-1-y)===2?gold[2]:x+y<W/2?gold[4]:gold[3]
  return metal(gold,3,f)
 },
 collar(f){
  const {x,side}=f
  if(side<4&&x%5===2)return teal[4]
  return metal(gold,3,f)
 },
 flute(f){
  const {x,y,W,side}=f
  if(side>3)return pick(ivory,3+(hash(x,y,side)<.3?1:0))
  const k=x%3
  let t=k===0?2:k===1?4:3
  if(x===0||x===W-1)t-=1
  if(((x*2+y+side*3)%11)===0)t-=1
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
    if(!hex)throw Error('No color for '+[paint,side,x,y,W,H])
    image.data.writeUInt32BE(parseInt(hex+'ff',16),4*((v+top+y)*width+u+left+x))
   }
  })
 }
 return image
}
