import {PNG} from 'pngjs'

// Radius and speed use blocks and seconds. Every emitter fires once.
const presets={
 drift:[5,1.12,.18,.95,.064,.36],
 focus:[7,.88,-1.62,.5,.054,0],
 release:[24,.24,2.65,.53,.072,.14],
 impact:[15,.65,1.7,.43,.057,.65],
 shatter:[54,.16,3.65,.45,.081,-1.4]
}
const every=(count,start,step,type)=>Array.from({length:count},(_,i)=>[(start+i*step)/100,type])
const timeline={
 idle:every(16,0,25,'drift'),
 attack:[[0,'drift'],...every(6,45,20,'focus'),[1.95,'release'],[2.5,'drift']],
 hit:[[.05,'impact']],
 death:[[.5,'shatter']]
}
const texture='textures/particle/void_dust'
export function installDust({bones,elements,groups,clips,animations,uuid,json,save}){
 const sprite=new PNG({width:8,height:8})
 const rows=['...1....','...3....','..365...','13599631','..5963..','...53...','...3....','...1....']
 rows.forEach((r,y)=>[...r].forEach((c,x)=>{
  const level=Number(c)||0
  const rgb=level===9?'ffe4ff':level>=5?'f08aff':'b437ff'
  sprite.data.writeUInt32BE(parseInt(rgb,16)*256+Math.round(255*level/9),4*(8*y+x))
 }))
 save('RP/'+texture+'.png',PNG.sync.write(sprite))
 const aliases={}
 const locators={dust_center:[0,18,0],dust_muzzle:[0,18,-16]}
 bones[0].locators=locators
 for(const [name,position] of Object.entries(locators)){
  elements.push({type:'locator',name,position,uuid:uuid(name)})
  groups[0].children.push(uuid(name))
 }
 for(const [name,[count,radius,speed,life,size,lift]] of Object.entries(presets)){
  const alias='dust_'+name,identifier='modelling:'+alias
  aliases[alias]=identifier
  const fraction='variable.particle_age / variable.particle_lifetime'
  const width=size+' * (0.65 + variable.particle_random_1 * 0.7) * (1 - 0.65 * '+fraction+')'
  json('RP/particles/'+alias+'.particle.json',{
   format_version:'1.10.0',particle_effect:{
    description:{identifier,basic_render_parameters:{material:'particles_blend',texture}},
    components:{
     'minecraft:emitter_lifetime_once':{active_time:.05},
     'minecraft:emitter_rate_instant':{num_particles:count},
     'minecraft:emitter_shape_sphere':{radius,surface_only:true,direction:speed<0?'inwards':'outwards'},
     'minecraft:particle_lifetime_expression':{max_lifetime:life},
     'minecraft:particle_initial_speed':Math.abs(speed),
     'minecraft:particle_motion_dynamic':{linear_acceleration:[0,lift,0]},
     'minecraft:particle_appearance_billboard':{size:[width,width],facing_camera_mode:'rotate_xyz',uv:{texture_width:8,texture_height:8,uv:[0,0],uv_size:[8,8]}},
     'minecraft:particle_appearance_tinting':{color:[1,1,1,'math.min(1, 3 * (1 - '+fraction+'))']}
    }
   }
  })
 }
 for(const clip of clips){
  const keys=timeline[clip.name.split('.').at(-1)]
  const effects=animations[clip.name].particle_effects={}
  const animator=clip.animators.effects={name:'Effects',type:'effect',keyframes:[]}
  for(const [time,type] of keys){
   const effect='dust_'+type,locator=['focus','release'].includes(type)?'dust_muzzle':'dust_center'
   effects[time.toFixed(2)]={effect,locator}
   animator.keyframes.push({channel:'particle',time,uuid:uuid(clip.name+'dust'+time),interpolation:'linear',
    data_points:[{effect,locator,file:'RP/particles/'+effect+'.particle.json',script:''}]})
  }
 }
 return aliases
}
