import {gifTicks} from '../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import omggif from 'omggif'
import {products} from './models.mjs'
import {emissive} from './paint.mjs'
process.chdir(import.meta.dirname)
const read=f=>JSON.parse(fs.readFileSync(f))
const ids=new Set()
function archive(file){
 const zip=unzipSync(fs.readFileSync(file))
 for(const f in zip)if(f.endsWith('.json'))JSON.parse(Buffer.from(zip[f]))
 const [bp,rp]=['BP','RP'].map(side=>JSON.parse(Buffer.from(zip[side+'/manifest.json'])))
 assert.deepEqual(bp.dependencies,[{uuid:rp.header.uuid,version:rp.header.version}])
 for(const pack of [bp,rp])for(const {uuid} of [pack.header,...pack.modules]){
  assert(!ids.has(uuid));ids.add(uuid)
 }
 return zip
}
const all=archive('treasure_trove.mcaddon')
for(const {id} of products){
 const zip=archive(id+'/'+id+'.mcaddon')
 for(const f in zip){
  assert(fs.readFileSync(id+'/'+f).equals(zip[f]))
  if(!f.includes('texts/')&&!f.endsWith('manifest.json')&&!f.endsWith('item_texture.json'))assert.deepEqual(zip[f],all[f])
 }
 const bb=read(id+'/'+id+'.bbmodel')
 const load=f=>read(id+'/RP/'+f+'/'+id+'.json')
 const client=read(id+'/RP/entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const bp=read(id+'/BP/entities/'+id+'.json')['minecraft:entity']
 assert.equal(bp.description.identifier,'modelling:'+id)
 assert.equal(client.identifier,bp.description.identifier)
 const geo=read(id+'/RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
 assert.equal(geo.description.identifier,client.geometry.default)
 assert(load('render_controllers').render_controllers[client.render_controllers[0]])
 const ctl=load('animation_controllers').animation_controllers[client.animations.state]
 assert(ctl.states[ctl.initial_state])
 const atlas=PNG.sync.read(Buffer.from(bb.textures[0].source.split(',')[1],'base64'))
 const texture=PNG.sync.read(fs.readFileSync(id+'/RP/'+client.textures.default+'.png'))
 assert.deepEqual([texture.width,texture.height],[atlas.width,atlas.height])
 assert(texture.data.equals(PNG.sync.read(emissive(atlas)).data))
 assert.equal(atlas.width,geo.description.texture_width)
 assert.equal(atlas.height,geo.description.texture_height)
 const used=new Map(),names=new Set(),groups=new Map()
 function visit(list){
  for(const g of list)if(typeof g==='object'){groups.set(g.name,g);visit(g.children)}
 }
 visit(bb.outliner)
 let i=0
 for(const {name,parent,cubes,pivot} of geo.bones){
  assert(!names.has(name)&&(!parent||names.has(parent)))
  names.add(name)
  const group=groups.get(name)
  assert.deepEqual(group.origin,[-pivot[0]||0,pivot[1],pivot[2]])
  for(const c of cubes){
   const e=bb.elements[i++]
   assert(group.children.includes(e.uuid))
   assert.deepEqual(e.uv_offset,c.uv)
   assert(c.size.every(n=>n>0&&Number.isInteger(n)))
   const [u,v]=c.uv,[w,h,d]=c.size
   assert(u>=0&&v>=0&&u+2*(w+d)<=atlas.width&&v+h+d<=atlas.height)
   for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
    const k=y*atlas.width+x
    const island=[u,v,w,h,d].join(',')
    if(used.has(k))assert.equal(used.get(k),island)
    used.set(k,island)
    if(y>=v+d||x>=u+d&&x<u+d+2*w)assert.equal(atlas.data[4*k+3],255)
   }
  }
 }
 assert.equal(i,bb.elements.length)
 const clips=read(id+'/RP/animations/'+id+'.animation.json').animations
 // Interaction sets the synced property that drives the reward states.
 assert.equal(bp.description.properties['modelling:open'].client_sync,true)
 assert.equal(bp.components['minecraft:interact'].interactions[0].on_interact.event,'modelling:open')
 assert.deepEqual(bp.events['modelling:open'].set_property,{'modelling:open':true})
 assert.deepEqual(bp.events['modelling:close'].set_property,{'modelling:open':false})
 assert(bp.component_groups['modelling:opened']['minecraft:timer'].time_down_event.event==='modelling:close')
 assert(ctl.states.idle.transitions.some(t=>t.unlock?.includes("q.property('modelling:open')")))
 // Hits come from a health drop, since q.hurt_time stays 0 in game.
 assert(ctl.states.idle.transitions.some(t=>t.hit==='v.hurt'))
 assert(client.scripts.pre_animation[0].includes('v.hp = q.health'))
 assert(!JSON.stringify(ctl).includes('hurt_time'))
 assert.deepEqual(Object.keys(ctl.states.unlock.transitions[0]),['open'])
 // The matching key item is required, consumed and drawn in the atlas.
 const interaction=bp.components['minecraft:interact'].interactions[0]
 assert.equal(interaction.use_item,true)
 assert(interaction.on_interact.filters.all_of.some(f=>f.test==='has_equipment'&&f.value==='modelling:'+id+'_key'))
 const item=read(id+'/BP/items/'+id+'_key.json')['minecraft:item']
 const icon=item.components['minecraft:icon']
 assert.equal(read(id+'/RP/textures/item_texture.json').texture_data[icon].textures,'textures/items/'+id+'_key')
 assert.equal(unzipSync(fs.readFileSync('treasure_trove.mcaddon'))['RP/textures/item_texture.json']&&JSON.parse(Buffer.from(all['RP/textures/item_texture.json'])).texture_data[icon].textures,'textures/items/'+id+'_key')
 const sprite=PNG.sync.read(fs.readFileSync(id+'/RP/textures/items/'+id+'_key.png'))
 assert.deepEqual([sprite.width,sprite.height],[16,16])
 for(const clip of ['idle','hit'])assert.deepEqual(Object.values(clips[client.animations[clip]].bones.key.scale)[0],[0,0,0])
 for(const bone of ['lid','loot','topper'])assert(names.has(bone),id+' missing '+bone)
 const lid=clips[client.animations.open].bones.lid.rotation
 assert(Math.abs(Object.values(lid).at(-1)[0])>=100,id+' lid must open')
 const bones=key=>clips[client.animations[key]].bones
 const hinge=key=>Object.entries(bones(key).lid.rotation).map(([time,[x]])=>[+time,-x])
 for(const key of ['idle','unlock','open','opened','close','hit']){
  assert(!bones(key).body,id+' '+key+' moves the planted shell')
  assert(hinge(key).every(([,x])=>x>=0&&x<=112),id+' '+key+' exceeds the hinge limits')
 }
 assert(hinge('idle').every(([,x])=>x===0),id+' latch must stay seated in idle')
 assert(hinge('opened').every(([,x])=>x===108),id+' lid must hold its open stop')
 assert.equal(hinge('close').at(-1)[1]||0,0,id+' lid must finish shut')
 const track=(key,part,channel)=>Object.values(bones(key)[part][channel])
 for(const part of ['lid','loot','topper','key'])for(const channel of Object.keys(bones('opened')[part]))
  assert.deepEqual(track('open',part,channel).at(-1),track('opened',part,channel)[0],id+' open-to-opened discontinuity: '+part+' '+channel)
 const lift=Object.entries(bones('open').loot.position).find(([,v])=>v[1]>0)
 const reveal=hinge('open').find(([,x])=>x>=55)
 assert(reveal&&lift&&reveal[0]<+lift[0],id+' loot must wait for the lid to clear')
 const settle=hinge('close').slice(1,-1).findIndex(([t,x])=>t>.55&&x<=.1)
 assert(settle>=0&&hinge('close').slice(settle+2).some(([,x])=>x>=1&&x<=4),id+' lid must rebound above the seat once')
 const played=new Set()
 for(const state of Object.values(ctl.states)){
  for(const key of state.animations){assert(clips[client.animations[key]]);played.add(client.animations[key])}
  for(const next of state.transitions??[])assert(ctl.states[Object.keys(next)[0]])
 }
 assert.deepEqual(played,new Set(Object.keys(clips)))
 for(const [name,clip] of Object.entries(clips)){
  const anim=bb.animations.find(a=>a.name===name)
  assert.equal(clip.animation_length,anim.length)
  for(const [bone,tracks] of Object.entries(clip.bones)){
   assert(names.has(bone))
   const keys=anim.animators[groups.get(bone).uuid].keyframes
   for(const [channel,track] of Object.entries(tracks)){
    assert.equal(keys.filter(k=>k.channel===channel).length,Array.isArray(track)?1:Object.keys(track).length)
    if(Array.isArray(track))continue
    if(clip.loop===true){
     const [a,z]=[Object.values(track)[0],Object.values(track).at(-1)]
     a.forEach((v,k)=>assert(channel==='rotation'?Math.abs(((z[k]-v)%360+540)%360-180)<1e-6:z[k]===v,name+' '+bone+' loop seam'))
    }
   }
  }
  const gif=new omggif.GifReader(fs.readFileSync(id+'/previews/'+id+'-'+name.split('.').pop()+'.gif'))
  const timeline = gifTicks(gif, 20*anim.length)
  assert.equal(gif.loopCount(),0)
  const pixels=Buffer.alloc(gif.width*gif.height*4)
  for(let j=0;j<timeline.length;j++){
   if (timeline[j] !== timeline[j-1]) gif.decodeAndBlitFrameRGBA(timeline[j],pixels)
  }
 }
 console.log('PASS',id,i,'cubes',names.size,'bones')
}
for(const args of [['render.mjs','--audit'],['../_motion/reels.mjs','--check',...products.map(p=>p.id)],['../check-docs.mjs']])
 execFileSync(process.execPath,args,{stdio:'inherit'})
