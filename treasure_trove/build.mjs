// Writes the editable models and the add-on of every chest.
//   node build.mjs            all chests and the combined archive
//   node build.mjs <id> ...   single chests only, for a quick test
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint, emissive} from './paint.mjs'
import {animate} from './motion.mjs'
import {addEffects} from './fx.mjs'
import {keyIcon, holdClip} from './items.mjs'
import {vertices, bounds, poseAt, clock} from './rig.mjs'

process.chdir(import.meta.dirname)
const collection = 'treasure_trove', collectionTitle = 'Treasure Trove', version = [1, 0, 0]
const uuid = seed => createHash('sha256').update('modelling.treasure_trove.' + seed).digest('hex').slice(0, 32)
 .replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/, '$1-$2-4$3-8$4-$5')
const encode = data => Buffer.isBuffer(data) ? data : Buffer.from((typeof data === 'string' ? data : JSON.stringify(data, null, 2)) + '\n')
function write(file, bytes) {
 fs.mkdirSync(path.dirname(file), {recursive: true})
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}

function bundle(id, title, files, members) {
 const names = members.flatMap(p => [
  'entity.modelling:' + p.id + '.name=' + p.title, 'item.spawn_egg.entity.modelling:' + p.id + '.name=Spawn ' + p.title,
  'item.modelling:' + p.key.id + '.name=' + p.key.name
 ])
 // One item atlas lists every key in the archive.
 files['RP/textures/item_texture.json'] = {
  resource_pack_name: title, texture_name: 'atlas.items',
  texture_data: Object.fromEntries(members.map(p => ['modelling_' + p.key.id, {textures: 'textures/items/' + p.key.id}]))
 }
 for (const side of ['BP', 'RP']) {
  files[side + '/manifest.json'] = {
   format_version: 2,
   header: {name: title + ' ' + side, description: collectionTitle + ' • ' + title, uuid: uuid(id + side), version, min_engine_version: [1, 21, 90]},
   modules: [{type: side === 'RP' ? 'resources' : 'data', uuid: uuid(id + side + 'module'), version}],
   ...(side === 'BP' ? {dependencies: [{uuid: uuid(id + 'RP'), version}]} : {})
  }
  files[side + '/texts/languages.json'] = ['en_US']
  files[side + '/texts/en_US.lang'] = [...names, 'action.interact.modelling.unlock_chest=Unlock'].join('\n')
 }
 const folder = id === collection ? '.' : id
 const pack = Object.fromEntries(Object.entries(files).map(([key, data]) => [key, encode(data)]))
 if (id !== collection) for (const [key, bytes] of Object.entries(pack)) write(folder + '/' + key, bytes)
 write(folder + '/' + id + '.mcaddon', zipSync(pack, {mtime: new Date(2025, 0, 1)}))
}

// Blockbench mirrors X against the exported geometry.
function editorTree(id, bones) {
 const elements = [], outliner = [], groups = {}
 for (const {name, pivot: [x, y, z], parent, cubes, locators} of bones) {
  const group = groups[name] = {name, origin: [-x, y, z], uuid: uuid(id + name), children: []}
  ;(parent ? groups[parent].children : outliner).push(group)
  for (const [locator, [lx, ly, lz]] of Object.entries(locators ?? {})) {
   const key = uuid(id + 'locator' + locator)
   group.children.push(key)
   elements.push({name: locator, uuid: key, type: 'locator', position: [-lx, ly, lz]})
  }
  for (const {paint, inflate, origin: [a, b, c], size: [w, h, d], uv, rotation, pivot} of cubes) {
   const key = uuid(id + 'cube' + elements.length)
   group.children.push(key)
   elements.push({
    name: (paint.base ?? paint).replace(/\W/g, '_') + '_' + elements.length, type: 'cube', uuid: key, inflate, box_uv: true, uv_offset: uv,
    from: [-a - w, b, c], to: [-a, b + h, c + d],
    origin: pivot ? [-pivot[0], pivot[1], pivot[2]] : group.origin,
    ...(rotation ? {rotation: [-rotation[0], -rotation[1], rotation[2]]} : {}),
    faces: Object.fromEntries(['north', 'south', 'east', 'west', 'up', 'down'].map(k => [k, {texture: 0, uv: [0, 0, 1, 1]}]))
   })
  }
 }
 return {elements, outliner}
}
// Flips the sign of a number or of a MoLang expression, also behind a temp variable.
function neg(v) {
 if (typeof v !== 'string') return String(-v)
 if (v === '0') return v
 if (v.includes('; return -')) return v.replace('; return -', '; return ')
 if (v.includes('; return ')) return v.replace('; return ', '; return -')
 return v.startsWith('-') ? v.slice(1) : '-' + v
}
function editorClips(id, clips) {
 return Object.entries(clips).map(([name, clip]) => {
  const animators = {}
  if (clip.particle_effects) animators.effects = {
   name: 'Effects', type: 'effect',
   keyframes: Object.entries(clip.particle_effects).flatMap(([time, events]) => events.map(({effect, locator, pre_effect_script}, i) => ({
    channel: 'particle', time: +time, uuid: uuid(name + 'particle' + time + ':' + i), interpolation: 'linear',
    data_points: [{effect, locator, file: '', script: pre_effect_script ?? ''}]
   })))
  }
  for (const [bone, channels] of Object.entries(clip.bones)) animators[uuid(id + bone)] = {
   name: bone, type: 'bone',
   // A spinner is one expression track, which becomes one keyframe with the same MoLang.
   keyframes: Object.entries(channels).flatMap(([channel, track]) => (Array.isArray(track) ? [['0', track]] : Object.entries(track)).map(([time, [x, y, z]]) => ({
    channel, time: +time, uuid: uuid(name + bone + channel + time), interpolation: 'linear',
    data_points: [{x: channel === 'scale' ? String(x) : neg(x), y: channel === 'rotation' ? neg(y) : String(y), z: String(z)}]
   })))
  }
  return {
   name, uuid: uuid(name), length: clip.animation_length, snapping: 20,
   loop: clip.loop === true ? 'loop' : clip.loop ? 'hold' : 'once', animators
  }
 })
}
function editorModel(id, tree, image, view, animations) {
 const {width, height} = image
 write(id.replace(/_key$/, '') + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: 'bedrock', box_uv: true},
  name: id, model_identifier: 'modelling.' + id,
  visible_box: [view.visible_bounds_width, view.visible_bounds_height, view.visible_bounds_offset[1]],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + PNG.sync.write(image).toString('base64')}],
  animations
 }))
}

// The open chest is far larger than the shut one, so the culling box covers every clip and a full turn of each spinner.
function visibleBounds(bones, clips = {}, spins) {
 const points = vertices(bones)
 for (const clip of Object.values(clips)) for (let i = 0; i <= 32; i++) {
  const t = clip.animation_length * i / 32, {low, high} = bounds(vertices(bones, clock(spins, poseAt(bones, clip, t), t)))
  points.push(low, high)
 }
 const {low, high} = bounds(points)
 const reach = Math.max(...[0, 2].flatMap(i => [-low[i], high[i]]))
 return {
  visible_bounds_width: Math.ceil(reach / 8) + 1,
  visible_bounds_height: Math.ceil((high[1] - low[1]) / 16) + 1,
  visible_bounds_offset: [0, +((high[1] + low[1]) / 32).toFixed(2), 0]
 }
}
const geometry = (id, {width, height}, view, bones) => ({format_version: '1.16.0', 'minecraft:geometry': [{
 description: {identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height, ...view}, bones
}]})

function entityFiles(p, clips, particles, files) {
 const {id, collision} = p, type = 'modelling:' + id, key = 'modelling:' + p.key.id
 const controller = 'controller.animation.modelling.' + id, render = 'controller.render.modelling.' + id
 const opened = "q.property('modelling:open')", blend = seconds => ({blend_transition: seconds, blend_via_shortest_path: true})
 const done = next => ({[next]: 'q.all_animations_finished'})
 // The behavior pack sets modelling:open on interaction and clears it eight seconds later.
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {[controller]: {
  initial_state: 'idle',
  states: {
   idle: {animations: ['idle'], ...blend(.15), transitions: [{unlock: opened}, {hit: 'v.hurt'}]},
   unlock: {animations: ['unlock'], ...blend(.15), transitions: [done('open')]},
   open: {animations: ['open'], ...blend(.05), transitions: [done('opened')]},
   opened: {animations: ['opened'], ...blend(.1), transitions: [{close: '!' + opened}]},
   close: {animations: ['close'], ...blend(.1), transitions: [{unlock: opened + ' && q.all_animations_finished'}, done('idle')]},
   hit: {animations: ['hit'], transitions: [{unlock: opened}, done('idle')]}
  }
 }}}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}], textures: ['Texture.default']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures: {default: 'textures/entity/' + id},
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  ...(Object.keys(particles).length ? {particle_effects: particles} : {}),
  scripts: {
   // q.hurt_time stays at 0 for these entities in Bedrock 1.26.71.1, so a drop in synced health marks a hit.
   pre_animation: ['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;'],
   animate: ['state']
  },
  render_controllers: [render],
  spawn_egg: {base_color: p.color, overlay_color: p.spot}
 }}}
 // Only the matching key opens the chest, and the interaction uses it up.
 const filters = {all_of: [
  {test: 'bool_property', subject: 'self', domain: 'modelling:open', value: false},
  {test: 'has_equipment', subject: 'other', domain: 'hand', value: key}
 ]}
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {'modelling:open': {type: 'bool', default: false, client_sync: true}}
  },
  component_groups: {'modelling:opened': {'minecraft:timer': {time: 8, looping: false, time_down_event: {event: 'modelling:close', target: 'self'}}}},
  components: {
   'minecraft:type_family': {family: ['modelling_chest', 'inanimate']}, 'minecraft:physics': {}, 'minecraft:persistent': {},
   'minecraft:health': {value: 40, max: 40}, 'minecraft:collision_box': collision, 'minecraft:knockback_resistance': {value: 1},
   'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: true},
   'minecraft:interact': {interactions: [{on_interact: {filters, event: 'modelling:open', target: 'self'}, use_item: true, swing: true, interact_text: 'action.interact.modelling.unlock_chest'}]}
  },
  events: {
   'modelling:open': {set_property: {'modelling:open': true}, add: {component_groups: ['modelling:opened']}},
   'modelling:close': {set_property: {'modelling:open': false}, remove: {component_groups: ['modelling:opened']}}
  }
 }}
}

// The key is an item with a flat icon and a model in the hand.
function keyFiles(p, image, view, files) {
 const {id, bones} = p.key, clip = 'animation.modelling.' + id + '.hold', [grip, ...rest] = bones
 files['BP/items/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:item': {
  description: {identifier: 'modelling:' + id, menu_category: {category: 'items'}},
  components: {'minecraft:icon': 'modelling_' + id, 'minecraft:display_name': {value: 'item.modelling:' + id + '.name'}, 'minecraft:max_stack_size': 16}
 }}
 files['RP/textures/items/' + id + '.png'] = PNG.sync.write(keyIcon(p))
 files['RP/textures/entity/' + id + '.png'] = PNG.sync.write(image)
 // The single top-level bone follows the hand that holds the key.
 files['RP/models/entity/' + id + '.geo.json'] = geometry(id, image, view, [{name: grip.name, pivot: grip.pivot, binding: 'q.item_slot_to_bone_name(c.item_slot)'}, ...rest])
 files['RP/animations/items/' + id + '.animation.json'] = {format_version: '1.8.0', animations: {[clip]: holdClip(p.key)}}
 files['RP/attachables/' + id + '.json'] = {format_version: '1.10.0', 'minecraft:attachable': {description: {
  identifier: 'modelling:' + id,
  materials: {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'},
  textures: {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'},
  geometry: {default: 'geometry.modelling.' + id},
  render_controllers: ['controller.render.item_default'],
  animations: {hold: clip},
  scripts: {animate: ['hold']}
 }}}
}

const wanted = process.argv.slice(2), combined = {}
for (const id of wanted) if (!products.some(p => p.id === id)) throw Error('No chest named ' + id)
for (const p of products.filter(p => !wanted.length || wanted.includes(p.id))) {
 const {id, title, bones, spins, key} = p, files = {}
 // The hidden key is checked on its own so the lock never pushes it around.
 separateFaces(id, bones.filter(b => b.name !== 'key'))
 separateFaces(id + ' key', bones.filter(b => b.name === 'key'))
 separateFaces(key.id, key.bones)
 const image = paint(p, bones), keyImage = paint(p, key.bones)
 const clips = animate(p), particles = addEffects(p, clips)
 const tree = editorTree(id, bones), keyTree = editorTree(key.id, key.bones)
 for (const cube of [...bones, ...key.bones].flatMap(b => b.cubes)) delete cube.paint
 const view = visibleBounds(bones, clips, spins), keyView = visibleBounds(key.bones)
 files['RP/models/entity/' + id + '.geo.json'] = geometry(id, image, view, bones)
 files['RP/textures/entity/' + id + '.png'] = PNG.sync.write(emissive(image, p))
 files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: clips}
 entityFiles(p, clips, particles, files)
 keyFiles(p, keyImage, keyView, files)
 editorModel(id, tree, image, view, editorClips(id, clips))
 editorModel(key.id, keyTree, keyImage, keyView, [])
 Object.assign(combined, files)
 bundle(id, title, files, [p])
 console.log(id, image.width + 'x' + image.height, bones.flatMap(b => b.cubes).length, 'cubes', bones.length, 'bones', 'key', keyImage.width + 'x' + keyImage.height, key.bones.flatMap(b => b.cubes).length, 'cubes')
}
if (!wanted.length) bundle(collection, collectionTitle, combined, products)
