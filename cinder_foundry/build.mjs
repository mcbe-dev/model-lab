import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {editorEffects, packThrust, rigThrust} from './kart-thrust.mjs'
import {replaceSolidFx} from './vanilla-fx.mjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {items, icon, enlarge} from './items.mjs'
import {paint, emissive, dimSteps, dimInterval} from './paint.mjs'
import {animate, travel, gesture, triggers} from './motion.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {kartFiles} from './kart-pack.mjs'

process.chdir(import.meta.dirname)
const collection = 'cinder_foundry', collectionTitle = 'Cinder Foundry', version = [1, 0, 0]
const uuid = seed => createHash('sha256').update('modelling.cinder_foundry.' + seed).digest('hex').slice(0, 32)
 .replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/, '$1-$2-4$3-8$4-$5')
const encode = data => Buffer.isBuffer(data) ? data : Buffer.from((typeof data === 'string' ? data : JSON.stringify(data, null, 2)) + '\n')
function write(file, bytes) {
 fs.mkdirSync(path.dirname(file), {recursive: true})
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}

function bundle(id, title, files, members) {
 const names = members.flatMap(p => p.mob
  ? ['entity.modelling:' + p.id + '.name=' + p.title, 'item.spawn_egg.entity.modelling:' + p.id + '.name=Spawn ' + p.title]
  : p.item ? ['item.modelling:' + p.id + '.name=' + p.title] : ['tile.modelling:' + p.id + '.name=' + p.title])
 const blocks = members.filter(p => !p.mob && !p.item), loose = members.filter(p => p.item)
 if (loose.length) files['RP/textures/item_texture.json'] = {
  resource_pack_name: id, texture_name: 'atlas.items',
  texture_data: Object.fromEntries(loose.map(p => ['modelling_' + p.id, {textures: 'textures/items/' + p.id}]))
 }
 if (blocks.length) files['RP/textures/terrain_texture.json'] = {
  resource_pack_name: id, texture_name: 'atlas.terrain', padding: 8, num_mip_levels: 4,
  texture_data: Object.fromEntries(blocks.map(p => ['modelling_' + p.id, {textures: 'textures/blocks/' + p.id}]))
 }
 for (const side of ['BP', 'RP']) {
  files[side + '/manifest.json'] = {
   format_version: 2,
   header: {name: title + ' ' + side, description: collectionTitle + ' • ' + title, uuid: uuid(id + side), version, min_engine_version: [1, 21, 90]},
   modules: [{type: side === 'RP' ? 'resources' : 'data', uuid: uuid(id + side + 'module'), version}],
   ...(side === 'BP' ? {dependencies: [{uuid: uuid(id + 'RP'), version}]} : {})
  }
  files[side + '/texts/languages.json'] = ['en_US']
  files[side + '/texts/en_US.lang'] = names.join('\n')
 }
 const folder = id === collection ? '.' : id
 const pack = Object.fromEntries(Object.entries(files).map(([key, data]) => [key, encode(data)]))
 if (id !== collection) for (const [key, bytes] of Object.entries(pack)) write(folder + '/' + key, bytes)
 write(folder + '/' + id + '.mcaddon', zipSync(pack, {mtime: new Date(2026, 0, 1)}))
}

function editorTree({id, bones}) {
 const elements = [], outliner = [], groups = {}
 for (const {name, pivot: [x, y, z], parent, cubes, locators} of bones) {
  const group = groups[name] = {name, origin: [-x, y, z], uuid: uuid(id + name), children: []}
  ;(parent ? groups[parent].children : outliner).push(group)
  for (const [locator, [lx, ly, lz]] of Object.entries(locators ?? {})) {
   const key = uuid(id + locator)
   group.children.push(key)
   elements.push({name: locator, uuid: key, type: 'locator', position: [-lx, ly, lz]})
  }
  for (const {paint, inflate, origin: [a, b, c], size: [w, h, d], uv, rotation, pivot} of cubes) {
   const key = uuid(id + 'cube' + elements.length)
   group.children.push(key)
   elements.push({
    name: paint.replace(/\W/g, '_') + '_' + elements.length, type: 'cube', uuid: key, inflate, box_uv: true, uv_offset: uv,
    from: [-a - w, b, c], to: [-a, b + h, c + d],
    origin: pivot ? [-pivot[0], pivot[1], pivot[2]] : group.origin,
    ...(rotation ? {rotation: [-rotation[0], -rotation[1], rotation[2]]} : {}),
    faces: Object.fromEntries(['north', 'south', 'east', 'west', 'up', 'down'].map(k => [k, {texture: 0, uv: [0, 0, 1, 1]}]))
   })
  }
 }
 return {elements, outliner}
}
function editorClips(id, clips) {
 return Object.entries(clips).map(([name, clip]) => ({
  name, uuid: uuid(name), length: clip.animation_length, snapping: 20,
  loop: clip.loop === true ? 'loop' : clip.loop ? 'hold' : 'once',
  animators: {...editorEffects(name, clip, uuid), ...Object.fromEntries(Object.entries(clip.bones).map(([bone, channels]) => [uuid(id + bone), {
   name: bone, type: 'bone',
   keyframes: Object.entries(channels).flatMap(([channel, track]) => Object.entries(track).map(([time, [x, y, z]]) => ({
    channel, time: Number(time), uuid: uuid(name + bone + channel + time), interpolation: 'linear',
    data_points: [{x: String(x), y: String(y), z: String(z)}]
   })))
  }]))}
 }))
}

function visibleBounds(bones, clips) {
 const points = vertices(bones)
 for (const clip of Object.values(clips)) for (let i = 0; i <= 20; i++) {
  const {low, high} = bounds(vertices(bones, poseAt(bones, clip, clip.animation_length * i / 20)))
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

const eggs = {
 furnace_titan: ['#38313c', '#fa8e16'], bellows_bat: ['#8a2e2c', '#ee660c'], ember_rotor: ['#b0adb2', '#a53e36'],
 tongs_smith: ['#5d5662', '#e2c08c'], rivet_boar: ['#7b7880', '#a53e36'], ingot_armadillo: ['#96939a', '#fcc844'],
 coal_chick: ['#2b252f', '#e0802a'], slag_snail: ['#a53e36', '#fdb626'],
 crucible_crab: ['#4b4450', '#fa8e16'], hammer_heron: ['#7b7880', '#c05648'],
 cinder_hound: ['#38313c', '#a53e36'], spark_pup: ['#474049', '#fdb626'], ladle_pelican: ['#96939a', '#e0802a'],
 bolt_beetle: ['#8a2e2c', '#b0adb2'], tipper_cart: ['#a53e36', '#fa8e16'], sprue_salamander: ['#2b252f', '#fed84a'],
 ember_moth: ['#c69e6c', '#ee660c'], flywheel_tortoise: ['#5d5662', '#96939a'], mold_toad: ['#4b4450', '#fdb626'],
 kiln_bear: ['#2b252f', '#b86e3a'],
 bellows_bulldog: ['#38313c', '#704428'], clinker_dachshund: ['#2b252f', '#c05648'], hoist_giraffe: ['#96939a', '#fdb626'],
 coke_ram: ['#201b24', '#b86e3a'], rivet_squirrel: ['#8a2e2c', '#fed84a'], spanner_crow: ['#201b24', '#b0adb2'],
 gauge_owl: ['#474049', '#d0cdce'], smelter_mole: ['#2b252f', '#fdb626'], pipe_serpent: ['#38313c', '#d8924e'],
 billet_rhino: ['#5d5662', '#fcc844'],
 tandem_hauler: ['#38313c', '#e2c08c'], gyro_lantern: ['#e2c08c', '#fa8e16'], piston_hopper: ['#2b252f', '#96939a'],
 auger_buggy: ['#a53e36', '#d0cdce'], fan_skiff: ['#8a2e2c', '#e2c08c'], stilt_boiler: ['#a53e36', '#5d5662'],
 ingot_kart: ['#a53e36', '#fdb626'], crucible_coupe: ['#8a2e2c', '#fa8e16'], anvil_dragster: ['#96939a', '#a53e36'], piston_cycle: ['#38313c', '#e2c08c']
}
function entityFiles(p, clips, files) {
 const {id, health, collision} = p, type = 'modelling:' + id
 const controller = 'controller.animation.modelling.' + id, render = 'controller.render.modelling.' + id
 const move = travel(id), idleAction = gesture(id), commands = triggers(id)
 const action = "q.property('modelling:action')"
 const dying = "!q.is_alive || q.property('modelling:dying')"
 const textures = {
  default: 'textures/entity/' + id,
  ...Object.fromEntries(Array.from({length: dimSteps}, (_, i) => ['dim' + (i + 1), 'textures/entity/' + id + '_dim' + (i + 1)]))
 }
 const urgent = [
  {death: dying},
  ...commands.map((key, i) => ({[key]: action + ' == ' + (i + 1)}))
 ]
 const hurt = {hit: 'v.hurt'}
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {[controller]: {
  initial_state: 'idle',
  states: {
   idle: {animations: ['idle'], blend_transition: .2, blend_via_shortest_path: true, transitions: [...urgent, hurt, {[move]: 'q.ground_speed > 0.08'}, {[idleAction]: 'math.mod(q.life_time, 12) > 11.8'}]},
   [move]: {animations: [move], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, {idle: 'q.ground_speed < 0.03'}]},
   [idleAction]: {animations: [idleAction], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, {idle: 'q.all_animations_finished'}]},
   ...Object.fromEntries(commands.map(key => [key, {animations: [key], blend_transition: .15, blend_via_shortest_path: true, transitions: [urgent[0], {idle: action + ' == 0'}]}])),
   hit: {animations: ['hit'], blend_transition: .1, blend_via_shortest_path: true, transitions: [...urgent, {idle: 'q.all_animations_finished'}]},
   death: {animations: ['death']}
  }
 }}}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.cinder_fade / ' + dimInterval + '))]']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.cinder_fade = 0.0;'],
   pre_animation: ['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;', 'v.cinder_fade = (' + dying + ') ? math.min(2.0, v.cinder_fade + q.delta_time) : 0.0;'],
   animate: ['state']
  },
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (key, time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
 // A fatal blow starts the authored death clip instead of the vanilla roll-over death.
 // Health never reaches zero, and the dying body ignores damage until it despawns.
 const alive = {test: 'bool_property', domain: 'modelling:dying', operator: '!=', value: true}
 const lastBlow = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, alive]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: {test: 'bool_property', domain: 'modelling:dying', value: true}}, deals_damage: 'no'}
 ]
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {
    'modelling:dying': {type: 'bool', default: false, client_sync: true},
    ...(commands.length ? {'modelling:action': {type: 'int', range: [0, commands.length], default: 0, client_sync: true}} : {})
   }
  },
  component_groups: {
   ...Object.fromEntries(commands.map(key => ['modelling:' + key, {...timer(key, length(key), 'modelling:reset'), 'minecraft:movement': {value: 0}}])),
   'modelling:alive': {
    'minecraft:behavior.random_stroll': {priority: 3, speed_multiplier: 1},
    'minecraft:behavior.random_look_around': {priority: 5}
   },
   'modelling:fading': {
    ...timer('death', length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0},
    'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: false}, 'minecraft:knockback_resistance': {value: 1}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:movement': {value: p.role === 'Boss' ? .14 : .17}, 'minecraft:movement.basic': {},
   'minecraft:navigation.walk': {avoid_water: true}, 'minecraft:jump.static': {},
   'minecraft:damage_sensor': {triggers: lastBlow},
   'minecraft:pushable': {is_pushable: p.role !== 'Boss', is_pushable_by_piston: p.role !== 'Boss'},
   ...(p.role === 'Boss' ? {'minecraft:knockback_resistance': {value: 1}} : {})
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:alive']}},
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {sequence: [{
    filters: alive,
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }]}])),
   ...(commands.length ? {'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}}} : {}),
   'modelling:death': {remove: {component_groups: [...groups, 'modelling:alive']}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
function blockFiles({id, light, solid, pick}, files) {
 files['BP/blocks/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:block': {
  description: {identifier: 'modelling:' + id, menu_category: {category: 'construction'}},
  components: {
   'minecraft:geometry': 'geometry.modelling.' + id,
   'minecraft:material_instances': {'*': {texture: 'modelling_' + id, render_method: 'opaque'}},
   'minecraft:light_emission': light, 'minecraft:light_dampening': 0,
   'minecraft:selection_box': pick ?? solid, 'minecraft:collision_box': solid,
   'minecraft:destructible_by_mining': {seconds_to_destroy: 1}
  }
 }}
}

const combined = {}
for (const p of products) {
 const {id, title, mob, bones} = p, kind = mob ? 'entity' : 'blocks', files = {}
 separateFaces(id, bones, {block: !mob})
 const image = paint(p), {width, height} = image, png = PNG.sync.write(image)
 if (p.kart) rigThrust(p)
 const clips = mob ? animate(p) : {}
 const stock = mob ? replaceSolidFx(p, clips) : {}
 const tree = editorTree(p)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 const known = new Set(bones.map(b => b.name))
 for (const [name, clip] of Object.entries(clips)) for (const bone of Object.keys(clip.bones)) if (!known.has(bone)) throw Error(name + ' moves unknown bone ' + bone)
 const view = mob ? visibleBounds(bones, clips) : {}
 files['RP/models/' + kind + '/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height, ...view}, bones
 }]}
 files['RP/textures/' + kind + '/' + id + '.png'] = mob ? emissive(image) : png
 if (mob) {
  for (let i = 1; i <= dimSteps; i++) files['RP/textures/entity/' + id + '_dim' + i + '.png'] = emissive(image, i / dimSteps)
  files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: clips}
  if (p.kart) kartFiles(p, clips, files, {dimSteps, dimInterval, egg: eggs[id]})
  else entityFiles(p, clips, files)
  if (p.kart) packThrust(id, clips, files)
  if (Object.keys(stock).length) {
   const client = files['RP/entity/' + id + '.entity.json']['minecraft:client_entity'].description
   client.particle_effects = {...client.particle_effects, ...stock}
  }
 } else blockFiles(p, files)
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: mob ? 'bedrock' : 'bedrock_block', box_uv: true},
  name: id, model_identifier: 'modelling.' + id,
  visible_box: mob ? [view.visible_bounds_width, view.visible_bounds_height, view.visible_bounds_offset[1]] : [2, 2, 1],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations: editorClips(id, clips)
 }))
 Object.assign(combined, files)
 bundle(id, title, files, [p])
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes', bones.length, 'bones')
}
const pose = (third, first) => third.map((v, i) => v === first[i] ? v : 'c.is_first_person ? ' + first[i] + ' : ' + v)
for (const p of items) {
 const {id, title, category, components, bones, hold} = p, files = {}
 separateFaces(id, bones)
 const image = paint(p), {width, height} = image, png = PNG.sync.write(image), tree = editorTree(p)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 const {low, high} = bounds(vertices(bones))
 const reach = Math.max(...[0, 2].flatMap(i => [-low[i], high[i]]))
 const view = {
  visible_bounds_width: Math.ceil(reach / 8) + 1, visible_bounds_height: Math.ceil((high[1] - low[1]) / 16) + 1,
  visible_bounds_offset: [0, +((high[1] + low[1]) / 32).toFixed(2), 0]
 }
 // The single top-level bone follows the hand that holds the item.
 const [grip, ...rest] = bones
 files['RP/models/entity/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height, ...view},
  bones: [{name: grip.name, pivot: grip.pivot, binding: 'q.item_slot_to_bone_name(c.item_slot)'}, ...rest]
 }]}
 files['RP/textures/entity/' + id + '.png'] = png
 files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: {['animation.modelling.' + id + '.hold']: {
  loop: true, bones: {grip_root: {rotation: pose(hold.third.rotation, hold.first.rotation), position: pose(hold.third.position, hold.first.position)}}
 }}}
 files['RP/attachables/' + id + '.json'] = {format_version: '1.10.0', 'minecraft:attachable': {description: {
  identifier: 'modelling:' + id,
  materials: {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'},
  textures: {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'},
  geometry: {default: 'geometry.modelling.' + id},
  render_controllers: ['controller.render.item_default'],
  animations: {hold: 'animation.modelling.' + id + '.hold'},
  scripts: {animate: ['hold']}
 }}}
 files['BP/items/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:item': {
  description: {identifier: 'modelling:' + id, menu_category: {category}},
  components: {'minecraft:icon': 'modelling_' + id, 'minecraft:display_name': {value: 'item.modelling:' + id + '.name'}, ...components}
 }}
 const glyph = icon(id)
 files['RP/textures/items/' + id + '.png'] = PNG.sync.write(glyph)
 write(id + '/previews/' + id + '-icon.png', PNG.sync.write(enlarge(glyph, 16)))
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: 'bedrock', box_uv: true},
  name: id, model_identifier: 'modelling.' + id,
  visible_box: [view.visible_bounds_width, view.visible_bounds_height, view.visible_bounds_offset[1]],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations: []
 }))
 Object.assign(combined, files)
 bundle(id, title, files, [p])
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes', bones.length, 'bones')
}
bundle(collection, collectionTitle, combined, [...products, ...items])
