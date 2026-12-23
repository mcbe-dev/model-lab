import {PNG} from 'pngjs'
import {describe} from './rigs/face.mjs'
// Six tones per material, darkest first. The tomb palette: sandstone, gold leaf, lapis, faience,
// obsidian, linen wraps, Set red, lion hide, crocodile green, hippo grey and two glow ramps.
export const colors={
 sand:'5a3a24 86603a b08a52 d4b072 ead08f f8ebc0',
 gold:'7a3c14 a8621a d69420 f3c234 ffe36a fff6b8',
 lapis:'0e1236 18245e 223a8e 3058bc 4f84dc 8cb8f2',
 turq:'08302f 0d4f4b 13786f 25a593 58cfb5 a4eed6',
 dark:'0b0910 15111b 211a27 2f2535 433546 5c4b5c',
 linen:'5e5446 857864 ab9f86 cdc3a8 e6dfc8 faf6e8',
 red:'2e0a10 4e1019 75171f 9f2a26 c74a30 e8774a',
 hide:'4e2a14 74401b a2622a c98839 e5ad55 f5d088',
 croc:'10200f 1b3518 2b4f25 3f6d33 5d8d45 89b062',
 hippo:'231c24 362b35 4c3c48 65525d 836c75 a68e93',
 light:'159185 2cc3b2 5ee8d4 9af8e8 cafff6 f2fffd',
 blaze:'8c1c0b c0320e ea5714 ff8a28 ffbf58 ffe8a8'
}
for(const k in colors)colors[k]=colors[k].split(' ').map(h=>parseInt(h+'ff',16))
const glow=new Set([...colors.light,...colors.blaze])
// Banded materials paint stripes along the cube height so headcloths and collars need no extra cubes.
const bands={nemes:['gold','lapis',2],collar:['turq','gold','lapis',1],wrap:['linen','linen','gold',1]}
const hash=(x,y)=>{const n=Math.sin(x*12.9898+y*78.233)*43758.5453;return n-Math.floor(n)}
export function paint(p){
 const boxes=p.bones.flatMap(b=>b.cubes).sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])
 let width=64,height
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
 if(p.paints)return surface(im,boxes,p.paints)
 for(const {uv:[u,v],size:[w,h,d],paint} of boxes){
  function face(a,b,W,H,top=0){
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const X=x+a+u,Y=y+b+v
    // Smooth surfaces: a soft light-to-shade gradient down each side and sparse single grains.
    const grain=hash(X,Y)
    let mat=paint,tone=2+top
    if(bands[mat]){
     const list=bands[mat],step=list.at(-1),names=list.slice(0,-1)
     mat=top?names[0]:names[Math.floor(y/step)%names.length]
    }
    if(!top&&H>=5)tone+=y<H*.3?.6:y>H*.75?-.6:0
    if(mat==='sand'){
     // Packed sand: fine grains and a few slipping streaks that run downward.
     if(grain>.9)tone+=1
     else if(grain<.07)tone-=1
     if(!top&&H>=6&&hash(X,0)>.82&&y>=H*.4)tone-=.6
    }else if(mat==='gold'||mat==='lapis'||mat==='turq'){
     if(grain>.94)tone+=1
    }else if(grain>.95)tone+=.6
    else if(grain<.04)tone-=.6
    tone=Math.round(tone)
    if(!y&&H>1&&!top)tone+=mat==='gold'?2:1
    // Caps keep a light front edge on top and a dark rim below so even small faces read as solid.
    if(top>0&&(x===0||y===0))tone+=1
    if(top<0&&(x===W-1||y===H-1))tone-=1
    if(!top&&x===W-1&&W>2)tone-=.6
    if(y===H-1&&H>2&&!top)tone--
    if(mat==='light'||mat==='blaze'){
     const length=Math.max(W,H),along=W>H?x:y
     const edge=Math.min(along,length-1-along)
     if(Math.min(W,H)<=2&&length>=4)tone=2+top+Math.min(2,edge)
     else tone=2+top+(x&&y&&x<W-1&&y<H-1?2:0)
    }
    im.data.writeUInt32BE(colors[mat][Math.max(0,Math.min(5,Math.round(tone)))],4*(Y*width+X))
   }
  }
  face(d,0,w,d,1);face(d+w,0,w,d,-1)
  face(0,d,d,h);face(d,d,w,h);face(d+w,d,d,h);face(w+2*d,d,w,h)
 }
 return im
}
// Jointed guardians bring one rule per material. The rule sees each texel in the box's own directions.
function surface(im,boxes,paints){
 for(const cube of boxes){
  const [u,v]=cube.uv,[w,h,d]=cube.size,rule=paints[cube.paint]
  for(const [side,a,b,W,H] of [[0,0,d,d,h],[1,d,d,w,h],[2,d+w,d,d,h],[3,w+2*d,d,w,h],[4,d,0,w,d],[5,d+w,0,w,d]])
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const color=rule(describe(side,x,y,W,H,cube))
    if(!(color&255))throw Error(cube.paint+' leaves a hole at '+[side,x,y])
    im.data.writeUInt32BE(color,4*((v+b+y)*im.width+u+a+x))
   }
 }
 return im
}
export function emissive(im){
 const data=Buffer.from(im.data)
 for(let i=0;i<data.length;i+=4)if(glow.has(data.readUInt32BE(i)))data[i+3]=32
 return PNG.sync.write({...im,data})
}
