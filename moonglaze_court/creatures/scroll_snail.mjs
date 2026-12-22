import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'

export const id = 'scroll_snail'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A snail carries the court records in its shell. Each turn of the spiral holds one year.',
  role: 'Creature', health: 22, collision: {width: 1.1, height: 1.6}, yaw: .78, pitch: .24
 })
 bone('heart', 0, 4, 2, null)
 box('marble', 0, 3, 3, 14, 6, 28)
 box('ivory', 0, 1, 19, 10, 2, 9)
 box('marble', 0, 7, 3, 11, 3, 18)

 bone('head', 0, 5, -9)
 box('marble', 0, 5.5, -13, 13, 9, 11)
 box('marble', 0, 8, -10, 11, 6, 12, {pitch: -14})
 box('muzzle', 0, 4.5, -18.5, 10, 6, 2)
 for (const s of sides) {
  bone('stalk_' + side(s), s * 4, 11, -14, 'head')
  box('ivory', s * 4.3, 15, -14, 3, 9, 3, {roll: -s * 5})
  box('marble', s * 5, 21, -14, 6, 6, 5)
  box('eye', s * 5, 21, -16, 4, 4, 3)
 }

 bone('shell', 0, 8, 5)
 box('glaze', 0, 18, 6, 12, 20, 20)
 box('scroll', 0, 18, 6, 16, 18, 18)
 box('glaze', 0, 18, 6, 14, 20, 16)
 box('crest', 0, 17, -4.4, 11, 13, 2)
 box('crest', 0, 17, 16.4, 11, 13, 2)
 box('marble', 0, 28.3, 6, 10, 2, 10)
 lotus(0, 29, 6)
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'crawl', length: 2, loop: true, travel: true},
  {key: 'tuck', length: 3, gesture: true}, hit(), death(2)
 ],
 stalks(p, pitch, roll) {
  for (const s of sides) p.turn('stalk_' + side(s), pitch, 0, -s * roll)
 },
 idle(p, u) {
  p.turn('head', 0, 5 * wave(u))
  p.turn('stalk_right', 7 * wave(u, .1), 0, 5 * wave(u, .2))
  p.turn('stalk_left', 7 * wave(u, .4), 0, 5 * wave(u, .6))
  p.turn('shell', 0, 0, 1.5 * wave(u, .2))
 },
 crawl(p, u) {
  p.move('head', 0, .3 * breath(2 * u), -1.6 * breath(u))
  p.move('shell', 0, .4 * breath(2 * u), -.8 * breath(u - .2))
  p.turn('shell', 3 * wave(u, .25))
  motion.stalks(p, 10 * wave(u, .15), 4)
 },
 tuck(p, u) {
  const k = hold(u, .05, .25, .66, .95)
  p.move('head', 0, -.5 * k, k)
  p.move('shell', 0, -.8 * k + .3 * k * wave(u, 0, 6))
  motion.stalks(p, -66 * k, 3 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, 0, k)
  motion.stalks(p, -28 * k, 0)
  p.turn('shell', 0, 0, 3 * k)
 },
 death(p, u) {
  const k = smooth(u / .7)
  p.move('head', 0, -.5 * k)
  p.move('shell', 0, -k)
  p.turn('shell', 0, 0, 5 * smooth((u - .4) / .4))
  motion.stalks(p, -74 * k, 14 * k)
 }
}
