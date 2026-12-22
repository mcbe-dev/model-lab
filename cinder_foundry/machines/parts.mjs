import {puffs} from '../curves.mjs'

// Fourth shift: self-running machines in the Ember Rotor mold. A stove or boiler
// with one hot face, bolted enamel and steel, and one part that spins or pumps.
export function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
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
