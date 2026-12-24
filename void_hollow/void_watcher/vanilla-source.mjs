import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {particleAtlas} from '../../_build/particle-samples.mjs'
import {billboardSampler} from './vanilla-billboard.mjs'

// Falling dust parameters from Mojang/bedrock-samples v1.21.90.3.
// The standalone renderer needs only the normalized-age row of eight cells.
const size='variable.particle_random_3 * 0.075 + 0.075'
const components={
 'minecraft:emitter_rate_instant':{num_particles:1},
 'minecraft:emitter_shape_point':{},
 'minecraft:particle_lifetime_expression':{max_lifetime:'1.44 / math.random(0.2, 1.0)'},
 'minecraft:particle_initial_speed':[0,0,0],
 'minecraft:particle_motion_dynamic':{linear_acceleration:[0,-1,0]},
 'minecraft:particle_motion_parametric':{rotation:'variable.particle_random_1 * 360 + variable.particle_age * 100 * (variable.particle_random_2 - 0.5)'},
 'minecraft:particle_appearance_tinting':{color:['variable.color.r','variable.color.g','variable.color.b',1]},
 'minecraft:particle_appearance_billboard':{
  facing_camera_mode:'lookat_xyz',size:[size,size],
  uv:{texture_width:128,texture_height:128,flipbook:{
   base_UV:[56,0],step_UV:[-8,0],size_UV:[8,8],max_frame:8,stretch_to_lifetime:true,loop:false
  }}
 }
}

function dustSheet(){
 const sheet=new PNG({width:128,height:128})
 for(let frame=0;frame<8;frame++){
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){
   const radius=(x-3.5)**2+(y-3.5)**2
   if(radius<1+frame*1.7+(x+y*8)%3)sheet.data.writeUInt32BE(0xffffffff,4*(y*128+frame*8+x))
  }
 }
 return sheet
}

export function vanillaDust(sheet=particleAtlas()){
 sheet??=dustSheet()
 const client=JSON.parse(fs.readFileSync(new URL('./RP/entity/void_watcher.entity.json',import.meta.url)))
 const identifier=client['minecraft:client_entity'].description.particle_effects.purple_dust
 assert.equal(identifier,'minecraft:falling_dust')
 const description={identifier,basic_render_parameters:{material:'particles_alpha'}}
 return {...billboardSampler({particle_effect:{description,components}},sheet),sheet}
}
