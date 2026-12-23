import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate} from '../rig.mjs'
import {wave, breath, ramp, hold, hit, death} from '../moves.mjs'
import {tone, noise, cluster, border, runs, snowflake} from '../paint.mjs'

const {sin, cos, asin, atan2, hypot, floor, max, min, abs, PI} = Math

export function model(creature) {
 const {bone, box} = creature('scarf_seal', {
  story: 'A spotted seal guards the breathing hole beside the camp. Someone knitted it a scarf and it has been proud ever since.',
  role: 'Creature', health: 20, collision: {width: 1.4, height: 1.6}, yaw: .62, pitch: .26, paints
 })
 bone('heart', 0, 5, 6, 'root')
 box('sealcoat:1', 0, 8, 6, 18, 14, 14, {pitch: 9})
 bone('belly', 0, 0, 5)
 box('sealcoat:2', 0, 6.4, 5.5, 22, 11, 12, {pitch: 4})

 bone('rump', 0, 5, 12)
 box('sealcoat:3', 0, 6.8, 16.5, 13, 10, 12, {pitch: 20})
 for (const s of sides) box('sealcoat:4', s * 4.6, 5, 16, 8, 8, 12, {pitch: 9, yaw: -s * 13})
 box('sealcoat:5', 0, 3.9, 24, 8, 6, 8, {pitch: 14})
 bone('fluke', 0, 2.6, 26, 'rump')
 for (const s of sides) {
  bone('fluke_' + side(s), s * 2, 2, 26, 'fluke')
  for (const [i, d] of [[0, 9], [1, 8], [2, 9]]) box('sealfin', s * 2.4, 1.5, 26 + d / 2, 4, 2, d, {yaw: s * (i * 17 - 2), pivot: [s * 2.4, 1.5, 26]})
 }

 bone('chest', 0, 7, 1)
 box('sealcoat:6', 0, 8.5, -3.5, 16, 16, 13)
 box('sealcoat:7', 0, 7.5, -3, 20, 12, 10)
 box('sealbib', 0, 7.5, -10.5, 14, 13, 4)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 8, 5, -6, 'chest')
  box('sealfin', s * 11, 3.8, -6.5, 8, 5, 7, {roll: -s * 20})
  bone('paw_' + side(s), s * 13.5, 2.4, -7.5, 'flipper_' + side(s))
  box('sealfin', s * 15.2, 2, -10, 7, 3, 8, {yaw: s * 50, roll: -s * 4})
  box('sealfin', s * 17.6, 1.3, -13, 4, 2, 7, {yaw: s * 50, roll: -s * 10})
  for (const i of [-1.5, -.5, .5, 1.5]) box('beak', s * (18.9 + i * 1.5), .8, -14.6 + i * 1.3, 2, 1, 1, {yaw: s * 50})
 }

 bone('scarf', 0, 15, -4, 'chest')
 box('sealknit:wrap', 0, 15, -4, 22, 5, 13, {pitch: -5})
 box('sealknit:wrap', 0, 15, -4, 16, 5, 19, {pitch: -5})
 box('sealknit:rib', 0, 18.4, -4.5, 19, 4, 14, {yaw: 4, roll: 3})
 box('sealknit:knot', -4, 14.4, -14, 5, 6, 4, {roll: 8})
 bone('scarf_0', -4.5, 12.6, -14.5, 'scarf')
 box('sealknit:link', -5.3, 10.2, -14.2, 7, 5, 2, {roll: -8, pitch: -4})
 bone('scarf_1', -5.8, 8.4, -14.2, 'scarf_0')
 box('sealknit:panel', -6.2, 5.6, -14, 7, 6, 2, {roll: -6})
 box('sealknit:fringe', -6.4, 1.8, -14, 7, 3, 0, {roll: -6})
 bone('sash_0', -3, 12.6, -14.3, 'scarf')
 box('sealknit:end', -2.6, 9.4, -14.5, 6, 7, 2, {roll: 24, pivot: [-3, 13, -14.5]})
 box('sealknit:fringe', -2.6, 5, -14.5, 6, 2, 0, {roll: 24, pivot: [-3, 13, -14.5]})

 bone('head', 0, 19, -5, 'chest')
 box('sealhead:5', 0, 25, -7.5, 18, 10, 11)
 box('sealface', 0, 25, -6.5, 15, 12, 15)
 box('sealhead:2', 0, 25, -6.5, 12, 14, 11)
 box('sealhead:4', 0, 25, 1, 11, 9, 4)
 for (const s of sides) {
  bone('eye_' + side(s), s * 5.6, 24, -14, 'head')
  box('sealeye', s * 5.4, 24.4, -14, 5, 6, 2, {yaw: -s * 8})
  bone('lid_' + side(s), s * 5.4, 27.4, -12.4, 'head')
  box('seallid', s * 5.4, 24.4, -12.4, 5, 6, 1, {yaw: -s * 8, pivot: [s * 5.4, 24.4, -14]})
 }
 bone('muzzle', 0, 21, -14, 'head')
 for (const s of sides) box('sealpad', s * 2.5, 20.8, -15.5, 5, 4, 4, {yaw: -s * 8})
 box('sealhead:5', 0, 23.4, -14.6, 4, 3, 3)
 box('sealnose', 0, 23, -17, 4, 2, 2)
 bone('jaw', 0, 19.6, -13, 'head')
 box('sealhead:5', 0, 18.8, -14.6, 6, 2, 5)
}

const stamps = [
 '.bbb. b...b b...b b...b .bbb.', '.bb. bccb bccb .bb.', '.cc. cbbb cbbb .bb.', '.c. cbb .bb', 'cb bb', '.b. bbb .b.'
].map(art => art.split(' '))

// Spots live on the unrolled coat: `along` runs from nose to tail, `around` counts from the spine.
const unroll = ({side, x, y, W, H, size: [w, , d]}) => [
 [W - 1 - x, Math.floor(-w / 2) - y - 1], [-1 - y, Math.floor(x - W / 2)], [x, Math.floor(w / 2) + y], [d + y, Math.floor(W / 2 - x - .5)], [H - 1 - y, Math.floor(x - W / 2)], [y, 99]
][side]
const spot = (along, around, seed) => {
 const I = Math.floor(along / 6)
 for (let i = I - 1; i <= I; i++) {
  const shift = (i + seed) % 2 ? 3 : 0, J = Math.floor((around + shift) / 6)
  for (let j = J - 1; j <= J; j++) {
   const far = Math.abs(j * 6 - shift + 2), n = noise(i, j, seed)
   if (n > 1.1 - far / 26) continue
   const art = stamps[Math.min(5, Math.floor(far / 5 + noise(i, j, seed + 1) * 3))]
   const u = along - i * 6 - Math.floor(noise(i, j, seed + 2) * (7 - art.length)), v = around + shift - j * 6 - Math.floor(noise(i, j, seed + 3) * (7 - art[0].length))
   const texel = art[u]?.[v]
   if (texel && texel !== '.') return texel === 'b' ? 2 : 3
  }
 }
}
const plush = (f, seed = 0) => {
 const {x, y, W, H, side} = f, n = cluster(f, seed)
 if (side === 5) return 4 + (n > .8 ? 1 : 0)
 if (side === 4) return n < .2 ? 5 : 6
 const low = H * .7 + noise(Math.floor(x / 3), side, seed) * 1.8
 return 5 + (y === 0 && H > 1 ? 1 : 0) - (H > 3 && y > low ? 1 : 0) - (H > 2 && y === H - 1 ? 1 : 0) + (n > .93 && y < low ? 1 : 0)
}
// Soft spots run over the crown and down the back of the head.
const nape = (f, seed) => {
 const {side, y, H} = f
 if (side !== 3 && (side !== 4 || y > H * .6)) return
 const [along, around] = unroll(f), mark = spot(along, side === 3 ? around + y : around, seed)
 return mark && mark + 1
}
const paints = {
 sealcoat(f, seed) {
  const {side, y, H} = f, [along, around] = unroll(f)
  const mark = side !== 1 && side !== 5 && (side === 4 || y < H * .62) && spot(along, around, Number(seed))
  return tone('fur', mark || plush(f, Number(seed)))
 },
 sealbib: f => tone('fur', plush(f, 3)),
 sealhead: (f, seed) => tone('fur', nape(f, Number(seed)) || plush(f, 5)),
 sealface(f) {
  const {x, y, W, side} = f, X = Math.abs(x + .5 - W / 2)
  if (side === 1 && (y === 1 && X > 3 && X < 6 || y === 2 && X > 5 && X < 7)) return tone('fur', 3)
  return tone('fur', nape(f, 3) || plush(f, 5))
 },
 seallid({x, y, W, H, side}) {
  if (side === 1 && (y === H - 1 && x > 0 && x < W - 1 || y === H - 2 && (x === 0 || x === W - 1))) return tone('black', 1)
  return tone('fur', side === 1 && y > 2 || side === 5 || x % 3 === 1 ? 5 : 6)
 },
 sealfin: f => tone('fur', plush(f, 7)),
 sealpad: f => tone('fur', plush(f, 14)),
 sealnose: f => tone('black', 2 + (f.y === 0 ? 1 : 0)),
 sealeye(f) {
  const {x, y, W, H, side} = f
  if (side > 3 ? x === 0 || x === W - 1 : side !== 1 ? y === 0 || y === H - 1 : (x === 0 || x === W - 1) && (y === 0 || y === H - 1)) return tone('fur', 5)
  if (side !== 1) return tone('black', 1 + (y === 0 ? 1 : 0))
  if ((y === 1 || y === 2) && (x === 1 || x === 2)) return tone('glow', 4)
  if (y === H - 3 && x === 3) return tone('glow', 2)
  if (y === H - 2 && x > 0 && x < 4) return tone('glow', x === 3 ? 1 : x === 2 ? 1 : 0)
  return tone('black', y === 0 ? 2 : 1)
 },
 sealknit(f, part) {
  const {x, y, W, H, side} = f, n = cluster(f, 3)
  if (part === 'fringe') return x % 2 || y > 1 + noise(x, 1) * 2 ? undefined : tone('cloth', 4 - (y > 1 ? 1 : 0))
  if (side === 5) return tone('cloth', 1 + runs(f))
  if (side < 4 && y === 0) return tone('cloth', 4 + runs(f))
  if (side < 4 && y === H - 1) return tone('cloth', 1 + runs(f))
  if (part === 'wrap' && side < 4) {
   const cx = (x + Math.floor((6 - W % 6) / 2)) % 6 - 2, cy = y - Math.floor(H / 2)
   if (Math.abs(cx) + Math.abs(cy) < 2 && x - cx < W - 1 && x - cx > 0) return tone('fur', cx || cy ? 5 : 6)
  }
  if (part === 'panel' && side < 4 && W > 5 && snowflake(W, H, 0)(x, y)) return tone('fur', 6)
  if (part === 'rib') return tone('cloth', Math.floor((side > 3 ? y : x) / 2) % 2 ? 3 : 4)
  return tone('cloth', 3 + (n > .7 ? 1 : n < .2 ? -1 : 0))
 }
}

// A smooth curve through [time, value] keys that never overshoots them. Values are numbers or
// lists of numbers, and `loop` joins the last key to the first.
const trace = (u, keys, loop) => {
 if (Array.isArray(keys[0][1])) return keys[0][1].map((_, i) => trace(u, keys.map(([t, v]) => [t, v[i]]), loop))
 const n = keys.length, at = i => {
  if (!loop) return keys[max(0, min(n - 1, i))]
  const [t, v] = keys[(i % n + n) % n]
  return [t + floor(i / n), v]
 }
 const rate = (i, k = i + 1) => at(k)[0] === at(i)[0] ? 0 : (at(k)[1] - at(i)[1]) / (at(k)[0] - at(i)[0])
 const slope = i => rate(i - 1) * rate(i) <= 0 ? 0 : 2 / (1 / rate(i - 1) + 1 / rate(i))
 let i = loop ? -1 : 0
 while (i < n - (loop ? 1 : 2) && at(i + 1)[0] <= u) i++
 const [from, a] = at(i), [to, b] = at(i + 1), h = to - from, t = max(0, min(1, (u - from) / h)), v = 1 - t
 return v * v * (1 + 2 * t) * a + t * t * (3 - 2 * t) * b + h * t * v * (v * slope(i) - t * slope(i + 1))
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const plus = (a, b, k = 1) => a.map((v, i) => v + k * b[i])
const unit = v => v.map(n => n / hypot(...v))
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
// Turns are three columns: where the x, y and z axes end up.
const spin = (m, v) => axes.map((_, i) => m[0][i] * v[0] + m[1][i] * v[1] + m[2][i] * v[2])
const unspin = (m, v) => m.map(axis => dot(axis, v))
const facing = (along, up) => {
 const z = unit(along), y = unit(plus(up, z, -dot(up, z)))
 return [cross(y, z), y, z]
}
const between = (from, to) => axes.map(axis => spin(to, unspin(from, axis)))
const angles = m => [atan2(m[1][2], m[2][2]), asin(-m[0][2]), atan2(m[0][1], m[0][0])].map(v => v * 180 / PI)
// Every turn can be written in two ways: take the one that continues the frame before.
const last = {}
const steady = (name, [a, b, c]) => {
 const before = last[name] ?? [0, 0, 0], near = v => v.map((n, i) => n - 360 * Math.round((n - before[i]) / 360))
 const far = v => v.reduce((sum, n, i) => sum + abs(n - before[i]), 0), [one, two] = [near([a, b, c]), near([a + 180, 180 - b, c + 180])]
 return last[name] = far(one) <= far(two) ? one : two
}

// Rest pivots of the trunk, and points along its underside.
const joints = {root: [0, 0, 0], heart: [0, 5, 6], chest: [0, 7, 1], rump: [0, 5, 12]}
const keel = {heart: [[2.2, -2], [0, 11.8], [.5, 11.1]], chest: [[.5, -10], [.5, 3], [1, -12.5]], rump: [[.1, 20.4], [.1, 21.3], [0, 27.2]]}
const posed = (p, bone) => {
 const {position = [0, 0, 0], rotation: [a, b, c] = [0, 0, 0]} = p.pose[bone] ?? {}
 return [axes.map(axis => rotate(axis, [-a, b, -c].map(v => v * PI / 180))), plus(joints[bone], position)]
}
const outward = (p, chain, point) => chain.reduce((at, bone) => {
 const [m, base] = posed(p, bone)
 return plus(spin(m, plus(at, joints[bone], -1)), base)
}, point)
// Lays the trunk on its lowest point, whatever bend it is in.
const settle = (p, rise = 0) => {
 const heights = Object.entries(keel).flatMap(([bone, points]) => points.map(at => outward(p, bone === 'heart' ? [bone] : [bone, 'heart'], [0, ...at])[1]))
 p.move('root', 0, rise - min(...heights))
}

// A flipper pose: where the wrist is, where the fingers point and where the palm faces, with x
// counted outward. `planted` mixes from the frame of the chest to the frame of the floor.
const shoulder = [8, 5, -6], wrist = [13.5, 2.4, -7.5], fingers = [.6, 0, -.8]
const ground = (x = 0, y = 0, z = 0) => [...plus(wrist, [x, y, z]), ...fingers, 0, -1, 0]
const flipper = (p, s, pose, planted = 0) => {
 const flip = v => [s * v[0], v[1], v[2]], name = side(s), upper = plus(wrist, shoulder, -1)
 let parts = [0, 3, 6].map(i => flip(pose.slice(i, i + 3)))
 if (planted) {
  const local = ['root', 'heart', 'chest'].reduce((held, bone) => {
   const [m, base] = posed(p, bone)
   return held.map((v, i) => i ? unspin(m, v) : plus(unspin(m, plus(v, base, -1)), joints[bone]))
  }, parts)
  parts = parts.map((v, i) => v.map((n, k) => n + planted * (local[i][k] - n)))
 }
 const [at, along, palm] = parts, arm = plus(at, flip(shoulder), -1), back = palm.map(v => -v)
 const swing = between(facing(flip(upper), [0, 1, 0]), facing(arm, back)), whole = between(facing(flip(fingers), [0, 1, 0]), facing(along, back))
 p.turn('flipper_' + name, ...steady('flipper_' + name, angles(swing)))
 p.move('flipper_' + name, ...unit(arm).map(v => v * (hypot(...arm) - hypot(...upper))))
 p.turn('paw_' + name, ...steady('paw_' + name, angles(whole.map(axis => unspin(swing, axis)))))
}

const shut = (p, k, eyes = sides) => {
 for (const s of eyes) {
  p.move('lid_' + side(s), 0, 0, k > .02 ? -2.4 : 0)
  p.grow('lid_' + side(s), ...k > .02 ? [1.06, max(.12, k), 1] : [1, 1, 1])
 }
}
const drape = (p, first, second, loose, roll = 0) => {
 p.turn('scarf_0', first, 0, roll)
 p.turn('scarf_1', second, 0, roll * .6)
 p.turn('sash_0', loose, 0, roll * .8)
}

const scratching = [15, 9.5, -8, -.3, .95, 0, -.95, -.3, 0]
const open = [11, 6.5, -12, .35, .25, -.9, -.9, 0, -.35], closed = [6.2, 6.6, -17, -.45, .24, -.86, -.88, 0, .46]
const tucked = [9.9, .5, -8.5, 0, -.8, -.6, 1, 0, 0]
const hanging = [10, 1, -8.5, .1, -.9, -.4, -1, .1, 0], resting = [9.5, -1.9, -8, -.95, 0, -.3, 0, 1, 0]

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'scoot', length: 1.2, loop: true, travel: true},
  {key: 'applaud', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  const b = breath(2 * u), sniff = hold(u, .15, .18, .27, .3), itch = hold(u, .6, .64, .76, .8)
  p.grow('belly', 1 + .04 * b, 1 + .06 * b, 1 + .02 * b)
  p.turn('chest', 1.8 * b, 0, trace(u, [[0, 0], [.5, 0], [.62, 2.5], [.78, 2.5], [.92, 0]], true))
  p.move('chest', 0, .3 * b)
  p.turn('head',
   trace(u, [[0, 0], [.12, 3], [.3, 1], [.42, 5], [.5, 2], [.6, -4], [.78, -4], [.88, 4]], true) - b + 1.6 * sniff * wave(u, 0, 8),
   trace(u, [[0, 0], [.13, 17], [.29, 17], [.4, -15], [.5, -15], [.61, -6], [.78, -6], [.92, 0]], true),
   trace(u, [[0, 0], [.13, 4], [.29, 4], [.4, -3], [.5, -3], [.61, -9], [.78, -9], [.9, 2]], true) + 1.5 * itch * wave(u, .2, 15))
  p.move('head', 0, 1.2 * hold(u, .5, .61, .78, .9))
  p.move('muzzle', 0, .35 * sniff * wave(u, 0, 16), -.2 * sniff)
  shut(p, max(hold(u, .3, .325, .33, .36), hold(u, .58, .62, .78, .81)))
  const arm = trace(u, [[0, ground()], [.5, ground()], [.61, scratching], [.79, scratching], [.92, ground()]], true)
  arm[1] += 1.2 * itch * wave(u, 0, 15)
  arm[3] += .12 * itch * wave(u, .2, 15)
  flipper(p, 1, arm, 1 - hold(u, .5, .6, .8, .92))
  flipper(p, -1, ground(), 1)
  const clap = trace(u, [[0, 0], [.08, .75], [.15, 1], [.22, .7], [.29, 1], [.36, .7], [.5, 0]], true)
  p.turn('rump', -4 * clap, 3 * wave(u, .1))
  p.turn('fluke', -9 * clap, 4 * wave(u, .2))
  for (const s of sides) {
   p.turn('fluke_' + side(s), 0, -s * 4 * clap, s * 84 * clap)
   p.move('fluke_' + side(s), -s * .9 * clap, 0)
  }
  drape(p, 2 + 2 * wave(u, .15, 2), 2 + 3 * wave(u, .3, 2), 3 + 3 * wave(u, .25, 2), 2 * wave(u, .1))
 },
 scoot(p, u) {
  const front = trace(u, [[.02, 2], [.2, 23], [.3, 14], [.42, -2], [.62, -12], [.84, -5]], true)
  const rear = trace(u, [[.04, 1], [.22, 7], [.42, 0], [.56, 6], [.74, -10], [.9, 2]], true)
  const mid = (front + rear) / 2
  p.turn('heart', mid)
  p.turn('chest', front - mid)
  p.turn('rump', rear - mid)
  const slide = (at, reach) => trace(u, [[at, -reach], [at + .52, reach]], true)
  p.move('heart', 0, 0, slide(.6, 1.8))
  p.move('chest', 0, 0, slide(.38, 1.7) - slide(.6, 1.8))
  p.move('rump', 0, 0, (slide(.84, 2) - slide(.6, 1.8)) * .7)
  settle(p, trace(u, [[0, 0], [.26, .9], [.42, 0], [.5, 0], [.68, .5], [.86, 0]], true))
  p.turn('head', -.75 * front + trace(u, [[.05, -4], [.22, 3], [.36, 5], [.5, -9], [.64, 2], [.8, 0]], true))
  p.turn('fluke', trace(u, [[0, 2], [.3, -4], [.56, 4], [.76, -26], [.9, 5]], true))
  for (const s of sides) {
   p.turn('fluke_' + side(s), 0, s * trace(u, [[.4, 0], [.76, -5], [.92, 6]], true), s * trace(u, [[.4, 0], [.74, 12], [.92, 0]], true))
   const v = (u - .4 + 1) % 1, air = max(0, v - .62) / .38
   flipper(p, s, ground(1.5 * sin(PI * air), 4.5 * sin(PI * air) ** .8, v < .62 ? 12 * (v / .62 - .5) - 1 : 5 - 12 * ramp(air, 0, 1)), 1)
  }
  drape(p,
   trace(u, [[0, 6], [.2, 1], [.36, 4], [.52, 34], [.68, 8], [.82, 15]], true),
   trace(u, [[.06, 4], [.26, -6], [.44, 6], [.6, 30], [.76, -2], [.9, 12]], true),
   trace(u, [[.02, 6], [.22, 1], [.4, 6], [.56, 40], [.72, 8], [.86, 18]], true))
 },
 applaud(p, u) {
  const beat = ((u - .2885) / .1154 % 1 + 1) % 1, busy = hold(u, .24, .29, .66, .72)
  const gap = u < .2885 ? 1 : u > .66 ? 1 : trace(beat, [[0, 0], [.2, 0], [.55, 1], [.7, .9], [1, 0]])
  const smack = busy * (1 - gap), up = trace(u, [[0, 0], [.07, -.14], [.21, 1.1], [.28, 1], [.74, 1], [.8, 1.08], [.92, -.08], [.96, .03], [1, 0]])
  p.turn('heart', 20 * up - 1.5 * smack)
  p.turn('chest', 24 * up - 2.5 * smack)
  p.turn('rump', -27 * up + 1.5 * smack)
  p.move('rump', 0, 0, 1.4 * max(0, up))
  p.turn('fluke', -16 * up - 6 * smack)
  for (const s of sides) p.turn('fluke_' + side(s), 0, 0, s * (24 * max(0, up) + 14 * smack))
  settle(p)
  p.move('head', 0, 1.7 * max(0, up), -.6 * max(0, up))
  p.turn('head', -17 * up - 8 * smack + trace(u, [[.66, 0], [.71, 7], [.76, -3], [.82, 4], [.9, 5], [.95, -3], [1, 0]]), 0, 3 * busy * wave(u - .2885, 0, 4.33))
  shut(p, max(.62 * hold(u, .26, .3, .64, .68), hold(u, .7, .73, .84, .87)))
  const reach = trace(u, [[0, ground()], [.1, ground()], [.22, open], [.78, open], [.92, ground()], [1, ground()]])
  for (const s of sides) flipper(p, s, reach.map((v, i) => closed[i] + (v - closed[i]) * gap), 1 - hold(u, .08, .2, .8, .92))
  const flung = trace(u, [[.08, 0], [.2, 1.08], [.27, 1], [.8, 1], [.92, -.12], [.97, .05], [1, 0]])
  p.turn('scarf_0', 6 * smack, 0, -104 * flung)
  p.turn('scarf_1', -52 * max(0, flung) + 8 * smack, 0, -6 * flung)
  p.turn('sash_0', 6 * smack, 0, -128 * flung)
 },
 hit(p, u) {
  const k = trace(u, [[0, 0], [.25, 1], [.55, .3], [.8, -.12], [1, 0]]), late = trace(u, [[0, 0], [.38, 1], [.75, -.2], [1, 0]])
  p.grow('belly', 1 + .1 * k, 1 - .14 * k, 1 + .04 * k)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 1.6 * k)
  p.turn('chest', 6 * k)
  p.move('chest', 0, -.6 * k, 1.2 * k)
  p.turn('rump', -9 * k)
  settle(p)
  p.move('head', 0, -1 * k, 1 * k)
  p.turn('head', 9 * k, 0, 7 * k)
  p.turn('fluke', -22 * late)
  for (const s of sides) {
   p.turn('fluke_' + side(s), 0, 0, s * 20 * late)
   flipper(p, s, plus(ground(), [1.5, 4.5, 1, .1, .5, 0, .35, 0, 0], max(0, k)))
  }
  shut(p, hold(u, .05, .2, .6, .85))
  drape(p, 34 * late, 20 * late, 40 * late)
 },
 death(p, u) {
  const over = trace(u, [[0, 0], [.1, 0], [.22, -7], [.3, -1], [.52, 82], [.57, 94], [.63, 88], [.7, 90], [1, 90]]), k = max(0, over / 90)
  const gasp = hold(u, 0, .08, .16, .3), limp = ramp(u, .5, .78)
  p.move('root', 7 * k)
  p.turn('root', 0, 0, over)
  p.turn('chest', 8 * gasp - 3 * limp)
  p.turn('head', 10 * gasp - 6 * limp - 10 * hold(u, .2, .32, .45, .6), 5 * limp, 10 * trace(u, [[.4, 0], [.56, 1.3], [.66, .8], [.76, 1], [1, 1]]))
  p.turn('rump', 0, -8 * trace(u, [[.4, 0], [.6, 1.2], [.72, 1], [1, 1]]), -12 * limp)
  p.turn('fluke', -20 * hold(u, .3, .45, .6, .74), -10 * limp, -58 * trace(u, [[.4, 0], [.68, 1.1], [.8, 1], [1, 1]]))
  flipper(p, -1, trace(u, [[0, ground()], [.2, ground()], [.36, ground(5)], [.52, tucked], [1, tucked]]), 1 - ramp(u, .3, .48))
  flipper(p, 1, trace(u, [[0, ground()], [.2, ground()], [.46, ground(1, 6, 0)], [.62, hanging], [.78, resting], [1, resting]]), 1 - ramp(u, .1, .3))
  shut(p, trace(u, [[.6, 0], [.68, .5], [.74, .45], [.84, 1], [1, 1]]))
  p.turn('scarf_0', 0, 0, -4 * limp)
  return 1
 }
}
