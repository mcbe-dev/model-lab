import {sides} from '../kit.mjs'
import {wave, lift, breath, hold, bounce, hit, death, four, diagonal, flinch, topple} from '../beats.mjs'
import {ramps, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const arms = ['arm_right', 'arm_left']

export default {
 id: 'chopstick_mantis',
 story: 'A mantis that took up chopsticks and never put them down. It will hand a dumpling to anyone who waits patiently, and to no one who reaches for it.',
 role: 'Creature', health: 10, collision: {width: .8, height: 1.2}, yaw: .9, pitch: .26,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 8, 2, null)
  box('mantis', 0, 9, 7, 5, 4, 11, {pitch: 10})
  box('mantis', 0, 12, -2, 3, 3, 7, {pitch: 35})
  bone('head', 0, 14.5, -5)
  box('mantishead', 0, 16, -5.5, 6, 4, 3)
  box('mantis', 0, 13.5, -6, 2, 2, 2)
  for (const s of sides) box('mantisleg', s * 1.4, 19.6, -5.5, 1, 4, 1, {roll: -s * 22})
  sideGaze('head', 3, 16.5, -5.5, {eye: 'eye', lid: 'mantishead', h: 3, d: 3})
  for (const s of sides) {
   const elbow = [s * 2, 14.5, -9.5]
   bone('arm_' + side(s), s * 2, 13, -4)
   box('mantis', s * 2, 13.6, -6.8, 2, 2, 6, {pitch: 25})
   box('chopstick', s * 2, 14.5, -15.5, 1, 1, 12, {pitch: -12, pivot: elbow})
   box('lacquer', s * 2, 14.5, -11, 1, 1, 3, {pitch: -12, pivot: elbow})
  }
  bone('morsel', 0, 12, -19.5, 'arm_right')
  box('dough', 0, 12, -19.8, 3, 3, 3)
  box('scallion', 0, 13.8, -19.8, 1, 1, 1)
  for (const s of sides) for (const [name, z] of [['front', 1], ['rear', 6]]) {
   bone('leg_' + name + '_' + side(s), s * 1.5, 8, z)
   box('mantisleg', s * 4, 8.5, z, 5, 1, 1, {roll: -s * 35})
   box('mantisleg', s * 6.5, 3.5, z, 1, 7, 1)
  }
 },
 coats: {
  mantis: f => f.side < 4 && f.x % 3 === 2 && f.W > 6 ? ramps.stalk[2] : shade('stalk', 3, f, {grain: .25}),
  mantishead: f => f.side === 1 && f.y === f.H - 1 ? ramps.stalk[2] : shade('stalk', 4, f, {grain: .2}),
  mantisleg: solid('stalk', 2, {grain: .2})
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1, loop: true, settle: ['heart']},
   {key: 'offer', length: 2.8, gesture: true}, hit(), death(2.2)
  ],
  idle(p, u, t) {
   p.turn('heart', 0, 3 * wave(u, .1), 4 * wave(u))
   for (const leg of four) p.turn(leg, 0, 0, -4 * wave(u))
   p.turn('head', 2 * wave(u, .2), 14 * hold(u, .3, .34, .52, .56) - 10 * hold(u, .7, .73, .86, .9), 6 * wave(u, .3))
   const click = bounce(u, .62, .02) + bounce(u, .68, .02)
   for (const [i, arm] of arms.entries()) p.turn(arm, 3 * breath(u), (i ? -1 : 1) * 3 * click)
   p.blink(t, 1.2, 2.6)
  },
  walk(p, u) {
   p.turn('heart', 0, 2 * wave(u), 3 * wave(u, .25))
   for (const leg of four) {
    const reach = leg.includes('front') ? 24 : 28
    p.turn(leg, 0, (leg.endsWith('right') ? -1 : 1) * reach * wave(u, diagonal(leg)))
    p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
   }
   for (const arm of arms) p.turn(arm, 4 + 3 * wave(u, .2, 2))
   p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  },
  offer(p, u, t) {
   const lift_ = hold(u, .1, .3, .66, .84), show = hold(u, .3, .38, .58, .64), click = bounce(u, .2, .025) + bounce(u, .26, .025)
   for (const [i, arm] of arms.entries()) p.turn(arm, 26 * lift_ - 6 * show, (i ? -1 : 1) * 3 * click)
   p.turn('morsel', -26 * lift_ + 6 * show, 40 * show)
   p.turn('heart', -4 * lift_)
   p.turn('head', 10 * lift_ - 6 * show, 0, 12 * show)
   p.blink(t, 1.5)
  },
  hit(p, u) {
   const k = flinch(p, u)
   for (const arm of arms) p.turn(arm, 18 * k)
   p.turn('morsel', -18 * k)
  },
  death(p, u) {
   const {limp} = topple(p, u)
   for (const arm of arms) p.turn(arm, 16 * hold(u, 0, .15, .3, .5) - 14 * limp)
   p.turn('morsel', 14 * limp)
  }
 }
}
