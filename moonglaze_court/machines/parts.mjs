// Parts and timing the court machines share.
import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'

const {max, min} = Math
// Eight boxes on a circle in the xy, xz or yz plane.
export function hoop(box, paint, x, y, z, radius, w, h, d, plane = 'xy') {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  if (plane === 'xy') box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
  else if (plane === 'xz') box(paint, x + radius * Math.sin(a), y, z + radius * Math.cos(a), w, h, d, {yaw: i * 45})
  else box(paint, x, y + radius * Math.cos(a), z + radius * Math.sin(a), w, h, d, {pitch: i * 45})
 }
}

const pop = t => min(1, 5 * t) * (1 - t) * 1.2
// Small bones that swell and fade in turn while they travel: drips and mist.
export function puffs(p, names, u, {cycles = 1, strength = 1, travel = [0, 0, 0]} = {}) {
 names.forEach((name, i) => {
  const t = ((cycles * u + i / names.length) % 1 + 1) % 1
  p.grow(name, max(0, strength * pop(t)))
  p.move(name, ...travel.map(v => v * t))
 })
}
export const fall = (u, from, span) => min(1, max(0, (u - from) / span)) ** 2
export const easeOut = (u, span) => 1 - (1 - min(1, u / span)) ** 2
export const pairTassels = sides.map(s => 'tassel_' + side(s))
