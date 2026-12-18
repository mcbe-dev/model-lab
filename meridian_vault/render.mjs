import {rotors,angle,rate} from './rotor.mjs'
import {flames} from './fire.mjs'
import {paint} from './paint.mjs'
import {renderReel} from '../motion/reel.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {products} from './models.mjs'
process.chdir(import.meta.dirname)
const {sin,cos,PI}=Math
const read=f=>JSON.parse(fs.readFileSync(f)),png=f=>PNG.sync.read(fs.readFileSync(f))
const save=(f,im)=>saveChanged(f+'.png',PNG.sync.write(im))
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
function sample(track,t,v=0){
 if(!track)return [v,v,v]
 const seq=Object.entries(track).sort(([a],[b])=>a-b)
 let [prev,x]=seq[0]
 for(const [time,y] of seq){
  if(+time>=t)return time===prev?x:x.map((a,i)=>a+(y[i]-a)*(t-prev)/(time-prev))
  prev=time;x=y
 }
 return x
}
for(const p of products){
 const {id,mob}=p,k=mob?'entity':'blocks',dir=id+'/'
 p.dir=dir
 p.bones=read(dir+'RP/models/'+k+'/'+id+'.geo.json')['minecraft:geometry'][0].bones
 p.tex=png(dir+'RP/textures/'+k+'/'+id+'.png')
 p.clips=mob?Object.fromEntries(Object.entries(read(dir+'RP/animations/'+id+'.animation.json').animations).map(([name,v])=>[name.split('.').pop(),v])):{}
 if(id==='vigil_cantor')p.fire=['wick','ember'].map(k=>png(dir+'RP/textures/particle/vault_'+k+'.png'))
 p.out=dir+'previews/'+id+'-'
 fs.mkdirSync(dir+'previews',{recursive:true})
}
function pose(p,clip,t){
 const result=Object.fromEntries(p.bones.map(b=>{
  const track=p.clips[clip]?.bones[b.name]
  return [b.name,{position:sample(track?.position,t),rotation:sample(track?.rotation,t),scale:sample(track?.scale,t,1)}]
 }))
 if(rotors[p.id]&&clip){
  const rotor=rotors[p.id]
  result[rotor.bone].rotation=angle(rotor,t*rate(clip))
 }
 return result
}
function enlarge(src,n){
 const im=new PNG({width:src.width*n,height:src.height*n})
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){
  const c=src.data.readUInt32BE(4*(Math.floor(y/n)*src.width+Math.floor(x/n)))
  im.data.writeUInt32BE((c&255)?c:((x>>4^y>>4)&1?0x172431ff:0x1e303aff),4*(y*im.width+x))
 }
 return im
}
function camera(w,h,yaw,pitch,span,cy,mode='hero'){
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float64Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=w/span
 const project=p=>[w/2+dot(p,right)*scale,h/2-(dot(p,up)-cy*cos(pitch))*scale,dot(p,view)]
 if(mode!=='icon')for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.55*(((x-w*.48)/w)**2+((y-h*.39)/h)**2)),a=4*(y*w+x)
  buf.set([10+34*q,15+47*q,27+51*q,255],a)
 }
 function shade(x,y,rx,ry,strength,tint){
  for(let j=Math.max(0,Math.floor(y-ry));j<Math.min(h,y+ry);j++)for(let i=Math.max(0,Math.floor(x-rx));i<Math.min(w,x+rx);i++){
   const v=Math.max(0,1-((i-x)/rx)**2-((j-y)/ry)**2)**2*strength
   for(let c=0;c<3;c++){const k=(j*w+i)*4+c;buf[k]=Math.round(buf[k]*(1-v)+tint[c]*v)}
  }
 }
 function place(p,clip,t,offset=[0,0,0],factor=1,turnY=0){
  const {bones,tex}=p,poses=p.reelPose??pose(p,clip,t)
  const world=([x,y,z])=>[(x*cos(turnY)+z*sin(turnY))*factor+offset[0],y*factor+offset[1],(z*cos(turnY)-x*sin(turnY))*factor+offset[2]]
  const transforms={}
  for(const {name,pivot,parent,cubes} of bones){
   const {rotation,position}=poses[name]
   const rot=rotation.map(x=>x*PI/180)
   const [a,b,c]=rot
   function turn([x,y,z]){
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   const transform=transforms[name]=(point,normal=false)=>{
    const v=normal?turn(point):turn(sub(point,pivot)).map((n,i)=>n+pivot[i]+position[i])
    return parent?transforms[parent](v,normal):v
   }
   for(const cube of cubes){
   const [W,H,D]=cube.size,[u,v]=cube.uv
   const local=cube.rotation?.map((v,i)=>v*(i===1?1:-1)*PI/180)
   function orient([x,y,z]){
    const [a,b,c]=local
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   const vertex=p=>{
    const v=p.map((k,i)=>k*(cube.size[i]/2+cube.inflate))
    return project(world(transform((local?orient(v):v).map((n,i)=>n+cube.origin[i]+cube.size[i]/2))))
   }
  const faces=[
   [[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],
   [[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],
   [[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],4,0]]
  for(const [normal,horiz,vert,col,row] of faces){
   const normalWorld=sub(world(transform(local?orient(normal):normal,true)),offset).map(x=>x/factor)
   if(dot(view,normalWorld)<1e-6)continue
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
    const k=4*((v+D*row+Math.floor(j*(row?H:D)))*tex.width+u+[0,D,D+W,2*D+W,D+W][col]+Math.floor(i*(row&&col%2===0?D:W)))
    if(!tex.data[k+3])continue
    zbuf[idx]=z
    const light=lighting+(1-lighting)*(1-tex.data[k+3]/255)
    buf[idx*4+3]=255;for(let ch=0;ch<3;ch++)buf[idx*4+ch]=Math.min(255,Math.round(tex.data[k+ch]*light))
   }
  }
 }
  }
  if(p.fire)for(const {bone,alias,size} of flames){
   const point=bones.find(b=>b.name===bone).locators[alias]
   const [cx,cy,z]=project(world(transforms[bone](point)))
   const side=scale*factor*size,tex=p.fire[alias==='wick'?0:1]
   const frame=Math.floor(t*10+1e-6)%12
   for(let y=Math.max(0,Math.floor(cy-side/2));y<Math.min(h,cy+side/2);y++)
    for(let x=Math.max(0,Math.floor(cx-side/2));x<Math.min(w,cx+side/2);x++){
     const u=Math.floor(12+24*(x+.5-cx)/side),v=Math.floor(12+24*(y+.5-cy)/side)
     if(u<0||v<0||u>=24||v>=24||zbuf[y*w+x]>z)continue
     const pixel=tex.data.readUInt32BE(4*(v*tex.width+24*frame+u))
     if(pixel&255)buf.writeUInt32BE(pixel,4*(y*w+x))
    }
  }
 }
 return {im,place,shade,project,scale}
}
function render(p,n,yaw,pitch,clip='',t=0,mode='hero',extra=1,offset){
 const c=camera(n,n,yaw,pitch,p.span*extra,p.center,mode)
 if(pitch>0&&pitch<1&&mode==='hero'){
  const [x,y]=c.project(offset??[0,0,0])
  c.shade(x,y,n*.41,n*.09,.55,[3,6,15])
 }
 c.place(p,clip,t,offset)
 return c.im
}
const views=[['front',0,0],['back',PI,0],['left',-PI/2,0],['right',PI/2,0],['top',0,PI/2],['bottom',0,-PI/2]]
const reelsOnly=process.argv.includes('--reels-only')
for(const p of products){
 const {yaw,pitch}=p
 if(process.argv.includes('--fire')&&!p.fire)continue
 if(process.argv.includes('--rotors')&&!rotors[p.id])continue
 if(reelsOnly||process.argv.includes('--scene'))continue
 for(const [label,a,e] of views)save(p.out+label,render(p,480,a,e))
 save(p.out+'3d',render(p,720,yaw,pitch,'idle',0))
 const tex=pngFromModel(p)
 save(p.out+'texture',enlarge(tex,5))
 const icon=render(p,32,yaw*.6,pitch,'',0,'icon')
 save(p.dir+p.id,icon)
 save(p.out+'icon',enlarge(icon,10))
}
function pngFromModel(p){
 return PNG.sync.read(Buffer.from(read(p.dir+p.id+'.bbmodel').textures[0].source.split(',')[1],'base64'))
}
fs.mkdirSync('previews',{recursive:true})
function animateGif(file,count,get){
 const gif=gifenc.GIFEncoder()
 for(let f=0;f<count;f++){
  const im=get(f/20)
  const palette=gifenc.quantize(im.data,240)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish();saveChanged(file+'.gif',gif.bytes())
}
if(!process.argv.includes('--scene')&&!process.argv.includes('--still'))for(const p of products){
 if(process.argv.includes('--fire')&&!p.fire)continue
 if(process.argv.includes('--rotors')&&!rotors[p.id])continue
 const draw=(key,t,rig)=>render(rig,352,p.yaw,p.pitch,key,t,'hero',1.13)
 let phase=0
 renderReel(gifenc,p.out+'all.gif',p.clips,(key,t)=>pose(p,key,t),
  (reelPose,key,t,index)=>{
   const rotor=rotors[p.id]
   if(rotor&&index!==undefined){
    reelPose[rotor.bone].rotation=angle(rotor,phase)
    phase=(phase+rate(key)/20)%360
   }
   return draw(key,t,{...p,reelPose})
  })
 if(!reelsOnly)for(const [key,clip] of Object.entries(p.clips))
  animateGif(p.out+key,Math.round(clip.animation_length*20),t=>draw(key,t,p))
}
function saveChanged(file,data){
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(data))fs.writeFileSync(file,data)
}
if(!reelsOnly&&!process.argv.includes('--scene')){
 const p=products.find(p=>p.fire)
 for(const [i,tex] of p.fire.entries())animateGif(p.out+(i?'ember':'wick'),24,t=>{
  const frame=new PNG({width:24,height:24})
  PNG.bitblt(tex,frame,24*Math.floor(t*10),0,24,24,0,0)
  return enlarge(frame,10)
 })
}
if(!reelsOnly){
 const c=camera(1440,864,0,.28,176,26)
 const cubes=[],hall={bones:[{name:'hall',pivot:[0,0,0],cubes}],clips:{}}
 function stone(paint,x,y,z,w,h,d,angle=0){
  cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],inflate:0,...angle?{pivot:[x,y,z],rotation:[0,0,angle]}:{}})
 }
 for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++){
  if(Math.abs(i)+Math.abs(j)>8)continue
  stone((i+j)%2?'ink':'robe',15*i,-4,j*15,15,8,15)
  if(Math.abs(i)===5||Math.abs(j)===3)stone('bronze',15*i,.1,j*15,14,1,14)
 }
 for(let i=-3;i<=3;i++){
  stone('gold',i*15,.1,16,15,1,1)
  stone('teal',i*15,.1,18,15,1,1)
 }
 for(const s of [-1,1]){
  for(const [x,z] of [[78,19],[61,44],[32,49]]){
   stone('ink',s*x,37,z,11,74,11)
   for(const y of [4,10,51,60])stone('bronze',s*x,y,z,14,3,14)
   stone('teal',s*x,32,z-6,1,35,1)
  }
  for(const x of [72]){
   stone('bronze',s*x,1,-41,7,3,7)
   stone('wax',s*x,5,-41,4,6,4)
   stone('ink',s*x,9,-41,1,2,1)
  }
 }
 for(let i=0;i<24;i++){
  const a=i*PI/12
  stone('bronze',36*sin(a),27+36*cos(a),46,10,4,4,15*i)
  stone('teal',36*sin(a),27+36*cos(a),43,2,2,2,45+15*i)
 }
 hall.tex=paint(hall)
 for(let k=0;k<hall.tex.data.length;k++)if(k%4!==3)hall.tex.data[k]*=.52
 c.place(hall,'',0)
 const cast=[[0,3,0,15,-.19],[1,-45,0,4,-.65],[2,38,0,-26,.32],[3,-48,42,18,-.55],[4,-17,0,-34,-.48],[5,54,8,19,.3]]
 for(const [i,x,y,z] of cast){
  const [u,v]=c.project([x,0,z])
  c.shade(u,v,i===4?90:165,42,.8,[2,5,12])
 }
 for(const [i,x,y,z,a] of cast)c.place(products[i],'idle',i*.23,[x,y,z],i===3?.89:1,a)
 save('previews/meridian_vault',c.im)
}
