import * as T from 'three'
import Engine from './particlefx/engine.cjs'

export function orderParticle(sprite,material){
 const m=sprite.material
 const blended=material==='particles_add'||material==='particles_blend'
 if(m.transparent!==blended){m.transparent=blended;m.needsUpdate=true}
 sprite.renderOrder=blended?0:-1
 m.depthWrite=!blended
 m.blending=material==='particles_add'?T.AdditiveBlending:T.NormalBlending
}

// Procedural substitutes for Bedrock's built-in effects. Never ship game assets.
// Each row defines count, half-size, lifetime, speed, vertical acceleration and RGB.
const profiles={
 balloon_gas_particle:[3,.10,1.2,.42,.38,0xc5c6c8],
 falling_dust:[1,.095,2.4,0,-1,0xffffff],
 falling_dust_top_snow_particle:[4,.065,.8,.32,-1,0xe2f7ff],
 falling_dust_sand_particle:[4,.064,.7,.4,-1.6,0xd8ad71],
 electric_spark_particle:[4,.036,.33,1.2,-1,0x81eaff],
 basic_crit_particle:[5,.045,.48,1.4,-2.4,0xfeca70],
 water_splash_particle:[5,.04,.53,.86,-2.8,0x71b4ff],
 basic_flame_particle:[1,.085,.85,.16,.22,0xffa63d],
 basic_bubble_particle:[3,.048,.72,.38,.26,0xbeeaff],
 dust_plume:[7,.12,.58,.6,.4,0xaba2a4]
}
export function vanilla(id){
 const name=id.split(':')[1]
 if(!profiles[name])throw Error('Add a viewer profile for '+id)
 const [count,size,life,speed,gravity,tint]=profiles[name]
 const spark=/spark|crit/.test(name)
 const axis=(k,i)=>'v.direction.'+k+' + (v.particle_random_'+i+' - 0.5) * 1.1'
 const fade='math.clamp(1 - v.particle_age / v.particle_lifetime, 0, 1)'
 const sizeExpr=name==='falling_dust'?'0.075 + v.particle_random_3 * 0.075':size+' * (0.6 + v.particle_random_4 * 0.7) * ('+fade+')'
 return {particle_effect:{
  description:{identifier:id,basic_render_parameters:{material:'particles_blend',texture:name==='falling_dust'?'fleck':spark?'spark':name.includes('bubble')?'bubble':'dust'}},
  components:{
   'minecraft:emitter_rate_instant':{num_particles:count},
   'minecraft:emitter_lifetime_once':{active_time:.02},
   'minecraft:emitter_shape_point':{direction:[axis('x',1),axis('y',2),axis('z',3)]},
   'minecraft:particle_initial_speed':speed,
   'minecraft:particle_initial_spin':{rotation:'variable.particle_random_1 * 360',rotation_rate:'100 * (variable.particle_random_2 - 0.5)' },
   'minecraft:particle_motion_dynamic':{linear_acceleration:[0,gravity,0]},
   'minecraft:particle_lifetime_expression':{max_lifetime:life+' * (0.7 + v.particle_random_1 * 0.6)'},
   'minecraft:particle_appearance_billboard':{size:[sizeExpr,sizeExpr],facing_camera_mode:'lookat_xyz',uv:{uv:[0,0],uv_size:[1,1]}},
   'minecraft:particle_appearance_tinting':{color:[...new T.Color(tint).convertLinearToSRGB().toArray().map((v,i)=>v+' * variable.color.'+'rgb'[i]),fade]}
  }
 }}
}
function pixels(shape){
 const data=new Uint8Array(8*8*4)
 for(let i=0;i<64;i++){
  const x=Math.abs(i%8-3.5),y=Math.abs(Math.floor(i/8)-3.5)
  const r=x*x+y*y
  const on=shape==='fleck'?r<11&&(i*7+Math.floor(i/8)*3)%11<7:shape==='spark'?x*y<1.5:shape==='bubble'?r>6&&r<15:r<12+(i%5)
  if(on)data.fill(255,i*4,i*4+4)
 }
 const map=new T.DataTexture(data,8,8)
 map.needsUpdate=true
 return map
}
function variables(script){
 const args={'color.r':1,'color.g':1,'color.b':1,'direction.x':0,'direction.y':.75,'direction.z':0}
 for(const match of (script||'').matchAll(/(?:variable|v)\.([\w.]+)\s*=\s*([^;]+)/gi))args[match[1]]=match[2]
 return args
}
export function cueList(clip){
 return Object.values(clip.animators).flatMap(a=>a.keyframes.filter(k=>k.channel==='particle')
  .flatMap(k=>k.data_points.map(v=>({...v,time:k.time})))).sort((a,b)=>a.time-b.time)
}
export function spawn(file,cue,index){
 let seed=12345+index
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sim=new Engine.Scene(file,{burst:1,every:0,floor:100,variables:variables(cue.script)},random)
 sim.step(1e-7)
 return sim
}

export async function particles(rig,definitions,pose){
 const group=new T.Group(),textures=new Map(),pool=[],frames=new Map()
 const effects={}
 for(const [alias,source] of Object.entries(definitions)){
  const file=typeof source==='string'?vanilla(source):source
  const {texture,material}=file.particle_effect.description.basic_render_parameters
  const components=file.particle_effect.components
  if(!textures.has(texture)){
   const map=typeof source==='string'?pixels(texture):await new T.TextureLoader().loadAsync(texture)
   map.magFilter=map.minFilter=T.NearestFilter
   map.colorSpace=T.SRGBColorSpace
   textures.set(texture,map)
  }
  effects[alias]={file,texture,material,uv:components['minecraft:particle_appearance_billboard'].uv,
   local:components['minecraft:emitter_local_space']??{}}
 }
 let clip,cues=[],active=[],next=0,previous=-1
 function display(name,time){
  if(name!==clip||time<previous){
   clip=name;next=0;active=[]
   cues=rig.clips.has(name)?cueList(rig.clips.get(name).clip):[]
  }
  previous=time
  while(next<cues.length&&cues[next].time<=time+1e-7){
   const cue=cues[next++],fx=effects[cue.effect]
   if(!fx)continue
   const locator=rig.locators.get(cue.locator)??rig.root
   pose(cue.time)
   active.push({cue,fx,locator,origin:locator.getWorldPosition(new T.Vector3()),
    rotation:locator.getWorldQuaternion(new T.Quaternion()),sim:spawn(fx.file,cue,next)})
  }
  pose(time)
  let used=0
  active=active.filter(({cue,fx,locator,origin,rotation,sim})=>{
   const age=time-cue.time
   while(sim.time+Engine.TICK<=age+1e-6)sim.step()
   const position=fx.local.position?locator.getWorldPosition(new T.Vector3()):origin
   const orientation=fx.local.rotation?locator.getWorldQuaternion(new T.Quaternion()):rotation
   for(const p of sim.sprites()){
    if(!pool[used]){
     const s=new T.Sprite(new T.SpriteMaterial({depthWrite:false}))
     group.add(s);pool.push(s)
    }
    const sprite=pool[used++],m=sprite.material
    const [u,v,w,h]=p.rect,W=fx.uv.texture_width||1,H=fx.uv.texture_height||1
    const key=fx.texture+' '+p.rect.join()
    if(!frames.has(key)){
     const frame=textures.get(fx.texture).clone()
     frame.repeat.set(w/W,h/H)
     frame.offset.set(u/W,1-(v+h)/H)
     frame.needsUpdate=true
     frames.set(key,frame)
    }
    m.map=frames.get(key)
    orderParticle(sprite,fx.material)
    m.color.setRGB(...p.color.slice(0,3),T.SRGBColorSpace)
    m.opacity=fx.material==='particles_alpha'?1:p.color[3]
    m.alphaTest=fx.material==='particles_alpha'?.5:0
    m.rotation=p.rotation*Math.PI/180
    sprite.position.set(-p.position[0],p.position[1],p.position[2]).multiplyScalar(16).applyQuaternion(orientation).add(position)
    sprite.scale.set(32*p.size[0],32*p.size[1],1)
    sprite.visible=true
   }
   return sim.particles.length>0||sim.children.length>0
  })
  for(let i=used;i<pool.length;i++)pool[i].visible=false
  return used
 }
 return {group,display,dispose(){
  group.removeFromParent()
  pool.forEach(s=>s.material.dispose())
  for(const map of [...textures.values(),...frames.values()])map.dispose()
 }}
}
