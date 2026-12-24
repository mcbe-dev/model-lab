import {vanillaDust} from './vanilla-source.mjs'
import {particleAtlas} from '../../_build/particle-samples.mjs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {billboardSampler} from './vanilla-billboard.mjs'

// An asymmetric synthetic sheet catches mirroring, frame selection, alpha
// cutoff and depth errors independently of the installed vanilla version.
const sheet=new PNG({width:4,height:2})
sheet.data.writeUInt32BE(0x804020ff,0)
sheet.data.writeUInt32BE(0xff00ffff,8)
const components={
 'minecraft:emitter_rate_instant':{num_particles:1},
 'minecraft:emitter_shape_point':{},
 'minecraft:particle_initial_speed':[0,0,0],
 'minecraft:particle_motion_dynamic':{linear_acceleration:[0,-1,0]},
 'minecraft:particle_lifetime_expression':{max_lifetime:2},
 'minecraft:particle_motion_parametric':{rotation:'variable.particle_age * 90'},
 'minecraft:particle_appearance_tinting':{color:['variable.color.r',1,1,1]},
 'minecraft:particle_appearance_billboard':{
  facing_camera_mode:'lookat_xyz',size:[1/16,1/16],
  uv:{texture_width:4,texture_height:2,flipbook:{
   base_UV:[2,0],size_UV:[2,2],step_UV:[-2,0],stretch_to_lifetime:true,max_frame:2
  }}
 }
}
const description={basic_render_parameters:{material:'particles_alpha'}}
const sampler=billboardSampler({particle_effect:{components,description}},sheet)
const p=sampler.emit([0,8,0],'variable.color.r = 0.5;',1)
assert.equal(p.at(-.1),null)
assert.equal(p.at(2),null)
assert.equal(p.at(.99).cell,0)
assert.equal(p.at(1).cell,1)
assert.deepEqual(p.at(1).xyz,[0,0,0])
function sample(age,depth){
 const im=new PNG({width:2,height:2})
 sampler.draw([p.at(age)],()=>[1,1,0],1,im,new Float32Array(4).fill(depth))
 return Array.from({length:4},(_,i)=>im.data.readUInt32BE(4*i)>>>8)
}
assert.deepEqual(sample(0,-1),[0x8000ff,0,0,0])
assert.deepEqual(sample(1,-1),[0,0,0x404020,0])
assert.deepEqual(sample(0,1),[0,0,0,0])
console.log('PASS sprite order, rotation, tint, transparency, gravity and depth')

// Exercise a clean checkout even when the optional sample has been installed.
assert.equal(particleAtlas(new URL('./missing-atlas.png',import.meta.url)),null)
assert.throws(()=>particleAtlas(new URL(import.meta.url)),/Unexpected particle atlas/)
for(const dust of [vanillaDust(null),vanillaDust()]){
 assert.deepEqual(dust.cells.map(cell=>cell.x),[56,48,40,32,24,16,8,0])
 const particle=dust.emit([0,0,0],'variable.color.r = 1;variable.color.g = 0.5;variable.color.b = 0.25;',17)
 for(let i=0;i<8;i++){
  const sample=particle.at(particle.life*(i+.5)/8)
  assert.equal(sample.cell,i)
  const frame=new PNG({width:32,height:32})
  dust.draw([sample],()=>[16,16,0],6,frame,new Float32Array(1024))
  assert(frame.data.some(v=>v>0),'Missing dust cell '+i)
 }
}
console.log('PASS offline dust and atlas integrity')
