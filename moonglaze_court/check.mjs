import {gifTicks} from '../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import {thrustAliases} from './kart-exhaust.mjs'
import {stockAliases,hasStockSmoke} from './stock-smoke.mjs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import {products} from './models.mjs'
import {emission, dimSteps} from './paint.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {clashes} from './clearance.mjs'
import {items, icon} from './items.mjs'
import {layers, actions, layerCombos, compose} from './kart-motion.mjs'
import {transforms, cubeSpace} from './rig.mjs'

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
 // Kart layers play from the client script on top of the state controller.
 for (const entry of client.scripts.animate) {
  const key = typeof entry === 'string' ? entry : Object.keys(entry)[0]
  if (key === 'state') continue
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
 const [fatal, corpse] = server.components['minecraft:damage_sensor'].triggers
 assert.deepEqual(fatal.on_damage.filters.all_of[0], {test: 'has_damage', value: 'fatal'}, id)
 assert.equal(fatal.on_damage.event, 'modelling:death', id)
 assert.equal(fatal.deals_damage, 'no', id)
 assert.deepEqual(corpse.on_damage.filters, {test: 'bool_property', domain: 'modelling:dying', value: true}, id)
 assert.equal(corpse.deals_damage, 'no', id)
 assert.equal(component_groups['modelling:fading']['minecraft:movement'].value, 0, id)
 const fade = component_groups['modelling:fading']['minecraft:timer'].time
 assert(fade > clips[client.animations.death].animation_length, id)
}
function checkMotion({id, bones}, clips, view) {
 const names = new Set(bones.map(b => b.name))
 const reach = view.visible_bounds_width * 8
 const floor = (view.visible_bounds_offset[1] - view.visible_bounds_height / 2) * 16
 const roof = floor + view.visible_bounds_height * 16
 const rest = bounds(vertices(bones)).low[1]
 for (const [name, clip] of Object.entries(clips)) {
  for (const [bone, channels] of Object.entries(clip.bones)) {
   assert(names.has(bone), bone)
   for (const track of Object.values(channels)) {
    const keys = Object.keys(track).map(Number)
    assert(keys.every((t, i) => !i || t > keys[i - 1]))
    assert.equal(keys.at(-1), clip.animation_length)
    // A spinning part may close its loop on whole turns.
    const whole = (v, i) => track === channels.rotation ? v - 360 * Math.round((v - Object.values(track)[0][i]) / 360) : v
    if (clip.loop === true) near(Object.values(track)[0], Object.values(track).at(-1).map(whole), .01, name + ' ' + bone + ' loop seam')
   }
  }
  const poses = Array.from({length: Math.round(clip.animation_length * 10) + 1}, (_, i) => poseAt(bones, clip, i / 10))
  for (const [pair, {growth, frame}] of Object.entries(clashes(bones, poses))) {
   assert(growth < 2.4, name + ' ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + frame / 10)
  }
  for (let i = 0; i <= clip.animation_length * 20; i++) {
   const {low, high} = bounds(vertices(bones, poseAt(bones, clip, i / 20)))
   assert(low[1] > -1.5, name + ' enters the ground at ' + i / 20 + ': ' + low[1])
   if (name.endsWith('.death') && i === Math.round(clip.animation_length * 20)) assert(low[1] <= .5 && low[1] >= Math.min(0, rest) - .5, name + ' ends off the floor: ' + low[1])
   assert(low[1] >= floor && high[1] <= roof, name + ' leaves the visible bounds')
   for (const axis of [0, 2]) assert(-low[axis] <= reach && high[axis] <= reach, name + ' leaves the visible bounds')
  }
 }
}

// Kart checks: layer combinations keep parts apart and inside the bounds, hidden devices stay
// hidden at rest, and the driver's seat and leg room stay empty.
const hiddenBones = /^(booster|flame_|pod_|jet_|launcher|mast|pennant|smoke_|spark_)/
function worldBox(space, bone, cube) {
 const local = cubeSpace(cube)
 const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => space[bone](local([x, y, z])))))
 return bounds(corners)
}
const insideBox = (a, b, margin = 0) => a.low.every((v, i) => v >= b.low[i] - margin) && a.high.every((v, i) => v <= b.high[i] + margin)
// Samples a cube on a 5 × 5 × 5 grid, so a turned column only counts where it really passes.
function intrudes(space, bone, cube, room) {
 const local = cubeSpace(cube), steps = [-1, -.5, 0, .5, 1]
 return steps.some(x => steps.some(y => steps.some(z => {
  const point = space[bone](local([x, y, z]))
  return point.every((v, i) => v > room.low[i] + .05 && v < room.high[i] - .05)
 })))
}
function checkKart(p, clips, view) {
 const {id, bones, kart} = p
 const byKey = Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip]))
 for (const key of Object.keys(layers)) assert(byKey[key], id + ' layer ' + key)
 for (const key of Object.keys(actions)) assert(byKey[key], id + ' action ' + key)
 for (const [key, {time}] of Object.entries(layers)) if (time) assert.equal(byKey[key].anim_time_update, time, id + ' ' + key)
 // Straight, coasting layers add nothing to the base pose.
 for (const [key, t] of [['steer', 1], ['lean', 1]]) for (const pose of Object.values(poseAt(bones, byKey[key], t))) {
  for (const v of [...pose.position, ...pose.rotation]) assert(Math.abs(v) < 1e-6, id + ' ' + key + ' is not neutral at ' + t)
 }
 // The wheels cycle ends on whole turns for every tyre.
 for (const [bone, {rotation}] of Object.entries(byKey.wheels.bones)) {
  const turns = rotation[byKey.wheels.animation_length.toFixed(2)][0] / 360
  assert(Math.abs(turns - Math.round(turns)) < 1e-6 && rotation['0.00'][0] === 0, id + ' ' + bone + ' wheel cycle')
 }
 // Hidden devices sit inside a visible part in the idle pose.
 const idle = poseAt(bones, byKey.idle, 0), space = transforms(bones, idle)
 const hosts = bones.filter(b => !hiddenBones.test(b.name)).flatMap(b => b.cubes.filter(c => !c.rotation).map(c => worldBox(space, b.name, c)))
 for (const bone of bones.filter(b => hiddenBones.test(b.name))) for (const cube of bone.cubes) {
  const scale = idle[bone.name]?.scale ?? [1, 1, 1]
  if (scale.some(v => v < .01)) continue
  const box = worldBox(space, bone.name, cube)
  assert(hosts.some(host => insideBox(box, host, -.1)), id + ' ' + bone.name + ' shows at rest')
 }
 // Seat: torso room above the cushion, leg room ahead of it (a motorcycle rider straddles the tank).
 const [x, y, z] = kart.seat
 const rooms = [{low: [x - 3.5, y + .5, z - 2], high: [x + 3.5, y + 12, z + 1.5]}]
 if (!kart.bike) rooms.push({low: [x - 3.5, y + .5, z - 11], high: [x + 3.5, y + 4, z - 1]})
 const rest = transforms(bones)
 for (const bone of bones) for (const cube of bone.cubes) for (const room of rooms) {
  assert(!intrudes(rest, bone.name, cube, room), id + ' ' + bone.name + ' blocks the driver')
 }
 const seatBelow = bones.flatMap(b => b.cubes.map(c => worldBox(rest, b.name, c))).some(b => Math.abs(b.high[1] - y) < .6 && b.low[0] < x && b.high[0] > x && b.low[2] < z && b.high[2] > z)
 assert(seatBelow, id + ' has no cushion under the seat')
 // Layer combinations stay clear, above the floor and inside the visible bounds.
 const combos = layerCombos(byKey)
 const poses = combos.map(list => compose(list.map(([key, t]) => poseAt(bones, byKey[key], t))))
 for (const [pair, {growth, frame}] of Object.entries(clashes(bones, poses))) {
  assert(growth < 2.4, id + ' layers ' + combos[frame].map(c => c.join('@')).join(' + ') + ': ' + pair + ' overlap by ' + growth.toFixed(1))
 }
 const reach = view.visible_bounds_width * 8
 const floor = (view.visible_bounds_offset[1] - view.visible_bounds_height / 2) * 16
 for (const [i, pose] of poses.entries()) {
  const {low, high} = bounds(vertices(bones, pose))
  assert(low[1] > -1.5, id + ' layers enter the ground: ' + combos[i].map(c => c.join('@')).join(' + '))
  assert(low[1] >= floor && high[1] <= floor + view.visible_bounds_height * 16 && [0, 2].every(a => -low[a] <= reach && high[a] <= reach), id + ' layers leave the visible bounds')
 }
}

const combined = openPack('moonglaze_court.mcaddon')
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
  const productMeta=products.find(p=>p.id===id)
  if (hasStockSmoke(productMeta)) {
   assert(!bones.some(b=>/^(smoke_|spark_|puff_|steam_)/.test(b.name)),id+' retains geometric smoke')
   const ports=new Set(bones.flatMap(b=>Object.keys(b.locators??{})))
   for(const alias of Object.keys(stockAliases))assert.equal(client.particle_effects[alias],'minecraft:balloon_gas_particle')
   for(const key of productMeta.kart?['idle','drive']:Object.keys(productMeta.vents.clips)) {
    const clip=clips[client.animations[key]],events=Object.values(clip.particle_effects).flat()
    assert(events.length>0&&events.every(e=>ports.has(e.locator)&&e.effect==='stack'),id+' '+key+' particle anchors')
   }
  }
  if (productMeta.kart) {
   assert.deepEqual(client.particle_effects, {...thrustAliases,...stockAliases})
   const ports = new Map(bones.flatMap(b => Object.entries(b.locators ?? {})))
   assert.equal(ports.size, productMeta.kart.bike ? 6 : 8)
   assert.equal(project.elements.filter(e => e.type === 'locator').length, ports.size)
   const byKey = Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip]))
   for (const key of ['idle', 'drive', 'reverse']) {
    assert(!byKey[key].bones.body, id + ' steady body shake in ' + key)
    assert(Object.values(byKey[key].particle_effects).flat().every(e => e.effect === 'stack'))
   }
   const steering = bones.find(b=>b.name==='steering'||b.name==='helm')
   if(steering)assert(steering.cubes.every(c=>Math.abs(c.inflate??0)<.25),id+' steering aperture was filled by face inflation')
   const fronts = bones.filter(b=>b.name.startsWith('wheel_front'))
   for (const side of ['left','right']) {
    const sign=side==='left'?-1:1
    const steer=poseAt(bones,byKey.steer,side==='left'?0:2)
    const drift=poseAt(bones,byKey['drift_'+side],0)
    const controlled=fronts.length?fronts:bones.filter(b=>b.name==='fork')
    assert(controlled.length>0)
    for(const wheel of controlled){
     assert(steer[wheel.name].rotation[1]*sign>8,id+' steering heading')
     assert(drift[wheel.name].rotation[1]*sign< -8,id+' counter-steer heading')
    }
    if(fronts.length===2){
     const near=fronts.find(b=>b.name.endsWith(side)), far=fronts.find(b=>b!==near)
     assert(Math.abs(steer[near.name].rotation[1])>Math.abs(steer[far.name].rotation[1]),id+' inner wheel should tuck farther')
    }
    if(steering){
     const a=steer[steering.name], b=drift[steering.name]
     assert(a.rotation[0]===0&&a.rotation[1]===0&&a.rotation[2]*b.rotation[2]<0,id+' control must rotate on its shaft')
     assert(a.position.every(v=>v===0)&&b.position.every(v=>v===0))
    }
   }
   for (const key of ['boost', 'nitro']) {
    const events = Object.entries(byKey[key].particle_effects)
    const animator = project.animations.find(a => a.name.endsWith('.'+key)).animators.effects
    assert.equal(animator.keyframes.length, events.reduce((n, [, list]) => n + list.length, 0))
    for (const [at, list] of events) {
     assert(+at > 0 && +at < byKey[key].animation_length)
     for (const {effect, locator} of list) assert(thrustAliases[effect] && ports.has(locator))
    }
   }
   for (const [effect, name] of Object.entries(thrustAliases)) {
    const fx = json(zip['RP/particles/' + name.split(':')[1] + '.particle.json']).particle_effect
    assert.equal(fx.description.identifier, name)
    assert.equal(fx.description.basic_render_parameters.material, 'particles_blend')
    const png = PNG.sync.read(Buffer.from(zip['RP/' + fx.description.basic_render_parameters.texture + '.png']))
    const alpha = new Set(png.data.filter((_, i) => i % 4 === 3))
    assert(alpha.has(0) && alpha.size > 7)
    assert.equal(alpha.has(255), effect.endsWith('_plume'))
    if (effect.endsWith('_plume')) assert.match(fx.components['minecraft:particle_appearance_tinting'].color[3], /particle_lifetime - 0\.68/)
   }
  }
  const controllers = json(zip['RP/animation_controllers/' + id + '.json']).animation_controllers
  assert.equal(client.identifier, 'modelling:' + id)
  assert.equal(server.description.identifier, client.identifier)
  assert.equal(client.geometry.default, description.identifier)
  assert.equal(client.textures.default, 'textures/entity/' + id)
  assert(json(zip['RP/render_controllers/' + id + '.json']).render_controllers[client.render_controllers[0]])
  assert.deepEqual(Object.keys(clips).sort(), project.animations.map(a => a.name).sort())
  checkStates(id, client, server, controllers[client.animations.state], clips)
  checkMotion({id, bones}, clips, description)
  const product = products.find(entry => entry.id === id)
  if (product.kart) checkKart({...product, bones: bones.map(b => ({cubes: [], ...b}))}, clips, description)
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

const atlas = json(combined['RP/textures/item_texture.json']).texture_data
const names = Buffer.from(combined['RP/texts/en_US.lang']).toString()
for (const item of items) {
 const {id, title} = item
 const zip = openPack(id + '/' + id + '.mcaddon')
 for (const [key, bytes] of Object.entries(zip)) {
  assert(fs.readFileSync(id + '/' + key).equals(bytes), key)
  if (!/manifest|\/texts\/|item_texture/.test(key)) assert.deepEqual(bytes, combined[key], key)
 }
 for (const key of ['RP/attachables/' + id + '.json', 'RP/models/entity/' + id + '.geo.json', 'RP/textures/entity/' + id + '.png', 'RP/animations/' + id + '.animation.json']) {
  assert(zip[key] && combined[key], id + ' ' + key)
 }
 const {components, description} = json(zip['BP/items/' + id + '.json'])['minecraft:item']
 assert.equal(description.identifier, 'modelling:' + id)
 assert.equal(atlas[components['minecraft:icon']].textures, 'textures/items/' + id)
 assert(names.split('\n').includes('item.modelling:' + id + '.name=' + title), id)
 const image = PNG.sync.read(Buffer.from(zip['RP/textures/items/' + id + '.png']))
 assert.deepEqual([image.width, image.height], [16, 16])
 assert(image.data.equals(icon(item).data), id + ' icon')
 // The outline closes the silhouette, so no painted pixel touches a transparent one without it.
 const at = (x, y) => x < 0 || y < 0 || x > 15 || y > 15 ? 0 : image.data[4 * (y * 16 + x) + 3]
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  if (!at(x, y)) continue
  const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !at(x + a, y + b))
  const hex = image.data.toString('hex', 4 * (y * 16 + x), 4 * (y * 16 + x) + 3)
  // Moon Tea's steam floats free of the cup.
  if (edge && hex !== '0a1038' && !(id === 'moon_tea' && y < 3)) assert.fail(id + ' outline gap at ' + x + ',' + y)
 }
 if ('minecraft:food' in components) {
  assert(['eat', 'drink'].includes(components['minecraft:use_animation']), id)
  assert(components['minecraft:use_modifiers'].use_duration > 0, id)
 }
 // The held model: an attachable bound to the hand through a single grip_root bone.
 const attachable = json(zip['RP/attachables/' + id + '.json'])['minecraft:attachable'].description
 const geometry = json(zip['RP/models/entity/' + id + '.geo.json'])
 assert.equal(geometry.format_version, '1.16.0')
 const [{description: shape, bones}] = geometry['minecraft:geometry']
 assert.equal(attachable.identifier, description.identifier)
 assert.equal(attachable.geometry.default, shape.identifier)
 assert.equal(shape.identifier, 'geometry.modelling.' + id)
 assert.deepEqual(attachable.materials, {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'})
 assert.deepEqual(attachable.textures, {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'})
 assert.deepEqual(attachable.render_controllers, ['controller.render.item_default'])
 const [root, ...rest] = bones
 assert.deepEqual(root, {name: 'grip_root', pivot: [0, 0, 0], binding: 'q.item_slot_to_bone_name(c.item_slot)'}, id + ' grip_root')
 assert(bones.filter(b => b.binding).length === 1 && rest.every(b => b.parent && bones.some(p => p.name === b.parent)), id + ' bone tree')
 const clips = json(zip['RP/animations/' + id + '.animation.json']).animations
 const hold = clips[attachable.animations.hold]
 assert.deepEqual(attachable.scripts.animate, ['hold'])
 assert(hold && hold.loop === true && Object.keys(hold.bones).join() === 'grip_root', id + ' hold pose')
 for (const track of Object.values(hold.bones.grip_root)) for (const value of track) assert.match(value, /^c\.is_first_person \? -?[\d.]+ : -?[\d.]+$/)
 const texture = PNG.sync.read(Buffer.from(zip['RP/' + attachable.textures.default + '.png']))
 const project = json(fs.readFileSync(id + '/' + id + '.bbmodel'))
 const sheet = PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64'))
 assert.deepEqual([shape.texture_width, shape.texture_height], [texture.width, texture.height])
 assert(texture.data.equals(sheet.data), id + ' texture')
 for (let i = 3; i < texture.data.length; i += 4) assert(texture.data[i] === 0 || texture.data[i] === 255, id + ' alpha test')
 const cubes = rest.flatMap(b => b.cubes)
 assert.equal(project.elements.length, cubes.length)
 checkAtlas({bones: rest}, sheet)
 const {low, high} = bounds(vertices(bones.map(b => ({cubes: [], ...b}))))
 assert(high[1] - low[1] >= 4 && Math.max(...high.map((v, i) => v - low[i])) <= 16, id + ' is not hand-sized')
 assert(low.every(v => v < 0) && high.every(v => v > 0), id + ' grip is outside the model')
 for (const key of ['3d', 'front', 'back', 'left', 'right', 'top', 'bottom', 'texture', 'icon', 'hold-first', 'hold-third'])
  assert(fs.existsSync(id + '/previews/' + id + '-' + key + '.png'), id + ' preview ' + key)
 console.log('PASS', id, 'held item', cubes.length, 'cubes')
}
