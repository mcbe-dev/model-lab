import {wanted} from '../_build/select.mjs'
import {renderReel} from '../_motion/reel.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {products} from './models.mjs'
import {blocks,paintBlock} from './blocks.mjs'
import {items,arm,styles,orient} from './items.mjs'
import {renderScene} from './scene.mjs'
import {previews,fade} from './karts.mjs'
import {previewThrust,thrustAlpha} from './kart-thrust.mjs'
import {previewStock,stockAlpha} from './vanilla-effects.mjs'
process.chdir(import.meta.dirname)
const audit=process.argv.includes("--audit")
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
// Items frame themselves around their model bounds.
for(const p of items){
 const pts=p.bones.flatMap(b=>b.cubes).flatMap(c=>[c.origin,c.origin.map((v,i)=>v+c.size[i])])
 const lo=[0,1,2].map(i=>Math.min(...pts.map(q=>q[i]))),hi=[0,1,2].map(i=>Math.max(...pts.map(q=>q[i])))
 p.span=Math.max(14,1.5*Math.hypot(...hi.map((v,i)=>v-lo[i])))
 p.center=(lo[1]+hi[1])/2
}
arm.tex=paintBlock(arm,styles)
const members=[...products,...blocks,...items]
for(const p of members){
 const {id,mob}=p,k=mob||p.item?'entity':'blocks',dir=id+'/'
 p.dir=dir
 p.bones=read(dir+'RP/models/'+k+'/'+id+'.geo.json')['minecraft:geometry'][0].bones
 p.tex=png(dir+'RP/textures/'+k+'/'+id+'.png')
 p.clips=mob?Object.fromEntries(Object.entries(read(dir+'RP/animations/'+id+'.animation.json').animations).map(([name,v])=>[name.split('.').pop(),v])):{}
 p.out=dir+'previews/'+id+'-'
 fs.mkdirSync(dir+'previews',{recursive:true})
}
// Karts preview each clip with its layers composed the way the game adds them: the roll and rev layers at a
// plausible rate, and a layer clip over the drive loop at its controller fade. Rotations are wrapped to one
// turn, which draws the same pose and lets reel blends take the short way round.
function pose(p,clip,t){
 if(!p.kart||!p.clips[clip])return single(p,clip,t)
 const spec=previews[clip]??{},len=p.clips[clip].animation_length,parts=[]
 const integral=(rate,end)=>{
  if(typeof rate!=='function')return (rate??0)*end
  let sum=0;for(let i=0;i<Math.round(end*20);i++)sum+=(rate(i/20)+rate((i+1)/20))/40
  return sum
 }
 const wrapTime=(name,x)=>{const l=p.clips[name].animation_length;return (x%l+l)%l}
 if(spec.base){
  parts.push([spec.base,wrapTime(spec.base,t),1],[clip,t,fade(clip,t,len)])
  if(clip.startsWith('drift_')&&clip!=='drift_sparks')parts.push(['drift_sparks',t,1])
 }else parts.push([clip,t,1])
 if(clip==='drift_sparks')parts.unshift(['drive',wrapTime('drive',t),1])
 if(clip!=='roll')parts.push(['roll',wrapTime('roll',integral(spec.roll,t)),1])
 if(p.clips.rev&&clip!=='rev')parts.push(['rev',wrapTime('rev',integral(spec.rev??2,t)),1])
 const out=single(p,'',0)
 for(const [name,time,w] of parts){
  const q=single(p,name,time)
  for(const [bone,v] of Object.entries(q))if(p.clips[name].bones[bone]){
   const o=out[bone]
   o.position=o.position.map((a,i)=>a+w*v.position[i])
   o.rotation=o.rotation.map((a,i)=>a+w*v.rotation[i])
   o.scale=o.scale.map((a,i)=>a*(1+w*(v.scale[i]-1)))
  }
 }
 for(const o of Object.values(out))o.rotation=o.rotation.map(a=>((a+180)%360+360)%360-180)
 return out
}
function single(p,clip,t){
 const result=Object.fromEntries(p.bones.map(b=>{
  const track=p.clips[clip]?.bones[b.name]
  return [b.name,{position:sample(track?.position,t),rotation:sample(track?.rotation,t),scale:sample(track?.scale,t,1)}]
 }))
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
function boneTransforms(bones,poses){
  const transforms={}
  for(const {name,pivot,parent} of bones){
   const {rotation,position,scale:size}=poses[name]
   const rot=rotation.map((x,i)=>x*(i===1?1:-1)*PI/180)
   const [a,b,c]=rot
   function turn([x,y,z]){
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   transforms[name]=(point,normal=false)=>{
    const v=normal?turn(point):turn(sub(point,pivot).map((v,i)=>v*size[i])).map((n,i)=>n+pivot[i]+position[i])
    return parent?transforms[parent](v,normal):v
   }
  }
  return transforms
}
function camera(w,h,yaw,pitch,span,cy,mode='hero'){
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float64Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=w/span
 const project=p=>[w/2+dot(p,right)*scale,h/2-(dot(p,up)-cy*cos(pitch))*scale,dot(p,view)]
 if(mode!=='icon')for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.55*(((x-w*.48)/w)**2+((y-h*.39)/h)**2)),a=4*(y*w+x)
  buf.set([4+9*q,24+49*q,36+51*q,255],a)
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
  const transforms=boneTransforms(bones,poses)
  for(const {name,cubes=[]} of bones){
   const transform=transforms[name]
   for(const cube of cubes){
   const [W,H,D]=cube.size,[u,v]=cube.uv
   const local=cube.rotation?.map((v,i)=>v*(i===1?1:-1)*PI/180)
   function orient([x,y,z]){
    const [a,b,c]=local
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   const vertex=corner=>{
    const v=corner.map((k,i)=>k*(cube.size[i]/2+(cube.inflate??0)))
    const point=world(transform((local?orient(v):v).map((n,i)=>n+cube.origin[i]+cube.size[i]/2)))
    const screen=project(point)
    if(audit){
     const [x,y,z]=point
     if(Math.abs(x)>=64||Math.abs(y-16)>=56||Math.abs(z)>=64)throw Error(p.id+' outside geometry bounds')
     p.edge=Math.min(p.edge,screen[0],screen[1],w-screen[0],h-screen[1])
    }
    return screen
   }
  if(audit){
   for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1])vertex([a,b,c])
   continue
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

  if(!audit&&mode==='hero'&&p.clips?.[clip]&&(p.kart||p.clips[clip].particle_effects)){
   const locators=Object.fromEntries(bones.flatMap(bone=>Object.entries(bone.locators??{}).map(([name,point])=>[name,[bone.name,point]])))
   const births=new Map()
   const origin=(name,birth)=>{
    const locator=locators[name];if(!locator)return null
    if(!births.has(birth))births.set(birth,boneTransforms(bones,pose(p,clip,birth)))
    const tf=births.get(birth)[locator[0]]
    return [tf(locator[1]),tf([0,0,1],true),tf([1,0,0],true),tf([0,1,0],true)]
   }
   const animation=p.clips[clip]
   const items=[...previewThrust(animation.particle_effects,t,origin),
    ...previewStock(animation.particle_effects,t,origin,animation.loop===true?animation.animation_length:0)]
   if(p.kart&&previews[clip]?.base){
    const base=p.clips[previews[clip].base],phase=t%base.animation_length
    items.push(...previewStock(base.particle_effects,phase,(name,birth)=>origin(name,Math.max(0,t-phase+birth)),base.animation_length))
   }
   if(p.kart&&/^drift_(left|right)$/.test(clip)){
    items.push(...previewStock(p.clips.drift_sparks.particle_effects,t,origin))
   }
   if(clip==='drift_sparks'&&p.kart){
    const base=p.clips.drive,phase=t%base.animation_length
    items.push(...previewStock(base.particle_effects,phase,origin,base.animation_length))
   }
   const sprites=items.map(({xyz,forward,...rest})=>{
    const at=project(world(xyz)),tip=project(world(xyz.map((c,j)=>c+forward[j]*2)))
    const dx=tip[0]-at[0],dy=tip[1]-at[1],length=Math.hypot(dx,dy)||1
    return {...rest,at,axis:rest.screenFacing?[1,0]:[dx/length,dy/length]}
   }).sort((a,b)=>a.at[2]-b.at[2])
   for(const {at:[sx,sy,z],axis:[vx,vy],rgb,alpha,radius,stretch,spark,stock,frame} of sprites){
    const r=Math.max(1.2,radius*scale*factor),extent=r*stretch
    for(let y=Math.max(0,Math.floor(sy-extent));y<Math.min(h,Math.ceil(sy+extent));y++)for(let x=Math.max(0,Math.floor(sx-extent));x<Math.min(w,Math.ceil(sx+extent));x++){
     const i=y*w+x;if(z<zbuf[i])continue
     const dx=x+.5-sx,dy=y+.5-sy
     const u=.5+(dx*vx+dy*vy)/(2*extent),v=.5+(-dx*vy+dy*vx)/(2*r)
     const blend=alpha*(stock?stockAlpha(stock,u,v,frame):thrustAlpha(u,v,spark))
     for(let c=0;c<3;c++)buf[4*i+c]=Math.round(buf[4*i+c]*(1-blend)+rgb[c]*blend)
    }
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
const margin=p=>p.action==='unlock'?1.19:1.12
if(audit){
 for(const p of members){
  p.edge=Infinity
  for(const [,a,e] of views)camera(100,100,a,e,p.span,p.center).place(p,'',0)
  const {yaw,pitch}=p.film??p,c=camera(100,100,yaw,pitch,p.span*margin(p),p.center)
  let worst=''
  for(const [clip,track] of Object.entries(p.clips)){
   const before=p.edge
   for(let i=0;i<=track.animation_length*20;i++)c.place(p,clip,i/20)
   if(p.edge<before)worst=clip
  }
  console.log(p.id,'minimum camera clearance',p.edge.toFixed(2)+'%',p.edge<0?'in '+worst:'')
  if(p.edge<0)process.exitCode=1
 }
 process.exit()
}
const sceneOnly=process.argv.includes('--scene')
const selected=members.filter(p=>!sceneOnly&&(!process.argv.includes('--only')||process.argv.includes(p.id)))
const reelsOnly=process.argv.includes('--reels-only')
if(wanted('scene')&&(sceneOnly||!reelsOnly&&!process.argv.includes('--only')))
 save('previews/brinebound',renderScene(camera,products))
for(const p of selected){
 const {yaw,pitch}=p
 if(p.item){
  if(!reelsOnly&&(wanted('stills',p.id)||wanted('hold',p.id)))item(p)
  continue
 }
 if(reelsOnly||!wanted('stills',p.id))continue
 for(const [label,a,e] of views)save(p.out+label,render(p,480,a,e))
 save(p.out+'3d',render(p,720,yaw,pitch,p.action==='reveal'?'reveal':'idle',p.action==='reveal'?.8:0))
 const tex=pngFromModel(p)
 save(p.out+'texture',enlarge(tex,Math.max(2,Math.floor(768/tex.width))))
 const icon=render(p,32,yaw*.6,pitch,'',0,'icon')
 save(p.dir+p.id,icon)
 save(p.out+'icon',enlarge(icon,10))
}
// Hold previews pose grip_root as the attachable does and draw a plain arm around the grip point.
// The arm hangs along +y from the fist, as the hand slot bone does before the player arm swings.
function item(p){
 const {yaw,pitch,grip,hold}=p
 for(const [label,a,e] of views)save(p.out+label,render(p,480,a,e))
 save(p.out+'3d',render(p,720,yaw,pitch))
 save(p.out+'texture',enlarge(p.tex,Math.max(2,Math.floor(768/p.tex.width))))
 for(const [view,[a,e]] of Object.entries({third:[1.05,.28],first:[PI+.55,.62]})){
  const {position,rotation}=hold[view]
  const rig={...p,reelPose:{grip_root:{position,rotation,scale:[1,1,1]},model:{position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}}}
  // Frame the fist and the posed item together.
  const pts=p.bones[1].cubes.flatMap(c=>[c.origin,c.origin.map((v,i)=>v+c.size[i])])
  const mid=[0,1,2].map(i=>(Math.min(...pts.map(q=>q[i]))+Math.max(...pts.map(q=>q[i])))/2)
  const held=orient(rotation,mid.map((v,i)=>v-grip[i])).map((v,i)=>v+grip[i]+position[i])
  const center=held.map((v,i)=>(v+grip[i]+(i===1?4:0))/2),shift=[-center[0],0,-center[2]]
  const c=camera(480,480,a,e,32,center[1])
  const fist={...arm,reelPose:{arm:{position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}}}
  c.place(fist,'',0,grip.map((v,i)=>v+shift[i]))
  c.place(rig,'',0,shift)
  save(p.out+'hold-'+view,c.im)
 }
}
function pngFromModel(p){
 return PNG.sync.read(Buffer.from(read(p.dir+p.id+'.bbmodel').textures[0].source.split(',')[1],'base64'))
}
fs.mkdirSync('previews',{recursive:true})
function animateGif(file,count,get){
 if(!wanted(file+'.gif'))return
 const gif=gifenc.GIFEncoder()
 for(let f=0;f<count;f++){
  const im=get(f/20)
  const palette=gifenc.quantize(im.data,240)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish();saveChanged(file+'.gif',gif.bytes())
}
if(!process.argv.includes('--still'))for(const p of selected.filter(p=>p.mob)){
 // Karts pose for stills from the front and are filmed from behind, where the booster and the exhaust are.
 const {yaw,pitch}=p.film??p
 const draw=(key,t,rig)=>render(rig,352,yaw,pitch,key,t,'hero',margin(p))
 renderReel(gifenc,p.out+'all.gif',p.clips,(key,t)=>pose(p,key,t),
   (reelPose,key,t)=>draw(key,t,{...p,reelPose}))
 if(!reelsOnly)for(const [key,clip] of Object.entries(p.clips))
  animateGif(p.out+key,Math.round(clip.animation_length*20),t=>p.kart&&['boost','nitro'].includes(key)?render(p,352,2.12,pitch,key,t,'hero',1.36):draw(key,t,p))
}
function saveChanged(file,data){
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(data))fs.writeFileSync(file,data)
}
