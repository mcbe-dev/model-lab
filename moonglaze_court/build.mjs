import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import {zipSync} from 'fflate'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint, emissive, dimSteps, dimInterval} from './paint.mjs'
import {animate, travel, gesture, triggers} from './motion.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {items, icon, enlarge} from './items.mjs'
import {layers, actions, driveSpeed, rollDistance, layerCombos, compose} from './kart-motion.mjs'

import {addExhaustClips,addExhaustLocators,exhaustAnimator,thrustAssets,thrustAliases} from './kart-exhaust.mjs'
import {stockAliases,hasStockSmoke,addStockSmoke} from './stock-smoke.mjs'

process.chdir(import.meta.dirname)
const collection = 'moonglaze_court', collectionTitle = 'Moonglaze Court', version = [1, 0, 0]
const uuid = seed => createHash('sha256').update('modelling.moonglaze.' + seed).digest('hex').slice(0, 32)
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

function visibleBounds(bones, clips, kart) {
 const points = vertices(bones)
 if (kart) {
  const byKey = Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip]))
  for (const combo of layerCombos(byKey)) {
   const {low, high} = bounds(vertices(bones, compose(combo.map(([key, t]) => poseAt(bones, byKey[key], t)))))
   points.push(low, high)
  }
 }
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
 ziggurat_maw: ['#e6d8cc', '#222e84'], tassel_crane: ['#f3e7da', '#3649b6'], ribbon_koi: ['#2a3a9c', '#b4d4fe'],
 glaze_darter: ['#6c90fc', '#101a54'], lotus_oracle: ['#18246c', '#74ecfe'], lilypad_toad: ['#e6d8cc', '#5c8e4a'],
 kiln_hatchling: ['#d6c8c2', '#4a62d8'], scroll_snail: ['#2a3a9c', '#f3e7da'],
 gate_lion: ['#e6d8cc', '#3cccf8'], mortar_hare: ['#fffaf0', '#4468ee'],
 lotus_pekingese: ['#f3e7da', '#94b4fe'], temple_chow: ['#e6d8cc', '#18246c'], moon_moth: ['#b4d4fe', '#3cccf8'],
 pool_terrapin: ['#2a3a9c', '#fffaf0'], glaze_peacock: ['#222e84', '#74ecfe'], moon_fox: ['#d6c8c2', '#a8f8ff'],
 vase_hopper: ['#fffaf0', '#2a3a9c'], pearl_otter: ['#a99a9f', '#dcfeff'], lotus_deer: ['#e6d8cc', '#2c66bc'],
 frill_axolotl: ['#f3e7da', '#6c90fc'],
 topknot_shih_tzu: ['#f3e7da', '#3649b6'], moon_saluki: ['#e6d8cc', '#a8f8ff'], chime_pug: ['#d6c8c2', '#18246c'],
 tile_pangolin: ['#2a3a9c', '#e6d8cc'], qilin_foal: ['#fffaf0', '#4468ee'], cobalt_magpie: ['#101a54', '#fffaf0'],
 lotus_swan: ['#fffaf0', '#94b4fe'], lantern_bat: ['#c2b3b3', '#74ecfe'], porcelain_panda: ['#fffaf0', '#222e84'],
 beckon_cat: ['#f3e7da', '#3cccf8'],
 censer_rotor: ['#fffaf0', '#dcaa48'], moon_gimbal: ['#dcaa48', '#74ecfe'], paddle_sampan: ['#2a3a9c', '#dcaa48'],
 teapot_buggy: ['#222e84', '#f3e7da'], bell_hopper: ['#e6d8cc', '#b88232'], pagoda_strider: ['#3649b6', '#fff0b0'],
 lotus_roadster: ['#2a3a9c', '#fffaf0'], teacup_racer: ['#fffaf0', '#dcaa48'], lantern_hotrod: ['#18246c', '#74ecfe'],
 crescent_cycle: ['#f3e7da', '#3649b6']
}
function entityFiles(p, clips, files) {
 if (p.kart) return kartFiles(p, clips, files)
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
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.court_fade / ' + dimInterval + '))]']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.court_fade = 0.0;'],
   pre_animation: ['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;', 'v.court_fade = (' + dying + ') ? math.min(2.0, v.court_fade + q.delta_time) : 0.0;'],
   animate: ['state']
  },
  ...(hasStockSmoke(p) ? {particle_effects:stockAliases} : {}),
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (key, time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
 // Fatal damage starts the death clip instead of the vanilla flop; the body ignores damage until it despawns.
 const isDying = value => ({test: 'bool_property', domain: 'modelling:dying', ...(value ? {} : {operator: '!='}), value: true})
 const lastStand = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, isDying(false)]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: isDying(true)}, deals_damage: 'no'}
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
   'modelling:fading': {
    ...timer('death', length('death') + .5, 'modelling:remove'),
    'minecraft:movement': {value: 0}, 'minecraft:body_rotation_blocked': {}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:damage_sensor': {triggers: lastStand},
   'minecraft:movement': {value: p.role === 'Boss' ? .14 : .17}, 'minecraft:movement.basic': {},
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
// Karts: a rideable body with one controlling seat. The state controller picks the base clip
// (idle, drive, reverse, airborne, land, actions); the driving layers always play on top.
function kartFiles(p, clips, files) {
 const {id, health, collision, kart} = p, type = 'modelling:' + id
 const controller = 'controller.animation.modelling.' + id, render = 'controller.render.modelling.' + id
 const action = "q.property('modelling:action')"
 const dying = "!q.is_alive || q.property('modelling:dying')"
 const keys = Object.keys(actions)
 const locked = keys.map((key, i) => actions[key].locked ? action + ' == ' + (i + 1) : null).filter(Boolean).join(' || ')
 const textures = {
  default: 'textures/entity/' + id,
  ...Object.fromEntries(Array.from({length: dimSteps}, (_, i) => ['dim' + (i + 1), 'textures/entity/' + id + '_dim' + (i + 1)]))
 }
 const urgent = [{death: dying}, ...keys.map((key, i) => ({[key]: action + ' == ' + (i + 1)}))]
 const hurt = {hit: 'v.hurt'}, air = {airborne: 'v.kart_air > 0.25'}
 const blend = {blend_transition: .2, blend_via_shortest_path: true}
 const driving = {drive: 'v.kart_speed > 0.4', reverse: 'v.kart_speed < -0.4'}
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {[controller]: {
  initial_state: 'idle',
  states: {
   idle: {animations: ['idle'], ...blend, transitions: [...urgent, hurt, air, {drive: driving.drive}, {reverse: driving.reverse}, {showoff: 'math.mod(q.life_time, 12) > 11.8 && !q.has_rider'}]},
   drive: {animations: ['drive'], ...blend, transitions: [...urgent, hurt, air, {idle: 'math.abs(v.kart_speed) < 0.2'}, {reverse: driving.reverse}]},
   reverse: {animations: ['reverse'], ...blend, transitions: [...urgent, hurt, air, {idle: 'math.abs(v.kart_speed) < 0.2'}, {drive: driving.drive}]},
   airborne: {animations: ['airborne'], ...blend, transitions: [...urgent, {land: 'q.is_on_ground'}]},
   land: {animations: ['land'], blend_transition: .08, blend_via_shortest_path: true, transitions: [...urgent, hurt, air, {idle: 'q.all_animations_finished'}]},
   showoff: {animations: ['showoff'], ...blend, transitions: [...urgent, hurt, {drive: driving.drive}, {reverse: driving.reverse}, {idle: 'q.all_animations_finished'}]},
   ...Object.fromEntries(keys.map(key => [key, {animations: [key], ...blend, transitions: [urgent[0], {idle: action + ' == 0'}]}])),
   hit: {animations: ['hit'], blend_transition: .1, blend_via_shortest_path: true, transitions: [...urgent, {idle: 'q.all_animations_finished'}]},
   death: {animations: ['death'], blend_transition: .2, blend_via_shortest_path: true}
  }
 }}}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.court_fade / ' + dimInterval + '))]']
 }}}
 // Facing is (-sin yaw, cos yaw); a positive yaw step turns the kart to its right.
 const ease = rate => 'math.min(1, v.kart_dt * ' + rate + ')'
 const pre = [
  'v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
  'v.court_fade = (' + dying + ') ? math.min(2.0, v.court_fade + q.delta_time) : 0.0;',
  'v.kart_dt = math.clamp(q.delta_time, 0, 0.1);',
  'v.kart_dir = -math.sin(q.body_y_rotation) * q.movement_direction(0) + math.cos(q.body_y_rotation) * q.movement_direction(2);',
  'v.kart_speed = q.ground_speed * (v.kart_dir < -0.3 ? -1 : 1);',
  'v.kart_roll = v.kart_roll + v.kart_speed * v.kart_dt / ' + rollDistance(p) + '; v.kart_roll = v.kart_roll - math.floor(v.kart_roll);',
  'v.kart_step = math.mod(q.body_y_rotation - (v.kart_yaw ?? q.body_y_rotation) + 540, 360) - 180; v.kart_yaw = q.body_y_rotation;',
  'v.kart_turn = (q.ground_speed > 0.3) ? v.kart_step / math.max(v.kart_dt, 0.01) : 0;',
  'v.kart_locked = (' + dying + ') || ' + locked + ';',
  "v.kart_steer = math.lerp(v.kart_steer, v.kart_locked ? 0 : math.clamp(v.kart_turn / 90, -1, 1), " + ease(8) + ');',
  'v.kart_lean = math.lerp(v.kart_lean, v.kart_locked ? 0 : math.clamp((q.ground_speed - (v.kart_last ?? 0)) / math.max(v.kart_dt, 0.01) / 8, -1, 1), ' + ease(4) + '); v.kart_last = q.ground_speed;',
  'v.kart_air = q.is_on_ground ? 0 : v.kart_air + v.kart_dt;',
  'v.drifting = !v.kart_locked && q.ground_speed > 3.5 && math.abs(v.kart_turn) > (v.drifting ? 30 : 75);',
  'v.drift_dir = v.drifting ? (v.drift_dir != 0 ? v.drift_dir : (v.kart_turn > 0 ? 1 : -1)) : 0;',
  'v.drift_left = math.lerp(v.drift_left, v.drift_dir < 0 ? 1 : 0, ' + ease(5) + '); v.drift_right = math.lerp(v.drift_right, v.drift_dir > 0 ? 1 : 0, ' + ease(5) + ');',
  'v.drift_time = v.drifting ? v.drift_time + v.kart_dt : (v.drift_left + v.drift_right > 0.05 ? v.drift_time : 0);'
 ]
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  particle_effects: {...thrustAliases,...stockAliases},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.court_fade = 0.0; v.kart_roll = 0.0; v.kart_steer = 0.0; v.kart_lean = 0.0; v.kart_air = 0.0; v.drifting = 0.0; v.drift_dir = 0.0; v.drift_left = 0.0; v.drift_right = 0.0; v.drift_time = 0.0;'],
   pre_animation: pre,
   animate: ['state', ...Object.entries(layers).map(([key, {weight}]) => weight ? {[key]: weight} : key)]
  },
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const groups = keys.map(key => 'modelling:' + key)
 const isDying = value => ({test: 'bool_property', domain: 'modelling:dying', ...(value ? {} : {operator: '!='}), value: true})
 const lastStand = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, isDying(false)]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: isDying(true)}, deals_damage: 'no'}
 ]
 const [x, y, z] = kart.seat
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {
    'modelling:dying': {type: 'bool', default: false, client_sync: true},
    'modelling:action': {type: 'int', range: [0, keys.length], default: 0, client_sync: true}
   }
  },
  component_groups: {
   ...Object.fromEntries(keys.map(key => ['modelling:' + key, {
    ...timer(actions[key].length, 'modelling:reset'),
    ...(actions[key].speed === null ? {} : {'minecraft:movement': {value: actions[key].speed}})
   }])),
   'modelling:fading': {
    ...timer(clips['animation.modelling.' + id + '.death'].animation_length + .5, 'modelling:remove'),
    'minecraft:movement': {value: 0}, 'minecraft:body_rotation_blocked': {}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:type_family': {family: ['kart', 'inanimate']},
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:damage_sensor': {triggers: lastStand},
   'minecraft:movement': {value: driveSpeed}, 'minecraft:movement.basic': {},
   'minecraft:jump.static': {}, 'minecraft:input_ground_controlled': {}, 'minecraft:is_tamed': {},
   'minecraft:rideable': {
    seat_count: 1, controlling_seat: 0, crouching_skip_interact: true, family_types: ['player'],
    interact_text: 'action.interact.ride.horse',
    // Bedrock seats count +Z forward; the model's front is -Z.
    seats: [{position: [-x / 16, y / 16, -z / 16]}]
   },
   'minecraft:pushable': {is_pushable: true, is_pushable_by_piston: true}
  },
  events: {
   ...Object.fromEntries(keys.map((key, i) => ['modelling:' + key, {
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}},
   'modelling:death': {remove: {component_groups: groups}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
function blockFiles({id, light, solid, pick, full, turn}, files) {
 // A turning block faces the player, so its thin side runs across their view.
 const facing = turn ? {
  traits: {'minecraft:placement_direction': {enabled_states: ['minecraft:cardinal_direction']}},
  permutations: [['north', 0], ['south', 180], ['east', 270], ['west', 90]].map(([side, angle]) => ({
   condition: "q.block_state('minecraft:cardinal_direction') == '" + side + "'",
   components: {'minecraft:transformation': {rotation: [0, angle, 0]}}
  }))
 } : {}
 files['BP/blocks/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:block': {
  description: {identifier: 'modelling:' + id, menu_category: {category: id === 'moon_lotus' ? 'nature' : 'construction'}, ...(facing.traits ? {traits: facing.traits} : {})},
  components: {
   'minecraft:geometry': 'geometry.modelling.' + id,
   'minecraft:material_instances': {'*': {texture: 'modelling_' + id, render_method: 'opaque'}},
   'minecraft:light_emission': light, 'minecraft:light_dampening': full ? 15 : 0,
   'minecraft:selection_box': pick ?? solid, 'minecraft:collision_box': solid,
   'minecraft:destructible_by_mining': {seconds_to_destroy: 1}
  },
  ...(facing.permutations ? {permutations: facing.permutations} : {})
 }}
}

const combined = {}
for (const p of products) {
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
 const view = mob ? visibleBounds(bones, clips, p.kart) : {}
 files['RP/models/' + kind + '/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height, ...view}, bones
 }]}
 files['RP/textures/' + kind + '/' + id + '.png'] = mob ? emissive(image) : png
 if (mob) {
  for (let i = 1; i <= dimSteps; i++) files['RP/textures/entity/' + id + '_dim' + i + '.png'] = emissive(image, i / dimSteps)
  files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: clips}
  entityFiles(p, clips, files)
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
// Items keep a 16 px inventory icon and are held as a modeled attachable.
const hand = side => Object.fromEntries(['position', 'rotation'].map(key => [key,
 side.first[key].map((v, i) => 'c.is_first_person ? ' + v + ' : ' + side.third[key][i])]))
for (const item of items) {
 const {id, title, category, components, bones, hold} = item, files = {}, image = icon(item)
 const geometry = 'geometry.modelling.' + id, pose = 'animation.modelling.' + id + '.hold'
 separateFaces(id, bones)
 const texture = paint(item), {width, height} = texture, png = PNG.sync.write(texture)
 const tree = editorTree(item)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 const {low, high} = bounds(vertices(bones))
 const reach = Math.max(...low.map(Math.abs), ...high.map(Math.abs))
 const exported = bones.map(({cubes, ...bone}) => bone.name === 'grip_root'
  ? {...bone, binding: 'q.item_slot_to_bone_name(c.item_slot)'} : {...bone, cubes})
 files['BP/items/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:item': {
  description: {identifier: 'modelling:' + id, menu_category: {category}},
  components: {'minecraft:icon': 'modelling_' + id, 'minecraft:display_name': {value: 'item.modelling:' + id + '.name'}, ...components}
 }}
 files['RP/textures/items/' + id + '.png'] = PNG.sync.write(image)
 files['RP/models/entity/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: geometry, texture_width: width, texture_height: height,
   visible_bounds_width: Math.ceil(reach / 8) + 1, visible_bounds_height: Math.ceil(reach / 8) + 1, visible_bounds_offset: [0, 0, 0]},
  bones: exported
 }]}
 files['RP/textures/entity/' + id + '.png'] = png
 files['RP/animations/' + id + '.animation.json'] = {format_version: '1.10.0', animations: {[pose]: {loop: true, bones: {grip_root: hand(hold)}}}}
 files['RP/attachables/' + id + '.json'] = {format_version: '1.10.0', 'minecraft:attachable': {description: {
  identifier: 'modelling:' + id,
  materials: {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'},
  textures: {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'},
  geometry: {default: geometry},
  render_controllers: ['controller.render.item_default'],
  animations: {hold: pose},
  scripts: {animate: ['hold']}
 }}}
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: 'bedrock', box_uv: true},
  name: id, model_identifier: 'modelling.' + id, visible_box: [2, 2, 0],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations: []
 }))
 const preview = id + '/previews/' + id + '-icon.png', large = enlarge(image)
 // Compare pixels so a re-encoded preview is left alone.
 if (!fs.existsSync(preview) || !PNG.sync.read(fs.readFileSync(preview)).data.equals(large.data)) write(preview, PNG.sync.write(large))
 Object.assign(combined, files)
 bundle(id, title, files, [{...item, item: true}])
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes', 'held item')
}
bundle(collection, collectionTitle, combined, [...products, ...items.map(p => ({...p, item: true}))])
