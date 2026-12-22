import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, hit, death, recoil} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('slag_snail', {
  story: 'A bead of slag crawled under a discarded boiler lid and stayed. It leaves a warm trail that the chick follows.',
  role: 'Creature', health: 18, collision: {width: 1.2, height: 1.4}, yaw: .7, pitch: .26
 })
 bone('heart', 0, 2, 2, null)
 box('slag', 0, 4.5, 2, 13, 5, 25)
 bone('skirt_front', 0, 1, -8)
 box('lava', 0, 1, -7, 17, 2, 17)
 box('lava', -3, 1, -16.5, 8, 2, 3)
 bone('skirt_rear', 0, 1, 8)
 box('lava', 0, 1, 8, 18, 2, 13)
 box('lava', 3, 1, 17, 11, 2, 6)
 bone('tail', 0, 4, 13)
 box('slag', 0, 5.5, 16, 10, 5, 5)
 box('slag', 0, 4.2, 20, 7, 3, 4)

 bone('head', 0, 7, -9)
 box('slag', 0, 10, -12, 13, 13, 8)
 for (const s of sides) box('eye', s * 3.6, 10.5, -16.2, 3, 5, 1)
 for (const s of sides) {
  bone('stalk_' + side(s), s * 3.6, 16, -11.5, 'head')
  box('lava', s * 3.6, 19, -11.5, 2, 6, 2)
  box('lamp', s * 3.6, 24, -11.5, 5, 5, 5)
 }
 bone('shell', 0, 7, 4)
 box('iron', 0, 12.5, 4, 14, 12, 15)
 box('red', 0, 19.5, 4, 12, 3, 13)
 box('plate', 0, 21.8, 4, 7, 2, 7)
 box('guard', 0, 13, -4.2, 12, 11, 2)
 box('guard', 0, 12.5, 12.2, 12, 11, 2)
 for (const s of sides) {
  box('stripes', s * 7.3, 11.5, 4, 2, 7, 11)
  box('red', s * 6.4, 17.5, 4, 3, 3, 14)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'crawl', length: 1.6, loop: true, travel: true},
  {key: 'simmer', length: 2.4, gesture: true}, hit, death(2)
 ],
 stalks(p, pitch, spread) {
  for (const s of sides) p.turn('stalk_' + side(s), pitch, 0, -s * spread)
 },
 ooze(p, u, amount) {
  p.grow('skirt_front', 1 + amount * wave(u), 1, 1 + amount * wave(u, .25))
  p.grow('skirt_rear', 1 + amount * wave(u, .4), 1, 1 + amount * wave(u, .65))
 },
 idle(p, u) {
  motion.ooze(p, u, .03)
  p.turn('head', 0, 5 * wave(u))
  motion.stalks(p, 5 * wave(u, .1, 2), 3 + 4 * wave(u, .2))
  p.move('shell', 0, .4 * breath(u))
 },
 crawl(p, u) {
  motion.ooze(p, u, .06)
  p.move('head', 0, 0, -.5 + .9 * wave(u))
  p.turn('head', 0, 2 * wave(u, .2))
  motion.stalks(p, -8 + 7 * wave(u, .15), 3)
  p.move('shell', 0, .5 * breath(u), .6 * wave(u, .3))
  p.turn('shell', 0, 0, 2 * wave(u, .1))
  p.turn('tail', 0, 5 * wave(u, .4))
 },
 simmer(p, u) {
  const k = hold(u, .05, .2, .78, .98)
  motion.ooze(p, 5 * u, .05 * k)
  p.move('shell', 0, k * (1.2 + 1.4 * breath(6 * u)))
  p.turn('shell', 0, 0, 4 * k * wave(u, .1, 6))
  p.turn('head', 5 * k, 5 * k * wave(u, 0, 2))
  for (const s of sides) p.turn('stalk_' + side(s), 8 * k * wave(u, s * .25, 4), 0, -s * 14 * k)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.ooze(p, u, .08 * k)
  p.turn('head', 5 * k)
  motion.stalks(p, 22 * k, 10 * k)
  p.move('shell', 0, 1.2 * k)
 },
 death(p, u) {
  const gasp = hold(u, 0, .14, .2, .38), melt = smooth((u - .16) / .5), droop = smooth((u - .3) / .4)
  p.grow('skirt_front', 1 + .16 * melt, 1 - .3 * melt, 1 + .12 * melt)
  p.grow('skirt_rear', 1 + .2 * melt, 1 - .3 * melt, 1 + .16 * melt)
  p.turn('head', 7 * gasp - 3 * droop, 4 * droop)
  p.move('shell', 0, 1.2 * gasp)
  p.turn('shell', 0, 0, 3 * gasp)
  for (const s of sides) p.turn('stalk_' + side(s), 12 * gasp - 50 * droop, 0, -s * (6 * gasp + 24 * droop))
  p.land()
 }
}
