import {room} from '../room.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {renderReel} from '../../_motion/reel.mjs'
import {gallery,collectionTable} from '../../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const id='mechanical_press', stem='previews/'+id+'-'
const read=f=>JSON.parse(fs.readFileSync(f))
const {bones}=read('RP/models/entity/press.geo.json')['minecraft:geometry'][0]
const texture=PNG.sync.read(fs.readFileSync('RP/textures/entity/'+id+'.png'))
const press=Object.values(read('RP/animations/press.json').animations)[0]
function sample(_,t){
 const pose={}
 for(const [name,channels] of Object.entries(press.bones)){
  const p=pose[name]={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
  for(const [key,track] of Object.entries(channels)){
   const values=Object.fromEntries(Object.entries(track).map(([k,v])=>[Number(k),v]))
   const times=Object.keys(track).map(Number).sort((a,b)=>a-b)
   const a=times.findLast(x=>x<=t), b=times.find(x=>x>=t)
   p[key]=values[a].map((x,i)=>a===b?x:x+(values[b][i]-x)*(t-a)/(b-a))
  }
 }
 return pose
}
const rad=d=>d*Math.PI/180
function draw(pose,yaw=26,pitch=16,size=480,scene=false){
 const width=scene?960:size,height=size
 const data=Buffer.alloc(width*height*4),depth=new Float32Array(width*height).fill(-Infinity)
 const sy=Math.sin(rad(yaw)),cy=Math.cos(rad(yaw)),sp=Math.sin(rad(pitch)),cp=Math.cos(rad(pitch))
 const scale=size/43
 for(let i=0;i<width*height;i++){
  const x=i%width,y=Math.floor(i/width),v=Math.hypot(x-width/2,y-height*.43)/size
  if(scene){
   data.set([...room((x-width/2)/scale,(height/2-y)/scale,sy,cy,sp,cp),255],4*i)
   continue
  }
  let lum=63-37*v
  if(pitch>0&&pitch<75)lum-=22*Math.exp(-((x-width/2)**2/11000+(y-height*.86)**2/500))
  data.set([lum-6,lum-2,lum+2,255],4*i)
 }
 for(const bone of bones)for(const cube of bone.cubes){
  const [ox,oy,oz]=cube.origin,[w,h,d]=cube.size,[u,v]=cube.uv
  const [px,py]=bone.pivot,p=pose[bone.name]
  const angle=rad((cube.rotation?.[2]||0)+(p?.rotation[2]||0)),c=Math.cos(angle),s=Math.sin(angle)
  const project=(i,j,k)=>{
   const X=ox+w*i-px,Y=oy+h*j-py,z=oz+d*k
   const x=px+c*X-s*Y,y=py+s*X+c*Y+(p?.position[1]||0)-16
   const front=x*sy-z*cy
   return [width/2+scale*(x*cy+z*sy),height/2-scale*(y*cp-front*sp),front*cp+y*sp]
  }
  const q=Array.from({length:8},(_,i)=>project(i&1,i>>1&1,i>>2&1))
  function face(A,B,C,U,V,W,H,nx,ny,nz){
   const X=c*nx-s*ny,Y=s*nx+c*ny
   if((X*sy-nz*cy)*cp+Y*sp<1e-7)return
   const [x,y,z]=q[A], [a,b,e]=q[B].map((x,i)=>x-q[A][i]),[f,g,l]=q[C].map((x,i)=>x-q[A][i])
   const det=a*g-b*f,light=.86+.27*Y-.12*X-.16*nz
   const xmin=Math.ceil(x+Math.min(0,a)+Math.min(0,f)),xmax=x+Math.max(0,a)+Math.max(0,f)
   for(let j=Math.ceil(y+Math.min(0,b)+Math.min(0,g));j<=y+Math.max(0,b)+Math.max(0,g);j++)
    for(let i=xmin;i<=xmax;i++){
     const r=((i-x)*g-(j-y)*f)/det,t=((j-y)*a-(i-x)*b)/det
     if(r<0||t<0||r>1||t>1)continue
     const idx=j*width+i,Z=z+r*e+t*l
     if(Z<=depth[idx]+.0001)continue
     depth[idx]=Z
     const offset=4*((V+Math.min(H-1,Math.floor(t*H)))*texture.width+U+Math.min(W-1,Math.floor(r*W)))
     for(let k=0;k<3;k++)data[4*idx+k]=Math.min(255,texture.data[offset+k]*light)
    }
  }
  face(2,3,0,u+d,v+d,w,h,0,0,-1)
  face(7,6,5,u+2*d+w,v+d,w,h,0,0,1)
  face(6,2,4,u,v+d,d,h,-1,0,0)
  face(3,7,1,u+d+w,v+d,d,h,1,0,0)
  face(6,7,2,u+d,v,w,d,0,1,0)
  face(0,1,4,u+d+w,v,w,d,0,-1,0)
 }
 return {width,height,data}
}
renderReel(gifenc,stem+'all.gif',{press},sample,p=>draw(p))
if(!process.argv.includes('--reels-only')){
 const save=(file,image)=>fs.writeFileSync(file+'.png',PNG.sync.write(image))
 for(const [view,y,p] of [['3d',26,16],['front',0,0],['back',180,0],['left',-90,0],['right',90,0],['top',0,90],['bottom',0,-90]])
  save(stem+view,draw(sample('',0),y,p,600))
 fs.mkdirSync('../previews',{recursive:true})
 save('../previews/create_workshop',draw(sample('',.2),18,14,520,true))
 const gif=gifenc.GIFEncoder()
 for(let i=0;i<32;i++){
  const im=draw(sample('',i/20)),palette=gifenc.quantize(im.data,256)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish()
 fs.writeFileSync(stem+'press.gif',gif.bytes())
 fs.writeFileSync('../README.md','# Create Workshop\n\n![Press workshop](previews/create_workshop.png)\n\n'+collectionTable([{id,title:'Mechanical Press'}])+'\n\n[Gear specification and texture guide](GUIDE.md)\n\nAn independent Bedrock study of mechanical processing with original artwork. [Download the press](mechanical_press/mechanical_press.mcaddon).\n')
}

const docs=fs.readFileSync('README.md','utf8').replace(/<!-- clips:start -->[\s\S]*?<!-- clips:end -->/,()=>gallery(id))
fs.writeFileSync('README.md',docs)
