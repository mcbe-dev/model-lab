import {json} from './common.mjs'
import {products} from '../products.mjs'
import {envelope} from './bounds.mjs'
import {tracked} from './files.mjs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import fs from 'node:fs'
import path from 'node:path'

const files=tracked('*.geo.json','*.animation.json','*.particle.json','*.mcaddon')
let constants=0,faces=0,cubes=0,bones=0,particles=0,boxes=0,unused=0,hidden=0
for(const dir of products){
 const id=path.basename(dir)
 const list=files.filter(f=>f.startsWith(dir+'/RP/'))
 const names=new Set()
 for(const file of list.filter(f=>f.endsWith('.animation.json'))){
  for(const clip of Object.values(json(file).animations))for(const [name,channels] of Object.entries(clip.bones??{})){
   names.add(name)
   for(const [key,track] of Object.entries(channels)){
    if(Array.isArray(track)&&dir.startsWith('void_hollow/')){
     assert.equal(key,'scale')
     assert.deepEqual(track,[0,0,0])
     constants++
    }
   }
  }
 }
 for(const file of list.filter(f=>f.endsWith('.geo.json'))){
  for(const geo of json(file)['minecraft:geometry']){
   // Held item geometry has no client entity and no clip envelope.
   if(dir.startsWith('brinebound/')&&!file.includes('/models/blocks/')&&fs.existsSync(dir+'/RP/entity')){
    const {diameter,center}=envelope(geo.bones,json(dir+'/RP/animations/'+id+'.animation.json').animations)
    const d=geo.description
    if(d.visible_bounds_width<8){
     assert.deepEqual([d.visible_bounds_width,d.visible_bounds_height,d.visible_bounds_offset],[diameter,diameter,[0,center,0]])
     const project=json(dir+'/'+id+'.bbmodel')
     assert.deepEqual(project.visible_box,[diameter,diameter,center])
     boxes++
    }
   }
   for(const bone of geo.bones){
    bones++
    const items=bone.cubes??[]
    if(!items.length&&!names.has(bone.name)&&!bone.locators&&!geo.bones.some(b=>b.parent===bone.name))unused++
    for(const cube of items){
     cubes++
     faces+=Array.isArray(cube.uv)?6:Object.keys(cube.uv??{}).length
     if(cube.rotation||!Array.isArray(cube.uv))continue
     // Only count faces strictly inside an aligned sibling. This is a
     // candidate list, since masks and animated materials can expose them.
     for(let axis=0;axis<3;axis++)for(const end of [0,1]){
      if(items.some(other=>other!==cube&&!other.rotation&&cube.origin.every((x,k)=>{
       const pad=cube.inflate??0,p=other.inflate??0
       const min=x-pad,max=x+cube.size[k]+pad
       return (k===axis&&end?max:min)>other.origin[k]-p&&
        (k===axis&&!end?min:max)<other.origin[k]+other.size[k]+p
      })))hidden++
     }
    }
   }
  }
 }
 for(const file of list.filter(f=>f.endsWith('.particle.json'))){
  const {description,components:c}=json(file).particle_effect
  const amount=c['minecraft:emitter_rate_instant']?.num_particles
  const life=c['minecraft:particle_lifetime_expression']?.max_lifetime
  if(/_(boost|nitro)_(plume|embers)\.particle\.json$/.test(file)){
   assert(Number.isInteger(amount)&&amount>=1&&amount<=4,file)
   assert.match(life,/^([0-9.]+) \* \(0\.84 \+ 0\.22 \* v\.particle_random_3\)$/,file)
   assert(Number.parseFloat(life)>0&&Number.parseFloat(life)*1.06<=.35,file)
   assert(c['minecraft:emitter_lifetime_once']?.active_time>0&&c['minecraft:emitter_lifetime_once'].active_time<=.05,file)
   const {material,texture}=description.basic_render_parameters
   assert.equal(material,'particles_blend',file)
   const sprite=PNG.sync.read(fs.readFileSync(dir+'/RP/'+texture+'.png'))
   const levels=new Set(Array.from({length:sprite.width*sprite.height},(_,i)=>sprite.data[4*i+3]))
   const plume=file.endsWith('_plume.particle.json')
   assert(levels.has(0)&&[...levels].filter(a=>a>0&&a<255).length>=7,file)
   assert.equal(levels.has(255),plume,file)
   if(plume)assert.match(c['minecraft:particle_appearance_tinting'].color[3],/particle_age \/ v\.particle_lifetime - 0\.68/,file)
  }else{
   assert.equal(amount,1,file)
   assert(life>0,file)
  }
  particles++
 }
}
for(const archive of files.filter(f=>f.endsWith('.mcaddon'))){
 const dir=path.dirname(archive),entries=unzipSync(fs.readFileSync(archive))
 for(const [name,data] of Object.entries(entries)){
  if(!/\.(geo|animation|particle)\.json$/.test(name))continue
  const matches=files.filter(f=>f.startsWith(dir+'/')&&f.endsWith('/'+name))
  // Multiple standalone vehicles can share the same texture and emitter in one collection pack.
  if(name.endsWith('.particle.json'))assert(matches.length>0,archive+' '+name)
  else assert.equal(matches.length,1,archive+' '+name)
  for(const match of matches)assert(fs.readFileSync(match).equals(data),archive+' '+name)
 }
}
console.log({cubes,faces,bones,unused,hidden,constants,boxes,particles})
