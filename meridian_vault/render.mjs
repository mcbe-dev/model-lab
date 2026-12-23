import {radians} from '../_build/sides.mjs'
import {wanted} from '../_build/select.mjs'
import {spells,emitSpell,shapes} from './spells.mjs'
import {effects} from './combat.mjs'
import {hover} from './motion.mjs'
import {rotors,angle,rate,turned} from './rotor.mjs'
import {flames} from './fire.mjs'
import {paint} from './paint.mjs'
import {renderReel} from '../_motion/reel.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {products} from './models.mjs'
import {blocks} from './blocks.mjs'
import {items} from './items.mjs'
import {clips as kartClips,wheelTurn,reference} from './karts.mjs'
import {previewThrust,thrustAlpha} from './kart-thrust.mjs'
import {previewTires} from './tire-preview.mjs'
import {poseSpins,reelSpins} from './spin.mjs'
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
 if(spells[id]){
  p.fx={};p.sheets={}
  for(const [alias,{art}] of Object.entries(effects(id))){
   const fx=read(dir+'RP/particles/'+id+'_'+alias+'.particle.json').particle_effect
   const tex=p.sheets[art]??=png(dir+'RP/'+fx.description.basic_render_parameters.texture+'.png')
   const {size,uv}=fx.components['minecraft:particle_appearance_billboard']
   p.fx[alias]={tex,size:32*size[0],height:32*size[1],fps:uv.flipbook.frames_per_second}
  }
 }
 if(id==='vigil_cantor'){
  const atlas=pngFromModel(p)
  p.fire=flames.slice(0,2).map(({alias})=>{
   const im=new PNG({width:288,height:24})
   for(let i=0;i<12;i++){
    const {uv:[u,v],uv_size:[,dy]}=p.bones.find(b=>b.name===alias+'_frame_'+i).cubes[0].uv.north
    for(let y=0;y<24;y++)PNG.bitblt(atlas,im,u,dy<0?v-y-1:v+y,24,1,i*24,y)
   }
   return im
  })
  p.bones=p.bones.filter(b=>!b.name.includes('_frame_'))
 }
 p.out=dir+'previews/'+id+'-'
 fs.mkdirSync(dir+'previews',{recursive:true})
}
// Racers: a layer clip previews on top of the forward drive, wheels follow the clip's wheel speed and
// whole turns of the body wrap so the reel blends the short way.
const kartKind=key=>kartClips.find(c=>c.key===key)?.kind
function racePose(p,clip,t,turn){
 const kind=kartKind(clip),layered=kind==='layer'||kind==='drift'
 const result=plain(p,clip,t)
 if(layered){
  const under=plain(p,'walk',t%2)
  for(const [name,b] of Object.entries(result)){
   const u=under[name]
   b.rotation=b.rotation.map((v,i)=>v+u.rotation[i])
   b.position=b.position.map((v,i)=>v+u.position[i])
   b.scale=b.scale.map((v,i)=>v*u.scale[i])
  }
 }
 const angle=turn??wheelTurn(layered?'walk':clip,layered?t%2:t)
 for(const w of p.kart.wheels){
  const track=p.clips[clip]?.bones[w.bone]?.rotation
  const z=track?sample(Object.fromEntries(Object.entries(track).map(([k,v])=>[k,[0,0,+v[2]||0]])),t)[2]:0
  result[w.bone].rotation=[angle*reference/w.r,0,z]
 }
 result.heart.rotation=result.heart.rotation.map(v=>((v%360)+540)%360-180)
 return result
}
// A racer layer turns its parts at the speed of the drive clip below it.
function spinClip(p,clip,t){
 const under=p.kart&&['layer','drift'].includes(kartKind(clip))
 return under?['walk',t%2,true]:[clip,t,p.clips[clip].loop===true]
}
function pose(p,clip,t,turn){
 const at=p.kart&&clip?racePose(p,clip,t,turn):plain(p,clip,t)
 return p.spins&&clip?poseSpins(p,at,...spinClip(p,clip,t)):at
}
function plain(p,clip,t){
 const result=Object.fromEntries(p.bones.map(b=>{
  const track=p.clips[clip]?.bones[b.name]
  if(b.name==='glass'&&p.id==='aeon_spindle'){
   const a=clip==='invert'?Math.min(t/1.6,1)*2*PI:0
   return [b.name,{position:[0,0,0],rotation:[180*(sin(a)-a)/(2*PI),0,0],scale:[1,1,1]}]
  }
  if(track?.relative_to)return [b.name,{position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}]
  if(b.name==='staff'&&track&&clip!=='death'&&!spells[p.id].some(s=>s.key===clip))
   return [b.name,{...hover(clip==='idle'?t*3/3.2:t),scale:[1,1,1]}]
  return [b.name,{position:sample(track?.position,t),rotation:sample(track?.rotation,t),scale:sample(track?.scale??p.clips.idle?.bones[b.name]?.scale,t,1)}]
 }))
 if(rotors[p.id]&&clip){
  const rotor=rotors[p.id]
  result[rotor.bone].rotation=angle(rotor,turned(clip,t))
 }
 // Parts that run on MoLang clocks in the game show their sampled pose here.
 for(const [name,own] of Object.entries(p.custodian?.preview?.(clip||'idle',t)??{}))result[name]={...result[name],...own}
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
  const transforms=boneTransforms(bones,poses)
  for(const {name,cubes} of bones){
   const transform=transforms[name]
   for(const cube of cubes??[]){
   const [W,H,D]=cube.size,[u,v]=cube.uv
   const local=cube.rotation?.map((v,i)=>v*(i===1?1:-1)*PI/180)
   function orient([x,y,z]){
    const [a,b,c]=local
    ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
    ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
    return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
   }
   const vertex=p=>{
    const v=p.map((k,i)=>k*(cube.size[i]/2+(cube.inflate??0)))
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
  const sprites=p.fire?flames.filter(f=>clip!=='death'||t<f.out).map(f=>({...f,point:transforms[f.bone](bones.find(b=>b.name===f.alias).pivot),lift:f.point[1]-bones.find(b=>b.name===f.alias).pivot[1],tex:p.fire[f.alias==='wick'?0:1],frame:Math.floor(t*10+1e-6)%12})):[]
  const spell=spells[p.id]?.find(s=>s.key===clip)
  if(spell){
   function add(effect,age,origin){
    const {tex,size,height,fps}=p.fx[effect]
    const frame=Math.floor(age*fps+1e-6)
    if(frame>=0&&frame<tex.width/tex.height){
     const sprite={frame,tex,size,height,...origin}
     if(!Number.isFinite(sprite.size))throw Error('Missing span for '+effect)
     sprites.push(sprite)
    }
   }
   for(const [time,events] of Object.entries(p.clips[clip].particle_effects)){
    for(const {effect,locator} of events){
     const bone=bones.find(b=>b.locators?.[locator]).name
     add(effect,t-Number(time),{bone,alias:locator})
    }
   }
   const zones=shapes(clip,4)
   for(let tick=0;tick<=Math.round(t*20);tick++)
    emitSpell(spell,zones,tick,(effect,x,z,y,dx,dz,half)=>add(effect,t-tick/20,{dx,dz,...half?{size:32*half}:{},point:[16*x,16*y,-16*z]}))
  }
  for(const sprite of sprites){
   const {bone,alias,point}=sprite
   sprite.center=project(world(point??transforms[bone](bones.find(b=>b.name===bone).locators[alias])))
   if(sprite.lift)sprite.center[1]-=sprite.lift*factor*scale
  }
  for(const {center:[cx,cy,z],size,tex,frame,dx,dz,height} of sprites.sort((a,b)=>a.center[2]-b.center[2])){
   const tile=tex.height
   const side=scale*factor*size
   const axis=dx===undefined?null:[dx,0,-dz]
   const sx=axis?side*dot(axis,right):side,sy=axis?-side*dot(axis,up):0
   const rise=axis?height*scale*factor:side,length=Math.hypot(sx,sy)
   if(length<.01)continue
   const ux=sx/length,uy=sy/length
   const reach=(Math.abs(sx)+rise*Math.abs(uy))/2,bound=(Math.abs(sy)+rise*Math.abs(ux))/2
   for(let y=Math.max(0,Math.floor(cy-bound));y<Math.min(h,cy+bound);y++)
    for(let x=Math.max(0,Math.floor(cx-reach));x<Math.min(w,cx+reach);x++){
     const px=x+.5-cx,py=y+.5-cy,a=(px*ux+py*uy)/length,b=(py*ux-px*uy)/rise
     const u=Math.floor(tile*(.5+a)),v=Math.floor(tile*(.5+b))
     const depth=axis?z+size*a*dot(axis,view):z
     if(u<0||v<0||u>=tile||v>=tile||zbuf[y*w+x]>depth)continue
     const pixel=tex.data.readUInt32BE(4*(v*tex.width+tile*frame+u))
     if(pixel&255)buf.writeUInt32BE(pixel,4*(y*w+x))
    }
  }
  if(p.kart&&mode==='hero'&&p.clips[clip]?.particle_effects){
   const locators=Object.fromEntries(bones.flatMap(bone=>Object.entries(bone.locators??{}).map(([name,point])=>[name,[bone.name,point]])))
   const births=new Map()
   const origin=(name,birth)=>{
    const locator=locators[name];if(!locator)return null
    if(!births.has(birth))births.set(birth,boneTransforms(bones,pose(p,clip,birth)))
    const tf=births.get(birth)[locator[0]]
    return [tf(locator[1]),tf([0,0,1],true),tf([1,0,0],true),tf([0,1,0],true)]
   }
   const events=p.clips[clip].particle_effects
   const sprites=[...previewThrust(events,t,origin),...previewTires(events,t,(name,birth)=>origin(name,birth)[0])].map(({xyz,forward,...rest})=>{
    const at=project(world(xyz)),tip=project(world(xyz.map((c,j)=>c+forward[j]*2)))
    const dx=tip[0]-at[0],dy=tip[1]-at[1],length=Math.hypot(dx,dy)||1
    return {...rest,at,axis:[dx/length,dy/length]}
   }).sort((a,b)=>a.at[2]-b.at[2])
   for(const {at:[sx,sy,z],axis:[vx,vy],rgb,alpha,radius,stretch,spark,mask} of sprites){
    const r=Math.max(1.2,radius*scale*factor),extent=r*stretch
    for(let y=Math.max(0,Math.floor(sy-extent));y<Math.min(h,Math.ceil(sy+extent));y++)for(let x=Math.max(0,Math.floor(sx-extent));x<Math.min(w,Math.ceil(sx+extent));x++){
     const i=y*w+x;if(z<zbuf[i])continue
     const dx=x+.5-sx,dy=y+.5-sy
     const u=.5+(dx*vx+dy*vy)/(2*extent),v=.5+(-dx*vy+dy*vx)/(2*r)
     const blend=alpha*(mask?mask(u,v):thrustAlpha(u,v,spark))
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
const reelsOnly=process.argv.includes('--reels-only'),itemOnly=process.argv.includes('--items'),blockOnly=itemOnly||process.argv.includes('--blocks')
for(const p of blockOnly?[]:products){
 const {yaw,pitch}=p
 if(process.argv.includes('--watch')&&products.indexOf(p)<6)continue
 if(process.argv.includes('--combat')&&!p.fx)continue
 if(process.argv.includes('--fire')&&!p.fire)continue
 if(process.argv.includes('--rotors')&&!rotors[p.id])continue
 if(reelsOnly||!wanted('stills',p.id)||process.argv.includes('--scene'))continue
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
 if(!wanted(file+'.gif'))return
 const gif=gifenc.GIFEncoder()
 for(let f=0;f<count;f++){
  const im=get(f/20)
  const palette=gifenc.quantize(im.data,240)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish();saveChanged(file+'.gif',gif.bytes())
}
if(!blockOnly&&!process.argv.includes('--scene')&&!process.argv.includes('--still'))for(const p of products){
 if(process.argv.includes('--watch')&&products.indexOf(p)<6)continue
 if(process.argv.includes('--combat')&&!p.fx)continue
 if(process.argv.includes('--fire')&&!p.fire)continue
 if(process.argv.includes('--rotors')&&!rotors[p.id])continue
 if(!reelsOnly&&p.fx)for(const [art,tex] of Object.entries(p.sheets)){
  const n=tex.height
  animateGif(p.out+'fx-'+art,tex.width/n,t=>{
   const frame=new PNG({width:n,height:n})
   PNG.bitblt(tex,frame,n*Math.round(t*20),0,n,n,0,0)
   return enlarge(frame,Math.floor(192/n))
  })
 }
 const draw=(key,t,rig)=>render(rig,352,p.yaw,p.pitch,key,t,'hero',1.13)
 // Racer clips that happen behind the seat (booster, drift sparks, smoke) use a rear three-quarter view.
 const behind=new Set(['start','drift_left','drift_right','boost','nitro','slip','item','finish'])
 function focused(key,t){
  if(p.kart&&behind.has(key))return render(p,352,p.yaw+1.75,p.pitch+.08,key,t,'hero',p.clips[key]?.particle_effects?1.42:1.13)
  if(!spells[p.id]?.some(s=>s.key===key))return draw(key,t,p)
  const span={pulse:118,lance:155,trident:253,cross:185,stasis:122,echo:105}[key]
  const c=camera(432,432,key==='trident'?.69:.48,.52,span,14)
  c.place(p,key,t,[0,0,key==='pulse'?0:span*.29])
  return c.im
 }
 let phase=0,inverted=false,wheels=0
 const spinReel=p.spins&&reelSpins(p)
 renderReel(gifenc,p.out+'all.gif',p.clips,(key,t)=>pose(p,key,t),
  (reelPose,key,t,index)=>{
   if(index!==undefined&&p.id==='aeon_spindle'){
    if(key==='invert')inverted=true
    else if(inverted){
     reelPose.glass.rotation=[180,0,0]
     for(const [name,own] of Object.entries(p.custodian.preview('turned',0)))reelPose[name]={...reelPose[name],...own}
    }
   }
   if(p.kart&&index!==undefined){
    reelPose=Object.assign(reelPose,Object.fromEntries(p.kart.wheels.map(w=>[w.bone,{...reelPose[w.bone],rotation:[wheels*reference/w.r,0,reelPose[w.bone].rotation[2]]}])))
    const kind=kartKind(key),k=kind==='layer'||kind==='drift'?'walk':key,clip=kartClips.find(c=>c.key===k)
    wheels+=clip?.loop?wheelTurn(k,.05):wheelTurn(k,Math.min(t+.05,clip?.length??2.2))-wheelTurn(k,t)
   }
   if(spinReel&&index!==undefined){
    const under=p.kart&&['layer','drift'].includes(kartKind(key))?'walk':key
    spinReel(reelPose,under,p.clips[under].loop===true)
   }
   const rotor=rotors[p.id]
   if(rotor&&index!==undefined){
    reelPose[rotor.bone].rotation=angle(rotor,phase)
    phase=(phase+(key==='death'?turned(key,t+.05)-turned(key,t):rate(key)/20))%360
   }
   if(index!==undefined&&reelPose.staff&&!spells[p.id].some(s=>s.key===key)){
    const weight=key==='death'?1-Math.min(1,t/.2):key==='hit'?Math.min(1,t/.15):1
    const h=hover(index/20)
    for(const channel of ['position','rotation'])
     reelPose.staff[channel]=h[channel].map((v,i)=>v*weight+reelPose.staff[channel][i]*(1-weight))
   }
   if(p.kart)return render({...p,reelPose},352,p.yaw,p.pitch,key,t,'hero',1.30)
   return draw(key,t,{...p,reelPose})
  })
 if(!reelsOnly)for(const [key,clip] of Object.entries(p.clips))
  animateGif(p.out+key,Math.round(clip.animation_length*20),t=>focused(key,t))
}
function saveChanged(file,data){
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(data))fs.writeFileSync(file,data)
}
if(!reelsOnly&&!blockOnly&&!process.argv.includes('--scene')){
 const p=products.find(p=>p.fire)
 for(const [i,tex] of p.fire.entries())animateGif(p.out+(i?'ember':'wick'),24,t=>{
  const frame=new PNG({width:24,height:24})
  PNG.bitblt(tex,frame,24*Math.floor(t*10),0,24,24,0,0)
  return enlarge(frame,10)
 })
}
// Blocks have no clips: stills, directional views, the enlarged atlas and an icon.
if(!reelsOnly&&!itemOnly&&!process.argv.includes('--scene'))for(const p of blocks){
 if(!wanted('stills',p.id))continue
 const dir=p.id+'/'
 Object.assign(p,{dir,out:dir+'previews/'+p.id+'-',clips:{},
  bones:read(dir+'RP/models/blocks/'+p.id+'.geo.json')['minecraft:geometry'][0].bones,
  tex:png(dir+'RP/textures/blocks/'+p.id+'.png')})
 fs.mkdirSync(dir+'previews',{recursive:true})
 for(const [label,a,e] of views)save(p.out+label,render(p,480,a,e))
 save(p.out+'3d',render(p,720,p.yaw,p.pitch))
 save(p.out+'texture',enlarge(p.tex,p.tex.width>64?4:6))
 const icon=render({...p,span:p.span*.86},32,p.yaw,p.pitch,'',0,'icon')
 save(dir+p.id,icon)
 save(p.out+'icon',enlarge(icon,10))
}
// Items: the held model at rest, six views, the texture and both hold poses.
// Hold previews turn the model about the grip like grip_root does and keep it
// centered, before the player arm transform.
if(!reelsOnly&&!process.argv.includes('--scene')&&!(blockOnly&&!itemOnly))for(const p of items){
 if(!wanted('stills',p.id))continue
 const dir=p.id+'/'
 Object.assign(p,{dir,out:dir+'previews/'+p.id+'-',clips:{},
  bones:read(dir+'RP/models/entity/'+p.id+'.geo.json')['minecraft:geometry'][0].bones,
  tex:png(dir+'RP/textures/entity/'+p.id+'.png')})
 fs.mkdirSync(dir+'previews',{recursive:true})
 for(const [label,a,e] of views)save(p.out+label,render(p,480,a,e))
 save(p.out+'3d',render(p,720,p.yaw,p.pitch))
 save(p.out+'texture',enlarge(p.tex,8))
 const hold=read(dir+'RP/animations/'+p.id+'.animation.json').animations['animation.modelling.'+p.id+'.hold'].bones.grip_root
 for(const first of [true,false]){
  const rotation=hold.rotation.map(v=>Number(v.split('?')[1].split(':')[first?0:1]))
  const [a,b,c]=radians(rotation)
  const turn=([x,y,z])=>{
   ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
   ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
   return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
  }
  // Center the turned model in the frame and mark the fist at the grip.
  const corners=p.bones.flatMap(b=>b.cubes??[]).flatMap(({origin,size})=>[0,1,2,3,4,5,6,7].map(n=>turn(origin.map((o,k)=>o+(n>>k&1)*size[k]))))
  const mid=[0,1,2].map(k=>(Math.min(...corners.map(q=>q[k]))+Math.max(...corners.map(q=>q[k])))/2)
  const still={grip_root:{position:[0,0,0],rotation,scale:[1,1,1]},prop:{position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}}
  const view={...p,reelPose:still,center:0}
  const cam=camera(480,480,first?.2:p.yaw,first?.12:p.pitch,p.span*1.15,0)
  cam.place(view,'',0,mid.map(v=>-v))
  // A ring marks the grip point, where the fist closes.
  const [gx,gy]=cam.project([0,0,0].map((v,k)=>v-mid[k]))
  for(let t=0;t<64;t++){
   const x=Math.round(gx+9*cos(t*PI/32)),y=Math.round(gy+9*sin(t*PI/32))
   for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]])if(x+dx>=0&&y+dy>=0&&x+dx<480&&y+dy<480)cam.im.data.writeUInt32BE(0xf36b4aff,4*((y+dy)*480+x+dx))
  }
  save(p.out+'hold-'+(first?'first':'third'),cam.im)
 }
}
if(!reelsOnly&&!blockOnly&&wanted('scene')){
 const c=camera(1800,1170,0,.28,264,45)
 const cubes=[],hall={bones:[{name:'hall',pivot:[0,0,0],cubes}],clips:{}}
 function stone(paint,x,y,z,w,h,d,angle=0){
  cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],inflate:0,...angle?{pivot:[x,y,z],rotation:[0,0,angle]}:{}})
 }
 for(let i=-9;i<=9;i++)for(let j=-3;j<=3;j++){
  if(Math.abs(i)+Math.abs(j)>11)continue
  stone((i+j)%2?'ink':'robe',15*i,-4,j*15,15,8,15)
  if(Math.abs(i)===8||Math.abs(j)===3)stone('bronze',15*i,.1,j*15,14,1,14)
 }
 for(let i=-3;i<=3;i++){
  stone('gold',i*15,.1,16,15,1,1)
  stone('teal',i*15,.1,18,15,1,1)
 }
 for(const s of [-1,1]){
  for(const [x,z] of [[118,19],[92,44],[45,49]]){
   stone('ink',s*x,37,z,11,74,11)
   for(const y of [4,10,51,60])stone('bronze',s*x,y,z,14,3,14)
   stone('teal',s*x,32,z-6,1,35,1)
  }
  for(const x of [112]){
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
 const cast=[[0,3,0,15,-.19],[1,-45,0,4,-.65],[2,38,0,-26,.32],[3,-48,42,18,-.55],[4,-17,0,-34,-.48],[5,54,8,19,.3],[6,-88,3,6,-.44],[7,95,10,3,.42],[8,-66,0,-37,-.45],[9,4,54,40,.08],[10,77,0,-38,.49]]
 for(const [i,x,y,z] of cast){
  const [u,v]=c.project([x,0,z])
  c.shade(u,v,i===4?90:165,42,.8,[2,5,12])
 }
 // The lens is caught between two blinks.
 for(const [i,x,y,z,a] of cast)c.place(products[i],'idle',i===9?2.7:i*.23,[x,y,z],i===3?.89:1,a)
 save('previews/meridian_vault',c.im)
}
