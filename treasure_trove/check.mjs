// Checks the exported packs against their sources, archives and editor projects, and the reward sequence against
// its rules: a planted shell, a hinge with two stops, loot that waits for the lid and one small rebound.
//   node check.mjs            the whole collection
//   node check.mjs <ids>      single chests, without the shared archive, the reels and the pages
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import omggif from 'omggif'
import {products} from './models.mjs'
import {emissive} from './paint.mjs'
import {assemble} from './look.mjs'
import {review} from './review.mjs'
import {lengths, clipNames, beats, LID} from './motion.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {keyIcon, holdClip} from './items.mjs'
import {gifTicks} from '../_motion/gif-ticks.mjs'

process.chdir(import.meta.dirname)
const wanted = process.argv.slice(2), whole = !wanted.length
for (const id of wanted) assert(products.some(p => p.id === id), 'No chest named ' + id)
const json = bytes => JSON.parse(Buffer.from(bytes))
const plain = value => JSON.parse(JSON.stringify(value))
const picture = bytes => PNG.sync.read(Buffer.from(bytes))
const uuids = new Set()

function openPack(file) {
 const zip = unzipSync(fs.readFileSync(file))
 for (const key in zip) if (key.endsWith('.json')) json(zip[key])
 const [bp, rp] = ['BP', 'RP'].map(side => json(zip[side + '/manifest.json']))
 assert.deepEqual(bp.dependencies, [{uuid: rp.header.uuid, version: rp.header.version}], file + ' pack dependency')
 for (const {uuid} of [bp, rp].flatMap(m => [m.header, ...m.modules])) {
  assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-8[0-9a-f]{3}-[0-9a-f]{12}$/)
  assert(!uuids.has(uuid), file + ' repeats ' + uuid)
  uuids.add(uuid)
 }
 return zip
}
function filesUnder(folder) {
 return fs.readdirSync(folder, {recursive: true, withFileTypes: true}).filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replaceAll('\\', '/'))
}

// Both editor projects hold the exported bones, boxes, locators and texture, mirrored on X.
// The optimizer may let boxes with equal skins share texels, so the texels of a box are compared wherever they lie.
const skin = ({data, width}, {uv: [u, v], size: [w, h, d]}) => {
 const row = (x, y, n) => data.subarray((y * width + x) * 4, (y * width + x + n) * 4)
 return Buffer.concat(Array.from({length: d + h}, (_, y) => y < d ? row(u + d, v + y, 2 * w) : row(u, v + y, 2 * (w + d))))
}
function checkModel(id, zip, folder, source) {
 const {description, bones} = json(zip['RP/models/entity/' + id + '.geo.json'])['minecraft:geometry'][0]
 const project = json(fs.readFileSync(folder + '/' + id + '.bbmodel'))
 assert.equal(description.identifier, 'geometry.modelling.' + id)
 const atlas = picture(Buffer.from(project.textures[0].source.split(',')[1], 'base64')), {width, height, data} = atlas
 assert.deepEqual([description.texture_width, description.texture_height], [width, height], id + ' atlas size')
 assert.deepEqual([project.resolution.width, project.resolution.height], [width, height], id + ' project resolution')
 const groups = new Map(), parents = new Map()
 const visit = (nodes, parent) => { for (const g of nodes) if (typeof g === 'object') { groups.set(g.name, g); parents.set(g.name, parent); visit(g.children, g.name) } }
 visit(project.outliner)
 const elements = new Map(project.elements.map(e => [e.uuid, e])), names = new Set(), owner = new Map()
 assert.equal(groups.size, bones.length, id + ' editor groups')
 assert.deepEqual(bones.map(b => b.name), source.bones.map(b => b.name), id + ' bones differ from the source')
 const same = (a, b, label) => a.forEach((v, i) => assert(Math.abs(v - b[i]) < 1e-3, id + ' ' + label + ' differs: ' + a + ' and ' + b))
 let count = 0
 for (const [index, {name, parent, pivot, cubes = [], locators = {}}] of bones.entries()) {
  assert(!names.has(name) && (!parent || names.has(parent)), id + ' bone order at ' + name)
  names.add(name)
  const group = groups.get(name)
  assert(group, id + ' project misses bone ' + name)
  assert.equal(parents.get(name), parent, id + ' parent of ' + name)
  same(group.origin, [-pivot[0], pivot[1], pivot[2]], 'pivot of ' + name)
  const parts = group.children.filter(c => typeof c === 'string').map(uuid => elements.get(uuid))
  const boxes = parts.filter(e => e.type !== 'locator'), origins = source.bones[index].cubes
  assert.equal(boxes.length, cubes.length, id + ' boxes of ' + name)
  assert.equal(origins.length, cubes.length, id + ' ' + name + ' is older than its source')
  assert.deepEqual(new Set(parts.filter(e => e.type === 'locator').map(e => e.name)), new Set(Object.keys(locators)), id + ' locators of ' + name)
  for (const e of parts.filter(e => e.type === 'locator')) { const [x, y, z] = locators[e.name]; same(e.position, [-x, y, z], 'locator ' + e.name) }
  cubes.forEach((c, i) => {
   const e = boxes[i], [x, y, z] = c.origin, [w, h, d] = c.size, [u, v] = c.uv
   assert(!('paint' in c), id + ' exports paint names')
   for (const key of ['origin', 'size', 'rotation', 'pivot', 'inflate']) assert.deepEqual(c[key], plain(origins[i])[key], id + ' ' + name + ' box ' + i + ' ' + key + ' is older than its source')
   assert(skin(atlas, c).equals(skin(source.atlas, origins[i])), id + ' ' + name + ' box ' + i + ' texture is older than its source')
   same(e.from, [-x - w, y, z], 'box in ' + name)
   same(e.to, [-x, y + h, z + d], 'box in ' + name)
   assert.deepEqual(e.uv_offset, c.uv, id + ' UV in ' + name)
   assert.equal(e.inflate ?? 0, c.inflate ?? 0, id + ' inflation in ' + name)
   const [a, b, r] = c.rotation ?? [0, 0, 0]
   same(e.rotation ?? [0, 0, 0], [-a, -b, r], 'rotation in ' + name)
   if (c.rotation) same(e.origin, [-c.pivot[0], c.pivot[1], c.pivot[2]], 'box pivot in ' + name)
   assert(c.size.every(n => Number.isInteger(n) && n > 0) && u >= 0 && v >= 0 && u + 2 * (w + d) <= width && v + h + d <= height, id + ' UV island in ' + name)
   const island = [w, h, d, u, v].join()
   for (const [left, top, W, H] of [[d, 0, 2 * w, d], [0, d, 2 * (w + d), h]]) for (let q = v + top; q < v + top + H; q++) for (let s = u + left; s < u + left + W; s++) {
    const pixel = q * width + s
    assert.equal(owner.get(pixel) ?? island, island, id + ' UV islands overlap in ' + name)
    assert.equal(data[4 * pixel + 3], 255, id + ' has a hole in ' + name)
    owner.set(pixel, island)
   }
   count++
  })
 }
 assert.equal(project.elements.filter(e => e.type !== 'locator').length, count, id + ' loose editor boxes')
 return {bones, project, groups, atlas, count}
}

function checkSequence(p, bones, clips, project, groups) {
 const {id, spins, flights} = p, names = new Set(bones.map(b => b.name)), ticks = key => Array.from({length: Math.round(lengths[key] * 20) + 1}, (_, i) => i / 20)
 const clip = key => clips['animation.modelling.' + id + '.' + key], pose = (key, t) => poseAt(bones, clip(key), t)
 const hinge = key => ticks(key).map(t => [t, -pose(key, t).lid.rotation[0] || 0])
 assert.deepEqual(Object.keys(clips).sort(), clipNames.map(key => 'animation.modelling.' + id + '.' + key).sort(), id + ' clips')
 for (const part of ['root', 'body', 'lid', 'lock', 'key', 'loot', 'topper']) assert(names.has(part), id + ' has no bone ' + part)
 assert.equal(project.animations.length, clipNames.length, id + ' editor clips')
 for (const key of clipNames) {
  const c = clip(key), label = id + ' ' + key, saved = project.animations.find(a => a.name.endsWith('.' + key))
  assert(!c.bones.body && !c.bones.root, label + ' moves the planted shell')
  assert.equal(c.animation_length, lengths[key], label + ' length')
  assert.equal(saved.length, lengths[key], label + ' editor length')
  assert.equal(saved.loop, c.loop === true ? 'loop' : 'hold', label + ' editor loop')
  assert(hinge(key).every(([, x]) => x >= 0 && x <= 112), label + ' takes the lid outside 0 to 112 degrees')
  for (const [bone, channels] of Object.entries(c.bones)) {
   assert(names.has(bone), label + ' moves unknown bone ' + bone)
   const frames = saved.animators[groups.get(bone).uuid]?.keyframes ?? []
   for (const [channel, track] of Object.entries(channels)) {
    assert.equal(frames.filter(k => k.channel === channel).length, Array.isArray(track) ? 1 : Object.keys(track).length, label + ' editor keys of ' + bone + ' ' + channel)
    if (Array.isArray(track)) { assert(spins[bone] && channel === 'rotation', label + ' ' + bone + ' has a stray expression'); continue }
    const times = Object.keys(track).map(Number)
    assert(times.every((t, i) => !i || t > times[i - 1]) && times[0] === 0 && times.at(-1) === lengths[key], label + ' key times of ' + bone)
   }
  }
  // The clip offset of a spinner starts at zero and ends on whole turns, so a blend never unwinds it.
  for (const bone of Object.keys(spins)) {
   assert(Array.isArray(c.bones[bone]?.rotation) && c.bones[bone].rotation.some(v => String(v).includes('q.life_time')), label + ' stops the spinner ' + bone)
   for (const t of [0, lengths[key]]) assert(pose(key, t)[bone].rotation.every(v => Math.abs(v) < .01), label + ' ends the spinner ' + bone + ' between turns')
  }
 }
 assert(hinge('idle').every(([, x]) => x === 0), id + ' lid must stay shut in idle')
 assert(hinge('opened').every(([, x]) => x === LID), id + ' lid must hold its open stop')
 for (const key of ['close', 'hit']) assert.equal(hinge(key).at(-1)[1], 0, id + ' ' + key + ' must end with the lid shut')

 const turn = v => Math.abs(((v % 360) + 540) % 360 - 180)
 const end = pose('open', lengths.open), start = pose('opened', 0)
 for (const {name} of bones) for (const channel of ['position', 'rotation', 'scale']) end[name][channel].forEach((v, i) => {
  const gap = v - start[name][channel][i]
  // A fading swing may leave a twentieth of a degree, far below one pixel.
  assert(channel === 'rotation' ? turn(gap) < .1 : Math.abs(gap) < .01, id + ' jumps from open to opened: ' + name + ' ' + channel)
 })

 const reveal = hinge('open').find(([, x]) => x >= 55)?.[0]
 assert(reveal !== undefined && flights.length, id + ' needs loot and a lid that opens')
 for (const {name} of flights) for (const t of ticks('open').filter(t => t < reveal)) {
  const {position, scale} = pose('open', t)[name]
  assert(position.every(v => Math.abs(v) < .01) && scale.every(v => Math.abs(v - 1) < .01), id + ' ' + name + ' leaves before the lid clears at ' + reveal)
 }

 // After the slam the lid leaves its seat exactly once, by a few degrees. Keys sit 50 ms apart and may straddle the
 // slam, so the first one after it counts as seated below one degree.
 const after = hinge('close').filter(([t]) => t >= beats.slam).map(([, x]) => x), peak = Math.max(...after)
 const rises = after.map((x, i) => i > 0 && x > after[i - 1] + .05), lifts = rises.filter((up, i) => up && !rises[i - 1]).length
 assert(after[0] < 1, id + ' lid is still ' + after[0] + ' degrees open at the slam')
 assert.equal(lifts, 1, id + ' lid must rebound once')
 assert(peak - after[0] >= 1 && peak <= 4, id + ' rebound reaches ' + peak + ' degrees')

 for (const key of ['idle', 'hit']) assert.deepEqual(pose(key, 0).key.scale, [0, 0, 0], id + ' shows its key at the start of ' + key)
}

const stock = ['minecraft:basic_crit_particle', 'minecraft:electric_spark_particle', 'minecraft:balloon_gas_particle', 'minecraft:falling_dust_top_snow_particle']
function checkParticles(id, bones, clips, client, project) {
 const map = client.particle_effects ?? {}, places = new Set(bones.flatMap(b => Object.keys(b.locators ?? {}))), used = new Set(), reached = new Set()
 for (const [key, effect] of Object.entries(map)) assert(stock.includes(effect), id + ' ' + key + ' is not a known stock particle')
 for (const [name, clip] of Object.entries(clips)) {
  const saved = project.animations.find(a => a.name === name).animators.effects?.keyframes ?? []
  let count = 0
  for (const [time, events] of Object.entries(clip.particle_effects ?? {})) for (const {effect, locator, pre_effect_script = ''} of events) {
   assert(map[effect], name + ' fires ' + effect + ', which the client entity does not list')
   assert(places.has(locator), name + ' fires at ' + locator + ', which the geometry does not have')
   assert(+time >= 0 && +time < clip.animation_length, name + ' fires at ' + time)
   assert(saved.some(k => k.time === +time && k.data_points.some(d => d.effect === effect && d.locator === locator && (d.script ?? '') === pre_effect_script)), name + ' editor effect at ' + time)
   used.add(effect)
   reached.add(locator)
   count++
  }
  assert.equal(saved.flatMap(k => k.data_points).length, count, name + ' editor effects')
 }
 assert.deepEqual(used, new Set(Object.keys(map)), id + ' particle map')
 assert.deepEqual(reached, places, id + ' has unused locators')
}

function checkInteraction(id, zip, clips, client) {
 const server = json(zip['BP/entities/' + id + '.json'])['minecraft:entity'], {components, component_groups, events, description} = server
 assert.equal(description.identifier, 'modelling:' + id)
 assert.equal(client.identifier, description.identifier)
 assert.equal(client.geometry.default, 'geometry.modelling.' + id)
 assert.equal(client.textures.default, 'textures/entity/' + id)
 assert(json(zip['RP/render_controllers/' + id + '.json']).render_controllers[client.render_controllers[0]], id + ' render controller')
 const controller = json(zip['RP/animation_controllers/' + id + '.json']).animation_controllers[client.animations.state]
 const {states, initial_state} = controller, played = new Set()
 assert.equal(initial_state, 'idle')
 for (const [name, state] of Object.entries(states)) {
  for (const key of state.animations) { assert(clips[client.animations[key]], id + ' state ' + name + ' plays ' + key); played.add(client.animations[key]) }
  for (const next of (state.transitions ?? []).flatMap(Object.keys)) assert(states[next], id + ' state ' + name + ' leads to ' + next)
  if (state.blend_transition) assert.equal(state.blend_via_shortest_path, true, id + ' state ' + name + ' blends the long way around')
 }
 assert.deepEqual(played, new Set(Object.keys(clips)), id + ' plays every clip')
 // Both packs name the same synced property. The behavior pack sets it and the client only reads it.
 const read = new Set([...JSON.stringify([controller, client]).matchAll(/(?:q|query)\.property\('([^']+)'\)/g)].map(m => m[1]))
 assert.deepEqual(read, new Set(Object.keys(description.properties)), id + ' properties differ between the packs')
 for (const [name, property] of Object.entries(description.properties)) assert.equal(property.client_sync, true, id + ' ' + name + ' is not synced')
 assert(states.idle.transitions.some(t => t.unlock?.includes("property('modelling:open')")), id + ' unlocks on the property')
 assert.deepEqual(states.unlock.transitions.flatMap(Object.keys), ['open'], id + ' must open after unlocking')
 // Hits come from a health drop, since q.hurt_time stays 0 in game.
 assert(states.idle.transitions.some(t => t.hit === 'v.hurt') && client.scripts.pre_animation.some(line => line.includes('v.hp = q.health')), id + ' hit trigger')
 assert(!JSON.stringify(controller).includes('hurt_time'), id + ' reads hurt_time')
 assert.deepEqual(events['modelling:open'].set_property, {'modelling:open': true})
 assert.deepEqual(events['modelling:close'].set_property, {'modelling:open': false})
 for (const event of Object.values(events)) for (const group of [event.add, event.remove].flatMap(e => e?.component_groups ?? [])) assert(component_groups[group], id + ' has no group ' + group)
 const timer = component_groups['modelling:opened']['minecraft:timer']
 assert.equal(timer.time_down_event.event, 'modelling:close')
 assert(timer.time > lengths.unlock + lengths.open, id + ' closes before it has opened')
 // Only the matching key opens the shut chest, and the interaction uses it up.
 const {interactions} = components['minecraft:interact']
 assert.equal(interactions.length, 1)
 const [{use_item, on_interact}] = interactions, filters = on_interact.filters.all_of
 assert.equal(use_item, true, id + ' must consume the key')
 assert.equal(on_interact.event, 'modelling:open')
 assert(filters.some(f => f.test === 'has_equipment' && f.domain === 'hand' && f.value === 'modelling:' + id + '_key'), id + ' asks for another key')
 assert(filters.some(f => f.test === 'bool_property' && f.domain === 'modelling:open' && f.value === false), id + ' takes a key while open')
}

function checkKey(p, zip, all, source) {
 const {id, key} = p, name = 'modelling:' + key.id
 const item = json(zip['BP/items/' + key.id + '.json'])['minecraft:item']
 assert.equal(item.description.identifier, name)
 for (const pack of [zip, all].filter(Boolean)) {
  const {textures} = json(pack['RP/textures/item_texture.json']).texture_data[item.components['minecraft:icon']]
  assert.equal(textures, 'textures/items/' + key.id)
  assert(picture(pack['RP/' + textures + '.png']).data.equals(keyIcon(p).data), key.id + ' icon is older than its source')
  assert(Buffer.from(pack['RP/texts/en_US.lang']).toString().includes('item.' + name + '.name=' + key.name), key.id + ' name')
 }
 const {bones, atlas, count, project} = checkModel(key.id, zip, id, source.held)
 assert.deepEqual(project.animations, [], key.id + ' project holds clips')
 const roots = bones.filter(b => !b.parent)
 assert.deepEqual(roots.map(b => b.name), ['grip_root'], key.id + ' needs one top bone')
 assert.equal(roots[0].binding, 'q.item_slot_to_bone_name(c.item_slot)', key.id + ' grip binding')
 const {low, high} = bounds(vertices(bones.map(b => ({cubes: [], ...b})))), extent = Math.max(...high.map((v, i) => v - low[i]))
 assert(extent >= 10 && extent <= 20, key.id + ' is not hand-sized: ' + extent.toFixed(1))
 assert(low[1] < 0 && high[1] > 0, key.id + ' grip is outside the key')
 const attachable = json(zip['RP/attachables/' + key.id + '.json'])['minecraft:attachable'].description
 assert.equal(attachable.identifier, name)
 assert.deepEqual(attachable.geometry, {default: 'geometry.modelling.' + key.id})
 assert.equal(attachable.textures.default, 'textures/entity/' + key.id)
 assert(attachable.materials.default && attachable.materials.enchanted && attachable.textures.enchanted, key.id + ' enchanted look')
 assert(attachable.render_controllers.length, key.id + ' render controller')
 assert.deepEqual(attachable.scripts.animate, ['hold'])
 // An alpha-tested material would cut holes where the emissive texture stores low alpha.
 const texture = picture(zip['RP/' + attachable.textures.default + '.png'])
 assert(texture.data.equals(attachable.materials.default.includes('emissive') ? emissive(atlas, p).data : atlas.data), key.id + ' texture does not suit its material')
 const {animations} = json(zip['RP/animations/items/' + key.id + '.animation.json'])
 assert.equal(attachable.animations.hold, 'animation.modelling.' + key.id + '.hold')
 assert.deepEqual(Object.keys(animations), [attachable.animations.hold])
 assert.deepEqual(animations[attachable.animations.hold], plain(holdClip(key)), key.id + ' hold pose')
 assert(JSON.stringify(animations).includes('c.is_first_person'), key.id + ' needs a first-person branch')
 return count
}

function checkPreviews(id, key) {
 const still = (name, size) => {
  const file = id + '/previews/' + name + '.png'
  assert(fs.existsSync(file), 'Missing ' + file)
  const {width, height} = picture(fs.readFileSync(file))
  if (size) assert.deepEqual([width, height], [size, size], file + ' size')
 }
 for (const name of ['3d', 'reward']) still(id + '-' + name, 720)
 for (const name of ['front', 'back', 'left', 'right', 'top', 'bottom']) still(id + '-' + name, 480)
 still(id + '-icon', 320)
 const icon = picture(fs.readFileSync(id + '/' + id + '.png'))
 assert.deepEqual([icon.width, icon.height], [32, 32], id + ' gallery icon size')
 still(id + '-texture')
 for (const name of ['icon', '3d', 'hold-first', 'hold-third', 'texture']) still(key.id + '-' + name)
 for (const name of clipNames) {
  const file = id + '/previews/' + id + '-' + name + '.gif'
  assert(fs.existsSync(file), 'Missing ' + file)
  const gif = new omggif.GifReader(fs.readFileSync(file)), timeline = gifTicks(gif, Math.round(20 * lengths[name]))
  assert.equal(gif.loopCount(), 0, file + ' must repeat')
  const pixels = Buffer.alloc(gif.width * gif.height * 4), seen = new Set()
  timeline.forEach((frame, i) => {
   if (frame !== timeline[i - 1]) gif.decodeAndBlitFrameRGBA(frame, pixels)
   seen.add(pixels.toString('base64'))
  })
  assert(seen.size > 1, file + ' does not move')
 }
 assert(fs.existsSync(id + '/previews/' + id + '-all.gif'), id + ' has no reel')
}

const all = whole ? openPack('treasure_trove.mcaddon') : undefined, expected = new Set(), failed = []
for (const p of products.filter(p => whole || wanted.includes(p.id))) {
 const {id, key} = p
 // Assembling fills in UVs, inflation and locators the way the build does.
 const source = assemble(p), {issues, facts} = review(source)
 if (issues.length) failed.push(id + '\n' + issues.map(line => '  ' + line).join('\n'))
 const zip = openPack(id + '/' + id + '.mcaddon')
 for (const [name, bytes] of Object.entries(zip)) {
  assert(fs.readFileSync(id + '/' + name).equals(bytes), id + '/' + name + ' differs from the archive')
  if (!all || /manifest|\/texts\/|item_texture/.test(name)) continue
  assert(all[name] && Buffer.from(all[name]).equals(bytes), name + ' differs in the combined archive')
  expected.add(name)
 }
 for (const file of ['BP', 'RP'].flatMap(side => filesUnder(id + '/' + side))) assert(zip[file.slice(id.length + 1)], file + ' is not in the archive')

 const {bones, project, groups, atlas, count} = checkModel(id, zip, id, source)
 const client = json(zip['RP/entity/' + id + '.entity.json'])['minecraft:client_entity'].description
 const clips = json(zip['RP/animations/' + id + '.animation.json']).animations
 assert(picture(zip['RP/textures/entity/' + id + '.png']).data.equals(emissive(atlas, p).data), id + ' emissive texture')
 assert.match(client.materials.default, /emissive/, id + ' material')
 // The optimizer drops keys that a straight line already covers, so the poses are compared instead of the keys.
 for (const name of clipNames) {
  const built = clips['animation.modelling.' + id + '.' + name], made = plain(source.clips[name]), stale = id + ' ' + name + ' is older than its source'
  assert(built && built.animation_length === made.animation_length && built.loop === made.loop && isDeepStrictEqual(built.particle_effects, made.particle_effects), stale)
  for (let t = 0; t <= Math.round(lengths[name] * 20); t++) {
   const one = poseAt(bones, built, t / 20), two = poseAt(bones, made, t / 20)
   for (const bone in two) for (const channel in two[bone]) two[bone][channel].forEach((v, i) => assert(Math.abs(v - one[bone][channel][i]) < .002, stale + ' at ' + bone + ' ' + channel))
  }
 }
 checkSequence(p, bones, clips, project, groups)
 checkParticles(id, bones, clips, client, project)
 checkInteraction(id, zip, clips, client)
 const boxes = checkKey(p, zip, all, source)
 checkPreviews(id, key)
 console.log(issues.length ? 'REVIEW' : 'PASS', id + ':', count, 'boxes,', bones.length, 'bones, key', boxes, 'boxes,', facts.split(', ').at(-1))
}
if (all) for (const name of Object.keys(all)) assert(expected.has(name) || /manifest|\/texts\/|item_texture/.test(name), name + ' belongs to no chest')
assert(!failed.length, 'The review found issues:\n' + failed.join('\n'))

if (whole) for (const args of [
 ...(fs.readFileSync('render.mjs', 'utf8').includes('--audit') ? [['render.mjs', '--audit']] : []),
 ['../_motion/reels.mjs', '--check', ...products.map(p => p.id)], ['../check-docs.mjs']
]) execFileSync(process.execPath, args, {stdio: 'inherit'})
