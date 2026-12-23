// Running gear and bodywork the race karts share.
import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate} from '../rig.mjs'

const {sin, cos, PI, max, floor, atan2, asin} = Math

// Pitch, yaw and roll of a turn about an axis that is itself pitched by `tilt` degrees, for
// raked steering columns and forks.
export function about(tilt, {yaw = 0, roll = 0}) {
 const [t, y, r] = [tilt, yaw, roll].map(v => v * PI / 180)
 const [a, b, c] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(v => rotate(rotate(rotate(v, [-t, 0, 0]), [0, y, r]), [t, 0, 0]))
 return [atan2(b[2], c[2]), asin(max(-1, Math.min(1, -a[2]))), atan2(a[1], a[0])].map(v => v * 180 / PI)
}

// A round tyre: eight tread blocks close a ring around a recessed enamel disc.
// Every other block is a unit narrower, which staggers the lugs and keeps the
// side walls apart. `out` lists the sides that carry a brass cap.
export function wheel(box, [x, y, z], {D, W, tyre = 'tyre', hub = 'hub'}, out = sides) {
 const r = D / 2 - 1, block = floor(D * .414 + .4), inner = D > 10 ? D - 4 : D - 3
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4
  box(tyre, x, y + r * cos(a), z + r * sin(a), W - i % 2, 2, block, {pitch: i * 45})
 }
 box(hub, x, y, z, max(1, W - 2), inner, inner)
 for (const s of out) box('gold', x + s * (W / 2 - .5), y, z, 2, D > 9 ? 3 : 2, D > 9 ? 3 : 2)
}

// A cycle wing: plates bent over the tyre from the front edge to the back edge.
export function wing(box, [x, y, z], {D, W}, {paint = 'red', angles = [-40, 0, 40], gap = 1, overhang = 1} = {}) {
 const R = D / 2 + gap + .5, length = Math.round(R * .72)
 for (const a of angles) box(paint, x, y + R * cos(a * PI / 180), z + R * sin(a * PI / 180), W + overhang, 1, length, {pitch: a})
}

// A compartment with one open side. The walls are dark on the inside.
export function bay(box, paint, [x, y, z], [w, h, d], {front = true, top = true} = {}) {
 box(paint + '+recess:4', x, y - (h - 1) / 2, z, w, 1, d)
 if (top) box(paint + '+recess:5', x, y + (h - 1) / 2, z, w, 1, d)
 for (const s of sides) box(paint + '+recess:' + (s > 0 ? 0 : 2), x + s * (w - 1) / 2, y, z, 1, h - 2, d)
 if (front) box(paint + '+recess:3', x, y, z - (d - 1) / 2, w - 2, h - 2, 1)
}

// The hidden booster: a brass nozzle on a rail and two side nozzles folded against
// it. All of it rests inside a bay that ends at `z`; clips slide it out by
// position. Flames hang behind each nozzle only as markers for the particles.
export function booster(bone, box, {y, z, arm = 2.8, n = 3}) {
 bone('booster', 0, y, z - 3, 'body')
 box('slate', 0, y, z - 5, n - 1, n - 1, 5)
 box('plate', 0, y, z - 3.5, n, n, 2)
 // The mouth is an open frame around a dark throat.
 for (const s of sides) {
  box('gold', 0, y + s * n / 2, z - 2, n + 1, 1, 2)
  box('gold', s * n / 2, y, z - 2, 1, n - 1, 2)
 }
 box('ink', 0, y, z - 2.25, n - 1, n - 1, 1)
 bone('flame_boost', 0, y, z - 1, 'booster')
 box('bolt', 0, y, z + .5, n - 1, n - 1, 3)
 for (const s of sides) {
  const name = side(s)
  bone('wing_' + name, s * arm, y, z - 5.5, 'booster')
  box('plate', s * arm, y, z - 4, 1, 2, 4)
  box('gold', s * arm, y, z - 1.75, 1, 2, 1)
  bone('flame_nitro_' + name, s * arm, y, z - 1.25, 'wing_' + name)
  box('lens', s * arm, y, z + .5, 1, 2, 2)
 }
}

// A steering wheel on a raked column. It turns about the column.
export const rake = -24
export function steeringWheel(bone, box, within, [y, z], size = 6) {
 within([0, y, z], {pitch: rake}, () => box('gold', 0, 0, -2, 1, 1, 3))
 bone('steering', 0, y, z, 'body')
 within([0, y, z], {pitch: rake}, () => {
  for (const s of sides) {
   box('navy', 0, s * (size / 2 - .5), 0, size, 1, 1)
   box('navy', s * (size / 2 - .5), 0, 0, 1, size - 2, 1)
   box('slate', s * (size / 4 - .25), 0, 0, 1, 1, 1)
  }
  box('gold', 0, 0, .1, 2, 2, 1)
  box('red', 0, size / 2 - .5, .15, 1, 1, 1)
 })
}

// A bucket seat with bolsters. The cushion top is at `y`.
export function seat(box, {y, z, w = 8, back = 8, lean = 8}, within) {
 box('leather', 0, y - 1, z, w, 2, 7)
 within([0, y, z + 3], {pitch: lean}, () => {
  box('leather', 0, back / 2, 1, w, back, 2)
  for (const s of sides) box('leather', s * (w / 2 - .5), back / 2 - 1.5, -.5, 1, back - 3, 2)
  box('navy', 0, back + 1, 1, w - 3, 2, 2)
 })
}
