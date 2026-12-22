import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

const {sin, cos, PI, max, abs, min} = Math

// Curves over a clip's phase u, 0 to 1. wave and lift repeat; hold rises, stays and falls once.
export const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
export const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
export const breath = u => (1 - cos(2 * PI * u)) / 2
export const unit = t => max(0, min(1, t))
export const smooth = t => unit(t) ** 2 * (3 - 2 * unit(t))
export const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
export const arc = t => 4 * unit(t) * (1 - unit(t))
export const bounce = (u, at, width) => max(0, 1 - ((u - at) / width) ** 2)

// Clip headers and leg names.
export const hit = (length = .4) => ({key: 'hit', length})
export const death = length => ({key: 'death', length, settle: ['heart']})
export const four = sides.flatMap(s => ['front', 'rear'].map(name => 'leg_' + name + '_' + side(s)))
export const two = ['leg_right', 'leg_left']
export const diagonal = name => (name.endsWith('right') ? -1 : 1) * (name.includes('front') ? 1 : -1) > 0 ? 0 : .5

// Beats that several creatures share.
export function trot(p, u, {legs = four, swing = 18, rise = 1.2} = {}) {
 for (const leg of legs) {
  p.turn(leg, swing * wave(u, diagonal(leg)))
  p.move(leg, 0, rise * lift(u, diagonal(leg)))
 }
}
export function waddle(p, u, {swing = 24, rise = 1, roll = 7} = {}) {
 p.turn('heart', 0, 3 * wave(u, .25), roll * wave(u))
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  p.turn('leg_' + side(s), swing * wave(u, delay), 0, -roll * wave(u))
  p.move('leg_' + side(s), 0, rise * lift(u, delay))
 }
}
export function flinch(p, u, {legs = four, head = 'head', depth = .8} = {}) {
 const k = breath(u)
 p.squat(legs, depth * k)
 if (head) p.turn(head, 6 * k, 9 * k)
 p.shut(hold(u, 0, .2, .7, 1))
 return k
}
// Stagger, tip onto one side as one body, bounce once and go limp. The clip settles the heart on the floor.
export function topple(p, u, {legs = four, head = 'head', lean = 1} = {}) {
 const stagger = hold(u, 0, .12, .16, .28), fall = unit((u - .2) / .34) ** 2, thud = bounce(u, .6, .06), limp = smooth((u - .5) / .3)
 p.turn('heart', -4 * stagger, 0, lean * (88 * fall - 6 * thud) + 3 * stagger * wave(u, 0, 4))
 for (const leg of legs) p.turn(leg, (leg.includes('front') || legs.length === 2 ? 10 : -10) * limp, 0, -lean * 8 * limp)
 if (head) p.turn(head, -8 * limp, 6 * limp, lean * 5 * limp)
 p.shut(smooth((u - .46) / .14))
 return {fall, thud, limp}
}
// Pitch the body over planted legs: each leg turns back to vertical and its foot stays on the floor.
export function bow(p, pitch, hips) {
 const drop = leg => hips[leg] * sin(pitch * PI / 180), low = max(0, ...four.map(drop))
 p.turn('heart', pitch)
 p.move('heart', 0, low)
 for (const leg of four) {
  p.turn(leg, -pitch)
  p.move(leg, 0, drop(leg) - low)
 }
}
export const hipsAt = (front, rear) => Object.fromEntries(four.map(leg => [leg, leg.includes('front') ? front : rear]))
export function earFlick(p, u, at, amount = 10) {
 p.turn('ear_left', 0, 0, amount * bounce(u, at, .03))
 p.turn('ear_right', 0, 0, -amount * bounce(u, at + .3, .03))
}
export function wag(p, u, amount, cycles, bone = 'tail') {
 p.turn(bone, 0, amount * wave(u, 0, cycles))
}
