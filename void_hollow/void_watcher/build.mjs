import {installPortal} from '../portal.mjs'
import {installParticles} from '../particles.mjs'
import {sprites,paintFx,fxTracks,hideInEditor} from '../fx.mjs'
import {material} from '../material.mjs'
import {lift} from '../spacing.mjs'
import {reserve,paintFrames,frameKeys,energy,installLight,timerScripts} from '../eyes.mjs'
import {locomotion} from '../../_motion/gaits.mjs'
import {installDust} from './dust.mjs'
import {animate,durations} from './motion.mjs'
import {sensor,living,grounded} from '../sensor-build.mjs'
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
import {ivory} from './palette.mjs'
import {carve,moonParts,coreParts} from './shell.mjs'
const icon=img(16)
const rows=['................','..xxx......xxx..','..xPx......xpx..','..xxx######xxx..','...#bbbbbbbb#...','...#bPPppPPb#...','...#bPpvvpPb#...','...#bpvxxvpb#...','...#bpvxxvpb#...','...#bPpvvpPb#...','...#bPPppPPb#...','...#bbbbbbbb#...','..xxx######xxx..','..xpx......xPx..','..xxx......xxx..','................']
rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')pixel(icon,x,y,({x:'100b1d','#':'0c0914',b:'332742',P:'fb93ff',p:'d443ed',v:'73258c'})[c])}))
for(const s of [-1,1]){
 const x=s<0?5:10
 pixel(icon,x,3,ivory[3]);pixel(icon,x,2,ivory[5])
}
save('./void_watcher.png',PNG.sync.write(icon))
const bones=[],groups=[],elements=[]
// Store one bone with its boxes. Boxes are given from the pivot, and the editor mirrors X.
function part(name,pivot,parts){
 const cubes=[],children=[]
 for(const {key,at,size,uv,rule} of parts){
  const origin=at.map((n,i)=>n+pivot[i]),id=uuid('cube'+name+key)
  const from=[-origin[0]-size[0],origin[1],origin[2]]
  cubes.push({origin,size,uv})
  children.push(id)
  elements.push({name:key,type:'cube',uuid:id,from,to:from.map((n,i)=>n+size[i]),origin:[-pivot[0]||0,...pivot.slice(1)],box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(f=>[f,{texture:0,uv:[0,0,1,1]}]))})
  carve(uv,size,rule,(x,y,hex)=>pixel(atlas,x,y,hex))
 }
 bones.push({name,pivot,cubes})
 groups.push({name,origin:[-pivot[0]||0,...pivot.slice(1)],uuid:uuid(name),children})
}
part('core',[0,18,0],coreParts)
// The orbiters stay unadorned. Each one lost a different corner of its frame.
const moons=[[-15.5,12,-5],[15.5,12,6],[15.5,-12,-5],[-15.5,-12,6]]
moons.forEach(([x,y,z],i)=>part('satellite_'+i,[x,18+y,z],moonParts(i)))
bones.push({name:'bolt',pivot:[0,18,0],cubes:[]})
groups.push({name:'bolt',origin:[0,18,0],uuid:uuid('bolt'),children:[]})
const layers=paintFrames(atlas,bones,reserve(bones,true),lift(id))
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
const origin=[0,0,0]
bones.push({name:'portal',pivot:origin,cubes:[]})
groups.push({name:'portal',origin,uuid:uuid('portal'),children:[]})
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
hideInEditor(clips.find(c=>c.name.endsWith('.hit')).animators,uuid)
for(const action of ['death','summon','idle']){
 const put=writers['animation.modelling.'+id+'.'+action]
 layers.forEach(({name},i)=>put(name,'position',frameKeys(i,action,durations[action],id)))
}
const party={bones,elements,groups,clips,animations,uuid}
const particle_effects=installParticles({...party,id,save,aliases:installDust(party)})
json('RP/models/entity/'+id+'.geo.json',{format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:256,texture_height:256,visible_bounds_width:8,visible_bounds_height:4,visible_bounds_offset:[0,1.125,-1]},bones}]})
json('RP/animations/'+id+'.animation.json',{format_version:'1.8.0',animations})
json(id+'.bbmodel',{meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[8,4,1.125],resolution:{width:256,height:256},elements,outliner:groups,textures:[{name:id+'.png',id:'0',uuid:uuid('tex'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:clips})

const ctl='controller.animation.modelling.'+id,flag='modelling:attacking',dying='modelling:dying'
const test="q.property('"+flag+"')",dead="!q.is_alive || q.property('"+dying+"')"
const flinch=ctl+'.flinch'
json('RP/animation_controllers/'+id+'.json',{format_version:'1.10.0',animation_controllers:{
 [ctl]:{initial_state:'summon',states:{
  summon:{on_entry:['v.void_wake = 0.0;'],on_exit:['v.void_wake = 3.0;'],animations:['summon'],blend_transition:.1,blend_via_shortest_path:true,transitions:[{death:dead},{attack:test},{idle:'q.all_animations_finished'}]},
  ...locomotion(id,{animations:['idle'],on_exit:['v.void_light = 0.0;'],transitions:[{death:dead},{attack:test}]}),
  attack:{animations:['attack'],on_exit:['v.void_light = 0.0;'],blend_transition:.25,blend_via_shortest_path:true,transitions:[{death:dead},{idle:'!'+test}]},
  death:{animations:['death']}
 }},
 [flinch]:{initial_state:'ready',states:{
  ready:{transitions:[{hit:'v.hurt && !('+dead+')'}]},
  hit:{animations:['hit'],on_exit:['v.void_hit = 0.0;'],blend_transition:.1,blend_via_shortest_path:true,transitions:[{ready:dead},{ready:'q.all_animations_finished'}]}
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
 scripts:{...timerScripts(dead,durations.death),animate:['state','flinch']},render_controllers:[rc],spawn_egg:{base_color:'#20182e',overlay_color:'#d839ee'}
}}})
const timer=(time,event)=>({'minecraft:timer':{looping:false,time,time_down_event:{event,target:'self'}}})
const sync={type:'bool',default:false,client_sync:true}
json('BP/entities/'+id+'.json',{format_version:'1.21.90','minecraft:entity':{
 description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,properties:{[flag]:sync,[dying]:sync}},
 components:sensor({'minecraft:collision_box':{width:1,height:1.65},'minecraft:physics':{has_gravity:false,has_collision:true},'minecraft:health':{value:20,max:20}}),
 component_groups:{'modelling:charge':timer(durations.attack,'modelling:reset'),'modelling:fade':{...timer(durations.death+.25,'modelling:remove'),...grounded},'modelling:gone':{'minecraft:instant_despawn':{}}},
 events:living({
  'modelling:attack':{add:{component_groups:['modelling:charge']},set_property:{[flag]:true}},
  'modelling:reset':{remove:{component_groups:['modelling:charge']},set_property:{[flag]:false}},
  'modelling:death':{remove:{component_groups:['modelling:charge']},add:{component_groups:['modelling:fade']},set_property:{[flag]:false,[dying]:true}},
  'modelling:remove':{add:{component_groups:['modelling:gone']}}
 })
}})
const assets={}
for(const file of ['entity/'+id+'.entity.json','models/entity/'+id+'.geo.json','animations/'+id+'.animation.json','render_controllers/'+id+'.json']){
 assets['RP/'+file]=JSON.parse(fs.readFileSync('RP/'+file))
}
assets['RP/textures/entity/'+id+'.png']=fs.readFileSync('RP/textures/entity/'+id+'.png')
installPortal(id,assets)
for(const [file,value] of Object.entries(assets))Buffer.isBuffer(value)?save(file,value):json(file,value)
const version=[1,10,0],pack={}
for(const p of ['BP','RP']){
 json(p+'/manifest.json',{format_version:2,header:{name:'Void Watcher '+p,description:'Floating eye with a charged attack',uuid:uuid(p),version,min_engine_version:[1,21,90]},modules:[{type:p==='BP'?'data':'resources',uuid:uuid(p+'module'),version}],...(p==='BP'?{dependencies:[{uuid:uuid('RP'),version}]}:{})})
 fs.mkdirSync(p+'/texts',{recursive:true})
 save(p+'/texts/en_US.lang','entity.modelling:void_watcher.name=Void Watcher\nitem.spawn_egg.entity.modelling:void_watcher.name=Spawn Void Watcher\n')
 json(p+'/texts/languages.json',['en_US'])
 for(const f of fs.readdirSync(p,{recursive:true}))if(fs.statSync(p+'/'+f).isFile())pack[p+'/'+f.replaceAll('\\','/')]=fs.readFileSync(p+'/'+f)
}
save('./void_watcher.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
