import {radians} from '../../_build/sides.mjs'
import {wanted} from '../../_build/select.mjs'
import {header,inks,schedule} from '../../_motion/header.mjs'
import {renderReel} from '../../_motion/reel.mjs'
import {frame,clips,duration,single,route} from './playback.mjs'
import fs from 'node:fs'
import {GifReader} from 'omggif'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
process.chdir(import.meta.dirname)
const read=p=>JSON.parse(fs.readFileSync(p)),png=p=>PNG.sync.read(fs.readFileSync(p))
const bones=read('RP/models/entity/github_octocat.geo.json')['minecraft:geometry'][0].bones
const tex=png('RP/textures/entity/github_octocat.png'), icon=png('github_octocat.png')
fs.mkdirSync('previews',{recursive:true})
const out=k=>'previews/github_octocat-'+k
const reelsOnly=process.argv.includes('--reels-only')
function still(k,im){if(reelsOnly||!wanted('stills'))return;fs.writeFileSync(out(k)+'.png',PNG.sync.write(im))}
function enlarge(src,n){
 const w=n*src.width,im=new PNG({width:w,height:n*src.height})
 for(let y=0;y<im.height;y++)for(let x=0;x<w;x++){
 const a=4*(Math.floor(y/n)*src.width+Math.floor(x/n)),i=4*(y*w+x)
 im.data.writeUInt32BE(src.data[a+3]?src.data.readUInt32BE(a):((x>>4^y>>4)&1?0xb9b5cfff:0xccc9dfff),i)
 }
 return im
}
still('texture',enlarge(tex,8));still('icon',enlarge(icon,24))
const {sin,cos,PI}=Math
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
function render(w,h,pose,yaw,pitch,span,offset=0,centerY=11){
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float32Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=w/span
 const project=p=>[w/2+(dot(p,right)+offset)*scale,h/2-dot(p,up)*scale,dot(p,view)]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.7*(((x-w*.48)/w)**2+((y-h*.46)/h)**2)),a=4*(y*w+x)
  buf[a]=86+78*q;buf[a+1]=107+84*q;buf[a+2]=146+67*q;buf[a+3]=255
 }
 for(const {name,pivot,cubes} of bones)for(const cube of cubes){
  const {position:pos,scale:[s],rotation}=pose[name],rot=radians(rotation)
  if(s<.001)continue
  const [a,b,c]=rot,[W,H,D]=cube.size,[u,v]=cube.uv
  function turn([x,y,z]){
   ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
   ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
   return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
  }
  const center=pivot.map((k,i)=>k+pos[i]-(i===1?centerY:0))
  const vertex=p=>project(turn(p.map((k,i)=>(cube.origin[i]+cube.size[i]*(k+1)/2-pivot[i])*s)).map((k,i)=>center[i]+k))
  const faces=[
   [[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],
   [[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],
   [[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],2,0]]
  for(const [normal,horiz,vert,col,row] of faces){
   const normalWorld=turn(normal)
   if(dot(view,normalWorld)<1e-6)continue
   const corners=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>vertex(normal.map((z,k)=>z+i*horiz[k]+j*vert[k])))
   const [o,r,d]=corners,A=sub(r,o),B=sub(d,o),det=A[0]*B[1]-A[1]*B[0]
   const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1])
   const lighting=.89+dot(normalWorld,[-.19,.34,-.13])
   const xmax=Math.min(w,Math.ceil(Math.max(...xs))),ymax=Math.min(h,Math.ceil(Math.max(...ys)))
   for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<ymax;y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<xmax;x++){
    const dx=x+.5-o[0],dy=y+.5-o[1],i=(dx*B[1]-dy*B[0])/det,j=(dy*A[0]-dx*A[1])/det
    if(i<0||i>=1||j<0||j>=1)continue
    const z=o[2]+i*A[2]+j*B[2],idx=y*w+x
    if(z<zbuf[idx])continue
    zbuf[idx]=z
    const k=4*((v+D*row+Math.floor(j*(row?H:D)))*tex.width+u+[0,D,D+W,2*D+W][col]+Math.floor(i*(row&&col%2===0?D:W)))
    const light=lighting
    for(let ch=0;ch<3;ch++)buf[idx*4+ch]=Math.min(255,Math.round(tex.data[k+ch]*light))
   }
  }
 }

 return im
}
for(const [name,y,p] of [['front',0,0],['back',PI,0],['left',-PI/2,0],['right',PI/2,0],['top',0,PI/2],['bottom',0,-PI/2]]){

 still(name,render(432,432,single("idle",0),y,p,32))
}
still('3d',render(720,720,frame('idle',.25),.52,.26,34))
renderReel(gifenc,out('all')+'.gif',clips,frame,pose=>render(384,432,pose,.38,.19,44,1,20))
if(!reelsOnly)for(const type of [...Object.keys(clips),'sequence']){
 if(!wanted(type))continue
 const frames=[],gif=gifenc.GIFEncoder(),seconds=clips[type]?.animation_length??duration
 const wide=['attack','sequence'].includes(type)
 const palette=gifenc.quantize(render(384,384,single("attack",.35),.52,.26,42).data,150).concat(gifenc.quantize(render(384,384,single("summon",1.75),.38,.19,38).data,95)).concat([[255,215,134],[255,255,218],[255,186,88],[238,145,68]])
 for(let f=0;f<Math.round(seconds*20);f++){
 const pose=frame(type,f/20)
 let im=type==="summon"||type==="sequence"?render(512,560,pose,.38,.19,44,1,20):wide?render(544,416,pose,.60,.35,48,2):render(400,400,pose,.52,.26,38)
 if(type==='sequence'){
  if(!f)palette.push(...inks)
  im=header(im,schedule(route),f,Math.round(seconds*20))
 }
 const pixels=gifenc.applyPalette(im.data,palette);frames.push(pixels);gif.writeFrame(pixels,im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish()
 const reader=new GifReader(gif.bytes())
 const decoded=Buffer.alloc(reader.width*reader.height*4)
 frames.forEach((pixels,index)=>{
  reader.decodeAndBlitFrameRGBA(index,decoded)
  for(let i=0;i<pixels.length;i++){
   const [r,g,b]=palette[pixels[i]]
   assert(decoded[4*i]===r&&decoded[4*i+1]===g&&decoded[4*i+2]===b)
  }
 })
 fs.writeFileSync(out(type)+'.gif',gif.bytes())
}
