import {sprites,paintFx,fxTracks} from '../fx.mjs'
import {material} from '../material.mjs'
import {surface} from '../surface.mjs'
import {reserve,paintFrames,frameKeys,energy,installLight,timerScripts} from '../eyes.mjs'
import {locomotion} from '../../motion/gaits.mjs'
import {installDust} from './dust.mjs'
import {animate,durations} from './motion.mjs'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
process.chdir(import.meta.dirname)
const id='void_watcher', ns='modelling:'+id, geo='geometry.modelling.'+id
const uuid=s=>createHash('sha256').update(id+s).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const save=(file,data)=>{fs.mkdirSync(file.slice(0,file.lastIndexOf('/'))||'.',{recursive:true});fs.writeFileSync(file,data)}
const json=(file,data)=>save('./'+file,JSON.stringify(data,null,2)+'\n')
const img=n=>new PNG({width:n,height:n}), atlas=new PNG({width:256,height:256})
function pixel(im,x,y,hex){let i=(y*im.width+x)*4;im.data.writeUInt32BE(parseInt(hex+'ff',16),i)}
import {rock,shell,gem,eye,ivory} from './palette.mjs'
function tile(u,v,n,kind){
 for(let f=0;f<6;f++){
  const ox=u+(f<4?f:f-3)*n,oy=v+(f<4?n:0)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const edge=Math.min(x,y,n-1-x,n-1-y)
   let c=shell(x,y,n,n,f)
   if(kind==='body'&&f===1){
    if(edge===1)c=rock[0]
    if(edge>=2){let z=eye[y-2][x-2];c=z==='.'?'080411':gem[+z]}
   }
   if(kind==='moon'&&f===1&&edge>=1){
    c=edge===1?'10091b':gem[['3553','5764','4653','2332'][y-2][x-2]]
   }
   if(kind==='orb')c=gem[edge===0?(x+y<5?3:1):x===1&&y===1?7:x+y<5?6:edge===2?5:4]
   pixel(atlas,ox+x,oy+y,c)
  }
 }
}
tile(0,0,16,'body');tile(0,33,8,'moon');tile(32,33,8,'moon');tile(0,50,5,'orb')

const icon=img(16)
const rows=['................','..xxx......xxx..','..xPx......xpx..','..xxx######xxx..','...#bbbbbbbb#...','...#bPPppPPb#...','...#bPpvvpPb#...','...#bpvxxvpb#...','...#bpvxxvpb#...','...#bPpvvpPb#...','...#bPPppPPb#...','...#bbbbbbbb#...','..xxx######xxx..','..xpx......xPx..','..xxx......xxx..','................']
rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')pixel(icon,x,y,({x:'100b1d','#':'0c0914',b:'332742',P:'fb93ff',p:'d443ed',v:'73258c'})[c])}))
for(const s of [-1,1]){
 const x=s<0?5:10
 pixel(icon,x,3,ivory[3]);pixel(icon,x,2,ivory[5])
}
save('./void_watcher.png',PNG.sync.write(icon))
const bones=[],groups=[],elements=[]
function cube(name,center,n,uv){
 const origin=center.map(a=>a-n/2),size=[n,n,n],pivot=[-center[0],...center.slice(1)]
 bones.push({name,pivot:center,cubes:[{origin,size,uv}]})
 const from=pivot.map(a=>a-n/2),to=pivot.map(a=>a+n/2)
 elements.push({name,type:'cube',uuid:uuid('cube'+name),from,to,origin:pivot,box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(f=>[f,{texture:0,uv:[0,0,1,1]}]))})
 groups.push({name,origin:pivot,uuid:uuid(name),children:[uuid('cube'+name)]})
}
cube('core',[0,18,0],16,[0,0])
// Each stepped horn belongs to the core. Keep the four orbiters unadorned.
for(const s of [-1,1]){
 const pieces=[
  [4.5,25,0,3,2,3,0,86],
  [5,27,.5,2,2,2,12,86],
  [5.5,29,1,1,1,1,20,86]
 ]
 for(const [i,[x,y,z,w,h,d,u,v]] of pieces.entries()){
  const origin=[s*x-w/2,y,z-d/2],size=[w,h,d],uv=[u,v]
  const name='ivory_'+s+'_'+i,key=uuid(name)
  const from=[-origin[0]-w,y,origin[2]]
  bones[0].cubes.push({origin,size,uv})
  groups[0].children.push(key)
  elements.push({...elements[0],name,uuid:key,from,to:from.map((n,k)=>n+size[k]),uv_offset:uv})
  for(let j=0;j<h+d;j++)for(let k=0;k<2*(w+d);k++){
   if(j<d&&(k<d||k>=d+2*w))continue
   const top=j<d&&k<d+w
   const edge=k%(w+d),shade=edge===0||edge===d?1:0
   const tone=j<d?top?3+i:2:i===0?2:i===1?(j===d?4:3):5
   pixel(atlas,u+k,v+j,ivory[Math.min(5,tone+shade)])
  }
 }
}
const moons=[[-13,10,-5],[13,10,6],[13,-10,-5],[-13,-10,6]]
moons.forEach(([x,y,z],i)=>cube('satellite_'+i,[x,18+y,z],8,[i%2*32,33]))
cube('bolt',[0,18,0],5,[0,50])
// Three perpendicular volumes share one rotating pivot and form a stepped orb.
for(let axis=0;axis<3;axis++){
 const size=[4,4,4];size[axis]=6
 const origin=size.map((v,k)=>(k===1?18:0)-v/2)
 const uv=[31,50]
 const name='shell_'+axis
 const e={...elements.at(-1),name,uuid:uuid(name),from:origin,to:origin.map((v,i)=>v+size[i]),uv_offset:uv}
 elements.push(e)
 groups.at(-1).children.push(e.uuid)
 bones.at(-1).cubes.push({origin,size,uv})
}
for(let y=50;y<60;y++)for(let x=31;x<51;x++){
 pixel(atlas,x,y,gem[y<54?(x<41?6:5)+(y<52?1:0):y<56?5:y<58?4:3])
}
const layers=paintFrames(atlas,bones,reserve(bones,true))
for(const {name,pivot,cubes} of layers){
 const origin=[-pivot[0],pivot[1],pivot[2]],children=[]
 groups[0].children.push({name,origin,uuid:uuid(name),children})
 for(const cube of cubes){
  const {origin:[x,y,z],size:[w,h]}=cube,key=uuid('cube'+name+children.length)
  delete cube.paint
  children.push(key)
  elements.push({...elements[0],name,uuid:key,origin,from:[-x-w,y,z],to:[-x,y+h,z],uv_offset:cube.uv})
 }
}
// The rift uses the same spiral as the other Void Hollow creatures.
const portalKey=uuid('portal_disk'),origin=[0,0,0],size=[16,1,16],uv=[0,96]
bones.push({name:'portal',pivot:origin,cubes:[{origin:[-8,0,-8],size,uv}]})
groups.push({name:'portal',origin,uuid:uuid('portal'),children:[portalKey]})
elements.push({...elements[0],name:'portal_disk',uuid:portalKey,origin,from:[-8,0,-8],to:[8,1,8],uv_offset:uv})
for(let y=0;y<16;y++)for(let x=0;x<16;x++){
 const color=surface('portal',4,(x+.5)*1.5-.5,(y+.5)*1.5-.5,24,24)
 for(const u of [16,32])atlas.data.writeUInt32BE(color,4*((96+y)*atlas.width+u+x))
}
const planes=sprites(bones)
paintFx(atlas,planes)
for(const {name,cubes:[cube]} of planes){
 const key=uuid('cube'+name)
 delete cube.paint
 groups.push({name,origin,uuid:uuid(name),children:[key]})
 elements.push({...elements[0],name,uuid:key,origin,from:[-16,-16,0],to:[16,16,0],uv_offset:cube.uv})
}
const png=PNG.sync.write(atlas)
const animations={},clips=[],writers={}
const round=v=>v.map(x=>+x.toFixed(4)),uniform=x=>[x,x,x]
function clip(type,length,loop){
 const name='animation.modelling.'+id+'.'+type, tracks={},animators={}
 animations[name]={loop,animation_length:length,bones:tracks}
 clips.push({name,uuid:uuid(type),loop:loop===true?'loop':loop?'hold':'once',length,snapping:20,animators})
 return writers[name]=(bone,channel,keys)=>{
  const a=animators[uuid(bone)]??={name:bone,type:'bone',keyframes:[]}
  const values=(tracks[bone]??={})[channel]={}
  for(const [t,raw] of keys){
   const v=round(raw);values[t.toFixed(2)]=v
   a.keyframes.push({channel,time:+t.toFixed(2),uuid:uuid(name+bone+channel+t),interpolation:'linear',data_points:[{x:String(v[0]),y:String(v[1]),z:String(v[2])}]})
  }
 }
}
animate(clip,moons)
for(const [name,clip] of Object.entries(animations)){
 const tracks=fxTracks({id},name.split('.').at(-1),clip)
 for(const [bone,channels] of Object.entries(tracks))for(const [channel,keys] of Object.entries(channels))
  writers[name](bone,channel,Object.entries(keys).map(([t,v])=>[+t,v]))
}
installLight(id,animations)
for(const action of ['death','summon','idle']){
 const put=writers['animation.modelling.'+id+'.'+action]
 layers.forEach(({name},i)=>put(name,'position',frameKeys(i,action,durations[action],id)))
}
const particle_effects=installDust({bones,elements,groups,clips,animations,uuid})
json('RP/models/entity/'+id+'.geo.json',{format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:256,texture_height:256,visible_bounds_width:8,visible_bounds_height:4,visible_bounds_offset:[0,1.125,-1]},bones}]})
json('RP/animations/'+id+'.animation.json',{format_version:'1.8.0',animations})
json(id+'.bbmodel',{meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[8,4,1.125],resolution:{width:256,height:256},elements,outliner:groups,textures:[{name:id+'.png',id:'0',uuid:uuid('tex'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:clips})

const ctl='controller.animation.modelling.'+id,flag='modelling:attacking',dying='modelling:dying'
const test="q.property('"+flag+"')",dead="!q.is_alive || q.property('"+dying+"')"
const flinch=ctl+'.flinch'
json('RP/animation_controllers/'+id+'.json',{format_version:'1.10.0',animation_controllers:{
 [ctl]:{initial_state:'summon',states:{
  summon:{on_entry:['v.void_wake = 0.0;'],on_exit:['v.void_wake = 3.0;'],animations:['summon'],blend_transition:.1,transitions:[{death:dead},{attack:test},{idle:'q.all_animations_finished'}]},
  ...locomotion(id,{animations:['idle'],on_exit:['v.void_light = 0.0;'],transitions:[{death:dead},{attack:test}]}),
  attack:{animations:['attack'],on_exit:['v.void_light = 0.0;'],blend_transition:.25,transitions:[{death:dead},{idle:'!'+test}]},
  death:{animations:['death']}
 }},
 [flinch]:{initial_state:'ready',states:{
  ready:{transitions:[{hit:'q.hurt_time > 0 && !('+dead+')'}]},
  hit:{animations:['hit'],on_exit:['v.void_hit = 0.0;'],blend_transition:.1,transitions:[{ready:dead},{ready:'q.all_animations_finished && q.hurt_time <= 0'}]}
 }}
}})
const fx=energy(atlas,bones,id,save)
const rc='controller.render.modelling.'+id
json('RP/render_controllers/'+id+'.json',{format_version:'1.8.0',render_controllers:{[rc]:{
 geometry:'Geometry.default',materials:[{'*':'Material.default'}],...fx.controller,part_visibility:[{bolt:'!('+dead+')'}]
}}})
json('RP/entity/'+id+'.entity.json',{format_version:'1.10.0','minecraft:client_entity':{description:{
 identifier:ns,particle_effects,materials:{default:material},textures:fx.textures,geometry:{default:geo},
 animations:{...Object.fromEntries(clips.map(c=>[c.name.split('.').at(-1),c.name])),state:ctl,flinch},
 scripts:{...timerScripts(dead),animate:['state','flinch']},render_controllers:[rc],spawn_egg:{base_color:'#20182e',overlay_color:'#d839ee'}
}}})
const timer=(time,event)=>({'minecraft:timer':{looping:false,time,time_down_event:{event,target:'self'}}})
const sync={type:'bool',default:false,client_sync:true}
json('BP/entities/'+id+'.json',{format_version:'1.21.90','minecraft:entity':{
 description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,properties:{[flag]:sync,[dying]:sync}},
 components:{'minecraft:collision_box':{width:1,height:1.65},'minecraft:physics':{has_gravity:false,has_collision:true},'minecraft:health':{value:20,max:20}},
 component_groups:{'modelling:charge':timer(durations.attack,'modelling:reset'),'modelling:fade':timer(durations.death+.25,'modelling:remove'),'modelling:gone':{'minecraft:instant_despawn':{}}},
 events:{
  'modelling:attack':{add:{component_groups:['modelling:charge']},set_property:{[flag]:true}},
  'modelling:reset':{remove:{component_groups:['modelling:charge']},set_property:{[flag]:false}},
  'modelling:death':{remove:{component_groups:['modelling:charge']},add:{component_groups:['modelling:fade']},set_property:{[flag]:false,[dying]:true}},
  'modelling:remove':{add:{component_groups:['modelling:gone']}}
 }
}})
const version=[1,8,0],pack={}
for(const p of ['BP','RP']){
 json(p+'/manifest.json',{format_version:2,header:{name:'Void Watcher '+p,description:'Floating eye with a charged attack',uuid:uuid(p),version,min_engine_version:[1,21,90]},modules:[{type:p==='BP'?'data':'resources',uuid:uuid(p+'module'),version}],...(p==='BP'?{dependencies:[{uuid:uuid('RP'),version}]}:{})})
 fs.mkdirSync(p+'/texts',{recursive:true})
 save(p+'/texts/en_US.lang','entity.modelling:void_watcher.name=Void Watcher\nitem.spawn_egg.entity.modelling:void_watcher.name=Spawn Void Watcher\n')
 json(p+'/texts/languages.json',['en_US'])
 for(const f of fs.readdirSync(p,{recursive:true}))if(fs.statSync(p+'/'+f).isFile())pack[p+'/'+f.replaceAll('\\','/')]=fs.readFileSync(p+'/'+f)
}
save('./void_watcher.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
