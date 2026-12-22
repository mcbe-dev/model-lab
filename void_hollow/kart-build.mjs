import {PNG} from 'pngjs'
import {separateFaces} from '../_build/depth.mjs'
import {clearance} from './spacing.mjs'
import {paint} from './paint.mjs'
import {material} from './material.mjs'
import {gem} from './void_watcher/palette.mjs'
import {clips,clipPose,spinning,rate,actions} from './karts.mjs'
import {bindThrustRig,thrustAliases,thrustAssets,thrustEvents,driveEvents,vanillaAliases} from './kart-thrust.mjs'
const ramp=gem.map(hex=>parseInt(hex+'ff',16))
const round=v=>+(+v).toFixed(3)||0
const at=t=>t.toFixed(2)

// Gem pixels glow with the collection's inverse alpha. Everything else stays opaque.
export function glow(im){
 const out=PNG.sync.read(PNG.sync.write(im))
 for(let i=0;i<out.data.length;i+=4){
  const tone=ramp.indexOf(out.data.readUInt32BE(i))
  if(tone>=0)out.data[i+3]=Math.round(255*(1-Math.min(.96,.72+.035*tone)))
 }
 return out
}
// Blockbench groups nest to any depth and mirror the exported X axis.
function outline(id,bones,uuid){
 const elements=[],outliner=[],groups={}
 for(const bone of bones){
  const [x,y,z]=bone.pivot,children=[]
  const group=groups[bone.name]={name:bone.name,origin:[-x||0,y,z],uuid:uuid(id+bone.name),children}
  ;(bone.parent?groups[bone.parent].children:outliner).push(group)
  for(const cube of bone.cubes){
   const {origin:[a,b,c],size:[w,h,d],uv}=cube,key=uuid(id+'cube'+elements.length)
   children.push(key)
   const element={inflate:cube.inflate,name:cube.paint+'_'+elements.length,type:'cube',uuid:key,from:[-a-w||0,b,c],to:[-a||0,b+h,c+d],origin:[-x||0,y,z],box_uv:true,uv_offset:uv,faces:Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:0,uv:[0,0,1,1]}]))}
   if(cube.rotation){
    const [rx,ry,rz]=cube.rotation,[cx,cy,cz]=cube.pivot
    Object.assign(element,{origin:[-cx||0,cy,cz],rotation:[-rx||0,-ry||0,rz]})
   }
   elements.push(element)
  }
 }
 return {elements,outliner,groups}
}
// Sample a clip at 20 Hz and keep only the channels that move or leave the rest pose.
function track(k,clip){
 const {length}=clips[clip],ticks=Math.round(length*20),bones={}
 const frames=Array.from({length:ticks+1},(_,i)=>[i/20,clipPose(k,clip,i/20)])
 for(const {name} of k.bones)for(const channel of ['position','rotation','scale']){
  const rest=channel==='scale'?1:0
  const values=frames.map(([,pose])=>(pose[name]?.[channel]??[rest,rest,rest]).map(round))
  if(values.every(v=>v.every(x=>x===rest)))continue
  ;(bones[name]??={})[channel]=Object.fromEntries(frames.map(([t],i)=>[at(t),values[i]]))
 }
 return bones
}
export function buildKart(k,uuid){
 const {id,bones}=k,ns='modelling:'+id,geo='geometry.modelling.'+id
 separateFaces(id,bones,{step:clearance(id)})
 const im=paint({bones,mob:true}),png=PNG.sync.write(glow(im)),{width,height}=im
 const editorPng=PNG.sync.write(im)
 const {elements,outliner,groups:editorGroups}=outline(id,bones,uuid)
 bindThrustRig(k,bones,elements,editorGroups,uuid)
 const spin=spinning(k)
 // Editor clips bake the turns of the base loop. The resource pack drives them from speed.
 const editor={},pack={}
 for(const [clip,c] of Object.entries(clips)){
  const name='animation.modelling.'+id+'.'+clip
  const own=track(k,clip),length=c.length
  const baked=structuredClone(own)
  for(const [part,{axis}] of Object.entries(spin)){
   const r=rate(k,part,clip)
   if(!r)continue
   ;(baked[part]??={}).rotation=Object.fromEntries([0,length].map(t=>[at(t),[0,1,2].map(i=>i===axis?round(r*t):0)]))
  }
  editor[name]={length,loop:c.loop?'loop':'hold',bones:baked}
  const out=pack[name]={loop:c.loop?true:'hold_on_last_frame',animation_length:length}
  if(c.layer==='time')out.anim_time_update=c.time
  const effects={...thrustEvents(clip),...driveEvents(k,clip)}
  if(Object.keys(effects).length)out.particle_effects=effects
  out.bones=own
  if(c.base)for(const [part,{axis}] of Object.entries(spin))(own[part]??={}).rotation={'0.00':[0,1,2].map(i=>i===axis?'v.spin_'+part:0)}
 }
 const animations=Object.entries(editor).map(([name,{length,loop,bones:tracks}])=>{
  const animators={}
  for(const [bone,channels] of Object.entries(tracks)){
   const keyframes=[]
   animators[uuid(id+bone)]={name:bone,type:'bone',keyframes}
   for(const [channel,data] of Object.entries(channels))for(const [time,v] of Object.entries(data)){
    keyframes.push({channel,time:+time,uuid:uuid(name+bone+channel+time),interpolation:'linear',data_points:[{x:String(channel==='scale'?v[0]:-v[0]),y:String(channel==='rotation'?-v[1]:v[1]),z:String(v[2])}]})
   }
  }
  const effects=pack[name].particle_effects
  if(effects)animators.effects={name:'Effects',type:'effect',keyframes:Object.entries(effects).flatMap(([time,list])=>list.map(({effect,locator,pre_effect_script})=>({
   channel:'particle',time:+time,uuid:uuid(name+time+effect+locator),interpolation:'linear',data_points:[{effect,locator,file:'',script:pre_effect_script??''}]
  })))}
  return {name,uuid:uuid(name),length,loop,snapping:20,animators}
 })
 const key=c=>'animation.modelling.'+id+'.'+c
 const ctl='controller.animation.modelling.'+id
 const action="q.property('modelling:action')"
 const blend={blend_transition:.3,blend_via_shortest_path:true}
 const controllers={
  [ctl+'.motion']:{initial_state:'idle',states:{
   idle:{animations:['idle'],...blend,transitions:[{drive:'v.speed > 0.4'},{reverse:'v.speed < -0.4'}]},
   drive:{animations:['drive'],...blend,transitions:[{idle:'v.speed < 0.25'}]},
   reverse:{animations:['reverse'],...blend,transitions:[{idle:'v.speed > -0.25'}]}
  }},
  [ctl+'.tire_fx']:{initial_state:'off',states:{
   off:{transitions:[{on:'v.drifting'}]},
   on:{animations:['drift_fx'],transitions:[{off:'!v.drifting'}]}
  }},
  [ctl+'.action']:{initial_state:'none',states:{
   none:{transitions:actions.map(a=>({[a]:action+" == '"+a+"'"}))},
   ...Object.fromEntries(actions.map(a=>[a,{animations:[a],blend_transition:.15,blend_via_shortest_path:true,transitions:[{none:'q.all_animations_finished || '+action+" != '"+a+"'"}]}]))
  }}
 }
 // Wheel turns follow the ground speed. The fan follows a smoothed engine speed.
 const deg=180/Math.PI
 const revs={start:1500,boost:2400,nitro:2400,showoff:2000}
 const scripts={
  initialize:['v.yaw = q.body_y_rotation;','v.speed = 0.0;','v.accel = 0.0;','v.steer = 0.0;','v.front_steer = 0.0;','v.drift_signed = 0.0;','v.drift_dir = 0.0;','v.drifting = 0.0;','v.rev = 360.0;',...Object.keys(spin).map(p=>'v.spin_'+p+' = 0.0;')],
  pre_animation:[
   'v.dt = math.clamp(q.delta_time, 0.001, 0.25);',
   'v.k = math.min(1.0, v.dt * 6.0);',
   'v.dyaw = q.body_y_rotation - v.yaw;',
   'v.dyaw = v.dyaw - 360.0 * math.round(v.dyaw / 360.0);',
   'v.yaw = q.body_y_rotation;',
   'v.fwd = math.cos(v.yaw) * q.movement_direction(2) - math.sin(v.yaw) * q.movement_direction(0);',
   'v.last = v.speed;',
   'v.speed = v.speed + ((v.fwd < -0.3 ? -1.0 : 1.0) * q.ground_speed - v.speed) * v.k;',
   'v.accel = v.accel + (math.clamp((v.speed - v.last) / v.dt / 6.0, -1.0, 1.0) - v.accel) * v.k;',
   // Body yaw changes opposite to the wheel angle in reverse.
   'v.steer = v.steer + (math.clamp(v.dyaw / v.dt / 90.0, -1.0, 1.0) * (v.speed < -0.25 ? -1.0 : 1.0) - v.steer) * v.k;',
   "v.drifting = q.property('modelling:drift');",
   'v.drift_dir = ((!v.drifting || v.drift_dir == 0.0) && math.abs(v.steer) > 0.08) ? (v.steer > 0.0 ? 1.0 : -1.0) : v.drift_dir;',
   'v.drift_signed = v.drift_signed + ((v.drifting ? v.drift_dir : 0.0) - v.drift_signed) * math.min(1.0, v.dt * 8.0);',
   'v.front_steer = v.steer * (1.0 - math.abs(v.drift_signed)) - 0.8 * v.drift_signed;',
   'v.rev_target = 360.0 + math.abs(v.speed) * 120.0'+Object.entries(revs).map(([a,r])=>' + ('+action+" == '"+a+"' ? "+r.toFixed(1)+' : 0.0)').join('')+';',
   'v.rev = v.rev + (v.rev_target - v.rev) * math.min(1.0, v.dt * 3.0);',
   ...Object.entries(spin).map(([p,s])=>'v.spin_'+p+' = math.mod(v.spin_'+p+' + v.dt * '+(p==='rotor'?'v.rev':'v.speed * '+(16*deg/s.radius).toFixed(3))+', 360.0);')
  ],
  animate:['motion','action','steer','pitch','drift','tire_fx']
 }
 const rc='controller.render.modelling.'+id
 const files=thrustAssets()
 files['RP/models/entity/'+id+'.geo.json']={format_version:'1.16.0','minecraft:geometry':[{description:{identifier:geo,texture_width:width,texture_height:height,visible_bounds_width:6,visible_bounds_height:6,visible_bounds_offset:[0,2,0]},bones}]}
 files['RP/textures/entity/'+id+'.png']=png
 files['RP/animations/'+id+'.animation.json']={format_version:'1.8.0',animations:pack}
 files['RP/animation_controllers/'+id+'.json']={format_version:'1.10.0',animation_controllers:controllers}
 files['RP/render_controllers/'+id+'.json']={format_version:'1.8.0',render_controllers:{[rc]:{geometry:'Geometry.default',materials:[{'*':'Material.default'}],textures:['Texture.default']}}}
 files['RP/entity/'+id+'.entity.json']={format_version:'1.10.0','minecraft:client_entity':{description:{
  identifier:ns,geometry:{default:geo},textures:{default:'textures/entity/'+id},materials:{default:material},
  animations:{...Object.fromEntries(Object.keys(clips).map(c=>[c,key(c)])),motion:ctl+'.motion',action:ctl+'.action',tire_fx:ctl+'.tire_fx'},
  scripts,particle_effects:{...thrustAliases,...vanillaAliases},render_controllers:[rc],spawn_egg:{base_color:'#231833',overlay_color:'#dc48ee'}
 }}}
 // Movement speed lives in component groups so a boost can replace it and the reset can restore it.
 const timer=time=>({'minecraft:timer':{time,looping:false,time_down_event:{event:'modelling:reset',target:'self'}}})
 const speed={cruise:.35,boost:.5,nitro:.65,stall:.08}
 const stall=['spin','hit','slip','bump','respawn']
 const groups={...Object.fromEntries(Object.entries(speed).map(([g,v])=>['modelling:'+g,{'minecraft:movement':{value:v}}])),
  ...Object.fromEntries(actions.map(a=>['modelling:'+a+'_timer',timer(+(clips[a].length-.1).toFixed(2))])),
  'modelling:gone':{'minecraft:instant_despawn':{}}}
 const pace=['modelling:cruise','modelling:boost','modelling:nitro','modelling:stall']
 const timers=actions.map(a=>'modelling:'+a+'_timer')
 const events={
  'minecraft:entity_spawned':{add:{component_groups:['modelling:cruise']}},
  'modelling:reset':{remove:{component_groups:[...pace,...timers]},add:{component_groups:['modelling:cruise']},set_property:{'modelling:action':'none'}},
  ...Object.fromEntries(actions.map(a=>['modelling:'+a,{remove:{component_groups:[...pace,...timers]},
   add:{component_groups:['modelling:'+a+'_timer','modelling:'+(a==='boost'||a==='nitro'?a:stall.includes(a)?'stall':'cruise')]},set_property:{'modelling:action':a}}])),
  'modelling:drift_start':{set_property:{'modelling:drift':true}},
  'modelling:drift_end':{set_property:{'modelling:drift':false}},
  'modelling:wreck':{add:{component_groups:['modelling:gone']}}
 }
 const [sx,sy,sz]=k.seat
 files['BP/entities/'+id+'.json']={format_version:'1.21.90','minecraft:entity':{
  description:{identifier:ns,is_spawnable:true,is_summonable:true,is_experimental:false,properties:{
   'modelling:action':{type:'enum',values:['none',...actions],default:'none',client_sync:true},
   'modelling:drift':{type:'bool',default:false,client_sync:true}}},
  components:{
   'minecraft:type_family':{family:['kart','vehicle','inanimate']},
   'minecraft:collision_box':k.collision,
   'minecraft:health':{value:30,max:30},
   'minecraft:physics':{has_gravity:true,has_collision:true},
   'minecraft:pushable':{is_pushable:true,is_pushable_by_piston:true},
   'minecraft:knockback_resistance':{value:1},
   'minecraft:movement.basic':{},
   'minecraft:jump.static':{},
   'minecraft:input_ground_controlled':{},
   'minecraft:rideable':{seat_count:1,family_types:['player'],interact_text:'action.interact.ride.boat',pull_in_entities:false,seats:[{position:[sx,sy,sz]}]},
   // Falls and drowning never wreck a kart. A fatal hit removes it without the vanilla death flop.
   'minecraft:damage_sensor':{triggers:[
    {cause:'fall',deals_damage:'no'},
    {on_damage:{filters:{test:'has_damage',value:'fatal'},event:'modelling:wreck'},deals_damage:'no'}
   ]}
  },
  component_groups:groups,events
 }}
 return {files,elements,outliner,animations,width,height,editorPng}
}
