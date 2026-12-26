// Contact sheets of one creature, drawn straight from its source file in about a second.
//   node rig-look.mjs furnace_golem             stills from eight sides, a thumbnail and the atlas
//   node rig-look.mjs furnace_golem walk attack    eight frames of each clip from the front quarter and the side
// Options: --out=dir  --frames=8  --from=0 --to=1  --view=hero,side,front,back,top  --size=240  --zoom=1
//          --at=x,y,z looks at a point instead of the middle of the frame
import fs from 'node:fs'
import {PNG} from 'pngjs'
import {levelAt} from './motion.mjs'
import {paint,emissive,levels} from './paint.mjs'
import {rig,settleFaces,boneMatrices,cubeMatrix,isLoop,effect} from './rigs/kit.mjs'
import {mul,apply,linear,dot,sub} from './rigs/matrix.mjs'
const {sin,cos,PI,min,max,floor,ceil,round,abs}=Math
export async function load(id){
 const p=rig((await import('./rigs/'+id+'.mjs')).default)
 settleFaces(p)
 p.tex=paint(p)
 // One lit sheet per step of the fading light.
 p.sheets=levels.map((_,i)=>PNG.sync.read(emissive(paint(p,i),i)))
 return p
}
const views={front:[0,0],side:[PI/2,.02],right:[-PI/2,.02],back:[PI,0],rear:[PI-.6,.3],other:[-.6,.28],top:[0,PI/2],bottom:[0,-PI/2]}
export function draw(p,pose,{size=240,view='hero',zoom=1,ground,at,level=0}={}){
 const [yaw,pitch]=view==='hero'?[p.yaw,p.pitch]:Array.isArray(view)?view:views[view]
 const im=new PNG({width:size,height:size}),buf=im.data,depth=new Float32Array(size*size).fill(-1e6)
 const dir=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=size/p.span*zoom,eye=at??[0,p.center,0]
 const project=v=>{const d=sub(v,eye);return [size/2+dot(d,right)*scale,size/2-dot(d,up)*scale,dot(d,dir)]}
 const line=project([0,0,0])[1]
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const k=4*(y*size+x),q=max(0,1-1.55*(((x-size*.48)/size)**2+((y-size*.39)/size)**2)),m=abs(pitch)<.1&&y>line?.66:1
  buf[k]=(14+22*q)*m;buf[k+1]=(38+52*q)*m;buf[k+2]=(52+54*q)*m;buf[k+3]=255
 }
 // Marks on the floor that travel with it. A planted foot keeps its distance to them.
 if(ground!==undefined)for(let k=-12;k<=12;k++)for(const x of abs(pitch)<.1?[0]:[-p.span*.3,p.span*.3]){
  const [X,Y]=project([x,-.4,k*8+((ground%8)+8)%8]).map(round)
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(X+i>=0&&X+i<size&&Y+j>=0&&Y+j<size)buf.set([236,214,140,255],4*((Y+j)*size+X+i))
 }
 const mats=boneMatrices(p.bones,pose),tex=p.sheets[level]
 for(const bone of p.bones){
  if(effect(bone.name)&&!pose[bone.name]?.scale?.some(Boolean)&&pose!==p.bind)continue
  for(const cube of bone.cubes){
   const m=mul(mats[bone.name],cubeMatrix(cube)),[W,H,D]=cube.size,[u,v]=cube.uv,inf=cube.inflate||0,c=cube.origin.map((o,i)=>o+cube.size[i]/2)
   const vertex=s=>project(apply(m,s.map((k,i)=>c[i]+k*(cube.size[i]/2+inf))))
   for(const [n,h,t,col,row] of [[[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],[[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],[[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],4,0]]){
    const w=linear(m,n)
    if(dot(dir,w)<1e-6)continue
    const [o,r,d]=[[-1,-1],[1,-1],[-1,1]].map(([i,j])=>vertex(n.map((z,q)=>z+i*h[q]+j*t[q])))
    const A=sub(r,o),B=sub(d,o),det=A[0]*B[1]-A[1]*B[0]
    if(abs(det)<1e-8)continue
    const xs=[o[0],r[0],d[0],r[0]+B[0]],ys=[o[1],r[1],d[1],r[1]+B[1]],shade=.89+dot(w,[-.19,.34,-.13])
    for(let y=max(0,floor(min(...ys)));y<min(size,ceil(max(...ys)));y++)for(let x=max(0,floor(min(...xs)));x<min(size,ceil(max(...xs)));x++){
     const dx=x+.5-o[0],dy=y+.5-o[1],i=(dx*B[1]-dy*B[0])/det,j=(dy*A[0]-dx*A[1])/det
     if(i<0||i>=1||j<0||j>=1)continue
     const z=o[2]+i*A[2]+j*B[2],k=y*size+x
     if(z<depth[k])continue
     // The floor hides whatever is below it, as it does in game.
     if(pitch>0&&pitch<1&&eye[1]+(size/2-y-.5)/scale*cos(pitch)+z*sin(pitch)<-.3)continue
     const s=4*((v+D*row+floor(j*(row?H:D)))*tex.width+u+[0,D,D+W,2*D+W,D+W][col]+floor(i*(row&&col%2===0?D:W)))
     if(!tex.data[s+3])continue
     depth[k]=z
     const light=shade+(1-shade)*(1-tex.data[s+3]/255)
     for(let q=0;q<3;q++)buf[4*k+q]=min(255,round(tex.data[s+q]*light))
    }
   }
  }
 }
 return im
}
export function grid(images,cols,gap=2){
 const w=images[0].width,h=images[0].height,im=new PNG({width:cols*(w+gap),height:ceil(images.length/cols)*(h+gap)})
 for(let i=0;i<im.data.length;i+=4)im.data.writeUInt32BE(0x101418ff,i)
 images.forEach((a,i)=>PNG.bitblt(a,im,0,0,w,h,i%cols*(w+gap),floor(i/cols)*(h+gap)))
 return im
}
const enlarge=(a,n)=>{
 const im=new PNG({width:a.width*n,height:a.height*n})
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){const c=a.data.readUInt32BE(4*(floor(y/n)*a.width+floor(x/n)));im.data.writeUInt32BE(c&255?c:0x2c3a48ff,4*(y*im.width+x))}
 return im
}
if(process.argv[1]===import.meta.filename){
 const args=process.argv.slice(2),flag=Object.fromEntries(args.filter(a=>a.startsWith('--')).map(a=>a.slice(2).split('=')))
 const [id,...clips]=args.filter(a=>!a.startsWith('--')),p=await load(id),out=(flag.out??'/tmp/look/'+id)+'/'
 fs.mkdirSync(out,{recursive:true})
 const save=(name,im)=>{fs.writeFileSync(out+name+'.png',PNG.sync.write(im));console.log(out+name+'.png',im.width+'x'+im.height)}
 const size=+(flag.size??(clips.length?240:400)),zoom=+(flag.zoom??1),at=flag.at?.split(',').map(Number)
 if(!clips.length){
  const rest=p.pose('idle',0),list=(flag.view??'hero,other,front,side,back,rear,top,bottom').split(',')
  save('stills',grid(list.map(view=>draw(p,rest,{size,view,zoom,at})),min(4,list.length)))
  if(!flag.view){
   save('thumb',enlarge(draw(p,rest,{size:64}),4))
   save('texture',enlarge(p.tex,max(1,floor(1280/p.tex.width))))
  }
  console.log(p.bones.length,'bones',p.bones.reduce((n,b)=>n+b.cubes.length,0),'boxes, atlas',p.tex.width+'x'+p.tex.height)
 }
 for(const clip of clips){
  const L=p.lengths[clip],from=+(flag.from??0),to=+(flag.to??L),n=+(flag.frames??8)
  if(!L)throw Error('No clip '+clip)
  const times=Array.from({length:n},(_,i)=>round((from+(to-from)*i/(isLoop(clip)&&!flag.to?n:n-1))*20)/20),speed=p.rig.pace?.[clip]?p.rig.pace[clip].distance/L:undefined
  const list=(flag.view??'hero,side').split(',').flatMap(view=>times.map(t=>draw(p,p.pose(clip,t),{size,view,zoom:zoom*.86,at,ground:speed&&speed*t,level:levelAt(clip,t,L)})))
  save(clip,grid(list,n))
  console.log(clip,L+'s, frames at',times.join(' '))
 }
}
