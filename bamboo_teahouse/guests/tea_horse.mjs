import {sides} from '../kit.mjs'
import {wave, breath, hold, bounce, hit, death, four, trot, flinch, topple, bow, hipsAt} from '../beats.mjs'
import {ramps, rim, shade, solid, center} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

const horseHips = hipsAt(-5.5, 7.5)
function harness(p, u, sway = 1) {
 p.turn('pack', 0, 0, 1.2 * sway * wave(u, .2))
 p.turn('bell', 6 * sway * wave(u, .3), 0, 4 * sway * wave(u, .45))
 p.turn('tail', 3 * sway * wave(u, .2), 0, 6 * sway * wave(u, .35))
}

export default {
 id: 'tea_horse',
 story: 'A packhorse from the old tea road. It carries pressed tea cakes wrapped in bamboo leaves, and the bell under its chin tells the kitchen it is home.',
 role: 'Creature', health: 50, collision: {width: 1.3, height: 2.3}, yaw: .66, pitch: .2,
 build({bone, box, drum, sideGaze}) {
  bone('heart', 0, 14, 1, null)
  box('horse', 0, 18.5, 1, 10, 10, 20)
  bone('pack', 0, 23.5, 1)
  box('blanket', 0, 23.5, 1, 12, 1, 12)
  for (const s of sides) {
   box('blanket', s * 6, 20.5, 1, 1, 6, 12)
   box('tong', s * 8.5, 21, 1, 4, 5, 14)
  }
  box('packframe', 0, 25, 1, 8, 2, 10)
  drum('puercake', 0, 27, 1, 9, 2)

  bone('neck', 0, 21, -7)
  box('horse', 0, 25.5, -10, 6, 10, 6, {pitch: -20})
  box('mane', 0, 27, -7.2, 2, 10, 3, {pitch: -20})
  box('collar', 0, 22.5, -10.5, 7, 2, 6, {pitch: -20})
  bone('bell', 0, 21.5, -13.5, 'neck')
  box('gold', 0, 20, -13.5, 3, 3, 3)
  box('iron', 0, 18, -13.5, 1, 1, 1)
  bone('head', 0, 30, -12, 'neck')
  box('horsehead', 0, 31, -16, 6, 6, 9)
  box('horsenose', 0, 30, -21.5, 5, 4, 3)
  box('mane', 0, 34.5, -14, 3, 1, 3)
  box('scarlet', 0, 35, -12.5, 2, 2, 2)
  for (const s of sides) {
   bone('ear_' + side(s), s * 2, 34, -12.5, 'head')
   box('horseear', s * 2.2, 35.5, -12.5, 2, 3, 1, {roll: -s * 10})
  }
  sideGaze('head', 3, 32, -15.5, {eye: 'bead', lid: 'horsehead', h: 2, d: 2})
  for (const s of sides) for (const [name, z] of [['front', -5.5], ['rear', 7.5]]) {
   bone('leg_' + name + '_' + side(s), s * 3, 14, z)
   box('horseleg', s * 3, 8, z, 3, 13, 3)
   box('hoof', s * 3, 1, z - .3, 4, 2, 4)
  }
  bone('tail', 0, 22, 11)
  box('mane', 0, 17.5, 12, 3, 10, 2, {pitch: -12})
 },
 coats: {
  horse: solid('bay', 3, {grain: .2}),
  horsehead: f => f.side === 1 && center(f) < 1 || f.side === 4 && center(f) < 1 && f.y < 3 ? ramps.linen[4] : shade('bay', 3, f, {grain: .2}),
  horsenose(f) {
   if (f.side === 1 && f.y === 1 && center(f) > 1 && center(f) < 2) return ramps.ink[1]
   return shade('bay', 1, f, {grain: .2})
  },
  horseleg: f => f.side < 4 && f.y >= f.H - 3 ? ramps.linen[f.y === f.H - 1 ? 3 : 4] : shade('bay', 3, f, {grain: .2}),
  horseear: f => f.side === 1 && rim(f) > 0 ? ramps.bay[1] : shade('bay', 3, f),
  // Bamboo leaf wrapper around seven tea cakes, tied with red cord; the ends show the paper.
  tong(f) {
   const {x, y, side} = f
   if (side === 1 || side === 3) return rim(f) === 0 ? ramps.bamboo[3] : ramps.linen[(x + y) % 3 ? 4 : 3]
   const along = side === 4 || side === 5 ? y : x
   if (along % 5 === 2) return ramps.scarlet[3]
   return shade('bamboo', 4, f, {grain: .3})
  },
  puercake(f) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.linen[f.y ? 3 : 4]
   if (Math.abs(x + .5 - W / 2) < 1.5 && Math.abs(y + .5 - H / 2) < 1.5) return ramps.scarlet[3]
   return ramps.linen[rim(f) === 0 ? 3 : 5]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, settle: ['heart']},
   {key: 'stamp', length: 2.6, gesture: true, settle: ['heart']}, hit(), death(2.6)
  ],
  idle(p, u, t) {
   harness(p, u)
   p.squat(four, .35 * breath(u))
   p.turn('neck', 2 * wave(u, .1) - 6 * hold(u, .4, .48, .6, .7), 5 * wave(u, .25))
   p.turn('head', 3 * wave(u, .2))
   p.turn('tail', 0, 0, 22 * hold(u, .74, .78, .84, .9) * wave(u, 0, 8))
   p.turn('ear_right', -14 * bounce(u, .2, .03))
   p.blink(t, 1.1, 3)
  },
  walk(p, u) {
   harness(p, u, 2)
   trot(p, u, {swing: 20, rise: 1.1})
   p.turn('heart', 1.2 * wave(u, .25, 2), 1.5 * wave(u), 1.2 * wave(u, .25))
   p.turn('neck', 4 * wave(u, .1, 2), -2 * wave(u))
   p.turn('head', -2 * wave(u, .2, 2))
  },
  stamp(p, u, t) {
   const raise = hold(u, .1, .2, .62, .74), paw = raise * max(0, wave(u, .05, 4)), toss = hold(u, .58, .66, .72, .86)
   harness(p, u, .6)
   p.turn('bell', 16 * toss * wave(u, 0, 10))
   p.turn('leg_front_right', 30 * raise - 24 * paw)
   p.move('leg_front_right', 0, .6 * raise - .6 * paw, -1.6 * raise)
   p.turn('neck', -8 * raise + 16 * toss, 6 * raise)
   p.turn('head', 6 * raise - 10 * toss)
   for (const s of sides) p.turn('ear_' + side(s), -10 * toss)
   p.blink(t, .5, 2.1)
  },
  hit(p, u) {
   const k = flinch(p, u, {head: 'neck'})
   harness(p, u, 1 + 3 * k)
   p.turn('head', -6 * k)
   for (const s of sides) p.turn('ear_' + side(s), -18 * k)
  },
  death(p, u) {
   const kneel = hold(u, 0, .16, .22, .4)
   bow(p, -8 * kneel, horseHips)
   const {limp} = topple(p, u, {head: 'neck'})
   harness(p, 0)
   p.turn('head', -8 * limp)
   p.turn('bell', 30 * limp)
   p.turn('pack', 0, 0, 4 * limp)
  }
 }
}
