import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, bump, drop, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box, curve, locks} = creature('trail_calf', {
  story: 'A mammoth calf on its first crossing. It carries the mail because nobody trusts it with the lunch.',
  role: 'Juvenile', health: 30, collision: {width: 1.4, height: 1.7}, yaw: .74, pitch: .24
 })
 bone('heart', 0, 7, 8, 'root')
 box('hide', 0, 17, 1, 15, 10, 22)
 box('fur:0', 0, 23, 0, 17, 5, 22)
 box('fur:1', 0, 26, -3, 12, 3, 12)
 for (const s of sides) {
  locks('fur', 'z', s * 8, -10, 12, 15, [6, 8, 7, 9], {thick: 2, flare: 6})
  locks('fur', 'z', s * 8, -10, 12, 24.5, [9, 12, 10, 13, 11], {thick: 2, flare: 8})
 }
 locks('fur', 'x', 12, -8, 8, 24, [11, 13, 12], {thick: 2, flare: 8})
 locks('fur', 'x', -10.5, -8, 8, 17, [6, 7], {thick: 2, flare: 4})
 box('blanket', 0, 27.5, 2, 13, 2, 8)
 for (const s of sides) {
  box('blanket', s * 8.5, 25.5, 2, 5, 2, 8, {roll: -s * 38})
  box('patch', s * 10.7, 19, 2, 1, 12, 8)
  box('pouch', s * 12.4, 13.5, 2, 4, 7, 7)
  box('hem', s * 12.4, 17, 2, 5, 2, 8)
  box('buckle', s * 14.6, 14, 2, 1, 3, 3)
 }
 bone('tail', 0, 20, 13)
 box('fur:2', 0, 17, 16, 3, 8, 3, {pitch: -20})

 bone('head', 0, 19, -11)
 box('hide', 0, 20, -16.5, 13, 12, 10)
 box('fur:0', 0, 27, -16.5, 15, 4, 12)
 box('fur:2', 0, 29.5, -16, 11, 2, 8)
 locks('fur', 'x', -22.4, -7.5, 7.5, 28, [5, 6, 4, 6], {thick: 2, flare: 10})
 for (const s of sides) {
  box('eye', s * 5, 20.5, -21, 3, 4, 2)
  locks('fur', 'z', s * 7, -21, -12, 27, [8, 6], {thick: 2, flare: 8})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 8, 26, -15, 'head')
  box('fur:1', s * 10.4, 21.5, -15, 3, 9, 7, {roll: s * 16})
  bone('tusk_' + side(s), s * 4.5, 15, -21, 'head')
  curve('ice', [[s * 4.5, 16, -21], [s * 6.5, 12.5, -24], [s * 8, 12, -28], [s * 7.5, 14.5, -32]], [4, 4, 3], 1)
 }
 const angles = [74, 70, 50, 18], lengths = [5, 5, 5, 4], girth = [7, 6, 5, 5]
 let y = 20, z = -23
 angles.forEach((angle, i) => {
  const a = angle * Math.PI / 180, d = lengths[i], w = girth[i]
  bone('trunk_' + i, 0, y, z, i ? 'trunk_' + (i - 1) : 'head')
  box('hide', 0, y - Math.sin(a) * d / 2, z - Math.cos(a) * d / 2, w, w - 1, d, {pitch: -angle})
  y -= Math.sin(a) * d
  z -= Math.cos(a) * d
 })
 for (const s of sides) for (const [name, at] of [['front', -6], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4.6, 6.5, at, 'root')
  box('hide', s * 4.6, 6, at, 6, 8, 7)
  box('hide', s * 4.6, 1.5, at, 7, 3, 7)
  for (const i of [-1, 0, 1]) box('tooth', s * 4.6 + i * 2.3, 1, at - 4, 2, 2, 2)
 }
}

const calfLegs = legs({height: 6.5, toe: 5, heel: 3.5, top: 3.5, half: 3.5, belly: 12})
export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'spray', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 5 * wave(u, .2))
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 3 * wave(u, i * .1, 2), 4 * wave(u, i * .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 9 * breath(2 * u))
  p.turn('tail', 0, 0, 12 * wave(u, .1, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  calfLegs.trot(p, u, 20, 1.6)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 2 + 3 * wave(u, i * .1, 2), 4 * wave(u, i * .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * breath(2 * u))
  p.turn('tail', 0, 0, 14 * wave(u, .1))
 },
 spray(p, u) {
  const dip = hold(u, .02, .18, .26, .4), k = hold(u, .3, .46, .76, .97)
  p.turn('head', -6 * dip + 9 * k, 3 * k * wave(u, 0, 5))
  p.move('trunk_0', 0, -k, -2 * k)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 4 * dip + [26, 26, 24, 20][i] * k, 2 * k * wave(u, i * .1, 5))
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * (20 * k + 8 * k * wave(u, 0, 5)))
   calfLegs.plant(p, 'leg_front_' + side(s), 0, s > 0 ? 2.4 * k * lift(u, 0, 5) : 0)
  }
  p.turn('tail', 0, 0, 16 * wave(u, 0, 4) * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, 6 * k)
  p.turn('heart', 0, 0, 3 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 20 * k)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 8 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .38), settle = ramp(u, .5, .8)
  p.move('root', 13 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 88 * tip - 6 * bump(u, .58, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 10 * tip)
   p.turn('leg_rear_' + side(s), -10 * tip)
   p.turn('ear_' + side(s), 0, 0, s < 0 ? 0 : 10 * settle)
  }
  p.turn('head', -4 * settle)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 6 * settle, -5 * settle)
  return 1
 }
}
