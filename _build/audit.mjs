import {json} from './common.mjs'
import {products} from '../products.mjs'
import {envelope} from './bounds.mjs'
import {tracked} from './files.mjs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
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
  const c=json(file).particle_effect.components
  assert(c['minecraft:emitter_rate_instant']?.num_particles===1,file)
  assert(c['minecraft:particle_lifetime_expression']?.max_lifetime>0,file)
  particles++
 }
}
for(const archive of files.filter(f=>f.endsWith('.mcaddon'))){
 const dir=path.dirname(archive),entries=unzipSync(fs.readFileSync(archive))
 for(const [name,data] of Object.entries(entries)){
  if(!/\.(geo|animation)\.json$/.test(name))continue
  const matches=files.filter(f=>f.startsWith(dir+'/')&&f.endsWith('/'+name))
  assert.equal(matches.length,1,archive+' '+name)
  assert(fs.readFileSync(matches[0]).equals(data),archive+' '+name)
 }
}
console.log({cubes,faces,bones,unused,hidden,constants,boxes,particles})
