import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import * as tones from '../tones.mjs'
import {smooth, hold, strike, breath, knots, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, level, paced} from '../gait.mjs'

const {sin, cos, PI, min, max, floor, round, abs, atan2, hypot, exp} = Math

// ---------------------------------------------------------------- texture
const HIDE = ['4a4638', '655f4d', '827a64', '9e957c', 'b8af95', 'cfc7ad', 'e3dcc6']
const SHELL = ['0f1829', '17243b', '203352', '2b456b', '3a5c88', '5379a6', '7ea3c8']
const BRASS = ['4f3210', '7c5019', 'a87426', 'cf9a34', 'ecc156', 'ffe49a']
const IRON = ['15181d', '21252c', '2f353e', '414953', '58626e', '7b8794']
const BONE = ['7f6c4b', 'a48e66', 'c2ac80', 'd9c79d', 'eadcb8', 'f6edd3']
const STONE = ['4c4f57', '666a72', '80858c', '9b9fa3', 'b5b7b6', 'cfcfc9']
const OIL = ['8a5208', 'b97708', 'dc9c14', 'edb92c', 'ffd54e', 'ffe98c']
const HORN = ['2e281e', '4a4030', '6b5c42', '8f7d58', 'b09c70', 'cdbb8e']
const INK = '14161c'

const TZ = 2 // the shell and the tower share this axis
const hash = (x, y = 0, z = 0) => { const n = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - floor(n) }
const pick = (ramp, v) => ramp[max(0, min(ramp.length - 1, round(v)))]
const facing = [0, .3, 0, -.2, .9, -1.4]
const bright = hex => [1, 3, 5].reduce((sum, i, k) => sum + parseInt(hex.slice(i, i + 2), 16) * [.3, .59, .11][k], 0)
// A tone of a light ramp by brightness, 0 to 1. These shine in the dark.
const lit = (name, k) => {
 const ramp = Object.values(tones.ramps[name]).filter(v => typeof v === 'string').sort((a, b) => bright(a) - bright(b))
 return ramp[round(k * (ramp.length - 1))]
}
const UP = 2 // the body stands this much higher than the coordinates below say, so that the legs have room
const world = paint => Object.assign((f, ...rest) => paint({...f, at: [f.at[0], f.at[1] - UP, f.at[2]]}, ...rest), {world: true})

// Pebbled skin. Kinds: leg (large plates in front), neck (folds across its length), belly (dark), or plain.
function skin({side: s, x, y, W, H}, kind) {
 const flank = s < 4, low = flank ? max(0, (y + .5) / H - .55) * 2.6 : 0
 let tone = 3.5 + facing[s] - low - (kind === 'belly' ? 1.6 : 0)
 if (kind === 'neck') {
  const along = s === 0 || s === 2 ? x : s === 1 || s === 3 ? y : y, fold = along % 3
  tone += (fold === 0 ? -1.5 : fold === 1 ? .7 : 0) + (hash(x, y, s) - .5) * .9
  return pick(HIDE, tone)
 }
 const big = kind === 'leg' && s === 1, w = big ? 4 : 3, h = 3
 const row = floor(y / h), at = x + (row % 2) * (w >> 1), col = floor(at / w), cx = at % w, cy = y % h
 tone += (hash(col, row, s + W) - .5) * 1.5 + (big ? .7 : 0)
 if (cy === h - 1) tone -= big ? 1.7 : 1
 else if (cx === w - 1) tone -= big ? 1.4 : .8
 else if (cx === 0 && cy === 0) tone += .8
 return pick(HIDE, tone)
}

// An old round eye under a heavy lid. The first column is the one next to the beak.
const EYE = ['LLLLLLL', 'LcccccL', 'ccdddcc', 'cdyyydc', 'dywppyd', 'dyoppod', 'mdooodm']
const BOLT = ['ggggggggg', 'gnnnyyyng', 'gnnyyynng', 'gnyyyyyng', 'gnnnyynng', 'gnnyynnng', 'ggggggggg']
const eyeTurn = 24, eyeSpot = [5.6, 21.2, -38]

const coats = {
 hide: (f, [kind]) => skin(f, kind),
 // The head: pebbles on the cheeks, broad plates on the crown, a dark mouth line that turns up into a smile.
 face: world(f => {
  const [x, y, z] = f.at
  if (f.side < 4) {
   if (y < 17 && z < -33) return INK
   if (y >= 17 && y < 18 && z >= -33 && z < -31 && f.side !== 1) return INK
   if (y >= 17 && y < 18 && z < -33) return pick(HIDE, 5 + (hash(x, z) - .5))
  }
  if (f.side === 4) {
   const seam = abs(x) < .6 || abs((z + 60) % 4) < 1
   return pick(HIDE, seam ? 3 : 5 + (hash(floor(x / 3), floor(z / 4)) - .5) * 1.4)
  }
  return skin(f)
 }),
 eye: world(f => {
  if (f.side !== 0 && f.side !== 2) return pick(HIDE, 1.4 + (f.side === 4 ? 1 : 0) + hash(f.x, f.y) * .8)
  const turn = eyeTurn * PI / 180, i = floor((f.at[2] - eyeSpot[2] + sin(turn)) / cos(turn) + 3.5), j = floor(eyeSpot[1] + 3.5 - f.at[1])
  const key = EYE[max(0, min(6, j))][max(0, min(6, i))]
  return {L: HIDE[5], c: HIDE[4], m: HIDE[2], d: '2b2318', p: '1b1208', w: lit('glow', 1), y: lit('glow', .8), o: lit('glow', .45)}[key]
 }),
 // The lid: soft folds along its length.
 lid: f => pick(HIDE, 4.6 + facing[f.side] * .6 - (f.side < 4 && f.y === f.H - 1 ? 1.8 : 0) + (hash(f.x, f.y, f.side) - .5) * 1.2),
 beak: f => pick(HORN, 3.2 + facing[f.side] + (hash(f.x, 3, f.side) - .5) * 1.4 - (f.side < 4 && f.y === f.H - 1 ? 1.6 : 0) + (f.y === 0 ? .8 : 0)),
 // One raised scute, or a row of them: a bright rim, growth rings and a pale areola.
 scute: world((f, [count = 1]) => {
  const {side: s, x, y, W, H, at} = f, n = +count
  if (s !== 4) return pick(SHELL, (y === 0 ? 3.2 : 1.2) + hash(x, y, s) * .8)
  const cell = floor(x * n / W), from = Math.ceil(cell * W / n), to = Math.ceil((cell + 1) * W / n) - 1
  if (cell > 0 && x === from) return SHELL[0]
  const left = x - from - (cell > 0 ? 1 : 0), k = min(left, to - x, y, H - 1 - y)
  const ring = [5, 2.1, 3.7, 2.7, 4.3][min(4, k)]
  return pick(SHELL, ring + (at[1] - 22) * .09 + (hash(x, y, round(at[0] + at[2])) - .5) * .9)
 }),
 seam: f => pick(SHELL, .4 + hash(f.x, f.y, f.side) * .9),
 // Marginal plates: brass tiles with a seam between them and one rivet each.
 marginal: ({side: s, x, y, W, H}) => {
  const n = max(1, round(W / 6)), cell = floor(x * n / W), from = Math.ceil(cell * W / n), to = Math.ceil((cell + 1) * W / n) - 1
  if (s === 0 || s === 2) return pick(BRASS, 2 + hash(x, y) - y)
  if (cell > 0 && x === from) return BRASS[0]
  let tone = 3 + facing[s] * .6 + (hash(x, y, s) - .5) * .9
  if (s === 1 || s === 3) tone += y === 0 ? 1.4 : y === H - 1 ? -1.5 : 0
  if (x === to) tone -= .8
  if (s === 1 && y === 1 && x === round((from + to) / 2)) tone = 5
  return pick(BRASS, tone)
 },
 plastron: world(f => {
  const [x, , z] = f.at, seam = f.side === 5 || f.side === 4 ? abs(x) < .6 || abs((z + 80) % 9) < 1 : abs((z + 80) % 6) < 1 && f.side % 2 === 0
  return pick(BONE, seam ? .6 : 3.3 + facing[f.side] * .5 - (f.y % 3 === 2 ? .8 : 0) + (hash(f.x, f.y, f.side) - .5) * 1.1)
 }),
 iron: ({side: s, x, y, W, H}) => {
  let tone = 2 + facing[s] + (hash(x, y, s + W) - .5) * 1
  if (s < 4) tone += (y === 0 ? 1.6 : 0) + (y === H - 1 ? -1 : 0) + (x === 0 || x === W - 1 ? .7 : 0)
  if (s < 4 && H > 2 && y === 1 && x % 4 === 2) tone = 5
  if (s < 4 && H > 3 && y === 2 && x % 4 === 2) tone = .5
  return pick(IRON, tone)
 },
 // The toe of a boot with three horn nails let into the iron.
 nails: ({side: s, x, y, W, H}) => {
  if (s === 1 && x % 4 !== 3 && (y > 0 || x % 4 === 1)) return pick(BONE, y === H - 1 ? 2 : 4.4 - (x % 4 === 2 ? 1 : 0))
  return pick(IRON, (s === 4 ? 3.4 : 1.6) + (hash(x, y, s) - .5) + (y === 0 && s < 4 ? 1 : 0))
 },
 masonry: world(f => {
  const [x, y, z] = f.at, around = atan2(x, TZ - z) * 11, course = floor((y - 27) / 2), across = around + 80 + (course % 2) * 2.5
  if (f.side === 4 && hypot(x, z - TZ) < 9.5) return pick(STONE, 1.4 + hash(floor(x), floor(z)))
  const joint = across % 5 < 1, bed = f.side < 4 && (y - 27) % 2 < 1
  return pick(STONE, joint ? .7 : 3.4 + facing[f.side] * .6 - (bed ? 1.1 : 0) + (hash(floor(across / 5), course) - .5) * 1.6 + (hash(f.x, f.y, f.side) - .5) * .7)
 }),
 oil: ({side: s, x, y, W, H}) => {
  let tone = 3 + facing[s] * .8 + (hash(x, y, s + H) - .5) * 1.1
  if (s > 3) {
   const k = min(x, y, W - 1 - x, H - 1 - y)
   tone += k === 0 ? -1.1 : k === 1 ? ((x + y) % 2 ? .8 : -.5) : 0
  } else if (H < 3) tone += x % 3 === 1 ? -1 : .4
  else tone += (y === 0 ? 1 : 0) - (y > H - 3 ? .9 : 0) + (x === floor(W / 2) ? -1.3 : x === floor(W / 2) + 1 ? 1 : 0)
  return pick(OIL, tone)
 },
 // The hat band: red webbing with a stitch in every third texel.
 band: ({side: s, x, y}) => pick(['5c1016', '7f1820', 'a5232b', 'c8323a', 'e0565a'], 2.6 + facing[s] * .6 + (x % 3 === 1 ? 1.1 : 0) + (hash(x, y, s) - .5) * .7),
 badge: ({side: s, x, y}) => s !== 1 ? pick(BRASS, 2 + hash(x, y)) : {g: BRASS[y === 0 ? 5 : y === 6 ? 2 : 4], n: SHELL[y < 3 ? 1 : 0], y: lit('bolt', .6)}[BOLT[y][x]],
 // Glass and railings are flat boxes with clear texels.
 pane: ({side: s, x, y, W, H}) => x === 0 || x === W - 1 || y === 0 || y === H - 1 ? pick(IRON, 1.4 + hash(x, y) * 1.4)
  : (x + y === 5 || x + y === 6 && y < 4 || x + y === 10) ? 'cfe6ee' : undefined,
 railing: ({x, y, W, H}) => y === 0 ? pick(BRASS, 3 + hash(x) * 1.2) : y === H - 1 || x % 2 === 0 ? pick(IRON, 1.6 + hash(x, y) * 1.4) : undefined,
 fresnel: ({side: s, x, y, W, H}) => {
  const k = min(x, y, W - 1 - x, H - 1 - y)
  return lit('glow', s === 1 ? [.35, .75, .55, 1][min(3, k)] : .3 + .3 * (y % 2))
 },
 louver: ({side: s, x, y, W, H}) => pick(BRASS, s > 3 ? 3 : (y % 2 ? 1.4 : 3.8) + (x === 0 || x === W - 1 ? .8 : 0) + (hash(x, y, s) - .5) * .8)
}

// ---------------------------------------------------------------- model
function build({bone, box, within, drum}) {
 // An octagon with a chamfer at each corner. Every plate is laid out as if it were the front one and then turned.
 const around = (turn, y, far, make) => within([0, y, TZ], {yaw: turn}, () => make(-far))
 const plate = (paint, turn, x, y, far, w, d, slope) => around(turn, y, far, z => box(paint, x, 0, z, w, 2, d, {pitch: -slope}))

 within([0, UP, 0], {}, () => {
 bone('heart', 0, 15, TZ, null)
 // The dark dome below the scutes shows only in the seams.
 for (const [y, h, W, d, w, D] of [[18.5, 3, 33, 26, 20, 39], [21.5, 3, 28, 24, 18, 34], [25, 4, 19, 15, 9, 25]]) {
  box('seam', 0, y, TZ, W, h, d)
  box('seam', 0, y, TZ, w, h, D)
 }
 for (const turn of [0, 180]) {
  plate('scute:2', turn, 0, 20.5, 19.5, 20, 8, 54.5)
  plate('scute', turn, 0, 26.2, 13.5, 11, 8, 32.7)
  around(turn, 16.5, 22, z => box('marginal', 0, 0, z, 26, 3, 4))
 }
 for (const turn of [90, -90]) {
  for (const x of [-8.5, 0, 8.5]) plate('scute', turn, x, 20.5, 16.5, 8, 8, 54.5)
  plate('scute:2', turn, 0, 26.2, 10.5, 17, 8, 32.7)
  around(turn, 16.5, 19, z => box('marginal', 0, 0, z, 32, 3, 4))
 }
 for (const turn of [45, 135, -45, -135]) {
  plate('scute', turn, 0, 20.5, 21, 8, 9, 48)
  plate('scute', turn, 0, 26.2, 13.7, 6, 9, 28.2)
  around(turn, 16.5, 24, z => box('marginal', 0, 0, z, 12, 3, 4))
 }
 box('hide:belly', 0, 12, 2, 22, 6, 34)
 box('plastron', 0, 7.5, 3.5, 18, 5, 35)
 box('plastron', 0, 11, 2, 36, 8, 12)
 // Hip sockets: slim ribs inside the top of each leg, so the leg slides along them and never shows a gap.
 for (const s of sides) for (const z of [-12, 16]) for (const x of [-2.9, 0, 2.9]) box('hide:belly', s * 14.5 + x, 11, z, 3, 8, 6)
 drum('masonry', [0, 29, TZ], 22, 4)

 bone('tower', 0, 31, TZ)
 drum('gold', [0, 31, TZ], 20, 2)
 for (const [i, W] of [18, 17, 16, 15].entries()) drum(i % 2 ? 'cream' : 'red', [0, 34.5 + i * 5, TZ], W, 5)
 box('iron', 0, 36, TZ - 9.2, 6, 8, 1)
 box('timber', 0, 35.5, TZ - 9.6, 4, 7, 1)
 box('iron', 0, 44.5, TZ - 8.2, 5, 6, 1)
 box('glow', 0, 44.5, TZ - 8.6, 3, 4, 1)
 drum('iron', [0, 53, TZ], 21, 2)
 for (let i = 0; i < 8; i++) within([0, 54, TZ], {yaw: i * 45}, () => {
  box('railing', 0, 2, -9.6, 0, 4, 8, {yaw: 90})
  box('gold', 0, 4.4, -9.6, 8, 1, 1)
  box('pane', 0, 4.5, -7.2, 0, 9, 6, {yaw: 90})
 })
 for (let i = 0; i < 8; i++) within([0, 58.5, TZ], {yaw: 22.5 + i * 45}, () => box('iron', 0, 0, -7.7, 1, 9, 1))
 drum('gold', [0, 63.5, TZ], 18, 1)
 drum('red', [0, 65, TZ], 17, 2)
 drum('red', [0, 67, TZ], 12, 2)
 drum('red', [0, 69, TZ], 7, 2)
 box('gold', 0, 71.5, TZ, 3, 3, 3)
 box('gold', 0, 74, TZ, 1, 2, 1)
 // The lamp: a lens in front, a slatted brass shutter behind, on a turntable.
 bone('lamp', 0, 58, TZ, 'tower')
 box('gold', 0, 54.8, TZ, 10, 1, 10)
 box('glow', 0, 58.5, TZ, 4, 7, 4)
 box('fresnel', 0, 58.5, TZ - 4, 8, 7, 2)
 box('louver', 0, 58.5, TZ + 4, 9, 8, 1)
 for (const s of sides) box('louver', s * 4, 58.5, TZ + 1.8, 1, 8, 4)

 // The neck leaves the shell level and curls up into the head.
 bone('neck', 0, 11, -14)
 box('hide:neck', 0, 10.4, -17.5, 11, 8, 13, {pitch: 4})
 bone('throat', 0, 11, -22, 'neck')
 box('hide:neck', 0, 13.7, -25, 10, 8, 9, {pitch: 42})
 box('knit', 0, 14.2, -26, 12, 9, 4, {pitch: 42})
 box('knit', 6.6, 13.8, -26.4, 2, 5, 5, {pitch: 42})
 bone('nape', 0, 16, -27.5, 'throat')
 box('hide:neck', 0, 17.6, -30, 9, 7, 7, {pitch: 28})
 bone('scarf', 6.8, 13.4, -26.6, 'throat')
 box('knit', 6.8, 9.2, -26.6, 1, 9, 4)
 bone('bell', 0, 11.4, -29.2, 'throat')
 box('leather', 0, 11, -29.2, 2, 2, 2)
 box('gold', 0, 8.8, -29.2, 4, 3, 4)
 box('gold', 0, 6.9, -29.2, 6, 1, 6)
 box('iron', 0, 6, -29.2, 2, 2, 2)

 bone('head', 0, 18.5, -31, 'nape')
 box('face', 0, 20.5, -33, 13, 9, 8)
 box('face', 0, 20, -39.5, 8, 8, 7)
 box('face', 0, 23.4, -40.4, 6, 2, 6, {pitch: -14})
 box('beak', 0, 19.4, -43.4, 6, 5, 3)
 box('beak', 0, 16.6, -44.2, 4, 3, 2)
 for (const s of sides) {
  box('eye', s * eyeSpot[0], eyeSpot[1], eyeSpot[2], 2, 7, 7, {yaw: s * eyeTurn})
  box('lid', s * 6.2, 23.1, -37.7, 3, 3, 8, {yaw: s * eyeTurn, pitch: 10})
 }
 // The sou'wester: a narrow brim turned up in front, sloping sides and a long flap down the neck.
 box('oil', 0, 25.8, -34.5, 15, 1, 13)
 box('oil', 0, 26.1, -42, 15, 1, 4, {pitch: 14})
 for (const s of sides) box('oil', s * 8.4, 25.2, -35, 3, 1, 14, {roll: -s * 28})
 box('oil', 0, 24.8, -26.7, 15, 1, 4, {pitch: 32})
 box('oil', 0, 22.6, -24.3, 13, 1, 3, {pitch: 54})
 box('band', 0, 26.8, -34.5, 14, 1, 13)
 box('oil', 0, 29.8, -34.5, 13, 5, 12)
 box('oil', 0, 33, -34.3, 11, 2, 10)
 box('oil', 0, 34.4, -34.2, 6, 1, 6)
 box('badge', 0, 30.6, -41, 9, 7, 1)
 bone('jaw', 0, 16.4, -31, 'head')
 box('hide', 0, 14.6, -36, 7, 3, 11)
 box('hide:belly', 0, 14.8, -32.5, 9, 3, 5)
 box('beak', 0, 15, -42, 5, 2, 2)

 bone('tail', 0, 12, 20)
 box('hide', 0, 10.6, 24.5, 7, 6, 9, {pitch: 16})
 bone('tail_tip', 0, 9, 28.5, 'tail')
 box('hide', 0, 8.4, 30.4, 5, 4, 5, {pitch: 30})
 })

 // Pillar legs like an elephant's: the foot stays flat and the leg slides in its socket under the shell.
 for (const s of sides) for (const [end, z] of [['front', -12], ['rear', 16]]) {
  const name = end + '_' + side(s)
  bone('leg_' + name, s * 14.5, 16, z)
  box('hide:leg', s * 14.5, 10, z, 10, 8, 8)
  bone('foot_' + name, s * 15, 3.5, z, 'leg_' + name)
  box('gold', s * 15, 4.4, z, 11, 1, 10)
  box('hide:belly', s * 14.7, 5.5, z, 8, 3, 6)
  box('iron', s * 15, 2, z, 12, 4, 11)
  box('nails', s * 15, 1.5, z - 6.4, 11, 3, 3)
 }
}

// ---------------------------------------------------------------- motion
const legs = quadruped({beat: 'walk', front: ['leg', 'foot']})
const gait = {reach: 9, duty: .78, lift: 2.1, peel: 9, curl: 5, toe: 5}
const turn = 2 * PI
const LENGTH = {idle: 6, walk: 3.6, beacon: 3.6, stomp: 2.4}

// Breathing, a slow look to both sides and one turn of the lamp. At u 0 it is the pose every one-shot starts from.
function calm(p, u) {
 const air = sin(2 * turn * u), late = sin(2 * turn * u - .9)
 const look = knots(u, [[0, 0], [.1, 0], [.2, 1], [.38, 1], [.52, -1], [.7, -1], [.84, 0], [1, 0]])
 p.move('heart', 0, .35 * air)
 p.turn('heart', .4 * late)
 p.turn('neck', .8 * late, 3 * look)
 p.turn('throat', 1.4 * late, 6 * look)
 p.turn('nape', 0, 6 * look)
 p.turn('head', -1.6 * late, 12 * look, -4 * look)
 p.turn('jaw', -1.5 * max(0, air))
 p.turn('tail', 0, 9 * sin(turn * u))
 p.turn('tail_tip', 0, 9 * sin(turn * u - .8))
 p.turn('lamp', 0, 360 * u)
}
// A damped shake after a blow at `at`, gone before the clip ends.
const shake = (u, at, cycles, fade = 8) => u < at ? 0 : sin((u - at) * turn * cycles) * exp(-(u - at) * fade) * (1 - smooth((u - .82) / .18))

const motion = {
 clips: [
  {key: 'idle', length: LENGTH.idle, loop: true},
  {key: 'walk', length: LENGTH.walk, loop: true, ...paced(LENGTH.walk, gait)},
  {key: 'beacon', length: LENGTH.beacon, gesture: true, step: .05},
  {key: 'stomp', length: LENGTH.stomp, trigger: true}, hit(), death(2.4)
 ],
 trail: {
  tower: {hz: 1.1, fade: .5, limit: 2},
  bell: {hz: 1.5, fade: .7, limit: 26},
  scarf: {hz: 1.2, fade: .5, limit: 24}
 },
 idle(p, u) {
  calm(p, u)
  stand(p, legs)
 },
 // One foot at a time. The body leans over the side that carries it and nods at every footfall.
 walk(p, u) {
  const over = cos(turn * u), fall = cos(2 * turn * (u - .04)), reach = cos(2 * turn * (u - .19))
  p.move('heart', -1.1 * over, -.7 - .35 * cos(4 * turn * (u - .03)))
  p.turn('heart', .9 * fall, 1.2 * sin(turn * u), 1.8 * over)
  p.move('neck', 0, 0, -1.6 - 1.9 * reach)
  p.turn('neck', -1.5 * reach, 2 * sin(turn * u))
  p.turn('throat', -5 * reach, 3 * sin(turn * u - .5))
  p.turn('nape', 2 * reach)
  level(p, 'head', 1.6 * cos(2 * turn * (u - .28)), 3 * sin(turn * u - .9), -1.2 * over)
  p.turn('tail', 3 * fall, -9 * sin(turn * u))
  p.turn('tail_tip', 0, -9 * sin(turn * u - .9))
  p.turn('lamp', 0, 360 * u)
  walk(p, u, legs, gait)
 },
 // The keeper wakes the light: a small dip, the neck climbs, two calls, the bell rings and the lamp races.
 beacon(p, u) {
  calm(p, 0)
  const dip = hold(u, 0, .1, .12, .24), k = hold(u, .12, .3, .8, .97), call = strike(u, .42, .1) + strike(u, .64, .1)
  p.move('heart', 0, -.8 * dip + .5 * k)
  p.turn('heart', -1.2 * dip + 2.6 * k)
  p.move('neck', 0, 0, .8 * dip - 1.6 * k)
  p.turn('neck', -2 * dip + 4 * k)
  p.turn('throat', -7 * dip + 12 * k)
  p.turn('nape', 7 * k)
  p.turn('head', 4 * dip - 9 * k + 5 * call, 5 * k * sin(turn * 2 * u))
  p.turn('jaw', -15 * call)
  p.turn('bell', 24 * k * sin(turn * 6 * u))
  p.turn('tail', -10 * k, 8 * k * sin(turn * 3 * u))
  p.turn('lamp', 0, 1440 * smooth(u))
  stand(p, legs)
 },
 stomp(p, u) {
  calm(p, 0)
  const rear = knots(u, [[0, 0], [.1, -2.4], [.18, -2.4], [.4, 15.5], [.5, 17], [.58, -2.8], [.7, .8], [.82, 0], [1, 0]])
  const sink = knots(u, [[0, 0], [.13, 1.3], [.24, 1], [.4, .4], [.5, .4], [.58, 1.8], [.7, .3], [.82, .1], [1, 0]])
  const high = knots(u, [[0, 0], [.2, 0], [.4, 6.8], [.5, 7.6], [.575, 0], [1, 0]]), blow = strike(u, .6, .1)
  const wobble = shake(u, .58, 7)
  p.move('heart', 0, 14 * sin(max(0, rear) * PI / 180) - sink + .4 * wobble, 0)
  p.turn('heart', rear, 0, .8 * wobble)
  p.turn('tower', -.3 * max(0, rear) + 2.6 * wobble)
  p.move('neck', 0, 0, .1 * max(0, rear) - 1.2 * blow)
  p.turn('neck', -.25 * rear - 2 * blow)
  p.turn('throat', -.2 * rear - 7 * blow + 2 * wobble)
  p.turn('head', -.3 * rear + 5 * blow - 3 * wobble)
  p.turn('jaw', -12 * hold(u, .3, .45, .6, .75))
  p.turn('tail', .5 * max(0, rear), 0)
  p.turn('lamp', 0, 360 * smooth(u))
  for (const {end, chain, bend} of legs) place(p, chain, end === 'front' ? {y: high, z: -.3 * high, pitch: -1.3 * high, bend} : {bend})
 },
 hit(p, u) {
  calm(p, 0)
  const k = breath(u)
  p.move('heart', 0, -.7 * k, .8 * k)
  p.turn('heart', 1.4 * k, 0, 1.6 * k)
  p.move('neck', 0, 0, 1.6 * k)
  p.turn('throat', -5 * k)
  p.turn('head', 7 * k, 8 * k, 4 * k)
  p.turn('jaw', -8 * k)
  p.turn('lamp', 0, 360 * u)
  stand(p, legs)
 },
 // The knees give, the shell drops flat and bounces once, then the head sinks and the tower leans to rest.
 death(p, u) {
  const sag = smooth(u / .16), drop = min(1, max(0, (u - .2) / .18)) ** 2, land = u > .38 ? 1 : 0
  const bounce = land * (u < .5 ? .9 * sin(PI * (u - .38) / .12) : u < .57 ? .25 * sin(PI * (u - .5) / .07) : 0)
  const down = smooth((u - .4) / .26), lean = smooth((u - .46) / .24), slide = smooth((u - .12) / .23)
  p.move('heart', 0, -1.4 * sag - 5.6 * drop + bounce)
  p.turn('heart', -1.5 * sag * (1 - drop), 0, 2 * sag * (1 - drop) + .8 * bounce)
  // The bell comes to stand on the floor, so the neck stays level and only the head sinks, nose down.
  p.turn('neck', 3 * sag * (1 - down))
  p.turn('throat', 5 * sag * (1 - down))
  p.turn('nape', -33 * down)
  level(p, 'head', 5 * sag * (1 - down) - 28 * down, 6 * down, 3 * down)
  p.move('head', 0, .2 * down, -2 * down)
  p.turn('jaw', -6 * sag * (1 - down))
  p.turn('scarf', -42 * down)
  p.turn('tower', 1.5 * lean, 0, 4.5 * lean - 2 * sag * (1 - lean))
  p.turn('tail', -12 * drop, 10 * down)
  p.turn('tail_tip', -14 * drop)
  p.turn('lamp', 0, 360 * (1 - (1 - min(1, u / .85)) ** 2))
  // The feet skid out, the front pair forward and the rear pair back, and the legs fold flat under the rim. The
  // hips sink by `low` out of their sockets and the ankles stretch by `far`, so the soles stay on the floor.
  for (const {s, end, chain: [leg, foot]} of legs) {
   const out = end === 'front' ? -1 : 1, low = 2.7 * drop, far = end === 'front' ? 2 * drop : 2.4 * drop + 1.6 * sin(PI * drop)
   // The hind feet turn out like a real tortoise's, about their middle instead of their heel.
   const splay = end === 'front' ? 0 : 88 * slide, a = splay * PI / 180
   let down = 1
   for (let pass = 0; pass < 4; pass++) {
    place(p, [leg, foot], {x: s * (-.5 * slide - 5.5 * sin(a)), y: low + far * down, z: 9 * out * slide - 5.5 * (1 - cos(a)), yaw: -s * splay})
    down = cos(p.pose[leg].rotation[0] * PI / 180)
   }
   p.move(leg, 0, -low)
   p.move(foot, 0, -far)
  }
 }
}

export default {
 id: 'beacon_tortoise',
 story: 'The quay lighthouse is a hundred years old and walks to wherever the fog is. Its keeper lives underneath and wears a rain hat.',
 role: 'Creature', health: 80, collision: {width: 2.2, height: 4.2}, yaw: .62, pitch: .18,
 egg: ['#34697f', '#ffdc44'], build, coats, motion
}
