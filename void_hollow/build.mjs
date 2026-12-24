import {installParticles} from './particles.mjs'
import {installPortal,mergeMaterials} from './portal.mjs'
import {drive} from './rotor.mjs'
import {driveMachine} from './machines.mjs'
import {sprites,paintFx,fxTracks,hideInEditor} from './fx.mjs'
import {material} from './material.mjs'
import {arm} from './combat.mjs'
import {reserve,paintFrames,frameKeys,energy,installLight,timerScripts} from './eyes.mjs'
import {locomotion} from '../_motion/gaits.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {execFileSync} from 'node:child_process'
import {zipSync,unzipSync} from 'fflate'
import {products} from './models.mjs'
import {separateFaces} from '../_build/depth.mjs'
import {clearance,lift} from './spacing.mjs'
import {paint} from './paint.mjs'
import {repaint,blockRules,items,itemIcon,enlargeIcon} from './blocks.mjs'
import {animate} from './motion.mjs'
import {models} from './held.mjs'
import {sensor,living,grounded} from './sensor-build.mjs'
import {karts} from './karts.mjs'
import {buildKart} from './kart-build.mjs'
process.chdir(import.meta.dirname)
const root=id=>id==='void_hollow'?'.':id
const write=(f,b)=>{fs.mkdirSync(path.dirname(f),{recursive:true});if(!fs.existsSync(f)||!fs.readFileSync(f).equals(b))fs.writeFileSync(f,b)}
const uuid=seed=>createHash('sha256').update('modelling.hollow.'+seed).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const encode=x=>Buffer.isBuffer(x)?x:Buffer.from((typeof x==='string'?x:JSON.stringify(x,null,2))+'\n')
function bundle(id,title,files,entries){
 const version=id==='void_hollow'?[1,12,0]:entries[0].adult?[2,5,0]:entries[0].mob?(files['RP/materials/entity.material']?[1,6,0]:[1,5,0]):[1,0,0]
 const atlas={},icons={},lang=[]
 for(const p of entries){
  const ns='modelling:'+p.id
  if(p.item){
   lang.push('item.'+ns+'.name='+p.title)
   icons['modelling_'+p.id]={textures:'textures/items/'+p.id}
  }else if(p.mob)lang.push('entity.'+ns+'.name='+p.title,'item.spawn_egg.entity.'+ns+'.name=Spawn '+p.title)
  else{
   lang.push('tile.'+ns+'.name='+p.title)
   atlas['modelling_'+p.id]={textures:'textures/blocks/'+p.id}
  }
 }
 if(Object.keys(icons).length)files['RP/textures/item_texture.json']={resource_pack_name:id,texture_name:'atlas.items',texture_data:icons}
 if(Object.keys(atlas).length)files['RP/textures/terrain_texture.json']={resource_pack_name:id,texture_name:'atlas.terrain',padding:8,num_mip_levels:4,texture_data:atlas}
 for(const side of ['BP','RP']){
  const rp=side==='RP'
  files[side+'/manifest.json']={format_version:2,header:{name:title+' '+side,description:'Void Hollow • '+title,uuid:uuid(id+side),version,min_engine_version:[1,21,90]},modules:[{type:rp?'resources':'data',uuid:uuid(id+side+'module'),version}],...rp?{}:{dependencies:[{uuid:uuid(id+'RP'),version}]}}
  files[side+'/texts/languages.json']=['en_US']
  files[side+'/texts/en_US.lang']=lang.join('\n')
 }
 const pack={}
 for(const [key,data] of Object.entries(files)){
  pack[key]=encode(data)
  if(id!=='void_hollow')write(root(id)+'/'+key,pack[key])
 }
 write(root(id)+'/'+id+'.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
}
// Blockbench elements and groups mirror the exported X axis.
function outline(id,bones){
 const elements=[],outliner=[],groups={}
 for(const bone of bones){
  const [x,y,z]=bone.pivot,origin=[-x,y,z],children=[]
  const group=groups[bone.name]={name:bone.name,origin,uuid:uuid(id+bone.name),children}
  ;(bone.parent?groups[bone.parent].children:outliner).push(group)
  for(const cube of bone.cubes??[]){
   const {origin:[a,b,c],size:[w,h,d],uv,paint}=cube
   const key=uuid(id+'cube'+elements.length)
   children.push(key)
   elements.push({inflate:cube.inflate,name:paint+'_'+elements.length,type:'cube',uuid:key,from:[-a-w,b,c],to:[-a,b+h,c+d],origin,box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))})
   if(cube.rotation){
    const [rx,ry,rz]=cube.rotation,[cx,cy,cz]=cube.pivot
    Object.assign(elements.at(-1),{origin:[-cx,cy,cz],rotation:[-rx,-ry,rz]})
   }
   delete cube.paint
  }
 }
 return {elements,outliner,groups:Object.values(groups)}
}
// Blockbench mirrors X in its keyframes as well. Rigs with nested bones follow that rule.
function editorPoint({nested},channel,[x,y,z]){
 const flip=nested&&channel!=='scale'
 return {x:String(flip?-x||0:x),y:String(flip&&channel==='rotation'?-y||0:y),z:String(z)}
}
const all={}
// HOLLOW_RIG=a,b builds only those members and leaves every other entry of the collection alone.
const only=process.env.HOLLOW_RIG?.split(',')
const chosen=list=>only?list.filter(p=>only.includes(p.id)):list
for(const p of chosen(products)){
 const {id,title,mob,bones}=p,ns='modelling:'+id,geo='geometry.modelling.'+id,kind=mob?'entity':'blocks'
 separateFaces(id,bones,{step:clearance(id),block:!mob})
 if(mob){
  arm(p)
  bones.push({name:'portal',pivot:[0,0,0],cubes:[]})
 }
 const fx=mob&&sprites(bones)
 const slot=mob&&reserve(bones),im=paint(p),layers=mob&&paintFrames(im,bones,slot,lift(id))
 if(mob)paintFx(im,fx)
 else repaint(im,p)
 const png=PNG.sync.write(im),{width,height}=im
 const animations=[],files={},{elements,outliner,groups}=outline(id,bones)
 const description={identifier:geo,texture_width:width,texture_height:height}
 if(mob)Object.assign(description,{visible_bounds_width:p.boss?36:12,visible_bounds_height:p.boss?18:6,visible_bounds_offset:[0,1,0]})
 files['RP/models/'+kind+'/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description,bones}]}
 if(!mob)files['RP/textures/'+kind+'/'+id+'.png']=png
 if(mob){
  const clips=animate(p),aliases={}
  installLight(id,clips)
  for(const [name,clip] of Object.entries(clips)){
   const action=name.split('.').at(-1)
   Object.assign(clip.bones,fxTracks(p,action,clip))
   if(['death','summon','idle'].includes(action))layers.forEach(({name},i)=>clip.bones[name]={position:Object.fromEntries(frameKeys(i,action,clip.animation_length,id).map(([t,v])=>[t.toFixed(2),v]))})
   aliases[name.split('.').at(-1)]=name
   const animators={}
   for(const [bone,tracks] of Object.entries(clip.bones)){
    const keyframes=[]
    animators[uuid(id+bone)]={name:bone,type:'bone',keyframes}
    for(const [channel,track] of Object.entries(tracks))for(const [time,v] of Object.entries(track)){
     keyframes.push({channel,time:+time,uuid:uuid(name+bone+channel+time),interpolation:'linear',data_points:[editorPoint(p,channel,v)]})
    }
   }
   if(action==='hit')hideInEditor(animators,name=>uuid(id+name))
   animations.push({name,uuid:uuid(name),length:clip.animation_length,loop:clip.loop===true?'loop':clip.loop?'hold':'once',snapping:20,animators})
  }
  files['RP/animations/'+id+'.animation.json']={format_version:'1.8.0',animations:clips}
  const particle_effects=installParticles({id,bones,elements,groups,clips:animations,animations:clips,uuid,save:(key,data)=>files[key]=data})
  const ctl='controller.animation.modelling.'+id,attacking="q.property('modelling:attacking')"
  const ranged="q.property('modelling:ranged')",dead="!q.is_alive || q.property('modelling:dying')"
  const priority=[{death:dead},{ranged},{attack:attacking}]
  const duration=type=>clips[aliases[type]].animation_length
  const timer=(time,event='modelling:reset')=>({'minecraft:timer':{time,looping:false,time_down_event:{event,target:'self'}}})
  const sync={type:'bool',default:false,client_sync:true}
  const reset={'modelling:attacking':false,'modelling:ranged':false}
  files['RP/animation_controllers/'+id+'.json']={format_version:'1.10.0',animation_controllers:{
   [ctl]:{initial_state:'summon',states:{
    summon:{on_entry:['v.void_wake = 0.0;'],on_exit:['v.void_wake = 3.0;'],animations:['summon'],transitions:[...priority,{idle:'q.all_animations_finished'}]},
    ...locomotion(id,{animations:['idle'],on_exit:['v.void_light = 0.0;'],transitions:[...priority]}),
    attack:{animations:['attack'],on_exit:['v.void_light = 0.0;'],blend_transition:.18,blend_via_shortest_path:true,transitions:[{death:dead},{ranged},{idle:'!'+attacking}]},
    ranged:{animations:['ranged'],on_exit:['v.void_light = 0.0;'],blend_transition:.15,blend_via_shortest_path:true,transitions:[{death:dead},{attack:attacking},{idle:'!'+ranged}]},
    death:{animations:['death']}
   }},
   [ctl+'.reaction']:{initial_state:'ready',states:{
    ready:{transitions:[{hurt:'v.hurt && q.is_alive'}]},
    hurt:{animations:['hit'],on_exit:['v.void_hit = 0.0;'],blend_transition:.08,blend_via_shortest_path:true,transitions:[{ready:'!q.is_alive || q.all_animations_finished'}]}
   }}
  }}
  const rc='controller.render.modelling.'+id,fx=energy(im,bones,id,(k,v)=>files[k]=v)
  files['RP/render_controllers/'+id+'.json']={format_version:'1.8.0',render_controllers:{[rc]:{geometry:'Geometry.default',materials:[{'*':'Material.default'}],...fx.controller}}}
  files['RP/entity/'+id+'.entity.json']={format_version:'1.10.0','minecraft:client_entity':{description:{
   identifier:ns,particle_effects,geometry:{default:geo},textures:fx.textures,materials:{default:material},
   animations:{...aliases,state:ctl,reaction:ctl+'.reaction'},scripts:{...timerScripts(dead,duration('death')),animate:['state','reaction']},render_controllers:[rc],
   spawn_egg:{base_color:'#231833',overlay_color:'#dc48ee'}
  }}}
  if(id==='eclipse_engine')drive(clips,files['RP/animation_controllers/'+id+'.json'].animation_controllers[ctl].states,files['RP/entity/'+id+'.entity.json']['minecraft:client_entity'].description.scripts)
  if(p.machine)driveMachine(p,clips,files['RP/animation_controllers/'+id+'.json'].animation_controllers[ctl].states,files['RP/entity/'+id+'.entity.json']['minecraft:client_entity'].description.scripts)
  installPortal(id,files)
  files['BP/entities/'+id+'.json']={format_version:'1.21.90','minecraft:entity':{
   description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,properties:{'modelling:attacking':sync,'modelling:ranged':sync,'modelling:dying':sync}},
   components:sensor({...(p.young?{'minecraft:scale':{value:1/3}}:{}),'minecraft:physics':{has_gravity:!p.airborne&&id!=='gloom_moth',has_collision:true},'minecraft:health':{value:p.young?40:p.boss?400:20,max:p.young?40:p.boss?400:20},'minecraft:collision_box':p.collision??{width:id==='rift_skitter'?1.35:1.1,height:id==='rift_skitter'?.85:id==='gloom_moth'?1.65:2.45}}),
   component_groups:{
    'modelling:action':timer(duration('attack')),'modelling:cast':timer(duration('ranged')),
    'modelling:fade':{...timer(duration('death')+.25,'modelling:remove'),...grounded},'modelling:gone':{'minecraft:instant_despawn':{}}
   },
   events:living({
    'modelling:attack':{remove:{component_groups:['modelling:cast']},add:{component_groups:['modelling:action']},set_property:{...reset,'modelling:attacking':true}},
    'modelling:ranged':{remove:{component_groups:['modelling:action']},add:{component_groups:['modelling:cast']},set_property:{...reset,'modelling:ranged':true}},
    'modelling:reset':{remove:{component_groups:['modelling:action','modelling:cast']},set_property:reset},
    'modelling:death':{remove:{component_groups:['modelling:action','modelling:cast']},add:{component_groups:['modelling:fade']},set_property:{...reset,'modelling:dying':true}},
    'modelling:remove':{add:{component_groups:['modelling:gone']}}
   })
  }}
 }else{
  // Full building cubes are solid and block light. The decorations keep their own boxes.
  const rule=blockRules[id],full=rule?.collision===true,box={origin:[-8,0,-8],size:[16,16,16]}
  files['BP/blocks/'+id+'.json']={format_version:'1.21.90','minecraft:block':{description:{identifier:ns,menu_category:{category:rule?'construction':'nature'}},components:{
   'minecraft:geometry':geo,'minecraft:material_instances':{'*':{texture:'modelling_'+id,render_method:'opaque'}},
   'minecraft:light_emission':p.light,'minecraft:light_dampening':full?15:0,
   'minecraft:selection_box':full?box:rule?.selection??{origin:[-7,0,-7],size:[14,16,14]},
   'minecraft:collision_box':full?box:rule?rule.collision:false,
   'minecraft:destructible_by_mining':{seconds_to_destroy:rule?.seconds??1}
  }}}
 }
 write(root(id)+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:mob?'bedrock':'bedrock_block',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:p.boss?[36,18,1]:mob?[12,6,1]:[6,5,1],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations}))
 const {'RP/materials/entity.material':materials,...assets}=files
 mergeMaterials(all,materials)
 Object.assign(all,assets)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
// Items keep their 16x16 inventory icon and hold a modeled prop through an attachable.
for(const item of chosen(items)){
 const {id,title}=item,ns='modelling:'+id,icon=itemIcon(item),geo='geometry.modelling.'+id
 const {bones,hold}=models[id](),body=bones.filter(b=>b.cubes)
 separateFaces(id,body,{step:clearance(id)})
 const im=paint({bones:body})
 repaint(im,{bones:body})
 const png=PNG.sync.write(im),{width,height}=im
 const {elements,outliner}=outline(id,bones)
 const components={'minecraft:icon':'modelling_'+id,'minecraft:display_name':{value:'item.'+ns+'.name'},'minecraft:max_stack_size':item.stack}
 if(item.hand)components['minecraft:hand_equipped']=true
 if(item.food)Object.assign(components,{'minecraft:food':item.food,'minecraft:use_animation':item.anim,'minecraft:use_modifiers':{use_duration:1.6,movement_modifier:.35}})
 // Bedrock evaluates each Molang channel once per frame. The branch picks the camera pose.
 const branch=k=>[0,1,2].map(i=>'c.is_first_person ? '+hold.first[k][i]+' : '+hold.third[k][i])
 const files={
  ['BP/items/'+id+'.json']:{format_version:'1.21.90','minecraft:item':{description:{identifier:ns,menu_category:{category:item.category}},components}},
  ['RP/textures/items/'+id+'.png']:PNG.sync.write(icon),
  ['RP/textures/entity/'+id+'.png']:png,
  ['RP/models/entity/'+id+'.geo.json']:{format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:width,texture_height:height,visible_bounds_width:2,visible_bounds_height:2,visible_bounds_offset:[0,.5,0]},bones}]},
  ['RP/animations/'+id+'.animation.json']:{format_version:'1.10.0',animations:{['animation.modelling.'+id+'.hold']:{loop:true,bones:{grip_root:{position:{'0.0':branch(0)},rotation:{'0.0':branch(1)}}}}}},
  ['RP/attachables/'+id+'.json']:{format_version:'1.10.0','minecraft:attachable':{description:{
   identifier:ns,materials:{default:'entity_alphatest',enchanted:'entity_alphatest_glint'},
   textures:{default:'textures/entity/'+id,enchanted:'textures/misc/enchanted_item_glint'},
   geometry:{default:geo},render_controllers:['controller.render.item_default'],
   animations:{hold:'animation.modelling.'+id+'.hold'},scripts:{animate:['hold']}
  }}}
 }
 write(id+'/previews/'+id+'-icon.png',PNG.sync.write(enlargeIcon(icon)))
 write(id+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[2,2,.5],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:[]}))
 Object.assign(all,files)
 bundle(id,title,files,[{...item,item:true}])
 console.log(id,'item',width,height,elements.length)
}
// Racing karts are rideable machines with their own clips, layers and controllers.
for(const k of chosen(karts)){
 const {id,title}=k,{files,elements,outliner,animations,width,height,editorPng}=buildKart(k,uuid)
 write(id+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[6,6,2],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+editorPng.toString('base64')}],animations}))
 Object.assign(all,files)
 bundle(id,title,files,[k])
 console.log(id,'kart',width,height,elements.length)
}
// Rebuild the standalone rig first. Only the collection owns manifests and language tables.
if(!only)execFileSync(process.execPath,['void_watcher/build.mjs'],{stdio:'inherit'})
const source=only?'void_hollow.mcaddon':'void_watcher/void_watcher.mcaddon'
for(const [key,data] of Object.entries(unzipSync(fs.readFileSync(source)))){
 if(key==='RP/materials/entity.material'){mergeMaterials(all,JSON.parse(Buffer.from(data)));continue}
 if(key.endsWith('/manifest.json')||key.includes('/texts/')||only&&key in all)continue
 if(key in all&&Buffer.isBuffer(all[key])&&all[key].equals(Buffer.from(data)))continue
 if(key in all)throw Error('Duplicate collection path '+key)
 all[key]=Buffer.from(data)
}
bundle('void_hollow','Void Hollow',all,[...products,...karts,...items.map(i=>({...i,item:true})),{id:'void_watcher',title:'Void Watcher',mob:true}])
