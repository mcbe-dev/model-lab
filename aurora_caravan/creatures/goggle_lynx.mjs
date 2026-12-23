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
const smoke = ramp('1a2a31 24393f 33525a 5b8088 93b4b8 dcebea')
const rose = ramp('6b3a44 94545a ba7470 d8988e')

// Soft spots in staggered rows along the body: two by two dark texels, some with
// a paler one trailing behind.
const spotted = (base, dark = 1.5, seed = 0, rare = .3, above = 0) => Object.assign(f => {
 const [x, y, z] = f.at, [along, across] = f.side === 4 ? [z, x] : f.side % 2 ? [x, y] : [z, y]
 const row = floor((across + 40) / 4), v = floor(across + 40) - 4 * row
 const place = floor(along + 60 + row % 2 * 2.5 + 2 * hash(row, 0, seed)), cell = floor(place / 5), u = place - 5 * cell
 const kind = hash(cell, row, seed)
 if (f.side === 5 || y < above || kind < rare || v < 1 || v > 2 || u < 1 || u > 3) return base(f)
 if (u === 3) return kind > .7 && v === 1 ? shade(tawny, dark + 1.4) : base(f)
 return kind > .85 && u === 1 && v === 2 ? base(f) : shade(tawny, dark)
}, {world: true})

const pelt = spotted(coat((x, y, z) => {
 const waist = z > -1 && z < 5 ? 1.2 : 0
 if (y < 12.9 + waist) return [cream, 3.4]
 if (y < 14.6 + waist) return [tawny, 5.4]
 return [tawny, y > 19.6 ? abs(x) < 2 ? 2 : 3.4 : 4.4]
}, {share: .45}))
const mane = coat((x, y) => [tawny, y > 21 ? 3 : 4.4], {length: 5, share: .8})
// The throat lies in the shade of the ruff, so the pale face stands out against it.
const bib = coat((x, y) => y > 17 ? [tawny, 3.4] : [cream, y < 12 ? 2.4 : 3.4, 1], {length: 5, share: .7})
const thigh = spotted(coat((x, y) => [tawny, y > 15 ? 4 : 4.8], {rim: .8, share: .5}), 1.6, 3, .2)
const leg = spotted(coat((x, y, z) => y > 5.6 ? [tawny, 5] : [cream, y < 2 && z < -4.6 ? 2.6 : 3.8], {rim: .9, length: 4, share: .6}), 2, 5, .3, 5.4)
// Rosy pads show when a paw leaves the snow.
const paw = drawn(toes(cream, 4.6, {count: 2}), {5: `
 ......
 ..pp..
 .prrp.
 .rrrr.
 ......
 p.rr.p`}, {p: [rose, 2], r: [rose, 1.4]})
const claw = drawn(toes(cream, 4.6), {5: `
 r.r.r
 .....`}, {r: [rose, 2]})
const brush = coat(() => [tawny, 4.2], {length: 4, share: .8})
const tip = coat(() => [ink, 1.6], {length: 3, share: .8})
const skull = coat((x, y) => [tawny, y < 22 ? 4.8 : 4.2], {length: 4})
// Bars on the brow, a cream ring round each eye with a black liner in it, and
// tawny cheeks that keep the muzzle apart from the ruff.
const face = drawn(skull, {1: `
 sdssddssds
 sddssssdds
 wwwwsswwww
 kdddttdddk
 kkkkttkkkk
 wkwwttwwkw
 tdwwwwwwdt
 ttdddddddt
 dddddddddd`}, {s: [tawny, 5], t: [tawny, 4], d: [tawny, 2.4], k: [ink, 1], w: [cream, 4.4]})
// A short broad muzzle: the nose line parts into a cat's mouth, whisker dots on its sides.
const muzzle = drawn(coat((x, y) => [cream, y > 21.4 ? 5.4 : 4.6], {length: 3, share: .3, edge: false}), {1: `
 .......
 ...k...
 .kk.kk.`, 0: `
 ...
 .d.
 ..k`, 2: `
 ...
 .d.
 k..`}, {k: [ink, 1.6], d: [tawny, 2.4]})
const nose = f => f.side === 4 ? shade(rose, 3) : f.side === 1 && f.y && f.x !== 1 ? shade(cream, 4) : shade(rose, f.y ? 1 : 2)
const bridge = coat(x => [tawny, abs(x) < 1 ? 6 : 4.6], {length: 3, share: .3})
const brow = f => shade(tawny, f.side === 4 ? 3 : f.side === 5 ? 1 : 2 + f.x % 3 * .4)
const chin = f => shade(cream, f.side === 5 ? 2 + f.x % 2 : f.y ? 3 : 4)
const tongue = f => shade('blush', f.side === 4 && f.x ? 2 : 1)
const gaze = f => f.side !== 1 ? shade(ink, 1) : shade('glow', f.x + f.y === 0 ? 4 : f.y && f.x ? 1 : 2)
// The ruff hangs from the cheeks in two points like sideburns: a dark line parts it
// from the muzzle and a bar crosses it above each black tip.
const ruff = coat((x, y) => y > 21.6 ? [tawny, 4.4] : abs(x) < 4.7 ? [tawny, 2] : y < 19.6 && y > 18.4 ? [tawny, 1] : [cream, 3.8, .7], {length: 3, share: .7, jag: 1.4, edge: false})
const point = f => shade(f.side === 5 || f.side < 4 && f.y === f.H - 1 ? ink : cream, f.side === 5 ? 0 : f.y === f.H - 1 ? 1 + f.x % 2 : 3.6 - f.y + f.x % 2 * .6)
const ear = drawn(coat(() => [tawny, 3.4]), {1: `
 kwwwk
 swwws
 sbbbs`, 3: `
 kkkkk
 kgggk
 ttttt`}, {k: [ink, 1.6], s: [tawny, 5], w: [cream, 4.2], b: [cream, 2.2], g: [cream, 3], t: [tawny, 3]})
const peak = drawn(coat(() => [ink, 1.6]), {1: `
 kkk
 kwk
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
// Smoked glass with one streak of light. It does not glow, so it never passes for an eye.
const glass = (x, y) => shade(smoke, x + y < 1 ? 5 : x + y === 1 ? 3 : x + y > 3 ? 0 : 1)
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
  paints: {pelt, mane, bib, thigh, leg, paw, claw, brush, tip, face, muzzle, nose, bridge, brow, chin, tongue, gaze, ruff, point, ear, peak, tuft, cap, edge, band, rim}
 })
 bone('heart', 0, 16.5, 8, 'root')
 box('pelt', 0, 18.8, 8, 10, 7, 8, {pitch: -4})
 box('pelt', 0, 14.2, 8.2, 7, 4, 7)
 box('pelt', 0, 17.4, 12, 8, 8, 3)
 box('pelt', 0, 16.8, 2.5, 7, 8, 6, {pitch: -8})

 bone('chest', 0, 16, 1)
 box('pelt', 0, 17, -4.6, 10, 7, 9)
 box('pelt', 0, 12.4, -4.2, 6, 5, 8)
 box('bib', 0, 15.2, -9.2, 6, 8, 4)
 box('bib', 0, 10.8, -8.6, 5, 3, 3, {pitch: 16})
 for (const s of sides) {
  bone('blade_' + side(s), s * 3.9, 17, -4.4, 'chest')
  box('thigh', s * 3.9, 18.8, -4.6, 3, 5, 6, {pitch: -8})
 }

 bone('neck', 0, 18, -7.5, 'chest')
 box('mane', 0, 19.4, -9.2, 7, 7, 7, {pitch: 30})

 bone('head', 0, 21.4, -10, 'neck')
 box('face', 0, 23.5, -13.5, 10, 9, 8)
 box('muzzle', 0, 20.9, -18.3, 7, 3, 3)
 box('nose', 0, 22.5, -20, 3, 2, 1)
 box('bridge', 0, 23.6, -18, 3, 2, 3, {pitch: -30})
 box('bib', 0, 18.4, -12.6, 7, 3, 5)
 for (const s of sides) box('brow', s * 3.2, 26, -17.3, 4, 1, 2, {roll: s * 4})
 box('cap', 0, 30.1, -12.4, 11, 3, 8)
 box('cap', 0, 31.8, -12.2, 9, 1, 6)
 box('edge', 0, 28.3, -12.4, 12, 1, 9)
 box('band', 0, 30.2, -12.4, 12, 1, 9)
 bone('eyes', 0, 24, -17, 'head')
 for (const s of sides) box('gaze', s * 3.2, 24.2, -17.3, 3, 2, 1, {roll: s * 4})
 bone('jaw', 0, 19.6, -15.4, 'head')
 box('chin', 0, 18.9, -17.6, 5, 2, 3)
 bone('tongue', 0, 20.2, -16.6, 'jaw')
 box('tongue', 0, 20.2, -17, 2, 1, 3)
 for (const s of sides) {
  const flare = {roll: s * 5, pivot: [s * 5.4, 22, -13]}
  bone('ruff_' + side(s), s * 5.4, 22, -13, 'head')
  box('ruff', s * 5.4, 19.8, -13.2, 4, 5, 5, flare)
  box('point', s * 5.9, 16.5, -13.6, 2, 2, 3, flare)
 }
 bone('goggles', 0, 30, -16, 'head')
 for (const s of sides) {
  box('rim', s * 2.9, 31.2, -16.8, 3, 5, 2, {pitch: 34, yaw: -s * 8})
  box('rim', s * 2.9, 31.2, -16.5, 5, 3, 2, {pitch: 34, yaw: -s * 8})
 }
 box('brass', 0, 31, -16.9, 2, 1, 1, {pitch: 34})
 for (const s of sides) {
  const lean = {roll: -s * 14, pivot: [s * 4, 30.4, -11]}
  bone('ear_' + side(s), s * 4, 30.4, -11, 'head')
  box('ear', s * 4.2, 32, -11, 5, 3, 2, lean)
  box('peak', s * 4.4, 34.8, -11, 3, 3, 1, lean)
  bone('tuft_' + side(s), s * 5.6, 36, -11, 'ear_' + side(s))
  box('tuft', s * 4.4, 37.6, -11, 1, 3, 1, lean)
 }

 bone('tail_0', 0, 19.8, 13)
 box('brush', 0, 19.6, 15, 4, 4, 4, {pitch: -12})
 bone('tail_1', 0, 20.2, 16.6, 'tail_0')
 box('tip', 0, 20.3, 17.8, 3, 3, 3, {pitch: -20})

 for (const s of sides) {
  const x = s * 3.8
  bone('leg_front_' + side(s), x, 15, -5, 'chest')
  box('thigh', x, 12.7, -4.7, 5, 9, 6)
  bone('shin_front_' + side(s), x, 9.4, -3.6, 'leg_front_' + side(s))
  box('leg', x, 5.8, -4.6, 4, 9, 4)
  bone('paw_front_' + side(s), x, 2.6, -5, 'shin_front_' + side(s))
  box('paw', x, 1.5, -5.4, 6, 3, 6)
  box('claw', x, 1, -9, 5, 2, 2)

  bone('leg_rear_' + side(s), x, 17, 8.4, 'heart')
  box('thigh', x, 15.4, 7.2, 5, 8, 8)
  bone('shin_rear_' + side(s), x, 10.6, 5.6, 'leg_rear_' + side(s))
  beam('leg', [x, 11.8, 4.8], [x, 6.6, 11.4], 4, 4, 1)
  bone('hock_rear_' + side(s), x, 6.8, 11.4, 'shin_rear_' + side(s))
  box('leg', x, 4.4, 11.2, 4, 6, 3)
  bone('paw_rear_' + side(s), x, 2.6, 10.6, 'hock_rear_' + side(s))
  box('paw', x, 1.5, 9.8, 6, 3, 6)
  box('claw', x, 1, 6.2, 5, 2, 2)
 }
}

// Travel along a list of [moment, ...values]. It glides through values on the way,
// slows down where a value turns around and rests between two equal ones.
const track = (u, keys) => {
 const at = keys.findIndex(k => u < k[0])
 if (at < 1) return (at ? keys.at(-1) : keys[0]).slice(1)
 const slope = (i, v) => keys[i] && keys[i + 1] ? (keys[i + 1][v] - keys[i][v]) / (keys[i + 1][0] - keys[i][0]) : 0
 const speed = (i, v) => {
  const [a, b] = [slope(i - 1, v), slope(i, v)]
  return a * b > 0 ? 2 * a * b / (a + b) : 0
 }
 const span = keys[at][0] - keys[at - 1][0], t = (u - keys[at - 1][0]) / span
 return keys[at].slice(1).map((to, i) => {
  const from = keys[at - 1][i + 1], go = t * t * (3 - 2 * t)
  return from + (to - from) * go + span * (t * (1 - t) ** 2 * speed(at - 1, i + 1) - t * t * (1 - t) * speed(at, i + 1))
 })
}
const fold = (p, pitch, roll = 0) => {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}
export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1.3, loop: true, rate: .96},
  {key: 'groom', length: 6, gesture: true}, hit(), death(2.4)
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
  gait(p, u, {order: gaits.walk, stride: 13, rise: 2.4, duty: .65, front: {tuck: 18, peel: 20, rise: 1.4}, rear: {rise: 2}})
  p.move('heart', .5 * wave(u, .05), -1.7 + .2 * wave(u, .2, 2), .6)
  p.turn('heart', .5 * wave(u, .08, 2), 2.6 * wave(u, .3), 1.2 * wave(u, .05))
  p.turn('chest', -2, -4 * wave(u, .3), -.8 * wave(u, .1))
  p.turn('neck', -30, 1.6 * wave(u, .3))
  p.turn('head', 25 + .8 * wave(u, .1, 2), .6 * wave(u, .3))
  for (const s of sides) p.move('blade_' + side(s), 0, s * .8 * wave(u, .32))
  fold(p, 6)
 },
 groom(p, u) {
  const down = hold(u, .01, .13, .88, .99), up = hold(u, .11, .2, .81, .9)
  const lick = bump(u, .25, .035) + bump(u, .335, .035), wipe = bump(u, .5, .05) + bump(u, .62, .05)
  sit(p, down, {drop: 9, pitch: 28, feet: -5.5})
  p.move('heart', -.8 * up)
  p.turn('heart', 0, 0, 3 * up)
  // The paw rises to the tongue, goes up beside the ear, strokes down past goggles
  // and cheek twice, waits at the chest while the lynx looks up, and comes down.
  const [x, y, z, toe, turn] = track(u, [[.11, 0, 0, 0, 0, 0], [.2, -1.6, 10.8, -8.4, 24, 8], [.38, -1.6, 10.8, -8.4, 24, 8], [.41, 2, 9, -5.4, 20, 30], [.43, 5.4, 13, -2, 40, 45],
   [.46, 4.2, 17.6, -6, 55, 40], [.54, 3.8, 11, -9, 40, 35], [.58, 4.2, 17.6, -6, 55, 40], [.67, 3.8, 11, -9, 40, 35], [.73, -.4, 9, -6.4, 36, 0], [.82, -.4, 9, -6.4, 36, 0], [.86, -.2, 4, -4.4, 10, 0], [.9, 0, 0, 0, 0, 0]])
  p.step('front_left', x, y, z, toe, turn)
  const [neck, head, yaw, roll] = track(u, [[.02, 0, 0, 0, 0], [.13, -14, -8, 0, 0], [.21, -29, -14, -4, -4], [.38, -29, -14, -4, -4], [.46, -26, -14, 12, -16], [.54, -20, -8, 11, -4],
   [.58, -26, -14, 12, -16], [.67, -20, -8, 11, -4], [.73, -14, -10, -26, 4], [.83, -14, -10, -26, 4], [.91, -12, -8, 0, 0], [.99, 0, 0, 0, 0]])
  p.turn('neck', neck, yaw * .7)
  p.turn('head', head + 7 * lick, yaw * .3, roll)
  p.turn('ruff_left', 0, 0, -14 * (bump(u, .42, .04) + bump(u, .54, .06) + bump(u, .67, .06)))
  p.turn('jaw', -12 * hold(u, .2, .23, .36, .38))
  p.move('tongue', 0, -.4 * lick, -2.4 * lick)
  // Each stroke knocks the goggles askew. A nod at the end drops them back.
  const askew = hold(u, .46, .5, .88, .94)
  p.move('goggles', .4 * askew, .5 * wipe, 0)
  p.turn('goggles', 10 * wipe, 0, -7 * askew)
  blink(p, 0, [], hold(u, .2, .24, .67, .71) * .9 + hold(u, .76, .775, .78, .8))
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
  // The haunches give way first, the forepaws slide out, the head comes down on them.
  const falter = bump(u, .1, .1), haunch = ease(u, .06, .38), slide = ease(u, .28, .6), rest = ease(u, .56, .88)
  p.limp(ease(u, .4, .8))
  p.move('heart', .5 * falter, -5.5 * haunch - 3.4 * slide, haunch)
  p.turn('heart', 13 * haunch - 14 * slide, 0, 2 * falter - 3 * rest)
  p.turn('neck', 6 * falter - 14 * haunch - 10 * slide - 3 * rest)
  p.turn('head', 4 * falter + 4 * haunch + 6 * slide, 0, 5 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * 3.6 * slide, 0, -11.2 * slide, -7 * slide, -s * 8 * slide)
   p.step('rear_' + side(s), s * 2.6 * haunch, 0, -5 * haunch, 0, -s * 14 * haunch)
  }
  for (const s of sides) p.turn('ruff_' + side(s), 0, 0, s * 24 * slide)
  fold(p, 34 * rest, 20 * rest)
  // The eyes shut before their light has gone out.
  blink(p, 0, [], .4 * falter + ease(u, .14, .34))
 }
}
