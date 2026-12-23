import {sides} from '../kit.mjs'
import {rotate} from '../rig.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, ramp, hold, bump, drop, hit, death, plume, quiet} from '../moves.mjs'
import {tone, noise, cluster, border, snowflake} from '../paint.mjs'

const {sin, cos, exp, abs, max, min, PI} = Math

// Waxed parka cloth: a calm field with soft folds that rise from the hem.
const cloth = (f, seed) => {
 const {x, y, W, H, side} = f, n = cluster(f, 3 + seed * 5)
 if (side === 5) return tone('cloth', 1 + (n > .6 ? 1 : 0))
 if (side === 4) return tone('cloth', 4 + (n > .82 ? 1 : n < .3 ? -1 : 0))
 const pair = Math.floor((x + side) / 2), fold = noise(pair, side, seed + W) > .6 && y > H * (.3 + .6 * noise(pair, side, seed + 7))
 return tone('cloth', 3 + (y === 0 && H > 2 || n > .86 ? 1 : 0) - (fold || n < .12 ? 1 : 0) - (H > 3 && y === H - 1 ? 1 : 0))
}
const paints = {
 wispcoat: (f, seed = 0) => cloth(f, Number(seed)),
 // The hood has one stitched seam over the crown and down the back.
 wisphood(f, seed = 0) {
  const {x, y, W, side} = f
  if ((side === 3 || side === 4) && W > 5) {
   if (x === Math.floor(W / 2)) return tone('cloth', 1)
   if (x === Math.floor(W / 2) - 1) return tone('cloth', y % 3 ? 4 : 5)
  }
  return cloth(f, Number(seed))
 },
 wispvoid: f => tone('black', (border(f) === 0 ? 1 : 0) + (cluster(f, 2) > .8 ? 1 : 0)),
 wispeye(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return tone('glow', side === 4 ? 2 : side === 5 ? 0 : y < H / 2 ? 1 : 0)
  if (y > 0 && y < 3 && x === 0) return tone('glow', 4)
  return tone('glow', (y < 2 ? 3 : y < H * .66 ? 2 : 1) - (x === W - 1 && y > 1 ? 1 : 0))
 },
 // Antler from a warm root to a pale tip. The argument counts the segment from the root.
 wisphorn(f, step) {
  const {x, y, W, H, side} = f, k = Number(step), n = cluster(f, k)
  const toTip = side > 3 ? (y + .5) / H : side === 0 ? (x + .5) / W : side === 2 ? 1 - (x + .5) / W : side === 1 ? 1 : 0
  const level = (k + toTip) * 1.7 + (side === 4 ? .6 : side === 5 ? -.8 : 0) + (n > .75 ? .7 : n < .25 ? -.7 : 0)
  return level < 2.6 ? tone('fur', Math.max(0, level)) : tone('antler', level - .6)
 },
 // Ruff fur: pale tips along the outer edge, warm roots towards the face, in locks two texels wide.
 wispruff(f, seed = 0) {
  const {x, y, W, H, side} = f, k = Number(seed), lock = Math.floor((x + k) / 2)
  const n = noise(lock, side, k * 7 + W), m = cluster(f, k + 9)
  if (side === 5) return tone('ruff', m > .6 ? 2 : 1)
  if (side === 4) return n > .62 && m > .3 ? tone('fur', 6) : tone('ruff', m < .22 ? 3 : 4)
  const t = (y + .5) / H + (n - .5) * .55
  return t < .22 ? tone('fur', 6) : tone('ruff', t < .58 ? 4 : t < .9 ? 3 : 2)
 },
 // Hanging fur of the wick: long locks with ragged ends, golden towards the tip.
 wispwick(f, step) {
  const {x, y, W, H, side} = f, k = Number(step), lock = Math.floor((x + side + k) / 2), n = noise(lock, side, k * 5 + 1)
  if (side > 3) return tone('ruff', (side === 4 ? 4 : 1) + (cluster(f, k + 3) > .55 ? 1 : 0) - (cluster(f, k + 8) < .3 ? 1 : 0))
  const end = y >= H - 1 - (n > .5 ? 1 : 0), light = n > .7 && y < H * .6
  return light && k < 3 ? tone('fur', 6) : tone('ruff', 4 - Math.floor(k / 2) - (end ? 1 : 0) - (n < .25 ? 1 : 0))
 },
 // Cape strips: the parka cloth with a stitched, lighter hem.
 wispcape(f, seed = 0) {
  const {x, y, H, side} = f
  if (side < 4 && y === H - 1) return tone('cloth', 4 + (cluster(f, 2) > .7 ? 1 : 0))
  if (side < 4 && y === H - 2) return tone('cloth', x % 3 ? 1 : 2)
  return cloth(f, Number(seed) + 4)
 },
 // The middle strip of the cape wears the caravan snowflake on its outer face.
 wispmark(f) {
  const {x, y, W, H, side} = f
  if (side === 3 && snowflake(W, H - 2)(x, y)) return tone('fur', y < H / 2 ? 6 : 5)
  if (side < 4 && y >= H - 2) return y === H - 1 ? tone('cloth', 4 + (cluster(f, 2) > .7 ? 1 : 0)) : tone('cloth', x % 3 ? 1 : 2)
  return cloth(f, 6)
 },
 wispball(f) {
  const {y, H, side} = f, n = cluster(f, 6)
  if (side === 4) return tone('snow', 4 - (n < .3 ? 1 : 0))
  if (side === 5) return tone('snow', n > .5 ? 1 : 0)
  const row = y + (6 - H) / 2
  return tone('snow', [4, 4, 3, 2, 1, 0][Math.floor(row)] + (n > .74 && row > 1 ? 1 : n < .2 ? -1 : 0))
 }
}

const start = 69, ring = {y: 22.5, radius: 19, pitch: -10, roll: 9}
const orbit = (angle, {y, radius, pitch, roll} = ring) => {
 const a = angle * PI / 180
 const [x, h, z] = rotate([radius * sin(a), 0, -radius * cos(a)], [pitch * PI / 180, 0, roll * PI / 180])
 return [x, y + h, z]
}
// A square bar standing on one edge, then pitched and turned as a whole.
const onEdge = (pitch, yaw = 0) => {
 const a = pitch * PI / 180, h = Math.SQRT1_2, deg = v => v * 180 / PI
 return {pitch: deg(Math.atan2(sin(a) * h, cos(a))), yaw: yaw - deg(Math.asin(sin(a) * h)), roll: deg(Math.atan2(cos(a) * h, h))}
}
const hand = [11.6, 16.4, -5.4]

export function model(creature) {
 const {bone, box, beam} = creature('antler_wisp', {
  story: 'A spirit in a borrowed hood leads lost sleds home. Four snowballs circle it and fall asleep when it stops.',
  role: 'Creature', health: 20, collision: {width: 1, height: 2.1}, yaw: .42, pitch: .16, floats: true, paints
 })
 const puffs = (name, paint, x, y, z, parent) => {
  for (let i = 0; i < 3; i++) {
   bone(name + '_' + i, x, y, z, parent)
   box(paint, x, y, z, 1, 1, 1)
  }
 }
 bone('heart', 0, 30, 0, 'root')
 box('wisphood:0', 0, 30.5, 1, 14, 12, 11)
 box('wisphood:1', 0, 31, .5, 12, 14, 10)
 box('wisphood:2', 0, 36, .5, 8, 8, 9, {roll: 45})
 box('wisphood:2', 0, 34, 7, 12, 7, 5, {pitch: -14})
 box('wisphood:3', 0, 28, 6.5, 11, 8, 4, {pitch: 16})
 box('wispvoid', 0, 30, -5, 12, 12, 2)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.7, 29.5, -6.2)
  box('wispeye', s * 2.7, 29.5, -6.2, 3, 6, 1)
 }
 // Two rings of fur. Every tuft tucks one edge under its neighbor.
 bone('ruff', 0, 30, -5)
 const tuft = (seed, angle, radius, z, [w, h, d], turned) => box('wispruff:' + seed, 0, 30 + radius, z, w, h, d, {...turned, roll: angle, pivot: [0, 30, z]})
 for (let i = 0; i < 8; i++) tuft(i % 4, i * 45, 7.6 + i % 3 * .3, -6.5, [7, 5, 5], {pitch: 14, yaw: 12})
 for (let i = 0; i < 8; i++) tuft((i + 2) % 4, i * 45 + 25, 8.4 + i % 3 * .4, -3.6, [5, 5, 4], {yaw: -10})

 // The crown is a ridge: square boxes on edge that rise, fold over and hang down the back.
 const ridge = (paint, x, y, z, w, d, pitch, yaw = 0) => box(paint, x, y, z, w, w, d, onEdge(pitch, yaw))
 bone('peak', 0, 38, 3)
 ridge('wisphood:1', 0, 38, 3.5, 8, 7, -20)
 ridge('wisphood:2', .4, 40, 9, 6, 7, 14)
 bone('peak_tip', .8, 39.4, 12, 'peak')
 ridge('wisphood:3', 1.2, 37.4, 14.2, 4, 6, 48)
 ridge('wisphood:0', 1.8, 33.2, 16.2, 3, 5, 76)

 for (const s of sides) {
  const at = ([x, y, z]) => [s * x, y, z]
  const horn = (points, widths, from) => points.slice(1).forEach((to, i) => beam('wisphorn:' + (from + i), at(points[i]), at(to), widths[i], widths[i], 1))
  bone('antler_' + side(s), s * 4.6, 37, 1.5)
  box('brass', s * 5.6, 37.6, 1.8, 5, 1, 5, {roll: -s * 40})
  horn([[4.6, 36.6, 1.5], [7.8, 40.6, 3.2], [11.5, 43, 4.4], [14.5, 46.5, 3.4], [15.2, 50.5, 1], [14.6, 53.5, -.8]], [3, 3, 2, 2, 1], 0)
  horn([[6.6, 39.2, 2.4], [9, 41.4, -3], [10, 45.4, -5.4]], [2, 1], 1)
  horn([[10.8, 42.6, 4], [10, 48, 5.8], [10.8, 51.6, 5]], [2, 1], 2)
  horn([[14, 46, 3.4], [18.4, 49.2, 5]], [1], 4)
 }

 bone('cape', 0, 23, 1)
 box('strap', 0, 23, 1, 11, 2, 9)
 box('wispcoat:1', 0, 20.8, 1, 13, 3, 10)
 box('clasp', 0, 18.8, -5, 4, 4, 2)
 for (const s of sides) {
  bone('flap_' + side(s), s * 6, 21, 0, 'cape')
  box('wispcape:' + (s > 0 ? 0 : 1), s * 4.4, s > 0 ? 16.4 : 15.9, -3.6, 5, s > 0 ? 7 : 8, 2, {roll: s * 13, pitch: 10, pivot: [s * 4.4, 19.9, -3.6]})
  box('wispcape:' + (s > 0 ? 2 : 3), s * 6.2, 15.4, 1.6, 2, 9, 7, {roll: s * 15, pivot: [s * 6.2, 19.9, 1.6]})
 }
 bone('cape_back', 0, 21, 5.6, 'cape')
 for (const s of sides) box('wispcape:' + (s > 0 ? 1 : 2), s * 5, s > 0 ? 15.9 : 15.4, 5.2, 4, s > 0 ? 8 : 9, 2, {roll: s * 10, pitch: -12, pivot: [s * 5, 19.9, 5.2]})
 box('wispmark', 0, 14.9, 5.8, 7, 10, 2, {pitch: -18, pivot: [0, 19.9, 5.8]})
 bone('cape_tail', 0, 11.2, 8.8, 'cape_back')
 box('wispcape:3', 0, 8.6, 9.9, 5, 6, 2, {pitch: -26})
 box('wispcape:0', .4, 4.6, 12.2, 3, 5, 1, {pitch: -34, roll: 8})

 bone('wick', 0, 19, 1, 'cape')
 box('wispwick:0', 0, 16.5, .6, 8, 7, 7)
 box('wispwick:1', 0, 12.4, .6, 6, 6, 6)
 bone('wick_1', 0, 10, 1, 'wick')
 box('wispwick:2', 0, 8.2, 1.2, 5, 5, 5, {pitch: -10})
 bone('wick_2', 0, 6.4, 1.4, 'wick_1')
 box('wispwick:3', 0, 5, 2.2, 3, 5, 3, {pitch: -30})
 box('wispwick:4', 0, 3.2, 4.4, 2, 2, 4, {pitch: 16})

 bone('arm', 6, 21, 0, 'cape')
 beam('wispcoat:0', [5.4, 21.4, .2], [9.4, 18.2, -3.2], 5, 5, 1)
 beam('wispruff:0', [9.6, 18, -3.4], [10.6, 17.2, -4.3], 6, 6, 1)
 const [lx, ly, lz] = hand
 box('gloom', lx, ly, lz, 3, 3, 3, {yaw: -40})
 bone('lantern', lx, ly, lz, 'root')
 for (const s of sides) box('iron', lx + s * 1.5, 14, lz, 1, 3, 1)
 box('iron', lx, 15.8, lz, 4, 1, 1)
 box('iron', lx, 12, lz, 5, 2, 5)
 box('iron', lx, 10.5, lz, 7, 1, 7)
 for (const s of sides) for (const e of sides) box('iron', lx + s * 2.5, 7, lz + e * 2.5, 1, 6, 1)
 box('iron', lx, 3, lz, 7, 2, 7)
 bone('glass', lx, 7, lz, 'lantern')
 box('aurora', lx, 7, lz, 5, 6, 5)
 puffs('spark_left', 'aurora', lx + 3, 8, lz, 'lantern')
 puffs('spark_right', 'aurora', lx - 3, 7, lz - 2, 'lantern')
 puffs('spark_top', 'aurora', lx, 14, lz, 'lantern')
 puffs('spark_soul', 'aurora', 0, 31, -7, 'heart')

 for (let i = 0; i < 4; i++) {
  const [x, y, z] = orbit(start + i * 90)
  bone('snowball_' + i, x, y, z, 'root')
  box('wispball', x, y, z, 6, 4, 4)
  box('wispball', x, y, z, 4, 6, 4)
  box('wispball', x, y, z, 4, 4, 6)
  puffs('spray_' + i, 'snow', x, y, z, 'snowball_' + i)
 }
}

// Eased values between timed keys, such as track(t, [[0, 0], [.3, 8], [.5, 0]]).
const track = (t, keys, ease = smooth) => {
 const i = keys.findIndex(([at]) => at > t)
 if (i < 1) return keys[i ? keys.length - 1 : 0][1]
 const [a, from] = keys[i - 1], [b, to] = keys[i]
 return from + (to - from) * ease((t - a) / (b - a))
}
// A swing that starts at a moment and dies away.
const swing = (t, at, rate, decay) => t < at ? 0 : sin(2 * PI * rate * (t - at)) * exp(-decay * (t - at))

const slots = [0, 1, 2, 3].map(i => orbit(start + i * 90))
const place = (p, i, at) => p.move('snowball_' + i, ...at.map((v, k) => v - slots[i][k]))
const circle = (p, turns, {y = 0, z = 0, radius = 0, tilt = 1} = {}) => slots.forEach((_, i) => {
 const at = orbit(start + i * 90 + 360 * turns, {y: ring.y + y, radius: ring.radius + radius, pitch: ring.pitch * tilt, roll: ring.roll * tilt})
 place(p, i, [at[0], at[1], at[2] + z])
})
// The lantern hangs from root. Its grip follows the sleeve, its own turn is the pendulum.
const grip = [['arm', [6, 21, 0]], ['cape', [0, 23, 1]], ['heart', [0, 30, 0]]]
const held = p => grip.reduce((at, [bone, pivot]) => {
 const {position = [0, 0, 0], rotation: [a, b, c] = [0, 0, 0]} = p.pose[bone] ?? {}
 return rotate(at.map((v, i) => v - pivot[i]), [-a * PI / 180, b * PI / 180, -c * PI / 180]).map((v, i) => v + pivot[i] + position[i])
}, hand)
const hang = (p, pitch, roll, slack = 0) => {
 p.move('lantern', ...held(p).map((v, i) => v - hand[i] - (i === 1 ? slack : 0)))
 p.turn('lantern', pitch, 0, roll)
}
// Loose cloth and fur: every link swings later and wider than the one before. Wind blows it back.
const flow = (p, u, {wind = 0, sway = 1, cycles = 1, flare = 0} = {}) => {
 const w = delay => sway * wave(u, delay, cycles)
 p.turn('peak', -7 * wind + 3 * w(.2), 0, 2.5 * w(.3))
 p.turn('peak_tip', -15 * wind + 8 * w(.34), 0, 6 * w(.44))
 p.turn('cape', -3 * wind + 1.5 * w(.22), 0, 1.5 * w(.3))
 p.turn('cape_back', -9 * wind - 3 * sway + 4 * w(.3) - 8 * flare, 0, 2 * w(.4))
 p.turn('cape_tail', -8 * wind + 10 * w(.44), 0, 6 * w(.54))
 for (const s of sides) p.turn('flap_' + side(s), -7 * wind + 3 * w(.32), 0, s * (3 * sway + 3 * w(.28 + s * .05) + 10 * flare))
 p.turn('wick', -5 * wind + 4 * w(.26), 0, 2.5 * w(.38))
 p.turn('wick_1', -9 * wind + 8 * w(.38), 0, 5 * w(.5))
 p.turn('wick_2', -10 * wind + 12 * w(.5), 0, 8 * w(.62))
}
const eyes = (p, open, wide = 1) => { for (const s of sides) p.grow('eye_' + side(s), wide, max(0, open), 1) }
const sparks = (p, u, strength, cycles = 6) => {
 for (const name of ['spark_left', 'spark_right', 'spark_top']) plume(p, name, u, {cycles, strength, travel: [0, 8, 0]})
}
const calm = p => {
 sparks(p, 0, 0)
 quiet(p, 'spark_soul')
 slots.forEach((_, i) => quiet(p, 'spray_' + i))
}

// Where the snowballs come to rest, with the quarter turns they roll on the way, and the height of the falling coat.
const rest = [[25, -9.5, 2], [17, 28, 3], [-27, 18, 3], [-11.5, -24.5, 2]]
const sink = [[0, 0], [.2, 1.2], [.3, 1.15], [.4, 1.09], [.45, 1.7], [.5, 2.46], [.55, 2.62], [.6, 1.88], [.65, .17], [.7, -2.05], [.75, -3.97], [.8, -4.42], [.85, -5.06], [.9, -5.96], [.95, -7.19], [1, -8.32], [1.05, -9], [1.1, -9.5], [1.15, -10.11], [1.2, -11.12], [1.25, -12.8], [1.3, -15.44], [1.35, -19.28], [1.4, -18.62], [1.45, -17.43], [1.5, -16.54], [1.55, -17.47], [1.6, -18.7], [1.7, -19.38], [1.9, -19.52], [2.4, -19.51]]

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'kindle', length: 4, gesture: true}, {key: 'volley', length: 2.6, trigger: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', .7 * wave(u, .1), 1.6 + 1.6 * wave(u), .5 * wave(u, .3))
  p.turn('heart', 2.5 * wave(u, .2), 6 * wave(u, .12), 2.5 * wave(u, .32))
  for (const s of sides) p.turn('antler_' + side(s), 1.2 * wave(u, .34), 0, s * .8 * wave(u, .3))
  flow(p, u)
  p.turn('arm', 5 * wave(u, .3), 0, 2 * wave(u, .4))
  hang(p, 7 * wave(u, .42), 5 * wave(u, .55))
  circle(p, u, {y: 1.6 + 1.5 * wave(u, .12)})
  eyes(p, 1 - .92 * max(bump(u, .3, .03), bump(u, .72, .03), bump(u, .79, .026)))
  calm(p)
 },
 drift(p, u) {
  p.move('heart', .6 * wave(u, .2), 2.6 + 1.5 * wave(u), -1 + .6 * wave(u, .25))
  p.turn('heart', -15 + 2.5 * wave(u, .2), 2 * wave(u, .1), 3 * wave(u, .25))
  for (const s of sides) p.turn('antler_' + side(s), 1.5 * wave(u, .32), 0, s * wave(u, .3))
  flow(p, u, {wind: 1, sway: 1.15})
  p.turn('arm', 20 + 5 * wave(u, .3), 0, 3 * wave(u, .4))
  hang(p, -13 + 7 * wave(u, .42), 4 * wave(u, .5))
  circle(p, u, {y: 1.6 + 1.3 * wave(u, .12), z: 2})
  eyes(p, 1 - .9 * bump(u, .62, .055))
  calm(p)
 },
 kindle(p, u) {
  const t = 4 * u, rest = hold(u, 0, .12, .84, 1), dip = hold(t, 0, .3, .35, .75)
  const k = track(t, [[.4, 0], [1.15, 1.06], [1.45, 1], [2.75, 1], [3.55, 0]])
  const glow = track(t, [[1, 0], [1.4, 1], [1.65, .75], [1.95, 1.1], [2.2, .8], [2.5, 1.15], [2.8, .7], [3.35, 0]])
  p.move('heart', 0, -.8 * dip + 4 * k + .7 * rest * wave(u, 0, 2), .6 * k)
  p.turn('heart', -6 * dip + 7 * k + glow, 5 * dip - 12 * k, 2 * dip - 5 * k)
  p.grow('ruff', 1 + .05 * glow, 1 + .05 * glow, 1)
  flow(p, u, {wind: .3 * rest, sway: rest, cycles: 2, flare: .9 * k + .3 * glow})
  p.move('arm', 2.5 * k, -k, -2 * k)
  p.turn('arm', -8 * dip + 60 * k, 0, 20 * k)
  hang(p, -10 * hold(t, .4, .8, .9, 1.2) + 13 * swing(t, 1, .9, 1) * (1 - ramp(t, 3, 3.8)) + 9 * swing(t, 3.1, 1.1, 1.6) * (1 - ramp(t, 3.6, 4)), 6 * swing(t, 1.1, .7, .8) * (1 - ramp(t, 3.2, 4)), 1.3 * k)
  p.grow('glass', 1 + .3 * glow, 1 + .04 * glow)
  const up = track(t, [[.1, 0], [.95, 1], [2.9, 1], [3.9, 0]])
  circle(p, u + ramp(t, .5, 3.6), {y: 6.5 * up, radius: 4.5 * up, tilt: 1 - .5 * up})
  eyes(p, 1 - .85 * bump(t, .3, .14) + .1 * glow, 1 + .05 * glow)
  calm(p)
  sparks(p, u, hold(t, .95, 1.25, 2.7, 3.2), 9)
 },
 volley(p, u) {
  const t = 2.6 * u, shots = [[1, .65, 47], [2, .9, -47], [0, 1.15, 15], [3, 1.4, -16]]
  const lean = track(t, [[0, 0], [.52, 15], [.68, -10], [.78, 4], [.93, -9], [1.03, 4], [1.18, -9], [1.28, 5], [1.45, -14], [1.65, -13], [2.15, 3], [2.6, 0]])
  const twist = track(t, [[0, 0], [.5, -17], [.7, 15], [.95, -14], [1.2, 14], [1.45, -15], [1.65, -14], [2.2, 3], [2.6, 0]])
  const sleeve = track(t, [[0, 0], [.5, -20], [.67, 44], [.82, 14], [.92, 34], [1.05, 0], [1.17, 44], [1.3, 18], [1.42, 42], [1.65, 36], [2.15, -6], [2.6, 0]])
  const lag = track(t, [[0, 0], [.6, -14], [.78, 16], [1.55, 9], [1.8, 14], [2.25, -4], [2.6, 0]]), rest = hold(u, 0, .15, .8, 1)
  p.move('heart', 0, .1 * lean, .22 * lean)
  p.turn('heart', lean, twist, -.25 * twist)
  p.turn('peak', -.5 * lag)
  p.turn('peak_tip', -1.3 * lag)
  p.turn('cape', -.35 * lean)
  p.turn('cape_back', -8 * rest - .5 * max(0, lag))
  p.turn('cape_tail', -.9 * lag)
  for (const s of sides) p.turn('flap_' + side(s), -.4 * lag, 0, s * 9 * rest)
  p.turn('wick', -.4 * lag, 0, .2 * twist)
  p.turn('wick_1', -.7 * lag, 0, .4 * twist)
  p.turn('wick_2', -lag, 0, .5 * twist)
  p.move('arm', 2.4 * rest, -.02 * max(0, sleeve), -.04 * max(0, sleeve))
  p.turn('arm', sleeve, 0, 20 * rest)
  hang(p, track(t, [[0, 0], [.6, -14], [.8, 22], [1.02, -4], [1.25, 22], [1.65, 12], [2.05, -12], [2.35, 5], [2.6, 0]]), 5 * rest * wave(t, .1, 1.6))
  eyes(p, 1 - .4 * hold(t, .2, .5, 1.6, 2))
  calm(p)
  shots.forEach(([i, at, goal], order) => {
   // Slots, waiting places and flights are polar, so no ball ever crosses the coat.
   const from = start + i * 90, gather = track(t, [[0, 0], [.48, 1]]), pull = hold(t, at - .24, at - .06, at - .05, at)
   const flown = max(0, t - at) / .3, f = min(1, flown), home = ramp(t, at + .4, 2.1 + order * .05)
   const turn = ((goal - from) % 360 + 540) % 360 - 180
   const [x, y, z] = orbit(from + turn * gather, {y: ring.y - gather, radius: ring.radius + 3.5 * gather, pitch: ring.pitch * (1 - gather), roll: ring.roll * (1 - gather)})
   const at0 = [x * (1 - .7 * f), y + 1.2 * pull + 2.5 * sin(PI * f) - 3 * f, z + 4.5 * pull - 54 * f]
   if (home) {
    const away = Math.atan2(at0[0], -at0[2]) * 180 / PI, near = orbit(from), a = (away + (((from - away) % 360 + 540) % 360 - 180) * home) * PI / 180
    const far = Math.hypot(at0[0], at0[2]) * (1 - home) + Math.hypot(near[0], near[2]) * home
    place(p, i, home < 1 ? [far * sin(a), at0[1] + (near[1] - at0[1]) * home, -far * cos(a)] : near)
   } else place(p, i, at0)
   const grown = t - 2.12 - order * .05, size = flown > 1.1 ? track(grown, [[0, 0], [.2, 1.16], [.32, 1]]) : flown > .95 ? 1.4 : 1
   p.grow('snowball_' + i, size * (1 + .06 * pull), size * (1 + .06 * pull), size * (1 - .15 * pull + .25 * hold(flown, 0, .2, .7, .95)))
   if (flown > .95 && t < at + .5 || grown > 0 && grown < .12) plume(p, 'spray_' + i, 0, {cycles: 1, strength: 1, travel: [0, 0, 0]})
  })
 },
 hit(p, u) {
  const beat = values => { const at = u * 8, i = min(7, Math.floor(at)); return values[i] + (values[i + 1] - values[i]) * (at - i) }
  const k = beat([0, .72, 1, .7, .28, -.08, -.16, -.07, 0]), late = beat([0, .2, .75, 1, .7, .25, -.1, -.1, 0])
  p.move('heart', 0, 1.5 * k, 5 * k)
  p.turn('heart', 17 * k, -7 * k, 6 * k)
  p.grow('ruff', 1 + .13 * k, 1 + .13 * k, 1 + .1 * k)
  p.turn('peak', -14 * late)
  p.turn('peak_tip', -26 * late)
  for (const s of sides) p.turn('antler_' + side(s), -5 * late, 0, -s * 3 * late)
  p.turn('cape', -5 * k)
  p.turn('cape_back', -14 * late)
  p.turn('cape_tail', -18 * late)
  for (const s of sides) p.turn('flap_' + side(s), 0, 0, s * 16 * late)
  p.turn('wick', 7 * late)
  p.turn('wick_1', 10 * late)
  p.turn('wick_2', 14 * late)
  p.turn('arm', 26 * k, -10 * k)
  hang(p, 24 * late, -9 * late)
  eyes(p, 1 - .8 * max(0, k))
  slots.forEach(([x, y, z], i) => {
   const out = i % 2 ? k : .5 * (k + late), far = 1 + .5 * out
   place(p, i, [x * far, y + (i % 2 ? 4 : -2.5) * out, z * far + 2 * out])
  })
  calm(p)
 },
 death(p, u) {
  const t = 2.4 * u, leave = ramp(t, .35, 1.35), fold = ramp(t, .55, 1.3), limp = ramp(t, 1.2, 1.9)
  const thud = 5 * bump(t, 1.5, .14) + 1.5 * bump(t, 1.74, .1)
  // The coat sinks to its hem, tips over backwards and comes to rest on its back. The heights keep it on the floor.
  p.move('heart', -8 * leave, track(t, sink, v => v), 9 * leave)
  p.turn('heart', -5 * hold(t, 0, .18, .3, .6) + 98 * drop((t - .5) / .86) - thud, 60 * ramp(t, .35, 1.4), 4 * hold(t, .1, .3, .4, .7))
  const puffed = .1 * hold(t, 0, .15, .2, .4) + .06 * bump(t, 1.42, .16) - .03 * limp
  p.grow('ruff', 1 + puffed, 1 + puffed, 1)
  p.turn('peak', -80 * fold + thud)
  p.turn('peak_tip', -60 * fold + thud)
  for (const s of sides) p.turn('antler_' + side(s), 4 * fold - .5 * thud, 0, s * .6 * thud)
  p.turn('cape', -20 * limp)
  p.turn('cape_back', 24 * hold(t, .4, .75, .95, 1.4) + 12 * limp)
  p.turn('cape_tail', 50 * hold(t, .4, .75, .95, 1.4) + 22 * limp)
  for (const s of sides) p.turn('flap_' + side(s), -14 * limp, 0, s * (14 * hold(t, .4, .7, .9, 1.4) + 12 * limp))
  // The spirit was the tail: it shrinks away and leaves an empty coat.
  const tail = 1 - .72 * ramp(t, .3, .95)
  p.grow('wick', 1 - .25 * ramp(t, .3, .95), tail, 1 - .25 * ramp(t, .3, .95))
  p.turn('wick_1', 9 * wave(t, 0, 2) * (1 - ramp(t, .2, .9)))
  p.move('arm', 2.5 * ramp(t, .4, .7))
  p.turn('arm', -72 * ramp(t, .45, 1.2) - 6 * bump(t, 1.5, .14), 0, 8 * limp)
  eyes(p, track(t, [[0, 1], [.1, 1.12], [.25, .45], [.4, .75], [.7, 0]]))
  // The lantern slips out of the hand, lands on its base and rocks to a stop.
  const rock = 9 * swing(t, .42, 2.6, 3.4) * (1 - ramp(t, 1.3, 1.8))
  p.move('lantern', 0, -2 * drop((t - .28) / .16) + 3.4 * abs(sin(rock * PI / 180)))
  p.turn('lantern', .4 * rock, 0, rock)
  const flame = track(t, [[0, 1], [.1, 1.24], [.2, .7], [.32, 1.12], [.46, .5], [.58, .72], [.8, .34]])
  p.grow('glass', flame, 1, flame)
  calm(p)
  sparks(p, u, hold(t, 0, .05, .1, .15))
  plume(p, 'spark_soul', u, {cycles: 5, strength: hold(t, .2, .3, 1, 1.2), travel: [0, 14, 0]})
  rest.forEach(([x, z, turns], i) => {
   const [x0, y0, z0] = slots[i], [dx, dz] = [x - x0, z - z0], begin = .3 + [.05, .0, .1, .16][i], v = t - begin
   const roll = 1 - (1 - max(0, min(1, v / 1.45))) ** 2, a = turns * PI / 2 * roll, c = abs(cos(a)), b = abs(sin(a))
   const hop = v < .36 ? (y0 - 3) * (1 - drop(v / .36)) : 4.5 * bump(v, .48, .12) + 1.2 * bump(v, .67, .07)
   p.move('snowball_' + i, dx * roll, max(3 * c + 2 * b, 2 * c + 3 * b) + hop - y0, dz * roll)
   p.turn('snowball_' + i, -90 * turns * roll, Math.atan2(-dx, -dz) * 180 / PI * ramp(v, 0, .36))
  })
 }
}
