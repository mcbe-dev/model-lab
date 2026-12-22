import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {swing} from '../limbs.mjs'

export const id = 'lotus_oracle'

export function model(creature) {
 const {bone, box, lotus, tassel} = creature(id, {
  story: 'A spirit wakes inside the oldest lotus. It folds four painted petals around anyone who tells the pool a secret.',
  role: 'Creature', health: 60, collision: {width: 1.1, height: 3}, yaw: .42, pitch: .16, floats: true
 })
 bone('heart', 0, 32, 0, null)
 box('glaze', 0, 33, 0, 11, 15, 8)
 box('stole', 0, 27, -5.5, 7, 25, 1)
 for (const s of sides) {
  box('marble', s * 5.5, 31, -4.3, 4, 18, 2, {roll: s * 3})
  box('marble', s * 7, 38.5, 0, 8, 5, 9, {roll: -s * 18})
  box('glaze', s * 6.5, 38.5, -5.6, 8, 3, 2, {roll: s * 30})
 }
 box('marble', 0, 41.5, 0, 14, 3, 12)
 box('crest', 0, 33, 4.6, 12, 14, 2)

 bone('robe', 0, 26, 0)
 box('glaze', 0, 21, .5, 10, 13, 7)
 for (const s of sides) {
  box('marble', s * 6, 18.5, 0, 4, 18, 8, {roll: s * 9})
  box('marble', s * 3.6, 16.5, 4, 5, 17, 2, {roll: s * 4})
  box('glaze', s * 4.5, 12, 0, 3, 9, 6, {roll: s * 4})
 }
 box('marble', 0, 11, 1, 5, 8, 5)
 box('cuff', 0, 6, 1, 4, 5, 4)
 box('ivory', 0, 2, 1, 2, 5, 2)

 bone('head', 0, 43, 0)
 box('helm', 0, 49, 0, 11, 13, 10)
 box('visage', 0, 48.5, -5.1, 8, 10, 1)
 for (const s of sides) box('marble', s * 5, 48.5, -4.5, 2, 12, 3)
 box('marble', 0, 43.6, -4.6, 13, 3, 3)
 box('marble', 0, 56.5, 0, 14, 3, 13)
 box('glaze', 0, 59, 0, 8, 2, 8)
 for (const s of sides) for (const e of sides) box('ivory', s * 5.8, 59, e * 5.3, 3, 3, 3)
 lotus(0, 59.5, 0)

 for (const s of sides) {
  bone('petal_low_' + side(s), s * 6, 40, 3)
  box('crest', s * 17, 41.5, 2, 19, 11, 2, {roll: s * 12, yaw: s * 12})
  box('marble', s * 27, 43.6, 4.2, 4, 7, 2, {roll: s * 12, yaw: s * 12})
  bone('petal_high_' + side(s), s * 5, 45, 5)
  box('crest', s * 14, 52, 6, 17, 11, 2, {roll: s * 40, yaw: s * 8})
  box('marble', s * 21, 58, 7, 4, 7, 2, {roll: s * 40, yaw: s * 8})

  bone('arm_' + side(s), s * 7, 38, 0)
  box('marble', s * 11, 33, 0, 6, 10, 7, {roll: s * 34})
  box('glaze', s * 14, 29.5, -1, 7, 4, 6, {roll: s * 22})
  box('marble', s * 12.5, 25, 1, 3, 8, 5, {roll: s * 12})
  bone('hand_' + side(s), s * 17, 30, -2, 'arm_' + side(s))
  box('ivory', s * 19, 31.5, -3, 5, 4, 5)
  tassel('tassel_' + side(s), s * 16, 29, -2, 'arm_' + side(s))
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'glide', length: 2, loop: true, travel: true},
  {key: 'bless', length: 3, gesture: true}, {key: 'banish', length: 1.8, trigger: true}, hit(), death(2.6)
 ],
 petals(p, forward, rise) {
  for (const s of sides) {
   p.turn('petal_low_' + side(s), 0, s * forward, s * rise)
   p.turn('petal_high_' + side(s), 0, s * forward * .8, s * rise * .8)
  }
 },
 idle(p, u) {
  p.move('heart', 0, 4 + 1.6 * wave(u))
  p.turn('head', 2 * wave(u, .1), 5 * wave(u, .2))
  p.turn('robe', 3 * wave(u, .2), 0, 2 * wave(u, .35))
  motion.petals(p, 4 * wave(u, .1), 6 * wave(u, .15))
  for (const s of sides) p.turn('arm_' + side(s), 4 * wave(u, .1), 0, s * 4 * wave(u, .25))
  swing(p, ['tassel_right', 'tassel_left'], u, 8, 6)
 },
 glide(p, u) {
  p.turn('heart', -12)
  p.move('heart', 0, 4 + wave(u))
  p.turn('head', 10)
  p.turn('robe', -12 + 5 * wave(u, .2))
  motion.petals(p, -22, 8 * wave(u))
  for (const s of sides) p.turn('arm_' + side(s), -18 + 5 * wave(u, .2), 0, -s * 8)
  swing(p, ['tassel_right', 'tassel_left'], u, 9, 4)
  for (const s of sides) p.turn('tassel_' + side(s), -14)
 },
 bless(p, u) {
  const k = hold(u, .05, .38, .66, .97)
  p.move('heart', 0, 4 + 4 * k)
  p.turn('head', -14 * k)
  motion.petals(p, -6 * k, 12 * k)
  for (const s of sides) {
   p.turn('arm_' + side(s), 26 * k, 0, s * 8 * k)
   p.turn('tassel_' + side(s), -26 * k + 8 * k * wave(u, 0, 3))
  }
 },
 banish(p, u) {
  const wind = hold(u, 0, .4, .46, .58), push = hold(u, .48, .58, .7, 1)
  p.move('heart', 0, 4 + 3 * wind, 4 * wind - 7 * push)
  p.turn('heart', 10 * wind - 12 * push)
  p.turn('robe', -8 * wind + 10 * push)
  motion.petals(p, -10 * wind + 4 * push, 14 * wind + 8 * push)
  for (const s of sides) {
   p.turn('arm_' + side(s), 10 * wind + 48 * push, 0, s * 10 * (wind + push))
   p.turn('tassel_' + side(s), -10 * wind - 40 * push)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 4)
  p.turn('heart', 10 * k, 0, 5 * k)
  p.turn('head', -6 * k)
  motion.petals(p, -10 * k, 6 * k)
 },
 death(p, u) {
  const sink = smooth(u / .75), close = smooth((u - .15) / .6)
  p.move('heart', 0, 4 - 3.4 * sink)
  p.turn('head', -11 * close)
  motion.petals(p, -34 * close, 0)
  for (const s of sides) {
   p.turn('arm_' + side(s), 0, 0, -s * 10 * close)
   p.turn('tassel_' + side(s), 0, 0, s * 10 * close)
  }
 }
}
