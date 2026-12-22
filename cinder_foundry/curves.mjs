// Timing curves over normalized clip time, 0 at the start and 1 at the end, and the poses that
// several creatures share.
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

const {sin, cos, PI, max, min, abs} = Math
export const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
export const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
export const breath = u => (1 - cos(2 * PI * u)) / 2
export const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
export const drop = t => max(0, min(1, t)) ** 2
export const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
export const bounce = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
export const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
// A part that was knocked and rings out. `t` and `at` are seconds, `hz` counts swings per second.
export const ring = (t, at = 0, hz = 3, fade = 5) => t <= at ? 0 : sin(2 * PI * hz * (t - at)) * Math.exp(-fade * (t - at))

export const hit = {key: 'hit', length: .4}
export const death = length => ({key: 'death', length})

export function puffs(p, names, u, {cycles, strength, travel: [x, y, z], spread = .33, offset = 0}) {
 names.forEach((name, i) => {
  const phase = ((u * cycles + i * spread + offset) % 1 + 1) % 1
  p.move(name, x * phase, y * phase, z * phase)
  p.grow(name, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39)))
 })
}
export function smoke(p, u, cycles, strength = 1, rise = 18) {
 for (const s of sides) puffs(p, [0, 1, 2].map(i => 'smoke_' + side(s) + '_' + i), u, {
  cycles, strength, travel: [4, rise, 7], offset: s > 0 ? .5 : 0
 })
}
export const embers = [0, 1, 2].map(i => 'ember_' + i)

export function flap(p, u, cycles, reach, base) {
 for (const s of sides) {
  p.turn('wing_' + side(s), 0, 0, s * (base + reach * wave(u, 0, cycles)))
  p.turn('tip_' + side(s), 0, 0, s * (reach * .75 * wave(u, .17, cycles) - 4))
 }
}
export function kneel(p, bend) {
 for (const s of sides) p.turn('shin_' + side(s), -90 * bend)
}
export const pairs = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, e]) => ({bone: 'leg_' + name + '_' + side(s), s, e})))
export function trot(p, u, swing, rise, cycles = 1) {
 for (const {bone, s, e} of pairs) {
  const delay = s * e > 0 ? 0 : .5
  p.turn(bone, swing * wave(u, delay, cycles))
  p.move(bone, 0, rise * lift(u, delay, cycles) - rise)
 }
}
