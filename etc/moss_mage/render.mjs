import {radians} from '../../_build/sides.mjs'
import {wanted} from '../../_build/select.mjs'
import {header,inks,schedule} from '../../_motion/header.mjs'
import {renderReel} from '../../_motion/reel.mjs'
import {single,clips} from './playback.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
process.chdir(import.meta.dirname)
const read=p=>JSON.parse(fs.readFileSync(p)),png=p=>PNG.sync.read(fs.readFileSync(p))
const bones=read('RP/models/entity/moss_mage.geo.json')['minecraft:geometry'][0].bones
const tex=png('RP/textures/entity/moss_mage.png'), icon=png('moss_mage.png')
fs.mkdirSync('previews',{recursive:true})
const out=k=>'previews/moss_mage-'+k
const reelsOnly=process.argv.includes('--reels-only')
function still(k,im){if(reelsOnly||!wanted('stills'))return;fs.writeFileSync(out(k)+'.png',PNG.sync.write(im))}
function enlarge(src,n){
 const w=n*src.width,im=new PNG({width:w,height:n*src.height})
 for(let y=0;y<n*src.height;y++)for(let x=0;x<w;x++){
 const a=4*(Math.floor(y/n)*src.width+Math.floor(x/n)),i=4*(y*w+x)
 im.data.writeUInt32BE(src.data[a+3]?src.data.readUInt32BE(a):((x>>4^y>>4)&1?0xb9b5cfff:0xccc9dfff),i)
 }
 return im
}
still('texture',enlarge(tex,5));still('icon',enlarge(icon,24))
const {sin,cos,PI}=Math
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
function render(w,h,pose,yaw,pitch,span,offset=0){
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float32Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=w/span
 const project=p=>[w/2+(dot(p,right)+offset)*scale,h/2-dot(p,up)*scale,dot(p,view)]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.7*(((x-w*.48)/w)**2+((y-h*.46)/h)**2)),a=4*(y*w+x)
  buf[a]=27+59*q;buf[a+1]=32+72*q;buf[a+2]=57+79*q;buf[a+3]=255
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
  const center=pivot.map((k,i)=>k+pos[i]-(i===1?18:0))
  const vertex=p=>project(turn(p.map((k,i)=>s*(cube.origin[i]-pivot[i]+cube.size[i]*(1+k)/2+(cube.inflate||0)*k))).map((k,i)=>center[i]+k))
  const faces=[
   [[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],
   [[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],
   [[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],4,0]]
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
    const k=4*((v+D*row+Math.floor(j*(row?H:D)))*128+u+[0,D,D+W,2*D+W,D+W][col]+Math.floor(i*(row&&col%2===0?D:W)))
    const light=tex.data[k+2]>75?Math.max(.8,lighting):lighting
    for(let ch=0;ch<3;ch++)buf[idx*4+ch]=Math.min(255,Math.round(tex.data[k+ch]*light))
   }
  }
 }
 return im
}
for(const [name,y,p] of [['front',0,0],['back',PI,0],['left',-PI/2,0],['right',PI/2,0],['top',0,PI/2],['bottom',0,-PI/2]]){
 still(name,render(576,576,single("idle",0),y,p,42))
}

still('3d',render(768,768,single('idle',0),.38,.27,44,-3))
function layered(type,t){
 const pose=single(type,t)
 if(['walk','run','jump','hit'].includes(type)){
  const base=single('idle',t)
  for(const name in pose){
   for(const channel of ['position','rotation'])pose[name][channel]=pose[name][channel].map((x,i)=>x+base[name][channel][i])
   pose[name].scale=base[name].scale
  }
 }
 return pose
}
renderReel(gifenc,out('all')+'.gif',clips,layered,pose=>render(432,384,pose,.52,.32,62,1))
if(!reelsOnly)for(const [type,clip] of Object.entries({...clips,defense_cycle:{animation_length:6.8}})){
 if(!wanted(type))continue
 const gif=gifenc.GIFEncoder()
 const frames=[]
 for(let f=0;f<Math.round(clip.animation_length*20);f++){
  const cycle=type==='defense_cycle'
  const phase=cycle?['defense','defense_idle','defense_attack','defense_end'][Math.floor(f/40)]:type
  const pose=layered(phase,(cycle?f%40:f)/20)
  frames.push(type.startsWith('defense')?render(448,448,pose,.12,.42,48,-1):type==='attack'?render(480,384,pose,.72,.23,58,4):type==='death'?render(448,448,pose,.38,.24,55,2):render(400,400,pose,.38,.24,46,-3))
 }
 if(type==='defense_cycle'){
  const entries=schedule([[0,'defense'],[2,'defense_idle'],[4,'defense_attack'],[6,'defense_end']])
  frames.forEach((im,f)=>frames[f]=header(im,entries,f,frames.length))
 }
 const palette=gifenc.quantize(Buffer.concat(frames.filter((_,i)=>i%5===0).map(f=>f.data)),240)
 if(type==='defense_cycle')palette.push(...inks)
 for(const im of frames)gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 gif.finish()
 fs.writeFileSync(out(type)+'.gif',gif.bytes())
}
