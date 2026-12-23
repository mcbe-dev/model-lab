import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint,emissive} from './paint.mjs'
import {animate,dustParticle} from './motion.mjs'
import {bake,boneMatrices,cubeMatrix,corners} from './rigs/kit.mjs'
import {mul} from './rigs/matrix.mjs'
import {blocks,paintBlock} from './blocks.mjs'
import {items,styles,itemIcon} from './items.mjs'
process.chdir(import.meta.dirname)
const root=id=>id==='gilded_pyramid'?'.':id
const write=(f,b)=>{fs.mkdirSync(path.dirname(f),{recursive:true});if(!fs.existsSync(f)||!fs.readFileSync(f).equals(b))fs.writeFileSync(f,b)}
const uuid=seed=>createHash('sha256').update('modelling.gilded_pyramid.'+seed).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const encode=x=>Buffer.isBuffer(x)?x:Buffer.from((typeof x==='string'?x:JSON.stringify(x,null,2))+'\n')
function bundle(id,title,files,entries){
 const version=[1,0,0],lang=[]
 for(const p of entries){
  const ns='modelling:'+p.id
  if(p.mob)lang.push('entity.'+ns+'.name='+p.title,'item.spawn_egg.entity.'+ns+'.name=Spawn '+p.title)
  else lang.push((p.icon?'item.':'tile.')+ns+'.name='+p.title)
 }
 const solid=entries.filter(p=>p.bones&&!p.mob&&!p.item),loose=entries.filter(p=>p.icon)
 if(solid.length)files['RP/textures/terrain_texture.json']={resource_pack_name:id,texture_name:'atlas.terrain',padding:8,num_mip_levels:4,
  texture_data:Object.fromEntries(solid.map(p=>['modelling_'+p.id,{textures:'textures/blocks/'+p.id}]))}
 if(loose.length)files['RP/textures/item_texture.json']={resource_pack_name:id,texture_name:'atlas.items',
  texture_data:Object.fromEntries(loose.map(p=>['modelling_'+p.id,{textures:'textures/items/'+p.id}]))}
 for(const side of ['BP','RP']){
  const rp=side==='RP'
  files[side+'/manifest.json']={format_version:2,header:{name:title+' '+side,description:'Gilded Pyramid • '+title,uuid:uuid(id+side),version,min_engine_version:[1,21,90]},modules:[{type:rp?'resources':'data',uuid:uuid(id+side+'module'),version}],...rp?{}:{dependencies:[{uuid:uuid(id+'RP'),version}]}}
  files[side+'/texts/languages.json']=['en_US']
  files[side+'/texts/en_US.lang']=lang.join('\n')
 }
 const pack={}
 for(const [key,data] of Object.entries(files)){
  pack[key]=encode(data)
  if(id!=='gilded_pyramid')write(root(id)+'/'+key,pack[key])
 }
 write(root(id)+'/'+id+'.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
}
// The culling box in blocks. A jointed guardian gets half a block of room around every pose of every clip.
function culling(p){
 let side=0,low=0,high=0
 for(const action of p.actions)for(const pose of bake(p,action)){
  const mats=boneMatrices(p.bones,pose)
  for(const {name,cubes} of p.bones)for(const cube of cubes)for(const [x,y,z] of corners(cube,mul(mats[name],cubeMatrix(cube)))){
   side=Math.max(side,Math.abs(x),Math.abs(z));low=Math.min(low,y);high=Math.max(high,y)
  }
 }
 return {width:2*Math.ceil(side/16+.5),height:Math.ceil((high-low)/16+1),middle:Math.round((high+low)/16)/2}
}
const all={}
for(const p of products){
 const {id,title,mob,bones}=p,ns='modelling:'+id,geo='geometry.modelling.'+id,kind=mob?'entity':'blocks'
 separateFaces(id,bones)
 const im=paint(p),groups=new Map()
 const png=PNG.sync.write(im),{width,height}=im
 const elements=[],outliner=[],animations=[],files={}
 for(const bone of bones){
  const [x,y,z]=bone.pivot,origin=[-x,y,z],children=[]
  const group={name:bone.name,origin,uuid:uuid(id+bone.name),children}
  groups.set(bone.name,group)
  if(bone.parent)groups.get(bone.parent).children.push(group)
  else outliner.push(group)
  for(const [name,[lx,ly,lz]] of Object.entries(bone.locators??{})){
   const key=uuid(id+'locator'+name)
   children.push(key)
   elements.push({name,type:'locator',uuid:key,position:[-lx,ly,lz]})
  }
  for(const cube of bone.cubes){
   const {origin:[a,b,c],size:[w,h,d],uv,paint}=cube
   const key=uuid(id+'cube'+elements.filter(e=>e.type==='cube').length)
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
 const view=culling(p)
 Object.assign(description,{visible_bounds_width:view.width,visible_bounds_height:view.height,visible_bounds_offset:[0,view.middle,0]})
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
   if(clip.particle_effects)animators.effects={name:'Effects',type:'effect',keyframes:Object.entries(clip.particle_effects).flatMap(([time,events])=>events.map(({effect,locator},i)=>({channel:'particle',time:+time,uuid:uuid(name+'particle'+time+i),interpolation:'linear',data_points:[{effect,locator,file:'',script:''}]})))}
   animations.push({name,uuid:uuid(name),length:clip.animation_length,loop:clip.loop===true?'loop':clip.loop?'hold':'once',snapping:20,...clip.anim_time_update?{anim_time_update:clip.anim_time_update}:{},animators})
  }
  files['RP/animations/'+id+'.animation.json']={format_version:'1.8.0',animations:clips}
 const ctl='controller.animation.modelling.'+id,rc='controller.render.modelling.'+id
 // Death comes first so a fatal blow skips the recoil. The clip holds its last pose. The attack state follows
 // the delayed attack behavior and the boss summon follows the summon behavior, which sets q.is_casting.
 const dead={death:"!q.is_alive || q.property('modelling:dying')"}
 const hurt={hit:'v.hurt'},done={idle:'q.all_animations_finished'}
 const fight=[{attack:'q.is_delayed_attacking'},...p.boss?[{summon:'q.is_casting'}]:[]]
 const blend={blend_transition:.15,blend_via_shortest_path:true}
 files['RP/animation_controllers/'+id+'.json']={format_version:'1.10.0',animation_controllers:{[ctl]:{initial_state:'idle',states:{
  idle:{animations:['idle'],...blend,transitions:[dead,...fight,hurt,{walk:'q.ground_speed > 0.08'}]},
  walk:{animations:['walk'],...blend,transitions:[dead,...fight,hurt,{idle:'q.ground_speed < 0.03'}]},
  attack:{animations:['attack'],blend_transition:.1,blend_via_shortest_path:true,transitions:[dead,done]},
  ...p.boss?{summon:{animations:['summon'],blend_transition:.15,blend_via_shortest_path:true,transitions:[dead,done]}}:{},
  hit:{animations:['hit'],transitions:[dead,...fight,{idle:'q.all_animations_finished'}]},
  death:{animations:['death'],...blend}
 }}}}
 files['RP/render_controllers/'+id+'.json']={format_version:'1.8.0',render_controllers:{[rc]:{geometry:'Geometry.default',materials:[{'*':'Material.default'}],textures:['Texture.default']}}}
 files['RP/entity/'+id+'.entity.json']={format_version:'1.10.0','minecraft:client_entity':{description:{
  identifier:ns,geometry:{default:geo},textures:{default:'textures/entity/'+id},materials:{default:'entity_emissive_alpha'},
  animations:{...aliases,state:ctl},...p.boss?{particle_effects:{fist_dust:dustParticle}}:{},scripts:{pre_animation:['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;'],animate:['state']},render_controllers:[rc],
  spawn_egg:{base_color:p.color,overlay_color:'#f3c234'}
 }}}
 const strike=clips['animation.modelling.'+id+'.attack'].animation_length,cast=clips['animation.modelling.'+id+'.summon']?.animation_length
 const {health,damage,speed,reach}=p.combat
 // Minions hunt players only and never turn on the colossus or each other.
 const kin={test:'is_family',subject:'other',value:'gilded_pyramid'}
 files['BP/entities/'+id+'.json']={format_version:'1.21.90','minecraft:entity':{
  description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,
   properties:{'modelling:dying':{type:'bool',default:false,client_sync:true}}},
  // The death event plays the full clip on a living rig, then removes it. Roaming and fighting live in one
  // group so the death event can take them away. The rig then stays put until the clip ends.
  component_groups:{
   'modelling:roaming':{'minecraft:movement':{value:speed},'minecraft:behavior.random_stroll':{priority:6,speed_multiplier:.8},
    'minecraft:behavior.random_look_around':{priority:8},
    'minecraft:behavior.look_at_player':{priority:7,look_distance:12},
    'minecraft:behavior.hurt_by_target':{priority:1,entity_types:{filters:{test:'is_family',subject:'other',operator:'!=',value:'gilded_pyramid'}}},
    'minecraft:behavior.nearest_attackable_target':{priority:2,must_see:true,reselect_targets:true,within_radius:p.boss?32:20,
     entity_types:[{filters:{all_of:[{test:'is_family',subject:'other',value:'player'},{test:'is_family',subject:'other',operator:'!=',value:'gilded_pyramid'}]},max_dist:p.boss?32:20}]},
    // The hit lands at the strike frame of the attack clip.
    'minecraft:behavior.delayed_attack':{priority:3,attack_once:false,track_target:true,require_complete_path:false,random_stop_interval:0,
     reach_multiplier:reach,speed_multiplier:1.15,attack_duration:strike,hit_delay_pct:p.strike},
    ...p.boss?{'minecraft:behavior.summon_entity':{priority:2,summon_choices:p.summons.map(([type,count,weight])=>({
     min_activation_range:0,max_activation_range:24,cooldown_time:16,weight,cast_duration:cast,particle_color:'#FF5EE8D4',
     start_sound_event:'cast.spell',sequence:[{shape:'circle',target:'self',base_delay:cast/2,delay_per_summon:.25,num_entities_spawned:count,
      entity_type:'modelling:'+type,size:4,entity_lifespan:60,sound_event:'prepare.summon'}]}))}}:{}},
   'modelling:fading':{'minecraft:timer':{time:clips['animation.modelling.'+id+'.death'].animation_length+.5,looping:false,time_down_event:{event:'modelling:remove',target:'self'}},
    'minecraft:movement':{value:0},'minecraft:body_rotation_blocked':{}},
   'modelling:gone':{'minecraft:instant_despawn':{}}
  },
  components:{'minecraft:type_family':{family:['monster','mob','gilded_pyramid',...p.boss?['boss']:[]]},
   'minecraft:physics':{},'minecraft:breathable':{breathes_air:true,breathes_water:true,total_supply:15},'minecraft:health':{value:health,max:health},'minecraft:collision_box':p.collision,
   'minecraft:attack':{damage},'minecraft:follow_range':{value:p.boss?32:20,max:p.boss?32:20},
   'minecraft:movement.basic':{},'minecraft:navigation.walk':{avoid_water:true,can_path_over_water:false},'minecraft:jump.static':{},'minecraft:pushable':{is_pushable:!p.boss,is_pushable_by_piston:!p.boss},
   ...p.boss?{'minecraft:boss':{name:p.title,hud_range:48,should_darken_sky:false},'minecraft:knockback_resistance':{value:1},'minecraft:fire_immune':true}:{},
   'minecraft:loot':{table:'loot_tables/entities/'+id+'.json'},
   // A fatal blow never lands. It starts the death event instead, so health never reaches zero and the
   // vanilla sideways flop and early removal never happen. A dying rig ignores further damage.
   'minecraft:damage_sensor':{triggers:[
    {on_damage:{filters:{all_of:[{test:'has_damage',value:'fatal'},{test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}]},event:'modelling:death'},deals_damage:'no'},
    {on_damage:{filters:{test:'bool_property',domain:'modelling:dying',value:true}},deals_damage:'no'},
    ...p.boss?[{on_damage:{filters:{test:'is_family',subject:'other',value:'gilded_pyramid'}},deals_damage:'no'}]:[]
   ]}},
  events:{
   'minecraft:entity_spawned':{add:{component_groups:['modelling:roaming']}},
   'modelling:death':{remove:{component_groups:['modelling:roaming']},add:{component_groups:['modelling:fading']},set_property:{'modelling:dying':true}},
   'modelling:remove':{add:{component_groups:['modelling:gone']},queue_command:{command:['loot spawn ~ ~0.5 ~ loot "entities/'+id+'"']}}
  }
 }}
 // The death event skips the vanilla kill, so the loot is dropped by the fading rig through its own table.
 files['BP/loot_tables/entities/'+id+'.json']={pools:p.loot}

 write(root(id)+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:mob?'bedrock':'bedrock_block',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[view.width,view.height,mob?view.middle:1],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations}))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
// Blocks keep one fixed orientation and use the terrain atlas.
for(const p of blocks){
 const {id,title,bones,light,solid,pick}=p,files={}
 separateFaces(id,bones,{block:true})
 const im=paintBlock(p),png=PNG.sync.write(im),{width,height}=im
 const elements=[],children=[]
 for(const cube of bones[0].cubes){
  const {origin:[a,b,c],size:[w,h,d],uv,paint:kind}=cube,key=uuid(id+'cube'+elements.length)
  children.push(key)
  elements.push({inflate:cube.inflate,name:kind+'_'+elements.length,type:'cube',uuid:key,from:[-a-w,b,c],to:[-a,b+h,c+d],origin:[0,0,0],box_uv:true,uv_offset:uv,
   faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))})
  delete cube.paint
 }
 files['RP/models/blocks/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description:{identifier:'geometry.modelling.'+id,texture_width:width,texture_height:height},bones}]}
 files['RP/textures/blocks/'+id+'.png']=png
 files['BP/blocks/'+id+'.json']={format_version:'1.21.90','minecraft:block':{
  description:{identifier:'modelling:'+id,menu_category:{category:'construction'}},
  components:{
   'minecraft:geometry':'geometry.modelling.'+id,
   'minecraft:material_instances':{'*':{texture:'modelling_'+id,render_method:'opaque'}},
   'minecraft:light_emission':light,'minecraft:light_dampening':light?0:solid.size[1]===16&&!pick?15:0,
   'minecraft:selection_box':pick??solid,'minecraft:collision_box':solid,
   'minecraft:destructible_by_mining':{seconds_to_destroy:1.5}
  }}}
 write(id+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock_block',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[2,2,1],resolution:{width,height},
  elements,outliner:[{name:'block',origin:[0,0,0],uuid:uuid(id+'block'),children}],
  textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:[]}))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
// Items are held models. The attachable binds grip_root to the hand slot and poses it per perspective.
const branch=(hold,key,i)=>{
 const [a,b]=[hold.first[key][i],hold.third[key][i]]
 return a===b?a:'c.is_first_person ? '+a+' : '+b
}
for(const p of items){
 const {id,title,components,bones,hold}=p,files={},icon=itemIcon(p),ns='modelling:'+id,geo='geometry.modelling.'+id
 p.icon=true
 separateFaces(id,bones)
 const im=paintBlock(p,styles),png=PNG.sync.write(im),{width,height}=im
 const elements=[],outliner=[],groups=new Map()
 for(const bone of bones){
  const [x,y,z]=bone.pivot,children=[]
  const group={name:bone.name,origin:[-x,y,z],uuid:uuid(id+bone.name),children}
  groups.set(bone.name,group)
  if(bone.parent)groups.get(bone.parent).children.push(group)
  else outliner.push(group)
  for(const cube of bone.cubes){
   const {origin:[a,b,c],size:[w,h,d],uv,paint:kind}=cube,key=uuid(id+'cube'+elements.length)
   children.push(key)
   elements.push({inflate:cube.inflate,name:kind+'_'+elements.length,type:'cube',uuid:key,from:[-a-w,b,c],to:[-a,b+h,c+d],origin:[-x,y,z],box_uv:true,uv_offset:uv,
    faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))})
   if(cube.rotation){
    const [rx,ry,rz]=cube.rotation,[cx,cy,cz]=cube.pivot
    Object.assign(elements.at(-1),{origin:[-cx,cy,cz],rotation:[-rx,-ry,rz]})
   }
   delete cube.paint
  }
 }
 const [root,model]=bones
 files['RP/models/entity/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{
  description:{identifier:geo,texture_width:width,texture_height:height,visible_bounds_width:2,visible_bounds_height:2,visible_bounds_offset:[0,.5,0]},
  bones:[{name:root.name,pivot:root.pivot,binding:'q.item_slot_to_bone_name(c.item_slot)'},model]}]}
 files['RP/textures/entity/'+id+'.png']=png
 files['RP/animations/'+id+'.animation.json']={format_version:'1.10.0',animations:{['animation.modelling.'+id+'.hold']:{loop:true,bones:{grip_root:Object.fromEntries(['position','rotation']
  .map(key=>[key,[0,1,2].map(i=>branch(hold,key,i))]).filter(([,v])=>v.some(Boolean)))}}}}
 files['RP/attachables/'+id+'.json']={format_version:'1.10.0','minecraft:attachable':{description:{
  identifier:ns,materials:{default:'entity_alphatest',enchanted:'entity_alphatest_glint'},
  textures:{default:'textures/entity/'+id,enchanted:'textures/misc/enchanted_item_glint'},
  geometry:{default:geo},render_controllers:['controller.render.item_default'],
  animations:{hold:'animation.modelling.'+id+'.hold'},scripts:{animate:['hold']}}}}
 files['BP/items/'+id+'.json']={format_version:'1.21.90','minecraft:item':{
  description:{identifier:ns,menu_category:{category:p.kind==='Tool'?'equipment':p.kind==='Food'?'nature':'items'}},
  components:{'minecraft:icon':'modelling_'+id,'minecraft:display_name':{value:'item.'+ns+'.name'},
   'minecraft:max_stack_size':p.kind==='Tool'?1:64,...components}}}
 files['RP/textures/items/'+id+'.png']=PNG.sync.write(icon)
 const big=new PNG({width:256,height:256})
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const c=icon.data.readUInt32BE(4*((y>>4)*16+(x>>4)))
  big.data.writeUInt32BE((c&255)?c:((x>>5^y>>5)&1?0x172431ff:0x1e303aff),4*(y*256+x))
 }
 write(id+'/previews/'+id+'-icon.png',PNG.sync.write(big))
 write(id+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[2,2,.5],resolution:{width,height},
  elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations:[]}))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
bundle('gilded_pyramid','Gilded Pyramid',all,[...products,...blocks,...items])
