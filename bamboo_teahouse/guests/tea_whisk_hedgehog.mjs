import {sides} from '../kit.mjs'
import {wave, breath, hold, bounce, hit, death, four, trot, flinch, topple} from '../beats.mjs'
import {ramps, shade, solid, center} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

export default {
 id: 'tea_whisk_hedgehog',
 story: 'A hedgehog whose spines grew in like the tines of a bamboo tea whisk. It froths a bowl of matcha by shaking itself, and nobody else is allowed to try.',
 role: 'Creature', health: 12, collision: {width: .8, height: .9}, yaw: .62, pitch: .26,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 5, 0, null)
  box('hedgebelly', 0, 6.5, 1, 10, 6, 13)
  drum('whiskcore', 0, 8.5, 1.5, 11, 7)
  wall('tines', 0, 4, 1, 7.5, 8, 1, -22)
  bone('handle', 0, 12, 1.5)
  box('node', 0, 12.5, 1.5, 5, 1, 5)
  box('cane', 0, 14.5, 1.5, 3, 4, 3)
  box('gold', 0, 16.8, 1.5, 2, 1, 2)

  bone('head', 0, 7, -5)
  box('hedgeface', 0, 7.5, -8, 7, 5, 6)
  box('hedgeface', 0, 6.5, -12, 3, 3, 3)
  box('nose', 0, 7.5, -13.8, 1, 1, 1)
  for (const s of sides) box('hedgeear', s * 3, 10.5, -7, 2, 2, 1)
  gaze('head', 2, 8.5, -11, {eye: 'bead', lid: 'hedgeface', w: 1, h: 2})
  for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 5]]) {
   bone('leg_' + name + '_' + side(s), s * 3.5, 4, z)
   box('hedgepaw', s * 3.5, 2, z - .5, 3, 4, 3)
  }
 },
 coats: {
  node: solid('stalk', 4),
  hedgebelly: solid('dough', 3, {grain: .2}),
  hedgeface(f) {
   if (f.side === 1 && f.y >= f.H - 2 && center(f) < 2) return ramps.dough[4]
   return shade('dough', 2, f, {grain: .16})
  },
  hedgeear: solid('pink', 2),
  hedgepaw: solid('hide', 2),
  // Whisk tines: light and dark strips run down every face and darken toward the tips.
  tines(f) {
   const {x, y, H, side} = f
   if (side > 3) return ramps.bamboo[3]
   if (y >= H - 2) return ramps.bamboo[x % 2 ? 2 : 3]
   return ramps.bamboo[x % 2 ? (y < 2 ? 5 : 4) : (y < 3 ? 6 : 5)]
  },
  whiskcore(f) {
   if (f.side !== 4) return ramps.bamboo[f.x % 2 ? 2 : 3]
   const r = Math.hypot(f.x + .5 - f.W / 2, f.y + .5 - f.H / 2)
   return ramps.bamboo[r < 1.5 ? 2 : Math.floor(r) % 2 ? 4 : 5]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .7, loop: true, settle: ['heart']},
   {key: 'whisk', length: 2.4, gesture: true, settle: ['heart']}, hit(), death(2)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1) + 4 * (bounce(u, .42, .025) + bounce(u, .48, .025)), 7 * wave(u, .2))
   p.turn('handle', 0, 0, 3 * wave(u, .3))
   p.blink(t, .8, 2.3)
  },
  walk(p, u) {
   p.turn('heart', 0, 2 * wave(u), 2 * wave(u, .25))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   trot(p, u, {swing: 24, rise: .9})
   p.turn('handle', 0, 0, 6 * wave(u, .2, 2))
  },
  whisk(p, u, t) {
   const go = hold(u, .08, .2, .74, .88), beat = go * wave(u, 0, 8)
   p.squat(four, .8 * go)
   p.turn('heart', 0, 14 * beat)
   for (const leg of four) p.turn(leg, 0, -14 * beat)
   p.turn('head', -5 * go, -12 * beat)
   p.turn('handle', 0, 0, 9 * go * wave(u, .12, 8))
   p.shut(hold(u, .16, .22, .76, .84))
   p.blink(t, 2.2)
  },
  hit(p, u) {
   const k = flinch(p, u, {head: null})
   p.turn('head', -14 * k)
   p.move('head', 0, -.6 * k, .8 * k)
   p.turn('handle', 0, 0, 10 * k)
  },
  death(p, u) {
   const {limp} = topple(p, u)
   p.turn('handle', 0, 0, 14 * limp)
  }
 }
}
