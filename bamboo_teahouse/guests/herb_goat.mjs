import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple, bow, hipsAt} from '../beats.mjs'
import {ramps, grain, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const goatHips = hipsAt(-3.5, 6.5)

export default {
 id: 'herb_goat',
 story: 'A goat who brings fresh herbs down from the terraces in two baskets. It carries one bunch of scallions in its mouth and does not share it.',
 role: 'Creature', health: 20, collision: {width: .9, height: 1.6}, yaw: .66, pitch: .22,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 11, 1, null)
  box('goat', 0, 14, 1.5, 8, 7, 14)
  for (const s of sides) {
   box('weave', s * 5, 13.5, 2, 2, 5, 6)
   box('tealeafpile', s * 5, 16.5, 2, 2, 1, 5)
  }
  bone('neck', 0, 16, -5)
  box('goat', 0, 18, -6.5, 5, 6, 4, {pitch: -15})
  bone('bell', 0, 16.5, -8.5, 'neck')
  box('gold', 0, 15.5, -8.8, 2, 2, 2)
  bone('head', 0, 20.5, -7, 'neck')
  box('goathead', 0, 22, -9.5, 5, 5, 6)
  box('goatmuzzle', 0, 21, -13.5, 4, 3, 2)
  box('goatbeard', 0, 18.5, -12.5, 2, 3, 1)
  sideGaze('head', 2.5, 22.5, -10, {eye: 'bead', lid: 'goathead', h: 2, d: 2})
  for (const s of sides) {
   box('goatear', s * 3.5, 22.5, -7.5, 3, 1, 2, {roll: s * 15})
   bone('horn_' + side(s), s * 1.5, 24.5, -8, 'head')
   box('horn', s * 1.5, 25.8, -7.3, 1, 3, 1, {pitch: -30, pivot: [s * 1.5, 24.5, -8]})
   box('horn', s * 1.5, 26.8, -5.6, 1, 1, 2, {pitch: -50, pivot: [s * 1.5, 26.5, -6.5]})
  }
  bone('herbs', 0, 20, -14.5, 'head')
  box('scallion', 0, 20, -14.8, 7, 1, 1)
  for (const s of sides) box('tealeafpile', s * 4, 20.5, -14.8, 2, 2, 2)
  for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6.5]]) {
   bone('leg_' + name + '_' + side(s), s * 2.5, 11, z)
   box('goatleg', s * 2.5, 6.5, z, 2, 9, 2)
   box('hoof', s * 2.5, 1, z, 3, 2, 3)
  }
  bone('tail', 0, 17, 8.5)
  box('goat', 0, 18, 9, 2, 2, 1, {pitch: -30})
 },
 coats: {
  goat: solid('linen', 4, {grain: .26}),
  goathead: solid('linen', 4, {grain: .2}),
  goatmuzzle: f => f.side === 1 && f.y === 0 && (f.x === 0 || f.x === f.W - 1) ? ramps.pink[0] : shade('linen', 3, f, {grain: .2}),
  goatbeard: f => ramps.linen[(f.x + f.y) % 2 ? 2 : 3],
  goatear: f => f.side === 5 ? ramps.pink[3] : grain('linen', 4, f, .2),
  goatleg: f => f.y >= f.H - 2 ? grain('linen', 3, f, .3) : shade('linen', 4, f, {grain: .22})
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.8, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
   {key: 'butt', length: 2.8, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('neck', 2 * wave(u, .1), 6 * wave(u, .25))
   const chew = hold(u, .2, .24, .5, .54) * wave(u, 0, 10)
   p.turn('head', 2 * wave(u, .2) + 3 * chew, 0, 2 * chew)
   p.turn('herbs', 0, 6 * chew)
   p.turn('bell', 4 * wave(u, .3), 0, 3 * wave(u, .45))
   p.turn('tail', 0, 26 * hold(u, .7, .72, .78, .8) * wave(u, 0, 16))
   p.blink(t, 1.3, 3.1)
  },
  walk(p, u) {
   trot(p, u, {swing: 22, rise: 1.2})
   p.turn('heart', 1.2 * wave(u, .25, 2), 1.5 * wave(u), 1.2 * wave(u, .25))
   p.turn('neck', 4 * wave(u, .1, 2), -2 * wave(u))
   p.turn('bell', 10 * wave(u, .3, 2), 0, 6 * wave(u, .4))
   p.turn('herbs', 0, 4 * wave(u, .2, 2))
   p.turn('tail', 0, 10 * wave(u, 0, 2))
  },
  butt(p, u, t) {
   const rise = hold(u, .08, .3, .34, .42), dive = hold(u, .36, .44, .56, .78), shake = hold(u, .44, .48, .56, .64)
   bow(p, 26 * rise - 6 * dive, goatHips)
   p.turn('leg_front_right', 20 * rise)
   p.turn('leg_front_left', 28 * rise)
   p.turn('neck', -8 * rise - 18 * dive)
   p.turn('head', -10 * rise - 10 * dive, 0, 10 * shake * wave(u, 0, 10))
   p.turn('bell', 18 * dive * wave(u, 0, 8))
   p.turn('herbs', 0, 12 * shake * wave(u, .2, 10))
   p.blink(t, 2.2)
  },
  hit(p, u) {
   const k = flinch(p, u, {head: 'neck'})
   p.turn('head', -6 * k)
   p.turn('bell', 16 * k)
   p.turn('herbs', 0, 10 * k)
  },
  death(p, u) {
   const kneel = hold(u, 0, .16, .22, .4)
   bow(p, -8 * kneel, goatHips)
   const {limp} = topple(p, u, {head: 'neck'})
   p.turn('head', -8 * limp)
   p.turn('bell', 24 * limp)
   p.turn('herbs', 0, -10 * limp)
  }
 }
}
