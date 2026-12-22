import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death, four, diagonal} from '../beats.mjs'
import {ramps, shade, gold, scarlet} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

export default {
 id: 'teapot_tortoise',
 story: 'The oldest guest of the house. The tea under the shell never cools and the lid rattles when company arrives.',
 role: 'Creature', health: 40, collision: {width: 1.9, height: 2.2}, yaw: .62, pitch: .28,
 build({bone, box, drum, gaze}) {
  bone('heart', 0, 10, 0, null)
  box('turtle', 0, 8, 1, 22, 5, 28)
  drum('gold', 0, 11.4, 2, 34, 4)
  drum('shell', 0, 18.5, 2, 30, 11)
  drum('gold', 0, 24.8, 2, 27, 2)
  drum('scarlet', 0, 27.4, 2, 22, 4)
  box('scarlet', 0, 20, 19, 5, 5, 10, {pitch: -38})
  box('scarlet', 0, 25.4, 23.6, 4, 7, 4, {pitch: -12})
  box('gold', 0, 29.4, 23.2, 5, 2, 5, {pitch: -12})

  bone('lid', 0, 29.4, 2)
  drum('gold', 0, 30.4, 2, 20, 2)
  drum('scarlet', 0, 32.8, 2, 15, 3)
  box('gold', 0, 35.6, 2, 5, 3, 5)
  bone('handle', 0, 25, 2)
  for (const s of sides) {
   box('chopstick', s * 13, 32, 2, 3, 17, 3)
   box('chopstick', s * 10.4, 42, 2, 3, 9, 3, {roll: s * 48})
  }
  box('chopstick', 0, 45, 2, 16, 3, 3)

  bone('neck', 0, 12, -13)
  box('turtle', 0, 13, -17.4, 8, 8, 9, {pitch: 14})
  bone('head', 0, 15, -20, 'neck')
  box('tortoise', 0, 18.5, -25, 13, 10, 12)
  box('cane', 0, 24.4, -25, 17, 2, 16)
  box('scarlet', 0, 27, -25, 9, 4, 9)
  box('gold', 0, 29.8, -25, 3, 2, 3)
  gaze('head', 4, 19.5, -31, {lid: 'iron'})
  for (const s of sides) for (const [name, z] of [['front', -11], ['rear', 15]]) {
   bone('leg_' + name + '_' + side(s), s * 11, 9, z)
   box('turtle', s * 13, 5.5, z, 9, 9, 9)
   box('turtle', s * 13.4, 1.5, z - .6, 10, 3, 10)
   for (let i = -1; i < 2; i++) box('cream', s * 13.4 + i * 3.1, 1.5, z - 6, 3, 3, 3)
  }
  bone('tail', 0, 8, 15)
  box('turtle', 0, 7, 18, 4, 3, 7, {pitch: 12})
 },
 coats: {
  tortoise(f) {
   const {side, y} = f
   if (side < 4 && side !== 3 && y > 1 && y < 7) return ramps.iron[(f.x + y) % 4 ? 0 : 1]
   return shade('turtle', 3, f, {grain: .28})
  },
  shell(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return scarlet(f)
   if (x === 0 || x === W - 1) return gold({...f, H: 99})
   return blossom(x, y, W, H - 1, 6) ? ramps.gold[y < 5 ? 4 : 3] : scarlet(f)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 2, loop: true, settle: ['heart']},
   {key: 'brew', length: 3, gesture: true}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .4 * breath(u))
   p.turn('neck', 3 * wave(u, .1), 5 * wave(u, .2))
   p.turn('head', -3 * wave(u, .15), 3 * wave(u, .3))
   p.turn('handle', 1.5 * wave(u, .2))
   p.turn('tail', 0, 10 * wave(u, 0, 2))
   p.blink(t, 1.4, 3, 3.3)
  },
  walk(p, u) {
   p.turn('heart', 0, 2 * wave(u), 2 * wave(u, .25))
   p.turn('neck', 3 * wave(u, .1, 2), -3 * wave(u))
   for (const leg of four) {
    p.turn(leg, 14 * wave(u, diagonal(leg)) + (leg.includes('front') ? 5 : 0))
    p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
   }
   p.turn('handle', 3 * wave(u, .2, 2))
   p.move('lid', 0, .5 * lift(u, .1, 2))
   p.turn('tail', 0, 12 * wave(u))
  },
  brew(p, u, t) {
   const boil = hold(u, .08, .3, .62, .8), pop = arc((u - .64) / .16)
   p.move('lid', 0, 1.2 * boil * (1 + wave(u, 0, 15)) / 2 + 3.4 * pop)
   p.turn('lid', 0, 24 * boil, 2 * boil * wave(u, .2, 15))
   p.squat(four, .6 * boil * (1 + wave(u, 0, 15)) / 2)
   p.turn('neck', 8 * hold(u, .1, .3, .75, .95), 12 * hold(u, .12, .3, .5, .64))
   p.turn('head', 4 * boil)
   p.turn('handle', 4 * boil * wave(u, 0, 5))
   p.blink(t, 1.98, 2.2)
  },
  hit(p, u) {
   const k = breath(u)
   p.squat(four, k)
   p.move('neck', 0, -1.5 * k, .2 * k)
   p.move('lid', 0, 2 * k)
   p.turn('handle', 5 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const rock = hold(u, 0, .12, .16, .28), fall = unit((u - .2) / .36) ** 2, limp = smooth((u - .5) / .25)
   p.turn('heart', 0, 0, -8 * rock + 95 * fall - 6 * bounce(u, .62, .06))
   p.turn('neck', -8 * limp, 4 * limp)
   p.turn('head', -6 * limp)
   for (const leg of four) p.turn(leg, (leg.includes('front') ? 12 : -12) * limp)
   p.move('lid', 0, 2.4 * hold(u, .54, .6, .62, .74) + .8 * limp)
   p.shut(smooth((u - .46) / .14))
  }
 }
}
