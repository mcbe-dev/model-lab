import {gifTicks} from '../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import {products} from './models.mjs'
import {items} from './items.mjs'
import {emission, dimSteps} from './paint.mjs'
import {vertices, bounds, poseAt, transforms} from './rig.mjs'
import {clashes} from './clearance.mjs'
import {kartStacks, composePose} from './kart-motion.mjs'

process.chdir(import.meta.dirname)
const json = bytes => JSON.parse(Buffer.from(bytes))
const near = (a, b, limit, label) => a.forEach((v, i) => assert(Math.abs(v - b[i]) < limit, label))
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
   assert(data[i + 2] < last[i + 2] && data[i + 3] >= last[i + 3], id + ' dim step ' + step)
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
    assert(w * h * d === 0 || data[pixel * 4 + 3])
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
 assert(frames.size > 1, key)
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
 // Kart layers play from the entity script with weights.
 for (const entry of client.scripts.animate) if (typeof entry === 'object') for (const key of Object.keys(entry)) {
  assert(clips[client.animations[key]], key)
  played.add(key)
 }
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
 const [fatal, dead] = server.components['minecraft:damage_sensor'].triggers
 assert.equal(fatal.on_damage.event, 'modelling:death', id)
 assert.deepEqual(fatal.on_damage.filters.all_of.map(f => f.test), ['has_damage', 'bool_property'], id)
 assert.equal(fatal.on_damage.filters.all_of[0].value, 'fatal', id)
 assert.equal(fatal.deals_damage, 'no', id)
 assert.equal(dead.on_damage.filters.domain, 'modelling:dying', id)
 assert.equal(dead.deals_damage, 'no', id)
 assert.equal(component_groups['modelling:fading']['minecraft:movement'].value, 0, id)
 const fade = component_groups['modelling:fading']['minecraft:timer'].time
 assert(fade > clips[client.animations.death].animation_length, id)
}
// Every layer stack a kart can play at once stays clear of the ground and of
// its own parts, the same way single clips are tested.
function checkKart({id, bones}, clips) {
 const short = Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip]))
 for (const stack of kartStacks()) {
  const length = Math.max(...stack.map(key => short[key].loop === true ? 0 : short[key].animation_length), 2)
  const poses = Array.from({length: Math.round(length * 10) + 1}, (_, i) => composePose(bones, short, stack.map(key => [key, i / 10, 1])))
  const label = id + ' ' + stack.join('+')
  for (const [pair, {growth, frame}] of Object.entries(clashes(bones, poses))) {
   assert(growth < 2.4, label + ' ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + frame / 10)
  }
  poses.forEach((pose, i) => {
   const {low} = bounds(vertices(bones, pose))
   assert(low[1] > -1.5, label + ' enters the ground at ' + i / 10 + ': ' + low[1].toFixed(2))
  })
 }
}
function checkMotion({id, bones}, clips, view) {
 const names = new Set(bones.map(b => b.name))
 const reach = view.visible_bounds_width * 8
 const floor = (view.visible_bounds_offset[1] - view.visible_bounds_height / 2) * 16
 const roof = floor + view.visible_bounds_height * 16
 for (const [name, clip] of Object.entries(clips)) {
  for (const [bone, channels] of Object.entries(clip.bones)) {
   assert(names.has(bone), bone)
   for (const [channel, track] of Object.entries(channels)) {
    const keys = Object.keys(track).map(Number)
    assert(keys.every((t, i) => !i || t > keys[i - 1]))
    assert.equal(keys.at(-1), clip.animation_length)
    // A spinning part may end its loop on a whole number of turns.
    const wrap = channel === 'rotation' ? v => (v % 360 + 360) % 360 : v => v
    if (clip.loop === true) near(Object.values(track)[0].map(wrap), Object.values(track).at(-1).map(wrap), .01, name + ' ' + bone + ' loop seam')
   }
  }
  const poses = Array.from({length: Math.round(clip.animation_length * 10) + 1}, (_, i) => poseAt(bones, clip, i / 10))
  for (const [pair, {growth, frame}] of Object.entries(clashes(bones, poses))) {
   assert(growth < 2.4, name + ' ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + frame / 10)
  }
  for (let i = 0; i <= clip.animation_length * 20; i++) {
   const {low, high} = bounds(vertices(bones, poseAt(bones, clip, i / 20)))
   assert(low[1] > -1.5, name + ' enters the ground at ' + i / 20 + ': ' + low[1])
   assert(low[1] >= floor && high[1] <= roof, name + ' leaves the visible bounds')
   for (const axis of [0, 2]) assert(-low[axis] <= reach && high[axis] <= reach, name + ' leaves the visible bounds')
  }
 }
}

function checkStock(id,bones,clips,client,project) {
 const stock = Object.entries(client.particle_effects ?? {}).filter(([key]) => key.startsWith('stock_'))
 const aliases = new Set(stock.map(([key,name]) => {
  assert(['minecraft:balloon_gas_particle','minecraft:falling_dust_top_snow_particle',
   'minecraft:basic_crit_particle','minecraft:electric_spark_particle'].includes(name), id + ' unverified stock effect')
  return key
 }))
 const existing = new Set(bones.flatMap(b => Object.keys(b.locators ?? {})))
 if (aliases.size) assert(!bones.some(b => /^(smoke_|steam_|skid_|spray_|puff_|spark(?:\d+)?_|ember_)/.test(b.name)),id + ' retains FX geometry')
 const seen = new Set()
 for (const [name,clip] of Object.entries(clips)) {
  const bb = project.animations.find(a => a.name === name).animators.effects?.keyframes ?? []
  for (const [time,events] of Object.entries(clip.particle_effects ?? {})) for (const {effect,locator,pre_effect_script} of events) {
   if (!effect.startsWith('stock_')) continue
   assert(aliases.has(effect) && existing.has(locator),id + ' missing stock alias or attachment')
   assert(+time > 0 && +time < clip.animation_length)
   assert(bb.some(k => k.time === +time && k.data_points.some(p => p.effect === effect && p.locator === locator && p.script === (pre_effect_script ?? ''))),
    id + ' stock Blockbench event differs')
   seen.add(effect)
  }
 }
 assert.deepEqual(seen,aliases)
}
function checkSteering(id,bones,clips) {
 const wheel = bones.find(b => b.name.startsWith('knuckle_front')) ?? bones.find(b => b.name==='fork') ?? bones.find(b => b.name.startsWith('wheel_front'))
 const control = bones.find(b => b.name==='steering')
 for (const action of ['steer','drift']) for (const side of ['left','right']) {
  const clip = clips['animation.modelling.' + id + '.' + action + '_' + side]
  const local = poseAt(bones,clip,clip.animation_length/2)
  const names = [wheel,control].filter(Boolean).map(b => b.name)
  const xf = transforms(bones,Object.fromEntries(names.map(n => [n,local[n]])))
  const sign = side==='left'?1:-1
  assert(sign * xf[wheel.name]([0,0,-1], true)[0] > .1, id + ' front wheel sign: ' + action + '_' + side)
  if (control) assert(sign * xf[control.name]([0,1,0], true)[0] > .1,id + ' handwheel sign: ' + action + '_' + side)
 }
}

function checkThrust(id, bones, clips, client, project, zip) {
 const at = key => clips['animation.modelling.' + id + '.' + key]
 for (const key of ['idle', 'drive', 'reverse']) {
  assert(!at(key).bones.body?.position && !at(key).bones.body?.rotation, id + ' frame shakes at ' + key)
  assert(Object.values(at(key).particle_effects ?? {}).flat().every(e => e.effect.startsWith('stock_')))
 }
 const locators = new Set(bones.flatMap(b => Object.keys(b.locators ?? {})))
 assert.deepEqual(new Set(project.elements.filter(e => e.type === 'locator').map(e => e.name)), locators)
 assert(!bones.some(b => /^(flame|blast|ember_flame)_\d+$/.test(b.name)), id + ' retains solid boost geometry')
 for (const key of ['boost','nitro']) {
  const entries = Object.entries(at(key).particle_effects)
  const thrust = entries.filter(([,list]) => list.some(e => !e.effect.startsWith('stock_')))
  assert(thrust.length >= 6)
  assert(thrust.every(([t]) => +t > 0 && +t < at(key).animation_length - .25))
  const bb = project.animations.find(a => a.name.endsWith('.' + key)).animators.effects.keyframes
  assert.deepEqual(bb.map(k => [k.time, k.data_points[0].effect, k.data_points[0].locator]),
   entries.flatMap(([t, list]) => list.map(e => [+t, e.effect, e.locator])))
  const effects = entries.flatMap(([, list]) => list)
  assert(effects.every(e => locators.has(e.locator) && client.particle_effects[e.effect]))
  assert(effects.some(e => e.effect.endsWith('_plume')) && effects.some(e => e.effect.endsWith('_embers')))
 }
 for (const [alias, effect] of Object.entries(client.particle_effects)) {
  if (effect.startsWith('minecraft:')) continue
  const definition = json(zip['RP/particles/' + effect.split(':')[1] + '.particle.json']).particle_effect
  assert.equal(definition.description.identifier, effect)
  const params = definition.description.basic_render_parameters
  assert.equal(params.material, 'particles_blend')
  const png = PNG.sync.read(Buffer.from(zip['RP/' + params.texture + '.png']))
  const levels = new Set(Array.from({length: png.width * png.height}, (_, i) => png.data[4 * i + 3]))
  assert(levels.has(0) && [...levels].some(a => a > 0 && a < 255))
  assert.equal(levels.has(255), alias.endsWith('_plume'))
  if (alias.endsWith('_plume')) {
   const fade = definition.components['minecraft:particle_appearance_tinting'].color[3]
   assert.match(fade, /v\.particle_age \/ v\.particle_lifetime - 0\.68/)
  }
 }
}

const picked = process.argv.slice(2), chosen = p => !picked.length || picked.includes(p.id)
const combined = openPack('aurora_caravan.mcaddon')
for (const {id, mob} of products.filter(chosen)) {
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
 assert.equal(project.elements.filter(e => e.type !== 'locator').length, bones.flatMap(b => b.cubes).length)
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
  if (products.find(p => p.id === id).kart) {
   checkKart({id, bones}, clips)
   checkThrust(id, bones, clips, client, project, zip)
   checkSteering(id,bones,clips)
  }
  checkStock(id,bones,clips,client,project)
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
const views = ['3d', 'front', 'back', 'left', 'right', 'top', 'bottom', 'texture', 'icon', 'hold-first', 'hold-third']
for (const {id} of items.filter(chosen)) {
 const zip = openPack(id + '/' + id + '.mcaddon')
 for (const [key, bytes] of Object.entries(zip)) {
  assert(fs.readFileSync(id + '/' + key).equals(bytes), key)
  if (!/manifest|\/texts\/|item_texture/.test(key)) assert.deepEqual(bytes, combined[key], key)
 }
 const item = json(zip['BP/items/' + id + '.json'])['minecraft:item']
 assert.equal(item.description.identifier, 'modelling:' + id)
 const key = item.components['minecraft:icon']
 for (const pack of [zip, combined]) {
  const {textures} = json(pack['RP/textures/item_texture.json']).texture_data[key]
  const icon = PNG.sync.read(Buffer.from(pack['RP/' + textures + '.png']))
  assert.deepEqual([icon.width, icon.height], [16, 16])
  assert(json(pack['RP/textures/item_texture.json']).texture_name === 'atlas.items')
  assert(Buffer.from(pack['RP/texts/en_US.lang']).toString().includes('item.modelling:' + id + '.name='), id + ' needs a name')
 }

 // The held model: attachable -> geometry + hold pose + texture.
 const held = json(zip['RP/attachables/' + id + '.json'])['minecraft:attachable'].description
 assert.equal(held.identifier, item.description.identifier)
 assert.deepEqual(held.materials, {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'})
 assert.deepEqual(held.render_controllers, ['controller.render.item_default'])
 assert.equal(held.textures.enchanted, 'textures/misc/enchanted_item_glint')
 const geometry = json(zip['RP/models/entity/' + id + '.geo.json'])['minecraft:geometry'][0]
 const {bones, description} = geometry
 assert.equal(held.geometry.default, description.identifier)
 assert.equal(description.identifier, 'geometry.modelling.' + id)
 const project = json(fs.readFileSync(id + '/' + id + '.bbmodel'))
 const atlas = PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64'))
 const texture = PNG.sync.read(Buffer.from(zip['RP/' + held.textures.default + '.png']))
 assert.deepEqual([description.texture_width, description.texture_height], [atlas.width, atlas.height])
 assert(texture.data.equals(atlas.data), id + ' texture differs from the project')
 assert.equal(project.elements.length, bones.flatMap(b => b.cubes).length)
 const [root, ...parts] = bones
 assert.equal(root.name, 'grip_root')
 assert.equal(root.binding, 'q.item_slot_to_bone_name(c.item_slot)')
 assert(!root.parent && !root.cubes.length && parts.length && parts.every(b => b.parent && !b.binding), id + ' needs one bound top-level bone')
 const seen = new Set([root.name])
 for (const {name, parent} of parts) {
  assert(!seen.has(name) && seen.has(parent), name)
  seen.add(name)
 }
 checkAtlas(geometry, atlas)
 const {low, high} = bounds(vertices(bones))
 const tall = Math.max(...high.map((v, i) => v - low[i]))
 assert(tall >= 4 && tall <= 16, id + ' is not hand-sized: ' + tall)
 const clips = json(zip['RP/animations/' + id + '.animation.json']).animations
 assert.deepEqual(Object.keys(clips), [held.animations[held.scripts.animate[0]]])
 const pose = clips[held.animations.hold]
 assert.equal(pose.loop, true)
 assert.deepEqual(Object.keys(pose.bones), [root.name])
 const channels = Object.values(pose.bones[root.name])
 assert(channels.length === 2 && channels.every(values => values.length === 3))
 assert(channels.flat().some(v => /^c\.is_first_person \? -?[\d.]+ : -?[\d.]+$/.test(v)), id + ' needs a first-person branch')
 for (const view of views) {
  const preview = PNG.sync.read(fs.readFileSync(id + '/previews/' + id + '-' + view + '.png'))
  if (view === 'icon') assert.deepEqual([preview.width, preview.height], [256, 256])
 }
 console.log('PASS', id, 'held item', bones.length, 'bones')
}
