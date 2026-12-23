import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, sit} from '../moves.mjs'

const {max, min, abs, floor} = Math
const tawny = ramp('453638 634f4a 836f66 a18d7e bba793 d1bfa7 e4d5be f2e9d7')
const cream = ramp('a3949a bfb0ad d7cabf e9dfd1 f5eee2 fcf8f0 fffdf8')
const ink = ramp('17171f 22222c 30303c 42414e 575463')
const leather = ramp('23181b 342326 4a3231 62443c 7d5a4b 9a755f')
const rose = ramp('6b3a44 94545a ba7470 d8988e')

// Soft spots in staggered rows along the body: two by two dark texels, some with
// a paler one trailing behind.
const spotted = (base, dark = 1.5, seed = 0) => Object.assign(f => {
 const [x, y, z] = f.at, [along, across] = f.side === 4 ? [z, x] : f.side % 2 ? [x, y] : [z, y]
 const row = floor((across + 40) / 4), v = floor(across + 40) - 4 * row
 const place = floor(along + 60 + row % 2 * 2.5 + 2 * hash(row, 0, seed)), cell = floor(place / 5), u = place - 5 * cell
 const kind = hash(cell, row, seed)
 if (f.side === 5 || kind < .14 || v < 1 || v > 2 || u < 1 || u > 3) return base(f)
 if (u === 3) return kind > .6 && v === 1 ? shade(tawny, dark + 1.4) : base(f)
 return kind > .8 && u === 1 && v === 2 ? base(f) : shade(tawny, dark)
}, {world: true})

const pelt = spotted(coat((x, y, z) => {
 const waist = z > -1 && z < 5 ? 1.2 : 0
 if (y < 12.9 + waist) return [cream, 3.4]
 if (y < 14.6 + waist) return [tawny, 5.4]
 return [tawny, y > 19.6 ? 3 : 4.2]
}))
const mane = coat((x, y) => [tawny, y > 21 ? 3 : 4.4], {length: 5, share: .8})
// The throat lies in the shade of the ruff, so the pale face stands out against it.
const bib = coat((x, y) => [cream, y < 12 ? 2 : y > 16.5 ? 1.8 : 3, 1], {length: 5, share: .8})
const thigh = spotted(coat((x, y) => [tawny, y > 15 ? 4 : 4.8], {rim: .8, share: .7}), 1.6, 3)
const leg = spotted(coat((x, y) => y > 5.4 ? [tawny, 4.8] : [cream, 3.8], {rim: .9, length: 4, share: .75}), 2, 5)
// Rosy pads show when a paw leaves the snow.
const paw = drawn(toes(cream, 4.6), {5: `
 .....
 .prp.
 .rrr.
 .....
 p.r.p`}, {p: [rose, 2], r: [rose, 1.4]})
const claw = drawn(toes(cream, 4.6), {5: `
 r..r
 ....`}, {r: [rose, 2]})
const brush = coat(() => [tawny, 4.2], {length: 4, share: .8})
const tip = coat(() => [ink, 1.6], {length: 3, share: .8})
const skull = coat((x, y) => y < 22 ? [cream, 4.4] : [tawny, 4.2], {length: 4})
const face = drawn(skull, {1: `
 ssdsddsdss
 skkkddkkks
 kwwwsswwwk
 kwwwsswwwk
 dkwwsswwkd
 sccccccccs
 dccccccccd
 bccccccccb`}, {s: [tawny, 4.8], d: [tawny, 2], k: [ink, 1], w: [cream, 4], c: [cream, 4.8], b: [cream, 2.6]})
// A short broad muzzle: the nose line parts into a cat's mouth, whisker dots beside it.
const muzzle = drawn(coat((x, y) => [cream, y > 21.6 ? 5 : 4.4], {length: 3, share: .4, edge: false}), {1: `
 .......
 .d.k.d.
 ..k.k..`}, {k: [ink, 1.4], d: [tawny, 3]})
const nose = f => f.side === 4 ? shade(rose, 3) : f.side === 1 && f.y && f.x !== 1 ? shade(cream, 3.6) : shade(rose, f.y ? 1 : 2)
const bridge = coat(() => [tawny, 5], {length: 3, share: .5})
const chin = f => shade(cream, f.side === 5 ? 2 + f.x % 2 : f.y ? 3 : 4)
const tongue = f => shade('blush', f.side === 4 && f.x ? 2 : 1)
const gaze = f => f.side !== 1 ? shade(ink, 1) : f.x === 1 ? shade(ink, 0) : shade('glow', f.x ? 2 - f.y : f.y ? 2 : 4)
const cheek = coat((x, y) => y > 22.6 ? [tawny, 4.6] : y > 21.4 && abs(x) > 5.6 ? [tawny, 1.6] : [cream, 4.8], {length: 4, share: .8, jag: 1})
// One dark bar crosses each point of the ruff above a black tip.
const barred = f => f.side < 4 && f.y === f.H - 1
const ruff = Object.assign(f => barred(f) ? shade(tawny, f.x % 3 ? 1 : 2) : shade(cream, 5 - f.y - (f.side === 5 ? 2 : hash(f.x, f.y, f.side) > .7 ? 1 : 0)), {world: false})
const point = Object.assign(f => barred(f) || f.side === 5 ? shade(ink, 1 + f.x % 2) : shade(cream, 4 - f.x % 2), {world: false})
const ear = drawn(coat((x, y) => y > 31.6 ? [ink, 2] : [tawny, 3.4]), {1: `
 swwws
 swwws
 sbbbs`, 3: `
 kkkkk
 kgggk
 ttttt`}, {k: [ink, 1.6], s: [tawny, 5], w: [cream, 4.2], b: [cream, 2.2], g: [cream, 3], t: [tawny, 3]})
const peak = drawn(coat(() => [ink, 1.6]), {1: `
 kkk
 kwk`}, {k: [ink, 1.6], w: [cream, 3.6]})
const tuft = f => shade(ink, f.y > 1 ? 2 : 1)

const cap = f => {
 const {side, x, y, W, H} = f, patch = hash(x >> 1, y >> 1, side)
 let level = 2 + (patch > .74 ? 1 : patch < .2 ? -1 : 0)
 if (side === 4 && x === floor(W / 2)) level = y % 2 ? 5 : 1
 if (side < 4 && y === 0) level += 1
 if (side < 4 && y === H - 1) level -= 1
 return shade(leather, side === 5 ? x % 3 ? 1 : 0 : level)
}
const edge = f => f.x % 4 === 1 && f.side < 4 ? shade('brass', 4) : shade('cloth', (f.side === 5 ? 2 : 4) - (hash(f.x >> 1, f.y >> 1, f.side) > .7 ? 1 : 0))
const band = f => f.side % 2 === 0 && f.side < 4 && (f.x === 4 || f.x === 5) ? shade('brass', f.x === 4 ? 4 : 3) : shade(ink, 1 + f.x % 2)
const brass = (x, y) => shade('brass', (x + y) % 2 ? 4 : 2)
const glass = (x, y) => shade('lens', x + y < 1 ? 3 : x + y < 3 ? 2 : x + y > 3 ? 0 : 1)
// Frames of brass on a dark cushion. Two crossed boxes round off each lens.
const rim = f => {
 const {side, x, y, W, H} = f
 if (side === 1) return H > W ? y > 0 && y < 4 ? glass(x, y - 1) : brass(x, y) : x > 0 && x < 4 ? glass(x - 1, y) : brass(x, y)
 const back = side === 3 || side === 0 && x === 0 || side === 2 && x === 1 || side === 4 && y === 0 || side === 5 && y === 1
 return back ? shade(ink, 1 + x % 2) : brass(x, y)
}

export function model(creature) {
 const {bone, box, beam} = creature('goggle_lynx', {
  story: 'A lynx in brass snow goggles watches the ridges for the caravan. It pushes the goggles up to wash its face and never quite gets them back.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.5}, yaw: .7, pitch: .2,
  paints: {pelt, mane, bib, thigh, leg, paw, claw, brush, tip, face, muzzle, nose, bridge, chin, tongue, gaze, cheek, ruff, point, ear, peak, tuft, cap, edge, band, rim}
 })
 bone('heart', 0, 16.5, 8, 'root')
 box('pelt', 0, 18.6, 8, 10, 7, 8, {pitch: -4})
 box('pelt', 0, 14.2, 8.2, 7, 4, 7)
 box('pelt', 0, 17.4, 12, 8, 8, 3)
 box('pelt', 0, 16.8, 2, 8, 8, 6, {pitch: -8})

 bone('chest', 0, 16, 1)
 box('pelt', 0, 17.4, -4.6, 10, 7, 9)
 box('pelt', 0, 12.9, -4.4, 7, 5, 8)
 box('bib', 0, 15.6, -9.6, 8, 8, 3)
 box('bib', 0, 11.2, -8.6, 5, 3, 3, {pitch: 16})
 for (const s of sides) {
  bone('blade_' + side(s), s * 3.9, 17, -4.4, 'chest')
  box('thigh', s * 3.9, 19.2, -4.6, 3, 5, 6, {pitch: -8})
 }

 bone('neck', 0, 18, -7.5, 'chest')
 box('mane', 0, 19.6, -9.4, 7, 7, 7, {pitch: 30})

 bone('head', 0, 21.4, -10, 'neck')
 box('face', 0, 23.5, -13.5, 10, 8, 7)
 box('muzzle', 0, 21.3, -17.6, 7, 3, 3)
 box('nose', 0, 22.8, -19.1, 3, 2, 1)
 box('bridge', 0, 24, -17.1, 3, 2, 3, {pitch: -30})
 box('bib', 0, 18.8, -12.9, 8, 3, 5)
 for (const s of sides) box('cheek', s * 4.9, 21, -14.9, 4, 5, 5, {roll: s * 10})
 box('cap', 0, 28.4, -13.4, 11, 4, 8)
 box('cap', 0, 30.6, -13, 9, 1, 6)
 box('edge', 0, 26.6, -13.4, 12, 1, 9)
 box('band', 0, 28.3, -13.4, 12, 1, 9)
 bone('eyes', 0, 24.5, -17, 'head')
 for (const s of sides) box('gaze', s * 3.1, 24.5, -16.9, 3, 2, 1, {roll: s * 6})
 bone('jaw', 0, 19.8, -15.4, 'head')
 box('chin', 0, 19.2, -17.2, 5, 2, 3)
 bone('tongue', 0, 20.6, -16, 'jaw')
 box('tongue', 0, 20.8, -16.3, 2, 1, 3)
 for (const s of sides) {
  bone('ruff_' + side(s), s * 4.8, 19.4, -15, 'head')
  box('ruff', s * 5.1, 17.7, -15.9, 4, 3, 4, {roll: s * 14})
  box('point', s * 5.8, 15.6, -15.5, 2, 2, 3, {roll: s * 14})
 }
 bone('goggles', 0, 28.2, -16.6, 'head')
 for (const s of sides) {
  box('rim', s * 2.9, 28.7, -18.3, 3, 5, 2, {pitch: 14, yaw: -s * 8})
  box('rim', s * 2.9, 28.7, -18, 5, 3, 2, {pitch: 14, yaw: -s * 8})
 }
 box('brass', 0, 28.5, -18.6, 2, 1, 1)
 for (const s of sides) {
  const lean = {roll: -s * 12, pivot: [s * 3.4, 29.8, -12]}
  bone('ear_' + side(s), s * 3.4, 29.8, -12, 'head')
  box('ear', s * 3.6, 31.4, -12, 5, 3, 2, lean)
  box('peak', s * 3.6, 33.8, -12, 3, 2, 1, lean)
  bone('tuft_' + side(s), s * 4.6, 34.6, -12, 'ear_' + side(s))
  box('tuft', s * 4.7, 35.9, -12, 1, 3, 1, {roll: -s * 12, pivot: [s * 4.6, 34.6, -12]})
 }

 bone('tail_0', 0, 19.6, 13)
 box('brush', 0, 19.4, 15, 4, 4, 4, {pitch: -12})
 bone('tail_1', 0, 20, 16.6, 'tail_0')
 box('tip', 0, 20.1, 17.8, 3, 3, 3, {pitch: -20})

 for (const s of sides) {
  const x = s * 3.5
  bone('leg_front_' + side(s), x, 15, -5, 'chest')
  box('thigh', x + s * .2, 13.4, -4.6, 4, 7, 6)
  bone('shin_front_' + side(s), x, 9.4, -3.6, 'leg_front_' + side(s))
  box('leg', x, 6.6, -4.4, 3, 8, 4)
  bone('paw_front_' + side(s), x, 2.6, -5, 'shin_front_' + side(s))
  box('paw', x, 1.5, -5.6, 5, 3, 5)
  box('claw', x, 1, -8.6, 4, 2, 2)

  bone('leg_rear_' + side(s), x, 17, 8.4, 'heart')
  box('thigh', x + s * .2, 15.6, 7.2, 4, 8, 8)
  bone('shin_rear_' + side(s), x, 10.6, 5.6, 'leg_rear_' + side(s))
  beam('leg', [x, 10.8, 6], [x, 6.6, 11.4], 3, 4, 1)
  bone('hock_rear_' + side(s), x, 6.8, 11.4, 'shin_rear_' + side(s))
  box('leg', x, 4.6, 11.2, 3, 6, 3)
  bone('paw_rear_' + side(s), x, 2.6, 10.6, 'hock_rear_' + side(s))
  box('paw', x, 1.5, 10, 5, 3, 5)
  box('claw', x, 1, 7, 4, 2, 2)
 }
}

// Eased travel along a list of [moment, ...values]; it rests at both ends.
const track = (u, keys) => {
 const next = keys.findIndex(k => u < k[0])
 if (next < 1) return (next ? keys.at(-1) : keys[0]).slice(1)
 const [from, to] = [keys[next - 1], keys[next]], t = ease(u, from[0], to[0])
 return from.slice(1).map((v, i) => v + (to[i + 1] - v) * t)
}
const fold = (p, pitch, roll = 0) => {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}
export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1.3, loop: true, rate: .96},
  {key: 'groom', length: 5.6, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .35, limit: 20, slack: .1}, ear_right: {freq: 6, damp: .35, limit: 20, slack: .1},
  tuft_left: {freq: 4, damp: .25, limit: 35, slack: .4}, tuft_right: {freq: 4, damp: .25, limit: 35, slack: .4},
  ruff_left: {freq: 3, damp: .4, limit: 18, slack: .2}, ruff_right: {freq: 3, damp: .4, limit: 18, slack: .2},
  tail_0: {freq: 3.4, damp: .45, limit: 25, slack: .3}, tail_1: {freq: 3, damp: .4, limit: 25, slack: .4}
 },
 idle(p, u) {
  const glance = look(u, .18, .26, .52, .64)
  p.move('heart', .3 * wave(u, .1))
  p.turn('heart', 0, 0, -.5 * wave(u, .1))
  p.turn('chest', .7 * breath(u) , -1.5 * glance)
  p.turn('neck', 0, -7 * glance)
  p.turn('head', -.7 * breath(u), -14 * glance, -3 * glance)
  p.turn('ear_left', 0, 20 * hold(u, .1, .14, .2, .26))
  p.turn('ear_right', 0, 0, -10 * bump(u, .42, .02) - 8 * bump(u, .47, .02))
  p.turn('tail_0', -10 * bump(u, .34, .03) - 8 * bump(u, .72, .03), 14 * hold(u, .3, .36, .4, .5))
  blink(p, u * 4.4, [.5], hold(u, .68, .75, .82, .92))
 },
 walk(p, u) {
  gait(p, u, {order: gaits.walk, stride: 13, rise: 2.4, duty: .65, front: {tuck: 24, rise: 2.5}, rear: {rise: 2}})
  p.move('heart', .4 * wave(u, .05), -1.6 + .2 * wave(u, .2, 2))
  p.turn('heart', .5 * wave(u, .08, 2), 2.6 * wave(u, .3), 1.4 * wave(u, .05))
  p.turn('chest', 0, -4.4 * wave(u, .3), -1 * wave(u, .1))
  p.turn('neck', -24, 1.6 * wave(u, .3))
  p.turn('head', 18, .6 * wave(u, .3))
  for (const s of sides) p.move('blade_' + side(s), 0, s * .7 * wave(u, .32))
  fold(p, 6)
 },
 groom(p, u) {
  const down = hold(u, .02, .14, .88, .99), lick = bump(u, .27, .035) + bump(u, .35, .035), wipe = hold(u, .39, .45, .66, .72)
  sit(p, down, {drop: 9, pitch: 28, feet: -5.5})
  p.turn('heart', 0, 0, 3 * hold(u, .13, .22, .78, .88))
  // The paw goes to the tongue, twice over ear and brow, waits and comes down.
  const [hip, knee, toe] = track(u, [[.13, 10, 40, -50], [.22, 30, 72, -70], [.38, 30, 72, -70], [.42, 34, 56, -70], [.47, 72, 46, -80], [.53, 48, 44, -70],
   [.6, 72, 46, -80], [.66, 48, 44, -70], [.72, 10, 70, -60], [.8, 10, 70, -60], [.88, 0, 30, -30]])
  p.loose('front_left', hold(u, .13, .22, .79, .88), hip, knee, toe)
  const [neck, head, yaw, roll] = track(u, [[0, 0, 0, 0, 0], [.13, -14, -8, 0, 0], [.22, -22, -18, -16, 4], [.4, -22, -18, -16, 4], [.46, -12, -18, 26, -8], [.53, -14, -10, 20, -2],
   [.6, -12, -18, 26, -8], [.67, -14, -10, 20, -2], [.72, -14, -10, -26, 6], [.8, -14, -10, -26, 6], [.9, -12, -8, 0, 0], [.99, 0, 0, 0, 0]])
  p.move('neck', -.05 * yaw)
  p.turn('neck', neck, yaw * .8)
  p.turn('head', head + 9 * lick, yaw * .3, roll)
  p.turn('ruff_left', -30 * wipe, 0, -14 * wipe)
  p.turn('jaw', -14 * hold(u, .21, .25, .37, .4))
  p.move('tongue', 0, -.4 * lick, -2.4 * lick)
  blink(p, 0, [], hold(u, .2, .24, .67, .7) * .9 + bump(u, .77, .02))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.6 * k, 2 * k)
  p.turn('heart', 5 * k, 3 * k)
  p.turn('neck', 8 * k)
  p.turn('head', -10 * k, -14 * k, -8 * k)
  p.turn('jaw', -16 * k)
  fold(p, 30 * k, 16 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const crouch = ease(u, .04, .3), sink = ease(u, .22, .56), rest = ease(u, .52, .88)
  p.limp(ease(u, .4, .8))
  p.move('heart', 0, -3 * crouch - 6 * sink)
  p.turn('heart', 4 * crouch - 6 * sink)
  p.turn('neck', -10 * crouch - 16 * rest)
  p.turn('head', 8 * crouch + 4 * rest, 0, 4 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * (.8 * crouch + 2.8 * sink), 0, -4 * crouch - 5 * sink, 0, -s * 8 * sink)
   p.step('rear_' + side(s), s * 2.6 * sink, 0, -5 * sink, 0, -s * 14 * sink)
  }
  fold(p, 20 * rest, 14 * rest)
  blink(p, 0, [], ease(u, .5, .7))
 }
}
