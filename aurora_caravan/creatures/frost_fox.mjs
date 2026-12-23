import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../paint.mjs'
import {coat, drawn, toes, shade, ramp} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, arc, hit, death, blink, look, plume, quiet} from '../moves.mjs'

const {max, abs, sin, PI} = Math
const frost = ramp('5f7396 7f93b2 a0b3cb c0cfdf dbe5ed eef3f7 fcfdfe')
const slate = ramp('1f2533 2f3748 424d63 58657e 73819b 93a1b8 b4c1d2')
const wool = ramp('23626b 2f7d83 43999a 63b5ae 93d0c4')

// A blue-grey cape over a white fox: darkest on the spine, ragged on the flanks.
const back = coat((x, y, z) => {
 if (y > 15.6 || y > 14.6 && abs(x) < 2.4) return [frost, 1.1, .8]
 if (y > 12.7 - (z > 5 ? .8 : 0)) return [frost, 2, .7]
 return [frost, y < 8.4 ? 4.2 : 5.3, .8]
})
const fluff = coat((x, y) => [frost, y > 14 ? 2.2 : 5.3, 1], {length: 5, share: .8})
const bib = coat((x, y) => [frost, y < 8.6 ? 4 : 5.4, 1], {length: 4, share: .8})
const haunch = coat((x, y) => [frost, y > 12.2 ? 2.2 : 5, 1], {rim: .7, length: 4, share: .8})
const leg = coat((x, y) => y > 5.4 ? [frost, 3] : [slate, 4.6], {rim: 1, length: 4, share: .6})
const paw = toes(frost, 5.4)
const brush = coat((x, y, z) => y > 12.6 - (z - 9) * .08 ? [frost, abs(x) < 2 ? 1.2 : 2.4] : [frost, y < 7 ? 4.2 : 5.3, .8], {length: 5, share: .8})
const tip = coat((x, y, z) => [slate, z > 26.4 ? 1.6 : 3.4], {length: 4, share: .8})
const skull = coat((x, y) => y > 20.4 ? [frost, 1.8] : [frost, 5], {length: 4})
const face = drawn(skull, {1: `
 ggggddgggg
 gkkgddgkkg
 kwwwggwwwk
 wwwwwwwwww
 wwwwwwwwww`}, {d: [frost, .8], g: [frost, 2], w: [frost, 5.4], k: [slate, 2]})
const jowl = coat((x, y) => [frost, y > 15 ? 5.4 : 4], {length: 4, share: .5})
const cheek = coat((x, y) => [frost, y > 18.4 ? 3 : y > 15.6 ? 5.4 : 4], {length: 4, share: .8})
const snout = drawn(coat((x, y) => [frost, y > 16.6 ? 4 : 5.4], {length: 4, share: .3, edge: false}), {0: `
 ...
 ...
 kkk`, 2: `
 ...
 ...
 kkk`}, {k: [slate, 2.4]})
const muzzle = drawn(coat(() => [frost, 5.4], {length: 4, share: .3, edge: false}), {0: `
 ...
 kkk`, 1: `
 .kk.
 skks`, 2: `
 ...
 kkk`}, {k: [slate, 1.6], s: [frost, 3]})
const bridge = coat(() => [frost, 2.4], {length: 3, share: .5})
const chin = coat(() => [frost, 4.4], {length: 3, share: .5})
const nose = f => shade(slate, f.side === 4 ? 3 - f.y % 2 : f.y === 0 && f.x === 0 ? 2 : .2)
const ear = drawn(coat((x, y, z, f) => f.side === 1 ? [frost, 5] : [slate, y > 23 ? 2 : 3.6], {length: 3}), {1: `
 sdkds
 wdkdw
 wwdww`}, {w: [frost, 5.4], s: [frost, 3], d: [slate, 2.4], k: [slate, 1]})
const point = drawn(coat(() => [slate, 2]), {1: `
 sss
 sds`}, {s: [slate, 3.6], d: [slate, 2]})
// An almond eye: bright toward the nose, with a dark inner corner. The argument is the inner column.
const gem = ({side, x, y, W}, inner) => {
 if (side !== 1) return shade(slate, y ? 0 : 1)
 const out = abs(x - inner)
 if (y && !out) return shade(slate, .4)
 return ramps.glow[y ? 3 - out : out === 1 ? 4 : 3 - (out > 1)]
}
const knit = f => shade(wool, 2 + (f.side < 4 && (f.x + f.y) % 2 ? .8 : 0) + (f.side === 4 ? 1 : 0) - (f.y === f.H - 1 ? 1.4 : 0))
const knot = f => shade(ramps.cloth, f.side === 4 || f.y === 0 ? 4.6 : f.x === f.W - 1 || f.y === f.H - 1 ? 1.4 : 3)
const cuff = f => shade(frost, f.side < 4 && f.x % 2 ? 4 : 5.6)

export function model(creature) {
 const {bone, box, beam} = creature('frost_fox', {
  story: 'An arctic fox scouts the drifts for mouse tunnels and for the caravan’s lost mittens. It keeps both in the same scarf.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.1}, yaw: .7, pitch: .2,
  paints: {back, fluff_: fluff, bib, haunch, leg, paw, brush, tip, face, jowl, cheek, snout, muzzle, bridge, chin, nose, ear_: ear, point, gem, knit, knot, cuff}
 })
 bone('heart', 0, 10.5, 5.5, 'root')
 box('back', 0, 11.3, 5, 10, 7, 8)
 box('back', 0, 15, 5.2, 7, 2, 7)
 box('fluff_', 0, 11.3, 9.4, 8, 6, 2)

 bone('chest', 0, 11, 1)
 box('back', 0, 11.7, -2.2, 11, 7, 8)
 box('back', 0, 15.6, -2, 8, 2, 8)
 box('bib', 0, 11, -6.8, 7, 6, 3)
 box('bib', 0, 7.7, -5, 3, 2, 4)

 bone('neck', 0, 13.5, -5, 'chest')
 box('fluff_', 0, 14.8, -7.2, 8, 7, 6, {pitch: -24})
 box('scarf', 0, 13.2, -6.9, 12, 3, 9, {pitch: -24})
 box('scarf', 0, 15.2, -7.4, 10, 2, 8, {pitch: -16})
 box('knot', 2.6, 11.4, -11.6, 4, 3, 3, {roll: 14})
 bone('scarf_0', 3.2, 10.4, -12, 'neck')
 box('sash:1', 3.4, 7.2, -12, 3, 7, 0, {roll: -6})
 bone('scarf_1', 2, 10.4, -11.6, 'neck')
 box('sash:1', 1.4, 8.2, -11.6, 3, 5, 0, {roll: 10})
 bone('mitten', 6.6, 12, -5.6, 'neck')
 box('cuff', 7, 11.2, -5.4, 2, 2, 4)
 box('knit', 7, 8.4, -5.4, 2, 4, 3)
 box('knit', 7, 9, -7.2, 1, 2, 1)

 bone('head', 0, 15.4, -9, 'neck')
 box('face', 0, 19, -11.4, 10, 5, 6)
 box('jowl', 0, 15.4, -11.6, 8, 3, 5)
 box('face', 0, 21.8, -11, 6, 1, 4)
 box('snout', 0, 15.9, -15, 5, 3, 3)
 box('muzzle', 0, 15.3, -17.2, 4, 2, 3)
 box('bridge', 0, 17.3, -16, 2, 1, 5, {pitch: -18})
 box('nose', 0, 16.5, -18.8, 2, 1, 1)
 for (const s of sides) {
  box('cheek', s * 5.2, 17, -10.8, 2, 5, 4, {roll: -s * 10})
  box('cheek', s * 5.9, 16.2, -8.4, 1, 4, 4, {pitch: 16, yaw: s * 24})
 }
 bone('eyes', 0, 18.4, -14.6, 'head')
 for (const s of sides) box('gem:' + (s > 0 ? 0 : 2), s * 2.7, 18.5, -14.3, 3, 2, 1, {roll: s * 10})
 for (const s of sides) {
  const pivot = [s * 3.8, 20.6, -10.8], lean = {roll: -s * 16, yaw: -s * 8, pivot}
  bone('ear_' + side(s), ...pivot, 'head')
  box('ear_', s * 4.2, 22.2, -10.8, 5, 3, 2, lean)
  box('point', s * 4.2, 24.4, -10.7, 3, 2, 1, lean)
 }
 bone('jaw', 0, 14.4, -14.4, 'head')
 box('chin', 0, 13.9, -16.3, 3, 1, 4)

 bone('tail_0', 0, 13.2, 8.6)
 box('brush', 0, 12.4, 10.7, 4, 4, 6, {pitch: 23})
 bone('tail_1', 0, 11.6, 12.4, 'tail_0')
 box('brush', 0, 10.8, 14.5, 6, 6, 6, {pitch: 20})
 bone('tail_2', 0, 9.8, 16.6, 'tail_1')
 box('brush', 0, 9.8, 19.4, 8, 6, 7, {pitch: 2})
 box('brush', 0, 9.8, 19.4, 6, 8, 6, {pitch: 2})
 bone('tail_3', 0, 9.6, 22, 'tail_2')
 box('brush', 0, 10, 23, 7, 7, 5, {pitch: -14})
 box('tip', 0, 10.9, 26.4, 5, 5, 3, {pitch: -18})
 box('tip', 0, 11.6, 28.2, 3, 3, 2, {pitch: -22})

 for (const s of sides) {
  const x = s * 2.8
  bone('leg_front_' + side(s), x, 11.5, -4.4, 'chest')
  box('haunch', x + s * 1.1, 9.6, -3.4, 4, 6, 5)
  bone('shin_front_' + side(s), x, 6.8, -2.2, 'leg_front_' + side(s))
  box('leg', x, 4.4, -3.2, 3, 6, 3)
  bone('paw_front_' + side(s), x, 1.8, -3.6, 'shin_front_' + side(s))
  box('paw', x, 1, -4.4, 4, 2, 4)

  bone('leg_rear_' + side(s), x, 11.5, 5.2, 'heart')
  box('haunch', x + s, 9.8, 4.8, 4, 7, 7)
  bone('shin_rear_' + side(s), x, 7.4, 3.4, 'leg_rear_' + side(s))
  beam('leg', [x, 7.4, 3.7], [x, 4.4, 7], 3, 3, 1)
  bone('hock_rear_' + side(s), x, 4.6, 7, 'shin_rear_' + side(s))
  box('leg', x, 3.2, 6.8, 3, 4, 3)
  bone('paw_rear_' + side(s), x, 1.8, 6.2, 'hock_rear_' + side(s))
  box('paw', x, 1, 5.4, 4, 2, 4)
 }
 // Snow thrown up where the pounce dives in.
 for (let i = 0; i < 3; i++) {
  bone('spray_' + i, (i - 1) * 3, 1, -30, 'root')
  box('snow', (i - 1) * 3, 1, -30, 2, 2, 2)
 }
}

// The pounce in seconds: listen, creep, leap from `off` to `dive`, dig, back out, shake.
const leap = {length: 5.4, off: 2.55, dive: 3.15, out: 4.05, far: -11}
// Paws trot backward in diagonal pairs, two short steps each.
const retreat = (t, late) => [0, .3].reduce((way, wait) => {
 const from = leap.out + late + wait, s = ease(t, from, from + .22)
 return {z: way.z + s / 2, y: way.y + 1.6 * sin(PI * s)}
}, {z: 0, y: 0})

export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: .6, loop: true, rate: 2.04},
  {key: 'pounce', length: leap.length, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .35, limit: 22, slack: .1}, ear_right: {freq: 6, damp: .35, limit: 22, slack: .1},
  tail_0: {freq: 2.6, damp: .6, limit: 16, thick: 2, slack: .5}, tail_1: {freq: 2.4, damp: .55, limit: 18, thick: 4, slack: .6},
  tail_2: {freq: 2.3, damp: .55, limit: 20, thick: 6, slack: .7}, tail_3: {freq: 2.5, damp: .5, limit: 20, thick: 5, slack: .7},
  scarf_0: {freq: 1.7, damp: .3, hang: .8, limit: 60, thick: 2, slack: .35}, scarf_1: {freq: 1.9, damp: .32, hang: .7, limit: 40, thick: 1.6, slack: .6},
  mitten: {freq: 2.2, damp: .3, hang: .7, limit: 24, slack: .3}
 },
 // Stands very still: only the ears, the eyes and the tip of the tail are busy.
 idle(p, u) {
  const left = look(u, .12, .17, .4, .5), right = look(u, .56, .61, .78, .9), flick = breath(u)
  p.move('heart', .3 * wave(u, .1))
  p.turn('heart', 0, 0, -.6 * wave(u, .1))
  p.turn('chest', .8 * breath(2 * u), left - right)
  p.turn('neck', 1.5 * right, 7 * right - 6 * left)
  p.turn('head', -1.5 * left + 2 * right, 12 * right - 11 * left, 7 * right)
  p.turn('ear_left', -4 * left, -26 * hold(u, .06, .1, .34, .44), 8 * bump(u, .7, .02))
  p.turn('ear_right', -4 * right, 26 * hold(u, .5, .54, .72, .84), -8 * bump(u, .28, .02))
  p.turn('tail_0', 0, 3 * wave(u, .1))
  p.turn('tail_1', -2 * flick, 4 * wave(u, .2))
  p.turn('tail_2', -5 * flick, 4 * wave(u, .3))
  p.turn('tail_3', -14 * hold(u, .2, .36, .5, .7) - 9 * hold(u, .72, .8, .84, .96))
  blink(p, u * 4.4, [.5, 2.4, 2.65, 3.9])
  quiet(p, 'spray')
 },
 walk(p, u) {
  gait(p, u, {order: gaits.trot, stride: 9, duty: .46, front: {tuck: 22, rise: 1.3}, rear: {rise: 1.5}})
  for (const s of sides) for (const end of ['front_', 'rear_']) p.step(end + side(s), -s * .6)
  p.move('heart', 0, .5 * wave(u, .5, 2))
  p.turn('heart', .6 * wave(u, .3, 2), 2 * wave(u, .25), 1.2 * wave(u))
  p.turn('chest', -.6 * wave(u, .3, 2), -3.4 * wave(u, .25), -.8 * wave(u))
  p.turn('neck', -8 - .8 * wave(u, .4, 2), 1 * wave(u, .25))
  p.turn('head', 7 + .6 * wave(u, .5, 2), .8 * wave(u, .25))
  for (const s of sides) p.turn('ear_' + side(s), 6)
  p.turn('tail_0', 6, -2 * wave(u, .25))
  p.turn('tail_1', -2)
  p.turn('tail_2', -4)
  p.turn('tail_3', -3)
  p.turn('scarf_0', 14)
  p.turn('scarf_1', 11)
  quiet(p, 'spray')
 },
 pounce(p, u) {
  const t = u * leap.length, {off, dive, out, far} = leap
  const alert = hold(t, .05, .2, 1.5, 1.8), tilt = hold(t, .2, .42, .72, 1.02) - hold(t, .76, 1.06, 1.4, 1.65)
  const creep = hold(t, 1.45, 1.8, 2.3, 2.5), wriggle = hold(t, 1.75, 1.85, 2.2, 2.32) * wave(t, .1, 3.6)
  const wind = hold(t, 2.16, 2.36, 2.42, 2.6), air = arc(t, off, dive), fly = ease(t, off, dive)
  const nose = hold(t, 2.9, dive + .05, out, out + .35), down = hold(t, dive - .05, dive + .2, out, out + .35)
  const back = ease(t, out + .02, out + .6), wag = hold(t, dive + .1, dive + .3, out - .1, out + .15) * wave(t, .1, 1.5)
  const shake = hold(t, out + .55, out + .65, out + 1, out + 1.25) * wave(t, 0, 3.6)
  const rise = hold(t, off - .12, off + .06, off + .16, off + .42), plunge = hold(t, 2.9, 3.12, dive, dive + .3)
  p.move('heart', .7 * wriggle, -1.2 * creep - 2.4 * wind + 9 * air + 2.6 * down + 7 * plunge, -1.2 * creep + 2 * wind + (far + 1) * ease(t, off - .05, dive) * (1 - back))
  p.turn('heart', -9 * creep + 5 * wind + 32 * rise - 27 * nose - 22 * plunge, 4 * wriggle, 5 * wriggle)
  p.turn('chest', -5 * creep - 3 * down)
  p.turn('neck', 6 * alert + 8 * creep - 14 * rise - 12 * nose + 3 * down * wave(t, 0, 1.6))
  p.turn('head', 4 * alert + 8 * creep - 14 * rise - 10 * nose + 4 * down * wave(t, .2, 1.6), 6 * tilt + 12 * shake, 20 * tilt + 10 * shake)
  for (const s of sides) {
   const name = side(s), pair = s > 0 ? 0 : .15, step = retreat(t, pair), other = retreat(t, .15 - pair)
   const reach = ease(t, 2.86, 3.08), kick = ease(t, 2.62, 2.8), gather = ease(t, 2.85, 3.1)
   p.step('front_' + name, s * .8 * down, step.y, far * ease(t, off, dive - .1) * (1 - step.z) - 2.4 * creep)
   p.step('rear_' + name, s * .6 * down, other.y, (far - 1) * ease(t, off + .1, dive) * (1 - other.z))
   p.loose('front_' + name, hold(t, off - .1, off + .06, dive - .12, dive + .08), -4 * (1 - reach) + 48 * reach, 70 * (1 - reach) + 4 * reach, -46 * (1 - reach))
   p.loose('rear_' + name, hold(t, off + .02, off + .2, dive + .08, dive + .3), -52 * kick * (1 - gather) + 20 * gather, 24 * kick * (1 - gather) - 20 * gather, -30 * (1 - gather))
   p.turn('ear_' + name, -8 * alert + 20 * rise + 14 * nose, s * 12 * tilt, s * 6 * nose)
  }
  const lag = ease(t, dive - .3, dive + .5) * (1 - ease(t, out, out + .5))
  p.turn('tail_0', -6 * creep - 10 * rise - 16 * lag, 6 * wriggle + 9 * wag)
  p.turn('tail_1', 6 * creep - 6 * rise - 10 * lag, 7 * wriggle + 8 * wag)
  p.turn('tail_2', -6 * lag, 6 * wag)
  p.turn('tail_3', -8 * creep - 4 * lag, 4 * wag)
  blink(p, t, [.15, 1.62, 5.1], max(nose, .7 * abs(shake)))
  const burst = max(0, (t - dive + .02) / .5)
  for (let i = 0; i < 3; i++) {
   p.move('spray_' + i, (i - 1) * 7 * burst, 14 * burst * (1 - burst) + 2, -5 * burst)
   p.grow('spray_' + i, burst > 0 && burst < 1 ? 1 - burst * .7 : 0)
  }
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.4 * k, 1.8 * k)
  p.turn('heart', 5 * k, 4 * k)
  p.turn('neck', 10 * k)
  p.turn('head', -8 * k, -18 * k, -10 * k)
  p.turn('jaw', -16 * k)
  for (const s of sides) p.turn('ear_' + side(s), 28 * k, 0, s * 16 * k)
  p.turn('tail_0', 10 * k)
  blink(p, 0, [], k)
  quiet(p, 'spray')
 },
 // Sinks onto its elbows, lies down and curls its brush around itself.
 death(p, u) {
  const kneel = ease(u, .06, .32), sink = ease(u, .2, .5), roll = ease(u, .4, .68), rest = ease(u, .5, .88)
  p.limp(ease(u, .3, .7))
  p.move('heart', -1 * roll, -4.4 * sink)
  p.turn('heart', -13 * kneel * (1 - sink), -5 * roll, -2.5 * roll)
  p.turn('chest', -2 * sink, -5 * roll, 2 * roll)
  p.turn('neck', -6 * kneel - 20 * rest, -14 * rest)
  p.turn('head', 10 * kneel * (1 - rest) + 14 * rest, -14 * rest, -8 * rest)
  p.turn('jaw', -10 * hold(u, .05, .2, .4, .7))
  for (const s of sides) {
   p.step('front_' + side(s), s * (.6 * kneel + 2.2 * sink), 0, -3 * kneel - 3 * sink, 0, -s * 10 * sink)
   p.step('rear_' + side(s), s * 3 * sink, .2 * sink, -1.2 * sink, 0, -s * 16 * sink)
   p.turn('ear_' + side(s), 20 * rest, 0, s * 14 * rest)
  }
  p.turn('tail_0', 0, 14 * roll)
  p.turn('tail_1', -4 * sink, 22 * roll)
  p.turn('tail_2', -4 * sink, 42 * roll)
  p.turn('tail_3', -4 * sink, 40 * roll)
  blink(p, 0, [], ease(u, .4, .62))
  quiet(p, 'spray')
 }
}
