// Contact sheets of one jointed creature, drawn straight from its source file in about a second.
//   node rig-look.mjs lantern_kit               stills from seven sides, a thumbnail and the atlas
//   node rig-look.mjs lantern_kit walk attack   eight frames of each clip from the front quarter and the side
// Options: --out=dir  --frames=8  --from=0 --to=1  --view=hero,side,front,back,top  --size=240  --zoom=1
import fs from 'node:fs'
import {PNG} from 'pngjs'
import {separateFaces} from '../_build/depth.mjs'
import {clearance} from './spacing.mjs'
import {paint} from './paint.mjs'
import {gem} from './void_watcher/palette.mjs'
import {boneMatrices,cubeMatrix,mul,apply,linear} from './rigs/matrix.mjs'
import {addRig,shown} from './rigs/kit.mjs'
const {sin,cos,PI,min,max,floor,ceil,round,abs,hypot}=Math
export async function load(id){
 const {default:def}=await import('./rigs/'+id+'.mjs')
 const products=[]
 const product=(id,description,center,span,attack,light=0)=>{
  const bones=[]
  products.push({id,title:id,description,center,span,attack,light,bones,mob:!!attack})
  return (name,x,y,z,parent)=>{
   const cubes=[]
   bones.push({name,...parent&&{parent},pivot:[x,y,z],cubes})
   return (x,y,z,w,h,d,paint='rock')=>cubes.push(typeof x==='object'?x:{origin:[x-w/2,y,z-d/2],size:[w,h,d],paint})
  }
 }
 const p=addRig(product,products,def)
 separateFaces(id,p.bones,{step:clearance(id)})
 p.tex=paint(p)
 return p
}
const tones=new Map(gem.map((c,i)=>[parseInt(c+'ff',16),.72+.035*i]))
// Where the charge grows and leaves during a cast. Keep the space in front of the eye clear.
export function orb(p,action,t){
 const boss=p.boss,release=boss?2:1.4
 if(!(action==='ranged'||boss&&action==='attack')||t<.35||t>release+.8)return
 const eye=p.bones.flatMap(b=>b.cubes).find(c=>['iris','eye'].includes(c.paint)),unit=p.span/45
 const z=(p.muzzle?.[1]??eye.origin[2])-5*unit-max(0,t-release)*p.span*.95
 return {at:[0,p.muzzle?.[0]??eye.origin[1]+eye.size[1]/2,z],r:3.6*unit*min(1,(t-.3)/(release-.35))}
}
const views={hero:[.46,.26],other:[-.6,.3],front:[0,.04],side:[PI/2,.04],back:[PI,.04],rear:[PI-.6,.32],top:[0,PI/2],bottom:[0,-PI/2]}
export function draw(p,pose,{size=240,view='hero',zoom=1,floor:mark,shift=[0,0,0],sunk=false,ball}={}){
 const [yaw,pitch]=Array.isArray(view)?view:views[view]
 const im=new PNG({width:size,height:size}),buf=im.data,depth=new Float32Array(size*size).fill(-1e6)
 const dir=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
 const scale=size/p.span*zoom
 const project=v=>[size/2+dot(v,right)*scale,size/2-(dot(v,up)-p.center*cos(pitch))*scale,dot(v,dir)]
 const ground=project([0,0,0])[1]
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const a=4*(y*size+x),q=max(0,1-1.55*(((x-size*.48)/size)**2+((y-size*.39)/size)**2))
  const below=abs(pitch)<.1&&y>ground
  buf[a]=(60+103*q)*(below?.72:1);buf[a+1]=(61+96*q)*(below?.72:1);buf[a+2]=(94+103*q)*(below?.72:1);buf[a+3]=255
 }
 const dots=(v,rgb,r)=>{
  const [x,y]=project(v)
  for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const X=round(x)+i,Y=round(y)+j;if(X>=0&&Y>=0&&X<size&&Y<size)buf.set([...rgb,255],4*(Y*size+X))}
 }
 // Marks on the floor that travel with it. A planted foot keeps its distance to them.
 if(mark)for(let k=-8;k<=8;k++)for(const x of view==='side'||pitch<.1?[0]:[-p.span*.3,p.span*.3])dots([x,-.4,k*8+((mark.z%8)+8)%8],[236,226,150],1)
 const mats=boneMatrices(p.bones,pose)
 for(const bone of p.bones)for(const cube of bone.cubes){
  const m=mul(mats[bone.name],cubeMatrix(cube)),[W,H,D]=cube.size,[u,v]=cube.uv,inf=cube.inflate||0
  const c=cube.origin.map((o,i)=>o+cube.size[i]/2)
  const at=s=>project(apply(m,s.map((k,i)=>c[i]+k*(cube.size[i]/2+inf))).map((q,i)=>q+shift[i]))
  for(const [n,h,t,col,row] of [[[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],[[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],[[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],4,0]]){
   const w=linear(m,n)
   if(dot(dir,w)<1e-6)continue
   const [o,r,d]=[[-1,-1],[1,-1],[-1,1]].map(([i,j])=>at(n.map((z,q)=>z+i*h[q]+j*t[q])))
   const A=r.map((q,i)=>q-o[i]),B=d.map((q,i)=>q-o[i]),det=A[0]*B[1]-A[1]*B[0]
   if(abs(det)<1e-8)continue
   const xs=[o[0],r[0],d[0],r[0]+B[0]],ys=[o[1],r[1],d[1],r[1]+B[1]],shade=.89+dot(w,[-.19,.34,-.13])
   for(let y=max(0,floor(min(...ys)));y<min(size,ceil(max(...ys)));y++)for(let x=max(0,floor(min(...xs)));x<min(size,ceil(max(...xs)));x++){
    const dx=x+.5-o[0],dy=y+.5-o[1],i=(dx*B[1]-dy*B[0])/det,j=(dy*A[0]-dx*A[1])/det
    if(i<0||i>=1||j<0||j>=1)continue
    const z=o[2]+i*A[2]+j*B[2],k=y*size+x
    if(z<depth[k])continue
    // The floor hides whatever is below it, as it does in game.
    if(sunk&&((size/2-y-.5)/scale+p.center*cos(pitch))*cos(pitch)+z*sin(pitch)<0)continue
    const s=4*((v+D*row+floor(j*(row?H:D)))*p.tex.width+u+[0,D,D+W,2*D+W,D+W][col]+floor(i*(row&&col%2===0?D:W)))
    if(!p.tex.data[s+3])continue
    depth[k]=z
    const glow=tones.get(p.tex.data.readUInt32BE(s))??0,light=shade+(1-shade)*glow
    for(let q=0;q<3;q++)buf[4*k+q]=min(255,round(p.tex.data[s+q]*light))
   }
  }
 }
 if(ball){
  const [x,y,z]=project(ball.at),r=ball.r*scale
  for(let j=max(0,ceil(y-r));j<min(size,y+r);j++)for(let i=max(0,ceil(x-r));i<min(size,x+r);i++){
   const q=hypot(i-x,j-y)/r,k=j*size+i
   if(q<1&&depth[k]<z)buf.set(q<.45?[255,220,255,255]:q<.75?[236,85,255,255]:[135,39,152,255],4*k)
  }
 }
 return im
}
export function grid(images,cols,gap=2){
 const w=images[0].width,h=images[0].height,rows=ceil(images.length/cols)
 const im=new PNG({width:cols*(w+gap),height:rows*(h+gap)});im.data.fill(20)
 for(let i=3;i<im.data.length;i+=4)im.data[i]=255
 images.forEach((a,i)=>a&&PNG.bitblt(a,im,0,0,min(w,a.width),min(h,a.height),i%cols*(w+gap),floor(i/cols)*(h+gap)))
 return im
}
export function stack(images,gap=6){
 const im=new PNG({width:max(...images.map(a=>a.width)),height:images.reduce((n,a)=>n+a.height+gap,0)});im.data.fill(20)
 for(let i=3;i<im.data.length;i+=4)im.data[i]=255
 let y=0
 for(const a of images){PNG.bitblt(a,im,0,0,a.width,a.height,0,y);y+=a.height+gap}
 return im
}
const enlarge=(a,n)=>{
 const im=new PNG({width:a.width*n,height:a.height*n})
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){const c=a.data.readUInt32BE(4*(floor(y/n)*a.width+floor(x/n)));im.data.writeUInt32BE(c&255?c:0x55506aff,4*(y*im.width+x))}
 return im
}
// Distance the ground travels in one clip, from the stride of the planted feet.
export function travel(p,action){
 const list=Object.keys(p.rig.legs??{}).flatMap(name=>{
  const out=[]
  for(let i=0;i<p.lengths[action]*20;i++){const a=p.pose(action,i/20).feet?.[name],b=p.pose(action,(i+1)/20).feet?.[name];if(a&&b&&a.y<.05&&b.y<.05&&a.hang<.01&&b.hang<.01)out.push(b.z-a.z)}
  return out
 }).sort((a,b)=>a-b)
 return list.length?list[list.length>>1]:0
}
if(process.argv[1]===import.meta.filename){
 const words=process.argv.slice(2).filter(a=>!a.startsWith('--')),flag=Object.fromEntries(process.argv.slice(2).filter(a=>a.startsWith('--')).map(a=>a.slice(2).split('=')))
 const [id,...clips]=words,p=await load(id),out=(flag.out??'/tmp/look/'+id)+'/'
 fs.mkdirSync(out,{recursive:true})
 const save=(name,im)=>{fs.writeFileSync(out+name+'.png',PNG.sync.write(im));console.log(out+name+'.png',im.width+'x'+im.height)}
 const size=+(flag.size??(clips.length?240:400)),zoom=+(flag.zoom??1)
 if(!clips.length){
  const rest=shown(p,'idle',0),small=draw(p,rest,{size:64})
  const big=grid(['hero','other','front','side','back','rear','top','bottom'].map(view=>draw(p,rest,{size,view,zoom})),4)
  save('stills',big)
  save('thumb',enlarge(small,4))
  // Only the rows that hold this creature's islands. Effects are added by the full build.
  let used=0
  for(let y=0;y<p.tex.height;y++)for(let x=0;x<p.tex.width;x++)if(p.tex.data[4*(y*p.tex.width+x)+3])used=y
  const crop=new PNG({width:p.tex.width,height:used+1});PNG.bitblt(p.tex,crop,0,0,p.tex.width,used+1,0,0)
  save('texture',enlarge(crop,max(1,floor(1280/p.tex.width))))
  console.log(p.bones.length,'bones',p.bones.reduce((n,b)=>n+b.cubes.length,0),'boxes atlas',p.tex.width+'x'+p.tex.height)
 }
 for(const clip of clips){
  const L=p.lengths[clip],from=+(flag.from??0),to=+(flag.to??L),n=+(flag.frames??8),speed=travel(p,clip)
  if(!L)throw Error('No clip '+clip)
  const loop=!['attack','ranged','hit','death','summon','jump'].includes(clip)
  const times=Array.from({length:n},(_,i)=>round((from+(to-from)*i/(loop&&!flag.to?n:n-1))*20)/20)
  const list=(flag.view??'hero,side').split(',').flatMap(view=>times.map(t=>draw(p,shown(p,clip,t),{size,view,zoom:zoom*.8,sunk:clip==='death'||clip==='summon',floor:speed?{z:speed*t*20}:undefined,ball:orb(p,clip,t)})))
  save(clip,grid(list,n))
  console.log(clip,L+'s frames at',times.join(' '),speed?'ground speed '+(speed*20/16).toFixed(2)+' blocks/s':'')
 }
}
