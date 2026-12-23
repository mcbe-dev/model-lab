import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../tones.mjs'
import {breath, smooth, hold, strike, knots, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'

const {sin, cos, abs, min, max, floor, round, hypot, atan2, asin, sign, PI} = Math
const clamp = (v, a = 0, b = 1) => max(a, min(b, v))
const pick = (ramp, level) => ramp[clamp(round(level), 0, ramp.length - 1)]
const grain = (a, b, c = 0) => {
 const n = sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
 return n - floor(n)
}
const light = hex => [1, 3, 5].reduce((sum, i, k) => sum + parseInt(hex.slice(i, i + 2), 16) * [.3, .59, .11][k], 0)
// The ramps that shine in the dark, from dim to bright.
const shine = name => Object.values(ramps[name]).filter(v => typeof v === 'string').sort((a, b) => light(a) - light(b))
const spark = shine('bolt'), glow = shine('glow')

const cloud = ['67628f', '7a76a3', '8f8cb5', 'a5a3c6', 'babad6', 'cdcfe4', 'dee1ef', 'ebeff7', 'f6f9fd', 'ffffff']
const horn = ['4a2a0e', '754a12', 'a87018', 'd09524', 'eeb93a', 'ffd964', 'fff0a8']
const pelt = ['0c0e19', '161a2c', '232944', '333c5f', '47537d', '61719f', '8493bf']
const cream = ['8d7762', 'b49b7e', 'd4c09f', 'e9dabd', 'f7edd8', 'fffaf0']
const navy = ['0e1733', '17244c', '213468', '2f4888', '4663aa']
const brass = ['6b4110', 'a06a16', 'd0982a', 'f2c14a', 'ffe28a']

// Every tuft of wool that is built, so that its coat knows where the tuft is lit and where its lower rim lies.
const tufts = []

// The lightning on the flank, drawn on the one large puff that carries it: [z, y, half width] from the shoulder
// to the hip. Everything outside its narrow rim stays clean wool.
const stroke = [[-3.6, 31, 1.5], [4, 24.6, 1.45], [5.4, 29, 1.25], [13.2, 21.9, .5]]
function lightning(z, y) {
 let edge = 99, core = 9
 for (let i = 1; i < stroke.length; i++) {
  const [a, b] = [stroke[i - 1], stroke[i]], dz = b[0] - a[0], dy = b[1] - a[1]
  const t = clamp(((z - a[0]) * dz + (y - a[1]) * dy) / (dz * dz + dy * dy))
  const away = hypot(z - a[0] - dz * t, y - a[1] - dy * t), width = a[2] + (b[2] - a[2]) * t
  if (away - width < edge) [edge, core] = [away - width, away / width]
 }
 return [edge, core]
}

// One curl of wool: lit along its upper arc, dark where it rolls under.
const curl = ['.hhh.', 'hHHhs', 'hHmms', '.mss.']
const depth = {'.': -1.1, h: .5, H: 1, m: -.2, s: -.9}
function curls(u, v, n) {
 const row = floor(v / 4), at = floor(u + (row % 2 ? 2.5 : 0) + n * 1.7)
 return depth[curl[floor(v) - row * 4][(at % 5 + 5) % 5]]
}

const bolt = ['..WY.', '.WY..', 'WYYO.', '.WYYO', '..YO.', '.YO..', '.O...']
const eyes = ['.ggg....ggg.', 'grrrg..grrrg', 'rYYYrggrYYYr', 'rYWWYrrYWWYr', 'rYKKYrrYKKYr', 'rrYYYrrYYYrr', 'grrrrggrrrrg']
const temple = ['', 'rr', 'YrR', 'YYr', 'YYr', 'rr', 'g']
const inks = {g: pelt[4], r: '04050a', R: pelt[1], Y: glow.at(-2), W: glow.at(-1), K: '0a0c16'}

function hide(f, lift = 0) {
 const fall = f.y / max(1, f.H - 1), strand = grain(f.x * 3 + f.side, floor((f.y + (f.x % 2) * 2) / 3))
 let level = 2.3 + lift - 1.1 * fall + (strand - .5) * 1.7
 if (f.side === 4) level = 3.5 + lift + (strand - .5) * 1.8
 if (f.side === 5) level = .7 + strand * 1.5
 if (f.y === 0 && f.side < 4) level += 1.2
 return pick(pelt, level)
}

const coats = {
 tuft: Object.assign((f, args) => {
  const {x, y, z, w, h, d, roll, marked} = tufts[Number([].concat(args)[0])], [wx, wy, wz] = f.at
  const dx = wx - x, dy = wy - y, dz = wz - z, turn = roll * PI / 180, co = cos(turn), si = sin(turn)
  const across = dx * co + dy * si, rise = clamp(dy / (abs(si) * w / 2 + abs(co) * h / 2), -1, 1), flat = abs(roll) < 20
  let [u, v] = [dx, -dy]
  if (f.side > 3) [u, v] = flat ? [dx, dz] : [dz, roll < 0 ? across : -across]
  else if (f.side % 2 === 0) [u, v] = flat ? [dz, -dy] : [dz, dx * si - dy * co]
  // The wool fades evenly from the white back to the violet belly, and each puff adds only a little of its own.
  let level = 5.7 + 1.1 * rise + .85 * curls(u + 40, v + 40, x + z) + 2.5 * (wy - 26) / 14 + (grain(floor(u), floor(v), x) - .5) * .9
  if (rise < -.7) level -= .7
  const brim = (abs(across) > w / 2 - 1.1) + (abs(dz) > d / 2 - 1.1)
  if (f.side === 4) level -= .7 + 1.1 * brim
  else if (brim > 1) level -= .8
  if (f.side === 5 && flat) level = 1 + grain(f.x, f.y) * 1.6
  if (marked && f.side % 2 === 0 && f.side < 4 && abs(wx) > abs(x)) {
   const [edge, core] = lightning(wz, wy)
   if (edge < 0) return core < .62 ? glow.at(-1) : spark.at(-2)
   if (edge < .85) return spark[0]
  }
  return pick(cloud, level)
 }, {world: true}),
 horn(f, args) {
  const i = Number([].concat(args)[0]), at = f.x + i * 2, inward = f.y / max(1, f.H - 1)
  let level = f.side === 4 ? 5 : f.side === 5 ? 1.2 : 5.3 - 3.5 * inward
  if (f.side === 0 || f.side === 2) return pick(horn, 3 - 2 * inward)
  if (at % 3 === 0) level -= 2.3
  else if (at % 3 === 1) level += .5
  if (i > 9) level += .4 + .5 * (i - 9)
  return pick(horn, level + (grain(f.x, f.y, i) - .5) * .7)
 },
 hollow: f => pick(horn, .4 + (f.side === 4 ? .5 : 0) + ((f.x + f.y) % 3 === 0 ? .8 : 0)),
 hide: (f, args) => hide(f, Number([].concat(args ?? 0)[0]) || 0),
 face: Object.assign(f => {
  const row = floor(36 - f.at[1]), front = floor(6 - f.at[0]), back = floor(f.at[2] + 26)
  const mark = f.side === 1 ? eyes[row]?.[front] : f.side % 2 === 0 && f.side < 4 ? temple[row]?.[back] : undefined
  return inks[mark] ?? hide(f)
 }, {world: true}),
 muzzle: Object.assign(f => {
  const back = floor(f.at[2] + 33.5)
  const mouth = f.side === 1 ? [, , , '...rr...', 'r..rr..r', '.rrrrrr.'][f.y]?.[f.x] === 'r'
   : f.side % 2 === 0 && f.side < 4 && (f.y === 5 && back < 5 || f.y === 4 && back === 5)
  return mouth ? '04050a' : hide(f, f.y > 5 ? 1.5 : f.side === 4 ? 1.4 : 1.1)
 }, {world: true}),
 nose(f) {
  if (f.side === 1) return ['.hhhh.', 'k.hh.k', 'kk..kk'][f.y]?.[f.x] === 'k' ? '05060c' : pick(pelt, 5 - f.y + (['.hhhh.', 'k.hh.k'][f.y]?.[f.x] === 'h' ? .8 : 0))
  return pick(pelt, f.side === 4 ? 5 - f.y % 2 : 3.6 - f.y * .6)
 },
 ear(f) {
  if (f.side === 5) return pick(pelt, 1.2 + grain(f.x, f.y) * 1.6)
  if (f.side === 1 && f.y > 0 && f.y < f.H - 1 && f.x > 0 && f.x < f.W - 1) return ['5d4c70', '78648a', '927c9d'][floor(grain(f.x, f.y) * 3)]
  return hide(f, .8)
 },
 band(f) {
  const last = f.H - 1
  if ((f.side < 4 && f.H <= 4 && f.y === floor(f.H / 2) && f.x % 3 === 1) || (f.H > 4 && f.x === floor(f.W / 2) && f.y % 3 === 1)) return brass[3]
  return pick(navy, 2 + (f.y === 0 ? 1.4 : f.y === last ? -1.2 : 0) + (f.side === 4 ? .8 : 0) + (grain(f.x, f.y, 2) - .5) * 1.1)
 },
 brass(f) {
  const rim = f.x === 0 || f.y === 0, under = f.x === f.W - 1 || f.y === f.H - 1
  return pick(brass, (rim ? 4 : under ? 1 : 2.6) + (grain(f.x, f.y, 5) - .5) * 1.1)
 },
 field: f => pick(navy, 1.2 + (f.x === 0 || f.y === 0 ? -1 : 0) + grain(f.x, f.y, 9) * 1.3),
 spark: f => f.side === 0 || f.side === 2 ? {W: spark.at(-1), Y: spark.at(-2), O: spark.at(-3) ?? spark[0]}[bolt[f.y]?.[f.x]] : undefined,
 sock(f) {
  const strand = grain(f.x * 5 + f.side, floor((f.y + f.x % 2) / 3))
  return pick(cream, 3.7 - 1.5 * f.y / max(1, f.H - 1) - (f.y < 2 ? 1.3 : 0) + (strand - .5) * 1.7 - (f.x === f.W - 1 ? .6 : 0))
 },
 hoof(f) {
  const tone = ['14121c', '211e2c', '322e41', '4a4560', '6a6484']
  return pick(tone, (f.side === 4 ? 3 : 2.6 - f.y) + (f.y === 0 ? .8 : 0) + (f.x === 1 ? .9 : 0) + (grain(f.x, f.y, 3) - .5) * .8)
 }
}

function build({bone, box, within}) {
 tufts.length = 0
 const tuft = (x, y, z, w, h, d, {marked = false, ...turn} = {}) => {
  tufts.push({x, y, z, w, h, d, roll: turn.roll ?? 0, marked})
  box('tuft:' + (tufts.length - 1), x, y, z, w, h, d, turn)
 }

 bone('heart', 0, 22, 3, null)
 // A narrow keel between the legs and a wide barrel above them, so that a thigh swings under the wool freely.
 tuft(0, 20.5, 4, 14, 9, 26)
 tuft(0, 27.5, 4, 23, 13, 26)
 tuft(0, 16.6, 3, 8, 5, 21)
 tuft(0, 18, -7, 8, 10, 6)

 // The thundercloud: puffs of different sizes, staggered from row to row, highest at the shoulders.
 bone('fleece', 0, 24, 4)
 const puff = (angle, z, out, w, h, d, crown = true) => {
  const middle = 26 - .06 * (z + 7), a = angle * PI / 180
  const lay = (reach, ...size) => tuft(reach * sin(a), middle + reach * cos(a), z, ...size, {roll: -angle})
  lay(out, w, h, d)
  if (crown) lay(out + h / 2, w - 4, 2, d - 4)
 }
 puff(0, -6, 11.3, 13, 9, 9)
 puff(0, 2, 8.9, 11, 8, 7)
 puff(0, 10.6, 10.6, 13, 8, 9)
 puff(0, 18.4, 7, 10, 8, 7)
 for (const s of sides) {
  puff(s * 46, -3, 11, 10, 7, 9)
  puff(s * 46, 6.2, 10.2, 9, 7, 8, false)
  puff(s * 46, 14.4, 9.8, 10, 7, 8)
  // The shoulder, the great puff with the lightning, and the rump.
  tuft(s * 12.6, 26.5, -7.2, 4, 10, 5)
  tuft(s * 14.4, 26.5, -7.2, 2, 6, 3)
  tuft(s * 13, 27, 4.8, 4, 13, 20)
  tuft(s * 15, 26.5, 4.5, 2, 12, 18, {marked: true})
  tuft(s * 12, 27, 18.6, 4, 10, 8)
  tuft(s * 13.8, 27, 18.6, 2, 6, 5)
  tuft(s * 5, 25.5, 21, 9, 12, 5)
 }

 bone('tail', 0, 30, 24.5, 'fleece')
 tuft(0, 27.5, 26, 7, 9, 5, {pitch: 14})
 tuft(0, 22.5, 26.5, 5, 4, 4, {pitch: 14})

 bone('neck', 0, 27, -9)
 tuft(0, 27.5, -13.5, 8, 11, 9)
 within([0, 25.2, -15], {pitch: 20}, () => {
  for (const y of [-7, 7]) box('band', 0, y, 0, 14, 3, 4)
  for (const s of sides) box('band', s * 6.5, 0, 0, 3, 11, 4)
  bone('badge', 0, -6.5, -2, 'neck')
  within([0, -9, -2.8], {roll: 45}, () => {
   box('brass', 0, 0, 0, 8, 8, 2)
   box('field', 0, 0, -1, 6, 6, 1)
  })
  box('spark', 0, -9, -4.8, 0, 7, 5, {yaw: 90})
 })

 bone('head', 0, 29.5, -15, 'neck')
 box('face', 0, 30, -21, 12, 12, 10)
 box('muzzle', 0, 26, -29.5, 8, 7, 8)
 box('hide:1.9', 0, 29.2, -28, 6, 3, 7, {pitch: -12})
 box('nose', 0, 27.8, -33.4, 6, 3, 2)
 box('hide:.8', 0, 22.3, -28.3, 5, 2, 6)
 for (const s of sides) {
  box('hide:2.2', s * 3.5, 34.6, -26.2, 6, 2, 2, {roll: s * 14})
  box('hide:1.1', s * 5.6, 27, -22.2, 3, 5, 6)
 }
 tuft(0, 38.6, -20, 8, 6, 9)
 tuft(0, 37.4, -25.6, 7, 4, 4, {pitch: -10})
 tuft(0, 41.6, -19, 5, 2, 5)
 for (const s of sides) within([s * 4.5, 38.5, -20], {yaw: -s * 30}, () => {
  const path = Array.from({length: 11}, (_, i) => {
   const a = (140 - 36 * i) * PI / 180, r = 9.4 * .4 ** (i / 10)
   return [7.2 + r * cos(a), -6 + r * sin(a), -.35 * i]
  })
  const [x, y, z] = path.at(-1)
  path.push([x + 3.8, y + .8, z - 2.2], [x + 8, y + 1.8, z - 3.9], [x + 11.6, y + 3.8, z - 4.8], [x + 13.6, y + 6.2, z - 5])
  for (const [i, thick] of [8, 7, 7, 6, 6, 5, 5, 4, 4, 4, 3, 3, 2, 1].entries()) {
   const [a, b] = [path[i], path[i + 1]], step = b.map((v, k) => v - a[k]), chord = hypot(...step)
   const long = i > 9 ? round(chord + 1) : max(2, round(chord * (1 + thick / 2 / (9.4 * .4 ** (i / 10)))))
   box('horn:' + i, s * (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, long, thick, thick, {
    yaw: s * asin(-step[2] / chord) * 180 / PI, roll: s * atan2(step[1], step[0]) * 180 / PI
   })
  }
  box('hollow', s * 7.2, -6, -.6, 6, 6, 4, {roll: s * 20})
 })
 for (const s of sides) {
  bone('ear_' + side(s), s * 6.5, 25.8, -21.5, 'head')
  box('ear', s * 11, 24.8, -22.5, 7, 4, 2, {roll: -s * 8})
  box('hide:1.4', s * 7.4, 25.4, -22.4, 3, 3, 3)
 }

 for (const s of sides) for (const [end, hip, knee, ankle] of [['front', -6, [9.5, -8.3], -6.5], ['rear', 12, [10, 15.5], 13]]) {
  const x = s * 8.5, name = end + '_' + side(s), rear = end === 'rear'
  bone('leg_' + name, x, 17, hip)
  tuft(s * 7.6, 15, rear ? 12.6 : -6.5, 8, 9, rear ? 10 : 9)
  bone('shin_' + name, x, ...knee, 'leg_' + name)
  box('sock', x, (knee[0] + 4) / 2 + .2, (knee[1] + ankle) / 2, 5, 8, 5, {pitch: atan2(knee[1] - ankle, knee[0] - 4) * 180 / PI})
  bone('foot_' + name, x, 4, ankle, 'shin_' + name)
  box('sock', x, 4, ankle, 5, 3, 5)
  for (const t of sides) box('hoof', x + t * 1.8, 1.5, ankle - .8, 3, 3, 7)
 }

 for (const [i, z] of [-6, -1, 4, 8, 12, 16].entries()) {
  const x = i % 2 ? -5 : 5
  bone('fx_spark_' + i, x, 28, z)
  box('spark', x, 28, z, 0, 7, 5)
 }
 for (const s of sides) {
  bone('fx_clash_' + side(s), s * 3, 32, -21, 'head')
  box('spark', s * 3, 32, -21, 0, 7, 5, {yaw: 90})
 }
}

const legs = quadruped({beat: 'walk'})
const gait = {reach: 10, duty: .68, lift: 2.6, peel: 22, curl: 16, toe: 9}
const pace = 1.7
const swing = (u, at = 0, cycles = 1) => cos(2 * PI * cycles * (u - at))
const every = /^(?!fx_)/

// Sparks jump out of the wool, one after another, and rest inside the body otherwise.
function sparks(p, u = -1, starts = []) {
 for (let i = 0; i < 6; i++) {
  const s = i % 2 ? -1 : 1, t = starts.map(at => (u - at - i * .035) / .13).find(v => v > 0 && v < 1)
  if (t === undefined) {
   p.grow('fx_spark_' + i, 0)
   continue
  }
  p.grow('fx_spark_' + i, .5 + 1.5 * sin(PI * t))
  p.move('fx_spark_' + i, s * (5 + 14 * t), 6 + 13 * sin(PI * t * .7), (i - 2.5) * 1.6 * t)
  p.turn('fx_spark_' + i, 40 * t * (i % 3 - 1), i % 4 < 2 ? 80 : 0, -s * 50 * t)
 }
}
function clash(p, u = -1, at = 0) {
 const t = (u - at) / .12
 for (const s of sides) {
  const name = 'fx_clash_' + side(s)
  if (t <= 0 || t >= 1) p.grow(name, 0)
  else {
   p.grow(name, .5 + 1.2 * sin(PI * t))
   p.move(name, s * (3 + 11 * t), 3 + 7 * t, -10 - 4 * t)
   p.turn(name, 0, 0, -s * 60 * t)
  }
 }
}
const ears = (p, up, back = 0) => {
 for (const s of sides) p.turn('ear_' + side(s), 0, -s * back, s * up)
}

const ram = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: pace, loop: true, ...paced(pace, gait)},
  {key: 'crackle', length: 2.6, gesture: true, step: .05}, {key: 'charge', length: 2.1, trigger: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  const air = breath(2 * u), glance = hold(u, .3, .38, .56, .66), flick = strike(u, .46, .035) + .7 * strike(u, .53, .035)
  p.move('heart', 0, -.35 * air)
  p.grow('fleece', 1 + .014 * air)
  p.turn('neck', -1.5 * air, 4 * glance)
  p.turn('head', 1.2 * air + 2 * glance, 7 * glance, 3 * glance)
  p.turn('ear_left', 0, 0, 24 * flick)
  p.turn('ear_right', 0, 0, -5 * glance)
  p.turn('badge', 1.5 * air)
  p.turn('tail', 3 * air, 15 * hold(u, .7, .75, .86, .92) * sin(2 * PI * 12 * (u - .7)))
  sparks(p)
  clash(p)
  stand(p, legs)
 },
 walk(p, u) {
  const over = swing(u, .46)
  p.move('heart', 1.2 * over, -.7 - .6 * swing(u, .05, 4))
  p.turn('heart', -1.6 * swing(u, .3, 2), 1.8 * swing(u, .2), -2.5 * over)
  p.move('fleece', 0, .5 * swing(u, .17, 4))
  p.turn('fleece', .6 * swing(u, .4, 2), 0, -1.1 * swing(u, .54))
  p.turn('neck', -2 - 4.5 * swing(u, .33, 2), -1.2 * swing(u, .2))
  p.turn('head', 1 - 3 * swing(u, .4, 2), 0, 1.4 * over)
  p.turn('badge', 5 * swing(u, .45, 2), 0, 2 * swing(u, .56))
  p.turn('tail', 4 * swing(u, .4, 2), 10 * swing(u, .3))
  ears(p, 7 * swing(u, .47, 2) - 2)
  sparks(p)
  clash(p)
  walk(p, u, legs, gait)
 },
 crackle(p, u) {
  const crouch = hold(u, .02, .14, .2, .28), full = hold(u, .2, .29, .66, .86), shake = hold(u, .29, .38, .58, .74)
  const buzz = late => sin(2 * PI * 15 * (u - late)) * shake
  p.move('heart', 0, -1.8 * crouch + .5 * full - .8 * strike(u, .84, .1))
  p.turn('heart', -2 * crouch + 2 * full, 0, 2 * buzz(0))
  p.grow('fleece', 1 - .04 * crouch + .1 * full + .04 * strike(u, .3, .07) + .012 * buzz(.02))
  p.turn('fleece', 0, 0, 2.5 * buzz(.012))
  p.turn('neck', -9 * crouch + 5 * full, 0, 2 * buzz(.02))
  p.move('neck', 0, 0, -1.2 * full)
  p.turn('head', -5 * crouch + 5 * full, 3 * buzz(.03), 5 * buzz(.026))
  p.turn('badge', -4 * full, 0, 9 * buzz(.04))
  p.turn('tail', 5 * full, 8 * buzz(.05))
  ears(p, -10 * crouch + 20 * full + 9 * buzz(.04))
  sparks(p, u, [.24, .4, .54, .68])
  clash(p)
  stand(p, legs)
 },
 charge(p, u) {
  const paw = hold(u, .02, .07, .24, .31), low = hold(u, .16, .36, .5, .6), wind = hold(u, .24, .38, .41, .47), blow = strike(u, .57, .06)
  p.move('heart', 1 * paw, -.8 * paw - 1.6 * wind - .6 * hold(u, .44, .5, .54, .66) - .7 * strike(u, .72, .1),
   knots(u, [[0, 0], [.2, 1], [.38, 4], [.42, 4], [.52, -13], [.56, -13.5], [.64, -8.5], [.74, -7.5], [.9, -1.5], [1, 0]]))
  p.turn('heart', -2 * low - 3 * wind + 4 * blow, 0, -1.6 * paw)
  p.turn('neck', -13 * low + 7 * blow)
  p.turn('head', -14 * low + 12 * blow, 0, 3 * strike(u, .68, .08))
  p.move('fleece', 0, 0, 1.2 * hold(u, .43, .48, .52, .55) - 1.6 * strike(u, .57, .06))
  p.turn('badge', -16 * hold(u, .44, .5, .53, .57) + 12 * strike(u, .61, .07))
  p.turn('tail', 9 * hold(u, .42, .5, .56, .74), 8 * paw * sin(2 * PI * 9 * u))
  ears(p, 6 * paw - 6 * low, 22 * hold(u, .3, .4, .54, .7))
  sparks(p, u, [.55])
  clash(p, u, .53)
  for (const {s, end, chain, bend} of legs) {
   const front = end === 'front', [go, home] = front ? [.42, s > 0 ? .66 : .76] : [.46, s > 0 ? .72 : .83]
   const leap = clamp((u - go) / .1), back = clamp((u - home) / .12)
   const spot = {y: 3.2 * sin(PI * leap) + 2.4 * sin(PI * back), z: -11 * (smooth(leap) - smooth(back)), pitch: -16 * sin(PI * leap) - 10 * sin(PI * back)}
   if (front && s < 0 && u < .32) {
    spot.y = knots(u, [[0, 0], [.03, 0], [.065, 3.4], [.09, .6], [.14, .6], [.17, 3.4], [.195, .6], [.245, .6], [.28, 2.2], [.315, 0]])
    spot.z = knots(u, [[0, 0], [.03, 0], [.08, -3.5], [.14, 3.5], [.185, -3.5], [.245, 3.5], [.315, 0]])
    spot.pitch = -26 * hold(u, .04, .09, .24, .31)
   }
   place(p, chain, {bend, ...spot})
  }
 },
 hit(p, u) {
  const k = knots(u, [[0, 0], [.22, 1], [.55, -.22], [.8, .06], [1, 0]]), late = knots(u, [[0, 0], [.34, 1], [.68, -.25], [1, 0]])
  p.move('heart', 0, -1.1 * abs(k), 2.4 * k)
  p.turn('heart', 3 * k, 0, 2.5 * k)
  p.grow('fleece', 1 - .035 * k + .02 * late)
  p.turn('neck', 7 * k, 3 * k)
  p.turn('head', 6 * late, 4 * late, 4 * k)
  p.turn('badge', -12 * late)
  p.turn('tail', 14 * late)
  ears(p, -14 * late, 10 * k)
  sparks(p)
  clash(p)
  stand(p, legs)
 },
 death(p, u) {
  const kneel = smooth(u / .2), tip = smooth((u - .27) / .32) ** 1.35, rest = smooth((u - .5) / .25), fold = kneel * (1 - .6 * tip)
  // The front knees give way first. The legs are solved for the kneeling body, and then all of it rolls over.
  p.move('heart', 0, -5 * fold, -1.5 * fold)
  p.turn('heart', -14 * fold)
  for (const {end, chain, bend} of legs) place(p, chain, end === 'front' ? {bend, z: 12 * fold, pitch: -30 * fold} : {bend, z: -1.5 * fold})
  p.turn('heart', 0, 0, -84 * tip)
  p.move('heart', 13 * tip)
  for (const end of ['front', 'rear']) {
   p.turn('leg_' + end + '_right', end === 'front' ? 8 * rest : -8 * rest, 0, 5 * rest)
   p.turn('leg_' + end + '_left', end === 'front' ? 14 * rest : -14 * rest)
  }
  p.turn('neck', 8 * strike(u, .12, .1) - 6 * kneel * (1 - tip), 0, 10 * tip)
  p.turn('head', -8 * kneel * (1 - tip) - 5 * rest, 0, 20 * tip)
  p.grow('fleece', 1 - .03 * strike(u, .6, .07))
  p.turn('tail', -8 * rest, 10 * tip)
  p.turn('badge', 0, 0, 10 * tip)
  ears(p, -8 * kneel + 5 * rest)
  sparks(p)
  clash(p)
  p.land(smooth(u / .08), every)
  p.move('heart', 0, 1.3 * strike(u, .67, .06))
 }
}

export default {
 id: 'thunder_ram',
 story: 'A ram grazed on a thunderhead and kept the weather. The quay charges its lamps by brushing the fleece.',
 role: 'Creature', health: 40, collision: {width: 1.8, height: 2.4}, yaw: .58, pitch: .2,
 egg: ['#cecde0', '#fcc01c'], build, coats, motion: ram
}
