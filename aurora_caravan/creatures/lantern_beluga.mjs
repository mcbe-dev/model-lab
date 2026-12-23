import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {drawn, shade, ramp, hash} from '../coat.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, plume, quiet} from '../moves.mjs'

const {max, min, abs, sin} = Math
const pearl = ramp('5b64a8 7680c2 929ed6 aab6e2 c2cdec d8e1f4 eaeff9 fdfcfa')
const slate = ramp('3f4775 5a649a 7a85b8 9ca8d2')
const ink = ramp('0f1220 1b2036 2e3658 505b86')
const glint = ramp('1f8f78 2edcae eafff9')

// Center line and girth of the whale from the forehead to the flukes.
const line = [[-22, 14.6, 5], [-12, 14, 5], [-8, 14, 5.6], [4, 13.4, 7], [12, 14.1, 5.6], [18, 14.8, 4], [24, 15.2, 3], [34, 15.4, 2]]
function girth(z) {
 const i = max(1, line.findIndex(([at]) => at > z)), [from, y0, r0] = line[i - 1], [to, y1, r1] = line[i]
 const t = max(0, min(1, (z - from) / (to - from)))
 return [y0 + (y1 - y0) * t, r0 + (r1 - r0) * t]
}
// Smooth skin: broad bands follow the round of the body from the lit back to the
// lavender belly. Slow waves bend their edges and leave a few large soft patches.
function skin(marks = () => 0) {
 return Object.assign(f => {
  const [x, y, z] = f.at, [center, radius] = girth(z), height = (y - center) / radius
  const bend = .22 * sin(z * .55 + 1) + .14 * sin(z * 1.3 + x)
  const patch = sin(z * .4 + x * .55) * sin(z * .23 - x * .4 + 2)
  const level = 3.9 + 2.2 * height + bend + (f.side === 4 ? .8 * patch : .4 * patch) - (f.side === 5 ? .4 : 0)
  return shade(pearl, max(1, level) + marks(x, y, z, f))
 }, {world: true})
}
const near = (z, at) => abs(z - at) < .5
const body = skin((x, y, z) => y < 12.5 && y > 7.5 && abs(x) > 2 && (near(z, 3.5) && y < 11 || near(z, 6.5) && y > 9) ? -1 : 0)
const ridge = f => shade(pearl, f.side === 4 ? 4 - (f.y % 3 === 2 ? 1 : 0) : 3 - (f.x + f.y) % 2)
const neck = skin((x, y, z) => near(z, -11.5) || near(z, -9.5) ? -1.7 : near(z, -10.5) ? .5 : 0)
const head = skin(() => .4)
// The melon catches the light: white on the crown, a soft shade where it meets the beak.
const melon = Object.assign(f => {
 const [x, y, z] = f.at
 return shade(pearl, 3.6 + (y - 12.5) * .4 + .5 * sin(x * .8 + z * .5 + 1) - (abs(x) > 3.6 ? .7 : 0))
}, {world: true})
// Flukes and flippers: a grey trailing edge that fades into the pearl.
const fin = Object.assign(f => {
 const {side: face, x, y, H} = f, wide = x >> 1
 if (face === 3) return shade(slate, 1 + wide % 2)
 if (face === 5) return shade(pearl, y > H - 2 ? 1 : 2 + (hash(wide, y >> 1, 4) > .5 ? 1 : 0))
 if (face !== 4) return shade(pearl, 5 - (y ? 1 : 0) - (hash(wide, 1, 6) > .6 ? 1 : 0))
 if (y === 0) return shade(slate, 1 + (hash(wide, 2) > .5 ? 1 : 0))
 if (y === 1) return hash(wide, 7) > .4 ? shade(slate, 3) : shade(pearl, 3)
 return shade(pearl, y === H - 1 ? 7 : y === 2 ? 5 : 6)
}, {world: true})
const smile = {k: [ink, 3], d: [pearl, 2], h: [pearl, 7]}
const cheek = drawn(skin(() => .8), {0: `
  kk....
  .dkkkk
  ....dd
  ......`, 2: `
  ....kk
  kkkkd.
  dd....
  ......`}, smile)
const lip = drawn(skin(() => 1.2), {0: `
  .....
  kkkkk`, 1: `
  .hhhh.
  kkkkkk`, 2: `
  .....
  kkkkk`}, smile)
const chin = skin((x, y, z) => z < -22 ? 2.6 : 1.6)
const lid = f => shade(pearl, f.side === 5 ? 1 : f.side === 4 ? 6 : 4 - (f.x + f.y) % 2)
// Lantern plates: dark iron with a worn edge.
const plate = f => {
 const {side: face, x, y, W, H} = f, edge = x === 0 || y === 0 || x === W - 1 || y === H - 1
 return shade('strap', face === 4 ? edge ? 3 : 2 : face === 5 ? edge ? 1 : 0 : x % 3 ? 1 : 2)
}
// A cast brass plate with four rivets around a mint stone.
const badge = drawn(f => shade('brass', f.side === 4 ? 4 - f.x % 2 : f.side === 5 ? f.x % 2 : 2 - (f.y > 2 ? 1 : 0)), Object.fromEntries([0, 2].map(face => [face, `
  hbbbbh
  bkkkkb
  bkgmkb
  bkmmkb
  hbbbbd`])), {h: ['brass', 4], b: ['brass', 3], d: ['brass', 1], k: ['strap', 0], g: ['mint', 4], m: ['mint', 1]})
// The eye wraps around the corner of the face: dark outside, skin towards the melon.
const gaze = drawn(f => shade(ink, f.side === 4 ? 2 : 1 + (f.x + f.y) % 2), {0: `
  kkg
  kkk
  dmk`, 2: `
  gkk
  kkk
  kmd`}, {k: [ink, 0], d: [ink, 2], g: [glint, 2], m: [glint, 0]})
const pupil = Object.assign(f => {
 const [x] = f.at, outer = f.side === (x < 0 ? 0 : 2), corner = f.side === 1 && abs(x) > 4.5 && f.y < 2
 return outer ? gaze(f) : corner ? shade(ink, 1 - f.y) : shade(pearl, 5 - (f.x + f.y) % 2)
}, {world: true})

export function model(creature) {
 const {bone, box, beam} = creature('lantern_beluga', {
  story: 'A beluga swims through the aurora with a lantern on a rod above its forehead. It sings to the caravan below, and the lantern hums along.',
  role: 'Creature', health: 28, collision: {width: 1.2, height: 1.6}, yaw: .64, pitch: .2, floats: true,
  paints: {body, ridge, neck, head, melon, fin, cheek, lip, chin, lid, plate, badge, pupil}
 })
 // Four crossed slabs make a round, eight-sided barrel. The slanted pair is a little
 // shorter, so the ends look turned on a lathe.
 function barrel(paint, y, z, wide, flat, long, tall = wide) {
  box(paint, 0, y, z, wide, flat, long)
  box(paint, 0, y, z, flat, tall, long)
  for (const s of sides) box(paint, 0, y, z, wide, flat, long - 1, {roll: s * 45})
 }
 bone('heart', 0, 14, 1, 'root')
 barrel('body', 13.4, 5.8, 14, 6, 10)
 box('ridge', 0, 20.6, 6.6, 2, 1, 7)

 bone('chest', 0, 14, -1)
 barrel('body', 14, -3.5, 12, 5, 11)
 barrel('webbing', 13.9, -1.6, 15, 6, 4)
 box('brass', 0, 21.7, -1.6, 4, 1, 5)
 box('iron', 0, 22.6, -1.6, 2, 2, 3)
 for (const s of sides) {
  box('badge', s * 7.6, 14, -1.6, 1, 5, 6)
  box('brass', s * 5.4, 19.3, -1.6, 3, 1, 5, {roll: -s * 45})
 }
 bone('rod', 0, 22, -1.6, 'chest')
 beam('pole', [0, 22, -1.6], [0, 28, -3], 2, 2)
 beam('pole', [.3, 27.6, -2.8], [.3, 32.2, -7.2], 1, 2, 1)
 beam('pole', [0, 32, -7], [0, 33.6, -13.2], 1, 1, 1)
 beam('pole', [.3, 33.6, -13], [.3, 32.2, -18.4], 1, 1, 1)
 box('brass', 0, 28, -3.1, 3, 1, 3, {pitch: -30})
 box('brass', 0, 32.2, -19, 2, 2, 2)
 bone('lantern', 0, 31.4, -19, 'rod')
 box('iron', 0, 30.6, -19, 1, 2, 1)
 box('snow', 0, 29.6, -19, 4, 1, 4)
 box('plate', 0, 28.7, -19, 6, 1, 6)
 for (const s of sides) for (const e of sides) box('iron', s * 2.1, 26.3, -19 + e * 2.1, 1, 4, 1)
 box('plate', 0, 23.9, -19, 6, 1, 6)
 bone('flame', 0, 26.3, -19, 'lantern')
 box('aurora', 0, 26.3, -19, 3, 4, 3)

 bone('neck', 0, 14, -8, 'chest')
 barrel('neck', 13.9, -10, 9, 4, 7)
 bone('head', 0, 14, -11, 'neck')
 barrel('head', 13.8, -15.4, 10, 4, 7)
 for (const s of sides) {
  box('cheek', s * 3.5, 11.9, -18.8, 2, 4, 6, {yaw: s * 16})
  box('lid', s * 4.7, 17.4, -17.6, 2, 1, 4, {yaw: s * 32, pitch: 9})
 }
 box('lip', 0, 12.2, -22, 6, 2, 5)
 bone('melon', 0, 15.5, -15, 'head')
 box('melon', 0, 15.9, -17.2, 8, 10, 4)
 box('melon', 0, 15.9, -17.2, 8, 4, 10)
 for (const s of sides) box('melon', 0, 15.9, -17.2, 7, 10, 4, {pitch: s * 45})
 box('melon', 0, 16.6, -17, 9, 5, 7)
 bone('eyes', 0, 15.4, -17.7, 'head')
 for (const s of sides) box('pupil', s * 4.7, 15.4, -17.8, 2, 3, 3, {yaw: s * 32})
 bone('jaw', 0, 11, -17, 'head')
 box('chin', 0, 10.3, -20.6, 5, 2, 7)
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, 0, 20, -12, 'head')
  box('steam', 0, 20, -12, 2, 2, 2)
 }

 for (const s of sides) {
  bone('flipper_' + side(s), s * 5, 10.6, -5.4, 'chest')
  box('fin', s * 7.6, 9.4, -4.4, 7, 2, 6, {roll: -s * 26, yaw: -s * 16})
  bone('hand_' + side(s), s * 10, 8.2, -3.4, 'flipper_' + side(s))
  box('fin', s * 12, 8.2, -2.4, 6, 1, 6, {roll: s * 6, yaw: -s * 28})
 }

 bone('tail_0', 0, 14.2, 9)
 barrel('body', 14.1, 12.4, 11, 5, 9)
 box('ridge', 0, 19.7, 12.2, 2, 1, 5)
 bone('tail_1', 0, 14.8, 15.6, 'tail_0')
 barrel('body', 14.8, 18.2, 8, 3, 8)
 bone('tail_2', 0, 15.2, 21.6, 'tail_1')
 box('body', 0, 15.2, 24, 6, 4, 7)
 box('body', 0, 15.2, 24, 4, 6, 6)
 bone('tail_3', 0, 15.4, 26.6, 'tail_2')
 box('body', 0, 15.4, 28.4, 4, 3, 6)
 for (const s of sides) {
  bone('fluke_' + side(s), s, 15.4, 29, 'tail_3')
  box('fin', s * 4, 15.4, 30.4, 7, 2, 6, {yaw: -s * 18})
  box('fin', s * 9, 15.4, 32.4, 6, 1, 5, {yaw: -s * 34})
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'swim', length: 1.7, loop: true, travel: true},
  {key: 'sing', length: 5, gesture: true}, hit(), death(2.6)
 ],
 soft: {
  rod: {freq: 3.2, damp: .4, limit: 12, slack: 0},
  lantern: {freq: 1.5, damp: .36, hang: 1, limit: 125, thick: 4.2, slack: 0},
  hand_left: {freq: 2.6, damp: .5, limit: 24, slack: .2}, hand_right: {freq: 2.6, damp: .5, limit: 24, slack: .2},
  fluke_left: {freq: 2.4, damp: .6, limit: 16, slack: .1}, fluke_right: {freq: 2.4, damp: .6, limit: 16, slack: .1}
 },
 // One vertical wave runs from the chest to the flukes and grows on the way.
 stroke(p, u, cycles, amount) {
  p.turn('heart', -.16 * amount * wave(u, .9, cycles))
  p.turn('chest', .2 * amount * wave(u, .8, cycles))
  p.turn('tail_0', .5 * amount * wave(u, .02, cycles))
  p.turn('tail_1', .8 * amount * wave(u, .12, cycles))
  p.turn('tail_2', amount * wave(u, .22, cycles))
  p.turn('tail_3', 1.15 * amount * wave(u, .32, cycles))
 },
 fins(p, u, cycles, amount, {back = 0, down = 0} = {}) {
  for (const s of sides) {
   p.turn('flipper_' + side(s), .5 * amount * wave(u, .45, cycles), -s * back, -s * (down + amount * wave(u, .2, cycles)))
   p.turn('hand_' + side(s), 0, 0, -s * .6 * amount * wave(u, .34, cycles))
  }
 },
 idle(p, u, t) {
  const glance = look(u, .1, .17, .36, .48), other = look(u, .56, .63, .8, .92)
  quiet(p, 'steam')
  p.move('root', 0, 6 + .7 * wave(u, .1))
  motion.stroke(p, u, 1, 7)
  motion.fins(p, u, 2, 9)
  p.turn('heart', 0, 1.5 * wave(u, .2), 1.6 * wave(u, .3))
  p.turn('neck', 3 * glance - 2 * other, 8 * glance - 8 * other)
  p.turn('head', 4 * glance - 5 * other, 13 * glance - 12 * other, 7 * glance)
  p.turn('jaw', -5 * hold(u, .2, .25, .33, .4))
  p.grow('melon', 1 + .03 * breath(u), 1 + .04 * breath(u), 1)
  p.grow('flame', 1 + .05 * wave(u, 0, 3), 1 + .05 * wave(u, .2, 3), 1 + .05 * wave(u, 0, 3))
  blink(p, t, [.5, 2.35, 2.6, 4])
 },
 swim(p, u, t) {
  quiet(p, 'steam')
  p.move('root', 0, 6.6 + .8 * wave(u, .62))
  motion.stroke(p, u, 1, 15)
  motion.fins(p, u, 1, 10, {back: 16, down: 4})
  p.turn('neck', 2 * wave(u, .22))
  p.turn('head', 3 + 1.6 * wave(u, .3))
  p.turn('rod', -5)
  blink(p, t, [1.1])
 },
 sing(p, u, t) {
  const dip = hold(u, .02, .09, .12, .19), tilt = hold(u, .12, .22, .56, .66)
  const notes = [.24, .35, .46].map((at, i) => hold(u, at, at + .03, at + .06 + i * .012, at + .1 + i * .012))
  const note = max(...notes), roll = hold(u, .6, .74, .8, .95)
  p.move('root', 0, 6 - 1.2 * dip + 1.8 * tilt + .8 * roll)
  p.turn('heart', -6 * dip + 7 * tilt, 5 * tilt, 13 * tilt + 95 * roll)
  p.turn('neck', -5 * dip + 5 * tilt + 2 * note, 4 * tilt)
  p.turn('head', -7 * dip + 7 * tilt + 4 * note, 3 * tilt, 7 * tilt - 8 * roll)
  p.turn('jaw', -19 * note)
  p.turn('rod', 9 * tilt)
  p.grow('melon', 1 + .1 * note, 1 + .16 * note - .07 * dip, 1 + .06 * note)
  p.turn('tail_0', 5 * dip - 5 * tilt, 0, -6 * roll)
  p.turn('tail_1', 5 * dip - 6 * tilt - 4 * note)
  p.turn('tail_2', -7 * tilt - 5 * note)
  p.turn('tail_3', -7 * tilt - 6 * note)
  for (const s of sides) {
   p.turn('flipper_' + side(s), 0, 0, s * (14 * tilt + 12 * note + 16 * roll - 10 * dip))
   p.turn('hand_' + side(s), 0, 0, s * (8 * tilt + 6 * roll))
  }
  plume(p, 'steam', (u - .24) / .33, {cycles: 1, strength: hold(u, .24, .27, .56, .6), travel: [0, 13, -3]})
  const beam = 1 + .22 * note
  p.grow('flame', beam, beam, beam)
  blink(p, t, [4.6], hold(u, .14, .2, .6, .68))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  quiet(p, 'steam')
  p.move('root', 0, 6 - .8 * k, 2 * k)
  p.turn('heart', 7 * k, -4 * k, 7 * k)
  p.turn('neck', -6 * k, 5 * k)
  p.turn('head', -10 * k, 8 * k)
  p.turn('jaw', -12 * k)
  p.turn('tail_0', 8 * k)
  p.turn('tail_1', 9 * k)
  p.turn('tail_2', 9 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 22 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const stall = hold(u, .02, .14, .2, .46), sink = ease(u, .1, .55) ** 1.4, rest = ease(u, .5, .72), last = ease(u, .62, .9)
  quiet(p, 'steam')
  p.move('root', 0, 6 - 11.9 * sink + .5 * bump(u, .6, .06), 2 * sink)
  p.turn('heart', 9 * stall, 5 * sink, -5 * stall - 6 * rest)
  p.turn('neck', -4 * stall - 6 * last)
  p.turn('head', -6 * stall - 6 * last, 4 * last, 3 * last)
  p.turn('jaw', -9 * hold(u, .05, .16, .4, .7))
  p.turn('tail_0', 6 * stall - 4 * sink + 14 * rest)
  p.turn('tail_1', 7 * stall - 6 * sink + 17 * rest)
  p.turn('tail_2', 6 * stall - 6 * sink + 12 * rest)
  p.turn('tail_3', -6 * sink - 8 * rest)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * (20 * sink + 4 * rest))
  // The rod slumps in its socket and the lantern goes out in the snow.
  p.turn('rod', 4 * stall, -52 * ease(u, .4, .66), -78 * ease(u, .54, .82))
  const dim = 1 - .6 * ease(u, .05, .8)
  p.grow('flame', dim, dim, dim)
  blink(p, 0, [], ease(u, .4, .66))
 }
}
