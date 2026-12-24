import assert from 'node:assert/strict'
import path from 'node:path'
import {json} from './common.mjs'
import {tracked} from './files.mjs'
import {clearance,conflicts,corners} from './depth.mjs'
import {products} from '../products.mjs'

const files=tracked('*.geo.json','*.animation.json','*.particle.json','*/RP/animation_controllers/*.json')
const still=track=>{
 const first=Array.isArray(track)?track:track&&Object.values(track)[0]
 return first?.every(v=>v===0)
}
let bones=0,clips=0,states=0
for(const dir of products){
 const list=files.filter(f=>f.startsWith(dir+'/RP/')),hidden=new Set()
 for(const file of list.filter(f=>f.endsWith('.animation.json')))for(const [name,clip] of Object.entries(json(file).animations)){
  clips++
  assert([true,'hold_on_last_frame'].includes(clip.loop),name+' returns to the bind pose before its state ends')
  if(name.endsWith('.idle'))for(const [bone,{scale}] of Object.entries(clip.bones))if(still(scale))hidden.add(bone)
 }
 for(const file of list.filter(f=>f.includes('/animation_controllers/')))for(const controller of Object.values(json(file).animation_controllers)){
  for(const [name,state] of Object.entries(controller.states)){
   states++
   if(state.blend_transition)assert.equal(state.blend_via_shortest_path,true,dir+' '+name+' unwinds full turns while it blends')
  }
 }
 for(const file of list.filter(f=>f.endsWith('.particle.json'))){
  const {facing_camera_mode,direction}=json(file).particle_effect.components['minecraft:particle_appearance_billboard']
  assert.doesNotMatch(facing_camera_mode,/^direction_[xz]/,path.basename(file)+' is drawn from one side only')
  if(direction)assert(['custom','derive_from_velocity'].includes(direction.mode),path.basename(file)+' has an unknown direction mode')
 }
 for(const file of list.filter(f=>f.endsWith('.geo.json')))for(const geo of json(file)['minecraft:geometry']){
  for(const {name} of geo.bones){
   bones++
   assert.match(name,/^\w+$/,dir+' '+name+' is not drawn in game')
  }
  // Bedrock 1.26.71.1 rejects block geometry outside -0.875 to 1.875 blocks from the block corner.
  if(file.includes('/models/blocks/'))for(const [x,y,z] of geo.bones.flatMap(b=>b.cubes??[]).flatMap(corners)){
   assert(Math.abs(x)<=22&&Math.abs(z)<=22&&y>=-14&&y<=30,path.basename(file)+' is too large for a block')
  }
  // Void Hollow checks its scaled juveniles and eyelid drawings itself.
  if(dir.startsWith('void_hollow/'))continue
  // SkyGear exposes one fill stage at a time over the fixed mesh.
  const sieve=dir==='skygear_workshop/skygear_sieve'
  if(sieve)assert.deepEqual(geo.bones.map(b=>b.name),['root',...Array.from({length:8},(_,i)=>'content_'+(i+1))])
  const poses=sieve?geo.bones.slice(1).map(fill=>[geo.bones[0],fill]):[geo.bones]
  for(const pose of poses){
   const solid=pose.filter(b=>!hidden.has(b.name)&&!b.name.includes('_frame_')).flatMap(b=>b.cubes??[])
   assert.deepEqual(conflicts(solid,clearance-.01).map(pair=>pair.map(c=>c.origin.join())),[],path.basename(file)+' has faces that flicker at a distance')
  }
 }
}
console.log('PASS in-game rules',bones,'bones',clips,'clips',states,'states')
