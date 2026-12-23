import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, knots, hit, death} from '../curves.mjs'
import {quadruped, stand, place, level, paced} from '../gait.mjs'
import {blink, blow, glance, flinch} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {hide, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

function build({bone, box, within}) {
 const beam = limb(box)
 // Spread toes ahead of a sole that ends at `z`.
 const toes = (z, length, spread, paint = 'toe') => {
  for (const i of [-1, 0, 1]) {
   const a = spread * Math.abs(i) * Math.PI / 180, reach = length / 2
   box(paint, i * (1.1 + Math.sin(a) * reach), .5, z - Math.sin(a) / 2 - Math.cos(a) * reach, 1, 1, length, {yaw: -spread * i})
  }
 }
 bone('heart', 0, 5, 3, null)
 within([0, 6, 3], {pitch: 8}, () => {
  box('skin', 0, -.6, -.5, 12, 6, 10)
  box('skin', 0, -.3, -.5, 9, 8, 11)
  // A navy girth with a brass clasp on each flank runs under the stamp.
  box('navy', 0, -.6, -2.9, 13, 7, 3)
  box('navy', 0, -.3, -2.9, 10, 9, 4)
  for (const s of sides) box('buckle', s * 6.5, 1.9, -2.9, 1, 3, 4)
  // A sheet of paper that lies on the slope of the back, with its perforation around it.
  bone('stamp', 0, 4, -2.6)
  within([0, 4.35, 1.7], {pitch: 4, roll: -3}, () => {
   box('stamp', 0, 0, 0, 8, 1, 9)
   box('teeth', 0, 0, 0, 0, 10, 11, {roll: 90})
  })
  bone('hips', 0, -1, 4.6)
  box('skin', 0, -.6, 5.8, 10, 5, 4)
 })
 bone('head', 0, 8, -1.5)
 box('head', 0, 9.5, -4, 14, 3, 6)
 box('head', 0, 9.5, -8, 12, 3, 2)
 box('head', 0, 9, -9.5, 8, 2, 1)
 // The clerk's cap sits between the eyes.
 box('cap', 0, 12.4, -4.6, 4, 3, 4)
 box('ink', 0, 11.4, -7.6, 4, 1, 2)
 box('gold', 0, 13, -6.8, 2, 2, 1)
 bone('jaw', 0, 7.6, -1.5, 'head')
 box('jaw', 0, 7, -3.9, 13, 2, 6)
 box('jaw', 0, 7, -7.9, 11, 2, 2)
 box('jaw', 0, 7, -9.4, 7, 2, 1)
 bone('throat', 0, 6.4, -4, 'jaw')
 box('skin:throat', 0, 5.2, -4.4, 10, 3, 7)
 bone('tongue', 0, 8, -3.4, 'head')
 box('tongue', 0, 8, -5.9, 2, 1, 5)
 bone('tongue_tip', 0, 8, -8, 'head')
 box('tongue', 0, 8, -8, 4, 1, 2)
 bone('fx_letter', 0, 8.6, -5, 'head')
 box('letter', 0, 8.6, -5, 6, 1, 4)
 bone('bulge', 0, 11, -5, 'head')
 for (const s of sides) within([s * 4.7, 12.4, -5], {yaw: -14 * s}, () => box('skin:lid', 0, 0, 0, 5, 5, 5))
 bone('eyes', 0, 12.7, -6, 'bulge')
 for (const s of sides) within([s * 4.7, 12.4, -5], {yaw: -14 * s}, () => box('gaze', s * .8, .2, -1.2, 4, 4, 4))
 for (const s of sides) {
  const name = '_front_' + side(s), shoulder = [s * 5, 6, -2], elbow = [s * 7.6, 4, -.6], wrist = [s * 5.8, 1.6, -4.4]
  bone('leg' + name, ...shoulder)
  beam('skin:arm', shoulder, elbow, 3, 3, 1)
  bone('shin' + name, ...elbow, 'leg' + name)
  beam('skin:arm', elbow, wrist, 2, 2, 1)
  bone('foot' + name, ...wrist, 'shin' + name)
  within([wrist[0], 0, wrist[2]], {yaw: 22 * s}, () => {
   box('toe', 0, 1.3, -.4, 3, 2, 3)
   toes(-1.2, 3, 26)
  })
 }
 for (const s of sides) {
  const name = '_rear_' + side(s), hip = [s * 6.4, 4.8, 9], knee = [s * 8, 6, 2.2], ankle = [s * 8, 1.6, 8]
  bone('leg' + name, ...hip, 'hips')
  beam('skin:thigh', hip, knee, 4, 5, 1)
  bone('shin' + name, ...knee, 'leg' + name)
  beam('skin:shin', knee, ankle, 3, 3)
  bone('foot' + name, ...ankle, 'shin' + name)
  within([ankle[0], 0, ankle[2]], {yaw: -8 * s}, () => {
   box('toe', 0, 1.3, -.2, 3, 2, 3)
   box('toe', 0, .5, -3.2, 3, 1, 4)
   toes(-5.2, 4, 20)
   box('web', 0, .5, -6.7, 4, 0, 3)
  })
 }
}

const mod = (a, n) => ((a % n) + n) % n
const skin = hide((x, y, z, {side: f}, [part]) => {
 const wide = Math.abs(x)
 if (part === 'throat') return ['cream', y > 5 ? 4 : 3.4]
 if (part === 'lid') return ['moss', y > 13.6 && mod(z, 3) < 1.2 ? 2 : 4]
 if (part === 'thigh') return mod(z, 3.6) < 1.5 && y > 3.6 ? ['moss', 1.4] : ['moss', y < 4 ? 4.6 : 3.6]
 if (part === 'shin') return mod(y, 2.6) < 1 ? ['moss', 1.6] : ['moss', 3.4]
 if (part === 'arm') return mod(y + .4, 2.4) < .9 ? ['moss', 1.8] : ['moss', 4]
 if (y < 4.4 - .12 * z && wide < 6.4 || f === 5) return ['cream', mod(x + 2 * z, 5) < 1.6 ? 3 : 4]
 return ['moss', Math.sin(1.3 * z + x) * Math.sin(1.1 * y) > .45 ? 1.4 : 3.6]
}, {seed: 4, fleck: .1})
const picture = ['..RR..', '.RRRr.', '.CCCC.', '.RRRr.', '.rrrr.', '..GG..', '.T..T.']
const coats = {
 skin,
 // The dark line of the mouth runs along the lower edge and rises at the corners into a smile.
 head: world((face, args) => {
  const {side: f, y, H, at: [x, , z]} = face, wide = Math.abs(x)
  if (f === 5) return ramps.pink[mod(Math.floor(x) + Math.floor(z), 3) ? 1 : 0]
  if (f < 4 && (y === H - 1 && z < -2.4 || y === H - 2 && z > -3.6 && z < -1.4 && f !== 1)) return ramps.moss[0]
  if (f === 1 && z < -10.8 && y === 0 && wide > 1.6 && wide < 3) return ramps.moss[0]
  if (f === 4 && z > -3 && wide > 2 && wide < 5) return ramps.moss[1]
  return tone('moss', (f === 4 ? 4 : y ? 3 : 4) + (Math.sin(1.1 * x) * Math.sin(1.7 * z) > .55 ? -1.6 : 0))
 }),
 jaw: world(({side: f, x, y, at}) => {
  if (f === 4) return ramps.pink[2 + (x + y) % 2]
  if (f === 5) return ramps.cream[2 + (x + y) % 2]
  return y ? ramps.cream[3 + (Math.floor(at[0] + at[2]) & 1)] : ramps.moss[5 - (x % 3 === 1)]
 }),
 toe: face => tone('moss', (face.side === 4 ? 4 : 3) + (face.y === 0 && face.side > 3 ? 1 : 0) - (face.x + face.y) % 2),
 web: ({x, y}) => ramps.moss[y ? 3 - (x & 1) : 5],
 // A gold ball with the long flat pupil of a frog.
 gaze: world(({side: f, x, y, W, at}) => {
  const outer = at[0] < 0 ? x : W - 1 - x
  if (f === 1 && y === 1 && outer === 1) return 'ffffff'
  if (f === 1 && y > 0 && y < 3) return '15111b'
  if ((f === 0 || f === 2) && y === 1 && at[2] < -6) return '15111b'
  return ramps.gold[f === 4 ? 4 + (x + y) % 2 : y ? y < 3 ? 3 : 2 : 5]
 }),
 tongue: face => surface(ramps.pink, face, face.side === 4 ? 0 : -1),
 cap: face => face.side < 4 && face.y === face.H - 1 ? ramps.gold[2 + face.x % 2] : surface(ramps.navy, face, face.side === 4 ? 1 : 0),
 buckle: ({x, y, W, H, side: f}) => f % 2 === 0 && f < 4 && x > 0 && x < W - 1 && y > 0 && y < H - 1 ? ramps.navy[1] : ramps.gold[y ? 3 : 4],
 // A red airship seen from above on a blue sky. Its nose points at the head.
 stamp: ({side: f, x, y, W, H}) => {
  if (f !== 4) return ramps.cream[3 + (x & 1)]
  const key = picture[H - 2 - y]?.[x - 1]
  if (!key) return ramps.cream[5 - (x + y) % 2]
  return key === '.' ? ramps.navy[y < 2 ? 5 : x * y % 5 ? 4 : 5] : {R: ramps.red[4], r: ramps.red[2], C: ramps.cream[5], G: ramps.gold[3], T: ramps.gold[4]}[key]
 },
 teeth: ({x, y, W, H}) => {
  const edge = x === 0 || x === W - 1, end = y === 0 || y === H - 1
  return edge && end || (edge && y % 2 === 0) || (end && x % 2 === 0) ? undefined : ramps.cream[4 + (x + y >> 1) % 2]
 },
 letter: ({side: f, x, y, W, H}) => {
  if (f < 4) return ramps.cream[3]
  if (x === 0 || y === 0 || x === W - 1 || y === H - 1) return [ramps.red[3], ramps.cream[5], ramps.navy[4]][(x + y) % 3]
  return y === 1 && (x === 2 || x === 3) ? ramps.red[4] : ramps.cream[4 + x % 2]
 }
}

const legs = quadruped({knee: -1, hock: 1})
const [fore, hind] = ['front', 'rear'].map(end => legs.filter(leg => leg.end === end))
// A smooth line through [u, value] keys that closes over the loop. The first key stands at 0.
function line(u, keys) {
 const n = keys.length, key = i => [keys[mod(i, n)][0] + Math.floor(i / n), keys[mod(i, n)][1]]
 const i = keys.findLastIndex(([at]) => at <= u % 1), [a, b, c, d] = [i - 1, i, i + 1, i + 2].map(key)
 const h = c[0] - b[0], t = (u % 1 - b[0]) / h, m = (c[1] - a[1]) / (c[0] - a[0]) * h, k = (d[1] - b[1]) / (d[0] - b[0]) * h
 return b[1] + t * (m + t * (3 * (c[1] - b[1]) - 2 * m - k + t * (2 * (b[1] - c[1]) + m + k)))
}
const reach = 16, duty = .5
// The tongue and its tip leave the mouth together. `out` counts units.
const lash = (p, out) => {
 p.grow('tongue', 1, 1, 1 + out / 5)
 p.move('tongue_tip', 0, 0, -out)
}
const gulp = (p, k) => {
 p.move('bulge', 0, -1.5 * k)
 p.grow('throat', 1 + .06 * k, 1 + .3 * k, 1 + .06 * k)
}
const motion = {
 step: .05,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'hop', length: .9, loop: true, travel: true, ...paced(.9, {reach, duty})},
  {key: 'snap', length: 3.2, gesture: true}, hit(), death(1.6)
 ],
 idle(p, u) {
  const t = 3.6 * u, left = glance(u, .3, .34, .48, .56), right = glance(u, .72, .76, .86, .94)
  const pulse = hold(u, 0, .04, .26, .3) + hold(u, .5, .54, .68, .72)
  p.move('heart', .3 * wave(u, .1), .2 * wave(u, 0, 2) - .2)
  p.turn('heart', .8 * wave(u, .1, 2))
  p.turn('head', 1.2 * wave(u, .2, 2) + 4 * left, 12 * left - 9 * right, 5 * right)
  p.grow('throat', 1 + .03 * pulse * wave(u, 0, 12), 1 + .22 * pulse * (.5 + .5 * wave(u, 0, 12)), 1)
  p.move('eyes', .25 * left - .25 * right)
  p.move('bulge', 0, -.9 * (strike(u, 1.05 / 3.6, .05) + strike(u, 2.6 / 3.6, .05)))
  stand(p, legs)
  blink(p, t, [1.05, 2.6, 2.85])
 },
 hop(p, u) {
  p.move('heart', 0, line(u, [[0, .8], [.15, -1.4], [.27, 2.5], [.38, 5], [.5, 7.2], [.74, 9], [.9, 5]]), line(u, [[0, -1], [.22, 2.4], [.36, 1], [.5, -3], [.7, -2.4]]))
  p.turn('heart', line(u, [[0, -9], [.17, 3], [.32, 9], [.5, 20], [.7, 6], [.9, -12]]))
  p.turn('hips', line(u, [[0, 6], [.2, 4], [.5, -8], [.75, 4]]))
  p.turn('head', line(u, [[0, 8], [.18, -5], [.4, -7], [.52, -12], [.8, 5]]))
  p.turn('stamp', -line(u, [[0, 5], [.12, 9], [.26, 0], [.5, 1], [.8, 3]]))
  p.move('bulge', 0, -1.1 * strike(u, .13, .12))
  p.grow('throat', 1, line(u, [[0, 1], [.16, 1.3], [.4, .95], [.7, 1.1]]))
  for (const {chain, bend} of hind) {
   const planted = u < duty, z = 4 + reach * (u / duty - .5)
   place(p, chain, {
    bend, y: planted ? 0 : line(u, [[0, 0], [duty, 0], [.64, 4.4], [.8, 4.6], [.93, 1.4]]),
    z: planted ? z : line(u, [[0, -4], [.4, 8.8], [duty, 12], [.62, 13], [.8, 1], [.92, -4.6]]),
    pitch: line(u, [[0, 2], [.06, 0], [.3, 0], [.4, -14], [duty, -50], [.62, -84], [.8, -26], [.94, 8]])
   })
  }
  for (const {chain, bend} of fore) {
   const at = mod(u + .06, 1), planted = at < .3
   place(p, chain, {
    bend, y: planted ? 0 : line(at, [[0, 0], [.3, 0], [.5, 5], [.7, 6], [.9, 2.2]]),
    z: planted ? 32 * at - 4 : line(at, [[0, -4], [.2, 2.4], [.3, 5.6], [.42, 5.6], [.72, 0], [.9, -4.8]]),
    pitch: line(at, [[0, 6], [.06, 0], [.2, 0], [.3, -22], [.5, -60], [.74, -30], [.92, 12]])
   })
  }
 },
 snap(p, u) {
  // A letter slips out from under the stamp and flutters past. The tongue brings it back in a fifth of a second.
  const t = 3.2 * u, shot = 1.5, out = 14 * knots(t, [[shot, 0], [shot + .1, 1], [shot + .2, 0]])
  const flight = i => knots(t, [[0, [0, 0, 0]], [.1, [0, 1, 9]], [.3, [9, 3, 8]], [.55, [11, 10, -2]], [.85, [-2, 11, -14]], [1.15, [5, 6, -19]], [1.45, [0, 0, -19]]].map(([at, spot]) => [at, spot[i]]))
  const caught = t >= shot + .1, inside = t > shot + .19
  p.move('fx_letter', ...(inside ? [0, 0, 0] : caught ? [0, 0, -5 - out] : [0, 1, 2].map(flight)))
  if (!caught) p.turn('fx_letter', 0, 0, 26 * wave(t, 0, 1.7) * hold(t, .1, .3, 1.2, 1.5))
  const watch = hold(t, .2, .4, 1.3, 1.5), aim = hold(t, 1.05, 1.4, 1.5, 1.6), lunge = hold(t, 1.47, 1.55, 1.65, 1.9)
  const swallow = hold(t, 1.78, 1.9, 2.05, 2.2), smug = hold(t, 2.2, 2.4, 2.85, 3.1)
  p.move('heart', 0, -.9 * aim + .5 * lunge - .5 * swallow + .5 * smug, 1.6 * aim - 1.6 * lunge)
  p.turn('heart', 5 * watch - 3 * aim - 3 * lunge + 4 * smug)
  p.turn('head', 12 * watch - 13 * aim - 2 * lunge - 8 * swallow + 9 * smug, knots(t, [[.2, 0], [.5, -16], [.9, 5], [1.2, -8], [1.45, 0]]), 5 * smug * wave(t, .1, 1.6))
  p.turn('jaw', -19 * hold(t, shot - .06, shot + .04, shot + .16, shot + .24))
  lash(p, out)
  p.move('eyes', -.4 * knots(t, [[.2, 0], [.5, -1], [.9, .5], [1.2, -.6], [1.45, 0]]), .3 * watch - .9 * smug)
  gulp(p, swallow)
  p.turn('stamp', -10 * hold(t, .05, .15, .25, .5) - 4 * strike(t, 1.62, .15))
  stand(p, legs)
  blink(p, t, [], Math.max(1.1 * swallow, .52 * smug))
 },
 hit(p, u) {
  const k = flinch(p, u, legs, {back: 1.2, drop: 1, pitch: 6, nod: -8, turn: 10})
  p.turn('jaw', -14 * Math.max(0, k))
  p.turn('stamp', -9 * k)
  p.move('bulge', 0, -1.2 * Math.max(0, k))
 },
 death(p, u) {
  // Jumps with fright, belly flops with all four legs out and lets its tongue hang over the lip.
  const shock = blow(Math.min(1, u / .3)), air = hold(u, .08, .22, .24, .4), sprawl = smooth((u - .1) / .16)
  const flat = smooth((u - .3) / .12), thud = strike(u, .49, .07), rest = smooth((u - .54) / .22)
  p.move('heart', 0, -.5 * hold(u, 0, .06, .08, .14) + 7 * air, 1.4 * shock)
  p.turn('heart', 7 * shock + 7 * air - 13 * flat, 0, 5 * wave(u, 0, 5) * (1 - smooth(u / .3)))
  p.turn('head', -5 * air + 3 * flat + 9 * thud - 2 * rest, 0, 4 * rest)
  p.turn('jaw', -16 * air - 5 * rest)
  p.turn('stamp', -16 * strike(u, .45, .1))
  p.grow('throat', 1, 1 - .3 * flat - .2 * thud, 1)
  lash(p, 3 * rest)
  p.turn('tongue_tip', -75 * rest)
  p.move('tongue_tip', 0, -.9 * rest, 0)
  p.move('bulge', 0, -1.1 * rest)
  p.land(flat, /heart|hips|jaw|throat/)
  p.move('heart', 0, 1.1 * thud)
  for (const {chain, bend, s} of fore) {
   place(p, chain, {
    bend, y: 5 * hold(u, .1, .22, .24, .37), yaw: -s * 34 * sprawl,
    x: s * (4.4 * sprawl + thud), z: -2 * sprawl, pitch: -14 * hold(u, .1, .2, .24, .38)
   })
  }
  // The hind legs flip out sideways in the air and stay there: thigh, shin and foot at angles of the world.
  for (const {chain, bend, s} of hind) {
   place(p, chain, {bend, y: 3 * hold(u, .1, .2, .24, .4)})
   for (const [i, [pitch, yaw]] of [[-20 + 12 * thud, -74], [-24, 26], [0, -50]].entries()) {
    const {rotation, position = [0, 0, 0]} = p.pose[chain[i]]
    level(p, chain[i], pitch, s * yaw)
    p.pose[chain[i]] = {
     rotation: p.pose[chain[i]].rotation.map((v, c) => rotation[c] + (v - rotation[c]) * sprawl), position: position.map(v => v * (1 - sprawl))
    }
   }
  }
  blink(p, 0, [], Math.max(strike(u, .06, .06), smooth((u - .52) / .12)))
 }
}

export default {
 id: 'stamp_frog',
 story: 'A frog licks every stamp at the counter. It keeps one on its back for luck, and the glue has never run out.',
 role: 'Creature', health: 10, collision: {width: .8, height: .8}, yaw: .7, pitch: .4,
 egg: ['#67983a', '#ece0cb'], build, coats, motion
}
