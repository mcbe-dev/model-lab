import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint,emissive,keyIcon} from './paint.mjs'
import {animate} from './motion.mjs'
process.chdir(import.meta.dirname)
const root=id=>id==='treasure_trove'?'.':id
const write=(f,b)=>{fs.mkdirSync(path.dirname(f),{recursive:true});if(!fs.existsSync(f)||!fs.readFileSync(f).equals(b))fs.writeFileSync(f,b)}
const uuid=seed=>createHash('sha256').update('modelling.treasure_trove.'+seed).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const encode=x=>Buffer.isBuffer(x)?x:Buffer.from((typeof x==='string'?x:JSON.stringify(x,null,2))+'\n')
const open='action.interact.modelling.unlock_chest=Unlock'
function bundle(id,title,files,entries){
 const version=[1,0,0],lang=[]
 for(const p of entries){
  const ns='modelling:'+p.id
  if(p.mob)lang.push('entity.'+ns+'.name='+p.title,'item.spawn_egg.entity.'+ns+'.name=Spawn '+p.title)
  lang.push('item.modelling:'+p.key.id+'.name='+p.key.name)
 }
 lang.push(open)
 // One item atlas lists every key in the archive.
 files['RP/textures/item_texture.json']={resource_pack_name:title,texture_name:'atlas.items',texture_data:Object.fromEntries(entries.map(p=>['modelling_'+p.key.id,{textures:'textures/items/'+p.key.id}]))}
 for(const side of ['BP','RP']){
  const rp=side==='RP'
  files[side+'/manifest.json']={format_version:2,header:{name:title+' '+side,description:'Treasure Trove • '+title,uuid:uuid(id+side),version,min_engine_version:[1,21,90]},modules:[{type:rp?'resources':'data',uuid:uuid(id+side+'module'),version}],...rp?{}:{dependencies:[{uuid:uuid(id+'RP'),version}]}}
  files[side+'/texts/languages.json']=['en_US']
  files[side+'/texts/en_US.lang']=lang.join('\n')
 }
 const pack={}
 for(const [key,data] of Object.entries(files)){
  pack[key]=encode(data)
  if(id!=='treasure_trove')write(root(id)+'/'+key,pack[key])
 }
 write(root(id)+'/'+id+'.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
}
const all={}
for(const p of products){
 const {id,title,mob,bones}=p,ns='modelling:'+id,geo='geometry.modelling.'+id,kind=mob?'entity':'blocks'
 // The hidden key is checked on its own so the lock never pushes it around.
 separateFaces(id,bones.filter(b=>b.name!=='key'))
 separateFaces(id+' key',bones.filter(b=>b.name==='key'))
 const im=paint(p),groups=new Map()
 const png=PNG.sync.write(im),{width,height}=im
 const elements=[],outliner=[],animations=[],files={}
 for(const bone of bones){
  const [x,y,z]=bone.pivot,origin=[-x,y,z],children=[]
  const group={name:bone.name,origin,uuid:uuid(id+bone.name),children}
  groups.set(bone.name,group)
  if(bone.parent)groups.get(bone.parent).children.push(group)
  else outliner.push(group)
  for(const cube of bone.cubes){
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
 const description={identifier:geo,texture_width:width,texture_height:height}
 if(mob)Object.assign(description,{visible_bounds_width:3,visible_bounds_height:3,visible_bounds_offset:[0,1,0]})
 files['RP/models/'+kind+'/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description,bones}]}
 files['RP/textures/entity/'+id+'.png']=emissive(im)
  const clips=animate(p),aliases={}
  for(const [name,clip] of Object.entries(clips)){
   aliases[name.split('.').at(-1)]=name
   const animators={}
   for(const [bone,tracks] of Object.entries(clip.bones)){
    const keyframes=[]
    animators[uuid(id+bone)]={name:bone,type:'bone',keyframes}
    // Expression tracks become one Blockbench keyframe with the same MoLang.
    const neg=v=>typeof v!=='string'?String(-v):v==='0'?'0':v.includes('; return -')?v.replace('; return -','; return '):v.includes('; return ')?v.replace('; return ','; return -'):v.startsWith('-')?v.slice(1):'-'+v
    for(const [channel,track] of Object.entries(tracks))for(const [time,v] of Array.isArray(track)?[['0',track]]:Object.entries(track)){
     keyframes.push({channel,time:+time,uuid:uuid(name+bone+channel+time),interpolation:'linear',data_points:[{x:channel==='scale'?String(v[0]):neg(v[0]),y:channel==='rotation'?neg(v[1]):String(v[1]),z:String(v[2])}]})
    }
   }
   animations.push({name,uuid:uuid(name),length:clip.animation_length,loop:clip.loop===true?'loop':clip.loop?'hold':'once',snapping:20,animators})
  }
  files['RP/animations/'+id+'.animation.json']={format_version:'1.8.0',animations:clips}
 const ctl='controller.animation.modelling.'+id,rc='controller.render.modelling.'+id
 const opened="q.property('modelling:open')",blend={blend_transition:.15,blend_via_shortest_path:true}
 const done=next=>({[next]:'q.all_animations_finished'})
 // The behavior pack sets modelling:open on interaction and clears it eight seconds later.
 files['RP/animation_controllers/'+id+'.json']={format_version:'1.10.0',animation_controllers:{[ctl]:{initial_state:'idle',states:{
  idle:{animations:['idle'],...blend,transitions:[{unlock:opened},{hit:'v.hurt'}]},
  unlock:{animations:['unlock'],...blend,transitions:[done('open')]},
  open:{animations:['open'],blend_transition:.05,blend_via_shortest_path:true,transitions:[done('opened')]},
  opened:{animations:['opened'],blend_transition:.1,blend_via_shortest_path:true,transitions:[{close:'!'+opened}]},
  close:{animations:['close'],blend_transition:.1,blend_via_shortest_path:true,transitions:[{unlock:opened+' && q.all_animations_finished'},done('idle')]},
  hit:{animations:['hit'],transitions:[{unlock:opened},done('idle')]}
 }}}}
 files['RP/render_controllers/'+id+'.json']={format_version:'1.8.0',render_controllers:{[rc]:{geometry:'Geometry.default',materials:[{'*':'Material.default'}],textures:['Texture.default']}}}
 files['RP/entity/'+id+'.entity.json']={format_version:'1.10.0','minecraft:client_entity':{description:{
  identifier:ns,geometry:{default:geo},textures:{default:'textures/entity/'+id},materials:{default:'entity_emissive_alpha'},
  animations:{...aliases,state:ctl},scripts:{
   // q.hurt_time stays at 0 for these entities in Bedrock 1.26.71.1, so a drop in synced health marks a hit.
   pre_animation:['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;'],
   animate:['state']},render_controllers:[rc],
  spawn_egg:{base_color:p.color,overlay_color:p.spot}
 }}}
 // Only the matching key opens the chest, and the interaction uses it up.
 const key='modelling:'+p.key.id
 const flag={all_of:[{test:'bool_property',subject:'self',domain:'modelling:open',value:false},{test:'has_equipment',subject:'other',domain:'hand',value:key}]}
 files['BP/items/'+p.key.id+'.json']={format_version:'1.21.90','minecraft:item':{description:{identifier:key,menu_category:{category:'items'}},components:{'minecraft:icon':'modelling_'+p.key.id,'minecraft:display_name':{value:'item.'+key+'.name'},'minecraft:max_stack_size':16}}}
 files['RP/textures/items/'+p.key.id+'.png']=PNG.sync.write(keyIcon(p.key))
 files['BP/entities/'+id+'.json']={format_version:'1.21.90','minecraft:entity':{
  description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,
   properties:{'modelling:open':{type:'bool',default:false,client_sync:true}}},
  component_groups:{'modelling:opened':{'minecraft:timer':{time:8,looping:false,time_down_event:{event:'modelling:close',target:'self'}}}},
  components:{'minecraft:type_family':{family:['modelling_chest','inanimate']},'minecraft:physics':{},'minecraft:persistent':{},
   'minecraft:health':{value:40,max:40},'minecraft:collision_box':p.collision,'minecraft:knockback_resistance':{value:1},
   'minecraft:pushable':{is_pushable:false,is_pushable_by_piston:true},
   'minecraft:interact':{interactions:[{on_interact:{filters:flag,event:'modelling:open',target:'self'},use_item:true,swing:true,interact_text:'action.interact.modelling.unlock_chest'}]}},
  events:{
   'modelling:open':{set_property:{'modelling:open':true},add:{component_groups:['modelling:opened']}},
   'modelling:close':{set_property:{'modelling:open':false},remove:{component_groups:['modelling:opened']}}
  }
 }}

 write(root(id)+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:mob?'bedrock':'bedrock_block',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[3,3,1],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations}))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
bundle('treasure_trove','Treasure Trove',all,products)
