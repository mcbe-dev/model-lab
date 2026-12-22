import {kartClips, steadyActions} from './kart-motion.mjs'

// Game files for a rideable kart. The main controller plays one base state or action at a
// time. A second controller blends the drift layer in and out, and the client entity adds
// the steering, acceleration and wheel layers with weights it smooths every frame.
const ease = rate => 'math.min(1.0, q.delta_time * ' + rate + ')'
const speeds = {boost: .5, nitro: .7, slip: .12}
const stops = ['start', 'spin', 'bump', 'launch', 'respawn', 'finish']

export function kartFiles(p, clips, files, {dimSteps, dimInterval, egg}) {
 const {id, health, collision, kart, bones} = p, type = 'modelling:' + id
 const controller = 'controller.animation.modelling.' + id, layer = controller + '.drift', render = 'controller.render.modelling.' + id
 const commands = kartClips.filter(c => c.trigger).map(c => c.key)
 const action = "q.property('modelling:action')", drift = "q.property('modelling:drift')"
 const dying = "!q.is_alive || q.property('modelling:dying')"
 const rear = bones.find(b => b.name.startsWith('wheel_rear'))
 const radius = Math.max(...rear.cubes.map(c => c.size[1])) / 2
 const circumference = +(2 * Math.PI * radius / 16).toFixed(3)
 const textures = {
  default: 'textures/entity/' + id,
  ...Object.fromEntries(Array.from({length: dimSteps}, (_, i) => ['dim' + (i + 1), 'textures/entity/' + id + '_dim' + (i + 1)]))
 }
 const urgent = [{death: dying}, ...commands.map((key, i) => ({[key]: action + ' == ' + (i + 1)}))]
 const hurt = {hit: 'v.hurt'}, airborne = {airborne: 'v.air > 0.25'}
 const state = (animations, transitions, blend = .15) => ({animations, blend_transition: blend, blend_via_shortest_path: true, transitions})
 const moving = 'q.ground_speed > 0.08'
 files['RP/animation_controllers/' + id + '.json'] = {format_version: '1.10.0', animation_controllers: {
  [controller]: {
   initial_state: 'idle',
   states: {
    idle: state(['idle'], [...urgent, hurt, airborne, {reverse: moving + ' && v.dir < -0.3'}, {drive: moving}, {showoff: 'math.mod(q.life_time, 12) > 11.8'}], .25),
    drive: state(['drive'], [...urgent, hurt, airborne, {reverse: 'v.dir < -0.3'}, {idle: 'q.ground_speed < 0.03'}], .25),
    reverse: state(['reverse'], [...urgent, hurt, airborne, {drive: 'v.dir > 0.3'}, {idle: 'q.ground_speed < 0.03'}], .25),
    airborne: state(['airborne'], [urgent[0], {land: 'q.is_on_ground'}], .1),
    land: state(['land'], [...urgent, hurt, {idle: 'q.all_animations_finished'}], .1),
    showoff: state(['showoff'], [...urgent, hurt, {drive: moving}, {idle: 'q.all_animations_finished'}]),
    ...Object.fromEntries(commands.map(key => [key, state([key], [urgent[0], {idle: action + ' == 0'}])])),
    hit: state(['hit'], [...urgent, {idle: 'q.all_animations_finished'}], .1),
    death: {animations: ['death']}
   }
  },
  [layer]: {
   initial_state: 'off',
   states: {
    off: state([], [{drift_left: drift + ' == 1 && v.steady > 0.5'}, {drift_right: drift + ' == 2 && v.steady > 0.5'}], .3),
    drift_left: state(['drift_left', 'drift_charge'], [{off: drift + ' != 1 || v.steady < 0.5'}], .3),
    drift_right: state(['drift_right', 'drift_charge'], [{off: drift + ' != 2 || v.steady < 0.5'}], .3)
   }
  }
 }}
 files['RP/render_controllers/' + id + '.json'] = {format_version: '1.8.0', render_controllers: {[render]: {
  geometry: 'Geometry.default', materials: [{'*': 'Material.default'}],
  arrays: {textures: {'Array.glow': Object.keys(textures).map(key => 'Texture.' + key)}},
  textures: ['Array.glow[math.min(' + dimSteps + '.0, math.floor(v.cinder_fade / ' + dimInterval + '))]']
 }}}
 const steady = '(' + action + ' == 0' + steadyActions.map(key => ' || ' + action + ' == ' + (commands.indexOf(key) + 1)).join('') + ')'
 const revving = Object.entries({start: 2.5, boost: 3, nitro: 4}).reduceRight((rest, [key, rate]) =>
  '(' + action + ' == ' + (commands.indexOf(key) + 1) + ' ? ' + rate.toFixed(1) + ' : ' + rest + ')', '1.0 + math.min(1.0, 4.0 * q.ground_speed)')
 files['RP/entity/' + id + '.entity.json'] = {format_version: '1.10.0', 'minecraft:client_entity': {description: {
  identifier: type, geometry: {default: 'geometry.modelling.' + id}, textures,
  materials: {default: 'entity_emissive_alpha'},
  animations: {...Object.fromEntries(Object.keys(clips).map(name => [name.split('.').at(-1), name])), state: controller, drift_layer: layer},
  scripts: {
   initialize: ['v.cinder_fade = 0.0; v.rate = 0.0; v.rev = 1.0; v.turn = 0.0; v.gain = 0.0; v.last = 0.0; v.air = 0.0; v.steady = 1.0; v.drift_lock = 0.0;'],
   pre_animation: [
    'v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
    'v.cinder_fade = (' + dying + ') ? math.min(2.0, v.cinder_fade + q.delta_time) : 0.0;',
    // Forward or backward along the body, from the travel direction and the body yaw.
    'v.dir = q.ground_speed > 0.05 ? q.movement_direction(0) * -math.sin(q.body_y_rotation) + q.movement_direction(2) * math.cos(q.body_y_rotation) : 0.0;',
    // Wheel turns per second: ground speed over the rear tire circumference.
    'v.rate = math.lerp(v.rate, (v.dir < -0.3 ? -1.0 : 1.0) * q.ground_speed / ' + circumference + ', ' + ease(6) + ');',
    // Engine speed: it idles at one, climbs with the ground speed and the revving actions and
    // winds down with the machine.
    'v.rev = math.lerp(v.rev, (' + dying + ') ? 0.0 : ' + revving + ', ' + ease(3) + ');',
    'v.air = q.is_on_ground ? 0.0 : v.air + q.delta_time;',
    'v.steady = math.lerp(v.steady, (!(' + dying + ') && v.air < 0.25 && ' + steady + ') ? 1.0 : 0.0, ' + ease(6) + ');',
    'v.drift_lock = math.lerp(v.drift_lock, (' + drift + ' != 0 && v.steady > 0.5) ? 1.0 : 0.0, ' + ease(9) + ');',
    'v.turn = math.lerp(v.turn, math.clamp(q.yaw_speed / 90.0, -1.0, 1.0), ' + ease(8) + '); v.left = math.max(0.0, -v.turn); v.right = math.max(0.0, v.turn);',
    'v.gain = math.lerp(v.gain, (q.ground_speed - v.last) / math.max(q.delta_time, 0.01), ' + ease(4) + '); v.last = q.ground_speed;',
    'v.push = math.clamp(v.gain / 6.0, 0.0, 1.0); v.drag = math.clamp(-v.gain / 6.0, 0.0, 1.0);'
   ],
   animate: [
    'state', 'drift_layer', 'wheels', 'engine',
    {steer_left: 'v.left * v.steady * (1 - v.drift_lock)'}, {steer_right: 'v.right * v.steady * (1 - v.drift_lock)'},
    {accelerate: 'v.push * v.steady'}, {brake: 'v.drag * v.steady'}
   ]
  },
  render_controllers: [render],
  spawn_egg: {base_color: egg[0], overlay_color: egg[1]}
 }}}
 const timer = (time, event) => ({'minecraft:timer': {time, looping: false, time_down_event: {event, target: 'self'}}})
 const length = key => clips['animation.modelling.' + id + '.' + key].animation_length
 const groups = commands.map(key => 'modelling:' + key)
 const alive = {test: 'bool_property', domain: 'modelling:dying', operator: '!=', value: true}
 const lastBlow = [
  {on_damage: {filters: {all_of: [{test: 'has_damage', value: 'fatal'}, alive]}, event: 'modelling:death'}, deals_damage: 'no'},
  {on_damage: {filters: {test: 'bool_property', domain: 'modelling:dying', value: true}}, deals_damage: 'no'}
 ]
 const pace = key => key in speeds ? {'minecraft:movement': {value: speeds[key]}} : stops.includes(key) ? {'minecraft:movement': {value: 0}} : {}
 files['BP/entities/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:entity': {
  description: {
   identifier: type, is_spawnable: true, is_summonable: true, is_experimental: false,
   properties: {
    'modelling:dying': {type: 'bool', default: false, client_sync: true},
    'modelling:action': {type: 'int', range: [0, commands.length], default: 0, client_sync: true},
    'modelling:drift': {type: 'int', range: [0, 2], default: 0, client_sync: true}
   }
  },
  component_groups: {
   ...Object.fromEntries(commands.map(key => ['modelling:' + key, {...timer(length(key), 'modelling:reset'), ...pace(key)}])),
   'modelling:alive': {'minecraft:input_ground_controlled': {}},
   'modelling:fading': {
    ...timer(length('death') + .5, 'modelling:remove'), 'minecraft:movement': {value: 0},
    'minecraft:pushable': {is_pushable: false, is_pushable_by_piston: false}, 'minecraft:knockback_resistance': {value: 1}
   },
   'modelling:gone': {'minecraft:instant_despawn': {}}
  },
  components: {
   'minecraft:type_family': {family: ['kart', 'mob']},
   'minecraft:physics': {}, 'minecraft:health': {value: health, max: health}, 'minecraft:collision_box': collision,
   'minecraft:movement': {value: .32}, 'minecraft:movement.basic': {}, 'minecraft:jump.static': {},
   'minecraft:rideable': {
    seat_count: 1, family_types: ['player'], interact_text: 'action.interact.ride.horse',
    seats: [{position: kart.seat}]
   },
   'minecraft:damage_sensor': {triggers: lastBlow},
   'minecraft:pushable': {is_pushable: true, is_pushable_by_piston: true}
  },
  events: {
   'minecraft:entity_spawned': {add: {component_groups: ['modelling:alive']}},
   ...Object.fromEntries(commands.map((key, i) => ['modelling:' + key, {sequence: [{
    filters: alive,
    remove: {component_groups: groups.filter(g => g !== 'modelling:' + key)},
    add: {component_groups: ['modelling:' + key]}, set_property: {'modelling:action': i + 1}
   }]}])),
   'modelling:reset': {remove: {component_groups: groups}, set_property: {'modelling:action': 0}},
   'modelling:drift_left': {sequence: [{filters: alive, set_property: {'modelling:drift': 1}}]},
   'modelling:drift_right': {sequence: [{filters: alive, set_property: {'modelling:drift': 2}}]},
   'modelling:drift_end': {set_property: {'modelling:drift': 0}},
   'modelling:death': {
    remove: {component_groups: [...groups, 'modelling:alive']}, add: {component_groups: ['modelling:fading']},
    set_property: {'modelling:dying': true}
   },
   'modelling:remove': {add: {component_groups: ['modelling:gone']}}
  }
 }}
}
