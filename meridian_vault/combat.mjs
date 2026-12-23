import {spells} from './spells.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'

// Billboard half widths in blocks. The cast uses the same art at the socket.
export function effects(id){
 const keeper=id==='zenith_keeper'
 const widths={lance:1.25,pulse:2.9,trident:.9,echo:1.9,stasis:1.55,cross:1.6}
 const table={}
 for(const art of keeper?['ray','fork']:['ray']){
  table[art]={art,size:keeper?5:4,beam:true}
 }
 for(const {key,hits} of spells[id]){
  table[key]={art:key,size:widths[key]}
  table[key+'_charge']={art:keeper?'focus':'orbit',size:keeper?.74:.51,ticks:hits[0]}
  table[key+'_cast']={art:'lance',size:keeper?.95:.68,ticks:7}
 }
 return table
}

export function scripts(files,entries,uuid,id){
 const ids=entries.map(p=>p.id).filter(name=>spells[name])
 if(!ids.length)return
 const manifest=files['BP/manifest.json']
 manifest.modules.push({uuid:uuid(id+'Combat'),type:'script',language:'javascript',entry:'scripts/main.js',version:manifest.header.version})
 manifest.dependencies.push({module_name:'@minecraft/server',version:'2.0.0'})
 files['BP/scripts/main.js']="import {start} from './runtime.js'\nstart("+JSON.stringify(ids)+")"
 for(const key of ['runtime','spells'])files['BP/scripts/'+key+'.js']=fs.readFileSync(key+'.mjs')
}

export function arm({id,bones,elements,groups,uuid,files,client,states,clips,animations}){
 const list=spells[id]
 if(!list)return
 const bp=files['BP/entities/'+id+'.json']['minecraft:entity']
 bp.description.properties={'modelling:cast':{type:'int',range:[0,3],default:0,client_sync:true}}
 // Keep the default stroll outside of a cast.
 const roam={}
 for(const component of ['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around']){
  roam[component]=bp.components[component]
  delete bp.components[component]
 }
 bp.component_groups={'modelling:roam':roam,'modelling:locked':{
  'minecraft:movement':{value:0},'minecraft:pushable':{is_pushable:false,is_pushable_by_piston:false}
 }}
 const resume={remove:{component_groups:['modelling:locked']},add:{component_groups:['modelling:roam']}}
 bp.events={'minecraft:entity_spawned':resume,'modelling:resume':resume,
  'modelling:anchor':{remove:{component_groups:['modelling:roam']},add:{component_groups:['modelling:locked']}}}
 const hp=id==='zenith_keeper'?90:65
 bp.components['minecraft:health']={value:hp,max:hp}
 const property="q.property('modelling:cast')"
 for(const state of Object.values(states)){
  state.transitions.unshift(...list.map(({key},i)=>({[key]:property+' == '+(i+1)})))
 }
 const keeper=id==='zenith_keeper'
 if(keeper){
  for(const [name,clip] of Object.entries(clips)){
   if(list.some(s=>name.endsWith('.'+s.key))||name.endsWith('.death'))continue
   // The same clock runs through locomotion, gestures and hit reactions.
   clip.bones.staff={
    position:{'0.00':['0.8 * math.sin(q.life_time * 120)','1.6 * math.sin(q.life_time * 120 + 45.84)','1.2 * math.cos(q.life_time * 120)']},
    rotation:{'0.00':['-2 * math.cos(q.life_time * 120)','6 * math.sin(q.life_time * 120)','-1.5 * math.sin(q.life_time * 120 + 28.65)']}
   }
  }
 }
 const sockets=keeper?[['staff','focus',[27,48,-6]]]:[['censer1','bell_l',[-12.3,10,-9.8]],['censer3','bell_r',[12.3,10,-9.8]]]
 for(const [name,locator,point] of sockets){
  const parent=bones.find(b=>b.name===name)
  ;(parent.locators??={})[locator]=point
  const key=uuid(id+locator)
  elements.push({name:locator,uuid:key,type:'locator',position:[-point[0],point[1],point[2]]})
  groups.get(name).children.push(key)
 }
 files['RP/PIXELFX-LICENSE.txt']=fs.readFileSync('PIXELFX-LICENSE.txt')
 for(const [effect,{art,size,ticks,beam}] of Object.entries(effects(id))){
  const identifier='modelling:'+id+'_'+effect
  const attached=!!ticks,texture='textures/particle/'+id+'_'+art
  const path='RP/'+texture+'.png'
  const {width,height}=PNG.sync.read(files[path]??=fs.readFileSync(id+'/'+path))
  const frames=width/height,life=(ticks??frames)/20
  const uv={texture_width:width,texture_height:height,flipbook:{
   base_UV:[0,0],size_UV:[height,height],step_UV:[height,0],
   frames_per_second:frames/life,max_frame:frames,loop:false}}
  if(attached)(client.particle_effects??={})[effect]=identifier
  files['RP/particles/'+id+'_'+effect+'.particle.json']={format_version:'1.10.0',particle_effect:{
   description:{identifier,basic_render_parameters:{material:'particles_alpha',texture}},
   components:{
    ...(attached?{'minecraft:emitter_local_space':{position:true,rotation:true}}:{}),
    'minecraft:emitter_lifetime_once':{active_time:life},
    'minecraft:emitter_rate_instant':{num_particles:1},
    'minecraft:emitter_shape_point':{},
    'minecraft:particle_initial_speed':0,
    'minecraft:particle_lifetime_expression':{max_lifetime:life},
    'minecraft:particle_appearance_billboard':beam?{
     size:['variable.half_span',art==='fork'?1.4:2],facing_camera_mode:'lookat_direction',
     direction:{mode:'custom',custom_direction:['variable.axis_x',0,'variable.axis_z']},uv
    }:{size:[size,size],facing_camera_mode:'lookat_xyz',uv}
   }
  }}
 }
 for(const {key,hits} of list){
  states[key]={animations:[key],blend_transition:.08,blend_via_shortest_path:true,transitions:[{idle:property+' == 0'}]}
  const name=client.animations[key],events=clips[name].particle_effects={}
  const anim=animations.find(a=>a.name===name)
  const keys=[]
  anim.animators.effects={name:'Effects',type:'effect',keyframes:keys}
  for(const tick of [0,...hits]){
   const effect=key+(tick?'_cast':'_charge')
   events[(tick/20).toFixed(2)]=sockets.map(([,locator])=>{
    keys.push({channel:'particle',time:tick/20,uuid:uuid(name+locator+tick),interpolation:'linear',data_points:[{effect,locator,file:'',script:''}]})
    return {effect,locator}
   })
  }
 }
}
