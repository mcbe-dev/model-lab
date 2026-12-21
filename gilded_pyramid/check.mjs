import {gifTicks} from '../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import omggif from 'omggif'
import {products} from './models.mjs'
import {emissive} from './paint.mjs'
import {blocks} from './blocks.mjs'
import {items} from './items.mjs'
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
const all=archive('gilded_pyramid.mcaddon')
assert.equal(products.filter(p=>p.boss).length,1)
for(const {id} of products){
 const zip=archive(id+'/'+id+'.mcaddon')
 for(const f in zip){
  assert(fs.readFileSync(id+'/'+f).equals(zip[f]))
  if(!f.includes('texts/')&&!f.endsWith('manifest.json'))assert.deepEqual(zip[f],all[f])
 }
 const bb=read(id+'/'+id+'.bbmodel')
 const load=f=>read(id+'/RP/'+f+'/'+id+'.json')
 const client=read(id+'/RP/entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const bp=read(id+'/BP/entities/'+id+'.json')['minecraft:entity']
 assert.equal(bp.description.identifier,'modelling:'+id)
 assert.equal(client.identifier,bp.description.identifier)
 // A fatal blow must start the death event instead of killing the rig, and a dying rig takes no damage.
 const [fatal,dying]=bp.components['minecraft:damage_sensor'].triggers
 assert.deepEqual(fatal.on_damage.filters.all_of[0],{test:'has_damage',value:'fatal'})
 assert.equal(fatal.on_damage.event,'modelling:death')
 assert.equal(fatal.deals_damage,'no')
 assert.equal(dying.on_damage.filters.domain,'modelling:dying')
 assert.equal(dying.deals_damage,'no')
 const death=bp.events['modelling:death']
 assert.deepEqual(death.remove.component_groups,['modelling:roaming'])
 for(const c of ['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around','minecraft:movement'])
  assert(!bp.components[c]&&bp.component_groups['modelling:roaming'][c])
 assert.equal(bp.component_groups['modelling:fading']['minecraft:movement'].value,0)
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
 const used=new Map(),names=new Set(),groups=new Map(),locators=new Map()
 const cubesInEditor=bb.elements.filter(e=>e.type==='cube')
 function visit(list){
  for(const g of list)if(typeof g==='object'){groups.set(g.name,g);visit(g.children)}
 }
 visit(bb.outliner)
 let i=0
 for(const {name,parent,cubes,pivot,locators:anchors} of geo.bones){
  assert(!names.has(name)&&(!parent||names.has(parent)))
  names.add(name)
  const group=groups.get(name)
  assert.deepEqual(group.origin,[-pivot[0]||0,pivot[1],pivot[2]])
  for(const [id,[x,y,z]] of Object.entries(anchors??{})){
   const e=bb.elements.find(e=>e.type==='locator'&&e.name===id)
   assert(e&&group.children.includes(e.uuid),id+' must be under its forearm')
   assert.deepEqual(e.position,[-x||0,y,z])
   locators.set(id,name)
  }
  for(const c of cubes){
   const e=cubesInEditor[i++]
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
 assert.equal(i,cubesInEditor.length)
 assert.equal(locators.size,bb.elements.length-i)
 const clips=read(id+'/RP/animations/'+id+'.animation.json').animations
 // Hostile behavior: the delayed attack lasts exactly as long as the attack clip and targets players only.
 const p=products.find(q=>q.id===id),roam=bp.component_groups['modelling:roaming']
 const idle=clips[client.animations.idle].bones,walk=clips[client.animations.walk].bones
 assert(!idle.body.position&&!idle.root&&Object.values(idle.body.rotation).every(v=>v.every(x=>x===0)),id+' idle body must stay rooted')
 for(const [bone,joint] of Object.entries(p.joints))if(joint.gait)assert(!idle[bone],id+' '+bone+' should not cycle at rest')
 assert(!walk.root,id+' walking must not move the simulation root')
 if(id==='apep_serpent'){
  assert(!walk.body.position&&walk.neck0&&walk.tail4,id+' slither should follow the chain, not bob the base')
  for(const bone of ['body','neck0','neck1','neck2','neck3','hood','head','jaw'])
   assert(Object.values(walk[bone].rotation).every(v=>v.every(x=>x===0)),id+' front stays aimed during travel: '+bone)
  assert.notDeepEqual(walk.tail3.rotation,walk.tail4.rotation,id+' tail joints need offset phases')
  assert.equal(geo.bones.find(b=>b.name==='body').cubes.length,2,id+' neck pedestal belongs to the body')
  for(const bone of ['tail0','tail1'])assert(Object.values(walk[bone].rotation).every(v=>v.every(x=>x===0)),id+' tail base is planted: '+bone)
  let prev=0
  for(let i=0;i<8;i++){
   const tail=geo.bones.find(b=>b.name==='tail'+i)
   assert(tail.pivot[2]>prev&&tail.cubes.every(c=>c.origin[2]>=-.1),id+' tail must not carry any forward body geometry')
   assert(Object.values(idle['tail'+i].rotation).every(v=>v.every(x=>x===0)))
   prev=tail.pivot[2]
  }
 }else{
  const steps=Object.values(walk.body.position)
  assert(steps.every(([x,y,z])=>x===0&&z===0&&Math.abs(y)<4),id+' support correction outside model limits')
  assert(new Set(steps.map(v=>v[1])).size>3,id+' walking support curve must vary across the stride')
 }
 if(p.boss){
  assert(!clips[client.animations.summon].bones.body.position,id+' summon must not bounce the base')
  assert.equal(client.particle_effects.fist_dust,'minecraft:falling_dust_sand_particle')
  assert.equal(locators.size,2)
  for(const side of ['l','r']){
   assert.equal(locators.get('fist_dust_'+side),'forearm_'+side)
   const fore=geo.bones.find(b=>b.name==='forearm_'+side)
   assert.equal(fore.cubes.length,4,'only a single solid fist and cuff remain')
  }
 }
 if(id==='ammit_devourer'){
  const y=Object.values(walk.body.position).map(v=>v[1]);assert(Math.max(...y)-Math.min(...y)<.8,'Ammit stride must stay low')
  assert(Math.max(...geo.bones.find(b=>b.name==='jaw').cubes.map(c=>c.size[1]))===1,'Ammit should not have a chunky lower jaw')
 }
 if(id==='babi_baboon'){
  const [base,mid,tip]=['tail','tail_mid','tail_tip'].map(name=>geo.bones.find(b=>b.name===name).pivot)
  assert(base[2]<mid[2]&&mid[2]<tip[2]&&base[1]<mid[1]&&tip[1]<mid[1],id+' needs a raised root and downward tip')
 }
 const strike=roam['minecraft:behavior.delayed_attack']
 assert.equal(strike.attack_duration,clips[client.animations.attack].animation_length)
 assert(strike.hit_delay_pct>.3&&strike.hit_delay_pct<.6)
 assert(bp.components['minecraft:type_family'].family.includes('gilded_pyramid'))
 assert.equal(ctl.states.idle.transitions.find(t=>t.attack).attack,'q.is_delayed_attacking')
 const loot=read(id+'/BP/loot_tables/entities/'+id+'.json')
 for(const {entries} of loot.pools)for(const {name} of entries)if(name.startsWith('modelling:'))assert(items.some(i=>'modelling:'+i.id===name),name)
 assert(bp.events['modelling:remove'].queue_command.command[0].includes('entities/'+id))
 if(p.boss){
  assert(bp.components['minecraft:boss'])
  const choices=roam['minecraft:behavior.summon_entity'].summon_choices
  assert.equal(choices.length,products.length-1)
  for(const c of choices)assert(products.some(q=>!q.boss&&'modelling:'+q.id===c.sequence[0].entity_type))
  assert.equal(choices[0].cast_duration,clips[client.animations.summon].animation_length)
  assert.equal(ctl.states.idle.transitions.find(t=>t.summon).summon,'q.is_casting')
 }
 const played=new Set()
 for(const state of Object.values(ctl.states)){
  for(const key of state.animations){assert(clips[client.animations[key]]);played.add(client.animations[key])}
  for(const next of state.transitions??[])assert(ctl.states[Object.keys(next)[0]])
 }
 assert.deepEqual(played,new Set(Object.keys(clips)))
 for(const [name,clip] of Object.entries(clips)){
  const anim=bb.animations.find(a=>a.name===name)
  assert.equal(clip.animation_length,anim.length)
  if(clip.particle_effects){
   const keys=anim.animators.effects.keyframes
   assert.equal(keys.length,6)
   for(const [t,events] of Object.entries(clip.particle_effects))for(const event of events){
    assert(client.particle_effects[event.effect]&&locators.has(event.locator))
    assert(keys.some(k=>k.channel==='particle'&&k.time===+t&&k.data_points[0].effect===event.effect&&k.data_points[0].locator===event.locator))
   }
  }
  for(const [bone,tracks] of Object.entries(clip.bones)){
   assert(names.has(bone))
   const keys=anim.animators[groups.get(bone).uuid].keyframes
   for(const [channel,track] of Object.entries(tracks)){
    assert.equal(keys.filter(k=>k.channel===channel).length,Object.keys(track).length)
    // A loop closes on the same pose. A wheel may finish whole turns away from where it started.
    if(clip.loop===true)Object.values(track)[0].forEach((v,j)=>{
     const d=Object.values(track).at(-1)[j]-v
     assert(channel==='rotation'&&bone.startsWith('wheel')?d%360===0:d===0)
    })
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
const lang=Buffer.from(all['RP/texts/en_US.lang']).toString()
const terrain=JSON.parse(Buffer.from(all['RP/textures/terrain_texture.json'])).texture_data
for(const {id,title,light,solid} of blocks){
 const zip=archive(id+'/'+id+'.mcaddon')
 for(const f in zip){
  assert(fs.readFileSync(id+'/'+f).equals(zip[f]))
  if(!f.includes('texts/')&&!f.endsWith('manifest.json')&&!f.endsWith('terrain_texture.json'))assert.deepEqual(zip[f],all[f])
 }
 const bp=read(id+'/BP/blocks/'+id+'.json')['minecraft:block'],c=bp.components
 assert.equal(bp.description.identifier,'modelling:'+id)
 assert.equal(c['minecraft:light_emission'],light)
 assert.deepEqual(c['minecraft:collision_box'],solid)
 for(const box of [c['minecraft:collision_box'],c['minecraft:selection_box']])box.origin.forEach((v,i)=>assert(v>=(i===1?0:-8)&&v+box.size[i]<=(i===1?16:8)))
 const key=c['minecraft:material_instances']['*'].texture
 assert.equal(terrain[key].textures,'textures/blocks/'+id)
 assert(lang.includes('tile.modelling:'+id+'.name='+title))
 const geo=read(id+'/RP/models/blocks/'+id+'.geo.json')['minecraft:geometry'][0]
 assert.equal(geo.description.identifier,c['minecraft:geometry'])
 assert.equal(geo.bones.length,1)
 const bb=read(id+'/'+id+'.bbmodel')
 const atlas=PNG.sync.read(Buffer.from(bb.textures[0].source.split(',')[1],'base64'))
 const texture=PNG.sync.read(fs.readFileSync(id+'/RP/textures/blocks/'+id+'.png'))
 assert(texture.data.equals(atlas.data))
 assert.deepEqual([atlas.width,atlas.height],[geo.description.texture_width,geo.description.texture_height])
 const used=new Set()
 for(const {uv:[u,v],size:[w,h,d]} of geo.bones[0].cubes){
  assert([w,h,d].every(n=>n>0&&Number.isInteger(n)))
  for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
   const k=y*atlas.width+x
   assert(!used.has(k));used.add(k)
   if(y>=v+d||x>=u+d&&x<u+d+2*w)assert.equal(atlas.data[4*k+3],255)
  }
 }
 for(const view of ['3d','front','back','left','right','top','bottom','texture','icon'])assert(fs.existsSync(id+'/previews/'+id+'-'+view+'.png'))
 console.log('PASS',id,geo.bones[0].cubes.length,'cubes block')
}
const atlasItems=JSON.parse(Buffer.from(all['RP/textures/item_texture.json'])).texture_data
for(const {id,title,kind} of items){
 const zip=archive(id+'/'+id+'.mcaddon')
 for(const f in zip){
  assert(fs.readFileSync(id+'/'+f).equals(zip[f]))
  if(!f.includes('texts/')&&!f.endsWith('manifest.json')&&!f.endsWith('item_texture.json'))assert.deepEqual(zip[f],all[f])
 }
 const item=read(id+'/BP/items/'+id+'.json')['minecraft:item'],c=item.components
 assert.equal(item.description.identifier,'modelling:'+id)
 assert.equal(atlasItems[c['minecraft:icon']].textures,'textures/items/'+id)
 assert.equal(c['minecraft:display_name'].value,'item.modelling:'+id+'.name')
 assert(lang.includes('item.modelling:'+id+'.name='+title))
 assert.equal(c['minecraft:max_stack_size'],kind==='Tool'?1:64)
 if(kind==='Food')assert(c['minecraft:food']&&c['minecraft:use_animation']==='eat'&&c['minecraft:use_modifiers'].use_duration>0)
 const icon=PNG.sync.read(fs.readFileSync(id+'/RP/textures/items/'+id+'.png'))
 assert.deepEqual([icon.width,icon.height],[16,16])
 // The silhouette keeps a transparent margin and a dark outline on every filled edge.
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const a=icon.data[4*(y*16+x)+3]
  assert(a===0||a===255)
  if(a&&(x===0||y===0||x===15||y===15))assert.fail(id+' icon touches the edge')
 }
 const big=PNG.sync.read(fs.readFileSync(id+'/previews/'+id+'-icon.png'))
 assert.deepEqual([big.width,big.height],[256,256])
 // The held model: attachable, bound geometry, texture and hold pose.
 const att=read(id+'/RP/attachables/'+id+'.json')['minecraft:attachable'].description
 assert.equal(att.identifier,'modelling:'+id)
 assert.deepEqual(att.materials,{default:'entity_alphatest',enchanted:'entity_alphatest_glint'})
 assert.deepEqual(att.textures,{default:'textures/entity/'+id,enchanted:'textures/misc/enchanted_item_glint'})
 assert.deepEqual(att.render_controllers,['controller.render.item_default'])
 assert.deepEqual(att.scripts.animate,Object.keys(att.animations))
 const geo=read(id+'/RP/models/entity/'+id+'.geo.json')
 assert(Number(geo.format_version.split('.')[1])>=16)
 const {description,bones}=geo['minecraft:geometry'][0]
 assert.equal(description.identifier,att.geometry.default)
 assert.equal(description.identifier,'geometry.modelling.'+id)
 const roots=bones.filter(b=>!b.parent)
 assert.equal(roots.length,1)
 assert.equal(roots[0].name,'grip_root')
 assert.equal(roots[0].binding,'q.item_slot_to_bone_name(c.item_slot)')
 assert(!roots[0].cubes)
 assert(bones.slice(1).every(b=>b.parent==='grip_root'&&b.cubes.length))
 const clips=read(id+'/RP/animations/'+id+'.animation.json').animations
 assert.deepEqual(Object.keys(clips),Object.values(att.animations))
 for(const clip of Object.values(clips)){
  assert.equal(clip.loop,true)
  assert.deepEqual(Object.keys(clip.bones),['grip_root'])
  const tracks=Object.values(clip.bones.grip_root)
  assert(tracks.length&&tracks.every(t=>t.length===3))
  assert(tracks.flat().some(v=>typeof v==='string'&&v.startsWith('c.is_first_person ? ')),id+' needs a first-person branch')
 }
 const bb=read(id+'/'+id+'.bbmodel')
 const atlas=PNG.sync.read(Buffer.from(bb.textures[0].source.split(',')[1],'base64'))
 const texture=PNG.sync.read(fs.readFileSync(id+'/RP/'+att.textures.default+'.png'))
 assert(texture.data.equals(atlas.data))
 assert.deepEqual([atlas.width,atlas.height],[description.texture_width,description.texture_height])
 const cubes=bones.flatMap(b=>b.cubes??[]),used=new Set()
 assert.equal(cubes.length,bb.elements.length)
 const lo=[0,1,2].map(i=>Math.min(...cubes.map(c=>c.origin[i]))),hi=[0,1,2].map(i=>Math.max(...cubes.map(c=>c.origin[i]+c.size[i])))
 assert(hi[1]-lo[1]>=4&&Math.max(...hi.map((v,i)=>v-lo[i]))<=16,id+' is not hand sized')
 cubes.forEach((c,i)=>{
  assert.deepEqual(bb.elements[i].uv_offset,c.uv)
  const [u,v]=c.uv,[w,h,d]=c.size
  assert([w,h,d].every(n=>n>0&&Number.isInteger(n)))
  for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
   const k=y*atlas.width+x
   assert(!used.has(k));used.add(k)
   if(y>=v+d||x>=u+d&&x<u+d+2*w)assert.equal(atlas.data[4*k+3],255)
  }
 })
 for(const view of ['3d','front','back','left','right','top','bottom','texture','icon','hold-first','hold-third'])assert(fs.existsSync(id+'/previews/'+id+'-'+view+'.png'))
 console.log('PASS',id,cubes.length,'cubes held item')
}
for(const args of [['render.mjs','--audit'],['../_motion/reels.mjs','--check',...products.map(p=>p.id)],['../check-docs.mjs']])
 execFileSync(process.execPath,args,{stdio:'inherit'})
