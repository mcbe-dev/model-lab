import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, hit, death, four, trot, flinch, topple, bow, hipsAt, earFlick} from '../beats.mjs'
import {ramps, grain, shade, solid, center, ringed} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const tanukiHips = hipsAt(-3.5, 6.5)

export default {
 id: 'abacus_tanuki',
 story: 'A tanuki who keeps the teahouse accounts on an abacus strapped to its back. The beads click by themselves whenever someone forgets to pay.',
 role: 'Creature', health: 18, collision: {width: .8, height: 1.2}, yaw: .58, pitch: .24,
 build({bone, box, gaze}) {
  bone('heart', 0, 8, 1, null)
  box('tanuki', 0, 10.5, 1.5, 9, 7, 14)
  box('tanukimuzzle', 0, 9.5, -5.8, 6, 4, 1)
  bone('abacus', 0, 14, 2)
  for (const y of [14.5, 18.5]) box('packframe', 0, y, 2, 11, 1, 2)
  for (const s of sides) box('packframe', s * 5, 16.5, 2, 1, 3, 2)
  ;[[15.5, 'lacquer', [-3, -2, 1, 3]], [17.5, 'jade', [-3, 0, 1, 2]]].forEach(([y, paint, xs], r) => {
   bone('beads_' + r, 0, y, 2, 'abacus')
   for (const x of xs) box(paint, x, y, 2, 1, 1, 2)
  })
  bone('head', 0, 13, -5)
  box('tanukihead', 0, 14, -8.5, 9, 7, 6)
  box('tanukimuzzle', 0, 12.5, -12.5, 4, 3, 2)
  box('nose', 0, 13.5, -13.8, 2, 1, 1)
  gaze('head', 2.5, 15, -11.5, {eye: 'ember', lid: 'tanukihead', w: 1, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.5, 17.5, -8, 'head')
   box('tanukiear', s * 3.5, 18.5, -8, 2, 2, 1)
  }
  for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6.5]]) {
   bone('leg_' + name + '_' + side(s), s * 2.8, 8, z)
   box('tanukileg', s * 2.8, 4, z, 3, 8, 3)
  }
  bone('tail', 0, 12, 8.5)
  box('tanukitail', 0, 11, 11.5, 4, 4, 6, {pitch: 15})
 },
 coats: {
  tanuki(f) {
   if (f.side === 5) return grain('ink', 3, f, .25)
   if (f.side < 4 && f.y >= f.H - 2) return grain('ink', 3, f, .25)
   return shade('wood', 4, f, {grain: .25})
  },
  // Tanuki face: a dark mask across the eyes with a pale bridge above the nose.
  tanukihead(f) {
   const {y, side} = f
   if (side === 1 && (y === 2 || y === 3) && center(f) >= 1) return grain('ink', 2, f, .2)
   if (side === 1 && y >= 5) return grain('dough', 3, f, .2)
   return shade('wood', 4, f, {grain: .25})
  },
  tanukimuzzle: solid('dough', 3, {grain: .22}),
  tanukiear: f => f.side === 1 && f.y > 0 ? ramps.ink[1] : grain('ink', 3, f, .2),
  tanukileg: solid('ink', 2, {grain: .22}),
  tanukitail: f => ringed(f, 'wood', 4, 'ink', 2)
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .7, loop: true, settle: ['heart']},
   {key: 'tally', length: 3.2, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1), 8 * wave(u, .25), 3 * wave(u, .4))
   p.turn('abacus', 0, 0, wave(u, .3))
   p.move('beads_0', 1 * smooth((u - .3) / .04) * (1 - smooth((u - .8) / .04)))
   p.turn('tail', 0, 10 * wave(u, .2))
   earFlick(p, u, .5)
   p.blink(t, 1, 2.7)
  },
  walk(p, u) {
   trot(p, u, {swing: 24, rise: 1.1})
   p.turn('heart', 1.2 * wave(u, .25, 2), 2 * wave(u), 1.5 * wave(u))
   p.turn('abacus', 0, 0, 2 * wave(u, .3))
   for (const [i, row] of ['beads_0', 'beads_1'].entries()) p.move(row, .4 * wave(u, .3 + i * .2))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   p.turn('tail', 0, 14 * wave(u, .15))
  },
  tally(p, u, t) {
   const sit = hold(u, .06, .2, .74, .9), look = hold(u, .14, .26, .66, .78)
   bow(p, 14 * sit, tanukiHips)
   p.turn('head', 4 * sit + 4 * look, 20 * look, 8 * look)
   const flick = (at, dir) => dir * smooth((u - at) / .03)
   p.move('beads_0', flick(.3, 1) + flick(.42, -.5) + flick(.6, -.5))
   p.move('beads_1', flick(.36, -1) + flick(.5, 1.8) + flick(.62, -.8))
   p.turn('tail', 0, 20 * sit * wave(u, 0, 4))
   p.blink(t, .9, 2.8)
  },
  hit(p, u) {
   const k = flinch(p, u)
   p.turn('abacus', 4 * k, 0, 6 * k)
   for (const [i, row] of ['beads_0', 'beads_1'].entries()) p.move(row, (i ? -1 : 1) * k)
   p.turn('tail', -14 * k)
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('abacus', 0, 0, 6 * fall)
   for (const row of ['beads_0', 'beads_1']) p.move(row, -1.4 * fall)
   p.turn('tail', -16 * limp)
  }
 }
}
