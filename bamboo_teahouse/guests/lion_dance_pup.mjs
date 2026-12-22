import {sides} from '../kit.mjs'
import {wave, breath, hold, arc, bounce, hit, death, four, trot, flinch, topple, wag} from '../beats.mjs'
import {ramps, grain, shade, solid, center} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

function snap(p, amount) {
 p.turn('jaw', -amount)
}

export default {
 id: 'lion_dance_pup',
 story: 'A puppy who found the lion dance head after the new year parade and never gave it back. It shakes the mane, snaps the jaw and expects applause.',
 role: 'Juvenile', health: 12, collision: {width: .8, height: 1.4}, yaw: .55, pitch: .22,
 build({bone, box, gaze}) {
  bone('heart', 0, 7, 1, null)
  box('pupfur', 0, 9, 2, 8, 6, 12)
  bone('cloth', 0, 12, -2)
  box('lioncloth', 0, 12.5, 4, 10, 1, 14)
  for (const s of sides) {
   box('lioncloth', s * 5, 10, 4, 1, 4, 14)
   box('lionfringe', s * 5, 7, 4, 0, 2, 14)
  }
  bone('head', 0, 12, -4)
  box('lionmask', 0, 16, -8, 10, 9, 8)
  for (const s of sides) box('lionfur', s * 5.5, 15.5, -7, 1, 8, 6)
  box('gold', 0, 21, -8, 6, 1, 6)
  box('lionhorn', 0, 22.5, -9, 2, 2, 2)
  gaze('head', 2.5, 17, -12, {eye: 'ember', lid: 'lionmask', w: 3, h: 3})
  bone('jaw', 0, 12, -6, 'head')
  box('lionjaw', 0, 11, -9.5, 8, 2, 6)
  box('tongue', 0, 12.3, -9.5, 4, 1, 3)
  for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 6]]) {
   bone('leg_' + name + '_' + side(s), s * 2.5, 7, z)
   box('pupleg', s * 2.5, 3.5, z, 3, 7, 3)
  }
  bone('tail', 0, 11, 8)
  box('lionfur', 0, 12.5, 9.5, 3, 3, 3, {pitch: -20})
 },
 coats: {
  pupfur: solid('dough', 3, {grain: .25}),
  pupleg: f => f.side < 4 && f.y >= f.H - 2 || f.side === 5 ? grain('dough', 5, f, .25) : shade('dough', 3, f, {grain: .25}),
  // Lion dance head: gold brow ridge above the eyes, a white fur lip and a gold crest down the crown.
  lionmask(f) {
   const {x, y, H, side} = f
   if (side === 1) {
    if (y === 0) return ramps.gold[x % 2 ? 4 : 3]
    if (y === 1 && center(f) < 4) return ramps.gold[center(f) < 1 ? 4 : 3]
    if (y >= H - 2) return grain('linen', 4, f, .3)
   }
   if (side === 4 && center(f) < 1) return ramps.gold[y % 2 ? 3 : 4]
   if (side < 4 && side !== 1 && y === 0) return ramps.gold[3]
   return shade('scarlet', 3, f, {grain: .26})
  },
  lionjaw(f) {
   if (f.side === 1 && f.y === 0) return f.x % 2 ? ramps.linen[5] : ramps.scarlet[2]
   if (f.side === 4) return grain('scarlet', 1, f, .3)
   return shade('scarlet', 2, f, {grain: .25})
  },
  lionfur(f) {
   if (f.side < 4 && f.y === f.H - 1 && f.x % 2) return ramps.linen[2]
   return shade('linen', 4, f, {grain: .4})
  },
  lionhorn: solid('gold', 4, {grain: .2}),
  lionfringe: f => f.x % 2 ? ramps.gold[f.y ? 3 : 4] : ramps.scarlet[f.y ? 2 : 3],
  // Lion dance cloth: scarlet with rows of gold scales.
  lioncloth(f) {
   const {x, y, side} = f
   if (side === 5) return grain('scarlet', 1, f, .2)
   if (y % 2 === 0 && (x + (y >> 1) % 2 * 2) % 4 === 0) return ramps.gold[3]
   return shade('scarlet', 3, f, {grain: .2})
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .6, loop: true, settle: ['heart']},
   {key: 'shake', length: 2.8, gesture: true, settle: ['heart']}, hit(), death(2.2)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1), 7 * wave(u, .25), 3 * wave(u, .4))
   snap(p, 14 * (bounce(u, .42, .04) + bounce(u, .52, .04)))
   p.turn('cloth', 0, 0, 1.5 * wave(u, .3))
   wag(p, u, 20 * hold(u, .7, .74, .86, .9), 12)
   p.blink(t, .8, 2.2)
  },
  walk(p, u) {
   trot(p, u, {swing: 28, rise: 1})
   p.turn('heart', 1.5 * wave(u, .25, 2), 0, 2 * wave(u))
   p.turn('head', 4 * wave(u, .1, 2), -4 * wave(u), 3 * wave(u, .2))
   snap(p, 8 * max(0, wave(u, .3, 2)))
   p.turn('cloth', 2 * wave(u, .3, 2), 0, 3 * wave(u, .35))
   wag(p, u, 16, 2)
  },
  shake(p, u, t) {
   const go = hold(u, .08, .18, .72, .86), hop = arc((u - .74) / .14)
   p.squat(four, .7 * go)
   p.move('heart', 0, 2 * hop)
   p.turn('head', 8 * go, 10 * go * wave(u, .1, 3), 18 * go * wave(u, 0, 6))
   snap(p, 22 * go * max(0, wave(u, .2, 6)) + 10 * hop)
   p.turn('cloth', 4 * go, 0, 8 * go * wave(u, .1, 6))
   wag(p, u, 30 * go, 10)
   p.blink(t, 2.4)
  },
  hit(p, u) {
   const k = flinch(p, u)
   snap(p, 18 * k)
   p.turn('cloth', -6 * k, 0, 4 * k)
   p.turn('tail', -14 * k)
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   snap(p, 16 * limp)
   p.turn('cloth', 0, 0, 6 * fall)
   p.turn('tail', -18 * limp)
  }
 }
}
