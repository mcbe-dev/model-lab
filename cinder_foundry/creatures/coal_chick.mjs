import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, hit, death, recoil} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('coal_chick', {
  story: 'It hatched in the coal bin and the red comb came in by morning. Every spark on the floor is worth a peck.',
  role: 'Juvenile', health: 6, collision: {width: .7, height: 1.2}, yaw: .5, pitch: .2
 })
 bone('heart', 0, 8, 0, null)
 box('bib', 0, 8, .5, 11, 9, 10)
 box('iron', 0, 10.5, 6.5, 7, 4, 3)
 box('iron', 0, 12, 8.5, 5, 3, 3)
 bone('head', 0, 12.5, 0)
 box('iron', 0, 17.8, 0, 13, 10, 12)
 box('red', 0, 24, -1, 4, 3, 9)
 box('red', 0, 26.5, .5, 4, 3, 5)
 box('red', 0, 28.5, 1.5, 3, 2, 3)
 for (const s of sides) box('eye', s * 4, 19, -6.2, 3, 4, 1)
 box('bill', 0, 17, -8.2, 4, 2, 5)
 bone('bill', 0, 15.5, -5.5, 'head')
 box('bill', 0, 15.2, -7.4, 3, 1, 4)
 for (const s of sides) {
  bone('wing_' + side(s), s * 5.8, 11.5, 0)
  box('red', s * 7.2, 8.8, .5, 3, 6, 8)
  box('red', s * 7.2, 5.4, 2, 2, 2, 5)
  bone('leg_' + side(s), s * 2.8, 4.5, .5)
  box('bill', s * 2.8, 2.6, .5, 2, 4, 2)
  for (const e of [-1, 0, 1]) box('bill', s * 2.8 + e * 1.6, .5, -1.2 - (e ? 0 : 1), 1, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'peck', length: 2, gesture: true}, hit, death(1.4)
 ],
 lean(p, pitch) {
  p.turn('heart', pitch)
  for (const s of sides) p.turn('leg_' + side(s), -pitch)
 },
 wings(p, roll) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * roll)
 },
 idle(p, u) {
  p.turn('head', 0, 12 * hold(u, .12, .2, .4, .48) - 12 * hold(u, .55, .63, .82, .9))
  p.move('head', 0, .3 * breath(2 * u))
  motion.wings(p, 4 * breath(2 * u) + 14 * hold(u, .42, .46, .5, .56))
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 6 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 24 * wave(u, delay), 0, -6 * wave(u, .25))
   p.move('leg_' + side(s), 0, 1.1 * lift(u, delay) - 1.1)
  }
  p.move('head', 0, .4, -.8 * wave(u, .1, 2))
  motion.wings(p, 12 + 10 * wave(u, 0, 2))
  p.land(1, /leg_/)
 },
 peck(p, u) {
  const k = hold(u, .04, .24, .72, .95), tap = k * lift(u, .1, 5)
  motion.lean(p, -46 * k - 12 * tap)
  p.turn('bill', -14 * k * (1 - lift(u, .1, 5)))
  motion.wings(p, 16 * k + 8 * tap)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.lean(p, 16 * k)
  motion.wings(p, 60 * k)
  p.turn('bill', -18 * k)
  p.land(1, /leg_/)
  p.move('heart', 0, 2.5 * k)
 },
 death(p, u) {
  const hop = hold(u, 0, .14, .16, .34), fall = drop((u - .14) / .32), rest = smooth((u - .45) / .3)
  p.turn('heart', 90 * fall - 9 * bounce(u, .55, .09))
  p.turn('head', 0, 8 * rest)
  p.turn('bill', -16 * rest)
  for (const s of sides) p.turn('leg_' + side(s), 12 * hop - (s > 0 ? 16 : 30) * rest)
  motion.wings(p, 40 * hop + 46 * rest)
  p.land()
  p.move('heart', 0, 3 * hop)
 }
}
