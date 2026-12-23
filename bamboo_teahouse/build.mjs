import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync, unzipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint, emissive, dimSteps, dimInterval} from './paint.mjs'
import {animate, travel, gesture, triggers, motions} from './motion.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {wire} from './spin.mjs'
import {items, itemFiles, itemIcon} from './items.mjs'

import {addExhaustClips,addExhaustLocators,exhaustAnimator,thrustAssets,thrustAliases} from './kart-exhaust.mjs'
import {stockAliases,hasStockSmoke,addStockSmoke} from './stock-smoke.mjs'

process.chdir(import.meta.dirname)
// Name members to rebuild only those. The combined pack then keeps the published files of all others.
const picked = process.argv.slice(2)
const wants = id => !picked.length || picked.includes(id)
const collection = 'bamboo_teahouse', collectionTitle = 'Bamboo Teahouse', version = [1, 0, 0]
const uuid = seed => createHash('sha256').update('modelling.teahouse.' + seed).digest('hex').slice(0, 32)
 .replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/, '$1-$2-4$3-8$4-$5')
const encode = data => Buffer.isBuffer(data) ? data : Buffer.from((typeof data === 'string' ? data : JSON.stringify(data, null, 2)) + '\n')
function write(file, bytes) {
 fs.mkdirSync(path.dirname(file), {recursive: true})
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}

function bundle(id, title, files, members) {
 const names = members.flatMap(p => p.mob
  ? ['entity.modelling:' + p.id + '.name=' + p.title, 'item.spawn_egg.entity.modelling:' + p.id + '.name=Spawn ' + p.title]
  : [(p.art ? 'item' : 'tile') + '.modelling:' + p.id + '.name=' + p.title])
 const blocks = members.filter(p => !p.mob && !p.art), loose = members.filter(p => p.art)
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

// The files a member had in its own pack, without the manifests and lists that every pack writes for itself.
function published(id) {
 return Object.fromEntries(Object.entries(unzipSync(fs.readFileSync(id + '/' + id + '.mcaddon')))
  .filter(([key]) => !/manifest\.json$|\/texts\/|\/(item|terrain)_texture\.json$/.test(key)).map(([key, bytes]) => [key, Buffer.from(bytes)]))
}

function editorTree({id, bones}) {
 const elements = [], outliner = [], groups = {}
 for (const {name, pivot: [x, y, z], parent, cubes} of bones) {
  const group = groups[name] = {name, origin: [-x, y, z], uuid: uuid(id + name), children: []}
  ;(parent ? groups[parent].children : outliner).push(group)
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
  animators: {...Object.fromEntries(Object.entries(clip.bones).map(([bone, channels]) => [uuid(id + bone), {
   name: bone, type: 'bone',
   keyframes: Object.entries(channels).flatMap(([channel, track]) => Object.entries(track).map(([time, [x, y, z]]) => ({
    channel, time: Number(time), uuid: uuid(name + bone + channel + time), interpolation: 'linear',
    data_points: [{x: String(x), y: String(y), z: String(z)}]
   })))
  }])), ...exhaustAnimator(name, clip, uuid)}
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
 wok_panda: ['#27232e', '#e8dcd4'], steamer_boar: ['#6e403c', '#daa860'], noodle_sage: ['#f6ede6', '#b4282c'],
 silk_magpie: ['#b4282c', '#24262e'], dumpling_trio: ['#faecd4', '#62a842'], bao_chick: ['#fff8ea', '#ee8e24'],
 chili_gecko: ['#cc3836', '#fcae3c'], teapot_tortoise: ['#689c44', '#b4282c'],
 oolong_shar_pei: ['#daa860', '#b4282c'], lotus_frog: ['#488e32', '#e4949a'],
 tea_whisk_hedgehog: ['#daa860', '#62a842'], lantern_shiba: ['#cc6c18', '#ff6438'], mandarin_duck: ['#dc9e4c', '#24745a'],
 tea_picker_cat: ['#ee8e24', '#eac27c'], lantern_moth: ['#ec3c28', '#f6ede6'], tea_horse: ['#954f2a', '#b4282c'],
 chopstick_mantis: ['#488e32', '#c68e4a'], sesame_hamster: ['#f0be68', '#fff8ea'], teacup_piglet: ['#e4949a', '#24745a'],
 fan_pekingese: ['#fad88c', '#b4282c'],
 mooncake_corgi: ['#ee8e24', '#b4282c'], noodle_dachshund: ['#773a20', '#f0be68'], lion_dance_pup: ['#b4282c', '#f0be68'],
 ladle_red_panda: ['#ae6634', '#27232e'], spoon_pangolin: ['#84524a', '#e8dcd4'], abacus_tanuki: ['#a06c3c', '#27232e'],
 herb_goat: ['#f6ede6', '#62a842'], dawn_rooster: ['#ae6634', '#e2524a'], paddy_buffalo: ['#443e4e', '#f0be68'],
 kite_swallow: ['#24262e', '#cc3836'],
 kettle_copter: ['#24262e', '#daa860'], steamer_drone: ['#b4282c', '#eac27c'], roaster_cart: ['#31343e', '#c68e4a'],
 fan_sampan: ['#85542e', '#cc3836'], lantern_strider: ['#b4282c', '#ffb454'], cooker_hopper: ['#cc3836', '#24262e'],
 kettle_kart: ['#24262e', '#34906e'], steamer_racer: ['#daa860', '#b4282c'], lacquer_roadster: ['#b4282c', '#34906e'], lantern_bike: ['#cc3836', '#ffb454']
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
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.fade / ' + dimInterval + '))]']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.fade = 0.0;'],
   pre_animation: ['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;', 'v.fade = (' + dying + ') ? math.min(2.0, v.fade + q.delta_time) : 0.0;'],
   animate: ['state']
  },
  ...(hasStockSmoke(p) ? {particle_effects:stockAliases} : {}),
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (key, time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
 const dyingTest = {test: 'bool_property', domain: 'modelling:dying'}
 // Fatal damage starts the scripted death instead of the vanilla flop; a dying body ignores all damage.
 const lastStand = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, {...dyingTest, operator: '!=', value: true}]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: {...dyingTest, value: true}}, deals_damage: 'no'}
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
   'modelling:roaming': {
    'minecraft:behavior.random_stroll': {priority: 3, speed_multiplier: 1},
    'minecraft:behavior.random_look_around': {priority: 5}
   },
   'modelling:fading': {
    ...timer('death', length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0},
    'minecraft:body_rotation_blocked': {}, 'minecraft:knockback_resistance': {value: 1},
    'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: false}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:movement': {value: p.speed ?? (p.role === 'Boss' ? .14 : .17)}, 'minecraft:movement.basic': {},
   'minecraft:navigation.walk': {avoid_water: true}, 'minecraft:jump.static': {},
   'minecraft:damage_sensor': {triggers: lastStand},
   'minecraft:pushable': {is_pushable: p.role !== 'Boss', is_pushable_by_piston: p.role !== 'Boss'},
   ...(p.role === 'Boss' ? {'minecraft:knockback_resistance': {value: 1}} : {})
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:roaming']}},
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   ...(commands.length ? {'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}}} : {}),
   'modelling:death': {remove: {component_groups: [...groups, 'modelling:roaming']}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
// Karts are driven, so they do not roam. Two controllers run side by side: the base plays idle, drive or
// reverse from speed and direction, the action plays one commanded clip, a hit or the death on top of it.
// Steering, drift and the two spark stages are layers whose weights ease toward targets every frame.
function kartFiles(p, clips, files) {
 const {id, health, collision, seat} = p, type = 'modelling:' + id
 const list = motions[id].clips, commands = list.filter(c => c.trigger)
 const base = 'controller.animation.modelling.' + id + '.base', act = 'controller.animation.modelling.' + id + '.action'
 const render = 'controller.render.modelling.' + id
 const action = "q.property('modelling:action')"
 const dying = "!q.is_alive || q.property('modelling:dying')"
 const textures = {
  default: 'textures/entity/' + id,
  ...Object.fromEntries(Array.from({length: dimSteps}, (_, i) => ['dim' + (i + 1), 'textures/entity/' + id + '_dim' + (i + 1)]))
 }
 const state = (animations, transitions, blend = .2) => ({animations, blend_transition: blend, blend_via_shortest_path: true, transitions})
 const off = {off: dying}, moving = 'q.ground_speed > 0.08'
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {
  [base]: {initial_state: 'idle', states: {
   idle: state(['idle'], [off, {drive: moving + ' && v.forward >= 0.0'}, {reverse: moving + ' && v.forward < 0.0'}], .25),
   drive: state(['drive'], [off, {idle: 'q.ground_speed < 0.03'}, {reverse: 'v.forward < -0.02'}], .25),
   reverse: state(['reverse'], [off, {idle: 'q.ground_speed < 0.03'}, {drive: 'v.forward > 0.02'}], .25),
   off: {animations: []}
  }},
  [act]: {initial_state: 'none', states: {
   none: state([], [{death: dying}, ...commands.map(({key}, i) => ({[key]: action + ' == ' + (i + 1)})), {hit: 'v.hurt'}], .12),
   ...Object.fromEntries(commands.map(({key}) => [key, state([key], [{death: dying}, {none: action + ' == 0'}], .15)])),
   hit: state(['hit'], [{death: dying}, {none: 'q.all_animations_finished'}], .1),
   death: {animations: ['death']}
  }}
 }}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.fade / ' + dimInterval + '))]']
 }}}
 const layers = {
  steer_left: 'math.max(0.0, -v.steer) * v.alive', steer_right: 'math.max(0.0, v.steer) * v.alive',
  drift_left: 'v.drift * (v.drift_side < 0.0) * v.alive', drift_right: 'v.drift * (v.drift_side > 0.0) * v.alive',
  spark_1: 'v.drift * (v.drift_time > 1.0 && v.drift_time <= 2.2) * v.alive', spark_2: 'v.drift * (v.drift_time > 2.2) * v.alive'
 }
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  particle_effects: {...thrustAliases,...stockAliases},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), base, action: act},
  scripts: {
   initialize: ['v.fade = 0.0;', 'v.steer = 0.0;', 'v.drift = 0.0;', 'v.drift_side = 1.0;', 'v.drift_time = 0.0;', 'v.yaw = q.body_y_rotation;'],
   pre_animation: [
    'v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
    'v.fade = (' + dying + ') ? math.min(2.0, v.fade + q.delta_time) : 0.0;',
    'v.alive = (' + dying + ') ? 0.0 : 1.0;',
    // Body yaw change per second steers; positive turns right. The wrap keeps a crossing of 180 degrees small.
    'v.turn = math.mod(q.body_y_rotation - v.yaw + 540.0, 360.0) - 180.0; v.yaw = q.body_y_rotation;',
    'v.steer = v.steer + (math.clamp(v.turn / math.max(q.delta_time, 0.01) / 90.0, -1.0, 1.0) - v.steer) * math.min(1.0, q.delta_time * 6.0);',
    'v.forward = q.position_delta(2) * math.cos(q.body_y_rotation) - q.position_delta(0) * math.sin(q.body_y_rotation);',
    // A drift starts from the drift property or a hard turn at speed. Its side is fixed when it begins.
    "v.sliding = q.property('modelling:drift') || (math.abs(v.steer) > 0.55 && q.ground_speed > 3.0);",
    'v.drift_side = (v.sliding && v.drift < 0.05) ? (v.steer < 0.0 ? -1.0 : 1.0) : v.drift_side;',
    'v.drift = v.drift + ((v.sliding ? 1.0 : 0.0) - v.drift) * math.min(1.0, q.delta_time * 5.0);',
    'v.drift_time = v.sliding ? v.drift_time + q.delta_time : 0.0;'
   ],
   animate: ['base', 'action', ...Object.entries(layers).map(([key, weight]) => ({[key]: weight}))]
  },
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const speed = .3
 const groups = commands.map(({key}) => 'modelling:' + key)
 const dyingTest = {test: 'bool_property', domain: 'modelling:dying'}
 const lastStand = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, {...dyingTest, operator: '!=', value: true}]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: {...dyingTest, value: true}}, deals_damage: 'no'}
 ]
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {
    'modelling:dying': {type: 'bool', default: false, client_sync: true},
    'modelling:drift': {type: 'bool', default: false, client_sync: true},
    'modelling:action': {type: 'int', range: [0, commands.length], default: 0, client_sync: true}
   }
  },
  component_groups: {
   ...Object.fromEntries(commands.map(({key, length, speed: factor}) => ['modelling:' + key, {
    ...timer(length, 'modelling:reset'), ...(factor === undefined ? {} : {'minecraft:movement': {value: +(speed * factor).toFixed(3)}})
   }])),
   'modelling:drivable': {
    'minecraft:rideable': {seat_count: 1, family_types: ['player'], interact_text: 'action.interact.ride.minecart', pull_in_entities: false, seats: [{position: seat}]},
    'minecraft:input_ground_controlled': {}
   },
   'modelling:fading': {
    ...timer(clips['animation.modelling.' + id + '.death'].animation_length + .5, 'modelling:remove'), 'minecraft:movement': {value: 0},
    'minecraft:body_rotation_blocked': {}, 'minecraft:knockback_resistance': {value: 1},
    'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: false}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:type_family': {family: ['kart']},
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:movement': {value: speed}, 'minecraft:movement.basic': {}, 'minecraft:jump.static': {},
   'minecraft:damage_sensor': {triggers: lastStand},
   'minecraft:pushable': {is_pushable: true, is_pushable_by_piston: true}
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:drivable']}},
   ...Object.fromEntries(commands.map(({key}, i) => ['modelling:' + key, {
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}},
   'modelling:drift_start': {set_property: {'modelling:drift': true}},
   'modelling:drift_stop': {set_property: {'modelling:drift': false}},
   'modelling:death': {remove: {component_groups: [...groups, 'modelling:drivable']}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true, 'modelling:drift': false}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
// Endless parts read a running angle in game. The project keeps the sampled turns.
function spinFiles({id, kart}, files) {
 const file = files['RP/animations/' + id + '.animation.json'], client = files['RP/entity/' + id + '.entity.json']['minecraft:client_entity'].description
 const controllers = files['RP/animation_controllers/' + id + '.json'].animation_controllers
 if (!kart) client.scripts.pre_animation.push("v.alive = (!q.is_alive || q.property('modelling:dying')) ? 0.0 : 1.0;")
 file.animations = wire(motions[id], client, controllers[client.animations[kart ? 'base' : 'state']].states, structuredClone(file.animations),
  'v.alive', kart && '(v.forward < 0.0 ? -1.0 : 1.0)')
}
const turns = {
 facing: ['minecraft:placement_direction', 'minecraft:cardinal_direction', {north: [0, 0, 0], west: [0, 90, 0], south: [0, 180, 0], east: [0, -90, 0]}, {y_rotation_offset: 180}],
 axis: ['minecraft:placement_position', 'minecraft:block_face', {north: [90, 0, 0], south: [90, 0, 0], east: [0, 0, 90], west: [0, 0, 90]}, {}]
}
function placement(kind) {
 if (!kind) return {}
 const [trait, state, rotations, options] = turns[kind]
 return {
  traits: {[trait]: {enabled_states: [state], ...options}},
  permutations: Object.entries(rotations).map(([value, rotation]) => ({
   condition: "q.block_state('" + state + "') == '" + value + "'",
   components: {'minecraft:transformation': {rotation}}
  }))
 }
}
function blockFiles({id, light, solid, pick, facing, axis, cutout}, files) {
 const {traits, permutations} = placement(facing ? 'facing' : axis && 'axis')
 files['BP/blocks/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:block': {
  description: {identifier: 'modelling:' + id, menu_category: {category: 'construction'}, ...(traits ? {traits} : {})},
  components: {
   'minecraft:geometry': 'geometry.modelling.' + id,
   'minecraft:material_instances': {'*': {texture: 'modelling_' + id, render_method: cutout ? 'alpha_test' : 'opaque'}},
   'minecraft:light_emission': light, 'minecraft:light_dampening': 0,
   'minecraft:selection_box': pick ?? solid, 'minecraft:collision_box': solid,
   'minecraft:destructible_by_mining': {seconds_to_destroy: 1}
  },
  ...(permutations ? {permutations} : {})
 }}
}

const combined = {}
for (const p of products) {
 if (!wants(p.id)) {
  Object.assign(combined, published(p.id))
  continue
 }
 const {id, title, mob, bones} = p, kind = mob ? 'entity' : 'blocks', files = {}
 separateFaces(id, bones, {block: !mob})
 const image = paint(p), {width, height} = image, png = PNG.sync.write(image)
 const tree = editorTree(p)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 const clips = mob ? animate(id) : {}
 if (p.kart) {
  addExhaustClips(clips)
  Object.assign(files, thrustAssets())
 }
 if (hasStockSmoke(p)) {
  addStockSmoke(p,clips)
  addExhaustLocators(p, tree, uuid)
 }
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
  ;(p.kart ? kartFiles : entityFiles)(p, clips, files)
  if (motions[id].spins) spinFiles(p, files)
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
// Each camera perspective gets its own grip offset; equal values stay plain numbers.
const perspective = (first, third) => first.map((v, i) => v === third[i] ? v : 'c.is_first_person ? ' + v + ' : ' + third[i])
const binding = 'q.item_slot_to_bone_name(c.item_slot)'
function heldFiles({id, hold}, bones, width, height, files) {
 const {low, high} = bounds(vertices(bones))
 const reach = Math.max(...[0, 2].flatMap(i => [-low[i], high[i]]))
 files['RP/models/entity/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {
   identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height,
   visible_bounds_width: Math.ceil(reach / 8) + 1, visible_bounds_height: Math.ceil((high[1] - low[1]) / 16) + 1,
   visible_bounds_offset: [0, +((high[1] + low[1]) / 32).toFixed(2), 0]
  },
  bones: bones.map(bone => bone.name === 'grip_root' ? {name: bone.name, pivot: bone.pivot, binding} : bone)
 }]}
 const hand = 'animation.modelling.' + id + '.hold'
 files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: {[hand]: {loop: true, bones: {grip_root: {
  position: perspective(hold.first.position, hold.third.position),
  rotation: perspective(hold.first.rotation, hold.third.rotation)
 }}}}}
 files['RP/attachables/' + id + '.json'] = {format_version: '1.10.0', 'minecraft:attachable': {description: {
  identifier: 'modelling:' + id,
  materials: {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'},
  textures: {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'},
  geometry: {default: 'geometry.modelling.' + id},
  render_controllers: ['controller.render.item_default'],
  animations: {hold: hand},
  scripts: {animate: ['hold']}
 }}}
}
for (const item of items) {
 if (!wants(item.id)) {
  Object.assign(combined, published(item.id))
  continue
 }
 const {id, title, bones} = item, files = {}
 separateFaces(id, bones, {block: false})
 const image = paint(item), {width, height} = image, png = PNG.sync.write(image)
 const tree = editorTree(item)
 tree.outliner[0].bedrock_binding = binding
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 heldFiles(item, bones, width, height, files)
 files['RP/textures/entity/' + id + '.png'] = png
 itemFiles(item, files)
 const {visible_bounds_width, visible_bounds_height, visible_bounds_offset} = files['RP/models/entity/' + id + '.geo.json']['minecraft:geometry'][0].description
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: 'bedrock', box_uv: true},
  name: id, model_identifier: 'modelling.' + id,
  visible_box: [visible_bounds_width, visible_bounds_height, visible_bounds_offset[1]],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations: []
 }))
 write(id + '/previews/' + id + '-icon.png', PNG.sync.write(itemIcon(item, 16)))
 Object.assign(combined, files)
 bundle(id, title, files, [item])
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes held item')
}
bundle(collection, collectionTitle, combined, [...products, ...items])
