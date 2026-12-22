import {PNG} from 'pngjs'
import {plates} from './plates.mjs'
export const colors={
 bronze:'542932 884134 b85a30 e78039 ffb652 ffe195',
 reef:'17343e 205052 31746b 509b7d 83c697 b5e1a5',
 rose:'741d40 a72449 d83356 f95266 ff8076 ffc497',
 blush:'a7364e cd5258 ee786b ffab80 ffd298 fff8d3',
 gold:'9e5122 c78120 e9ad25 ffdb37 fff374 ffffc5',
 light:'a1ae1b cada22 f7fa37 ffff72 ffffaa fffff0',
 dark:'0d121f 121d27 192937 283943 384856 536364',
 oak:'291e2c 422535 673937 96533c be7342 eb9e5c',
 cloth:'181929 252638 393543 514756 796369 a88879',
 pearl:'8a5051 b37952 d7a871 f4d69c fff1c6 fffff3',
 pink:'8a2053 bd2664 ee3972 ff5d8e ff94a2 ffcbaf',
 fur:'2e1a1f 4a2a26 6b402f 8e5a3b b07a4c d4a066',
 foam:'34445a 4f6479 74899b 9fb2bf cbd9de eef5f2',
 seal:'2c2228 46363a 655150 857064 a99282 cdb7a2',
 shine:'d8e4e6 eef4f2 ffffff ffffff ffffff ffffff',
 // Kart exhaust flames and drift sparks glow like the lemon lenses.
 flare:'c2341f e2572a f7832f ffad45 ffd36b fff0a6',
 azure:'2a6fc9 3d93e6 5cb8f5 8fd8ff c2efff f0fdff',
 violet:'6a2a9c 8a3bc4 a95ee0 c98af0 e3b8fa f7e6ff'
}
for(const k in colors)colors[k]=colors[k].split(' ').map(h=>parseInt(h+'ff',16))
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
 for(const {uv:[u,v],size:[w,h,d],origin:[ox,oy,oz],paint} of boxes){
  // A creature may bring its own surfaces. Its finish turns a texel into [material, tone] and the shared edge
  // light and shading still go on top, or into [material, tone, true] to set the texel exactly. at is the
  // texel's place on the unrotated cube in model pixels, so a pattern can run on across neighbouring cubes.
  // The machines and karts share the built surfaces in plates.mjs.
  const finish=p.finishes?.[paint]??plates[paint]
  const place={
   front:(x,y)=>[ox+x+.5,oy+h-y-.5,oz],back:(x,y)=>[ox+w-x-.5,oy+h-y-.5,oz+d],
   'x+':(x,y)=>[ox+w,oy+h-y-.5,oz+x+.5],'x-':(x,y)=>[ox,oy+h-y-.5,oz+d-x-.5],
   top:(x,y)=>[ox+x+.5,oy+h,oz+d-y-.5],bottom:(x,y)=>[ox+x+.5,oy,oz+y+.5]
  }
  function face(a,b,W,H,top,side){
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const X=x+a+u,Y=y+b+v
    const wave=Math.sin(X*.89+Math.floor(Y/2)*1.2)+Math.cos(Y*1.7+Math.floor(X/3))
    let mat=paint,tone=2+top+(wave>.78?1:wave<-.98?-1:0)
    if(finish){
     const [m,n,exact]=finish({x,y,W,H,w,h,d,side,wave,at:place[side](x,y)})
     if(exact){im.data.writeUInt32BE(colors[m][Math.max(0,Math.min(5,n))],4*(Y*width+X));continue}
     mat=m
     tone=n+top
    }
    if(paint==='reef'&&wave< -1.36)mat='bronze'
    if(paint==='blade'){
     // Machine blades carry two dark bands on ivory, after the Ember Rotor in Cinder Foundry.
     const length=Math.max(W,H),along=W>H?x:y
     mat=length>=5&&Math.floor(Math.abs(along-(length-1)/2))%4===1?'dark':'pearl'
    }
    // Racing flags carry a two-pixel checker of near-black and ivory.
    if(paint==='flag')mat=(Math.floor(x/2)+Math.floor(y/2))%2?'dark':'pearl'
    if(paint==='oak'&&x%4===0)tone--
    if(!y&&H>1)tone+=mat==='bronze'?2:1
    if(y===H-1&&H>2)tone--
    if(!x&&W>1)tone++
    if(x===W-1&&W>2)tone--
    if(mat==='light'){
     // Narrow helmet strips have no interior pixels. Shade along their length.
     const length=Math.max(W,H),along=W>H?x:y
     const edge=Math.min(along,length-1-along)
     if(Math.min(W,H)===2&&length>=8)tone=2+top+Math.min(2,edge)
     // Thin filaments and lenses glow brightest in the middle and dip at every third texel.
     else if(Math.min(W,H)<=2&&length>=4)tone=2+top+Math.min(2,edge)-(length>=7&&along%3===2?1:0)
     else tone=2+top+(x&&y&&x<W-1&&y<H-1?2:0)
    }
    if(mat==='blush'&&W>=3&&H>=3&&x===1&&y===1)tone=0
    im.data.writeUInt32BE(colors[mat][Math.max(0,Math.min(5,tone))],4*(Y*width+X))
   }
  }
  face(d,0,w,d,1,'top');face(d+w,0,w,d,-1,'bottom')
  face(0,d,d,h,0,'x-');face(d,d,w,h,0,'front');face(d+w,d,d,h,0,'x+');face(w+2*d,d,w,h,0,'back')
 }
 return im
}
export function emissive(im){
 const data=Buffer.from(im.data)
 const glow=new Set([...colors.light,...colors.flare,...colors.azure,...colors.violet])
 for(let i=0;i<data.length;i+=4)if(glow.has(data.readUInt32BE(i)))data[i+3]=32
 return PNG.sync.write({...im,data})
}
