// Timing curves over normalized clip time, 0 at the start and 1 at the end, and the poses that several
// creatures share.
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

const {sin, cos, PI, max, min} = Math
export const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
export const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
export const breath = u => (1 - cos(2 * PI * u)) / 2
export const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
export const fall = t => max(0, min(1, t)) ** 2
export const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
export const strike = (u, at, width) => max(0, 1 - Math.abs(u - at) / width) ** 2
export const range = n => Array.from({length: n}, (_, i) => i)
// Eases between [u, value] knots, e.g. a root height that keeps a falling body on the floor.
export const knots = (u, list) => {
 const next = list.findIndex(([at]) => at > u)
 if (next < 0) return list.at(-1)[1]
 if (!next) return list[0][1]
 const [[u0, a], [u1, b]] = [list[next - 1], list[next]]
 return a + (b - a) * smooth((u - u0) / (u1 - u0))
}
// Whole turns that slow to a stop, for a spinning part whose power is cut.
export const spun = (u, turns, until) => turns * (1 - (1 - min(1, u / until)) ** 2)
// A part that was knocked and rings out. `t` and `at` are seconds, `hz` counts swings per second.
export const ring = (t, at = 0, hz = 3, fade = 5) => t <= at ? 0 : sin(2 * PI * hz * (t - at)) * Math.exp(-fade * (t - at))

export const hit = (length = .4) => ({key: 'hit', length})
export const death = length => ({key: 'death', length})
// The four legs of a walker. Diagonal pairs share a delay, so they land together.
export const quad = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, e]) => ({bone: 'leg_' + name + '_' + side(s), s, e, delay: s * e > 0 ? 0 : .5})))
export function trot(p, u, swing, rise) {
 for (const {bone, delay} of quad) {
  p.turn(bone, swing * wave(u, delay))
  p.move(bone, 0, rise * lift(u, delay))
 }
}

// Pitches the root about its pivot while a contact point [y, z] relative to the pivot stays put.
export function rear(p, pitch, [y, z]) {
 const a = pitch * PI / 180, c = cos(a), s = sin(a)
 p.turn('heart', pitch)
 p.move('heart', 0, y - (y * c - z * s), z - (z * c + y * s))
}

export function ears(p, pitch, roll) {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}

// Drops a four-legged body onto the floor while the paws stay down and spread clear of it.
export function slump(p, fall, drop, spread, reach = 2) {
 const wide = smooth(fall * 1.8)
 p.move('heart', 0, -drop * fall)
 for (const {bone, s, e} of quad) {
  p.move(bone, s * spread * wide, drop * fall, -e * reach * wide)
  p.turn(bone, 0, -s * e * 14 * wide)
 }
}

export function birdWings(p, roll, pitch = 0) {
 for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
}

export function birdWalk(p, u, swing, rise) {
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  p.turn('leg_' + side(s), swing * wave(u, delay))
  p.move('leg_' + side(s), 0, rise * lift(u, delay))
 }
}

export function birdDeath(p, u, drop, lift = drop * .4) {
 const fall = smooth(u / .55)
 p.move('heart', 0, -drop * fall)
 for (const s of sides) {
  p.turn('leg_' + side(s), 0, 0, s * 80 * fall)
  p.move('leg_' + side(s), s * 2 * smooth(u / .3), lift * fall)
 }
}
