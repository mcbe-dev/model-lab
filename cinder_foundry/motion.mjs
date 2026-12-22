import {vertices, bounds, effect} from './rig.mjs'
import {products} from './models.mjs'
import {kartMotion} from './kart-motion.mjs'
import * as creatures from './creatures/index.mjs'
import * as machines from './machines/index.mjs'
import * as karts from './karts/index.mjs'

function poser(bones) {
 const pose = {}
 const channel = (name, key) => (pose[name] ??= {position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1]})[key]
 return {
  bones, pose,
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  grow(name, x, y = x, z = x) {
   [x, y, z].forEach((v, i) => { channel(name, 'scale')[i] = v })
  },
  land(weight = 1, pattern = /./) {
   const {low} = bounds(vertices(bones, pose, ({name}) => !effect(name) && pattern.test(name)))
   channel('heart', 'position')[1] -= low[1] * weight
  }
 }
}

export const motions = {
 furnace_titan: creatures.furnace_titan.motion,
 bellows_bat: creatures.bellows_bat.motion,
 ember_rotor: machines.ember_rotor.motion,
 tongs_smith: creatures.tongs_smith.motion,
 rivet_boar: creatures.rivet_boar.motion,
 ingot_armadillo: creatures.ingot_armadillo.motion,
 coal_chick: creatures.coal_chick.motion,
 slag_snail: creatures.slag_snail.motion,
 crucible_crab: creatures.crucible_crab.motion,
 hammer_heron: creatures.hammer_heron.motion,
 cinder_hound: creatures.cinder_hound.motion,
 spark_pup: creatures.spark_pup.motion,
 ladle_pelican: creatures.ladle_pelican.motion,
 bolt_beetle: creatures.bolt_beetle.motion,
 tipper_cart: creatures.tipper_cart.motion,
 sprue_salamander: creatures.sprue_salamander.motion,
 ember_moth: creatures.ember_moth.motion,
 flywheel_tortoise: creatures.flywheel_tortoise.motion,
 mold_toad: creatures.mold_toad.motion,
 kiln_bear: creatures.kiln_bear.motion,
 bellows_bulldog: creatures.bellows_bulldog.motion,
 clinker_dachshund: creatures.clinker_dachshund.motion,
 hoist_giraffe: creatures.hoist_giraffe.motion,
 coke_ram: creatures.coke_ram.motion,
 rivet_squirrel: creatures.rivet_squirrel.motion,
 spanner_crow: creatures.spanner_crow.motion,
 gauge_owl: creatures.gauge_owl.motion,
 smelter_mole: creatures.smelter_mole.motion,
 pipe_serpent: creatures.pipe_serpent.motion,
 billet_rhino: creatures.billet_rhino.motion,
 tandem_hauler: machines.tandem_hauler.motion,
 gyro_lantern: machines.gyro_lantern.motion,
 piston_hopper: machines.piston_hopper.motion,
 auger_buggy: machines.auger_buggy.motion,
 fan_skiff: machines.fan_skiff.motion,
 stilt_boiler: machines.stilt_boiler.motion
}
for (const p of products) if (p.kart) motions[p.id] = kartMotion(p, karts[p.id].motion)
const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const neutral = {position: 0, rotation: 0, scale: 1}
const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate({id, bones}) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', extra}) => {
  const count = Math.round(length / .05), tracks = {}
  for (let i = 0; i <= count; i++) {
   const p = poser(bones)
   motion[key](p, i / count)
   for (const [bone, channels] of Object.entries(p.pose)) for (const [channel, value] of Object.entries(channels)) {
    ((tracks[bone] ??= {})[channel] ??= {})[(i * .05).toFixed(2)] = tidy(value)
   }
  }
  for (const [bone, channels] of Object.entries(tracks)) {
   for (const [channel, track] of Object.entries(channels)) {
    if (Object.values(track).every(v => v.every(n => n === neutral[channel]))) delete channels[channel]
   }
   if (!Object.keys(channels).length) delete tracks[bone]
  }
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...extra, bones: tracks}]
 }))
}
