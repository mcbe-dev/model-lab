import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'

const {sin, PI, max, min} = Math

export const id = 'ribbon_koi'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A koi swims through moonlight as if it were water. Its two ribbons write the names of visitors above the pool.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 1.4}, yaw: .98, pitch: .2, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('stamp', 0, 22, 1, 12, 14, 21)
 box('glaze', 0, 29, 1, 8, 2, 18)
 box('marble', 0, 15, 0, 8, 2, 16)
 box('marble', 0, 22, 14, 9, 10, 8)
 box('glaze', 0, 22, 12, 10, 11, 2)

 bone('head', 0, 22, -9)
 box('marble', 0, 21.5, -13, 11, 12, 9)
 box('ivory', 0, 20, -19, 9, 8, 5)
 box('glaze', 0, 27.5, -12, 9, 2, 9, {pitch: -8})
 box('glaze', 0, 24.6, -19, 5, 2, 6, {pitch: -16})
 for (const s of sides) {
  box('eye', s * 4.6, 23, -14.5, 3, 4, 4)
  box('glaze', s * 5.2, 20, -8.5, 2, 8, 2)
  box('ivory', s * 4, 17, -22, 1, 1, 5, {pitch: -20, yaw: -s * 24})
 }

 bone('dorsal', 0, 29, -3)
 box('fin', 0, 32.5, 1, 2, 9, 14, {pitch: 26})
 box('fin', 0, 38.5, 5.5, 2, 9, 11, {pitch: 38})
 box('marble', 0, 44, 8, 2, 7, 4, {pitch: 40})
 box('marble', 0, 41, 12.5, 2, 6, 4, {pitch: 52})
 for (const s of sides) {
  bone('fin_' + side(s), s * 5.5, 18, -4)
  box('fin', s * 9, 15.5, -2, 9, 2, 9, {roll: -s * 38, yaw: -s * 16})
  box('marble', s * 14.5, 10.8, 1, 8, 2, 6, {roll: -s * 46, yaw: -s * 16})
  bone('pelvic_' + side(s), s * 4, 16, 8)
  box('fin', s * 6, 14, 9, 7, 2, 6, {roll: -s * 40, yaw: -s * 24})
 }

 bone('tail', 0, 22, 17)
 box('glaze', 0, 22, 19, 6, 8, 4)
 for (const s of sides) {
  const yaw = s * 8, a = yaw * Math.PI / 180, y = s > 0 ? 32 : 16
  for (let i = 0; i < 5; i++) {
   const at = d => [s * 2 + Math.sin(a) * d, y, 20 + Math.cos(a) * d]
   bone('ribbon_' + side(s) + '_' + i, ...at(i * 11), i ? 'ribbon_' + side(s) + '_' + (i - 1) : 'tail')
   box('sash:' + s + ':' + i, ...at(i * 11 + 5.5), 0, 24, 11, {yaw})
  }
 }
}

function ribbons(p, u, amount) {
 for (const s of sides) for (let i = 0; i < 5; i++) {
  p.turn('ribbon_' + side(s) + '_' + i, 0, amount * wave(u, i * .16 + (s > 0 ? 0 : .12)))
 }
}
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'leap', length: 2.4, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.6 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u))
  p.turn('tail', 0, 8 * wave(u, .2))
  p.turn('dorsal', 0, 0, 4 * wave(u, .1))
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, 0, s * 12 * wave(u, .1))
   p.turn('pelvic_' + side(s), 0, 0, s * 10 * wave(u, .3))
  }
  ribbons(p, u, 5)
 },
 swim(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u, .1))
  p.turn('heart', 0, 7 * wave(u), 3 * wave(u, .25))
  p.turn('head', 0, -7 * wave(u, .05))
  p.turn('tail', 0, 20 * wave(u, .2))
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, s * 18, s * 16 * wave(u, .1))
   p.turn('pelvic_' + side(s), 0, s * 14)
  }
  ribbons(p, u, 8)
 },
 leap(p, u) {
  const arc = sin(PI * smooth(u))
  p.move('heart', 0, 24 * arc)
  p.turn('heart', 12 * wave(smooth(u), -.25) * hold(u, .1, .35, .65, .9), 0, 360 * smooth((u - .2) / .6))
  p.turn('tail', 0, 14 * wave(u, 0, 2))
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, -s * 30 * arc)
  ribbons(p, u, 7 * arc)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 14 * k, 9 * k)
  p.turn('tail', 0, -22 * k)
 },
 death(p, u) {
  // The rolled body is 11 px shallower below the heart than the upright one, so the
  // sink trails the roll closely and a small dip covers the widest diagonal. The
  // lower fin folds first so it never sweeps through the floor.
  const roll = smooth((u - .05) / .5), sink = smooth((u - .15) / .47), fold = smooth((u - .05) / .2)
  p.move('heart', 0, -11 * sink - 1.8 * sin(PI * min(1, max(0, (u - .24) / .36))))
  p.turn('heart', 0, 0, 84 * roll)
  p.turn('tail', 0, -5 * roll)
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, 0, s > 0 ? 34 * roll : 56 * fold)
   p.turn('ribbon_' + side(s) + '_0', 0, -s * 8 * roll)
  }
 }
}
