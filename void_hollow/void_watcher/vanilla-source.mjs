import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {billboardSampler} from './vanilla-billboard.mjs'

function verified(entry){
 const bytes=fs.readFileSync(entry.file)
 assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256)
 return bytes
}
export async function vanillaDust(){
 const bridge=process.env.BLOCKBENCH_MCP_DIR??path.resolve(import.meta.dirname,'../../../blockbench-mcp')
 const {vanillaParticle}=await import(pathToFileURL(path.join(bridge,'vanilla-particle.mjs')).href)
 const client=JSON.parse(fs.readFileSync(path.join(import.meta.dirname,'RP/entity/void_watcher.entity.json')))
 const identifier=client['minecraft:client_entity'].description.particle_effects.purple_dust
 assert.equal(identifier,'minecraft:falling_dust')
 const version='v1.21.90.3'
 const sample=await vanillaParticle({version,identifier,offline:true})
 assert.equal(sample.commit,'d2c831e6028b60bb6bf19bc45de10b77df6eb8f0')
 const def=JSON.parse(verified(sample.particles.find(p=>p.file===sample.json)).toString('utf8'))
 assert.equal(def.particle_effect.description.identifier,identifier)
 const target='resource_pack/'+def.particle_effect.description.basic_render_parameters.texture+'.png'
 const sheet=PNG.sync.read(verified(sample.textures.find(t=>t.path===target)))
 assert.deepEqual([sheet.width,sheet.height],[128,128])
 const sampler=billboardSampler(def,sheet)
 assert.deepEqual(sampler.cells.map(c=>c.x),[56,48,40,32,24,16,8,0])
 console.log(identifier,version,sampler.cells.length,'frames from verified external PNG')
 return {...sampler,sheet}
}
