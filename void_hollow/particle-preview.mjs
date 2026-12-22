import fs from 'node:fs'
import {PNG} from 'pngjs'
import {radians} from '../_build/sides.mjs'
import {vanillaDust} from './void_watcher/vanilla-source.mjs'
import {boneMatrices,apply} from './rig.mjs'
const dust=await vanillaDust()
const {cos,sin}=Math
function center(bone,point,pose){
 const {position,rotation,scale}=pose[bone.name]
 const [a,b,c]=radians(rotation)
 let [x,y,z]=point.map((v,i)=>(v-bone.pivot[i])*scale[i])
 ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
 ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z].map((n,i)=>n+bone.pivot[i]+position[i])
}
export function particleRenderer(dir,id,bones,clips,sample,young=false,nested=false){
 const locate=(bone,point,pose)=>nested?apply(boneMatrices(bones,pose)[bone.name],point):center(bone,point,pose)
 const read=k=>JSON.parse(fs.readFileSync(dir+'RP/'+k))
 const aliases=read('entity/'+id+'.entity.json')['minecraft:client_entity'].description.particle_effects
 const sprites={},events={},textures={}
 for(const [alias,key] of Object.entries(aliases)){
  if(alias==='purple_dust')continue
  const fx=read('particles/'+key.split(':')[1]+'.particle.json').particle_effect
  const texture=fx.description.basic_render_parameters.texture
  const image=textures[texture]??=PNG.sync.read(fs.readFileSync(dir+'RP/'+texture+'.png'))
  const uv=fx.components['minecraft:particle_appearance_billboard'].uv
  sprites[alias]={additive:fx.description.basic_render_parameters.material==='particles_add',image,uv,curve:fx.curves['variable.radius']}
 }
 for(const [action,clip] of Object.entries(clips)){
  const batch=events[action]=[]
  for(const [time,list] of Object.entries(clip.particle_effects??{})){
   for(const event of [].concat(list)){
    const bone=bones.find(b=>b.locators?.[event.locator])
    const point=bone.locators[event.locator]
    if(event.effect==='purple_dust'){
     if(id==='void_watcher'&&bone.name==='core')continue
     const origin=locate(bone,point,sample(action,+time))
     const particle=dust.emit(origin,event.pre_effect_script,Math.round(1000*time)+batch.length*181)
     batch.push({time:+time,particle})
    }else batch.push({time:+time,bone,point,...sprites[event.effect]})
   }
  }
 }
 return function draw(action,t,pose,project,scale,im,zbuf){
  const motes=[],stamps=[]
  for(const e of events[action]??[]){
   const age=t-e.time
   if(e.particle){
    const p=e.particle.at(age<0&&clips[action].loop===true?age+clips[action].animation_length:age)
    if(p)motes.push(p)
    continue
   }
   if(age<0||age>=e.curve.horizontal_range)continue
   const {image,uv,curve:{nodes,horizontal_range}}=e
   const u=age/horizontal_range*(nodes.length-1),n=Math.floor(u)
   const half=(nodes[n]+(nodes[n+1]-nodes[n])*(u-n))*16*scale*(young?3:1)
   if(half<.25)continue
   const [x,y,z]=project(locate(e.bone,e.point,pose))
   const f=uv.flipbook,cell=f?Math.floor(age*f.frames_per_second)%f.max_frame:0
   stamps.push({x,y,z,half,additive:e.additive,image,cell})
  }
  for(const {x,y,z,half,additive,image,cell} of stamps.sort((a,b)=>a.z-b.z)){
   for(let j=Math.max(0,Math.ceil(y-half-.5));j<Math.min(im.height,y+half-.5);j++)
    for(let i=Math.max(0,Math.ceil(x-half-.5));i<Math.min(im.width,x+half-.5);i++){
     const k=j*im.width+i
     if(zbuf[k]>z)continue
     const u=Math.floor(((i+.5-x)/half+1)*.5*image.height)
     const v=Math.floor(((j+.5-y)/half+1)*.5*image.height)
     const src=4*(v*image.width+cell*image.height+u)
     if(!image.data[src+3])continue
     if(additive){
      for(let c=0;c<3;c++)im.data[k*4+c]=Math.min(255,im.data[k*4+c]+image.data[src+c])
     }else im.data.writeUInt32BE(image.data.readUInt32BE(src),k*4)
    }
  }
  dust.draw(motes,project,scale,im,zbuf)
 }
}
