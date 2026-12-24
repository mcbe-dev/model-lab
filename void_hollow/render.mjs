import {portalPreview} from './portal-preview.mjs'
import {wanted} from '../_build/select.mjs'
import {particleRenderer} from './particle-preview.mjs'
import {radians} from '../_build/sides.mjs'
import {speed,spin} from './rotor.mjs'
import {spinPose,turnAt} from './machines.mjs'
import {mul,apply,linear,boneMatrices,cubeMatrix} from './rig.mjs'
import {shadePixel,editorArt} from './material.mjs'
import {stage,levels,lighting} from './eyes.mjs'
import {renderReel} from '../_motion/reel.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {products} from './models.mjs'
import {items} from './blocks.mjs'
import {models} from './held.mjs'
process.chdir(import.meta.dirname)
const {sin,cos,PI}=Math
const read=f=>JSON.parse(fs.readFileSync(f)),png=f=>PNG.sync.read(fs.readFileSync(f))
const save=(f,im)=>saveChanged(f+'.png',PNG.sync.write(im))
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
function sample(track,t,v=0){
 if(Array.isArray(track))return track.slice()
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
 if(mob)p.portal=portalPreview(dir,id,p.bones)
 if(mob)p.energy=levels.map((_,i)=>i?png(dir+"RP/textures/entity/"+id+(i>5?"_light":"_fade")+i+".png"):p.tex)
 p.clips=mob?Object.fromEntries(Object.entries(read(dir+'RP/animations/'+id+'.animation.json').animations).map(([name,v])=>[name.split('.').pop(),v])):{}
 if(mob)p.drawParticles=particleRenderer(dir,id,p.bones,p.clips,(a,t)=>pose(p,a,t),p.young,p.nested)
 p.out=dir+'previews/'+id+'-'
 fs.mkdirSync(dir+'previews',{recursive:true})
}
function pose(p,clip,t){
 const result=Object.fromEntries(p.bones.map(b=>{
  const track=p.clips[clip]?.bones[b.name]
  return [b.name,{position:sample(track?.position,t),rotation:sample(track?.rotation,t),scale:sample(track?.scale,t,b.name==='portal'||b.name.startsWith('bolt_')||b.name.startsWith('fx_')?0:1)}]
 }))
 if(p.machine)return spinPose(p,result,clip,t)
 return p.id==='eclipse_engine'?spin(result,(speed[clip]??0)*t):result
}
function enlarge(src,n){
 const im=new PNG({width:src.width*n,height:src.height*n})
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){
  const c=src.data.readUInt32BE(4*(Math.floor(y/n)*src.width+Math.floor(x/n)))
  im.data.writeUInt32BE((c&255)?c:((x>>4^y>>4)&1?0xaca6caff:0xbcb7d6ff),4*(y*im.width+x))
 }
 return im
}
function camera(w,h,yaw,pitch,span,cy,mode='hero'){
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float32Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,sin(yaw)],up=[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]
 const scale=w/span
 const project=p=>[w/2+dot(p,right)*scale,h/2-(dot(p,up)-cy*cos(pitch))*scale,dot(p,view)]
 if(mode!=='icon')for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.55*(((x-w*.48)/w)**2+((y-h*.39)/h)**2)),a=4*(y*w+x)
  if(mode==='night'){buf.set([8+q*22,7+q*19,20+q*35,255],a);continue}
  const m=mode==='scene',fade=y/h
  buf[a]=m?13+fade*73+q*19:60+103*q;buf[a+1]=m?10+fade*26+q*8:61+96*q;buf[a+2]=m?33+fade*80+q*36:94+103*q;buf[a+3]=255
 }
 function shade(x,y,rx,ry,strength,tint){
  for(let j=Math.max(0,Math.floor(y-ry));j<Math.min(h,y+ry);j++)for(let i=Math.max(0,Math.floor(x-rx));i<Math.min(w,x+rx);i++){
   const v=Math.max(0,1-((i-x)/rx)**2-((j-y)/ry)**2)**2*strength
   for(let c=0;c<3;c++){const k=(j*w+i)*4+c;buf[k]=Math.round(buf[k]*(1-v)+tint[c]*v)}
  }
 }
 function place(p,clip,t,offset=[0,0,0],factor=1,turnY=0){
  const mask=p.portal?.(clip,t)
  const {bones}=p,tex=p.energy?p.energy[lighting(p.id,clip,t,p.clips)]:p.tex,poses=p.reelPose??pose(p,clip,t)
  const world=([x,y,z])=>[(x*cos(turnY)+z*sin(turnY))*factor+offset[0],y*factor+offset[1],(z*cos(turnY)-x*sin(turnY))*factor+offset[2]]
  // Nested rigs follow the whole parent chain. The other rigs keep a single level.
  const mats=p.nested&&boneMatrices(bones,poses)
  for(const {name,pivot:own,parent,cubes} of bones)for(const cube of cubes){
   const m=mats&&mul(mats[name],cubeMatrix(cube))
   if(m&&Math.hypot(m[0],m[4],m[8])<.001)continue
   const vane=parent==='rotor'||!!(parent&&p.machine?.spin[name])
   const pivot=parent?bones.find(b=>b.name===parent).pivot:own
   const dz=parent&&!vane?poses[name].position[2]:0
   const {position:pos,scale:[s],rotation}=poses[parent??name],rot=radians(rotation)
   if(!m&&s<.001)continue
   const [a,b,c]=rot,[W,H,D]=cube.size,[u,v]=cube.uv
   function turn([x,y,z]){
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   // Cubes turn around their own centers before the animated bone transform.
   const local=cube.rotation&&radians(cube.rotation)
   function orient([x,y,z]){
    const [a,b,c]=local
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   const center=pivot.map((k,i)=>k+pos[i])
   const child=poses[name]
   // A nested spinning bone turns its cubes, and their face normals, about its own pivot.
   const twist=([x,y,z])=>{
    const [a,b,c]=radians(child.rotation)
    const Y=y*cos(a)-z*sin(a),Z=y*sin(a)+z*cos(a),X=x*cos(b)+Z*sin(b)
    return [X*cos(c)-Y*sin(c),X*sin(c)+Y*cos(c),Z*cos(b)-x*sin(b)]
   }
   const warp=point=>{
    if(!vane)return point
    return twist(point.map((v,i)=>v+pivot[i]-own[i])).map((v,i)=>v+own[i]-pivot[i]+child.position[i])
   }
   const vertex=p=>m?project(world(apply(m,p.map((k,i)=>cube.origin[i]+cube.size[i]*(1+k)/2+(cube.inflate||0)*k)))):local?project(world(turn(warp(orient(p.map((k,i)=>k*(cube.size[i]/2+(cube.inflate||0)))).map((v,i)=>s*(v+cube.pivot[i]-pivot[i])))).map((v,i)=>v+center[i]))):project(world(turn(warp(p.map((k,i)=>s*(cube.origin[i]-pivot[i]+(i===2?dz:0)+cube.size[i]*(1+k)/2+(cube.inflate||0)*k)))).map((k,i)=>center[i]+k)))

  const faces=[
   [[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],
   [[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],
   [[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],4,0]]
  for(const [normal,horiz,vert,col,row] of faces){
   const facing=m?linear(m,normal):local?orient(normal):normal
   const normalWorld=sub(world(m?facing.map(x=>x/Math.hypot(...facing)):turn(vane?twist(facing):facing)),offset).map(x=>x/factor)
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
    const k=4*((v+D*row+Math.floor(j*(row?H:D)))*tex.width+u+[0,D,D+W,2*D+W,D+W][col]+Math.floor(i*(row&&col%2===0?D:W)))
    if(!tex.data[k+3])continue
    zbuf[idx]=z
    const light=p.mob?shadePixel(tex.data[k+3],lighting,mode==='night'):
     tex.data[k]>130&&tex.data[k+2]>150?Math.max(1,lighting):lighting
    buf[idx*4+3]=255;for(let ch=0;ch<3;ch++)buf[idx*4+ch]=Math.min(255,Math.round(tex.data[k+ch]*light))
   }
  }
 }
  if(p.drawParticles&&mode!=='icon')p.drawParticles(clip,t,poses,point=>project(world(point)),scale*factor,im,zbuf)
 }
 return {im,place,shade,project,scale}
}
function render(p,n,yaw,pitch,clip='',t=0,mode='hero',extra=1,offset){
 const c=camera(n,n,yaw,pitch,p.span*extra,p.center,mode)
 if(pitch>0&&pitch<1&&mode==='hero'){
  const [x,y]=c.project(offset??[0,0,0])
  c.shade(x,y,n*.41,n*.09,p.id==='gloom_moth'?.23:.5,[31,18,58])
 }
 c.place(p,clip,t,offset)
 return c.im
}
const views=[['front',0,0],['back',PI,0],['left',-PI/2,0],['right',PI/2,0],['top',0,PI/2],['bottom',0,-PI/2]]
const reelsOnly=process.argv.includes('--reels-only')
for(const p of products){
 const yaw=p.id==='gloom_moth'?.2:p.id==='rift_wyrm'?.64:p.id==='rift_wyrmling'?.72:(p.family??p.id)==='eclipse_engine'?.34:.46,pitch=p.id==='rift_skitter'?.39:p.id==='gloom_moth'?.12:p.id==='rift_wyrm'?.12:.26
 p.yaw=yaw;p.pitch=pitch
 if(!wanted('stills',p.id)||reelsOnly||process.env.HOLLOW_RIG&&!process.env.HOLLOW_RIG.split(',').includes(p.id))continue
 for(const [label,a,e] of views)save(p.out+label,render(p,480,a,e))
 const hero=render(p,p.adult?1080:720,yaw,pitch,'idle',p.id==='gloom_moth'?.28:p.id==='rift_wyrm'?.55:0)
 save(p.out+'3d',hero)
 if(p.mob)save(p.out+'night',render(p,p.adult?1080:720,yaw,pitch,'idle',p.id==='gloom_moth'?.28:p.id==='rift_wyrm'?.55:0,'night'))
 const tex=enlarge(editorArt(p.tex),p.boss?2:Math.max(1,768/p.tex.width|0))
 save(p.out+'texture',tex)
 // A rig file may bring its own icon view: [center,turn,tilt,span].
 const iconView=p.rig?.icon??{
  rift_wyrm:[60,0,0,240],eclipse_engine:[62,0,0,132],
  duskcap_bun:[15,0,0,32],lantern_kit:[11,.42,.18,34],
  shardback:[10,.36,.24,32],starfin:[14,.67,.22,46],moon_owlet:[15,0,0,34]
 }[p.id]
 const [center,turn,tilt,span]=iconView??[p.center,.16,.14,p.span*1.03]
 const icon=render({...p,center},32,turn,tilt,'',0,'icon',span/p.span)
 if(p.adult){
  // Preserve thin horn tips and emissive inlays at inventory resolution.
  const large=render({...p,center},160,turn,tilt,'',0,'icon',span/p.span)
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){
   const pixels=[]
   for(let dy=0;dy<5;dy++)for(let dx=0;dx<5;dx++){
    const i=4*((5*y+dy)*160+5*x+dx)
    if(large.data[i+3])pixels.push(large.data.readUInt32BE(i))
   }
   if(pixels.length>=5){
    pixels.sort((a,b)=>a-b)
    icon.data.writeUInt32BE(pixels[Math.floor(pixels.length*.74)],4*(32*y+x))
   }
  }
 }
 save(p.dir+p.id,icon)
 const big=enlarge(icon,12)
 save(p.out+'icon',big)
}
// Held items: a three-quarter render, six views, the texture and both hold poses.
// The hold previews apply only the attachable's grip rotation, before the arm transform.
for(const {id} of items){
 if(!wanted('stills',id)||reelsOnly||process.env.HOLLOW_RIG&&!process.env.HOLLOW_RIG.split(',').includes(id))continue
 const dir=id+'/',out=dir+'previews/'+id+'-',{span,center}=models[id]()
 const bones=read(dir+'RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0].bones.map(b=>({cubes:[],...b}))
 const p={id,bones,tex:png(dir+'RP/textures/entity/'+id+'.png'),clips:{},span,center}
 for(const [label,a,e] of views)save(out+label,render(p,480,a,e))
 save(out+'3d',render(p,720,.46,.26))
 // Enlarge only the used corner of the 64×64 sheet, rounded up to whole 8-texel tiles.
 let used=[8,8]
 for(let y=0;y<p.tex.height;y++)for(let x=0;x<p.tex.width;x++)if(p.tex.data[4*(y*p.tex.width+x)+3])used=[Math.max(used[0],8*Math.ceil((x+1)/8)),Math.max(used[1],8*Math.ceil((y+1)/8))]
 const crop=new PNG({width:used[0],height:used[1]})
 PNG.bitblt(p.tex,crop,0,0,used[0],used[1],0,0)
 save(out+'texture',enlarge(crop,Math.floor(768/Math.max(...used))))
 const hold=read(dir+'RP/animations/'+id+'.animation.json').animations['animation.modelling.'+id+'.hold'].bones.grip_root
 const grip=bones.find(b=>b.name==='grip_root').pivot,still={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
 for(const first of [true,false]){
  const rotation=Object.values(hold.rotation)[0].map(v=>Number(v.split('?')[1].split(':')[first?0:1]))
  const reelPose={grip_root:{...still,rotation},body:still}
  // Turn the prop's middle about the grip as place() does, then frame that point.
  const [a,b,c]=radians(rotation)
  let [x,y,z]=[0,center-grip[1],0]
  ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
  ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
  ;[x,y]=[x*cos(c)-y*sin(c),x*sin(c)+y*cos(c)]
  // First person looks past the grip from behind the player. Third person looks from the side to show the forward tilt.
  save(out+'hold-'+(first?'first':'third'),render({...p,reelPose,center:grip[1]},480,first?PI+.42:1.15,first?.32:.22,'',0,'held',1,[-x,-y,-z]))
 }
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
if(!process.argv.includes('--still')){
 for(const p of products.filter(p=>p.mob&&(!process.env.HOLLOW_RIG||process.env.HOLLOW_RIG.split(',').includes(p.id)))){
  let phase=0,phases
  renderReel(gifenc,p.out+'all.gif',p.clips,(key,t)=>pose(p,key,t),
   (reelPose,key,t,index)=>{
    if(index!==undefined&&p.id==='eclipse_engine'){
     if(!['summon','death'].includes(key))spin(reelPose,phase%90)
     phase+=speed[key]/20
    }
    if(index!==undefined&&p.machine){
     phases??=Object.fromEntries(Object.keys(p.machine.spin).map(k=>[k,0]))
     if(!['summon','death'].includes(key))spinPose(p,reelPose,key,phases)
     // A part keeps the angle it has reached and only adds the turn of this frame.
     for(const part in phases)phases[part]+=key==='hit'?0:turnAt(p,part,key,t+.05)-turnAt(p,part,key,t)
    }
    return render({...p,reelPose},384,.45,.32,key,t,'hero',Math.max(1.4,...Object.values(p.rig?.frame??{})),[0,0,p.span*.10])
   })
  if(reelsOnly)continue
  for(const [action,clip] of Object.entries(p.clips)){
   if(process.argv.includes('--eyes-only')&&!(p.id==='eclipse_engine'&&action==='fly')&&!['idle','summon','death','attack','ranged','hit'].includes(action))continue
   if(process.argv.includes('--death-only')&&action!=='death')continue
   if(process.argv.includes('--casts-only')&&action!=='ranged'&&!(p.boss&&action==='attack'))continue
   if(action==='death'||action==='summon'){
    animateGif(p.out+action,Math.round(clip.animation_length*20),t=>render(p,448,p.yaw,.42,action,t,'hero',1.35))
    continue
   }
   if(action==='ranged'||p.boss&&action==='attack'){
    animateGif(p.out+action,Math.round(clip.animation_length*20),t=>render(p,512,.86,.26,action,t,'hero',1.72,[0,0,p.span*.36]))
    continue
   }
   // A rig file may widen the frame of a clip that reaches far: frame:{attack:1.6}.
   const extra=p.rig?.frame?.[action]??(action==='idle'?1:action==='hit'?1.09:1.27)
   animateGif(p.out+action,Math.round(clip.animation_length*20),t=>render(p,384,p.yaw,p.pitch,action,t,'hero',extra))
  }
 }
}

function diorama(){
 const cam=camera(1440,1580,.19,.38,166,54,'scene')
 const {im,place,project,shade}=cam
 const [bug,moth,giant,crystals,cap,altar]=products
 let seed=73
 const rnd=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 shade(765,427,1110,490,.59,[86,91,180])
 shade(1100,344,600,300,.42,[232,75,212])
 shade(392,396,440,400,.52,[53,158,209])
 for(let i=0;i<520;i++){
  const x=Math.floor(rnd()*1440),y=Math.floor(rnd()*1080),size=i%23===0?3:1
  shade(x,y,5*size,5*size,.3,[190,79,241])
  for(let j=-size;j<=size;j++){
   if(x+j>=0&&x+j<1440)im.data.writeUInt32BE(i%7?0x875aa7ff:0xeecaffff,4*(1440*y+x+j))
   if(y+j>=0&&y+j<1080)im.data.writeUInt32BE(0xab71e6ff,4*(1440*(y+j)+x))
  }
 }
 // Basalt columns reuse the same stone ramps as the creatures.
 const ground=new PNG({width:128,height:64})
 const colors=[0x17132aff,0x211932ff,0x2b2141ff,0x342c50ff,0x413860ff,0x63528bff]
 for(let v=0;v<64;v++)for(let u=0;u<128;u++){
  const t=v<10,shard=Math.floor(u/10),stripe=(u%10===0||u%10===9)
  let idx=t?((u%10===0||v===0)?5:(u%10===9||v===9)?2:rnd()>.83?4:3):stripe?0:rnd()>.9?2:1
  if(!t&&v===10)idx=4
  if(t&&idx===5)idx=4
  const color=!t&&v>12&&v<18&&shard%3===1&&u%10===5?0x9c39c5ff:colors[idx]
  ground.data.writeUInt32BE(color,4*(v*128+u))
 }
 const columns=[]
 for(let x=-6;x<=6;x++)for(let z=-5;z<=5;z++){
  const r=(x/6.9)**2+(z/5.7)**2
  if(r>1.02+rnd()*.05)continue
  let top=r>.79?-Math.floor(rnd()*7):0
  if(z>=3&&Math.abs(x)>=3)top=Math.floor(5+rnd()*29)
  if(z>=2&&x===-5)top=15
  const h=top+Math.floor(8+(1-r)*13+rnd()*5)
  columns.push({origin:[x*10-5,top-h,z*10-5],size:[10,h,10],uv:[0,0]})
 }
 place({bones:[{name:'floor',pivot:[0,0,0],cubes:columns}],clips:{},tex:ground},'',0)
 const add=(p,x,y,z,size,turn=0,t=0)=>{
  const [a,b]=project([x,y,z])
  if(p!==moth)shade(a,b,cam.scale*p.span*size*.45,cam.scale*p.span*size*.14,.65,[16,8,29])
  place(p,'idle',t,[x,y,z],size,turn)
 }
 for(const [x,z,n] of [[-42,27,.67],[30,29,.92],[51,19,.85],[-54,-5,.66],[53,-9,.73],[-50,-26,.55],[51,-20,.56],[0,29,1.12]]){
  const top=columns.find(q=>q.origin[0]===Math.round(x/10)*10-5&&q.origin[2]===Math.round(z/10)*10-5)
  add(crystals,x,top?top.origin[1]+top.size[1]:0,z,n,rnd()-.5)
 }
 add(crystals,-58,0,3,.68,-.2)
 add(altar,38,0,1,1.29,.48)
 add(cap,-38,0,-5,1.22,-.33)
 add(cap,-46,0,-18,.73,.22)
 add(cap,20,0,17,.67,-.3)
 add(cap,44,0,-21,.72,.15)
 add(cap,-33,0,-37,.42,-.4)
 add(giant,4,0,9,1.14,-.12,.25)
 add(bug,4,0,-29,.88,-.32,.15)
 add(moth,-38,38,2,.85,-.19,.34)
 const [bun,kit,shell,whale,owl]=products.slice(6)
 add(bun,-22,0,-32,.79,-.28)
 add(kit,24,0,-34,.84,.12)
 add(shell,42,0,-27,.73,.3)
 place(whale,'idle',.3,[0,55,4],.92,.57)
 place(owl,'idle',.1,[-57,21,-6],.76,-.32)
 const watcher={mob:true,
  bones:read('./void_watcher/RP/models/entity/void_watcher.geo.json')['minecraft:geometry'][0].bones,
  tex:png('./void_watcher/RP/textures/entity/void_watcher.png'),
  clips:{idle:Object.values(read('./void_watcher/RP/animations/void_watcher.animation.json').animations)[0]}
 }
 place(watcher,'idle',.45,[37,42,9],.84,.42)
 for(let i=0;i<23;i++){
  const a=rnd()*2*PI,r=137+rnd()*60
  const [x,y]=project([37,56,9])
  const u=x+cos(a)*r,v=y+sin(a)*r*.72
  shade(u,v,14,14,.46,[238,39,252])
  shade(u,v,4,6,.9,[255,138,252])
 }
 for(const [x,y,z] of [[-35,17,-9],[48,13,-11],[0,10,28],[20,9,-36],[-23,8,-30],[35,18,19]]){
  const [a,b]=project([x,y,z]);shade(a,b,125,105,.14,[246,85,255])
 }
 const [wyrm,engine]=products.slice(-2)
 place(wyrm,'idle',.36,[-39,88,10],.39,.43)
 place(engine,'idle',0,[42,82,16],.44,-.41)
 const [wyrmling,seedling]=products.slice(-4,-2)
 place(wyrmling,'idle',.3,[-18,73,4],.13,.34)
 place(seedling,'idle',0,[14,80,8],.15,-.24)
 save('previews/void_hollow',im)
}
if(wanted('scene')&&!reelsOnly&&!process.env.HOLLOW_RIG)diorama()

function saveChanged(file,data){
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(data))fs.writeFileSync(file,data)
}
