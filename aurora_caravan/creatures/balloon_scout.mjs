import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, bump, drop, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box, beam} = creature('balloon_scout', {
  story: 'A small survey machine hangs below a striped balloon. It counts crystals and never agrees with the map.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 4}, yaw: .5, pitch: .1, floats: true
 })
 bone('heart', 0, 22, 0, 'root')
 box('shell', 0, 17, 0, 16, 12, 11)
 box('screen', 0, 17, -5.6, 13, 9, 2)
 box('brass', 0, 23.5, 0, 12, 2, 8)
 box('brass', 0, 10.5, 0, 12, 2, 8)
 for (const s of sides) {
  box('brass', s * 8.2, 17, 0, 3, 6, 6)
  for (const e of sides) box('brass', s * 6.5, 25, e * 3, 3, 4, 3)
  for (const y of [12, 22]) box('brass', s * 7.2, y, -5.8, 3, 3, 2)
 }
 box('iron', 0, 25, 0, 5, 3, 5)
 box('ice', 6.8, 28.5, 3, 2, 7, 2, {roll: -16})
 box('ice', 8.4, 26.5, 3, 2, 4, 2, {roll: -40})

 bone('balloon', 0, 27, 0)
 box('iron', 0, 29.5, 0, 4, 5, 4)
 box('brass', 0, 32.5, 0, 6, 2, 6)
 box('lamp', 0, 34.5, 0, 4, 3, 4)
 for (const s of sides) for (const e of sides) beam('strap', [s * 6.5, 27.2, e * 3], [s * 11, 46, e * 6], 1, 1)
 const layers = [[8, 4], [14, 4], [20, 4], [26, 5], [28, 6], [26, 4], [20, 3], [12, 2]]
 let y = 37
 layers.forEach(([w, h], i) => {
  const slim = 2 * Math.round(w * .3), mid = 2 * Math.round(w * .42)
  for (const [a, b] of [[w, slim], [slim, w], [mid, mid]]) box('gore:' + i, 0, y + h / 2, 0, a, h, b)
  y += h
 })
 box('brass', 0, y + .5, 0, 4, 2, 4)

 for (const s of sides) {
  bone('arm_' + side(s), s * 10, 18, 0)
  box('iron', s * 11.5, 18, 0, 4, 3, 3)
  box('iron', s * 13, 15.5, 0, 3, 4, 3)
  box('brass', s * 13.5, 11.5, 0, 6, 5, 6)
  box('ice', s * 13.5, 7, 0, 3, 5, 3)
  box('ice', s * 15, 7.6, 1, 2, 3, 2, {roll: -s * 18})
  bone('leg_' + side(s), s * 3.8, 10, 0)
  box('tooth', s * 3.8, 7.5, 0, 5, 4, 5)
  box('brass', s * 3.8, 4.5, -.5, 4, 3, 5)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
  {key: 'survey', length: 3.6, gesture: true}, {key: 'ascend', length: 2.4, trigger: true}, hit(), death(2.8)
 ],
 hang(p, u, cycles, amount) {
  for (const s of sides) {
   p.turn('arm_' + side(s), amount * wave(u, .2, cycles), 0, s * (4 + 3 * wave(u, .3, cycles)))
   p.turn('leg_' + side(s), amount * wave(u, s > 0 ? .25 : .4, cycles))
  }
 },
 idle(p, u) {
  p.move('root', 0, 6 + 1.6 * wave(u))
  p.turn('heart', 0, 6 * wave(u, .1), 1.5 * wave(u, .2))
  p.turn('balloon', 1.2 * wave(u, .3), 0, -2 * wave(u, .25))
  motion.hang(p, u, 1, 7)
 },
 fly(p, u) {
  p.move('root', 0, 7 + wave(u))
  p.turn('heart', 8 + 1.5 * wave(u, .1))
  p.turn('balloon', -4 + 1.5 * wave(u, .3), 0, 1.5 * wave(u))
  motion.hang(p, u, 1, 6)
  for (const s of sides) p.turn('leg_' + side(s), -14)
 },
 survey(p, u) {
  const k = hold(u, .04, .2, .82, .98), scan = wave(u, 0, 2) * k
  p.move('root', 0, 6 + 1.2 * k + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 26 * scan)
  p.turn('balloon', 0, -14 * scan)
  for (const s of sides) {
   p.turn('arm_' + side(s), 58 * k + 6 * k * wave(u, s * .1, 4), 0, s * 6 * k)
   p.turn('leg_' + side(s), 5 * wave(u, .2, 2))
  }
 },
 ascend(p, u) {
  const dip = hold(u, 0, .16, .2, .34), rise = hold(u, .22, .5, .64, .98)
  p.move('root', 0, 6 - 4 * dip + 20 * rise)
  p.turn('heart', 0, 0, 2 * rise * wave(u, 0, 3))
  p.turn('balloon', 0, 0, -2 * rise * wave(u, .1, 3))
  for (const s of sides) {
   p.turn('arm_' + side(s), 0, 0, s * (4 + 10 * dip + 34 * rise))
   p.turn('leg_' + side(s), 12 * rise * wave(u, s * .2, 3))
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 6 - 1.5 * k)
  p.turn('heart', 10 * k, 0, 6 * k)
  p.turn('balloon', -5 * k, 0, -4 * k)
  for (const s of sides) p.turn('arm_' + side(s), 0, 0, s * (4 + 22 * k))
 },
 death(p, u) {
  const land = drop(u / .36), tip = drop((u - .4) / .34)
  p.move('root', 28 * tip, 6 - .6 * wave(u, 0, 6) * (1 - land))
  p.turn('root', 0, 0, -4 * hold(u, .3, .38, .4, .5) + 91 * tip - 5 * bump(u, .82, .06))
  p.turn('heart', 0, 0, 4 * wave(u, 0, 4) * (1 - land))
  p.turn('balloon', 0, 0, -3 * wave(u, .1, 4) * (1 - land))
  for (const s of sides) {
   p.turn('arm_' + side(s), 14 * tip, 0, s < 0 ? 0 : 18 * tip)
   p.turn('leg_' + side(s), 9 * s * tip)
  }
  return land
 }
}
