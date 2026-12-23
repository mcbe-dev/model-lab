import {gifTicks} from '../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import {products} from './models.mjs'
import {emission, dimSteps} from './paint.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {clashes} from './clearance.mjs'
import {travel, effect} from './motion.mjs'
import {items, icon, grip, holdClip} from './items.mjs'
import {kartIds, kartSampler, kartStates, kartTriggers} from './karts.mjs'

process.chdir(import.meta.dirname)
const json = bytes => JSON.parse(Buffer.from(bytes))
const near = (a, b, limit, label) => a.forEach((v, i) => assert(Math.abs(v - b[i]) < limit, label))
const brightness = (data, i) => data[i] + data[i + 1] + data[i + 2]
const uuids = new Set()

function openPack(file) {
 const zip = unzipSync(fs.readFileSync(file))
 const [bp, rp] = ['BP', 'RP'].map(side => json(zip[side + '/manifest.json']))
 for (const {uuid} of [bp, rp].flatMap(m => [m.header, ...m.modules])) {
  assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-8[0-9a-f]{3}-[0-9a-f]{12}$/)
  assert(!uuids.has(uuid), uuid)
  uuids.add(uuid)
 }
 assert.deepEqual(bp.dependencies, [{uuid: rp.header.uuid, version: rp.header.version}])
 return zip
}
function checkDimming(id, client, zip, texture) {
 const read = key => PNG.sync.read(Buffer.from(zip['RP/' + client.textures[key] + '.png'])).data
 assert.equal(Object.keys(client.textures).length, dimSteps + 1)
 let last = texture.data
 for (let step = 1; step <= dimSteps; step++) {
  const data = read('dim' + step)
  for (let i = 0; i < data.length; i += 4) {
   if (!emission.has(texture.data[i + 3])) continue
   assert(brightness(data, i) < brightness(last, i) && data[i + 3] >= last[i + 3], id + ' dim step ' + step)
  }
  last = data
 }
 for (let i = 3; i < last.length; i += 4) assert(last[i] === 0 || last[i] === 255, id + ' glows after death')
}
function checkAtlas({bones}, {width, height, data}) {
 const owner = new Map()
 for (const {size: [w, h, d], uv: [u, v]} of bones.flatMap(b => b.cubes)) {
  assert([w, h, d].every(Number.isInteger))
  assert(u >= 0 && v >= 0 && u + 2 * (w + d) <= width && v + h + d <= height)
  const island = [w, h, d, u, v].join()
  for (const [a, b, W, H] of [[d, 0, 2 * w, d], [0, d, 2 * (w + d), h]]) {
   for (let y = v + b; y < v + b + H; y++) for (let x = u + a; x < u + a + W; x++) {
    const pixel = y * width + x
    assert.equal(owner.get(pixel) ?? island, island)
    assert(w === 0 || data[pixel * 4 + 3])
    owner.set(pixel, island)
   }
  }
 }
}
function checkGif(id, key, count) {
 const reader = new GifReader(fs.readFileSync(id + '/previews/' + id + '-' + key + '.gif'))
 const readerTicks = gifTicks(reader, count)
 const pixels = Buffer.alloc(reader.width * reader.height * 4), frames = new Set()
 for (let i = 0; i < count; i++) {
  if (readerTicks[i] !== readerTicks[i-1]) reader.decodeAndBlitFrameRGBA(readerTicks[i], pixels)
  frames.add(pixels.toString('base64'))
 }
 if (key === 'idle' && kartIds.includes(id)) assert.equal(frames.size, 1, id + ' parked pose must be still')
 else assert(frames.size > 1, key)
}
function checkStates(id, client, server, controller, clips) {
 const {states, initial_state} = controller
 assert(states[initial_state])
 const played = new Set()
 for (const state of Object.values(states)) {
  for (const key of state.animations) {
   assert(clips[client.animations[key]], key)
   played.add(key)
  }
  for (const target of (state.transitions ?? []).flatMap(Object.keys)) assert(states[target], target)
 }
 for (const entry of client.scripts.animate) for (const key of typeof entry === 'string' ? [entry] : Object.keys(entry)) if (key !== 'state' && key !== 'tire_fx') played.add(key)
 assert.equal(played.size, Object.keys(clips).length)
 const {events, component_groups} = server
 for (const event of Object.values(events)) {
  for (const name of [event.add, event.remove].flatMap(e => e?.component_groups ?? [])) assert(component_groups[name], name)
  for (const name of Object.keys(event.set_property ?? {})) assert(server.description.properties[name], name)
 }
 for (const group of Object.values(component_groups)) {
  const timer = group['minecraft:timer']
  if (timer) assert(events[timer.time_down_event.event])
 }
 const fade = component_groups['modelling:fading']['minecraft:timer'].time
 assert(fade > clips[client.animations.death].animation_length, id)
 // Fatal damage must start the scripted death so the vanilla flop never plays.
 const [fatal, spent] = server.components['minecraft:damage_sensor'].triggers
 assert.equal(fatal.on_damage.event, 'modelling:death', id)
 assert.deepEqual(fatal.on_damage.filters.all_of.map(f => f.test), ['has_damage', 'bool_property'], id)
 assert.equal(fatal.on_damage.filters.all_of[0].value, 'fatal', id)
 assert.equal(fatal.deals_damage, 'no', id)
 assert.equal(spent.on_damage.filters.domain, 'modelling:dying', id)
 assert.equal(spent.deals_damage, 'no', id)
 const death = events['modelling:death']
 assert(death.remove.component_groups.includes('modelling:alive'), id + ' keeps wandering while dying')
 assert.equal(component_groups['modelling:fading']['minecraft:movement'].value, 0, id)
 for (const key of Object.keys(server.components)) assert(!/^minecraft:behavior\./.test(key), id + ' ' + key + ' survives death')
}
function checkGait(name, bones, poses) {
 const feet = bones.filter(b => /^(leg|foot)_/.test(b.name) && !bones.some(c => c.parent === b.name))
 for (const {name: foot} of feet) {
  const steps = poses.map(pose => bounds(vertices(bones, pose, b => b.name === foot))).map(({low, high}) => ({height: low[1], z: (low[2] + high[2]) / 2}))
  const heights = steps.map(s => s.height), middle = (Math.min(...heights) + Math.max(...heights)) / 2
  const push = steps.slice(1).reduce((sum, {height, z}, i) => (height + steps[i].height) / 2 < middle ? sum + z - steps[i].z : sum, 0)
  assert(push > 0, name + ' ' + foot + ' slides forward by ' + (-push).toFixed(1))
 }
}
function checkMotion({id, bones}, clips, view) {
 const names = new Set(bones.map(b => b.name))
 const reach = view.visible_bounds_width * 8
 const floor = (view.visible_bounds_offset[1] - view.visible_bounds_height / 2) * 16
 const roof = floor + view.visible_bounds_height * 16
 for (const [name, clip] of Object.entries(clips)) {
  // The kart wheel layer is a MoLang expression; checkKart covers it.
  if (JSON.stringify(clip.bones).includes('"v.')) continue
  for (const [bone, channels] of Object.entries(clip.bones)) {
   assert(names.has(bone), bone)
   for (const track of Object.values(channels)) {
    const keys = Object.keys(track).map(Number)
    assert(keys.every((t, i) => !i || t > keys[i - 1]))
    assert.equal(keys.at(-1), clip.animation_length)
    // A part that spins may end whole turns away from where it started.
    const [start, end] = [Object.values(track)[0], Object.values(track).at(-1)]
    const seam = start.map((n, i) => n - end[i]).map(d => track === channels.rotation ? d - 360 * Math.round(d / 360) : d)
    if (clip.loop === true) near(seam, [0, 0, 0], .01, name + ' ' + bone + ' loop seam')
   }
  }
  const poses = Array.from({length: Math.round(clip.animation_length * 10) + 1}, (_, i) => poseAt(bones, clip, i / 10))
  if (name.endsWith('.' + travel(id))) checkGait(name, bones, Array.from({length: 41}, (_, i) => poseAt(bones, clip, clip.animation_length * i / 40)))
  // Kart flames, smoke and sparks and the effects of a creature are drawn only while in use and pass
  // through nothing solid.
  const solidBones = bones.filter(b => !/^(flame|smoke|spark)_/.test(b.name) && !effect(b.name))
  for (const [pair, {growth, frame}] of Object.entries(clashes(solidBones, poses))) {
   if (/^body \/ beam_/.test(pair)) continue
   assert(growth < 2, name + ' ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + frame / 10)
  }
  for (let i = 0; i <= clip.animation_length * 20; i++) {
   const {low, high} = bounds(vertices(bones, poseAt(bones, clip, i / 20), b => !effect(b.name)))
   assert(low[1] > -1.5, name + ' enters the ground at ' + i / 20 + ': ' + low[1])
   assert(low[1] >= floor && high[1] <= roof, name + ' leaves the visible bounds')
   for (const axis of [0, 2]) assert(-low[axis] <= reach && high[axis] <= reach, name + ' leaves the visible bounds')
  }
  if (name.endsWith('.death')) {
   const {low} = bounds(vertices(bones, poseAt(bones, clip, clip.animation_length), b => !effect(b.name)))
   assert(Math.abs(low[1]) <= .5, name + ' ends ' + low[1].toFixed(2) + ' units off the floor')
  }
 }
}

// Karts play layers over their states: check every clip that plays while moving
// with full steering either way, every layer over the drive, and a drift over each
// boost. Steering eases to zero below walking speed, so clips that stop the kart
// are checked straight.
const rolling = ['drive', 'reverse', 'air', 'land', 'hit', 'boost', 'nitro', 'item']
function checkKart({id, bones}, clips) {
 const short = Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip]))
 const sample = kartSampler(id, bones, short)
 const add = (a, b) => {
  for (const [name, channels] of Object.entries(b)) for (const c of ['position', 'rotation']) channels[c].forEach((v, i) => { a[name][c][i] += v })
  return a
 }
 const extra = (key, time) => poseAt(bones, short[key], time)
 const cases = [
  ...[...kartStates(id), ...kartTriggers(id)].flatMap(key => (rolling.includes(key) ? [null, 1, 3] : [null]).map(steer => [key, steer && ['steer', steer]])),
  ...['steer', 'throttle', 'drift_left', 'drift_right'].map(key => [key, null]),
  ...['boost', 'nitro', 'drive'].flatMap(key => ['drift_left', 'drift_right'].map(layer => [key, [layer, null]]))
 ]
 for (const [key, layer] of cases) {
  const length = short[key].animation_length, count = Math.round(length * 10)
  const poses = Array.from({length: count + 1}, (_, i) => {
   const t = length * i / count, {pose, visible} = sample(key, t)
   if (layer) add(pose, extra(layer[0], layer[1] ?? t % short[layer[0]].animation_length))
   return {pose, visible}
  })
  const label = id + ' ' + key + (layer ? ' + ' + layer[0] + (layer[1] ? '@' + layer[1] : '') : '')
  const shown = bones.filter(b => !/^(flame|smoke|spark)_/.test(b.name) && !effect(b.name))
  for (const [pair, {growth, frame}] of Object.entries(clashes(shown, poses.map(p => p.pose)))) {
   // The body slides up and down around the axle beams that run through it.
   if (/^body \/ beam_/.test(pair)) continue
   assert(growth < 1.2, label + ' ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + (frame * length / count).toFixed(2))
  }
  for (const {pose, visible} of poses) {
   const {low} = bounds(vertices(bones, pose, b => visible(b.name) && !effect(b.name)))
   assert(low[1] > -1, label + ' enters the ground: ' + low[1].toFixed(2))
  }
 }
}

// Validate the packaged locator/effect graph and the deliberately late alpha fade.
function checkTires(id,bones,project,clips,client,zip,controllers){
 // Turning is tested on the actual exported joints and their parent chains, not by clip names.
 const front=bones.filter(b=>/^wheel_f/.test(b.name)), bike=front.length===1
 const aliases=Object.fromEntries(Object.entries(client.particle_effects).filter(([name])=>name.startsWith('tire_')))
 assert.deepEqual(aliases,{tire_smoke:'minecraft:balloon_gas_particle',tire_dust:'minecraft:dust_plume',
  tire_spark:'minecraft:electric_spark_particle',tire_debris:'minecraft:basic_crit_particle'})
 const roots=bones.find(b=>b.name==='heart').locators
 const contacts=Object.entries(roots).filter(([name])=>name.startsWith('tire_'))
 assert.equal(contacts.length,bike?1:2)
 for(const [,point] of contacts)assert(point[1]>0&&point[1]<2)
 for(const [dir,sign] of [['left',-1],['right',1]]){
  const drift=clips[client.animations['drift_'+dir]]
  const width=clip=>front.map(b=>clip.bones[b.parent]?.rotation)
  const angle=(track,t,axis)=>Object.entries(track).reduce((best,entry)=>Math.abs(+entry[0]-t)<Math.abs(+best[0]-t)?entry:best)[1][axis]
  const steering={clip:clips[client.animations.steer],time:dir==='left'?1:3}
  for(const track of width(steering.clip))assert.equal(Math.sign(angle(track,steering.time,1)),sign)
  for(const track of width(drift)){
   const local=angle(track,1.5,1), root=angle(drift.bones.heart.rotation,1.5,1)
   assert.equal(Math.sign(local),sign,id+' front axle steers outward on '+dir)
   assert.equal(Math.sign(local+root),sign,id+' chassis cancels the steering on '+dir)
  }
  if(bike){
   assert(front.every(b=>b.parent==='fork'))
   const fork=bones.find(b=>b.name==='fork')
   assert(fork.cubes.some(c=>c.size[0]>=7&&c.origin[1]>fork.pivot[1]),id+' fork does not carry the full handlebar')
  }else{
   assert.equal(Math.sign(angle(steering.clip.bones['steering'].rotation,steering.time,2)),sign)
   assert.equal(Math.sign(angle(drift.bones['steering'].rotation,1.5,2)),sign)
  }
 }

 const fx=controllers[client.animations.tire_fx]
 assert(client.scripts.animate.includes('tire_fx'))
 for(const [i,name] of ['tire_dust','tire_spark','tire_debris'].entries()){
  assert(fx.states.none.transitions.some(x=>x[name+'_a']?.endsWith(' == '+(i+1))))
  for(const [phase,other] of [['a','b'],['b','a']]){
   const state=fx.states[name+'_'+phase]
   assert(state.transitions.at(-1)[name+'_'+other]?.includes('v.tire_fx_at'))
   assert(state.particle_effects.length===contacts.length&&state.particle_effects.every(e=>e.effect===name&&roots[e.locator]&&e.bind_to_actor===false))
  }
 }
 for(const key of ['drift_left','drift_right']){
  assert.equal(clips[client.animations[key]].particle_effects,undefined,id+' doubles the drift layer particles')
  assert(project.animations.find(a=>a.name===client.animations[key]).animators.effects.keyframes.length>0)
 }
}

function checkExhaust(id, bones, project, clips, client, assets, steady, oldFlame) {
 const locators = new Set(bones.flatMap(b => Object.keys(b.locators ?? {})))
 assert.equal(locators.size,id==='dispatch_bike'?4:5,id)
 assert.deepEqual([...locators].sort(), project.elements.filter(e => e.type === 'locator').map(e => e.name).sort(), id)
 assert(bones.filter(b => oldFlame.test(b.name)).every(b => !b.cubes.length), id)
 for (const key of steady) {
  const clip = clips[client.animations[key]]
  assert(!clip.particle_effects && !clip.bones.body?.position && !clip.bones.body?.rotation, id + ' should not vibrate in ' + key)
 }
 for (const key of ['boost', 'nitro']) {
  const clip = clips[client.animations[key]]
  assert(Object.keys(clip.particle_effects).length > 3, id)
  const editor = project.animations.find(a => a.name === client.animations[key]).animators.effects
  assert.equal(editor.keyframes.length, Object.values(clip.particle_effects).flat().length)
  for (const {effect, locator} of Object.values(clip.particle_effects).flat()) {
   assert(locators.has(locator), id + ' unknown locator: ' + locator)
   const match = client.particle_effects[effect]
   const def = JSON.parse(Buffer.from(assets['RP/particles/' + match.split(':')[1] + '.particle.json'])).particle_effect
   assert.equal(def.description.identifier, match)
   const render = def.description.basic_render_parameters
   assert.equal(render.material, 'particles_blend')
   const png = PNG.sync.read(Buffer.from(assets['RP/' + render.texture + '.png']))
   const alpha = new Set(Array.from(png.data).filter((_, i) => i % 4 === 3))
   assert(alpha.has(0) && [...alpha].filter(a => a > 0 && a < 255).length >= 7)
   assert.equal(alpha.has(255), effect.endsWith('_plume'))
   if (effect.endsWith('_plume')) assert(def.components['minecraft:particle_appearance_tinting'].color[3].includes('v.particle_lifetime - 0.68) / 0.32'))
  }
 }
}

const combined = openPack('stormpost_quay.mcaddon')
for (const {id, mob} of products) {
 const zip = openPack(id + '/' + id + '.mcaddon')
 for (const [key, bytes] of Object.entries(zip)) {
  assert(fs.readFileSync(id + '/' + key).equals(bytes), key)
  if (!/manifest|\/texts\/|terrain_texture/.test(key)) assert.deepEqual(bytes, combined[key], key)
 }
 const kind = mob ? 'entity' : 'blocks'
 const geometry = json(zip['RP/models/' + kind + '/' + id + '.geo.json'])['minecraft:geometry'][0]
 const project = json(fs.readFileSync(id + '/' + id + '.bbmodel'))
 const atlas = PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64'))
 const texture = PNG.sync.read(Buffer.from(zip['RP/textures/' + kind + '/' + id + '.png']))
 const {bones, description} = geometry
 assert.deepEqual([description.texture_width, description.texture_height], [atlas.width, atlas.height])
 assert.equal(project.elements.filter(e => e.type === 'cube').length, bones.flatMap(b => b.cubes).length)
 if (mob) checkDimming(id, json(zip['RP/entity/' + id + '.entity.json'])['minecraft:client_entity'].description, zip, texture)
 for (let i = 3; i < texture.data.length; i += 4) if (mob && emission.has(texture.data[i])) texture.data[i] = 255
 assert(texture.data.equals(atlas.data))
 const seen = new Set()
 for (const {name, parent} of bones) {
  assert(!seen.has(name) && (!parent || seen.has(parent)), name)
  seen.add(name)
 }
 checkAtlas(geometry, atlas)

 const icon = PNG.sync.read(fs.readFileSync(id + '/' + id + '.png'))
 assert.deepEqual([icon.width, icon.height], [32, 32])

 if (mob) {
  const client = json(zip['RP/entity/' + id + '.entity.json'])['minecraft:client_entity'].description
  const server = json(zip['BP/entities/' + id + '.json'])['minecraft:entity']
  const clips = json(zip['RP/animations/' + id + '.animation.json']).animations
  const controllers = json(zip['RP/animation_controllers/' + id + '.json']).animation_controllers
  assert.equal(client.identifier, 'modelling:' + id)
  assert.equal(server.description.identifier, client.identifier)
  assert.equal(client.geometry.default, description.identifier)
  assert.equal(client.textures.default, 'textures/entity/' + id)
  assert(json(zip['RP/render_controllers/' + id + '.json']).render_controllers[client.render_controllers[0]])
  assert.deepEqual(Object.keys(clips).sort(), project.animations.map(a => a.name).sort())
  checkStates(id, client, server, controllers[client.animations.state], clips)
  checkMotion({id, bones}, clips, description)
  if (kartIds.includes(id)) {
   checkKart({id, bones}, clips)
   checkExhaust(id,bones,project,clips,client,zip,['idle','drive','reverse'],/^(flame|smoke|spark)_/)
   checkTires(id,bones,project,clips,client,zip,controllers)
  }
  for (const [name, clip] of Object.entries(clips)) checkGif(id, name.split('.').at(-1), Math.round(clip.animation_length * 20))
 } else {
  const block = json(zip['BP/blocks/' + id + '.json'])['minecraft:block']
  const {components} = block
  assert.equal(block.description.identifier, 'modelling:' + id)
  assert.equal(components['minecraft:geometry'], description.identifier)
  const {texture: key} = components['minecraft:material_instances']['*']
  for (const pack of [zip, combined]) {
   const {textures} = json(pack['RP/textures/terrain_texture.json']).texture_data[key]
   assert(pack['RP/' + textures + '.png'])
  }
  // Custom block geometry is limited to 30 units per axis.
  // https://learn.microsoft.com/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_geometry
  const {low, high} = bounds(vertices(bones))
  for (const axis of [0, 1, 2]) assert(high[axis] - low[axis] <= 30 && low[axis] >= -14 && high[axis] <= 30, id + ' exceeds the block limit')
 }
 console.log('PASS', id, bones.length, 'bones')
}

for (const item of items) {
 const {id} = item, zip = openPack(id + '/' + id + '.mcaddon')
 for (const [key, bytes] of Object.entries(zip)) {
  assert(fs.readFileSync(id + '/' + key).equals(bytes), key)
  if (!/manifest|\/texts\/|item_texture/.test(key)) assert.deepEqual(bytes, combined[key], key)
 }
 const {description, components} = json(zip['BP/items/' + id + '.json'])['minecraft:item']
 assert.equal(description.identifier, 'modelling:' + id)
 assert(['items', 'equipment', 'nature'].includes(description.menu_category.category), id)
 for (const pack of [zip, combined]) {
  const {textures} = json(pack['RP/textures/item_texture.json']).texture_data[components['minecraft:icon']]
  const image = PNG.sync.read(Buffer.from(pack['RP/' + textures + '.png']))
  assert.deepEqual([image.width, image.height], [16, 16], id)
  assert(image.data.equals(icon(item).data), id + ' icon')
  assert(pack['RP/texts/en_US.lang'] && Buffer.from(pack['RP/texts/en_US.lang']).toString().includes('item.modelling:' + id + '.name=' + item.title), id + ' name')
 }

 // The held model: attachable -> geometry bound to the hand + hold pose + texture.
 const attachable = json(zip['RP/attachables/' + id + '.json'])['minecraft:attachable'].description
 assert.equal(attachable.identifier, description.identifier)
 assert.deepEqual(attachable.materials, {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'}, id)
 assert.deepEqual(attachable.render_controllers, ['controller.render.item_default'], id)
 assert.equal(attachable.textures.default, 'textures/entity/' + id)
 assert.equal(attachable.textures.enchanted, 'textures/misc/enchanted_item_glint')
 const model = json(zip['RP/models/entity/' + id + '.geo.json'])
 assert(Number(model.format_version.split('.')[1]) >= 16, id + ' needs geometry 1.16.0 for bone binding')
 const geometry = model['minecraft:geometry'][0], {bones} = geometry
 assert.equal(attachable.geometry.default, geometry.description.identifier)
 assert.equal(geometry.description.identifier, 'geometry.modelling.' + id)
 const roots = bones.filter(b => !b.parent)
 assert.equal(roots.length, 1, id + ' has one root bone')
 assert.deepEqual([roots[0].name, roots[0].binding, roots[0].cubes.length], ['grip_root', grip, 0], id + ' grip')
 const seen = new Set()
 for (const {name, parent} of bones) {
  assert(!seen.has(name) && (!parent || seen.has(parent)), id + ' ' + name)
  seen.add(name)
 }
 const clips = json(zip['RP/animations/' + id + '.animation.json']).animations
 assert.deepEqual(clips, holdClip(item), id + ' hold clip')
 assert.deepEqual(attachable.animations, {hold: 'animation.modelling.' + id + '.hold'})
 assert.deepEqual(attachable.scripts.animate, ['hold'])
 const {rotation, position} = clips[attachable.animations.hold].bones.grip_root
 for (const value of [...rotation, ...position]) assert(typeof value === 'number' || /^c\.is_first_person \? [-\d.]+ : [-\d.]+$/.test(value), id + ' ' + value)
 const project = json(fs.readFileSync(id + '/' + id + '.bbmodel'))
 const atlas = PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64'))
 const texture = PNG.sync.read(Buffer.from(zip['RP/textures/entity/' + id + '.png']))
 assert.deepEqual([geometry.description.texture_width, geometry.description.texture_height], [texture.width, texture.height])
 assert(texture.data.equals(atlas.data), id + ' texture')
 assert.equal(project.elements.length, bones.flatMap(b => b.cubes).length)
 checkAtlas(geometry, texture)
 const {low, high} = bounds(vertices(bones))
 const tall = high[1] - low[1]
 assert(tall >= 4 && tall <= 18 && Math.max(high[0] - low[0], high[2] - low[2]) <= 18, id + ' is not hand-sized')
 for (const key of ['3d', 'front', 'back', 'left', 'right', 'top', 'bottom', 'texture', 'hold-first', 'hold-third']) {
  assert(fs.existsSync(id + '/previews/' + id + '-' + key + '.png'), id + ' ' + key)
 }
 if (components['minecraft:food']) assert.equal(components['minecraft:use_animation'], 'drink', id)
 if (components['minecraft:hand_equipped']) assert.equal(components['minecraft:max_stack_size'], 1, id)
 const preview = PNG.sync.read(fs.readFileSync(id + '/previews/' + id + '-icon.png'))
 assert.deepEqual([preview.width, preview.height], [256, 256], id)
 console.log('PASS', id, 'held item', bones.length, 'bones')
}
