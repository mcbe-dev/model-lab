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
import {previewThrust} from './kart-thrust.mjs'
process.chdir(import.meta.dirname)
const read=f=>JSON.parse(fs.readFileSync(f))
const ids=new Set()
// Check the same relative age on each independently randomized plume particle.
for(const [effect,baseLife] of [['boost_plume',.23],['nitro_plume',.25]]){
 const events={0:[{effect,locator:'tail'}]}
 const origin=()=>[[0,0,0],[0,0,1],[1,0,0],[0,1,0]]
 for(let i=0;i<2;i++){
  const x=Math.sin(i*4.7*113.3+3*47.7)*43758.5453
  const life=baseLife*(.84+.22*(x-Math.floor(x)))
  const y=Math.sin(i*4.7*113.3+4*47.7)*43758.5453
  const speed=(effect==='boost_plume'?4.8:5.4)*(.88+.24*(y-Math.floor(y)))*16
  const alpha=fraction=>{
   const seconds=life*fraction,z=speed*(1-Math.exp(-.8*seconds))/.8
   return previewThrust(events,seconds,origin).find(p=>Math.abs(p.xyz[2]-z)<1e-12)?.alpha
  }
  assert.equal(alpha(0),1)
  assert.equal(alpha(.67),1)
  assert(Math.abs(alpha(.84)-.5)<1e-12)
  assert(alpha(.98)>0&&alpha(.98)<.02)
 }
}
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
const all=archive('brinebound.mcaddon')
// Name members on the command line to decode only their clips while working on them.
const named=process.argv.slice(2),chosen=products.map(p=>p.id).filter(id=>!named.length||named.includes(id))
for(const id of chosen){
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
 const kart=products.find(p=>p.id===id).kart
 for(const c of kart?['minecraft:rideable','minecraft:input_ground_controlled','minecraft:movement']:['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around','minecraft:movement'])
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
 assert.equal(i,bb.elements.filter(e=>e.type!=='locator').length)
 const clips=read(id+'/RP/animations/'+id+'.animation.json').animations
 if(id==='coffer_crab'){
  const cargo=bb.elements.filter(e=>/^(gold|pink)_/.test(e.name))
  assert(cargo.length>=2&&cargo.every(e=>groups.get('body').children.includes(e.uuid)))
  assert(clips[client.animations.reveal].bones.lid.rotation)
 }
 const source=products.find(p=>p.id===id)
 if(source?.stockEmitter){
  const effect=source.stockEmitter.effect
  assert(!geo.bones.some(b=>/^(bubble|drip|smoke)_/.test(b.name)),id)
  assert(geo.bones.some(b=>b.locators?.outlet),id)
  assert.match(client.particle_effects[effect],/^minecraft:/)
  for(const name of ['idle','walk',source.action]){
   const events=Object.values(clips[client.animations[name]].particle_effects).flat()
   assert(events.every(e=>e.effect===effect&&e.locator==='outlet'&&e.pre_effect_script),id)
  }
 }
 // Vehicle motion contracts are checked against the actual Bedrock exports.
 if(kart){
  const get=name=>clips[client.animations[name]].bones
  const v=(name,bone,channel,t)=>{
   const track=get(name)[bone]?.[channel]
   if(!track||Array.isArray(track))return track??[0,0,0]
   const samples=Object.entries(track).sort(([a],[b])=>a-b)
   let [prev,from]=samples[0]
   for(const [time,to] of samples){
    if(+time>=t)return time===prev?to:from.map((x,i)=>x+(to[i]-x)*(t-prev)/(time-prev))
    prev=time;from=to
   }
   return from
  }
  const allZero=track=>Object.values(track??{}).every(values=>values.every(n=>n===0))
  for(const bone of ['chassis','body','booster','hatch_l','hatch_r','wheel_fan'])for(const channel of ['position','rotation'])
   assert(allZero(get('idle')[bone]?.[channel]),id+' idle moves '+bone)
  assert(!clips[client.animations.idle].particle_effects,id+' idle exhaust is not quiet')
  assert(!geo.bones.some(b=>/^(puff|smoke|spark)_/.test(b.name)),id+' leftover FX cube')
  const byBone=Object.fromEntries(geo.bones.map(b=>[b.name,b]))
  const steerState=load('animation_controllers').animation_controllers['controller.animation.modelling.'+id+'.steer']
  assert.deepEqual(steerState.states.slide_left.animations,['drift_left'])
  assert.deepEqual(steerState.states.slide_right.animations,['drift_right'])
  assert(!client.scripts.animate.includes('drift'),id+' independent drift layer doubles steering')
  for(const [side,sign] of [['left',-1],['right',1]])for(const action of ['steer','drift']){
   const clip=action+'_'+side
   const yaw=bone=>v(clip,bone,'rotation',0)[1]
   if(kart.bike){
    assert.equal(Math.sign(yaw('fork')),sign)
    assert.equal(byBone.wheel_f.parent,'fork')
   }else{
    assert.equal(Math.sign(yaw('knuckle_l')),sign)
    assert.equal(Math.sign(yaw('knuckle_r')),sign)
    assert.notEqual(yaw('knuckle_l'),yaw('knuckle_r'))
    // Bedrock negates Z on export, so the physical control turns with the geometry, not against it.
    assert.equal(-Math.sign(v(clip,'helm','rotation',0)[2]),sign)
    assert.equal(byBone.wheel_fl.parent,'knuckle_l')
    assert.equal(byBone.wheel_fr.parent,'knuckle_r')
   }
  }
  assert.equal(client.particle_effects.smoke,'minecraft:balloon_gas_particle')
  assert.equal(client.particle_effects.spark,'minecraft:electric_spark_particle')
  const locatorNames=new Set(geo.bones.flatMap(b=>Object.keys(b.locators??{})))
  for(const name of ['drive','accel','drift_sparks','death']){
   const fx=Object.values(clips[client.animations[name]].particle_effects??{}).flat()
   assert(fx.length>0,id+' missing smoke or sparks')
   for(const e of fx){
    assert.match(client.particle_effects[e.effect],/^minecraft:/)
    assert(e.pre_effect_script&&locatorNames.has(e.locator))
    const anim=bb.animations.find(a=>a.name.endsWith('.'+name))
    assert(anim.animators.effects.keyframes.some(k=>k.data_points.some(d=>d.effect===e.effect&&d.locator===e.locator&&d.script===e.pre_effect_script)),e.locator)
   }
  }
  for(const name of ['drive','reverse'])for(const channel of ['position','rotation'])
   assert(allZero(get(name).chassis?.[channel]),id+' '+name+' moves the chassis at constant speed')
  for(const name of ['drift_left','drift_right'])for(const channel of ['position','rotation']){
   const samples=Object.values(get(name).chassis?.[channel]??{})
   assert(samples.every(sample=>sample.every((n,i)=>n===samples[0][i])),id+' '+name+' shakes the chassis')
  }
  for(const [name,last] of [['boost',1.8],['nitro',3.2]]){
   for(const [bone,ch] of [['chassis','position'],['chassis','rotation'],['booster','position'],['hatch_l','rotation'],['hatch_r','rotation'],['nitro','position'],['tank_l','position'],['tank_r','position'],['flame_0l','scale'],['flame_1','scale']])
    for(const t of [0,last])assert(v(name,bone,ch,t).every(x=>x===0),id+' '+name+' does not stow '+bone+' at '+t)
   assert(Math.abs(v(name,'hatch_l','rotation',.1)[2])>0&&v(name,'booster','position',.1)[1]===0,id+' hatch must lead the lift')
   assert(v(name,'booster','position',.45)[1]>0,id+' boost never deploys')
   const fx=clips[client.animations[name]].particle_effects, times=Object.keys(fx).map(Number)
   assert.equal(Math.min(...times),.45,id+' ignition must follow deployment')
   assert(Math.max(...times)<last-.25,id+' emission continues into stow')
   const locators=new Set(geo.bones.flatMap(b=>Object.keys(b.locators??{})))
   const locEditors=new Set(bb.elements.filter(e=>e.type==='locator').map(e=>e.name))
   const editableFX=Object.values(bb.animations.find(a=>a.name===client.animations[name]).animators).find(a=>a.type==='effect')
   const expected=Object.values(fx).flat()
   assert.equal(editableFX.keyframes.length,expected.length)
   for(const {effect,locator} of expected){
    assert(locators.has(locator)&&locEditors.has(locator),id+' missing nozzle '+locator)
    const alias=client.particle_effects[effect].split(':')[1],def=JSON.parse(Buffer.from(zip['RP/particles/'+alias+'.particle.json'])).particle_effect
    const params=def.description.basic_render_parameters
    assert.equal(params.material,'particles_blend')
    const png=PNG.sync.read(Buffer.from(zip['RP/'+params.texture+'.png']))
    const shades=new Set(Array.from({length:png.width*png.height},(_,i)=>png.data[4*i+3]))
    assert(shades.has(0)&&[...shades].filter(a=>a>0&&a<255).length>=(effect.endsWith('_plume')?7:8),id+' particle feathering absent')
    const opacity=def.components['minecraft:particle_appearance_tinting'].color[3]
    assert.match(opacity,/particle_age/)
    if(effect.endsWith('_plume')){
     assert(shades.has(255),id+' plume is missing the fully opaque core')
     const t='math.clamp((v.particle_age / v.particle_lifetime - 0.68) / 0.32, 0, 1)'
     assert.equal(opacity,'1 - math.pow('+t+', 2) * (3 - 2 * '+t+')')
    }else assert(!shades.has(255),id+' embers must stay translucent')
   }
   for(const bone of ['flame_0l','flame_0r','flame_1'])assert(allZero(get(name)[bone].scale),id+' solid exhaust still visible')
   assert.equal(expected.some(e=>e.locator==='nitro_tail'),name==='nitro')
   assert(Math.min(...Object.values(get(name).chassis.position).map(x=>x[1]))<0,id+' boost does not load the springs')
  }
  assert(v('nitro','nitro','position',1.25)[2]>0&&v('boost','nitro','position',1.0)[2]===0,id+' second stage timing')
 }
 // Every clip plays from a controller state or straight from the animate list, as karts do with their layers.
 const played=new Set(),controllers=load('animation_controllers').animation_controllers
 for(const entry of client.scripts.animate){
  const ref=client.animations[typeof entry==='string'?entry:Object.keys(entry)[0]]
  if(clips[ref]){played.add(ref);continue}
  const c=controllers[ref]
  assert(c&&c.states[c.initial_state])
  for(const state of Object.values(c.states)){
   for(const key of state.animations??[]){assert(clips[client.animations[key]]);played.add(client.animations[key])}
   for(const next of state.transitions??[])assert(c.states[Object.keys(next)[0]])
  }
 }
 assert.deepEqual(played,new Set(Object.keys(clips)))
 for(const [name,clip] of Object.entries(clips)){
  const anim=bb.animations.find(a=>a.name===name)
  assert.equal(clip.animation_length,anim.length)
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
for(const args of [['clearance.mjs'],['render.mjs','--audit'],['../_motion/reels.mjs','--check',...chosen],['../check-docs.mjs']])
 execFileSync(process.execPath,args,{stdio:'inherit'})
