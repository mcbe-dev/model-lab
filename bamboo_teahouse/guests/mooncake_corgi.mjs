import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple, bow, hipsAt, earFlick, wag} from '../beats.mjs'
import {ramps, rim, grain, shade, solid, center} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const corgiHips = hipsAt(-4, 7)

export default {
 id: 'mooncake_corgi',
 story: 'A corgi who delivers mooncakes during the harvest festival. The gift box on its back is tied with gold ribbon, and one cake always rides on top as a sample.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.1}, yaw: .6, pitch: .24,
 build({bone, box, drum, gaze}) {
  bone('heart', 0, 6, 1, null)
  box('corgi', 0, 8, 1.5, 9, 6, 16)
  box('corgicream', 0, 7.5, -6.8, 7, 5, 1)
  for (const s of sides) box('jade', s * 4.7, 9, 2, 1, 5, 2)
  bone('parcel', 0, 11, 2)
  box('giftbox', 0, 13, 2, 7, 4, 7)
  drum('mooncake', 0, 16, 2, 5, 2)
  bone('head', 0, 10, -6)
  box('corgihead', 0, 13, -9.5, 8, 7, 6)
  box('corgicream', 0, 11, -14, 4, 3, 3)
  box('nose', 0, 12.5, -15.8, 2, 1, 1)
  gaze('head', 2.5, 14, -12.5, {eye: 'bead', lid: 'corgihead', w: 1, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 2.8, 16, -9.5, 'head')
   box('corgiear', s * 3, 18.5, -9.5, 3, 5, 2, {roll: -s * 12, pivot: [s * 2.8, 16, -9.5]})
  }
  for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 7]]) {
   bone('leg_' + name + '_' + side(s), s * 2.8, 6, z)
   box('corgileg', s * 2.8, 2.5, z, 3, 5, 3)
  }
  bone('tail', 0, 10, 9.5)
  box('corgi', 0, 10.5, 10.5, 3, 2, 2)
 },
 coats: {
  corgi(f) {
   if (f.side === 5) return grain('dough', 4, f, .2)
   if (f.side < 4 && f.y >= f.H - 1 && f.H > 4) return ramps.dough[4]
   return shade('orange', 2, f, {grain: .22})
  },
  corgicream: solid('dough', 4, {grain: .2}),
  // Corgi face: a cream blaze up the middle and cream cheeks under the eyes.
  corgihead(f) {
   const {x, y, W, H, side} = f
   if (side === 1 && (center(f) < 1 || y >= H - 3 && (x < 2 || x > W - 3))) return grain('dough', 4, f, .2)
   if (side === 4 && center(f) < 1 && y > H - 3) return ramps.dough[4]
   return shade('orange', 2, f, {grain: .2})
  },
  corgiear: f => f.side === 1 && f.x > 0 && f.x < f.W - 1 && f.y > 0 ? ramps.pink[f.y > 2 ? 2 : 3] : shade('orange', 2, f),
  corgileg: f => f.side < 4 && f.y >= f.H - 2 || f.side === 5 ? grain('dough', 5, f, .25) : grain('dough', 4, f, .25),
  // Gift box: red lacquer with a gold ribbon crossing the lid and running down the sides.
  giftbox(f) {
   const {y, H, side} = f
   if (side === 5) return grain('scarlet', 1, f, .25)
   if (center(f) < 1) return ramps.gold[side === 4 ? 4 : 3]
   if (side === 4 && Math.abs(y + .5 - H / 2) < 1) return ramps.gold[4]
   if (side < 4 && y === 0) return ramps.scarlet[4]
   return shade('scarlet', 3, f, {grain: .25})
  },
  // Mooncake: baked rim, a pressed blossom on the lid.
  mooncake(f) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.gold[(x + y + side) % 3 ? 2 : 1]
   if (side === 5) return ramps.gold[1]
   if (rim(f) === 0) return ramps.gold[2]
   return blossom(x, y, W, H) ? ramps.gold[4] : grain('gold', 3, f, .2)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: .6, loop: true, settle: ['heart']},
   {key: 'beg', length: 3, gesture: true, settle: ['heart']}, hit(), death(2.2)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1), 8 * wave(u, .25), 3 * wave(u, .4))
   p.turn('parcel', 0, 0, 1.2 * wave(u, .3))
   wag(p, u, 26 * hold(u, .5, .54, .7, .74), 14)
   earFlick(p, u, .2)
   p.blink(t, .9, 2.6)
  },
  walk(p, u) {
   trot(p, u, {swing: 32, rise: .9})
   p.turn('heart', 1.5 * wave(u, .25, 2), 0, 2 * wave(u))
   p.turn('parcel', 2 * wave(u, .3, 2), 0, 3 * wave(u, .35))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   wag(p, u, 20, 2)
   for (const s of sides) p.turn('ear_' + side(s), -8)
  },
  beg(p, u, t) {
   const up = hold(u, .1, .28, .66, .82), paddle = up * wave(u, 0, 6)
   bow(p, 30 * up, corgiHips)
   for (const s of sides) p.turn('leg_front_' + side(s), 26 * up + s * 10 * paddle)
   p.turn('head', -22 * up, 0, 8 * hold(u, .34, .4, .54, .6))
   p.turn('parcel', -6 * up)
   wag(p, u, 24 * up, 12)
   for (const s of sides) p.turn('ear_' + side(s), 8 * up)
   p.blink(t, 1.6)
  },
  hit(p, u) {
   const k = flinch(p, u)
   p.turn('parcel', 6 * k, 0, 6 * k)
   for (const s of sides) p.turn('ear_' + side(s), -16 * k)
   p.turn('tail', -14 * k)
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('parcel', 0, 0, 10 * fall)
   for (const s of sides) p.turn('ear_' + side(s), -14 * limp)
   p.turn('tail', -20 * limp)
  }
 }
}
