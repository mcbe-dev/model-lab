import {PNG} from 'pngjs'
// Six-step ramps from shadow to highlight. Shadows lean cool and highlights warm.
const colors={
 gold:'7a3a1c a8601c d68f22 f4bb35 ffe070 fff7bf',
 bronze:'542932 884134 b85a30 e78039 ffb652 ffe195',
 brass:'4c2f22 7d5128 ae7d30 d9a944 f4d474 fff3b8',
 copper:'3f1f1f 6e3326 a24f2f cf7240 f0a064 ffd09a',
 silver:'2f3446 4f5868 7a8592 a8b2ba d4dbe0 f6f9fb',
 iron:'1d1e26 2c2e38 41434e 5a5c66 777983 9a9ca4',
 soot:'0c0a0f 16121a 211b25 2d2531 3b3140 4b3f51',
 reef:'17343e 205052 31746b 509b7d 83c697 b5e1a5',
 abyss:'07060d 0e0c18 161424 1f1c31 29263f 35314f',
 pearl:'8a5051 b37952 d7a871 f4d69c fff1c6 fffff3',
 rose:'741d40 a72449 d83356 f95266 ff8076 ffc497',
 navy:'0d1330 15204a 1f3066 2d4486 3e5aa5 5576c0',
 azure:'0f3f8f 1665c4 2c95ec 59c2ff 9be3ff dafbff',
 vellum:'7a5a3a a37f52 c9a46e e6c792 f6e4b8 fffbe8',
 obsidian:'0b0812 140f1f 1e1530 2a1d42 382656 47316b',
 violet:'4a1a7a 6d22b0 9634dd bf5bff dd94ff f6d4ff',
 bone:'6d6160 958781 bcaea3 dcd0c3 f2eadf fffdf8',
 porcelain:'7d8aa3 a3afc4 c6cfdd e1e7ef f2f5f9 ffffff',
 glaze:'0e1f5e 16308a 2047b4 3065d6 4f8ae8 86b6f6',
 moon:'5c6a9c 8494c4 aebee4 d2def6 e9f0ff f4f8fe',
 blossom:'8f3a5e b8577a dc7f98 f3a8b6 ffd0d4 fff0ee',
 jade:'0f4a3a 17694c 23905e 3fb576 75d79a b6f2c4',
 ember:'7a1a06 b03208 e05810 ff8a2a ffbd55 fff0a8',
 pine:'3a2016 54301d 6f4226 8c5a33 ab7745 c99a60',
 frost:'2b4a66 3f6a8a 5b8fae 82b6cf b2dbe9 e6f8ff',
 aurora:'0b5a4a 0f8a6a 18be8a 3fe8a8 8affcc d4fff0',
 ice:'3b7aa8 5aa3cf 82c8ea afe2f6 d8f4ff f7fdff',
 snow:'8fa0b8 b2c0d2 d0dbe7 e7eef6 f6f9fc ffffff',
 lacquer:'4a0a12 72121c 9a1c24 c22a2c e0483a f27a58',
 postal:'0f1d40 18306a 224596 3260bc 4b80d8 74a6ee',
 signal:'6a0f16 991a20 c4262a e5403a f6705a ffa587',
 paper:'8f8574 b4aa98 d2c9b8 e8e1d2 f6f2e8 ffffff',
 feather:'8a95a8 abb6c6 c9d2de e2e8f0 f3f6fa ffffff',
 slate:'14161f 1d2130 282d40 343b52 434b66 555e7c',
 amethyst:'3d1868 5a2495 7c36c4 a158e8 c78cff ead0ff',
 crimson:'3f0812 600d1c 841528 a8203a c83a52 e2687a',
 ruby:'5a0716 8c0c22 c0122f e8304a ff6d84 ffb3c0',
 pink:'8a2c5a b8457b dc6699 f28bb6 ffb3cf ffdcea',
 emerald:'063a22 0b5a34 12804a 1fa860 49d085 8af0b0',
 gemjade:'0e5038 166f50 229663 3cbb7c 72dca0 b2f4c8',
 gememerald:'05402a 0a6038 128a50 20b066 4ed88c 90f4b6',
 lemon:'a1ae1b cada22 f7fa37 ffff72 ffffaa fffff0'
}
for(const k in colors)colors[k]=colors[k].split(' ').map(h=>parseInt(h+'ff',16))
// Lights glow through emissive alpha. They do not light nearby blocks.
export const glowing=['lemon','azure','violet','ember','aurora','moon','amethyst','ruby','gemjade','gememerald']
const planks=new Set(['reef','pine','lacquer','postal']),stones=new Set(['slate','obsidian','iron','soot']),quilt=new Set(['crimson','pink'])
export const materials=Object.keys(colors)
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
 for(const {uv:[u,v],size:[w,h,d],paint,top} of boxes){
  if(!colors[paint])throw Error('Unknown material '+paint)
  function face(a,b,W,H,lift=0,inner=null){
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const X=x+a+u,Y=y+b+v
    const wave=Math.sin(X*.89+Math.floor(Y/2)*1.2)+Math.cos(Y*1.7+Math.floor(X/3))
    let mat=paint,tone=2+lift+(wave>.78?1:wave<-.98?-1:0)
    const edge=!x||!y||x===W-1||y===H-1
    // The open chest shows a dark lining framed by the shell.
    if(inner&&!edge&&W>4&&H>4){mat=inner;tone=1+(x===1||y===1?-1:0)+(wave>1.2?1:0)}
    else{
     if(planks.has(mat)&&y%3===2)tone--
     if(planks.has(mat)&&(x+3*Math.floor(y/3))%9===0)tone--
     if(stones.has(mat)&&(x*7+y*13)%11===0)tone++
     if(quilt.has(mat)&&W>3&&H>3){
      const q=(x+y)%4===0||(x-y+40)%4===0
      tone=q?1+lift:2+lift+((x+y)%4===2&&(x-y+40)%4===2?1:0)
     }
     if(!y&&H>1)tone+=1
     if(y===H-1&&H>2)tone--
     if(!x&&W>1)tone++
     if(x===W-1&&W>2)tone--
     // Thin light strips pulse along their length so no face is one flat color.
     if(glowing.includes(mat))tone=Math.min(W,H)<3?2+lift+[0,1,2,1][(x+y)%4]:2+lift+(edge?0:2)
    }
    im.data.writeUInt32BE(colors[mat][Math.max(0,Math.min(5,tone))],4*(Y*width+X))
   }
  }
  face(d,0,w,d,1,top);face(d+w,0,w,d,-1)
  face(0,d,d,h);face(d,d,w,h);face(d+w,d,d,h);face(w+2*d,d,w,h)
 }
 return im
}
export function emissive(im){
 const lights=new Set(glowing.flatMap(k=>colors[k]))
 const data=Buffer.from(im.data)
 for(let i=0;i<data.length;i+=4)if(lights.has(data.readUInt32BE(i)))data[i+3]=32
 return PNG.sync.write({...im,data})
}
// A 16 × 16 inventory sprite: the bow at lower left and the bit at upper right.
export function keyIcon({bow,stone,metal}){
 const im=new PNG({width:16,height:16}),mask=new Map()
 const put=(x,y,mat,tone)=>{if(x>=0&&y>=0&&x<16&&y<16)mask.set(x+','+y,[mat,tone])}
 const [cx,cy]=[4.5,11.5]
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy),d=Math.abs(dx)+Math.abs(dy)
  let inner=false,outer=false
  if(bow==='diamond'){outer=d<=4;inner=d<=1.6}
  else if(bow==='star'){outer=Math.abs(dx)<=1.1&&Math.abs(dy)<=4.3||Math.abs(dy)<=1.1&&Math.abs(dx)<=4.3||r<=2.9;inner=r<1.6}
  else if(bow==='heart'){
   const hx=dx/3.4,hy=-(dy+.4)/3.4
   outer=(hx*hx+hy*hy-1)**3-hx*hx*hy**3<=0;inner=Math.hypot(dx,dy+.4)<1.5
  }else{outer=r<=3.9;inner=r<=2.1;if(bow==='crown'&&y<cy-3&&y>=cy-5.5&&[2.5,4.5,6.5].some(v=>Math.abs(x+.5-v-1)<.6))outer=true}
  if(!outer)continue
  if(inner)put(x,y,stone,dx+dy<-.5?4:dx+dy>.5?1:3)
  else put(x,y,metal,dx+dy<-2?4:dx+dy>2?1:2+(r>3.2?0:1))
 }
 // A two-pixel shaft runs diagonally to the bit.
 for(let i=0;i<8;i++){
  const x=7+i,y=8-i
  put(x,y,metal,3);put(x,y+1,metal,1)
 }
 for(const [x,y] of [[11,6],[12,6],[12,7],[13,4],[14,4],[14,5]])put(x,y,metal,1)
 // Outline every opaque pixel with the darkest metal tone.
 const outline=new Set()
 for(const k of mask.keys()){
  const [x,y]=k.split(',').map(Number)
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(!mask.has((x+a)+','+(y+b)))outline.add((x+a)+','+(y+b))
 }
 for(const k of outline){
  const [x,y]=k.split(',').map(Number)
  if(x>=0&&y>=0&&x<16&&y<16)im.data.writeUInt32BE(colors.soot[0],4*(y*16+x))
 }
 for(const [k,[mat,tone]] of mask){
  const [x,y]=k.split(',').map(Number)
  im.data.writeUInt32BE(colors[mat][Math.max(0,Math.min(5,tone))],4*(y*16+x))
 }
 return im
}
