import {puffs} from '../curves.mjs'

// Fourth shift: self-running machines in the Ember Rotor mold. A stove or boiler
// with one hot face, bolted enamel and steel, and one part that spins or pumps.
export function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
 }
}
// Octagonal band of outer width `size` around one axis. Each bar is as long as the octagon's
// side, so neighbours meet at their outer corners and the band stays closed.
export function band(box, paint, x, y, z, size, thick, depth, axis = 'z') {
 const radius = (size - thick) / 2, length = Math.round(size * Math.tan(Math.PI / 8))
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4, s = radius * Math.sin(a), c = radius * Math.cos(a)
  if (axis === 'z') box(paint, x + s, y + c, z, length, thick, depth, {roll: -i * 45})
  if (axis === 'y') box(paint, x - s, y, z - c, length, depth, thick, {yaw: i * 45})
  if (axis === 'x') box(paint, x, y + c, z + s, depth, thick, length, {pitch: i * 45})
 }
}
export function chimney(bone, box, x, y, z, parent = 'heart') {
 box('copper', x, y, z, 4, 4, 4)
 box('iron', x, y + 3, z, 3, 2, 3)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, x, y + 6.5, z, parent)
  box('smoke', x, y + 6.5, z, 4 - i, 4 - i, 4 - i)
 }
}

export const fumes = [0, 1, 2].map(i => 'smoke_' + i)
export const exhaust = (p, u, cycles, strength = 1, rise = 14, drift = [2, 5]) =>
 puffs(p, fumes, u, {cycles, strength, travel: [drift[0], rise, drift[1]]})
