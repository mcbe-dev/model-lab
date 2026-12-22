import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'

// Racing karts for the foundry yard. They are machines: every motion comes from
// wheels, springs, a steering linkage or a deployable part, never from a body that moves
// like an animal. Each one leaves an open seat for the rider.

// Motion previews look from behind so the booster and the drift sparks stay in view.
export const vehicle = {role: 'Vehicle', yaw: .72, pitch: .24, motionYaw: 2.3}

// Exhaust stack: a copper collar, an iron cap and three puffs that rise from it.
export function stack(bone, box, tag, x, y, z, parent) {
 bone('exhaust_' + tag, x, y, z, parent)
 box('copper', x, y, z, 3, 3, 3)
 box('iron', x, y + 2.5, z, 2, 2, 2)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + tag + '_' + i, x, y + 3.65, z, 'exhaust_' + tag)
  box('smoke', x, y + 5, z, 3 - i, 3 - i, 3 - i)
 }
}

// Tire smoke and drift sparks rest inside the rear tire, so they stay hidden until the
// drift layer carries them out behind the wheel.
export function driftKit(bone, box, x, y, z, parent = 'heart') {
 for (const s of sides) {
  for (let i = 0; i < 3; i++) {
   bone('smoke_tire_' + side(s) + '_' + i, s * x, y, z, parent)
   box('smoke', s * x, y, z, 2, 2, 2)
  }
  ;['lava', 'gold', 'lamp'].forEach((paint, i) => {
   bone('ember_spark_' + side(s) + '_' + (i + 1), s * x, y, z, parent)
   box(paint, s * x, y, z, 1, 1, 1)
  })
 }
}

// Coil spring between an axle and the body: a rod with loose coils. The kart rig scales it
// along its length to follow the body, so the coils close up under load.
export function spring(bone, box, name, x, y, z, height, {parent = 'heart', paint = 'steel', width = 2} = {}) {
 bone('spring_' + name, x, y, z, parent)
 box('slate', x, y + height / 2, z, 1, height, 1)
 for (let at = .5; at < height; at += 2) box(paint, x, y + at, z, width, 1, width)
}

// Spoked flywheel on the engine side: eight rim segments, two spokes and a cap. It turns in
// the engine layer about its axle.
export function flywheel(bone, box, x, y, z, size, out, {parent = 'body', rim = 'steel', spoke = 'red'} = {}) {
 const radius = (size - 1) / 2, length = Math.round(size * Math.tan(Math.PI / 8))
 bone('flywheel', x, y, z, parent)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(rim, x, y + radius * Math.cos(a), z + radius * Math.sin(a), 1, 1, length, {pitch: i * 45})
 }
 box(spoke, x, y, z, 1, size - 2, 1)
 box(spoke, x, y, z, 1, 1, size - 2)
 box('copper', x + out * .5, y, z, 1, 2, 2)
}
export const engine = {engine(p, u) { p.turn('flywheel', -1080 * u) }}

// The booster sleeps inside the engine. Boost slides it out of the back; nitro slides it
// out, then extends the sleeve and swings two canisters out of the engine sides.
export function booster(bone, box, {x = 0, y, z, parent = 'body', canister, small = false}) {
 bone('booster', x, y, z, parent)
 box('steel', x, y, z, ...small ? [4, 2, 4] : [6, 4, 5])
 box('iron', x, y, z + 1.5, ...small ? [3, 2, 1] : [5, 5, 1])
 bone('booster_ext', x, y, z + 1, 'booster')
 box('guard', x, y, z + 1, ...small ? [2, 1, 2] : [4, 3, 2])
 ;(small ? [['lava', 2, 1, 2], ['lava', 1, 1, 3], ['gold', 1, 1, 2], ['gold', 1, 1, 1]] : [['lava', 3, 3, 3], ['lava', 2, 2, 3], ['gold', 2, 2, 2], ['gold', 1, 1, 2]]).forEach(([paint, w, h, d], i) => {
  bone('ember_flame_' + i, x, y, z + .5, 'booster')
  box(paint, x, y, z + .5, w, h, d)
 })
 const [cx, cy, cz, w, h, d] = canister
 for (const s of sides) {
  bone('nitro_' + side(s), s * cx, cy, cz, parent)
  box('stripes', s * cx, cy, cz, w, h, d)
  box('lava', s * cx, cy, cz + d / 2 + .5, 1, 1, 1)
 }
}
