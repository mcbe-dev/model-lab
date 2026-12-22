import {sides} from '../kit.mjs'
import {wave, breath, hold, arc, bounce, hit, death, four, trot, flinch, topple} from '../beats.mjs'
import {ramps, rim, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

const tabbyTail = Array.from({length: 4}, (_, i) => 'tail_' + i)
function sway(p, u, amount, cycles = 1) {
 tabbyTail.forEach((name, i) => p.turn(name, 2 * amount * wave(u, .1 * i, cycles), amount * (3 + 2 * i) * wave(u, .12 * i + .1, cycles)))
}

export default {
 id: 'tea_picker_cat',
 story: 'A ginger tabby who picks the first leaves of spring under a hat twice as wide as she is. The basket on her back is always half full.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.5}, yaw: .6, pitch: .24,
 build({bone, box, drum, gaze}) {
  bone('heart', 0, 9, 0, null)
  box('tabby', 0, 11.5, 1, 8, 7, 14)
  box('tabbycream', 0, 11, -6.5, 6, 5, 1)
  for (const s of sides) box('jade', s * 4.2, 12, 1, 1, 6, 2)
  bone('basket', 0, 15, 3)
  box('weave', 0, 17.5, 3, 7, 5, 6)
  box('tealeafpile', 0, 20.5, 3, 6, 1, 5)
  box('tealeafpile', -1, 21.5, 2, 3, 1, 3, {yaw: 20})

  bone('head', 0, 14, -6)
  box('tabbyhead', 0, 15.5, -9.5, 9, 7, 7)
  box('tabbycream', 0, 13.5, -13.5, 4, 3, 1)
  box('catnose', 0, 15, -14.2, 2, 1, 1)
  for (const s of sides) box('scarlet', s * 4.7, 16.5, -9.5, 1, 5, 1)
  gaze('head', 2.5, 16, -13, {eye: 'ember', lid: 'tabbyhead', w: 2, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.5, 18, -9.5, 'head')
   box('tabbyear', s * 4.4, 19, -9.5, 3, 3, 2, {roll: -s * 25})
  }
  bone('hat', 0, 19, -9.5, 'head')
  drum('straw', 0, 20.5, -9.5, 19, 1)
  drum('straw', 0, 21.5, -9.5, 13, 1)
  drum('straw', 0, 22.5, -9.5, 7, 1)
  box('straw', 0, 23.5, -9.5, 3, 1, 3)

  for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 5.5]]) {
   bone('leg_' + name + '_' + side(s), s * 2.5, 9, z)
   box('tabbyleg', s * 2.5, 4.5, z, 3, 9, 3)
  }
  let z = 7.5, y = 12.5
  ;[-20, -45, -70, -100].forEach((pitch, i) => {
   const a = pitch * Math.PI / 180, d = 4
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
   box(i === 3 ? 'tabbycream' : 'tabby', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, 2, 2, d + 1, {pitch})
   y -= Math.sin(a) * d
   z += Math.cos(a) * d
  })
 },
 coats: {
  // Ginger tabby: dark stripes across the back and sides, cream along the belly.
  tabby(f) {
   const {x, y, H, side} = f
   if (side === 5) return ramps.dough[(x + y) % 3 ? 4 : 3]
   if (side < 4 && y === H - 1 && H > 4) return ramps.dough[4]
   const along = side === 4 ? y : x
   if ((side === 0 || side === 2 || side === 4) && along % 4 === 1 && (side === 4 || y < H - 2)) return ramps.orange[0]
   return shade('orange', 2, f, {grain: .16})
  },
  tabbyhead(f) {
   const {x, y, W, side} = f
   if (side === 1 && y < 2 && (x === (W >> 1) || x === (W >> 1) - 2 || x === (W >> 1) + 2)) return ramps.orange[0]
   if ((side === 0 || side === 2) && y % 3 === 1 && x > 1) return ramps.orange[0]
   return shade('orange', 2, f, {grain: .16})
  },
  tabbycream: solid('dough', 4, {grain: .12}),
  tabbyear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[3] : shade('orange', 2, f),
  tabbyleg: f => f.side < 4 && f.y >= f.H - 2 || f.side === 5 ? ramps.dough[4] : shade('orange', 2, f, {grain: .16}),
  // Woven straw hat: rings of light and shadow on the crown, a darker underside.
  straw(f) {
   const {x, y, side} = f
   if (side === 5) return ramps.bamboo[(x + y) % 3 ? 2 : 3]
   if (side < 4) return ramps.bamboo[x % 2 ? 4 : 5]
   return shade('bamboo', 5, f, {grain: .1})
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .9, loop: true, settle: ['heart']},
   {key: 'groom', length: 3.2, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1), 8 * wave(u, .25), 3 * wave(u, .4))
   p.turn('hat', 1.5 * wave(u, .3), 0, 2 * wave(u, .45))
   p.turn('basket', 0, 0, 1.2 * wave(u, .2))
   sway(p, u, 1.2)
   p.turn('ear_left', 0, 0, 12 * bounce(u, .62, .025))
   p.blink(t, 1.3, 3.2, 3.4)
  },
  walk(p, u) {
   trot(p, u, {swing: 22, rise: 1.3})
   p.turn('heart', 1.2 * wave(u, .25, 2), 2 * wave(u), 1.2 * wave(u, .25))
   p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
   p.turn('hat', 3 * wave(u, .25, 2), 0, 2 * wave(u, .3))
   p.turn('basket', 0, 0, 2.5 * wave(u, .2))
   sway(p, u, 1.6)
  },
  groom(p, u, t) {
   const paw = hold(u, .1, .24, .64, .78), lick = paw * max(0, wave(u, 0, 7)), wipe = hold(u, .62, .7, .74, .84)
   p.turn('leg_front_right', 52 * paw - 24 * wipe, 0, -8 * paw)
   p.move('leg_front_right', 0, 0, -2.4 * paw)
   p.squat(['leg_front_left', 'leg_rear_left', 'leg_rear_right'], .6 * paw)
   p.turn('head', -10 * paw + 4 * lick + 6 * wipe, -12 * paw, -4 * paw - 5 * wipe)
   p.turn('ear_right', 0, 0, -16 * wipe)
   p.turn('hat', 0, 0, 5 * wipe)
   sway(p, u, .8)
   p.shut(hold(u, .26, .3, .58, .62))
  },
  hit(p, u) {
   const k = flinch(p, u)
   p.turn('hat', -6 * k, 0, 8 * k)
   p.move('hat', 0, 1.2 * arc(u))
   tabbyTail.forEach((name, i) => p.turn(name, -6 * k * (i + 1)))
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('hat', 0, 0, 24 * fall)
   p.move('hat', -2.5 * fall, 1 * fall)
   p.turn('basket', 0, 0, 6 * limp)
   tabbyTail.forEach((name, i) => p.turn(name, 10 * limp, 0, 0))
  }
 }
}
