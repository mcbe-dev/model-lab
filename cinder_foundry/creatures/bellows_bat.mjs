import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, hit, death, recoil, flap} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('bellows_bat', {
  story: 'It roosts under the hottest flue and fans the coals with two riveted wings. The night crew calls it the draft.',
  role: 'Creature', health: 24, collision: {width: 1.6, height: 2.2}, yaw: .5, pitch: .16
 })
 bone('heart', 0, 24, 2, null)
 box('iron', 0, 23, 4, 11, 11, 12)
 box('guard', 0, 29, 5, 6, 2, 9)
 box('grate', 0, 17, 4, 7, 2, 8)
 box('iron', 0, 22, 12, 5, 5, 6)
 box('ivory', 0, 21.5, 16, 3, 3, 4)

 bone('head', 0, 27, -2)
 box('iron', 0, 27, -8, 13, 12, 11)
 for (let i = 0; i < 4; i++) box('red', 0, 34.2 + i % 2 * .5, -12.6 + i * 3.3, 14, 3, 3)
 box('mask', 0, 23.5, -15.5, 11, 7, 5)
 for (const s of sides) {
  box('eye', s * 4.2, 29, -13.7, 4, 4, 1)
  box('plate', s * 7, 28, -6, 2, 6, 6)
  box('ivory', s * 3.5, 19, -15, 2, 3, 2)
 }

 for (const s of sides) {
  bone('foot_' + side(s), s * 3.2, 18.5, 7)
  box('iron', s * 3.2, 15.5, 7, 4, 6, 4)
  for (const e of sides) box('ivory', s * 3.2 + e * 1.3, 12, 5.5, 2, 3, 3)
 }

 const web = (s, x, top, bottom, z, stripe) => {
  const h = Math.max(3, Math.round(top - bottom))
  box('web:' + Math.round(s * x - 1.5) + ':' + Math.round(top) + ':' + stripe, s * x, top - h / 2, z, 3, h, 1)
 }
 for (const s of sides) {
  bone('wing_' + side(s), s * 6.5, 28, 4)
  for (let i = 0; i < 6; i++) {
   const x = 8.5 + 3 * i
   web(s, x, 28.5 + (x - 6.5) * .5, 13 + 5 * Math.sin(Math.PI * (i + .5) / 6), 4, 1)
  }
  box('red', s * 15.5, 33, 4, 20, 3, 3, {roll: s * 26})
  box('plate', s * 6.8, 28.5, 4, 4, 5, 5)
  box('iron', s * 25, 26, 4.2, 2, 20, 2)
  box('plate', s * 25, 37.5, 4, 5, 5, 5)
  box('ivory', s * 25, 14, 4.2, 3, 5, 3)

  bone('tip_' + side(s), s * 25, 37.5, 4, 'wing_' + side(s))
  for (let i = 0; i < 5; i++) {
   const x = 28 + 3 * i
   web(s, x, 37 - (x - 25) * .5, 15 + i * .6 + 5 * Math.sin(Math.PI * (i + .5) / 5), 5.6, i > 0 ? 1 : 0)
  }
  box('red', s * 34, 33.2, 5.4, 17, 3, 3, {roll: -s * 26})
  box('iron', s * 42.3, 23, 5.6, 2, 10, 2)
  box('plate', s * 42, 29, 5.4, 4, 4, 4)
  box('ivory', s * 42.3, 16.5, 5.6, 3, 5, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'fan', length: 2.4, gesture: true}, hit, death(1.8)
 ],
 feet(p, pitch) {
  for (const s of sides) p.turn('foot_' + side(s), pitch)
 },
 idle(p, u) {
  p.move('heart', 0, 1 - 1.8 * wave(u, .12, 2))
  flap(p, u, 2, 19, 17)
  p.turn('head', 2 * wave(u, .1), 7 * wave(u))
  motion.feet(p, 5 * wave(u, .3, 2))
 },
 fly(p, u) {
  p.turn('heart', -12)
  p.move('heart', 0, 1 - 2 * wave(u, .12, 1))
  flap(p, u, 1, 25, 22)
  p.turn('head', 10)
  motion.feet(p, -24 + 4 * wave(u, .2))
 },
 fan(p, u) {
  const k = hold(u, .04, .2, .82, 1), gust = wave(u, .05, 4)
  p.turn('heart', 16 * k)
  p.move('heart', 0, 2 * k, 1.5 * k * gust)
  p.turn('head', -8 * k)
  motion.feet(p, 14 * k)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, s * k * (6 + 20 * gust), s * (17 + 5 * k + (1 - k) * 19 * wave(u, 0, 4)))
   p.turn('tip_' + side(s), 0, s * k * (10 + 16 * wave(u, .2, 4)), s * ((1 - k) * 14 * wave(u, .17, 4) - 4))
  }
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 16 * k, 0, 12 * k)
  p.move('heart', 0, 0, 2 * k)
  flap(p, u, 1, 12 * (1 - k), 17 + 22 * k)
  motion.feet(p, 18 * k)
 },
 death(p, u) {
  const fall = drop(u / .5), fold = smooth((u - .1) / .45), rest = smooth((u - .5) / .3)
  p.turn('heart', 12 * hold(u, 0, .2, .35, .5), 24 * fall)
  for (const s of sides) {
   p.turn('wing_' + side(s), -78 * fold, 0, s * (17 + 22 * hold(u, 0, .2, .4, .6) - 38 * rest))
   p.turn('tip_' + side(s), 0, 0, s * (-4 - 5 * rest))
  }
  p.turn('head', -3 * rest, 9 * rest)
  motion.feet(p, 30 * hold(u, 0, .2, .4, .55))
  p.land(fall)
 }
}
