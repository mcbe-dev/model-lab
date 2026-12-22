import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple} from '../beats.mjs'
import {ramps, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

export default {
 id: 'sesame_hamster',
 story: 'A hamster who stole one sesame ball and has been carrying it ever since. It stuffs its cheeks whenever anyone looks at the ball.',
 role: 'Juvenile', health: 8, collision: {width: .6, height: .8}, yaw: .62, pitch: .26,
 build({bone, box, drum, gaze}) {
  bone('heart', 0, 4, 0, null)
  box('hamster', 0, 6.5, 1.5, 10, 8, 11)
  box('scarlet', 0, 10.8, 3, 11, 1, 2)
  bone('ball', 0, 10, 3)
  drum('sesame', 0, 11, 3, 5, 1)
  drum('sesame', 0, 14, 3, 8, 5)
  drum('sesame', 0, 17, 3, 5, 1)
  bone('head', 0, 7, -4)
  box('hamster', 0, 8, -6.5, 9, 7, 5)
  box('hamstercream', 0, 6.5, -9.3, 4, 3, 1)
  box('catnose', 0, 7.5, -9.9, 1, 1, 1)
  gaze('head', 2.5, 9, -9, {eye: 'bead', lid: 'hamster', w: 1, h: 2})
  for (const s of sides) box('hamsterear', s * 3, 12, -5.5, 2, 2, 1)
  for (const s of sides) {
   bone('cheek_' + side(s), s * 3.5, 6.5, -7, 'head')
   box('hamstercream', s * 4.5, 6.5, -7, 3, 4, 4)
  }
  for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 5]]) {
   bone('leg_' + name + '_' + side(s), s * 3, 3, z)
   box('hamsterpaw', s * 3, 1.5, z, 2, 3, 2)
  }
 },
 coats: {
  hamster(f) {
   if (f.side === 5) return ramps.dough[(f.x + f.y) % 3 ? 5 : 4]
   if (f.side < 4 && f.y >= f.H - 2) return ramps.dough[5]
   return shade('gold', 3, f, {grain: .2})
  },
  hamstercream: solid('dough', 5, {grain: .12}),
  hamsterear: solid('pink', 3, {grain: 0}),
  hamsterpaw: solid('pink', 3, {grain: 0}),
  // Fried sesame ball: golden crust with sparse white seeds.
  sesame(f) {
   const {x, y, side} = f
   if ((x * 3 + y * 5 + side) % 7 === 0) return ramps.dough[5]
   return shade('gold', side === 4 ? 2 : 1, f, {grain: .3})
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .5, loop: true, settle: ['heart']},
   {key: 'stuff', length: 2.8, gesture: true, settle: ['heart']}, hit(), death(1.8)
  ],
  idle(p, u, t) {
   p.squat(four, .25 * breath(u))
   p.turn('head', 2 * max(0, wave(u, 0, 8)) * hold(u, .1, .14, .3, .34), 8 * wave(u, .2))
   p.turn('ball', 0, 0, 2 * wave(u, .3))
   p.blink(t, .5, 1.7)
  },
  walk(p, u) {
   trot(p, u, {swing: 30, rise: .8})
   p.turn('heart', 2 * wave(u, .25, 2), 0, 2 * wave(u))
   p.turn('ball', 3 * wave(u, .3, 2), 0, 3 * wave(u, .35))
   p.turn('head', 3 * wave(u, .1, 2))
  },
  stuff(p, u, t) {
   const puff = hold(u, .12, .3, .76, .9), chew = puff * max(0, wave(u, 0, 10))
   for (const s of sides) p.move('cheek_' + side(s), s * 1.3 * puff, -.2 * chew, -.3 * puff)
   p.turn('head', 6 * puff - 3 * chew, 0, 4 * puff * wave(u, .2, 2))
   p.turn('ball', 0, 0, 4 * puff * wave(u, .1, 3))
   p.squat(four, .4 * chew)
   p.blink(t, .4, 2.3)
  },
  hit(p, u) {
   const k = flinch(p, u)
   p.turn('ball', 8 * k, 0, 6 * k)
   for (const s of sides) p.move('cheek_' + side(s), s * .6 * k)
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('ball', 0, 0, -20 * fall)
   for (const s of sides) p.move('cheek_' + side(s), s * .4 * limp)
  }
 }
}
