import {PNG} from 'pngjs'

import fs from 'node:fs'
export const flames=[
 {alias:'wick',bone:'heart',point:[0,46,0],size:15},
 {alias:'left_ember',bone:'censer1',point:[-10,2.5,0],size:9},
 {alias:'right_ember',bone:'censer3',point:[10,2.5,0],size:9}
]
function sheet(hanging){
 const im=PNG.sync.read(fs.readFileSync('spirit_flame.png'))
 if(hanging){
  const src=Buffer.from(im.data)
  for(let y=0;y<24;y++)src.copy(im.data,(23-y)*1152,y*1152,(y+1)*1152)
 }
 return PNG.sync.write(im)
}
export function installFire({id,bones,elements,groups,uuid,files,client}){
 for(const {alias,bone,point} of flames){
  const group=bones.find(b=>b.name===bone)
  group.locators={[alias]:point}
  const key=uuid(id+alias)
  groups.get(bone).children.push(key)
  elements.push({uuid:key,name:alias,type:'locator',position:[-point[0],point[1],point[2]]})
 }
 files['RP/PIXELFX-LICENSE.txt']=fs.readFileSync('PIXELFX-LICENSE.txt')
 client.particle_effects={}
 for(const {alias,size} of flames.slice(0,2)){
  const name=alias==='wick'?'vault_wick':'vault_ember',identifier='modelling:'+name
  const texture='textures/particle/'+name
  client.particle_effects[name]=identifier
  files['RP/'+texture+'.png']=sheet(alias!=='wick')
  files['RP/particles/'+name+'.particle.json']={format_version:'1.10.0',particle_effect:{
   description:{identifier,basic_render_parameters:{material:'particles_alpha',texture}},
   components:{
    'minecraft:emitter_local_space':{position:true,rotation:true},
    'minecraft:emitter_lifetime_looping':{active_time:1.2},
    'minecraft:emitter_rate_instant':{num_particles:1},
    'minecraft:emitter_shape_point':{},
    'minecraft:particle_initial_speed':0,
    'minecraft:particle_lifetime_expression':{max_lifetime:1.2},
    'minecraft:particle_appearance_billboard':{
     size:[size/32,size/32],facing_camera_mode:'lookat_xyz',
     uv:{texture_width:288,texture_height:24,flipbook:{base_UV:[0,0],size_UV:[24,24],step_UV:[24,0],frames_per_second:10,max_frame:12,loop:true}}
    }
   }
  }}
 }
 const controller='controller.animation.modelling.vigil_cantor.fire'
 files['RP/animation_controllers/'+id+'.json'].animation_controllers[controller]={
  initial_state:'burning',states:{burning:{particle_effects:flames.map(({alias})=>({
   effect:alias==='wick'?'vault_wick':'vault_ember',locator:alias,bind_to_actor:true
  }))}}
 }
 client.animations.fire=controller
 client.scripts.animate.push('fire')
}
