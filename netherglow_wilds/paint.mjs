import {PNG} from 'pngjs'
import {describe} from './rigs/face.mjs'
// Six tones per material, darkest first. The Netherglow palette: netherrack hide that turns magenta on the
// flanks, charcoal markings, glowstone, the fire of mane and claws, blackstone plates, amber flesh and teeth.
export const colors={
 hide:'3d0711 5c0a16 7d0e1c 9c1524 b8222f d04048',
 flank:'3a0716 5a0a1f 780d2b 8f1236 a51a4c b32a68',
 brow:'5c0a16 7d0f20 9c1c2e b23044 c3475a d66a74',
 char:'0b0607 150a0b 210e10 32141a 48202a 63303a',
 stone:'c9702f f39a4a ffc06a fff07a ffff9a fffdd0',
 fire:'b5260f e24716 ff6a24 ff8f3c ffb760 ffe08a',
 basalt:'1a141b 292129 3a303a 4c414b 61545f 7a6b75',
 amber:'5e2f10 87491a ae6a22 cf8d30 e5ae48 f3cd72',
 tooth:'7a5a40 a28260 c4a67c dcc49a eedcb8 faf0d6'
}
for(const k in colors)colors[k]=colors[k].split(' ').map(h=>parseInt(h+'ff',16))
// The mane burns down in three steps while a creature rests or dies: burning, glowing, ash.
export const levels=[
 colors.fire,
 '7d1a10 a32c14 c84a1e dd6630 ea8446 f2a562'.split(' ').map(h=>parseInt(h+'ff',16)),
 '36100f 4a1512 5f1d15 75281a 8a3621 9c472c'.split(' ').map(h=>parseInt(h+'ff',16))
]
const glow=new Set([...colors.stone,...colors.fire,...levels[1]])
let step=0
export const mane=()=>levels[step]
export function paint(p,level=0){
 const boxes=p.bones.flatMap(b=>b.cubes).sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])
 let width=32,height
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
 step=level
 for(const cube of boxes){
  const [u,v]=cube.uv,[w,h,d]=cube.size,rule=p.paints[cube.paint]
  for(const [side,a,b,W,H] of [[0,0,d,d,h],[1,d,d,w,h],[2,d+w,d,d,h],[3,w+2*d,d,w,h],[4,d,0,w,d],[5,d+w,0,w,d]])
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const color=rule(describe(side,x,y,W,H,cube))
    // Only the paints a creature lists as ragged may end in holes.
    if(!(color&255)&&!p.rig.ragged?.includes(cube.paint))throw Error(cube.paint+' leaves a hole at '+[side,x,y])
    im.data.writeUInt32BE(color,4*((v+b+y)*im.width+u+a+x))
   }
 }
 step=0
 return im
}
// Glowing texels carry a low alpha, which the emissive material reads as light.
export function emissive(im){
 const data=Buffer.from(im.data)
 for(let i=0;i<data.length;i+=4)if(glow.has(data.readUInt32BE(i)))data[i+3]=32
 return PNG.sync.write({...im,data})
}
