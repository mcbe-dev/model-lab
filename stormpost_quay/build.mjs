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
import {kartFiles} from './kart-files.mjs'
import {installThrust,stripMesh} from './kart-thrust.mjs'
import {items, itemFiles, icon, enlarge, heldModels, holdClip, grip} from './items.mjs'

process.chdir(import.meta.dirname)
const collection = 'stormpost_quay', collectionTitle = 'Stormpost Quay', version = [1, 0, 0]
const uuid = seed => createHash('sha256').update('modelling.stormpost.' + seed).digest('hex').slice(0, 32)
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

function editorTree({id, bones}, groups = {}) {
 const elements = [], outliner = []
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
  animators: Object.fromEntries(Object.entries(clip.bones).map(([bone, channels]) => [uuid(id + bone), {
   name: bone, type: 'bone',
   keyframes: Object.entries(channels).flatMap(([channel, track]) => Object.entries(track).map(([time, [x, y, z]]) => ({
    channel, time: Number(time), uuid: uuid(name + bone + channel + time), interpolation: 'linear',
    data_points: [{x: String(x), y: String(y), z: String(z)}]
   })))
  }]))
 }))
}

function visibleBounds(bones, clips) {
 const points = vertices(bones)
 for (const clip of Object.values(clips).filter(c => !JSON.stringify(c.bones).includes('"v.'))) for (let i = 0; i <= 20; i++) {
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
 dirigible_whale: ['#b82e2e', '#ece0cb'], courier_stork: ['#ece0cb', '#29596f'], thunder_ram: ['#cecde0', '#fcc01c'],
 copilot_corgi: ['#e48a34', '#ece0cb'], postbox_strider: ['#b82e2e', '#1f475e'], parcel_mouse: ['#dad3d1', '#ee9ca3'],
 letter_wren: ['#5c3927', '#c93a35'], tempest_ray: ['#29596f', '#eeb02e'],
 balloon_octopus: ['#c93a35', '#ece0cb'], beacon_tortoise: ['#34697f', '#ffdc44'], dynamo_beetle: ['#b82e2e', '#352b3f'],
 mailbag_basset: ['#e48a34', '#b82e2e'], cloud_samoyed: ['#eae5e0', '#c93a35'], homing_pigeon: ['#6e7789', '#467d36'],
 stamp_frog: ['#67983a', '#ece0cb'], anchor_crab: ['#b82e2e', '#eeb02e'], zeppelin_jelly: ['#aa84bc', '#eeb02e'],
 harbor_otter: ['#6d4428', '#1f475e'], tally_raccoon: ['#6e7789', '#15111b'], rotor_dragonfly: ['#1f475e', '#acd0f6'],
 semaphore_fox: ['#e48a34', '#fcc01c'],
 parcel_pug: ['#c0a075', '#15111b'], buoy_newfie: ['#eae5e0', '#15111b'], weather_puffin: ['#15111b', '#e48a34'],
 pouch_kangaroo: ['#845733', '#1f475e'], telegraph_mole: ['#5c3927', '#ee9ca3'], buoy_seal: ['#8893a5', '#c93a35'],
 courier_goose: ['#f8f5f0', '#f2b22a'], glider_squirrel: ['#6e7789', '#ece0cb'], blimp_puffer: ['#f2b22a', '#1f475e'],
 inkquill_hedgehog: ['#55331f', '#ece0cb'],
 pillar_copter: ['#b82e2e', '#ffdc44'], franking_trike: ['#1f475e', '#ece0cb'], gauge_buoy: ['#c93a35', '#eeb02e'],
 telegraph_stilts: ['#29596f', '#f7c944'], airmail_glider: ['#ece0cb', '#b82e2e'], dynamo_monowheel: ['#18334a', '#fcc01c'],
 mail_kart: ['#b82e2e', '#eeb02e'], parcel_hauler: ['#1f475e', '#ece0cb'], telegraph_roadster: ['#ece0cb', '#c93a35'], dispatch_bike: ['#c93a35', '#1f475e']
}
function entityFiles(p, clips, files) {
 if (p.kart) return kartFiles(p, clips, files, eggs[p.id])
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
 const moving = 'q.ground_speed > 0.08', done = 'q.all_animations_finished'
 const resume = {[move]: done + ' && ' + moving}
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {[controller]: {
  initial_state: 'idle',
  states: {
   idle: {animations: ['idle'], blend_transition: .2, blend_via_shortest_path: true, transitions: [...urgent, hurt, {[move]: 'q.ground_speed > 0.08'}, {[idleAction]: 'math.mod(q.life_time, 12) > 11.8'}]},
   [move]: {animations: [move], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, {idle: 'q.ground_speed < 0.03'}]},
   [idleAction]: {animations: [idleAction], blend_transition: .15, blend_via_shortest_path: true, transitions: [...urgent, hurt, resume, {idle: done}]},
   ...Object.fromEntries(commands.map(key => [key, {animations: [key], blend_transition: .15, blend_via_shortest_path: true, transitions: [urgent[0], {[move]: action + ' == 0 && ' + moving}, {idle: action + ' == 0'}]}])),
   hit: {animations: ['hit'], blend_transition: .1, blend_via_shortest_path: true, transitions: [...urgent, resume, {idle: done}]},
   death: {animations: ['death']}
  }
 }}}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.post_fade / ' + dimInterval + '))]']
 }}}
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: ['v.post_fade = 0.0;'],
   pre_animation: ['v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;', 'v.post_fade = (' + dying + ') ? math.min(2.0, v.post_fade + q.delta_time) : 0.0;'],
   animate: ['state']
  },
  render_controllers: [render],
  spawn_egg: {base_color: eggs[id][0], overlay_color: eggs[id][1]}
 }}}
 const timer = (key, time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
 // A fatal hit starts the scripted death instead of the vanilla one, so the body
 // never tips onto its side and the whole clip plays before the despawn timer.
 const doomed = {test: 'bool_property', domain: 'modelling:dying', value: true}
 const guard = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, {...doomed, operator: '!='}]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: doomed}, deals_damage: 'no'}
 ]
 const living = {
  'minecraft:behavior.random_stroll': {priority: 3, speed_multiplier: 1},
  'minecraft:behavior.random_look_around': {priority: 5}
 }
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
   'modelling:alive': living,
   'modelling:fading': {...timer('death', length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0}, 'minecraft:body_rotation_blocked': {}},
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:movement': {value: p.role === 'Boss' ? .14 : .17}, 'minecraft:movement.basic': {},
   'minecraft:navigation.walk': {avoid_water: true}, 'minecraft:jump.static': {},
   'minecraft:damage_sensor': {triggers: guard},
   'minecraft:pushable': {is_pushable: p.role !== 'Boss', is_pushable_by_piston: p.role !== 'Boss'},
   ...(p.role === 'Boss' ? {'minecraft:knockback_resistance': {value: 1}} : {})
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:alive']}},
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   ...(commands.length ? {'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}}} : {}),
   'modelling:death': {remove: {component_groups: [...groups, 'modelling:alive']}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
const headings = {north: 0, west: 90, south: 180, east: -90}
const traits = {'minecraft:placement_direction': {enabled_states: ['minecraft:cardinal_direction']}}
const permutations = Object.entries(headings).map(([heading, angle]) => ({
 condition: "q.block_state('minecraft:cardinal_direction') == '" + heading + "'",
 components: {'minecraft:transformation': {rotation: [0, angle, 0]}}
}))
function blockFiles({id, light, solid, turns, full}, files) {
 files['BP/blocks/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:block': {
  description: {identifier: 'modelling:' + id, menu_category: {category: 'construction'}, ...(turns ? {traits} : {})},
  components: {
   'minecraft:geometry': 'geometry.modelling.' + id,
   'minecraft:material_instances': {'*': {texture: 'modelling_' + id, render_method: 'opaque'}},
   'minecraft:light_emission': light, 'minecraft:light_dampening': full ? 15 : 0,
   'minecraft:selection_box': solid, 'minecraft:collision_box': solid,
   'minecraft:destructible_by_mining': {seconds_to_destroy: 1}
  },
  ...(turns ? {permutations} : {})
 }}
}

const combined = {}
for (const p of products) {
 const {id, title, mob, bones} = p, kind = mob ? 'entity' : 'blocks', files = {}
 separateFaces(id, bones, {block: !mob})
 const image = paint(p), {width, height} = image, png = PNG.sync.write(image)
 const groups = {}, tree = editorTree(p, groups)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 const clips = mob ? animate(id) : {}
 const known = new Set(bones.map(b => b.name))
 for (const [name, clip] of Object.entries(clips)) for (const bone of Object.keys(clip.bones)) if (!known.has(bone)) throw Error(name + ' moves unknown bone ' + bone)
 const animations = editorClips(id, clips)
 const editor = {...tree, animations}
 if(p.kart)stripMesh(p,editor,groups,/^(flame|smoke|spark)_/)
 const view = mob ? visibleBounds(bones, clips) : {}
 files['RP/models/' + kind + '/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: 'geometry.modelling.' + id, texture_width: width, texture_height: height, ...view}, bones
 }]}
 files['RP/textures/' + kind + '/' + id + '.png'] = mob ? PNG.sync.write(emissive(image)) : png
 if (mob) {
  for (let i = 1; i <= dimSteps; i++) files['RP/textures/entity/' + id + '_dim' + i + '.png'] = PNG.sync.write(emissive(image, i / dimSteps))
  files['RP/animations/' + id + '.animation.json'] = {format_version: '1.8.0', animations: clips}
  entityFiles(p, clips, files)
  if(p.kart){
   const client=files['RP/entity/'+id+'.entity.json']['minecraft:client_entity'].description
   installThrust({p,files,clips,editor,groups,uuid,client})
  }
 } else blockFiles(p, files)
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: mob ? 'bedrock' : 'bedrock_block', box_uv: true},
  name: id, model_identifier: 'modelling.' + id,
  visible_box: mob ? [view.visible_bounds_width, view.visible_bounds_height, view.visible_bounds_offset[1]] : [2, 2, 1],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations
 }))
 Object.assign(combined, files)
 bundle(id, title, files, [p])
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes', bones.length, 'bones')
}
const held = heldModels()
for (const item of items) {
 const {id} = item, model = held.find(p => p.id === id), {bones} = model
 const files = itemFiles(item)
 separateFaces(id, bones)
 const image = paint(model), {width, height} = image, png = PNG.sync.write(image)
 const tree = editorTree(model)
 for (const cube of bones.flatMap(b => b.cubes)) delete cube.paint
 bones[0].binding = grip
 const geometry = 'geometry.modelling.' + id
 files['RP/models/entity/' + id + '.geo.json'] = {format_version: '1.16.0', 'minecraft:geometry': [{
  description: {identifier: geometry, texture_width: width, texture_height: height, visible_bounds_width: 2, visible_bounds_height: 2, visible_bounds_offset: [0, .5, 0]}, bones
 }]}
 files['RP/textures/entity/' + id + '.png'] = png
 const clips = holdClip(item)
 files['RP/animations/' + id + '.animation.json'] = {format_version: '1.10.0', animations: clips}
 files['RP/attachables/' + id + '.json'] = {format_version: '1.10.0', 'minecraft:attachable': {description: {
  identifier: 'modelling:' + id,
  materials: {default: 'entity_alphatest', enchanted: 'entity_alphatest_glint'},
  textures: {default: 'textures/entity/' + id, enchanted: 'textures/misc/enchanted_item_glint'},
  geometry: {default: geometry},
  render_controllers: ['controller.render.item_default'],
  animations: {hold: Object.keys(clips)[0]},
  scripts: {animate: ['hold']}
 }}}
 write(id + '/' + id + '.bbmodel', encode({
  meta: {format_version: '4.10', model_format: 'bedrock', box_uv: true},
  name: id, model_identifier: 'modelling.' + id, visible_box: [2, 2, .5],
  resolution: {width, height}, ...tree,
  textures: [{name: id + '.png', id: '0', uuid: uuid(id + 'texture'), mode: 'bitmap', source: 'data:image/png;base64,' + png.toString('base64')}],
  animations: []
 }))
 Object.assign(combined, files)
 bundle(id, item.title, files, [{...item, item: true}])
 write(id + '/previews/' + id + '-icon.png', PNG.sync.write(enlarge(icon(item), 16)))
 console.log(id, width + 'x' + height, tree.elements.length, 'cubes, held item')
}
bundle(collection, collectionTitle, combined, [...products, ...items.map(item => ({...item, item: true}))])
