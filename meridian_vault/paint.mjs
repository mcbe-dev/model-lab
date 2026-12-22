import {PNG} from 'pngjs'
import {coat,rampOf,mark as draw} from './coat.mjs'
const ramps={
 ink:'110f20 1e192e 2b243b 393147 51445f 716181',
 robe:'101728 192234 243249 34455b 455e70 648497',
 gold:'59372c 865134 b97940 e2a95a f8d78c fff1bb',
 bronze:'352227 543636 784b36 98643e bf904e eac680',
 ivory:'535255 85836d aaa987 d5c8a0 ece0bc fff4d5',
 wax:'857450 b4a06a d6bf86 f0d89c fce8b9 fff6d7',
 teal:'034f60 016575 037b87 009ca1 0bc2bb 22e7de',
 jade:'006168 009887 16c7aa 4df4ce 9effdf dcffef',
 copper:'3a1c1d 6a2a22 9a4326 c8692f e8923f f6c06c',
 star:'4affcc 96ffdd afffe8 efffff efffff ffffff'
}
for(const k in ramps)ramps[k]=ramps[k].split(' ')
export function paint(p){
 const tiles=new Map()
 for(const c of p.bones.flatMap(b=>b.cubes)){
  const key=c.paint+c.size.join(',')
  if(!tiles.has(key))tiles.set(key,{...c,uv:[]})
  c.uv=tiles.get(key).uv
 }
 const width=128
 let u=0,v=0,row=0
 for(const {size:[w,h,d],uv} of [...tiles.values()].sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])){
  if(u+2*(w+d)>width){u=0;v+=row;row=0}
  uv.push(u,v);u+=2*(w+d);row=Math.max(row,h+d)
 }
 const im=new PNG({width,height:Math.ceil((v+row)/16)*16})
 for(const {paint:full,size:[w,h,d],uv:[u,v]} of tiles.values()){
  // A mark after @ adds a detail to the front face of the base material.
  const [m,mark]=full.split('@')
  // A custodian brings its own surfaces: a base ramp and a function that repaints single pixels.
  const own=p.paints?.[m]
  function face(a,b,W,H,side){
   const front=side==='front',symbol=['vermillion','azure','ochre'].includes(m)
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const spot={side,x,y,W,H,w,h,d}
    const put=hex=>im.data.writeUInt32BE(hex?parseInt(hex+'ff',16):0,4*((v+b+y)*width+u+a+x))
    // Coats paint living surfaces. Pixel rows from the creature go over any material.
    if(m.includes(':')){
     put(draw(p,mark,spot,coat(m,p,ramps,spot),rampOf(p,m.split(':')[1],ramps)))
     continue
    }
    const X=Math.abs(x-(W-1)/2),Y=y-Math.floor(H/2),i=Math.min(x,W-1-x),j=Math.min(y,H-1-y)
    const patch=Math.floor(x/2)*71+Math.floor((y+x%2)/3)*43+W*11+H*7
    let t=3+(patch%7===1?1:patch%5===0?-1:0)
    if(i===0)t-=1
    if(y===0)t=4+(x%5<2?1:0)
    else if(y===H-1)t=1
    if(m==='bronze'||m==='gold'){
     if(i===1&&H>3)t=4
     if(j===1&&H>5&&i>1)t=1
     if(H===3&&y===1&&x%6<3)t=1
     if(H>=6&&i===2&&j===2)t=5
    }
    if(symbol||m==='ivory'||m==='wax'){
     if(H>4&&y>=H-1-(x*7+Math.floor(x/2)*5)%3)t-=1
     if(m==='wax'&&y<2+(x*3)%5)t=4
    }
    let pal=own?own[0]:m==='window'?'gold':m==='enamel'?'robe':m==='blade'?'ivory':m==='script'?'wax':symbol?'ivory':m==='sigil'?'robe':m==='face'?'ink':m==='prism'?'jade':m
    if(m==='prism'){
     const top=b===0&&a===d
     t=(top?[5,4,4,3]:[3,2,1,0])[y*W+x]
    }
    if(m==='face'&&front){
     t=i*j===0?2:0
     if(X===2&&Math.abs(Y)<=1){pal='jade';t=Y===0?5:3}
     if(X===3&&Y===-1){pal='teal';t=4}
     if(p.action==='calibrate'){
      pal='ink';t=0
      if(X+Math.abs(Y)===2||X===0&&Math.abs(Y)===3){pal='teal';t=4}
      if(!X&&Math.abs(Y)<2){pal='jade';t=5}
     }
     if(['bank','pinch','bow'].includes(p.action)){
      pal='ink';t=0
      if((X===2||X===3)&&Y===0||X===3&&Y===-1){pal='jade';t=4}
     }
     if(p.action==='present'&&!X&&Y===2){pal='gold';t=4}
    }
    if(m==='sigil'&&front){
     if(i===0){pal='gold';t=3}
     if(Math.floor(X)+Math.abs(Y)===2||X<1&&Math.abs(Y)>=4&&j>1){pal='jade';t=4}
    }
    let hex=ramps[pal][Math.max(0,Math.min(5,t))]
    const bevel=Y<0||x<W/2
    if(m==='script'&&H===11&&W===9){
     if(i===0||j===0)hex='b89562'
     else if(y===2&&i>=2)hex='b74932'
     else if(y%2===0&&i>=2&&x!==y-1)hex='644835'
    }
    if(m==='azure'&&W>=7&&H>=7){
     const radius=Math.floor(X)+Math.abs(Y)
     if(i===0||j===0)hex=ramps.ivory[bevel?3:1]
     else if(radius===3||X<1&&Math.abs(Y)<=1)hex=bevel?'168585':'13585d'
     else if(i===1&&j===1)hex='a37643'
     else if(radius===1)hex='f9eaaf'
    }
    if((m==='azure'||m==='ochre')&&W===4&&H===8){
     if(y===x+1||y===x+2||y===6-x)hex=m==='azure'?'178588':'d58b30'
     if(y===0||y===7)hex='826141'
    }
    if(m==='vermillion'&&W===9&&H===9){
     const sun=['....g....','..r...r..','.r..g..r.','...rgr...','g.ggygg.g','...rgr...','.r..g..r.','..r...r..','....g....']
     hex=({g:'d49438',r:'b74932',y:'fff3b2'})[sun[y][x]]??hex
    }
    if(m==='vermillion'&&front&&H===7){
     if(j===1||i===0)hex='963b33'
     else if(i===1&&j===2)hex='d85637'
    }
    if(m==='ivory'&&W>=6&&H>=6){
     if(i===1&&j===1)hex='9a7447'
     else if(i===1&&j>1)hex=ramps.ivory[2]
     else if(i===2&&j>=2)hex=ramps.ivory[4]
    }
    if(m==='robe'&&W>=5&&H>=6&&front){
     if(i===1&&y>1&&y<H-2)hex=ramps.robe[2]
     if(y===H-2)hex=ramps.gold[2]
     if(y===H-3&&i===1)hex=ramps.gold[4]
    }
    if(m==='bronze'&&H>5&&W>=5&&i===1&&j===1)hex='ffd789'
    if(m==='jade'&&W>2&&H>2){
     if(i===0||j===0)hex=ramps.teal[bevel?4:2]
     else if(x+y===Math.floor(W/2)+Math.floor(H/2)-1)hex=ramps.star[4]
    }
    if(m==='window'&&front){
     // The machine face: a gold bezel, a dark inner frame and starlight that brightens toward a low center.
     const cx=(W-1)/2,cy=(H-1)*.56,r=Math.hypot((x-cx)/(W/2),(y-cy)/(H/2))+((x+y)%2?.06:0)
     if(i===0||j===0)hex=ramps.gold[bevel?4:2]
     else if(i===1||j===1)hex=ramps.ink[i===1&&j===1?1:0]
     else hex=r<.22?ramps.star[5]:r<.4?ramps.star[1]:r<.6?ramps.jade[4]:r<.8?ramps.jade[2]:ramps.teal[1]
     if(i>2&&j>2&&r>.4&&patch%13===4)hex=ramps.star[3]
    }
    if(m==='enamel'&&W>=5&&H>=5&&i===1&&j===1)hex=ramps.ivory[4]
    if(m==='blade'){
     // Two ink bands near each end of the long side, like a painted propeller tip.
     const L=Math.max(W,H),pos=W>=H?x:y,end=Math.min(pos,L-1-pos)
     if(L>=7&&(end===1||end===3))hex=ramps.ink[W>=H&&y===0||H>W&&x===0?3:1]
    }
    if(mark==='eyes'&&front){
     // Wide-set 2x1 eyes at or below the middle: a dark pupil with the white on the outer side.
     const ey=Math.floor(H/2),pl=Math.floor((W-1)/2)-1,pr=W-1-pl
     if(y===ey&&(x===pl||x===pr))hex=ramps.ink[0]
     else if(y===ey&&(x===pl-1||x===pr+1))hex=ramps.ivory[5]
     else if(Math.abs(y-ey)<=1&&Math.min(Math.abs(x-pl),Math.abs(x-pr))<=2)hex=ramps[pal][3]
    }
    if(own){
     // Custodian art names the sides from the creature's own view. Eight zeros cut a hole.
     const from=side==='left'?'right':side==='right'?'left':side
     hex=own[1]({x,y,w:W,h:H,i,j,side:from,box:[w,h,d],mark,tone:t,hex,patch,ramps})??hex
     put(hex==='00000000'?null:hex)
     continue
    }
    put(draw(p,mark,spot,hex,ramps[pal]))
   }
  }
  face(d,0,w,d,'top');face(d+w,0,w,d,'bottom');face(0,d,d,h,'left');face(d,d,w,h,'front');face(d+w,d,d,h,'right');face(2*d+w,d,w,h,'back')
 }
 return im
}
export function emissive(im){
 const data=Buffer.from(im.data),light=new Set(['jade','teal','star'].flatMap(k=>ramps[k]))
 for(let i=0;i<data.length;i+=4)if(light.has(data.toString('hex',i,i+3)))data[i+3]=32
 return PNG.sync.write({...im,data})
}
