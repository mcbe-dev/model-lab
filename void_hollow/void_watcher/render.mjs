import {portalPreview} from '../portal-preview.mjs'
import {radians} from '../../_build/sides.mjs'
import {wanted} from '../../_build/select.mjs'
import {particleRenderer} from '../particle-preview.mjs'
import {shadePixel,editorArt} from '../material.mjs'
import {stage,levels,lighting} from '../eyes.mjs'
import {header,inks,schedule} from '../../_motion/header.mjs'
import {renderReel} from '../../_motion/reel.mjs'
import {dustAt,drawDust} from './dust-preview.mjs'
import {frame,clips,duration,single} from './playback.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
process.chdir(import.meta.dirname)
const read=p=>JSON.parse(fs.readFileSync(p)),png=p=>PNG.sync.read(fs.readFileSync(p))
const bones=read('RP/models/entity/void_watcher.geo.json')['minecraft:geometry'][0].bones
const tex=png('RP/textures/entity/void_watcher.png'), icon=png('void_watcher.png')
fs.mkdirSync('previews',{recursive:true})
const out=k=>'previews/void_watcher-'+k
const reelsOnly=process.argv.includes('--reels-only')
function still(k,im){if(reelsOnly||!wanted('stills'))return;saveChanged(out(k)+'.png',PNG.sync.write(im))}
function enlarge(src,n){
 const w=n*src.width,h=n*src.height,im=new PNG({width:w,height:h})
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const a=4*(Math.floor(y/n)*src.width+Math.floor(x/n)),i=4*(y*w+x)
 im.data.writeUInt32BE(src.data[a+3]?src.data.readUInt32BE(a):((x>>4^y>>4)&1?0xb9b5cfff:0xccc9dfff),i)
 }
 return im
}
still('texture',enlarge(editorArt(tex),4));still('icon',enlarge(icon,24))
const {sin,cos,PI}=Math
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
const drawCast=particleRenderer('./','void_watcher',bones,clips,single)
const energy=levels.map((_,i)=>i?png('RP/textures/entity/void_watcher'+(i>5?'_light':'_fade')+i+'.png'):tex)
const portal=portalPreview('./','void_watcher',bones)
function render(w,h,pose,yaw,pitch,span,offset=0,particles=[],light=0,night=false,castTime=-1,mask=null){
 const tex=energy[light]
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float32Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=w/span
 const project=p=>[w/2+(dot(p,right)+offset)*scale,h/2-dot(p,up)*scale,dot(p,view)]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.7*(((x-w*.48)/w)**2+((y-h*.46)/h)**2)),a=4*(y*w+x)
  if(night){buf.set([8+q*22,7+q*19,20+q*35,255],a);continue}
  buf[a]=66+88*q;buf[a+1]=63+79*q;buf[a+2]=94+99*q;buf[a+3]=255
 }
 for(const {name,pivot:own,parent,cubes} of bones)for(const cube of cubes){
   const pivot=parent?bones.find(b=>b.name===parent).pivot:own
   const dz=parent?pose[name].position[2]:0
  const {position:pos,scale:[s],rotation}=pose[parent??name],rot=radians(rotation)
  if(s<.001)continue
  const [a,b,c]=rot,[W,H,D]=cube.size,[u,v]=cube.uv
  function turn([x,y,z]){
   ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
   ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
   return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
  }
  const center=pivot.map((k,i)=>k+pos[i]-(i===1?18:0))
  const vertex=p=>project(turn(p.map((k,i)=>s*(cube.origin[i]-pivot[i]+(i===2?dz:0)+cube.size[i]*(1+k)/2))).map((k,i)=>center[i]+k))
  const faces=[
   [[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],
   [[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],
   [[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],2,0]]
  for(const [normal,horiz,vert,col,row] of faces){
   const normalWorld=turn(normal)
   if(dot(view,normalWorld)<1e-6)continue
   const visible=mask?.(cube,normal)
   const corners=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>vertex(normal.map((z,k)=>z+i*horiz[k]+j*vert[k])))
   const [o,r,d]=corners,A=sub(r,o),B=sub(d,o),det=A[0]*B[1]-A[1]*B[0]
   if(Math.abs(det)<1e-8)continue
   const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1])
   const lighting=.89+dot(normalWorld,[-.19,.34,-.13])
   const xmax=Math.min(w,Math.ceil(Math.max(...xs))),ymax=Math.min(h,Math.ceil(Math.max(...ys)))
   for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<ymax;y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<xmax;x++){
    const dx=x+.5-o[0],dy=y+.5-o[1],i=(dx*B[1]-dy*B[0])/det,j=(dy*A[0]-dx*A[1])/det
    if(i<0||i>=1||j<0||j>=1)continue
    const z=o[2]+i*A[2]+j*B[2],idx=y*w+x
    if(z<zbuf[idx])continue
    if(visible&&!visible(i,j))continue
    const k=4*((v+D*row+Math.floor(j*(row?H:D)))*tex.width+u+[0,D,D+W,2*D+W][col]+Math.floor(i*(row&&col%2===0?D:W)))
    if(!tex.data[k+3])continue
    zbuf[idx]=z
    const light=shadePixel(tex.data[k+3],lighting,night)
    for(let ch=0;ch<3;ch++)buf[idx*4+ch]=Math.min(255,Math.round(tex.data[k+ch]*light))
   }
  }
 }
 if(castTime>=0)drawCast('attack',castTime,pose,xyz=>project([xyz[0],xyz[1]-18,xyz[2]]),scale,im,zbuf)
 drawDust(particles,project,scale,im,zbuf)
 return im
}
for(const [name,y,p] of [['front',0,0],['back',PI,0],['left',-PI/2,0],['right',PI/2,0],['top',0,PI/2],['bottom',0,-PI/2]]){
 still(name,render(576,576,single(null,0),y,p,42))
}
still('3d',render(864,864,frame("idle",.25),.43,.28,48,0,dustAt('idle',.25)))
still('night',render(864,864,frame('idle',.25),.43,.28,48,0,[],0,true))
// Lock the body pose for a front view of the actual lid tracks and energy stages.
if(!reelsOnly&&wanted('closure')){
 const gif=gifenc.GIFEncoder()
 for(let f=0;f<26;f++){
  const t=f/20,pose=single(null,0),death=single('death',t)
  for(const name of Object.keys(pose))if(name.startsWith('lid_'))pose[name]=death[name]
  pose.bolt.scale=[0,0,0]
  const im=render(512,512,pose,0,0,43,0,[],stage(t)),palette=gifenc.quantize(im.data,240)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),512,512,{palette,delay:f===25?650:50,repeat:0})
 }
 gif.finish()
 saveChanged(out('closure')+'.gif',gif.bytes())
}
renderReel(gifenc,out('all')+'.gif',clips,frame,(pose,key,t)=>render(480,384,pose,.60,.28,70,6,dustAt(key,t),lighting('void_watcher',key,t,clips),false,-1,portal(key,t)))
if(!reelsOnly)for(const type of [...Object.keys(clips),'sequence']){
 if(!wanted(type))continue
 const gif=gifenc.GIFEncoder(),seconds=clips[type]?.animation_length??duration
 let palette
 for(let f=0;f<Math.round(seconds*20);f++){
  const mask=type==='sequence'&&f>=112?portal('death',f/20-5.6):portal(type,f/20)
  const pose=frame(type,f/20),dust=dustAt(type,f/20)
  const t=f/20
  const at=(key,time)=>lighting('void_watcher',key,time,clips)
  const light=type==='sequence'?(at('hit',t-1.95)||at('hit',t-4.55)||
   (t>=5.6?at('death',t-5.6):t>=4?at('idle',t-4):t>=1.2?at('attack',t-1.2):at('idle',t))):at(type,t)
  let im=['attack','sequence'].includes(type)?render(672,448,pose,.74,.22,78,9,dust,light,false,type==='sequence'?t-1.2:t,mask):render(512,512,pose,.43,.28,type==='death'?68:type==='summon'?58:type==='glide'?56:52,0,dust,light,false,-1,mask)
  if(type==='sequence')im=header(im,schedule([[0,'idle'],[1.2,'attack'],[1.95,'attack + hit'],[2.55,'attack'],[4,'idle'],[4.55,'idle + hit'],[5.15,'idle'],[5.6,'death']]),f,Math.round(seconds*20))
  palette=gifenc.quantize(im.data,240)
  if(type==='sequence')palette=palette.concat(inks)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish()
 saveChanged(out(type)+'.gif',gif.bytes())
}

function saveChanged(file,data){
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(data))fs.writeFileSync(file,data)
}
