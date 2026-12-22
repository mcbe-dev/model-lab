import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death, two} from '../beats.mjs'
import {ramps, shade, scarlet} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

export default {
 id: 'bao_chick',
 story: 'This chick hatched inside a warm steamer and still thinks it is a bun. The apron was a gift from the chef.',
 role: 'Juvenile', health: 10, collision: {width: .9, height: 1.5}, yaw: .42, pitch: .24,
 build({bone, box, gaze}) {
  bone('heart', 0, 5, 0, null)
  box('chick', 0, 12, 0, 20, 13, 17)
  box('bao', 0, 12, .3, 17, 16, 14)
  box('bao', 0, 11.5, 0, 22, 9, 13)
  box('folds', 0, 20.6, 0, 15, 3, 12)
  box('bao', 0, 22.8, 0, 6, 3, 5)
  box('bao', 0, 13, 9, 8, 6, 4, {pitch: -20})
  box('smock', 0, 7.5, -9, 11, 7, 1)
  box('beak', 0, 13.5, -10, 5, 2, 4)
  gaze('heart', 6, 14, -8.5, {eye: 'bead', lid: 'dozing', w: 3, h: 3})
  bone('jaw', 0, 12.5, -8.5)
  box('beak', 0, 12.1, -9.8, 4, 1, 3)
  bone('knot', 0, 23.5, 0)
  for (const s of sides) box('bao', s * 3, 26, 0, 4, 6, 4, {roll: -s * 34})
  for (const s of sides) {
   bone('wing_' + side(s), s * 10.5, 13, 0)
   box('bao', s * 15, 14.5, 0, 9, 4, 9, {roll: s * 22})
   bone('leg_' + side(s), s * 5, 5.5, 0)
   box('beak', s * 5, 3.4, 0, 3, 4, 3)
   box('beak', s * 5, 1, -1.5, 6, 2, 8)
  }
 },
 coats: {
  smock(f) {
   const {x, y, W, H, side} = f
   return side === 1 && blossom(x, y - 1, W, H - 1) ? ramps.dough[4] : scarlet(f)
  },
  chick(f) {
   const {side, x, y, W} = f, X = Math.abs(x + .5 - W / 2)
   if (side === 1 && X > 6 && X < 9 && (y === 7 || y === 8)) return ramps.pink[3]
   // Steamed dough: soft two-texel dimples one step down, so the big round body is never one flat white.
   return shade('dough', 5, f, {grain: .3})
  },
  folds(f) {
   if (f.side === 4) {
    const a = Math.atan2(f.y + .5 - f.H / 2, f.x + .5 - f.W / 2)
    return ramps.dough[Math.floor((a + Math.PI) / (Math.PI / 8)) % 2 ? 5 : 3]
   }
   return f.x % 4 === 3 ? ramps.dough[2] : shade('dough', 5, f)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .7, loop: true, settle: ['heart']},
   {key: 'flutter', length: 2.2, gesture: true}, hit(), death(1.8)
  ],
  idle(p, u, t) {
   p.squat(two, .5 * breath(2 * u))
   p.turn('heart', 0, 0, 1.5 * wave(u))
   for (const s of sides) {
    p.turn('leg_' + side(s), 0, 0, -1.5 * wave(u))
    p.turn('wing_' + side(s), 0, 0, s * (5 * wave(u, .1, 2) + 12 * hold(u, .55, .6, .7, .78) * wave(u, 0, 10)))
   }
   p.move('jaw', 0, -.9 * (hold(u, .56, .6, .62, .66) + hold(u, .68, .72, .74, .78)))
   p.turn('knot', 0, 0, 4 * wave(u, .2))
   p.blink(t, .6, 1, 2.1)
  },
  walk(p, u) {
   p.turn('heart', 0, 5 * wave(u, .25), 7 * wave(u))
   for (const s of sides) {
    const delay = s > 0 ? 0 : .5
    p.turn('leg_' + side(s), 24 * wave(u, delay))
    p.move('leg_' + side(s), 0, 1 * lift(u, delay))
    p.turn('wing_' + side(s), 0, 0, s * (8 + 8 * wave(u, .1, 2)))
   }
   p.turn('knot', 6 * wave(u, .1, 2))
  },
  flutter(p, u) {
   const crouch = hold(u, 0, .12, .14, .2) + hold(u, .74, .8, .82, .94), air = hold(u, .16, .4, .5, .76)
   p.squat(two, 1.4 * crouch)
   p.move('heart', 0, 13 * air)
   p.turn('heart', 4 * air, 0, 4 * air * wave(u, 0, 4))
   for (const s of sides) {
    p.turn('wing_' + side(s), 0, 0, s * (8 * air + 30 * hold(u, .14, .2, .68, .8) * wave(u, 0, 11)))
    p.turn('leg_' + side(s), 13 * air * wave(u, s > 0 ? 0 : .5, 6))
   }
   p.move('jaw', 0, -.9 * air)
   p.turn('knot', -8 * air * wave(u, 0, 6))
  },
  hit(p, u) {
   const k = breath(u)
   p.move('heart', 0, 3 * arc(u))
   p.turn('heart', 8 * k)
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 26 * k)
   p.move('jaw', 0, -.9 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const tip = unit((u - .12) / .36) ** 2, thud = bounce(u, .55, .06), limp = smooth((u - .5) / .25)
   p.turn('heart', 92 * tip - 7 * thud, 0, 0)
   for (const s of sides) {
    p.turn('wing_' + side(s), 0, 0, s * (26 * hold(u, 0, .15, .4, .55) - 8 * limp))
    p.turn('leg_' + side(s), 8 * limp + s * 6 * limp)
   }
   p.turn('knot', 0, 0, 6 * limp)
   p.move('jaw', 0, -.8 * limp)
   p.shut(smooth((u - .42) / .14))
  }
 }
}
