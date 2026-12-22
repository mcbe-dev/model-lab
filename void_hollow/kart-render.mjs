// Offline previews for the racing karts. Bones nest to any depth, so this renderer
// composes full parent transforms instead of the single level used by render.mjs.
import {shadePixel,editorArt} from './material.mjs'
import {renderReel} from '../_motion/reel.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {karts,clips,previewPose,spinning,rate} from './karts.mjs'
import {thrustAlpha,thrustEvents,previewThrust,driveEvents} from './kart-thrust.mjs'
import {mul,apply,linear,boneMatrices,cubeMatrix} from './rig.mjs'
process.chdir(import.meta.dirname)
const {sin,cos,PI}=Math
let vanilla
const read=f=>JSON.parse(fs.readFileSync(f))
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
function saveChanged(file,data){
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(data))fs.writeFileSync(file,data)
}
const save=(f,im)=>saveChanged(f+'.png',PNG.sync.write(im))
// The frame of a preview in screen units: its width and its center.
const axes=(yaw,pitch)=>[[cos(yaw),0,sin(yaw)],[-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch)]]
export function fit(k,yaw,pitch,poses,{margin=1.12,plume=0}={}){
 const [right,up]=axes(yaw,pitch),xs=[],ys=[]
 const note=p=>{xs.push(dot(p,right));ys.push(dot(p,up))}
 for(const pose of poses){
  const mats=boneMatrices(k.bones,pose)
  for(const b of k.bones)for(const c of b.cubes){
   const m=mul(mats[b.name],cubeMatrix(c))
   if(Math.hypot(m[0],m[4],m[8])<.05)continue
   for(let n=0;n<8;n++)note(apply(m,c.origin.map((v,i)=>v+(n>>i&1?c.size[i]:0))))
  }
  if(plume)for(const b of k.bones)for(const [name,p] of Object.entries(b.locators??{}))if(/^(boost|nitro)_/.test(name))note(apply(mats[b.name],[p[0],p[1],p[2]+plume]))
 }
 const [a,b,c,d]=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)]
 return {span:Math.max(b-a,d-c)*margin,x:(a+b)/2,y:(c+d)/2}
}
// Where each clip is filmed from. Thrust, vapor and dust leave at the back, dips read from the side.
const front=[.62,.3],rear=[PI-.66,.34],flank=[1.02,.22]
export const shots={start:rear,boost:rear,nitro:rear,drift_fx:rear,pitch:flank,bump:flank,ramp_jump:flank,item:[.8,.3]}
const filmed=new Map()
export function shot(k,clip){
 const key=k.id+clip
 if(!filmed.has(key)){
  const [yaw,pitch]=shots[clip]??front,{length}=clips[clip]
  // A respawn drops in from above the frame.
  const times=Array.from({length:Math.round(length*10)+1},(_,i)=>i/10).filter(t=>clip!=='respawn'||t>.35)
  filmed.set(key,{yaw,pitch,...fit(k,yaw,pitch,times.map(t=>previewPose(k,clip,t,{turns:false})),{plume:clip==='boost'||clip==='nitro'?14:0})})
 }
 return filmed.get(key)
}
function camera(w,h,{yaw,pitch,span,x:cx,y:cy},mode='hero'){
 const im=new PNG({width:w,height:h}),buf=im.data,zbuf=new Float32Array(w*h).fill(-1e5)
 const view=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)]
 const [right,up]=axes(yaw,pitch),scale=w/span
 const project=p=>[w/2+(dot(p,right)-cx)*scale,h/2-(dot(p,up)-cy)*scale,dot(p,view)]
 if(mode!=='icon')for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const q=Math.max(0,1-1.55*(((x-w*.48)/w)**2+((y-h*.39)/h)**2)),a=4*(y*w+x)
  if(mode==='night'){buf.set([8+q*22,7+q*19,20+q*35,255],a);continue}
  buf[a]=60+103*q;buf[a+1]=61+96*q;buf[a+2]=94+103*q;buf[a+3]=255
 }
 function shade(x,y,rx,ry,strength,tint){
  for(let j=Math.max(0,Math.floor(y-ry));j<Math.min(h,y+ry);j++)for(let i=Math.max(0,Math.floor(x-rx));i<Math.min(w,x+rx);i++){
   const v=Math.max(0,1-((i-x)/rx)**2-((j-y)/ry)**2)**2*strength
   for(let c=0;c<3;c++){const k=(j*w+i)*4+c;buf[k]=Math.round(buf[k]*(1-v)+tint[c]*v)}
  }
 }
 function place(k,pose,night){
  const {bones,tex}=k,mats=boneMatrices(bones,pose)
  for(const bone of bones)for(const cube of bone.cubes){
   const m=mul(mats[bone.name],cubeMatrix(cube))
   if(Math.abs(m[0]*m[5]*m[10])<1e-9&&Math.hypot(m[0],m[4],m[8])<1e-4)continue
   const [W,H,D]=cube.size,[u,v]=cube.uv,inf=cube.inflate||0
   const c=cube.origin.map((o,i)=>o+cube.size[i]/2)
   const corner=p=>project(apply(m,p.map((s,i)=>c[i]+s*(cube.size[i]/2+inf))))
   const faces=[
    [[0,0,-1],[1,0,0],[0,-1,0],1,1],[[0,0,1],[-1,0,0],[0,-1,0],3,1],
    [[1,0,0],[0,0,1],[0,-1,0],2,1],[[-1,0,0],[0,0,-1],[0,-1,0],0,1],
    [[0,1,0],[1,0,0],[0,0,-1],1,0],[[0,-1,0],[1,0,0],[0,0,1],4,0]]
   for(const [normal,horiz,vert,col,row] of faces){
    const n=linear(m,normal),len=Math.hypot(...n)||1,nw=n.map(x=>x/len)
    if(dot(view,nw)<1e-6)continue
    const corners=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>corner(normal.map((z,q)=>z+i*horiz[q]+j*vert[q])))
    const [o,r,d]=corners,A=sub(r,o),B=sub(d,o),det=A[0]*B[1]-A[1]*B[0]
    if(Math.abs(det)<1e-8)continue
    const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1])
    const lighting=.89+dot(nw,[-.19,.34,-.13])
    const xmax=Math.min(w,Math.ceil(Math.max(...xs))),ymax=Math.min(h,Math.ceil(Math.max(...ys)))
    for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<ymax;y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<xmax;x++){
     const dx=x+.5-o[0],dy=y+.5-o[1],i=(dx*B[1]-dy*B[0])/det,j=(dy*A[0]-dx*A[1])/det
     if(i<0||i>=1||j<0||j>=1)continue
     const z=o[2]+i*A[2]+j*B[2],idx=y*w+x
     if(z<zbuf[idx])continue
     const kk=4*((v+D*row+Math.floor(j*(row?H:D)))*tex.width+u+[0,D,D+W,2*D+W,D+W][col]+Math.floor(i*(row&&col%2===0?D:W)))
     if(!tex.data[kk+3])continue
     zbuf[idx]=z
     const light=shadePixel(tex.data[kk+3],lighting,night)
     buf[idx*4+3]=255;for(let ch=0;ch<3;ch++)buf[idx*4+ch]=Math.min(255,Math.round(tex.data[kk+ch]*light))
    }
   }
  }
 }
 function thrust(k,clip,t){
  const locators=Object.fromEntries(k.bones.flatMap(b=>Object.entries(b.locators??{}).map(([name,p])=>[name,[b.name,p]])))
  const frames=new Map()
  const sprites=previewThrust(thrustEvents(clip),t,(name,birth)=>{
   const locator=locators[name];if(!locator)return null
   if(!frames.has(birth))frames.set(birth,boneMatrices(k.bones,previewPose(k,clip,birth,{turns:false})))
   const m=frames.get(birth)[locator[0]],pos=apply(m,locator[1])
   return [pos,linear(m,[0,0,1]),linear(m,[1,0,0]),linear(m,[0,1,0])]
  }).map(({xyz,forward,...data})=>{
   const at=project(xyz),tip=project(xyz.map((x,i)=>x+forward[i])),dx=tip[0]-at[0],dy=tip[1]-at[1]
   const length=Math.hypot(dx,dy)||1
   return {...data,at,axis:[dx/length,dy/length]}
  }).sort((a,b)=>a.at[2]-b.at[2])
  for(const {at:[sx,sy,z],axis:[vx,vy],radius,stretch,spark,alpha,rgb} of sprites){
   const r=Math.max(1.2,radius*scale),extent=r*stretch
   for(let y=Math.max(0,Math.floor(sy-extent));y<Math.min(h,Math.ceil(sy+extent));y++)for(let x=Math.max(0,Math.floor(sx-extent));x<Math.min(w,Math.ceil(sx+extent));x++){
    const i=y*w+x;if(z<zbuf[i])continue
    const dx=x+.5-sx,dy=y+.5-sy
    const a=alpha*thrustAlpha(.5+(dx*vx+dy*vy)/(2*extent),.5+(-dx*vy+dy*vx)/(2*r),spark)
    for(let ch=0;ch<3;ch++)buf[i*4+ch]=Math.round(buf[i*4+ch]*(1-a)+rgb[ch]*a)
   }
  }
 }
 function dust(k,clip,t){
  if(!vanilla)return
  const locators=Object.fromEntries(k.bones.flatMap(b=>Object.entries(b.locators??{}).map(([name,p])=>[name,[b.name,p]])))
  const frames=new Map()
  vanilla(driveEvents(k,clip),t,clip==='drift_fx'?clips[clip].length:0,(name,birth)=>{
   const loc=locators[name];if(!loc)return null
   if(!frames.has(birth))frames.set(birth,boneMatrices(k.bones,previewPose(k,clip,birth,{turns:false})))
   return apply(frames.get(birth)[loc[0]],loc[1])
  },project,scale,im,zbuf,0)
 }
 return {im,place,shade,project,scale,thrust,dust}
}
// A view has yaw, pitch, span and the center x, y of its frame.
export function render(k,n,view,pose,mode='hero',clip='',t=0){
 const c=camera(n,n,view,mode)
 if(view.pitch>0&&view.pitch<1&&mode!=='icon'){
  const [x,y]=c.project([0,0,0])
  c.shade(x,y,c.scale*k.span*.41,c.scale*k.span*.13,.5,[31,18,58])
 }
 c.place(k,pose,mode==='night')
 if((clip==='nitro'||clip==='boost')&&mode==='hero')c.thrust(k,clip,t)
 if((clip==='start'||clip==='drift_fx')&&mode==='hero')c.dust(k,clip,t)
 return c.im
}
function enlarge(src,n){
 const im=new PNG({width:src.width*n,height:src.height*n})
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){
  const c=src.data.readUInt32BE(4*(Math.floor(y/n)*src.width+Math.floor(x/n)))
  im.data.writeUInt32BE((c&255)?c:((x>>4^y>>4)&1?0xaca6caff:0xbcb7d6ff),4*(y*im.width+x))
 }
 return im
}
function gif(file,count,get){
 const enc=gifenc.GIFEncoder()
 for(let f=0;f<count;f++){
  const im=get(f/20),palette=gifenc.quantize(im.data,240)
  enc.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 enc.finish();saveChanged(file+'.gif',enc.bytes())
}
export function load(k){
 const dir=k.id+'/'
 const bones=read(dir+'RP/models/entity/'+k.id+'.geo.json')['minecraft:geometry'][0].bones
 return {...k,bones:bones.map(b=>({...b,cubes:b.cubes??[]})),tex:PNG.sync.read(fs.readFileSync(dir+'RP/textures/entity/'+k.id+'.png')),out:dir+'previews/'+k.id+'-'}
}
// Reel poses wrap whole turns so the shared blend never winds a part backwards.
const wrap=pose=>{
 for(const p of Object.values(pose))p.rotation=p.rotation.map(v=>((v%360)+540)%360-180)
 return pose
}
const views=[['front',0,0],['back',PI,0],['left',-PI/2,0],['right',PI/2,0],['top',0,PI/2],['bottom',0,-PI/2]]
const only=process.env.KART?.split(',')
const want=process.argv.slice(2).filter(a=>!a.startsWith('--'))
const flags=new Set(process.argv.slice(2).filter(a=>a.startsWith('--')))
if(process.argv[1]===import.meta.filename&&!flags.has('--stills-only')&&(want.length===0||want.some(c=>c==='start'||c==='drift_fx'))){
 const {drivePreview}=await import('./kart-drive-preview.mjs')
 vanilla=await drivePreview()
}
if(process.argv[1]===import.meta.filename)for(const base of karts){
 if(only&&!only.includes(base.id))continue
 const k=load(base),rest=previewPose(k,'idle',0,{turns:false})
 fs.mkdirSync(k.id+'/previews',{recursive:true})
 if(!flags.has('--reels-only')&&!flags.has('--gifs-only')){
  // Six views share one scale, so they can be compared.
  const flat=views.map(([label,yaw,pitch])=>[label,{yaw,pitch,...fit(k,yaw,pitch,[rest])}]),span=Math.max(...flat.map(([,v])=>v.span))
  for(const [label,view] of flat)save(k.out+label,render(k,480,{...view,span},rest))
  const [yaw,pitch]=front,hero={yaw,pitch,...fit(k,yaw,pitch,[rest],{margin:1.2})}
  save(k.out+'3d',render(k,720,hero,rest))
  save(k.out+'night',render(k,720,hero,rest,'night'))
  const art=editorArt(k.tex)
  save(k.out+'texture',enlarge(art,Math.max(1,768/k.tex.width|0)))
  const icon=render(k,32,{yaw,pitch:.25,...fit(k,yaw,.25,[rest],{margin:1.02})},rest,'icon')
  save(k.dir??k.id+'/'+k.id,icon)
  save(k.out+'icon',enlarge(icon,12))
 }
 if(!flags.has('--stills-only')&&!flags.has('--reels-only'))for(const clip of Object.keys(clips)){
  if(want.length&&!want.includes(clip))continue
  gif(k.out+clip,Math.round(clips[clip].length*20),t=>render(k,384,shot(k,clip),previewPose(k,clip,t),'hero',clip,t))
 }
 if(!flags.has('--stills-only')&&!want.length){
  // Pack clips for the shared reel: each key keeps its length and loop flag.
  const reel=Object.fromEntries(Object.entries(clips).map(([c,v])=>[c,{animation_length:v.length,loop:v.loop?true:'hold_on_last_frame'}]))
  const spin=spinning(k),phases=Object.fromEntries(Object.keys(spin).map(p=>[p,0]))
  const full=pose=>Object.fromEntries(k.bones.map(b=>[b.name,pose[b.name]??{position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}]))
  // One camera for the whole reel: the face and the flank, with room for a jump above the
  // kart and for the exhaust behind it.
  const yaw=.92,pitch=.28,poses=['idle','spin','hit','ramp_jump','nitro','item','finish'].flatMap(c=>Array.from({length:10},(_,i)=>previewPose(k,c,clips[c].length*i/10,{turns:false})))
  const view={yaw,pitch,...fit(k,yaw,pitch,poses,{margin:1.06,plume:8})}
  renderReel(gifenc,k.out+'all.gif',reel,(clip,t)=>wrap(full(previewPose(k,clip,t,{turns:false}))),(pose,clip,t,index)=>{
   if(index!==undefined){
    for(const [part,{axis}] of Object.entries(spin)){
     pose[part]??={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
     pose[part].rotation[axis]=phases[part]
     phases[part]=(phases[part]+rate(k,part,clip)/20)%360
    }
   }
   return render(k,384,view,pose,'hero',clip,t)
  })
 }
}
