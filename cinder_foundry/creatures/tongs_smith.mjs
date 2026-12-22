import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, hit, death, recoil, kneel} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {abs} = Math

export function model(creature) {
 const {bone, box} = creature('tongs_smith', {
  story: 'A thin automaton in a leather apron. It has held the same ingot since the first pour and checks the color every few minutes.',
  role: 'Creature', health: 40, collision: {width: 1.2, height: 4}, yaw: -.5, pitch: .18
 })
 bone('heart', 0, 29, 0, null)
 box('iron', 0, 29.5, 0, 10, 4, 6)
 box('iron', 0, 33, 0, 6, 5, 5)
 box('iron', 0, 39.5, 0, 12, 9, 7)
 box('red', 0, 38.5, -4, 8, 9, 1)
 box('guard', 0, 39, 5, 9, 10, 3)
 box('grate', 0, 38, 6.8, 5, 5, 1)
 box('iron', 0, 46, 0, 4, 4, 4)
 for (const s of sides) {
  box('red', s * 3, 43.8, -2.8, 2, 2, 4)
  box('ivory', s * 6.5, 43.8, 0, 5, 3, 9)
 }
 bone('apron', 0, 33.5, -4)
 box('apron', 0, 24.5, -4.6, 12, 18, 1)
 for (const s of sides) box('ivory', s * 5, 32.5, -4.4, 3, 3, 2)

 bone('head', 0, 47.5, 0)
 box('iron', 0, 54, 0, 13, 12, 12)
 box('mask', 0, 53.5, -7, 14, 12, 3)
 box('red', 0, 60.8, -1, 14, 2, 13)
 box('ivory', -4, 63.7, 3, 4, 4, 4)
 box('ivory', 3.5, 64.2, 3, 4, 5, 4)
 box('ivory', -4, 59, 7.5, 4, 5, 3)
 for (const s of sides) {
  box('ivory', s * 7.4, 54, 0, 2, 6, 6)
  box('plate', s * 8.6, 54, 0, 1, 3, 3)
 }

 for (const s of sides) {
  bone('arm_' + side(s), s * 8.6, 41.5, 0)
  box('iron', s * 9.4, 35, 0, 4, 15, 4)
 }
 bone('forearm_right', -9.4, 29.5, 0, 'arm_right')
 box('slate', -9.4, 28.5, 0, 5, 5, 5)
 box('plate', -9.4, 25.5, 0, 7, 2, 7)
 box('red', -9.4, 20.5, 0, 6, 9, 6)
 box('ivory', -9.4, 16, 0, 7, 2, 7)
 box('slate', -9.4, 12.5, 0, 4, 6, 5)
 bone('forearm_left', 9.4, 29.5, 0, 'arm_left')
 box('slate', 9.4, 29.5, -.5, 5, 5, 6)
 box('iron', 9.4, 29.5, -5, 3, 3, 6)
 box('plate', 9.4, 29.5, -6, 7, 7, 2)
 box('red', 9.4, 29.5, -10.5, 6, 6, 8)
 bone('tongs', 9.4, 29.5, -17, 'forearm_left')
 box('ivory', 9.4, 29.5, -17.3, 5, 5, 5)
 box('red', 9.4, 33, -17, 2, 13, 2)
 box('slate', 9.4, 40.5, -17, 5, 4, 3)
 for (const s of sides) {
  box('slate', 9.4 + s * 3.4, 44.5, -17, 2, 8, 3, {roll: -s * 42})
  box('slate', 9.4 + s * 6, 50.5, -17, 2, 8, 3)
  box('slate', 9.4 + s * 5.2, 55, -17, 2, 4, 3, {roll: s * 30})
 }
 box('gold', 9.4, 51, -17, 10, 4, 12)
 box('gold', 9.4, 53.5, -17, 8, 1, 10)

 for (const s of sides) {
  bone('leg_' + side(s), s * 3.6, 28, 0)
  box('iron', s * 3.6, 21.5, 0, 4, 13, 4)
  bone('shin_' + side(s), s * 3.6, 16, 0, 'leg_' + side(s))
  box('ivory', s * 3.6, 15.8, 0, 5, 4, 5)
  box('iron', s * 3.6, 11.5, 0, 4, 5, 4)
  box('plate', s * 3.6, 9, 0, 6, 2, 6)
  box('vent', s * 3.6, 6, 0, 5, 5, 5)
  box('slate', s * 3.6, 2, -1, 6, 4, 8)
  for (const e of sides) box('ivory', s * 3.6 + e * 1.7, 1.5, -6, 3, 3, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'quench', length: 2, trigger: true}, {key: 'inspect', length: 3.2, gesture: true}, hit, death(2.4)
 ],
 idle(p, u) {
  p.turn('head', 2 * wave(u, .1), 7 * wave(u))
  p.turn('arm_right', 3 * wave(u, .2), 0, -2 - 1.5 * breath(u))
  p.turn('forearm_right', 4 + 3 * wave(u, .3))
  p.turn('arm_left', 3 * wave(u, .1))
  p.turn('forearm_left', -2 * wave(u, .2))
  p.turn('apron', 1 + wave(u, .3))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 20 * wave(u, delay) + 8 * lift(u, delay))
   p.turn('shin_' + side(s), -6 - 28 * lift(u, delay))
  }
  p.turn('apron', 12 + 9 * abs(wave(u, .03)))
  p.turn('heart', -3, 3 * wave(u, 0))
  p.turn('head', 3, -3 * wave(u))
  p.turn('arm_right', 18 * wave(u), 0, -3)
  p.turn('forearm_right', 14 + 8 * wave(u, .1))
  p.turn('arm_left', -6 * wave(u))
  p.turn('forearm_left', 3 * wave(u, .1, 2))
  p.land(1, /shin_/)
 },
 quench(p, u) {
  const wind = hold(u, 0, .28, .34, .48), dip = hold(u, .36, .5, .74, 1), sizzle = dip * wave(u, 0, 14)
  const lean = 5 * wind - 16 * dip
  p.turn('heart', lean, -8 * wind + 8 * dip)
  for (const s of sides) p.turn('leg_' + side(s), -lean + s * 7 * dip)
  p.turn('apron', 5 * wind + 14 * dip)
  p.turn('head', -4 * wind - 6 * dip, -8 * dip)
  p.turn('arm_left', 16 * wind + 46 * dip)
  p.turn('forearm_left', 8 * wind - 34 * dip + sizzle)
  p.turn('tongs', -24 * wind - 84 * dip)
  p.turn('arm_right', -14 * wind - 24 * dip, 0, -10 * dip)
  p.turn('forearm_right', 26 * dip + 10 * wind)
  p.land(1, /shin_/)
 },
 inspect(p, u) {
  const k = hold(u, .06, .28, .74, .96)
  p.turn('arm_left', 22 * k)
  p.turn('forearm_left', -14 * k)
  p.turn('tongs', -8 * k, 40 * k * wave(u, .25, 2) * hold(u, .25, .4, .6, .75))
  p.turn('head', 5 * k, -15 * k, 9 * k * wave(u, .1, 1.5))
  p.turn('arm_right', 10 * k, 0, -6 * k - 2)
  p.turn('forearm_right', 4 + 50 * k)
  p.turn('apron', 1)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 9 * k)
  for (const s of sides) p.turn('leg_' + side(s), -9 * k)
  p.turn('apron', 3 * k)
  p.turn('head', 6 * k, 10 * k)
  p.turn('arm_right', 20 * k, 0, -14 * k)
  p.turn('arm_left', 9 * k)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const sway = hold(u, 0, .12, .18, .3), knees = drop((u - .18) / .24), bow = smooth((u - .42) / .34)
  const lean = 6 * sway - 20 * bow
  p.turn('heart', lean)
  for (const s of sides) p.turn('leg_' + side(s), -lean)
  kneel(p, knees)
  p.turn('apron', 4 + 19 * bow)
  p.turn('head', 5 * sway - 19 * bow, 0, 5 * bow)
  p.turn('arm_right', 18 * bow, 0, -8 * sway - 5 * bow)
  p.turn('arm_left', 8 * sway + 20 * bow)
  p.turn('forearm_left', -12 * knees - 6 * bow)
  p.turn('tongs', -74 * bow)
  p.land()
 }
}
