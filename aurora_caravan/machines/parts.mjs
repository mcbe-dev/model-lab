// Caravan machines in the Ember Rotor mold: a stove with one aurora porthole for
// a face, orange enamel and brass rivets, striped vanes and one part that spins.
import {sides} from '../kit.mjs'

const {sin, cos, PI, max, min, abs, floor} = Math

export function puffs(bone, box, name, x, y, z, paint = 'steam', sizes = [4, 3, 2]) {
 sizes.forEach((size, i) => {
  bone(name + '_' + i, x, y, z)
  box(paint, x, y, z, size, size, size)
 })
}
export function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4
  box(paint, x + radius * sin(a), y + radius * cos(a), z, w, h, d, {roll: -i * 45})
 }
}

// A round wheel: eight tread blocks close a ring around a recessed enamel disc.
// Every other block is a unit narrower, which staggers the lugs and keeps the
// side walls from sharing a plane. `hub` lists the sides that carry a brass cap.
export function wheel(bone, box, name, [x, y, z], {d, w, parent = 'heart', hub = sides, cap = d > 8 ? 3 : 2, tire = 'tire', disc = 'disc'}) {
 bone(name, x, y, z, parent)
 const r = d / 2 - 1, block = floor(d * .414 + .4), inner = d > 10 ? d - 4 : d - 3
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4
  box(tire, x, y + r * cos(a), z + r * sin(a), w - i % 2, 2, block, {pitch: i * 45})
 }
 box(disc, x, y, z, max(1, w - 2), inner, inner)
 for (const s of hub) box('brass', x + s * (w / 2 - .5), y, z, 2, cap, cap)
}
// A hollow compartment that opens to the back: four walls painted dark on the
// inside and a bulkhead at the front. `paint` is `bay`, `cowl` or `hold`.
export function hollow(box, paint, [x, y, z], [w, h, d], wall = 1) {
 box(paint + ':5', x, y + (h - wall) / 2, z, w, wall, d)
 box(paint + ':4', x, y - (h - wall) / 2, z, w, wall, d)
 for (const s of sides) box(paint + ':' + (s > 0 ? 0 : 2), x + s * (w - wall) / 2, y, z, wall, h - 2 * wall, d)
 box(paint + ':3', x, y, z - (d - 1) / 2, w - 2 * wall, h - 2 * wall, 1)
}

// Hardware moves on a quintic curve: speed and acceleration are zero at both
// ends, so a hatch, a mast or a spring never starts or stops with a jerk.
export const ease = t => {
 const v = max(0, min(1, t))
 return v * v * v * (v * (6 * v - 15) + 10)
}
export const slide = (t, from, to) => ease((t - from) / (to - from))
export const stay = (t, a, b, c, d) => slide(t, a, b) * (1 - slide(t, c, d))
// A landing on springs: the load keeps the impact speed, sinks and rings out.
export const spring = (t, at, {depth = 1, rate = 2.6, fade = 7} = {}) => t < at ? 0 : -depth * 1.35 * Math.exp(-fade * (t - at)) * sin(2 * PI * rate * (t - at))

export const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
export const bounce = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
export const windDown = (u, end) => 1 - (1 - min(1, u / end)) ** 2
