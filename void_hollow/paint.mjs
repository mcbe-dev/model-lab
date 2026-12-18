import {PNG} from 'pngjs'
const palettes={
 rock:'100d1d 18152b 252039 342d4d 494165 615780',
 armor:'100d20 1a152d 2b2042 443365 62498b 9070b8',
 wing:'160d28 2e134d 552478 7f379d a548b9 ea87f6',
 violet:'360d50 65197b 9424af c83bdf f576ff ffd6ff',
 bone:'382942 71506d 996f88 b893a4 e0c7be fff1cf',
 cap:'2c113e 511766 762087 a433b2 d45ae2 fb94ff'
}
for(const k in palettes)palettes[k]=palettes[k].split(' ').map(x=>parseInt(x+'ff',16))
const {rock,armor,wing,violet,bone,cap}=palettes
export function paint(model){
 let state=32659
 function rnd(){state=(1664525*state+1013904223)>>>0;return state/4294967296}
 const dup=new Map()
 const cubes=model.bones.flatMap(b=>b.cubes)
 const key=c=>c.paint+':'+c.size.join(',')
 const unique=cubes.filter(c=>{if(dup.has(key(c)))return false;dup.set(key(c),c);return true})
 function pack(width){
  const heights=Array(width).fill(0)
  for(const c of unique.sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])){
   const [w,h,d]=c.size,W=2*(w+d)
   let best=1e6,x
   for(let j=0;j+W<=width;j++){
    const y=Math.max(...heights.slice(j,j+W))
    if(y<best){best=y;x=j}
   }
   c.uv=[x,best];heights.fill(best+h+d,x,x+W)
  }
  return Math.max(...heights)
 }
 let width=64,height=pack(width)
 if(height>64){width=128;height=pack(width)}
 height=height<=64?64:128
 if(unique.some(c=>c.uv[1]+c.size[1]+c.size[2]>height))throw Error('Atlas overflow')
 for(const c of cubes)c.uv=dup.get(key(c)).uv
 const im=new PNG({width,height})
 function face(u,v,w,h,style,side){
  const top=side===4,front=side===1
  const holes=Array.from({length:Math.floor(w*h/18)},()=>[Math.floor(rnd()*w),Math.floor(rnd()*h),1+Math.floor(rnd()*3)])
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const edge=Math.min(i,j,w-i-1,h-j-1),k=rnd(),X=Math.abs(i+.5-w/2),Y=Math.abs(j+.5-h/2)
   const base=style==='rock'?rock:style==='wing'||style==='wingeye'?wing:armor
   let c=base[edge===0?(j===0?4:i===0?3:1):k<.045?3:k>.95?1:2]
   for(const [x,y,s] of holes)if(i>=x&&i<x+s&&edge>0){
    if(j===y)c=base[0];else if(j===y+1)c=base[3]
   }
   if(style==='trim'||style==='crest'){
    c=base[(i+j)%5===0?4:3]
    if(side<4)c=j===0?armor[5]:j===h-1?armor[1]:armor[3]
    if(i%5===2&&side<4)c=violet[j===0?4:2]
   }
   if(['bone','ivory','stem'].includes(style))c=bone[Math.min(5,(style==='ivory'?4:style==='stem'?2:3)+(i===0||j===0||top?1:0)-(j===h-1&&!top?1:0)+(k>.89?1:0))]
   if(style==='pink')c=violet[k<.3||j===0?5:4]
   if(style==='spark')c=bone[5]
   if(style==='amethyst')c=violet[j===0?3:i%3===1?2:1]
   if(style==='wing'){
    c=wing[Math.max(0,edge<1?1:((i+j)%6===0?3:2))]
    if(X<1&&Y<1)c=violet[3]
   }
   if(style==='crystal'){
    c=violet[Math.max(0,Math.min(5,Math.floor((1-j/h)*3)+(i===1?2:i===w-1?0:1)-(k<.13?1:0)))]
    if(i===0&&j>h*.45)c=wing[2]
   }
   if(style==='gills')c=violet[i%2?5:3]
   if(style==='cap'){
    c=cap[j===h-1&&!top?1:edge===0?2:k<.13?4:3]
    if(((i+2*Math.floor(j/2))%5===1&&j%4<2)||((i+2*j)%9===2&&k>.7))c=k>.55?bone[5]:violet[5]
   }
   if((style==='eye'&&front)||(style==='wingeye'&&(front||side===3))){
    const r=Math.max(X,Y),size=Math.min(w,h)/2
    c=r>=size?armor[2]:r>size-1?rock[0]:r<size*.32?rock[0]:violet[Math.max(1,Math.min(5,(r>size-2?3:2)+(i+j)%2+(i<w/2&&j<h/2?1:0)))]
    if(i===Math.floor(w/2)-2&&j===Math.floor(h/2)-2)c=violet[5]
    if(style==='wingeye'&&r>=size-1)c=r>=size?wing[2]:bone[4]
   }
   if(style==='sigil'&&(front||side===3)){
    const d=X+Y
    c=d<1.4?bone[5]:d<=w*.39?violet[4]:d<=w*.49?wing[3]:rock[1]
   }
   im.data.writeUInt32BE(c,4*((v+j)*width+u+i))
  }
 }
 for(const {size:[w,h,d],uv:[u,v],paint} of unique){
  face(u,v+d,d,h,paint,0);face(u+d,v+d,w,h,paint,1);face(u+d+w,v+d,d,h,paint,2)
  face(u+2*d+w,v+d,w,h,paint,3);face(u+d,v,w,d,paint,4);face(u+d+w,v,w,d,paint,5)
 }
 return im
}
