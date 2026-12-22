import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, recoil, hit, death, flap} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('bolt_beetle', {
  story: 'A rhinoceros beetle that grew a hex bolt for a horn. It shoves stray ingots back into line and airs its glowing wing cases when the shop gets too hot.',
  role: 'Creature', health: 26, collision: {width: 1.1, height: 1.2}, yaw: .7, pitch: .3
 })
 bone('heart', 0, 6, 2, null)
 box('iron', 0, 6.5, 5, 12, 6, 16)
 box('lava', 0, 9.6, 5, 8, 1, 13)
 box('slate', 0, 3, 5, 9, 1, 13)
 for (const s of sides) {
  bone('case_' + side(s), s * .5, 12, -2.5)
  box('guard', s * 3.5, 10.5, 5, 6, 3, 16)
  box('red', s * 6.8, 9, 5, 1, 4, 14)
 }
 bone('head', 0, 7, -3)
 box('iron', 0, 7, -6.5, 10, 6, 7)
 box('red', 0, 10.5, -6.5, 11, 2, 8)
 box('slate', 0, 5.5, -10.5, 6, 3, 2)
 for (const s of sides) box('eye', s * 3.6, 8, -10.2, 2, 2, 1)
 bone('horn', 0, 11, -8, 'head')
 const lean = {pitch: -18, pivot: [0, 11, -8]}
 box('steel', 0, 15, -8.5, 3, 9, 3, lean)
 box('plate', 0, 20, -8.5, 7, 3, 7, lean)
 box('steel', 0, 20, -8.5, 5, 3, 5, {...lean, yaw: 45})
 for (const s of sides) [-4, 1.5, 7].forEach((z, i) => {
  bone('leg_' + i + '_' + side(s), s * 5, 5, z)
  box('red', s * 7.5, 5, z, 5, 2, 2)
  box('slate', s * 10.5, 2.5, z, 2, 5, 2)
  box('ivory', s * 10.5, .5, z - .5, 3, 1, 2)
 })
}

const beetleLegs = sides.flatMap(s => [0, 1, 2].map(i => ({bone: 'leg_' + i + '_' + side(s), s, i})))

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'scuttle', length: .7, loop: true, travel: true},
  {key: 'vent', length: 2.6, gesture: true}, hit, death(2)
 ],
 cases(p, open, flap = 0) {
  for (const s of sides) p.turn('case_' + side(s), 0, 0, s * (open + flap))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * breath(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u))
  p.turn('horn', 3 * lift(u, .4, 1) ** 6)
  motion.cases(p, 3 * hold(u, .6, .64, .7, .76))
  for (const {bone, s, i} of beetleLegs) p.turn(bone, 0, 0, s * 2 * wave(u, i * .2))
 },
 scuttle(p, u) {
  for (const {bone, s, i} of beetleLegs) {
   const delay = (i + (s > 0 ? 0 : 1)) % 2 ? .5 : 0
   p.turn(bone, 0, 14 * wave(u, delay), -s * 12 * lift(u, delay))
  }
  p.turn('heart', 0, 2 * wave(u, .25, 2), 2 * wave(u, .25, 2))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  p.land(1, /leg_/)
 },
 vent(p, u) {
  const k = hold(u, .06, .24, .76, .94), buzz = k * wave(u, 0, 16)
  motion.cases(p, 46 * k, 4 * buzz)
  p.turn('heart', -5 * k)
  for (const {bone, s} of beetleLegs) p.turn(bone, 0, 0, s * 4 * k)
  p.turn('head', 6 * k)
  p.turn('horn', 6 * k)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 8 * k, 0, 5 * k)
  p.move('heart', 0, 0, 1.4 * k)
  p.turn('head', 10 * k)
  motion.cases(p, 14 * k)
  for (const {bone, s} of beetleLegs) p.turn(bone, 0, 0, -s * 10 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const rear = hold(u, 0, .14, .2, .32), flip = smooth((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', 10 * rear, 0, 92 * flip - 5 * bounce(u, .58, .07))
  for (const {bone, s, i} of beetleLegs) p.turn(bone, 0, (i - 1) * 10 * rest, s * (10 * rear + 24 * rest * (1 + .2 * wave(u, i * .3, 3) * (1 - rest))))
  motion.cases(p, 12 * rear)
  p.turn('head', -14 * rest)
  p.land()
 }
}
