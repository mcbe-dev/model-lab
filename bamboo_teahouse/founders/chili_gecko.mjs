import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, bounce, hit, death, four, diagonal} from '../beats.mjs'
import {ramps, rim, shade} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const curl = Array.from({length: 7}, (_, i) => 'tail_' + i)

export default {
 id: 'chili_gecko',
 story: 'A gecko that naps in the spice drawer. Its tail curls tighter as the day gets hotter.',
 role: 'Creature', health: 12, collision: {width: 1, height: .9}, yaw: .86, pitch: .28,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 7, 0, null)
  box('chili', 0, 8.5, 1, 10, 7, 18)
  box('belly', 0, 5.6, 1, 8, 2, 17)

  bone('head', 0, 10, -8)
  box('chili', 0, 12, -13, 12, 8, 11)
  box('chili', 0, 10.5, -20, 10, 5, 5)
  sideGaze('head', 6, 12.5, -15, {eye: 'slit', lid: 'chili', h: 5, d: 5})
  bone('jaw', 0, 8, -9, 'head')
  box('belly', 0, 7, -15.6, 10, 2, 13)
  bone('leaves', 0, 16, -11, 'head')
  box('scallion', 0, 16.8, -11, 9, 2, 8)
  for (const s of sides) box('scallion', s * 6.2, 17.2, -11.5, 7, 2, 5, {roll: -s * 18, yaw: s * 14})
  box('scallion', 0, 17.2, -16.4, 5, 2, 6, {pitch: -14})
  box('scallion', 0, 19.6, -10, 3, 5, 3, {pitch: -16})

  for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 8]]) {
   bone('leg_' + name + '_' + side(s), s * 5, 8, z)
   box('chili', s * 7.6, 6.6, z, 7, 4, 5, {roll: -s * 22})
   box('chili', s * 10, 3.6, z, 4, 5, 4)
   box('cream', s * 10.4, 1, z - 1.4, 6, 2, 7)
  }
  let z = 9, y = 8.6
  const bends = [-6, -34, -68, -104, -146, -192, -236]
  bends.forEach((pitch, i) => {
   const a = pitch * Math.PI / 180, w = [8, 7, 6, 6, 5, 5, 4][i], d = [7, 7, 7, 6, 6, 5, 4][i]
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
   box(i % 2 ? 'pepper' : 'chili', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d + 1, {pitch})
   y -= Math.sin(a) * d
   z += Math.cos(a) * d
  })
 },
 coats: {
  chili(f) {
   if (f.side === 4 && f.W > 8 && f.y % 6 < 2 && Math.abs(f.x + .5 - f.W / 2) < 3) return ramps.orange[2 + f.x % 2]
   if ((f.side === 0 || f.side === 2) && f.W > 14 && f.x % 6 < 2 && f.y < 3) return ramps.orange[2 + f.y % 2]
   return shade('scarlet', 4, f, {grain: .3})
  },
  pepper: f => f.side < 5 && f.y > f.H - 4 ? shade('orange', 2, f) : shade('scarlet', 4, f, {grain: .3}),
  slit(f) {
   const front = f.side === 2 ? f.x : f.W - 1 - f.x
   if (f.side !== 0 && f.side !== 2 || rim(f) === 0 || front === 1 && f.y > 1) return ramps.ink[(f.x + f.y) % 3 ? 0 : 1]
   return ramps.ember[f.y === 1 ? 3 : 1]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
   {key: 'spice', length: 2.4, gesture: true}, hit(), death(2)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(2 * u))
   p.turn('head', 2 * wave(u, .1), 8 * wave(u))
   p.turn('leaves', 5 * wave(u, .3), 0, 3 * wave(u, .2))
   curl.forEach((name, i) => p.turn(name, 2.2 * breath(u + .06 * i), i < 2 ? 6 * wave(u, .1 * i) : 0))
   p.blink(t, 1.1, 2.4, 2.6)
  },
  walk(p, u) {
   p.turn('heart', 0, 3 * wave(u))
   p.turn('head', 0, -6 * wave(u, .05))
   for (const leg of four) {
    const reach = leg.includes('front') ? 20 : 26
    p.turn(leg, 0, (leg.endsWith('right') ? -1 : 1) * reach * wave(u, diagonal(leg)))
    p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
   }
   curl.forEach((name, i) => p.turn(name, 2, i < 3 ? 8 * wave(u, .15 + .1 * i) : 0))
   p.turn('leaves', 6 * wave(u, .1, 2))
  },
  spice(p, u) {
   const inhale = hold(u, .02, .22, .28, .38), puff = hold(u, .32, .4, .62, .9)
   p.turn('heart', 5 * inhale - 2 * puff)
   for (const leg of four) p.turn(leg, -5 * inhale + 2 * puff)
   p.turn('head', 8 * inhale + 4 * puff, 5 * puff * wave(u, 0, 12))
   p.turn('jaw', -4 * inhale - 20 * puff)
   p.turn('leaves', -10 * inhale + 14 * puff)
   curl.forEach((name, i) => p.turn(name, -3 * inhale * (i > 1 ? 0 : 1) + [4, 10, 16, 20, 22, 20, 14][i] * puff, i < 2 ? 4 * puff * wave(u, i * .1, 5) : 0))
  },
  hit(p, u) {
   const k = breath(u)
   p.turn('head', 5 * k, 12 * k)
   p.squat(four, .6 * k)
   p.turn('jaw', -10 * k)
   curl.forEach(name => p.turn(name, 6 * k))
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const fall = unit((u - .14) / .34) ** 2, limp = smooth((u - .4) / .35)
   p.turn('heart', 0, 0, 88 * fall - 7 * bounce(u, .55, .06))
   p.turn('head', -5 * limp, 5 * limp)
   p.turn('jaw', -9 * limp)
   for (const leg of four) p.turn(leg, (leg.includes('front') ? 12 : -12) * limp, 0, (leg.endsWith('right') ? 1 : -1) * -8 * limp)
   curl.forEach((name, i) => p.turn(name, [3, 8, 12, 16, 18, 18, 12][i] * limp))
   p.turn('leaves', 0, 0, 6 * limp)
   p.shut(smooth((u - .4) / .14))
  }
 }
}
