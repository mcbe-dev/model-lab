import {arm,scripts} from './combat.mjs'
import {drive} from './rotor.mjs'
import {expire} from './death.mjs'
import {fireAtlas,installFire} from './fire.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint,emissive} from './paint.mjs'
import {animate} from './motion.mjs'
import {blocks,paintBlock} from './blocks.mjs'
import {items,itemFiles,icon} from './items.mjs'
import {wire,ride} from './karts.mjs'
import {installThrust,stripMesh} from './kart-thrust.mjs'
import {wireSpins} from './spin.mjs'
process.chdir(import.meta.dirname)
// Named ids build only those members and leave the combined add-on alone.
const only=new Set(process.argv.slice(2)),skipped=id=>only.size>0&&!only.has(id)
const root=id=>id==='meridian_vault'?'.':id
const write=(f,b)=>{fs.mkdirSync(path.dirname(f),{recursive:true});if(!fs.existsSync(f)||!fs.readFileSync(f).equals(b))fs.writeFileSync(f,b)}
const uuid=seed=>createHash('sha256').update('modelling.meridian.'+seed).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const encode=x=>Buffer.isBuffer(x)?x:Buffer.from((typeof x==='string'?x:JSON.stringify(x,null,2))+'\n')
function bundle(id,title,files,entries){
 const fresh=[...blocks,...items].some(p=>p.id===id)
 // A module may carry its own version once its model or clips have been revised.
 const version=id==='meridian_vault'?[1,7,0]:entries.length===1&&entries[0].version?entries[0].version:items.some(p=>p.id===id)?[1,1,0]:fresh||products.some(p=>p.id===id&&p.menagerie)?[1,0,0]:['aeon_spindle','brass_carillon','seraph_lens','archive_scribe'].includes(id)?[1,1,1]:id==='escapement_crab'?[1,0,0]:['zenith_keeper','vigil_cantor'].includes(id)?[1,1,1]:[1,1,0],lang=[]
 for(const p of entries){
  const ns='modelling:'+p.id
  if(p.mob)lang.push('entity.'+ns+'.name='+p.title,'item.spawn_egg.entity.'+ns+'.name=Spawn '+p.title)
  else lang.push((p.draw?'item.':'tile.')+ns+'.name='+p.title)
 }
 const tiles=entries.filter(p=>!p.mob&&!p.draw),icons=entries.filter(p=>p.draw)
 if(tiles.length)files['RP/textures/terrain_texture.json']={resource_pack_name:id,texture_name:'atlas.terrain',padding:8,num_mip_levels:4,texture_data:Object.fromEntries(tiles.map(p=>['modelling_'+p.id,{textures:'textures/blocks/'+p.id}]))}
 if(icons.length)files['RP/textures/item_texture.json']={resource_pack_name:id,texture_name:'atlas.items',texture_data:Object.fromEntries(icons.map(p=>['modelling_'+p.id,{textures:'textures/items/'+p.id}]))}
 for(const side of ['BP','RP']){
  const rp=side==='RP'
  files[side+'/manifest.json']={format_version:2,header:{name:title+' '+side,description:'Meridian Vault • '+title,uuid:uuid(id+side),version,min_engine_version:[1,21,90]},modules:[{type:rp?'resources':'data',uuid:uuid(id+side+'module'),version}],...rp?{}:{dependencies:[{uuid:uuid(id+'RP'),version}]}}
  files[side+'/texts/languages.json']=['en_US']
  files[side+'/texts/en_US.lang']=lang.join('\n')
 }
 scripts(files,entries,uuid,id)
 const pack={}
 for(const [key,data] of Object.entries(files)){
  pack[key]=encode(data)
  if(id!=='meridian_vault')write(root(id)+'/'+key,pack[key])
 }
 write(root(id)+'/'+id+'.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
}
// The movement value whose walking speed matches the pace of the planted feet, in blocks per second.
const stroll=p=>p.pace?Math.round(Math.sqrt(p.pace*.0227)*200)/200:.17
const all={}
for(const p of products){
 if(skipped(p.id))continue
 const {id,title,mob,bones}=p,ns='modelling:'+id,geo='geometry.modelling.'+id,kind=mob?'entity':'blocks'
 separateFaces(id,bones)
 const base=paint(p),im=id==='vigil_cantor'?fireAtlas(base):base,groups=new Map()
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
   elements.push({inflate:cube.inflate,name:paint.replace(/\W/g,'_')+'_'+elements.length,type:'cube',uuid:key,from:[-a-w,b,c],to:[-a,b+h,c+d],origin,box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))})
   if(cube.rotation){
    const [rx,ry,rz]=cube.rotation,[cx,cy,cz]=cube.pivot
    Object.assign(elements.at(-1),{origin:[-cx,cy,cz],rotation:[-rx,-ry,rz]})
   }
   delete cube.paint
  }
 }
 const description={identifier:geo,texture_width:width,texture_height:height}
 if(mob)Object.assign(description,{visible_bounds_width:8,visible_bounds_height:7,visible_bounds_offset:[0,1,0]})
 files['RP/models/'+kind+'/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description,bones}]}
 files['RP/textures/entity/'+id+'.png']=emissive(im)
  const clips=animate(p),aliases={}
  for(const [name,clip] of Object.entries(clips)){
   aliases[name.split('.').at(-1)]=name
   const animators={}
   for(const [bone,tracks] of Object.entries(clip.bones)){
    const keyframes=[]
    animators[uuid(id+bone)]={name:bone,type:'bone',keyframes}
    for(const [channel,track] of Object.entries(tracks))for(const [time,v] of Object.entries(track)){
     keyframes.push({channel,time:+time,uuid:uuid(name+bone+channel+time),interpolation:'linear',data_points:[{x:String(channel==='scale'?v[0]:-v[0]),y:String(channel==='rotation'?-v[1]:v[1]),z:String(v[2])}]})
    }
   }
   animations.push({name,uuid:uuid(name),length:clip.animation_length,loop:clip.loop===true?'loop':clip.loop?'hold':'once',snapping:20,...clip.anim_time_update?{anim_time_update:clip.anim_time_update}:{},animators})
  }
  files['RP/animations/'+id+'.animation.json']={format_version:'1.8.0',animations:clips}
 const ctl='controller.animation.modelling.'+id,rc='controller.render.modelling.'+id
 const hurt={hit:'v.hurt'},done={idle:'q.all_animations_finished'},resume={walk:'q.all_animations_finished && q.ground_speed > 0.08'}
 files['RP/animation_controllers/'+id+'.json']={format_version:'1.10.0',animation_controllers:{[ctl]:{initial_state:'idle',states:{
  idle:{animations:['idle'],blend_transition:.15,blend_via_shortest_path:true,transitions:[hurt,{walk:'q.ground_speed > 0.08'},{ritual:'math.mod(q.life_time, 8) > 6.6'}]},
  walk:{animations:['walk'],blend_transition:.15,blend_via_shortest_path:true,transitions:[hurt,{idle:'q.ground_speed < 0.03'}]},
  ritual:{animations:[p.action],blend_transition:.1,blend_via_shortest_path:true,transitions:[hurt,resume,done]},
  hit:{animations:['hit'],blend_transition:.12,blend_via_shortest_path:true,transitions:[resume,done]}
 }}}}
 files['RP/render_controllers/'+id+'.json']={format_version:'1.8.0',render_controllers:{[rc]:{geometry:'Geometry.default',materials:[{'*':'Material.default'}],textures:['Texture.default']}}}
 files['RP/entity/'+id+'.entity.json']={format_version:'1.10.0','minecraft:client_entity':{description:{
  identifier:ns,geometry:{default:geo},textures:{default:'textures/entity/'+id},materials:{default:'entity_emissive_alpha'},
  animations:{...aliases,state:ctl},scripts:{animate:['state']},render_controllers:[rc],
  spawn_egg:p.egg?{base_color:p.egg[0],overlay_color:p.egg[1]}:{base_color:{calibrate:'#292338',bow:'#eadcb9',pinch:'#8e5739',bank:'#283e58',present:'#fff2cc',chime:'#142536',weigh:'#232d40',invert:'#e8d7ab',toll:'#76452a',unseal:'#146564',inscribe:'#352641'}[p.action],overlay_color:{calibrate:'#efbf69',bow:'#d35e43',pinch:'#ffe494',bank:'#3de5bc',present:'#46617a',chime:'#0cbfc7',weigh:'#f3c66e',invert:'#10cdb8',toll:'#ffe7a2',unseal:'#ffde88',inscribe:'#32dfd2'}[p.action]}
 }}}
 files['BP/entities/'+id+'.json']={format_version:'1.21.90','minecraft:entity':{
  description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false},
  components:{'minecraft:physics':{},'minecraft:health':{value:30,max:30},'minecraft:collision_box':p.collision,
   'minecraft:movement':{value:stroll(p)},'minecraft:movement.basic':{},'minecraft:navigation.walk':{avoid_water:true},
   'minecraft:jump.static':{},'minecraft:behavior.random_stroll':{priority:3,speed_multiplier:1},
   'minecraft:behavior.random_look_around':{priority:5},'minecraft:pushable':{is_pushable:true}}
 }}

 if(id==='vigil_cantor')installFire({height,id,bones,elements,groups,uuid,files,client:files['RP/entity/'+id+'.entity.json']['minecraft:client_entity'].description})
 const client=files['RP/entity/'+id+'.entity.json']['minecraft:client_entity'].description
 const states=files['RP/animation_controllers/'+id+'.json'].animation_controllers[ctl].states
 if(p.kart)wire({p,client,states,clips,ctl,files})
 arm({id,bones,elements,groups,uuid,files,client,states,clips,animations})
 expire({id,files,states,clips})
 if(p.kart)ride({p,files})
 drive(id,clips,states,client.scripts)
 wireSpins(p,{client,states,clips})
 // A custodian can add its own clocks once the shared states exist.
 p.custodian?.wire?.({client,states,clips,files,ctl})
 client.scripts.pre_animation??=[]
 client.scripts.pre_animation.push('v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;')
 if(id==='vigil_cantor')states.death.on_entry.push('v.dying_at = q.life_time;')
 const editor={meta:{format_version:'4.10',model_format:mob?'bedrock':'bedrock_block',box_uv:id!=='vigil_cantor'},name:id,model_identifier:'modelling.'+id,visible_box:[8,7,1],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations}
 if(p.kart){
  const parents=Object.fromEntries(groups)
  stripMesh(p,editor,parents,/^(flame$|jet_|smoke_|spark_|flare_)/)
  installThrust({p,files,clips,editor,groups:parents,uuid,client})
 }
 write(root(id)+'/'+id+'.bbmodel',encode(editor))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
// Blocks: one bone, Box UV islands and a terrain atlas entry each.
for(const p of blocks){
 if(skipped(p.id))continue
 const {id,title,bones,light,solid,pick,category}=p,files={}
 separateFaces(id,bones,{block:true})
 const im=paintBlock(p),png=PNG.sync.write(im),{width,height}=im
 const elements=[],outliner=[]
 for(const bone of bones){
  const [x,y,z]=bone.pivot,children=[]
  outliner.push({name:bone.name,origin:[-x,y,z],uuid:uuid(id+bone.name),children})
  for(const cube of bone.cubes){
   const {origin:[a,b,c],size:[w,h,d],uv,paint}=cube,key=uuid(id+'cube'+elements.length)
   children.push(key)
   elements.push({inflate:cube.inflate,name:paint.replace(/\W/g,'_')+'_'+elements.length,type:'cube',uuid:key,from:[-a-w,b,c],to:[-a,b+h,c+d],origin:[-x,y,z],box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))})
   if(cube.rotation){
    const [rx,ry,rz]=cube.rotation,[cx,cy,cz]=cube.pivot
    Object.assign(elements.at(-1),{origin:[-cx,cy,cz],rotation:[-rx,-ry,rz]})
   }
   delete cube.paint
  }
 }
 files['RP/models/blocks/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description:{identifier:'geometry.modelling.'+id,texture_width:width,texture_height:height},bones}]}
 files['RP/textures/blocks/'+id+'.png']=png
 files['BP/blocks/'+id+'.json']={format_version:'1.21.90','minecraft:block':{
  description:{identifier:'modelling:'+id,menu_category:{category}},
  components:{
   'minecraft:geometry':'geometry.modelling.'+id,
   'minecraft:material_instances':{'*':{texture:'modelling_'+id,render_method:p.render??'opaque'}},
   'minecraft:light_emission':light,'minecraft:light_dampening':solid.size.every(n=>n===16)?15:0,
   'minecraft:selection_box':pick??solid,'minecraft:collision_box':solid,
   'minecraft:destructible_by_mining':{seconds_to_destroy:1.5}
  }
 }}
 write(id+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock_block',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[2,2,1],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:[]}))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
// Items: a held model bound to the hand, a hold pose, a 16 px icon and an item atlas entry.
for(const p of items){
 if(skipped(p.id))continue
 const {id,title,bones}=p,files={}
 separateFaces(id,bones.filter(b=>b.cubes))
 const im=paintBlock(p),png=PNG.sync.write(im),{width,height}=im
 const elements=[],outliner=[],groups=new Map()
 for(const bone of bones){
  const [x,y,z]=bone.pivot,children=[]
  const group={name:bone.name,origin:[-x,y,z],uuid:uuid(id+bone.name),children,...bone.binding?{bedrock_binding:bone.binding}:{}}
  groups.set(bone.name,group)
  if(bone.parent)groups.get(bone.parent).children.push(group)
  else outliner.push(group)
  for(const cube of bone.cubes??[]){
   const {origin:[a,b,c],size:[w,h,d],uv,paint}=cube,key=uuid(id+'cube'+elements.length)
   children.push(key)
   elements.push({inflate:cube.inflate,name:paint.replace(/\W/g,'_')+'_'+elements.length,type:'cube',uuid:key,from:[-a-w,b,c],to:[-a,b+h,c+d],origin:[-x,y,z],box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))})
   if(cube.rotation){
    const [rx,ry,rz]=cube.rotation,[cx,cy,cz]=cube.pivot
    Object.assign(elements.at(-1),{origin:[-cx,cy,cz],rotation:[-rx,-ry,rz]})
   }
   delete cube.paint
  }
 }
 // Visible bounds cover every corner around the hand, rounded up to whole blocks.
 const ys=bones.flatMap(b=>b.cubes??[]).flatMap(c=>[c.origin[1],c.origin[1]+c.size[1]])
 const low=Math.min(...ys),high=Math.max(...ys)
 const description={identifier:'geometry.modelling.'+id,texture_width:width,texture_height:height,visible_bounds_width:2,visible_bounds_height:Math.ceil((high-low)/16+1),visible_bounds_offset:[0,+((low+high)/32).toFixed(2),0]}
 files['RP/models/entity/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description,bones}]}
 files['RP/textures/entity/'+id+'.png']=png
 itemFiles(p,files)
 write(id+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[2,description.visible_bounds_height,description.visible_bounds_offset[1]],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:[]}))
 const small=icon(p),big=new PNG({width:256,height:256})
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const c=small.data.readUInt32BE(4*((y>>4)*16+(x>>4)))
  big.data.writeUInt32BE(c&255?c:((x>>4^y>>4)&1?0x172431ff:0x1e303aff),4*(y*256+x))
 }
 write(id+'/previews/'+id+'-icon.png',PNG.sync.write(big))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
if(!only.size)bundle('meridian_vault','Meridian Vault',all,[...products,...blocks,...items])
