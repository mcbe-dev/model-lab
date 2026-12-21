// Behavior, client entity, controller and render controller for the race karts.
// A player rides the seat and drives with ground input. Steering, throttle and the
// wheel spin come from the entity's own motion; drift stages and the commanded
// clips come from entity events, so a race script can drive them.
import {dimSteps, dimInterval} from './paint.mjs'
import {kartTriggers, kartLayers, wheelBones, kartWheelSizes, isBike} from './karts.mjs'

const movement = {boost: .45, nitro: .6, item: null}
export function kartFiles(p, clips, files, egg) {
 const {id, health, collision, seat} = p, type = 'modelling:' + id
 const controller = 'controller.animation.modelling.' + id, render = 'controller.render.modelling.' + id
 const commands = kartTriggers(id), layers = kartLayers(id)
 const action = "q.property('modelling:action')", drift = "q.property('modelling:drift')"
 const dying = "!q.is_alive || q.property('modelling:dying')"
 const is = key => action + ' == ' + (commands.indexOf(key) + 1)
 const textures = {
  default: 'textures/entity/' + id,
  ...Object.fromEntries(Array.from({length: dimSteps}, (_, i) => ['dim' + (i + 1), 'textures/entity/' + id + '_dim' + (i + 1)]))
 }
 const urgent = [{death: dying}, ...commands.map(key => ({[key]: is(key)}))]
 const hurt = {hit: 'v.hurt'}, air = {air: 'v.air > 0.25'}
 const moving = 'q.ground_speed > 0.08', stopped = 'q.ground_speed < 0.03'
 const landDone = 'q.all_animations_finished', actionDone = action + ' == 0'
 const resume = done => [{reverse: done + ' && ' + moving + ' && v.back'}, {drive: done + ' && ' + moving}, {idle: done}]
 const state = (animations, transitions, blend = .15) => ({animations, blend_transition: blend, blend_via_shortest_path: true, transitions})
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {[controller]: {
  initial_state: 'idle',
  states: {
   idle: state(['idle'], [...urgent, hurt, air, {reverse: moving + ' && v.back'}, {drive: moving}], .3),
   drive: state(['drive'], [...urgent, hurt, air, {reverse: 'v.back'}, {idle: stopped}], .25),
   reverse: state(['reverse'], [...urgent, hurt, air, {drive: '!v.back && ' + moving}, {idle: stopped}], .25),
   air: state(['air'], [...urgent, hurt, {land: 'q.is_on_ground'}], .2),
   land: state(['land'], [...urgent, hurt, ...resume(landDone)], .1),
   ...Object.fromEntries(commands.map(key => [key, state([key], [urgent[0], ...resume(actionDone)], key === 'nitro' ? .2 : .15)])),
   hit: state(['hit'], [...urgent, ...resume(landDone)], .1),
   death: {animations: ['death']}
  }
 }}}

 const states=files['RP/animation_controllers/' + id + '.json'].animation_controllers[controller].states
 states.boost.on_entry=['v.boost_started = q.life_time;']
 states.boost.transitions.splice(1, 0, {nitro: is('nitro')})
 states.boost.on_exit=['v.nitro_offset = ' + is('nitro') + ' && q.life_time - v.boost_started >= 0.32 && q.life_time - v.boost_started <= 1.184 ? 0.32 : 0.0;']
 states.nitro.on_exit=['v.nitro_offset = 0.0;']
 clips['animation.modelling.' + id + '.nitro'].anim_time_update='math.max(q.anim_time + q.delta_time, v.nitro_offset)'

 // Drift smoke and spark stages show only while they are in use.
 const names = p.bones.map(b => b.name), only = (pattern, test) => names.filter(n => pattern.test(n)).map(n => ({[n]: test}))
 const smoke = ['v.drift_l + v.drift_r > 0.1', is('finish'), ...isBike(id) ? [is('showoff')] : []].join(' || ')
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.post_fade / ' + dimInterval + '))]'],
  part_visibility: [
   {'*': true},
   ...only(/^smoke_/, smoke),
   ...only(/^spark_blue_/, 'math.abs(' + drift + ') == 2'),
   ...only(/^spark_gold_/, 'math.abs(' + drift + ') == 3')
  ]
 }}}

 const ease = (name, goal, rate) => `v.${name} = v.${name} + (${goal} - v.${name}) * math.min(1.0, q.delta_time * ${rate});`
 const sizes = kartWheelSizes(id)
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller},
  scripts: {
   initialize: [
    'v.post_fade = 0.0; v.nitro_offset = 0.0; v.steer = 0.0; v.throttle = 0.0; v.drift_l = 0.0; v.drift_r = 0.0; v.air = 0.0; v.speed = 0.0; v.yaw = q.body_y_rotation;',
    wheelBones(id).map(name => 'v.' + name + ' = 0.0;').join(' ')
   ],
   pre_animation: [
    'v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
    'v.post_fade = (' + dying + ') ? math.min(2.0, v.post_fade + q.delta_time) : 0.0;',
    // Moving against the facing direction means reversing.
    'v.back = q.ground_speed > 0.08 && (q.movement_direction(0) * -math.sin(q.body_y_rotation) + q.movement_direction(2) * math.cos(q.body_y_rotation)) < -0.3;',
    // Each tyre turns by the distance travelled over its own circumference.
    wheelBones(id).map(name => `v.${name} = math.mod(v.${name} + q.delta_time * q.ground_speed * (v.back ? -1 : 1) * ${+(360 / (Math.PI * sizes[name] / 16)).toFixed(3)}, 360);`).join(' '),
    // Steering follows the turn rate, throttle follows the change of speed.
    'v.turn = math.mod(q.body_y_rotation - v.yaw + 540, 360) - 180; v.yaw = q.body_y_rotation;',
    ease('steer', 'math.clamp(v.turn / math.max(q.delta_time, 0.01) / 120, -1, 1) * (q.ground_speed > 0.3)', 6),
    'v.accel = (q.ground_speed - v.speed) / math.max(q.delta_time, 0.01); v.speed = q.ground_speed;',
    ease('throttle', 'math.clamp(v.accel / 6, -1, 1)', 4),
    ease('drift_l', '(' + drift + ' < 0)', 5) + ' ' + ease('drift_r', '(' + drift + ' > 0)', 5),
    'v.air = q.is_on_ground ? 0.0 : v.air + q.delta_time;'
   ],
   animate: ['state', ...layers.map(key => key === 'drift_left' ? {drift_left: 'v.drift_l'} : key === 'drift_right' ? {drift_right: 'v.drift_r'} : key)]
  },
  render_controllers: [render],
  spawn_egg: {base_color: egg[0], overlay_color: egg[1]}
 }}}

 const timer = (time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
 const doomed = {test: 'bool_property', domain: 'modelling:dying', value: true}
 const guard = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, {...doomed, operator: '!='}]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: doomed}, deals_damage: 'no'}
 ]
 const stage = "q.property('modelling:drift')"
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {
    'modelling:dying': {type: 'bool', default: false, client_sync: true},
    'modelling:action': {type: 'int', range: [0, commands.length], default: 0, client_sync: true},
    'modelling:drift': {type: 'int', range: [-3, 3], default: 0, client_sync: true}
   }
  },
  component_groups: {
   ...Object.fromEntries(commands.map(key => ['modelling:' + key, {
    ...timer(length(key), 'modelling:reset'),
    ...movement[key] === null ? {} : {'minecraft:movement': {value: movement[key] ?? 0}}
   }])),
   'modelling:alive': {
    'minecraft:rideable': {seat_count: 1, family_types: ['player'], interact_text: 'action.interact.ride.horse', pull_in_entities: false, seats: {position: seat}},
    'minecraft:input_ground_controlled': {}
   },
   'modelling:fading': {...timer(length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0}, 'minecraft:body_rotation_blocked': {}},
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:movement': {value: .3}, 'minecraft:movement.basic': {}, 'minecraft:jump.static': {},
   'minecraft:damage_sensor': {triggers: guard},
   'minecraft:pushable': {is_pushable: true, is_pushable_by_piston: true}
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:alive']}},
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }])),
   'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}},
   'modelling:drift_left': {set_property: {'modelling:drift': -1}},
   'modelling:drift_right': {set_property: {'modelling:drift': 1}},
   'modelling:drift_charge': {set_property: {'modelling:drift': `${stage} > 0 ? math.min(3, ${stage} + 1) : (${stage} < 0 ? math.max(-3, ${stage} - 1) : 0)`}},
   'modelling:drift_end': {set_property: {'modelling:drift': 0}},
   'modelling:death': {remove: {component_groups: [...groups, 'modelling:alive']}, add: {component_groups: ['modelling:fading']}, set_property: {'modelling:dying': true, 'modelling:drift': 0}},
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
