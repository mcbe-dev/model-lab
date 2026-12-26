import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
import {products} from './models.mjs'
import {paint,emissive,levels} from './paint.mjs'
import {animate,fade} from './motion.mjs'
import {settleFaces,bake,boneMatrices,cubeMatrix,corners} from './rigs/kit.mjs'
import {mul} from './rigs/matrix.mjs'
process.chdir(import.meta.dirname)
const root=id=>id==='golem_assembly'?'.':id
const write=(f,b)=>{fs.mkdirSync(path.dirname(f),{recursive:true});if(!fs.existsSync(f)||!fs.readFileSync(f).equals(b))fs.writeFileSync(f,b)}
const uuid=seed=>createHash('sha256').update('modelling.golem_assembly.'+seed).digest('hex').slice(0,32).replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/,'$1-$2-4$3-8$4-$5')
const encode=x=>Buffer.isBuffer(x)?x:Buffer.from((typeof x==='string'?x:JSON.stringify(x,null,2))+'\n')
function bundle(id,title,files,entries){
 const version=[1,0,0],lang=[]
 for(const p of entries){
  const ns='modelling:'+p.id
  lang.push('entity.'+ns+'.name='+p.title,'item.spawn_egg.entity.'+ns+'.name=Spawn '+p.title)
 }
 lang.push('action.interact.modelling.golem_rest=Power Down','action.interact.modelling.golem_wake=Wake Up')
 for(const side of ['BP','RP']){
  const rp=side==='RP'
  files[side+'/manifest.json']={format_version:2,header:{name:title+' '+side,description:'Golem Assembly • '+title,uuid:uuid(id+side),version,min_engine_version:[1,21,90]},modules:[{type:rp?'resources':'data',uuid:uuid(id+side+'module'),version}],...rp?{}:{dependencies:[{uuid:uuid(id+'RP'),version}]}}
  files[side+'/texts/languages.json']=['en_US']
  files[side+'/texts/en_US.lang']=lang.join('\n')
 }
 const pack={}
 for(const [key,data] of Object.entries(files)){
  pack[key]=encode(data)
  if(id!=='golem_assembly')write(root(id)+'/'+key,pack[key])
 }
 write(root(id)+'/'+id+'.mcaddon',zipSync(pack,{mtime:new Date(2025,0,1)}))
}
// The culling box in blocks. A creature gets half a block of room around every pose of every clip.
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
 const {id,title,bones}=p,ns='modelling:'+id,geo='geometry.modelling.'+id
 settleFaces(p)
 const im=paint(p),faded=levels.slice(1).map((_,i)=>paint(p,i+1)),groups=new Map()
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
 files['RP/models/entity/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description,bones}]}
 // One sheet per step of the fading light. The first one is the lit default.
 const sheets=levels.map((_,i)=>i?'dim'+i:'default')
 const file=key=>'textures/entity/'+id+(key==='default'?'':'_'+key)
 sheets.forEach((key,i)=>{files['RP/'+file(key)+'.png']=emissive(i?faded[i-1]:im,i)})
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
 // Death comes first so a fatal blow skips the recoil. The clip holds its last pose. The attack state follows
 // the delayed attack behavior, and the resting property leads through lying down, sleep and waking up.
 const dead={death:"!q.is_alive || q.property('modelling:dying')"},done='q.all_animations_finished'
 const calm="!q.property('modelling:resting')",fight={attack:'q.is_delayed_attacking'},hurt={hit:'v.hurt'}
 const blend={blend_transition:.15,blend_via_shortest_path:true}
 const nap={settle:"q.property('modelling:resting') && q.ground_speed < 0.08"}
 files['RP/animation_controllers/'+id+'.json']={format_version:'1.10.0',animation_controllers:{[ctl]:{initial_state:'idle',states:{
  idle:{animations:['idle'],...blend,transitions:[dead,fight,hurt,nap,{run:'q.ground_speed >= 3.8'},{walk:'q.ground_speed > 0.08'}]},
  walk:{animations:['walk'],...blend,transitions:[dead,fight,hurt,{run:'q.ground_speed >= 3.8'},{idle:'q.ground_speed < 0.03'}]},
  run:{animations:['run'],...blend,transitions:[dead,fight,hurt,{idle:'q.ground_speed < 0.03'},{walk:'q.ground_speed < 3.2'}]},
  attack:{animations:['attack'],blend_transition:.1,blend_via_shortest_path:true,transitions:[dead,{idle:done}]},
  settle:{animations:['settle'],...blend,transitions:[dead,{sleep:done}]},
  sleep:{animations:['sleep'],...blend,transitions:[dead,{wake:calm}]},
  wake:{animations:['wake'],...blend,transitions:[dead,{idle:done}]},
  hit:{animations:['hit'],blend_transition:.1,blend_via_shortest_path:true,transitions:[dead,fight,{idle:done}]},
  death:{animations:['death'],...blend}
 }}}}
 files['RP/render_controllers/'+id+'.json']={format_version:'1.8.0',render_controllers:{[rc]:{geometry:'Geometry.default',materials:[{'*':'Material.default'}],arrays:{textures:{'Array.light':sheets.map(key=>'Texture.'+key)}},textures:['Array.light[math.round(math.clamp(v.dim ?? 0, 0, 1) * '+(sheets.length-1)+')]']}}}
 files['RP/entity/'+id+'.entity.json']={format_version:'1.10.0','minecraft:client_entity':{description:{
  identifier:ns,geometry:{default:geo},textures:Object.fromEntries(sheets.map(key=>[key,file(key)])),materials:{default:'entity_emissive_alpha'},
  animations:{...aliases,state:ctl},scripts:{pre_animation:['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
   // The light fades while the golem is powered down or dies and comes back afterwards.
   "v.dim = math.clamp((v.dim ?? 0) + (q.property('modelling:resting') || q.property('modelling:dying') ? 1 : -1) * q.delta_time / "+fade+", 0, 1);"],animate:['state']},render_controllers:[rc],
  spawn_egg:{base_color:p.color,overlay_color:p.rig.overlay}
 }}}
 const strike=clips['animation.modelling.'+id+'.attack'].animation_length
 const {health,damage,speed,reach}=p.combat,float=p.rig.dims.float
 // A golem fights monsters and whoever hits it first. Golems never turn on each other.
 const kin={test:'is_family',subject:'other',operator:'!=',value:'golem_assembly'}
 const player={test:'is_family',subject:'other',value:'player'},powered=value=>({test:'bool_property',domain:'modelling:resting',value:!value})
 const press=(value,text,event)=>({on_interact:{filters:{all_of:[player,powered(value),{test:'bool_property',domain:'modelling:dying',value:false}]},event,target:'self'},interact_text:'action.interact.modelling.'+text,cooldown:1.5,swing:true})
 const still={'minecraft:movement':{value:0},'minecraft:body_rotation_blocked':{}}
 files['BP/entities/'+id+'.json']={format_version:'1.21.90','minecraft:entity':{
  description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,
   properties:Object.fromEntries(['dying','resting'].map(key=>['modelling:'+key,{type:'bool',default:false,client_sync:true}]))},
  // The death event plays the full clip on a living rig, then removes it. Roaming and fighting live in one
  // group so that death and powering down can take them away. The rig then stays put.
  component_groups:{
   'modelling:roaming':{'minecraft:movement':{value:speed},'minecraft:behavior.random_stroll':{priority:7,speed_multiplier:.8},
    'minecraft:behavior.random_look_around':{priority:9},
    'minecraft:behavior.look_at_player':{priority:8,look_distance:8},
    'minecraft:behavior.hurt_by_target':{priority:1,entity_types:{filters:kin}},
    'minecraft:behavior.nearest_attackable_target':{priority:2,must_see:true,reselect_targets:true,within_radius:12,
     entity_types:[{filters:{all_of:[{test:'is_family',subject:'other',value:'monster'},kin]},max_dist:12}]},
    // The hit lands at the strike frame of the attack clip.
    'minecraft:behavior.delayed_attack':{priority:3,attack_once:false,track_target:true,require_complete_path:false,random_stop_interval:0,
     reach_multiplier:reach,speed_multiplier:1.5,attack_duration:strike,hit_delay_pct:p.strike}},
   'modelling:resting':still,
   'modelling:fading':{'minecraft:timer':{time:clips['animation.modelling.'+id+'.death'].animation_length+.5,looping:false,time_down_event:{event:'modelling:remove',target:'self'}},...still},
   'modelling:gone':{'minecraft:instant_despawn':{}}
  },
  components:{'minecraft:type_family':{family:['golem_assembly','golem','mob']},
   'minecraft:physics':{},'minecraft:breathable':{breathes_air:true,breathes_water:true,total_supply:15},'minecraft:health':{value:health,max:health},'minecraft:collision_box':p.collision,
   ...p.rig.fireproof?{'minecraft:fire_immune':true}:{},
   'minecraft:knockback_resistance':{value:float?.4:.8},
   'minecraft:attack':{damage},'minecraft:follow_range':{value:16,max:16},
   'minecraft:movement.basic':{},'minecraft:navigation.walk':{can_path_over_water:true,avoid_damage_blocks:true},'minecraft:jump.static':{},'minecraft:behavior.float':{priority:0},
   'minecraft:pushable':{is_pushable:true,is_pushable_by_piston:true},'minecraft:persistent':{},
   'minecraft:interact':{interactions:[press(true,'golem_rest','modelling:rest'),press(false,'golem_wake','modelling:wake')]},
   'minecraft:loot':{table:'loot_tables/entities/'+id+'.json'},
   // A fatal blow never lands. It starts the death event instead, so health never reaches zero and the
   // vanilla sideways flop and early removal never happen. A dying rig ignores further damage. A hit wakes a
   // golem that is powered down, and a hovering one takes no harm from a fall.
   'minecraft:damage_sensor':{triggers:[
    {on_damage:{filters:{all_of:[{test:'has_damage',value:'fatal'},{test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}]},event:'modelling:death'},deals_damage:'no'},
    {on_damage:{filters:{test:'bool_property',domain:'modelling:dying',value:true}},deals_damage:'no'},
    ...float?[{cause:'fall',deals_damage:'no'}]:[],
    {on_damage:{filters:powered(false),event:'modelling:wake'},deals_damage:'yes'}
   ]}},
  events:{
   'minecraft:entity_spawned':{add:{component_groups:['modelling:roaming']}},
   'modelling:rest':{remove:{component_groups:['modelling:roaming']},add:{component_groups:['modelling:resting']},set_property:{'modelling:resting':true}},
   'modelling:wake':{remove:{component_groups:['modelling:resting']},add:{component_groups:['modelling:roaming']},set_property:{'modelling:resting':false}},
   'modelling:death':{remove:{component_groups:['modelling:roaming','modelling:resting']},add:{component_groups:['modelling:fading']},set_property:{'modelling:dying':true,'modelling:resting':false}},
   'modelling:remove':{add:{component_groups:['modelling:gone']},queue_command:{command:['loot spawn ~ ~0.5 ~ loot "entities/'+id+'"']}}
  }
 }}
 // The death event skips the vanilla kill, so the loot is dropped by the fading rig through its own table.
 files['BP/loot_tables/entities/'+id+'.json']={pools:p.loot}

 write(root(id)+'/'+id+'.bbmodel',encode({meta:{format_version:'4.10',model_format:'bedrock',box_uv:true},name:id,model_identifier:'modelling.'+id,visible_box:[view.width,view.height,view.middle],resolution:{width,height},elements,outliner,textures:[{name:id+'.png',id:'0',uuid:uuid(id+'texture'),mode:'bitmap',source:'data:image/png;base64,'+png.toString('base64')}],animations}))
 Object.assign(all,files)
 bundle(id,title,files,[p])
 console.log(id,width,height,elements.length)
}
bundle('golem_assembly','Golem Assembly',all,products)
