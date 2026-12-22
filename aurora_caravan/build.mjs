import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {editorEffects, packThrust, rigThrust} from './kart-thrust.mjs'
import {replaceSolidFx} from './vanilla-fx.mjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint, emissive, dimSteps, dimInterval} from './paint.mjs'
import {animate, travel, gesture, triggers, motions} from './motion.mjs'
import {items, icon, enlarge, itemFiles} from './items.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'

process.chdir(import.meta.dirname)
const collection = 'aurora_caravan', collectionTitle = 'Aurora Caravan', version = [1, 0, 0]
const uuid = seed => createHash('sha256').update('modelling.aurora_caravan.' + seed).digest('hex').slice(0, 32)
 .replace(/(.{8})(.{4}).(.{3}).(.{3})(.{12})/, '$1-$2-4$3-8$4-$5')
const encode = data => Buffer.isBuffer(data) ? data : Buffer.from((typeof data === 'string' ? data : JSON.stringify(data, null, 2)) + '\n')
function write(file, bytes) {
 fs.mkdirSync(path.dirname(file), {recursive: true})
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}

function bundle(id, title, files, members) {
 const names = members.flatMap(p => p.item ? ['item.modelling:' + p.id + '.name=' + p.title] : p.mob
  ? ['entity.modelling:' + p.id + '.name=' + p.title, 'item.spawn_egg.entity.modelling:' + p.id + '.name=Spawn ' + p.title]
  : ['tile.modelling:' + p.id + '.name=' + p.title])
 const blocks = members.filter(p => !p.mob && !p.item), tools = members.filter(p => p.item)
 if (blocks.length) files['RP/textures/terrain_texture.json'] = {
  resource_pack_name: id, texture_name: 'atlas.terrain', padding: 8, num_mip_levels: 4,
  texture_data: Object.fromEntries(blocks.map(p => ['modelling_' + p.id, {textures: 'textures/blocks/' + p.id}]))
 }
 if (tools.length) files['RP/textures/item_texture.json'] = {
  resource_pack_name: id, texture_name: 'atlas.items',
  texture_data: Object.fromEntries(tools.map(p => ['modelling_' + p.id, {textures: 'textures/items/' + p.id}]))
 }
 for (const side of ['BP', 'RP']) {
  files[side + '/manifest.json'] = {
   format_version: 2,
   header: {name: title + ' ' + side, description: collectionTitle + ': ' + title, uuid: uuid(id + side), version, min_engine_version: [1, 21, 90]},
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
 summit_mammoth: ['#e2d5c6', '#42404c'], trail_calf: ['#504d5a', '#ea7420'], courier_owl: ['#f0e6d8', '#8cc6b8'],
 balloon_scout: ['#f68f38', '#faf4ea'], antler_wisp: ['#d65c14', '#f8e2a8'], pathfinder_penguin: ['#191e29', '#ea7420'],
 pack_husky: ['#4e5260', '#faf4ea'], scarf_seal: ['#f0e6d8', '#d65c14'],
 marker_hare: ['#faf4ea', '#191e29'], drift_narwhal: ['#35343f', '#a2e4da'],
 sled_samoyed: ['#faf4ea', '#ea7420'], frost_fox: ['#f0e6d8', '#8cc6b8'], musk_ox: ['#3f2c25', '#dad0c4'],
 trail_ptarmigan: ['#faf4ea', '#232a37'], kettle_walrus: ['#aa6c5a', '#ecb848'], polar_cub: ['#f0e6d8', '#d65c14'],
 bell_reindeer: ['#6e5a4c', '#ecb848'], lamp_ermine: ['#faf4ea', '#2edcae'], signal_tern: ['#f0e6d8', '#191e29'],
 sledge_strider: ['#d0942e', '#2edcae'],
 cairn_malamute: ['#3b3e4b', '#bcd8de'], parka_corgi: ['#cfa054', '#ea7420'], tundra_wolf: ['#4e5260', '#d65c14'],
 goggle_lynx: ['#d0c1b2', '#79d4c4'], ration_wolverine: ['#3e3029', '#ecb848'], map_lemming: ['#88735f', '#cfa054'],
 beacon_puffin: ['#191e29', '#ea7420'], snow_goose: ['#faf4ea', '#d4748a'], lantern_beluga: ['#f0e6d8', '#2edcae'],
 whistle_marmot: ['#88735f', '#e2d5c6'],
 beacon_copter: ['#2d323e', '#ea7420'], snow_blower: ['#d65c14', '#faf4ea'], aero_sled: ['#ea7420', '#bcd8de'],
 snow_crawler: ['#21252f', '#ecb848'], kettle_hopper: ['#3c424f', '#f68f38'], vane_lantern: ['#2d323e', '#2edcae'],
 sled_racer: ['#ea7420', '#faf4ea'], kettle_rod: ['#21252f', '#ecb848'], lantern_buggy: ['#3c424f', '#2edcae'],
 aurora_moto: ['#ea7420', '#2edcae']
}
// A fatal hit starts the scripted death instead of the vanilla one, so the
// body never tips onto its side and the whole death clip plays before despawn.
const dyingFilter = {test: 'bool_property', domain: 'modelling:dying', value: true}
const deathSensor = [
 {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, {test: 'bool_property', domain: 'modelling:dying', operator: '!=', value: true}]}, event: 'modelling:death'}, deals_damage: 'no'},
 {on_damage: {filters: dyingFilter}, deals_damage: 'no'}
]
function entityFiles(p, clips, files) {
 const {id, health, collision, runs} = p, type = 'modelling:' + id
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
   [move]: {animations: [move], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, ...runs ? [{run: 'q.ground_speed > 3.8'}] : [], {idle: 'q.ground_speed < 0.03'}]},
   ...runs ? {run: {animations: ['run'], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, {[move]: 'q.ground_speed < 3.2'}]}} : {},
   [idleAction]: {animations: [idleAction], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, {idle: 'q.all_animations_finished'}]},
   ...Object.fromEntries(commands.map(key => [key, {animations: [key], blend_transition: .15, blend_via_shortest_path: true, transitions: [urgent[0], {idle: action + ' == 0'}]}])),
   hit: {animations: ['hit'], blend_transition: .1, blend_via_shortest_path: true, transitions: [...urgent, {idle: 'q.all_animations_finished'}]},
   death: {animations: ['death']}
  }
 }}}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.caravan_fade /' + dimInterval + '))]']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.caravan_fade = 0.0;'],
   pre_animation: ['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;', 'v.caravan_fade = (' + dying + ') ? math.min(2.0, v.caravan_fade + q.delta_time) : 0.0;'],
   animate: ['state']
  },
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (key, time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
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
   'modelling:fading': {
    ...timer('death', length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0},
    'minecraft:body_rotation_blocked': {}, 'minecraft:knockback_resistance': {value: 1},
    'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: false}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:damage_sensor': {triggers: deathSensor},
   'minecraft:movement': {value: runs ? .3 : p.role === 'Boss' ? .14 : .17}, 'minecraft:movement.basic': {},
   ...runs ? {'minecraft:behavior.panic': {priority: 1, speed_multiplier: 1.5}} : {},
   'minecraft:navigation.walk': {avoid_water: true}, 'minecraft:jump.static': {},
   'minecraft:behavior.random_stroll': {priority: 3, speed_multiplier: 1},
   'minecraft:behavior.random_look_around': {priority: 5},
   'minecraft:pushable': {is_pushable: p.role !== 'Boss', is_pushable_by_piston: p.role !== 'Boss'},
   ...(p.role === 'Boss' ? {'minecraft:knockback_resistance': {value: 1}} : {})
  },
  events: {
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   ...(commands.length ? {'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}}} : {}),
   'modelling:death': {remove: {component_groups: groups}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
// Race karts: a rider steers with ground input. Steering, drift, sparks and
// suspension pitch are weighted layers added over the base state. Boost,
// nitro and the other race actions come from entity events.
const kartLayers = {
 steer_left: 'v.steer_left * v.steer_share', steer_right: 'v.steer_right * v.steer_share', drift_left: 'v.drift_left', drift_right: 'v.drift_right',
 spark_1: 'v.spark_1', spark_2: 'v.spark_2', spark_3: 'v.spark_3', surge: 'v.surge', brake: 'v.brake'
}
export const kartScripts = [
 'v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
 'v.caravan_fade = (!q.is_alive || q.property(\'modelling:dying\')) ? math.min(2.0, v.caravan_fade + q.delta_time) : 0.0;',
 // Yaw rate in degrees per second; positive turns right. Full lock at 90.
 'v.turn = q.body_y_rotation - (v.yaw ?? q.body_y_rotation); v.turn = v.turn - 360 * math.round(v.turn / 360); v.yaw = q.body_y_rotation;',
 't.k = math.min(1, q.delta_time * 6); v.steer = math.lerp(v.steer ?? 0, math.clamp(v.turn / math.max(q.delta_time, 0.01) / 90, -1, 1), t.k); v.steer_left = math.max(0, -v.steer); v.steer_right = math.max(0, v.steer);',
 't.d = q.property(\'modelling:drift\'); t.k = math.min(1, q.delta_time * 5); v.drift_left = math.lerp(v.drift_left ?? 0, t.d < 0, t.k); v.drift_right = math.lerp(v.drift_right ?? 0, t.d > 0, t.k); v.drift_time = t.d != 0 ? (v.drift_time ?? 0) + q.delta_time : 0; v.steer_share = 1 - math.clamp(v.drift_left + v.drift_right, 0, 1);',
 'v.spark_1 = math.lerp(v.spark_1 ?? 0, v.drift_time > 0.8 && v.drift_time <= 1.8, t.k); v.spark_2 = math.lerp(v.spark_2 ?? 0, v.drift_time > 1.8 && v.drift_time <= 3, t.k); v.spark_3 = math.lerp(v.spark_3 ?? 0, v.drift_time > 3, t.k);',
 't.a = (q.ground_speed - (v.last_speed ?? q.ground_speed)) / math.max(q.delta_time, 0.01); v.last_speed = q.ground_speed; v.accel = math.lerp(v.accel ?? 0, math.clamp(t.a / 4, -1, 1), math.min(1, q.delta_time * 4)); v.surge = math.max(0, v.accel); v.brake = math.max(0, -v.accel);',
 // Backing up when the motion points against the facing.
 'v.backing = (q.position_delta(2) * math.cos(q.body_y_rotation) - q.position_delta(0) * math.sin(q.body_y_rotation)) < -0.003;'
]
function kartFiles(p, clips, files) {
 const {id, health, collision, seat} = p, type = 'modelling:' + id
 const controller = 'controller.animation.modelling.' + id, render = 'controller.render.modelling.' + id
 const {clips: list} = motions[id]
 const commands = list.filter(c => c.trigger).map(c => c.key)
 const action = "q.property('modelling:action')"
 const dying = "!q.is_alive || q.property('modelling:dying')"
 const textures = {
  default: 'textures/entity/' + id,
  ...Object.fromEntries(Array.from({length: dimSteps}, (_, i) => ['dim' + (i + 1), 'textures/entity/' + id + '_dim' + (i + 1)]))
 }
 const urgent = [{death: dying}, ...commands.map((key, i) => ({[key]: action + ' == ' + (i + 1)}))]
 const hurt = {hit: 'v.hurt'}
 const moving = 'q.ground_speed > 0.08', still = 'q.ground_speed < 0.03'
 const state = (animations, transitions, blend = .25) => ({animations, blend_transition: blend, blend_via_shortest_path: true, transitions})
 const base = {
  idle: state(['idle'], [...urgent, hurt, {drive: moving + ' && !v.backing'}, {reverse: moving + ' && v.backing'}, {show_off: 'math.mod(q.life_time, 12) > 11.8 && !q.has_rider'}]),
  drive: state(['drive'], [...urgent, hurt, {reverse: 'v.backing && q.ground_speed > 0.08'}, {idle: still}]),
  reverse: state(['reverse'], [...urgent, hurt, {drive: '!v.backing && q.ground_speed > 0.08'}, {idle: still}])
 }
 const back = [{idle: action + ' == 0 && ' + still}, {drive: action + ' == 0'}]
 const actions = Object.fromEntries(list.filter(c => c.trigger).map(c => [c.key,
  state(c.over ? ['drive', c.key] : [c.key], [urgent[0], ...urgent.slice(1).filter(u => !(c.key in u)), ...back])]))
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {[controller]: {
  initial_state: 'idle',
  states: {
   ...base, ...actions,
   hit: state(['hit'], [...urgent, {idle: 'q.all_animations_finished'}], .1),
   death: {animations: ['death']}
  }
 }}}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.caravan_fade /' + dimInterval + '))]']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.caravan_fade = 0.0;'],
   pre_animation: kartScripts,
   animate: ['state', ...Object.entries(kartLayers).map(([key, weight]) => ({[key]: weight}))]
  },
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const cruise = p.bike ? .36 : .32
 const groups = commands.map(key => 'modelling:' + key)
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {
    'modelling:dying': {type: 'bool', default: false, client_sync: true},
    'modelling:action': {type: 'int', range: [0, commands.length], default: 0, client_sync: true},
    'modelling:drift': {type: 'int', range: [-1, 1], default: 0, client_sync: true}
   }
  },
  component_groups: {
   'modelling:cruise': {'minecraft:movement': {value: cruise}},
   ...Object.fromEntries(list.filter(c => c.trigger).map(({key, speed}) => ['modelling:' + key, {
    ...timer(length(key), 'modelling:reset'), 'minecraft:movement': {value: speed ?? cruise}
   }])),
   'modelling:fading': {
    ...timer(length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0},
    'minecraft:body_rotation_blocked': {}, 'minecraft:knockback_resistance': {value: 1},
    'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: false}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:type_family': {family: ['kart', 'modelling']},
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:damage_sensor': {triggers: deathSensor},
   'minecraft:movement.basic': {}, 'minecraft:input_ground_controlled': {},
   'minecraft:rideable': {seat_count: 1, family_types: ['player'], interact_text: 'action.interact.ride.boat', pull_in_entities: false,
    seats: [{position: [0, seat[1] / 16 - .1, -seat[2] / 16]}]},
   'minecraft:knockback_resistance': {value: .6},
   'minecraft:pushable': {is_pushable: true, is_pushable_by_piston: true}
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:cruise']}},
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {
    remove: {component_groups: ['modelling:cruise', ...groups.filter(g => g !== 'modelling:' + key)]},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   'modelling:reset': {remove: {component_groups: groups}, add: {component_groups: ['modelling:cruise']}, set_property: {'modelling:action': 0}},
   'modelling:drift_left': {set_property: {'modelling:drift': -1}},
   'modelling:drift_right': {set_property: {'modelling:drift': 1}},
   'modelling:drift_end': {set_property: {'modelling:drift': 0}},
   'modelling:death': {remove: {component_groups: ['modelling:cruise', ...groups]}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true, 'modelling:drift': 0}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
function blockFiles({id, light, solid, pick, cutout}, files) {
 files['BP/blocks/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:block': {
  description: {identifier: 'modelling:' + id, menu_category: {category: /ice|glacier/.test(id) ? 'nature' : 'construction'}},
  components: {
   'minecraft:geometry': 'geometry.modelling.' + id,
   'minecraft:material_instances': {'*': {texture: 'modelling_' + id, render_method: cutout ? 'alpha_test' : 'opaque'}},
   'minecraft:light_emission': light, 'minecraft:light_dampening': 0,
   'minecraft:selection_box': pick ?? solid, 'minecraft:collision_box': solid,
   'minecraft:destructible_by_mining': {seconds_to_destroy: 1}
  }
 }}
}

// With ids on the command line only those members are written. The combined
// archive needs every member, so a partial build leaves it alone.
const picked = process.argv.slice(2), chosen = p => !picked.length || picked.includes(p.id)
const combined = {}
for (const p of products.filter(chosen)) {
 const {id, title, mob, bones} = p, kind = mob ? 'entity' : 'blocks', files = {}
 separateFaces(id, bones, {block: !mob})
 const image = paint(p), {width, height} = image, png = PNG.sync.write(image)
 if (p.kart) rigThrust(p)
 const clips = mob ? animate(id, bones) : {}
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
  ;(p.kart ? kartFiles : entityFiles)(p, clips, files)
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
// Held items: one rigid prop under grip_root, bound to the hand slot, with a
// fixed pose per camera perspective.
const branch = (first, third) => first.map((v, i) => v === third[i] ? v : 'c.is_first_person ? ' + v + ' : ' + third[i])
for (const item of items.filter(chosen)) {
 const {id, bones, hold} = item, files = {}, art = icon(item)
 separateFaces(id, bones)
 const image = paint(item, 64), {width, height} = image, png = PNG.sync.write(image)
 const tree = editorTree(item)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 const {low, high} = bounds(vertices(bones))
 const reach = Math.max(...low.map(Math.abs), ...high.map(Math.abs))
 const size = Math.ceil(2 * reach / 16) + 1
 bones[0].binding = 'q.item_slot_to_bone_name(c.item_slot)'
 itemFiles(item, files)
 files['RP/models/entity/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height,
   visible_bounds_width: size, visible_bounds_height: size, visible_bounds_offset: [0, 0, 0]}, bones
 }]}
 files['RP/textures/entity/' + id + '.png'] = png
 files['RP/textures/items/' + id + '.png'] = PNG.sync.write(art)
 files['RP/attachables/' + id + '.json'] = {format_version: '1.10.0', 'minecraft:attachable': {description: {
  identifier: 'modelling:' + id,
  materials: {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'},
  textures: {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'},
  geometry: {default: 'geometry.modelling.' + id},
  render_controllers: ['controller.render.item_default'],
  animations: {hold: 'animation.modelling.' + id + '.hold'},
  scripts: {animate: ['hold']}
 }}}
 files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: {['animation.modelling.' + id + '.hold']: {
  loop: true, bones: {grip_root: {position: branch(hold.first[0], hold.third[0]), rotation: branch(hold.first[1], hold.third[1])}}
 }}}
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: 'bedrock', box_uv: true},
  name: id, model_identifier: 'modelling.' + id, visible_box: [size, size, 0],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations: []
 }))
 write(id + '/previews/' + id + '-icon.png', PNG.sync.write(enlarge(art)))
 Object.assign(combined, files)
 bundle(id, item.title, files, [{...item, item: true}])
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes', 'item')
}
if (!picked.length) bundle(collection, collectionTitle, combined, [...products, ...items.map(item => ({...item, item: true}))])
