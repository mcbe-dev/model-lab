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
import {vertices, bounds, poseAt, effect, blend, transforms} from './rig.mjs'
import {motions,travel,animate} from './motion.mjs'
import {unwire} from './spin.mjs'
import {clashes} from './clearance.mjs'
import {items} from './items.mjs'

process.chdir(import.meta.dirname)
// Name members to check only those, for instance to spread the pack over several processes.
const picked = process.argv.slice(2)
const wanted = p => !picked.length || picked.includes(p.id)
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
    assert(w === 0 || d === 0 || data[pixel * 4 + 3])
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
 const [fatal, spent] = server.components['minecraft:damage_sensor'].triggers
 assert.equal(fatal.on_damage.event, 'modelling:death', id)
 assert.deepEqual(fatal.on_damage.filters.all_of.map(f => f.test), ['has_damage', 'bool_property'], id)
 assert.equal(fatal.on_damage.filters.all_of[0].value, 'fatal', id)
 assert.equal(spent.on_damage.filters.domain, 'modelling:dying', id)
 assert(fatal.deals_damage === 'no' && spent.deals_damage === 'no', id)
 const roaming = Object.keys(component_groups['modelling:roaming'] ?? {})
 assert(roaming.length && !roaming.some(key => key in server.components), id)
 assert(events['modelling:death'].remove.component_groups.includes('modelling:roaming'), id)
 assert.equal(component_groups['modelling:fading']['minecraft:movement'].value, 0, id)
 const fade = component_groups['modelling:fading']['minecraft:timer'].time
 assert(fade > clips[client.animations.death].animation_length, id)
}
// Karts run a base and an action controller plus weighted layers, and they ride instead of roaming.
function checkKartStates(id, client, server, controllers, clips) {
 const played = new Set()
 for (const key of ['base', 'action']) {
  const {states, initial_state} = controllers[client.animations[key]]
  assert(states[initial_state], id + ' ' + key)
  for (const state of Object.values(states)) {
   for (const name of state.animations) {
    assert(clips[client.animations[name]], name)
    played.add(name)
   }
   for (const target of (state.transitions ?? []).flatMap(Object.keys)) assert(states[target], target)
  }
 }
 for (const entry of client.scripts.animate.slice(2)) for (const name of Object.keys(entry)) {
  assert(clips[client.animations[name]], name)
  played.add(name)
 }
 assert.equal(played.size, Object.keys(clips).length, id + ' plays every clip')
 const {events, component_groups} = server
 for (const event of Object.values(events)) {
  for (const name of [event.add, event.remove].flatMap(e => e?.component_groups ?? [])) assert(component_groups[name], name)
  for (const name of Object.keys(event.set_property ?? {})) assert(server.description.properties[name], name)
 }
 for (const group of Object.values(component_groups)) {
  const timer = group['minecraft:timer']
  if (timer) assert(events[timer.time_down_event.event])
 }
 const [fatal, spent] = server.components['minecraft:damage_sensor'].triggers
 assert.equal(fatal.on_damage.event, 'modelling:death', id)
 assert(fatal.deals_damage === 'no' && spent.deals_damage === 'no', id)
 assert(component_groups['modelling:drivable']['minecraft:rideable'], id + ' rideable')
 assert(events['modelling:death'].remove.component_groups.includes('modelling:drivable'), id + ' dismounts on death')
 assert(component_groups['modelling:fading']['minecraft:timer'].time > clips[client.animations.death].animation_length, id)
}
// Every action and the hit play over each base clip and every layer stack the game can build, at full weight.
// The combined pose must keep parts out of each other and out of the floor, like a single clip.
function checkKartBlends({id, bones}, clips) {
 const clip = key => clips['animation.modelling.' + id + '.' + key]
 const at = (key, time) => {
  const c = clip(key)
  return poseAt(bones, c, c.loop === true ? time % c.animation_length : Math.min(time, c.animation_length))
 }
 const list = motions[id].clips
 const actions = [null, ...list.filter(c => c.trigger || c.key === 'hit').map(c => c.key)]
 const stacks = [[], ['steer_left'], ['steer_right'], ['steer_left', 'drift_left'], ['steer_right', 'drift_right'],
  ['steer_left', 'drift_left', 'spark_1'], ['steer_right', 'drift_right', 'spark_2']]
 for (const base of ['idle', 'drive', 'reverse']) for (const stack of stacks) for (const action of actions) {
  const length = action ? clip(action).animation_length : 2
  const poses = Array.from({length: Math.round(length * 10) + 1}, (_, i) => {
   const t = i / 10
   return blend(bones, [base, ...stack, ...action ? [action] : []].map(key => [at(key, t), 1]))
  })
  const label = [base, ...stack, action].filter(Boolean).join(' + ')
  for (const [pair, {growth, frame}] of Object.entries(clashes(bones, poses))) {
   assert(growth < 1.8, id + ' ' + label + ': ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + frame / 10)
  }
  poses.forEach((pose, i) => {
   const {low} = bounds(vertices(bones, pose, bone => !effect(bone.name)))
   assert(low[1] > -1, id + ' ' + label + ' enters the ground at ' + i / 10 + ': ' + low[1].toFixed(2))
  })
 }
}
// A leg may carry its own shin, paw and toes: the whole limb takes the step.
function checkGait(name, bones, poses) {
 for (const {name: leg} of bones.filter(b => b.name.startsWith('leg_'))) {
  const limb = ['leg', 'shin', 'paw', 'foot', 'toes'].map(part => leg.replace('leg', part))
  const steps = poses.map(pose => bounds(vertices(bones, pose, b => limb.includes(b.name))))
   .map(({low, high}) => ({height: low[1], z: (low[2] + high[2]) / 2}))
  const heights = steps.map(s => s.height), middle = (Math.min(...heights) + Math.max(...heights)) / 2
  const push = steps.slice(1).reduce((sum, {height, z}, i) => (height + steps[i].height) / 2 < middle ? sum + z - steps[i].z : sum, 0)
  assert(push > 1, name + ' ' + leg + ' pushes backward by only ' + push.toFixed(1))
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
   for (const track of Object.values(channels)) {
    const keys = Object.keys(track).map(Number)
    assert(keys.every((t, i) => !i || t > keys[i - 1]))
    assert.equal(keys.at(-1), clip.animation_length)
    // A part that turns ends its loop on whole turns.
    const seam = Object.values(track).at(-1).map(v => track === channels.rotation ? v - 360 * Math.round(v / 360) : v)
    if (clip.loop === true) near(Object.values(track)[0], seam, .01, name + ' ' + bone + ' loop seam')
   }
  }
  const poses = Array.from({length: Math.round(clip.animation_length * 20) + 1}, (_, i) => poseAt(bones, clip, i / 20))
  if (name.endsWith('.walk')) checkGait(name, bones, poses)
  for (const [pair, {growth, frame}] of Object.entries(clashes(bones, poses))) {
   assert(growth < 1.8, name + ' ' + pair + ' overlap by ' + growth.toFixed(1) + ' more units at ' + frame / 20)
  }
  for (let i = 0; i <= clip.animation_length * 20; i++) {
   const {low, high} = bounds(vertices(bones, poseAt(bones, clip, i / 20), bone => !effect(bone.name)))
   assert(low[1] > -1, name + ' enters the ground at ' + i / 20 + ': ' + low[1])
   assert(low[1] >= floor && high[1] <= roof, name + ' leaves the visible bounds')
   for (const axis of [0, 2]) assert(-low[axis] <= reach && high[axis] <= reach, name + ' leaves the visible bounds')
  }
 }
}

// Endless parts read their running angle in every clip that carries it, and the client script advances that angle.
function checkSpins(id, {spins, clips: list}, {scripts}, clips) {
 for (const [name, {bones = [name], axis, radius}] of Object.entries(spins)) {
  const turn = 'v.spin_' + name, at = ['pitch', 'yaw', 'roll'].indexOf(axis)
  assert(scripts.initialize.includes(turn + ' = 0.0;'), id + ' ' + name)
  assert(scripts.pre_animation.some(line => line.startsWith(turn + ' = math.mod(') && line.includes(radius ? 'q.ground_speed' : 'v.rate_' + name)), id + ' ' + name)
  for (const {key, base} of list) for (const bone of bones) {
   const track = clips['animation.modelling.' + id + '.' + key].bones[bone]?.rotation
   if (key === 'death') assert.equal(Object.values(track)[0][at], turn, id + ' ' + bone + ' jumps when it dies')
   else if (base || !list.some(c => c.base)) assert.deepEqual(track, {'0.00': [0, 1, 2].map(i => i === at ? turn : 0)}, id + ' ' + key + ' ' + bone)
  }
 }
}

function checkFrogTongue(bones, clip) {
 const suffix = 'Lotus Frog catch tongue'
 const tongue = bones.find(b => b.name === 'tongue'), jaw = bones.find(b => b.name === 'jaw')
 assert.equal(tongue.parent, jaw.name, suffix + ' must follow jaw')
 const segments = [...tongue.cubes].sort((a, b) => b.origin[2] - a.origin[2])
 assert.equal(segments.length, 2, suffix + ' stepped silhouette')
 const [base, tip] = segments
 assert(Math.abs(base.origin[2] + base.size[2] - tongue.pivot[2]) < 1e-8)
 assert(Math.abs(tip.origin[2] + tip.size[2] - base.origin[2]) < 1e-8, suffix + ' trailing and leading blocks must meet')
 assert(base.size[0] > tip.size[0] && base.size[1] === tip.size[1])
 const [x, y, z] = tongue.pivot
 assert(jaw.cubes.some(c => [x, y - base.size[1] / 2, z].every((n, i) => n >= c.origin[i] && n <= c.origin[i] + c.size[i])), suffix + ' heel must be embedded in the jaw')
 const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]))
 const lengths = []
 for (let i = 0; i <= 240; i++) {
  const pose = poseAt(bones, clip, i / 100), space = transforms(bones, pose)
  near(space.tongue(tongue.pivot), space.jaw(tongue.pivot), 1e-8, suffix + ' heel detached')
  const baseJoint = space.tongue([x, y, base.origin[2]])
  const tipJoint = space.tongue([x, y, tip.origin[2] + tip.size[2]])
  near(baseJoint, tipJoint, 1e-8, suffix + ' tip detached')
  lengths.push(distance(space.tongue([x, y, tip.origin[2]]), space.jaw(tongue.pivot)))
 }
 assert(Math.abs(lengths[0] - lengths.at(-1)) < 1e-8 && lengths[0] < 5)
 const longest = Math.max(...lengths), apex = lengths.indexOf(longest)
 assert(longest > 15 && apex > 88 && apex < 108, suffix + ' expected reach and timing')
 assert(lengths.slice(1, apex).every((v, i) => v + 1e-8 >= lengths[i]))
 assert(lengths.slice(apex + 1).every((v, i) => v - 1e-8 <= lengths[apex + i]))
}

const combined = openPack('bamboo_teahouse.mcaddon')
for (const {id, mob} of products.filter(wanted)) {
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
  if (motions[id].spins) {
   checkSpins(id, motions[id], client, clips)
   unwire(motions[id], clips, animate(id))
  }
  if (id === 'lotus_frog') checkFrogTongue(bones, clips['animation.modelling.lotus_frog.catch'])
  const productMeta=products.find(p=>p.id===id)
  if (hasStockSmoke(productMeta)) {
   assert(!bones.some(b=>/^(smoke_|spark_|puff_|steam_)/.test(b.name)),id+' retains geometric smoke')
   const ports=new Set(bones.flatMap(b=>Object.keys(b.locators??{})))
   for(const alias of Object.keys(stockAliases))assert.equal(client.particle_effects[alias],'minecraft:balloon_gas_particle')
   for(const key of ['idle',productMeta.kart?'drive':'roll']) {
    const clip=clips[client.animations[key]],events=Object.values(clip.particle_effects).flat()
    assert(events.length>0&&events.every(e=>ports.has(e.locator)&&e.effect==='stack'),id+' '+key+' particle anchors')
   }
   if(id==='steamer_racer'){
    const launch=clips[client.animations.launch], item=clips[client.animations.item]
    for(const [x,,z] of Object.values(launch.bones.heart.position))assert.equal(Math.abs(x)+Math.abs(z),0)
    assert(!launch.bones.heart.rotation, 'Steamer launch should lift without tumbling')
    const turns=Object.values(item.bones.bonnet.rotation)
    assert(turns.some(([x])=>x < -40)&&turns.every(([x])=>x <= 0))
    const spark=Object.values(clips[client.animations.spark_1].particle_effects).flat()
    assert(['tire','skid_spark'].every(type=>spark.some(e=>ports.has(e.locator)&&e.effect===type)))
   }
   if(id==='roaster_cart'){
    const roll=clips[client.animations.roll], spin=Object.values(roll.bones.drum.rotation)
    assert(roll.animation_length>=2.4&&Math.abs(spin.at(-1)[0]-spin[0][0])/roll.animation_length<=150)
   }
  }
  if(id==='lotus_frog'){
   assert.equal(travel(id),'hop')
   const clip=clips[client.animations.hop], height=t=>bounds(vertices(bones,poseAt(bones,clip,t),b=>b.name.startsWith('leg_'))).low[1]
   assert(height(.6)>3&&Math.abs(height(0))<.1&&Math.abs(height(clip.animation_length))<.1)
  }
  if (productMeta.kart) {
   assert.deepEqual(client.particle_effects, {...thrustAliases,...stockAliases})
   const ports = new Map(bones.flatMap(b => Object.entries(b.locators ?? {})))
   assert(ports.size >= 6)
   assert.equal(project.elements.filter(e => e.type === 'locator').length, ports.size)
   const byKey = Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip]))
   for (const key of ['idle', 'drive', 'reverse']) {
    assert(!byKey[key].bones.body, id + ' steady body shake in ' + key)
    assert(Object.values(byKey[key].particle_effects).flat().every(e => e.effect === 'stack'))
   }
   const steering = bones.find(b=>b.name==='steering'||b.name==='helm')
   const fronts = bones.filter(b=>b.name.startsWith('knuckle_front'))
   for (const side of ['left','right']) {
    const sign=side==='left'?-1:1
    const steer=poseAt(bones,byKey['steer_'+side],0)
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
  if (motions[id].clips.some(c => c.base)) {
   checkKartStates(id, client, server, controllers, clips)
   checkKartBlends({id, bones}, clips)
  } else checkStates(id, client, server, controllers[client.animations.state], clips)
  checkMotion({id, bones}, clips, description)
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

const combinedLang = Buffer.from(combined['RP/texts/en_US.lang']).toString()
function checkHeld(id, zip, hold) {
 const attachable = json(zip['RP/attachables/' + id + '.json'])['minecraft:attachable'].description
 assert.equal(attachable.identifier, 'modelling:' + id)
 assert.deepEqual(attachable.render_controllers, ['controller.render.item_default'])
 assert.deepEqual(attachable.materials, {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'})
 assert.equal(attachable.textures.default, 'textures/entity/' + id)
 assert.equal(attachable.textures.enchanted, 'textures/misc/enchanted_item_glint')
 assert(zip['RP/' + attachable.textures.default + '.png'], id + ' texture')
 const geometry = json(zip['RP/models/entity/' + id + '.geo.json'])['minecraft:geometry'][0]
 assert.equal(attachable.geometry.default, geometry.description.identifier)
 // One top-level grip bone carries the hand binding; every other bone hangs below it.
 const [root, ...rest] = geometry.bones
 assert.equal(root.name, 'grip_root', id)
 assert.equal(root.binding, 'q.item_slot_to_bone_name(c.item_slot)', id)
 assert(!root.parent && !root.cubes && rest.length && rest.every(b => b.parent), id + ' grip root')
 const seen = new Set([root.name])
 for (const {name, parent} of rest) {
  assert(!seen.has(name) && seen.has(parent), name)
  seen.add(name)
 }
 const bones = rest
 const project = json(fs.readFileSync(id + '/' + id + '.bbmodel'))
 const atlas = PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64'))
 const texture = PNG.sync.read(Buffer.from(zip['RP/textures/entity/' + id + '.png']))
 assert.deepEqual([geometry.description.texture_width, geometry.description.texture_height], [texture.width, texture.height])
 assert(texture.data.equals(atlas.data), id + ' texture matches the project')
 assert.equal(project.elements.length, bones.flatMap(b => b.cubes).length)
 assert.equal(project.outliner[0].bedrock_binding, root.binding)
 checkAtlas({bones}, atlas)
 const {low, high} = bounds(vertices([{...root, cubes: []}, ...bones]))
 const height = high[1] - low[1]
 assert(height >= 4 && height <= 18 && high[0] - low[0] <= 16 && high[2] - low[2] <= 16, id + ' is not hand sized')
 const clips = json(zip['RP/animations/' + id + '.animation.json']).animations
 const clip = clips[attachable.animations.hold]
 assert(clip && clip.loop === true && attachable.scripts.animate.includes('hold'), id + ' hold pose')
 assert.deepEqual(Object.keys(clip.bones), ['grip_root'])
 // Each channel matches the third-person pose, and branches to the first-person pose where they differ.
 for (const channel of ['position', 'rotation']) clip.bones.grip_root[channel].forEach((value, i) => {
  const [first, third] = [hold.first[channel][i], hold.third[channel][i]]
  assert.deepEqual(value, first === third ? first : 'c.is_first_person ? ' + first + ' : ' + third, id + ' ' + channel)
 })
 for (const key of ['3d', 'front', 'back', 'left', 'right', 'top', 'bottom', 'texture', 'hold-first', 'hold-third']) {
  assert(fs.existsSync(id + '/previews/' + id + '-' + key + '.png'), id + ' ' + key + ' preview')
 }
}
for (const {id, title, components, hold} of items.filter(wanted)) {
 const zip = openPack(id + '/' + id + '.mcaddon')
 for (const [key, bytes] of Object.entries(zip)) {
  assert(fs.readFileSync(id + '/' + key).equals(bytes), key)
  if (!/manifest|\/texts\/|item_texture/.test(key)) assert.deepEqual(bytes, combined[key], key)
 }
 checkHeld(id, zip, hold)
 const item = json(zip['BP/items/' + id + '.json'])['minecraft:item']
 assert.equal(item.description.identifier, 'modelling:' + id)
 assert.deepEqual(item.components, {'minecraft:icon': 'modelling_' + id, 'minecraft:display_name': {value: 'item.modelling:' + id + '.name'}, ...components})
 for (const pack of [zip, combined]) {
  const {textures} = json(pack['RP/textures/item_texture.json']).texture_data['modelling_' + id]
  const icon = PNG.sync.read(Buffer.from(pack['RP/' + textures + '.png']))
  assert.deepEqual([icon.width, icon.height], [16, 16], id)
  for (let i = 3; i < icon.data.length; i += 4) assert(icon.data[i] === 0 || icon.data[i] === 255, id + ' icon alpha')
 }
 assert(combinedLang.includes('item.modelling:' + id + '.name=' + title), id)
 const food = components['minecraft:food']
 if (food) assert(components['minecraft:use_animation'] && components['minecraft:use_modifiers'].use_duration > 0, id)
 const preview = PNG.sync.read(fs.readFileSync(id + '/previews/' + id + '-icon.png'))
 assert.deepEqual([preview.width, preview.height], [256, 256], id)
 console.log('PASS', id, 'held item')
}
