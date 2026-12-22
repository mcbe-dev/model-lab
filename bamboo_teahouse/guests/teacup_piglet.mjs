import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, arc, bounce, hit, death} from '../beats.mjs'
import {ramps, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {cos, PI, max} = Math

const pigEars = ['ear_right', 'ear_left'], trotters = ['hand_right', 'hand_left']

export default {
 id: 'teacup_piglet',
 story: 'A piglet small enough to sleep in a teacup, and it insists on doing so. It hops the cup across the floor rather than climb out.',
 role: 'Juvenile', health: 8, collision: {width: .7, height: .9}, yaw: .5, pitch: .3,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 0, 0, null)
  drum('cupbase', 0, .5, 0, 9, 1)
  wall('cupside', 0, 1, 0, 5.5, 7, 1, 12)
  box('porcelain', 8, 5, 0, 1, 4, 2)
  for (const y of [3, 7]) box('porcelain', 7.2, y, 0, 2, 1, 2)
  bone('piglet', 0, 6, 0)
  box('piglet', 0, 9.5, 0, 6, 6, 6)
  box('pigsnout', 0, 9, -3.5, 4, 3, 1)
  gaze('piglet', 2, 11.5, -3, {eye: 'bead', lid: 'piglet', w: 1, h: 2})
  box('leafblade', -1, 13, .5, 3, 1, 4, {yaw: 20, roll: 10})
  for (const s of sides) {
   bone('ear_' + side(s), s * 2, 12.5, 0, 'piglet')
   box('pigear', s * 3, 13, 0, 2, 1, 3, {roll: -s * 25})
   bone('hand_' + side(s), s * 2, 9.5, -3, 'piglet')
   box('trotter', s * 2, 9, -6.3, 2, 2, 2)
  }
  bone('tail', 0, 10, 3, 'piglet')
  box('piglet', 0, 11, 3.5, 1, 2, 1)
 },
 coats: {
  leafblade: solid('stalk', 4),
  piglet: solid('pink', 3, {grain: .2}),
  pigsnout: f => f.side === 1 && f.y === 1 && (f.x === 1 || f.x === f.W - 2) ? ramps.pink[0] : ramps.pink[f.side === 1 ? 2 : 3],
  pigear: solid('pink', 2),
  trotter: solid('pink', 1)
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.6, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
   {key: 'dunk', length: 2.6, gesture: true}, hit(), {...death(2), settle: ['heart']}
  ],
  idle(p, u, t) {
   p.move('piglet', 0, .4 * breath(u))
   p.turn('heart', 0, 0, 1.2 * wave(u))
   pigEars.forEach((ear, i) => p.turn(ear, 6 * wave(u, .2 + i * .1), 0, (i ? 1 : -1) * 4 * bounce(u, .5 + i * .2, .03)))
   trotters.forEach((hand, i) => p.move(hand, 0, .5 * max(0, wave(u, i * .5, 4)) * hold(u, .1, .15, .32, .36)))
   p.turn('tail', 0, 0, 20 * wave(u, 0, 3))
   p.blink(t, .7, 2)
  },
  hop(p, u) {
   const air = arc((u - .05) / .7), squash = bounce(u, .9, .1)
   p.move('heart', 0, 6 * air)
   p.turn('heart', -8 * air * cos(PI * unit((u - .05) / .7)), 0, 3 * wave(u))
   p.move('piglet', 0, -.8 * squash + .6 * air)
   pigEars.forEach((ear, i) => p.turn(ear, -16 * air + 6 * squash, 0, (i ? 1 : -1) * 8 * air))
   p.turn('tail', 0, 0, 30 * air)
  },
  dunk(p, u, t) {
   const duck = hold(u, .1, .22, .5, .6), pop = bounce(u, .62, .08)
   p.move('piglet', 0, -3.6 * duck + 1.6 * pop)
   for (const hand of trotters) p.move(hand, 0, 1.6 * duck)
   pigEars.forEach((ear, i) => p.turn(ear, -20 * pop + 12 * hold(u, .66, .72, .8, .9) * wave(u, i * .25, 5)))
   p.turn('heart', 0, 0, 2 * duck * wave(u, 0, 6))
   p.shut(hold(u, .12, .18, .58, .64))
  },
  hit(p, u) {
   const k = breath(u)
   p.turn('heart', 0, 0, 6 * k * wave(u, 0, 2))
   p.move('piglet', 0, -1.4 * k)
   for (const ear of pigEars) p.turn(ear, 14 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const rock = hold(u, 0, .12, .16, .28), fall = unit((u - .2) / .34) ** 2, thud = bounce(u, .6, .06), limp = smooth((u - .5) / .3)
   p.turn('heart', 0, 0, -6 * rock + 90 * fall - 6 * thud)
   p.move('piglet', 0, 1.6 * limp)
   p.turn('piglet', 0, 0, -10 * limp)
   for (const ear of pigEars) p.turn(ear, 16 * limp)
   for (const hand of trotters) p.move(hand, 0, -.6 * limp, -.4 * limp)
   p.shut(smooth((u - .46) / .14))
  }
 }
}
