import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

// Curves and pose helpers shared by every clip in the pack.
const {sin, cos, PI, max, min, abs} = Math
export const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
export const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
export const breath = u => (1 - cos(2 * PI * u)) / 2
export const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
export const ramp = (u, from, to) => smooth((u - from) / (to - from))
export const hold = (u, rise, peak, fall, end) => ramp(u, rise, peak) * (1 - ramp(u, fall, end))
export const bump = (u, at, width) => max(0, 1 - ((u - at) / width) ** 2)
export const drop = t => max(0, min(1, t)) ** 2

export function poser() {
 const pose = {}
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 const stance = {}
 const foot = limb => stance[limb] ??= {at: [0, 0, 0], toe: 0, turn: 0, loose: 0}
 return {
  pose,
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  grow(name, x, y = x, z = x) {
   (pose[name] ??= {}).scale = [x, y, z]
  },
  // Jointed legs, solved by limbs.mjs. A paw moves from its resting spot by x, y
  // and z; toe tips it onto its heel or its toes and turn swings it outward.
  stance,
  step(limb, x = 0, y = 0, z = 0, toe = 0, turn = 0) {
   const paw = foot(limb)
   ;[x, y, z].forEach((v, i) => { paw.at[i] += v })
   paw.toe += toe
   paw.turn += turn
  },
  // Lets a leg hang from its own angles by a share from 0 to 1.
  loose(limb, share, hip = 0, knee = 0, toe = 0, spread = 0) {
   Object.assign(foot(limb), {loose: share, free: [hip, knee, toe, spread]})
  },
  // How far the muscles let go, from 0 to 1. Soft parts then sag to the floor.
  limp(share) {
   stance.limp = share
  }
 }
}
export const hit = (length = .4) => ({key: 'hit', length})
export const death = length => ({key: 'death', length})

export function legs({height, toe, heel, top, half, belly}) {
 const settle = angle => {
  const a = abs(angle) * PI / 180
  return height * cos(a) + (angle < 0 ? toe : heel) * sin(a) - height
 }
 const reach = angle => height + settle(angle) + top * cos(angle * PI / 180) + half * sin(abs(angle) * PI / 180)
 const plant = (p, name, angle, rise = 0) => {
  p.turn(name, angle)
  p.move(name, 0, settle(angle) + rise)
 }
 return {
  plant,
  trot(p, u, swing, rise) {
   for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
    const delay = s * e > 0 ? 0 : .5
    plant(p, 'leg_' + name + '_' + side(s), swing * wave(u, delay), rise * lift(u, delay))
   }
  },
  fold(p, front, rear) {
   for (const s of sides) {
    plant(p, 'leg_front_' + side(s), front)
    plant(p, 'leg_rear_' + side(s), -rear)
   }
   const touch = max(reach(front), reach(-rear)) - belly, start = height + top - belly
   p.move('heart', 0, touch - start * (1 - min(front, rear) / 82))
  }
 }
}

// A body bone pitched about its pivot carries the legs hung from root with it.
export function carry(p, leg, legPivot, bodyPivot, pitch) {
 const a = pitch * PI / 180, dy = legPivot[1] - bodyPivot[1], dz = legPivot[2] - bodyPivot[2]
 p.move(leg, 0, dy * cos(a) - dz * sin(a) - dy, dy * sin(a) + dz * cos(a) - dz)
 p.turn(leg, pitch)
}

export const birdStep = (p, u, stride, rise, legs = ['leg_left', 'leg_right']) => {
 legs.forEach((name, i) => {
  const delay = i ? .5 : 0, up = lift(u, delay)
  p.move(name, 0, rise * up, -stride * wave(u, delay + .25))
  p.turn(name, 10 * up)
 })
}
export const birdRest = (p, u, drop, legs = ['leg_left', 'leg_right']) => {
 const sit = ramp(u, .12, .55)
 p.move('heart', 0, -drop * sit)
 for (const name of legs) {
  p.turn(name, -84 * sit)
  p.move(name, 0, -drop * .8 * sit)
 }
 return sit
}

// Three puffs rise one after another along a path and shrink away at its end.
export function plume(p, name, u, {cycles, strength, travel: [x, y, z], spread = .33}) {
 for (let i = 0; i < 3; i++) {
  const phase = ((u * cycles + i * spread) % 1 + 1) % 1
  p.move(name + '_' + i, x * phase, y * phase, z * phase)
  p.grow(name + '_' + i, max(0, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39))))
 }
}
export const quiet = (p, name) => plume(p, name, 0, {cycles: 1, strength: 0, travel: [0, 0, 0]})

// Living details for jointed creatures.
// A glance eases into its target quickly, holds and comes back slower.
export const look = (u, from, on, off, to) => {
 const go = max(0, min(1, (u - from) / (on - from)))
 return (1 - (1 - go) ** 3) * (1 - ramp(u, off, to))
}
// Lids close in one key and open over the next two. `shut` holds them down by a
// share, for a squint or a last sleep. The eyes sit alone on their own bone.
export function blink(p, t, times, shut = 0, name = 'eyes') {
 const lid = times.reduce((most, at) => max(most, t < at ? 1 - (at - t) / .06 : 1 - (t - at) / .16), 0)
 const open = 1 - .9 * max(0, min(1, max(smooth(lid * 1.2), shut)))
 p.grow(name, 1, open, 1)
}
// Haunches down, forepaws planted: a dog's sit by a share from 0 to 1.
export function sit(p, share, {drop = 8.5, pitch = 24, feet = -5, back = 1.5} = {}) {
 p.move('heart', 0, -drop * share, back * share)
 p.turn('heart', pitch * share)
 for (const s of sides) p.step('rear_' + side(s), s * .8 * share, 0, feet * share)
}
// A bird's head on the walk: it hangs back at the speed of the ground, then darts
// ahead of the body. Returns -.5 for the furthest reach forward to .5 behind.
export function dart(u, cycles = 2, delay = 0, share = .3) {
 const t = ((u * cycles - delay) % 1 + 1) % 1
 return t < 1 - share ? t / (1 - share) - .5 : .5 - smooth((t - 1 + share) / share)
}
// A thrown body between two moments: 0 at the ends, 1 at the top.
export const arc = (u, from, to) => {
 const t = max(0, min(1, (u - from) / (to - from)))
 return 4 * t * (1 - t)
}
// A shiver that starts at a knock and dies away.
export const settle = (u, at, {swings = 8, fade = .12} = {}) => u < at ? 0 : Math.exp(-(u - at) / fade) * sin(2 * PI * swings * (u - at))
