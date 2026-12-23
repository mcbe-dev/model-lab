import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, surface, cluster, clamp, edge} from '../tones.mjs'
import {drawn} from '../art.mjs'
import {bolt} from '../motifs.mjs'
import {vertices, still} from '../rig.mjs'
import {place as settle, apply, flip, matrix, times, minus, plus} from '../matrix.mjs'
import {wave, breath, smooth, fall, hold, strike, knots, ring, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'

// The hood is half of a twelve-sided barrel. Facets six units wide meet edge to edge when their outer faces lie
// this far from its axis, so no strip overlaps the next one. The brim and the band have facets seven units wide.
const apothem = 11.196, axis = 31, brim = 1.866
// Every leg from its hip to the knee and on to the ankle.
const hip = 16.5, knee = 10.7, ankle = 5, ahead = 2.5, wide = 7.5
const thigh = Math.hypot(hip - knee, ahead), shin = Math.hypot(knee - ankle, ahead)
const degrees = 180 / Math.PI

function build({bone, box, within}) {
 function vault(paint, out, thick, z, d, foot) {
  for (const turn of [0, 30, -30, 60, -60]) within([0, axis, z], {roll: turn}, () => {
   box(paint + ':' + Math.abs(turn), 0, apothem + out - thick / 2, 0, out ? 7 : 6, thick, d)
  })
  for (const s of sides) box(paint + ':90', s * (apothem + out - thick / 2), (foot + axis + 3) / 2, z, thick, axis + 3 - foot, d)
 }

 // The box: a navy sill, red panels between riveted posts and a deck for the load behind the hood.
 bone('heart', 0, 17, .5, null)
 box('rail', 0, 18, .5, 21, 2, 25)
 box('keel', 0, 16, .5, 8, 2, 17)
 box('panel', 0, 25, 3.5, 19, 12, 17)
 for (const s of sides) {
  box('panel', s * 9, 25, -8, 1, 12, 6)
  for (const z of [-10.5, 11.5]) box('post', s * 9.5, 24.5, z, 2, 11, 3)
  box('rail', s * 9.5, 31, 7.5, 2, 2, 7)
 }
 box('rail', 0, 31, 12, 21, 2, 2)
 box('times', 0, 25, 12.6, 11, 7, 1)
 // Letters stand in the mouth and show like teeth when it opens.
 box('note', -1.2, 23.4, -6.2, 11, 8, 1, {pitch: 5, roll: 3})
 box('note', 1.4, 22.9, -8, 11, 7, 1, {pitch: 7, roll: -4})

 // The hood with its front brim and a navy band at the rear.
 vault('hood', 0, 3, -4.5, 15, 30)
 vault('brim', brim, 3, -13, 3, 31)
 vault('band', brim, 3, 3, 2, 30)
 box('visor', 0, 33.2, -8.5, 19, 6, 8)
 box('visor', 0, 37.7, -8.5, 15, 3, 8)
 box('back', 0, 33.2, 1, 19, 6, 3)
 box('back', 0, 37.7, 1, 15, 3, 3)
 box('mount', 0, 42.4, -4.5, 6, 1, 7)
 box('brass', 0, 43.8, -4.5, 4, 2, 4)

 // The hinge of the door, and the round pivot of the flag.
 box('brass', 0, 19, -13.1, 15, 1, 1)
 for (const s of sides) box('brass', s * 5.5, 19, -13.2, 3, 2, 2)
 box('mount', 12, 32, -4, 3, 5, 3)
 box('mount', 12, 32, -4, 2, 3, 5)

 for (const s of sides) {
  bone('eye_' + side(s), s * 4, 34.6, -12.5)
  box('eye_' + side(s), s * 4, 34.9, -12.6, 4, 7, 1)
 }
 // Level brows that lift a little toward the middle: attentive at rest, stern only when a clip turns them.
 for (const s of sides) {
  bone('brow_' + side(s), s * 4.3, 38.9, -13)
  box('brow', s * 4.3, 38.9, -13.2, 6, 2, 1, {roll: s * -4})
 }

 bone('door', 0, 19, -13)
 box('door', 0, 23.5, -12, 17, 9, 2)
 box('lip', 0, 29.5, -13.5, 26, 3, 3)
 box('brass', 0, 23.8, -13.4, 11, 7, 1)
 box('envelope', 0, 23.8, -14, 9, 5, 1)

 bone('fx_letter', 0, 24, -8)
 box('letter', 0, 24, -8, 11, 7, 1)

 // At rest the flag leans back. It stands up while a letter is on its way.
 bone('flag', 14, 32, -4)
 within([14, 32, -4], {pitch: 14}, () => {
  box('arm', 0, 6.5, 0, 1, 17, 1)
  box('brass', .8, 0, 0, 1, 3, 3)
  box('flag_hoist', 0, 11, 3, 1, 6, 5)
  box('flag_fly', 0, 11, 7, 1, 4, 3)
  box('flag_tip', 0, 11, 9.5, 1, 2, 2)
 })

 // A parcel and a bundle of letters in the tray, tied down to its rails with two straps.
 bone('load', 0, 32, 8.5)
 box('parcel', 0, 34, 8.5, 16, 4, 6)
 box('bundle', 0, 38, 8.5, 14, 4, 6)
 for (const s of sides) {
  box('strap', s * 4.5, 40.5, 8.5, 2, 1, 8)
  for (const e of sides) box('strap', s * 4.5, 35.5, 8.5 + 3.5 * e, 2, 9, 1)
  box('buckle', s * 4.5, 37, 12.8, 4, 3, 1)
  box('cradle', s * 4.5, 31.5, 8, 4, 1, 5)
 }

 for (const s of sides) for (const [end, z] of [['front', -7.5], ['rear', 9]]) {
  const name = end + '_' + side(s), x = s * wide, out = s > 0 ? 2 : 0
  bone('leg_' + name, x, hip, z)
  within([x, hip, z], {pitch: Math.atan2(ahead, hip - knee) * degrees}, () => {
   box('trouser:' + out, 0, -2.3, 0, 5, 8, 4)
   box('knee', 0, -5, -1.9, 4, 3, 2)
  })
  bone('shin_' + name, x, knee, z - ahead, 'leg_' + name)
  within([x, knee, z - ahead], {pitch: -Math.atan2(ahead, knee - ankle) * degrees}, () => box('hose', 0, -2.5, 0, 3, 7, 3))
  bone('foot_' + name, x, ankle, z, 'shin_' + name)
  box('spat:' + out, x, 5.5, z, 6, 5, 6)
  box('spat', x, 3.5, z - 4, 5, 1, 2)
  box('toecap', x, 1.5, z - 4.5, 7, 3, 4)
  box('boot', x, 2, z + .5, 6, 2, 6)
  box('boot', x, .5, z + .5, 7, 1, 6)
 }
}

const {red, cream, navy, gold, ink, slate, leather, hemp} = ramps
const airmail = [red[4], cream[5], '2f62a8', cream[5]]
const world = paint => Object.assign(paint, {world: true})
const noise = (f, seed = 0) => cluster(f.x, f.y, f.W, f.H, f.side + seed)
// Mottling and single specks that run on from one box to the next.
const grain = (a, b, seed = 0) => cluster(Math.floor(a) + 64, Math.floor(b) + 64, 20, 20, seed)
const speck = (a, b, seed = 0) => {
 const n = Math.sin(Math.floor(a) * 37.7 + Math.floor(b) * 91.3 + seed * 17.1) * 9371.7
 return n - Math.floor(n)
}
const mottle = (n, k = 1) => n > .76 ? k : n < .24 ? -k : 0
const mirrored = rows => rows.trim().split('\n').map(row => [...row.trim()].reverse().join('')).join('\n')

// A sunken enamel panel of w by h texels: a dark groove, a lit lower lip and a few chips.
function sheet(i, r, w, h, seed) {
 const e = Math.min(i, r, w - 1 - i, h - 1 - r), low = r === h - 2 || i === w - 2
 if (e === 0) return red[r === 0 ? 0 : 1]
 if (e === 1) return speck(i, r, seed) < .05 ? slate[2] : red[low ? 5 : 1]
 return red[clamp(3.5 - r / h + mottle(grain(i, r, seed), .8))]
}

const eye = `
 oYYo
 oYWY
 yWWY
 yWWY
 yWWY
 oYYy
 .oo.`
const cloth = {W: 'cream:5', w: 'cream:3', R: 'red:5', r: 'red:4', m: 'red:3', d: 'red:2'}

const coats = {
 hood: world((f, [turn]) => {
  const [x, y, z] = f.at, k = Math.floor(z + 12), flat = f.side === 4
  if (f.side === 1) return ink[speck(x, y) > .6 ? 1 : 0]
  if (f.side === 3 || f.side === 5) return red[speck(x, y) > .6 ? 1 : 0]
  const top = (flat ? f.W : f.H) - 1, up = flat ? x < 0 ? f.x : top - f.x : top - f.y
  const rivets = k === 5 || k === 9
  if (k === 7) return red[0]
  if (rivets && up === (flat ? 3 : 2)) return gold[4]
  if (rivets && up === (flat ? 2 : 1)) return red[1]
  if ((k === 6 || k === 13) && speck(k, up + turn, 5) < .07) return slate[2]
  return red[clamp({0: 4, 30: 3.7, 60: 3.1, 90: 2.7}[turn] + (k === 8 ? 1 : k === 6 ? -.6 : 0) + (up === top ? .6 : up === 0 && turn > 0 ? -1 : 0) + mottle(grain(k, up + turn, 3), .7))]
 }),
 back: f => surface(red, f, -1),
 // The brim: a red roll outside and a brass bead around the glass.
 brim: world((f, [turn]) => {
  const upright = turn === '90', x = Math.abs(f.at[0]), n = noise(f)
  if (f.side === 1 || f.side === 3) {
   const out = upright ? Math.floor(13.1 - x) : f.y
   if (out === 2) return gold[n > .6 ? 5 : 4]
   if (!upright && f.x === 3 && f.y === 1) return gold[3]
   return red[clamp((upright ? 3.4 : out ? 3.6 : 5) + mottle(n, .7))]
  }
  if (f.side === 5) return upright ? red[1] : gold[n > .5 ? 2 : 1]
  if (upright) return x < 11 ? gold[n > .5 ? 2 : 1] : red[clamp(3 - (f.y === 2 ? 1 : 0) + mottle(n, .7))]
  if (f.side === 4) return red[f.y === f.H - 1 ? 5 : n > .6 ? 4 : 3]
  return red[f.y === 0 ? 4 : 3]
 }),
 band(f, [turn]) {
  const upright = turn === '90'
  if (!upright && f.side === 3 && f.x === 3 && f.y === 1) return gold[4]
  if (upright && (f.side === 0 || f.side === 2) && f.y === 1 && f.x === 0) return gold[4]
  return surface(navy, f, f.side === 4 ? 1 : 0)
 },
 brass(f) {
  const n = noise(f)
  if (f.side === 5) return gold[n > .5 ? 1 : 0]
  if (f.side === 4) return gold[edge(f) === 0 ? 5 : n > .5 ? 4 : 3]
  if (f.y === 0) return gold[n > .7 ? 5 : 4]
  if (f.y === f.H - 1) return gold[1]
  return gold[f.x === 0 ? 4 : f.x === f.W - 1 ? 2 : n > .7 ? 4 : 3]
 },
 post(f) {
  const column = f.x === (f.W === 3 ? 1 : 0)
  if (f.side < 4 && column && (f.y === 1 || f.y === f.H - 3)) return gold[4]
  if (f.side < 4 && column && (f.y === 2 || f.y === f.H - 2)) return red[0]
  if (f.side < 4 && f.y > 2 && speck(f.x, f.y, f.side) < .03) return slate[2]
  return surface(red, f, -.6)
 },
 panel: world(f => {
  const [x, y, z] = f.at, r = Math.floor(30 - y)
  if (f.side === 1) {
   const shelf = f.y % 4 === 3, slot = f.x % 6 === 0
   if (shelf || slot) return ink[shelf ? 3 : 2]
   if (f.y % 4 === 2 && speck(f.x, f.y) > .45 || f.y % 4 === 1 && speck(f.x, f.y - 1) > .7) return cream[f.y % 4 === 1 ? 1 : 0]
   return ink[f.y % 4 ? 1 : 0]
  }
  if (f.side === 0 && x > 0 || f.side === 2 && x < 0) return ink[grain(z, y) > .6 ? 2 : 1]
  if (f.side === 4) return leather[grain(x, z) > .6 ? 2 : 1]
  if (f.side === 5) return red[grain(x, z) > .5 ? 1 : 0]
  if (f.side === 3) return sheet(Math.floor(x + 8.5), Math.max(0, r), 17, 11, 4)
  const i = clamp(Math.floor(z + 9), 18), flash = bolt(19, 12, 1)(i, r)
  if (flash > 0) return ramps.bolt[clamp(1 + flash * 4.2)]
  if (flash < 0) return red[0]
  return sheet(i, Math.max(0, r), 19, 11, 7)
 }),
 rail(f) {
  const long = f.W > 8 || f.side > 3 && f.H > 8, along = f.side > 3 && f.W < f.H ? f.y : f.x
  if (f.side < 4 && long && along % 6 === (f.W % 6 - 1) / 2) return gold[f.y ? 1 : 4]
  return surface(navy, f)
 },
 keel: f => (f.x + f.y) % 5 === 2 && f.side === 5 ? slate[2] : surface(ink, f, f.side < 4 ? 0 : 1),
 times: drawn('cream', {back: `
  WWWWWWWWWWW
  WnnnnnnnnnW
  WWWWWWWWWWW
  WkkkWkWrRrW
  WWWWWWWrrrW
  WkWkkkWWWWW
  ddddddddddd`}, {W: 'cream:5', n: 'navy:2', k: 'ink:5', r: 'red:3', R: 'red:5', d: 'cream:1'}),
 // Dark glass with slanted reflections, darkest around the eyes.
 visor: world(f => {
  const [x, y] = f.at
  if (f.side !== 1) return ink[noise(f) > .5 ? 1 : 0]
  const far = Math.max(Math.abs(Math.abs(x) - 4) - 2, Math.abs(y - 35) - 3.4)
  if (far < 1.1) return ink[0]
  const sheen = (Math.round(x) + Math.floor(y) + 41) % 12
  return ink[clamp((y > 38 ? 1 : 2) + (sheen < 2 ? 3 : sheen === 3 ? 2 : 0))]
 }),
 eye_left: drawn('glow', {front: eye}, {o: 'bolt:1', y: 'glow:2', Y: 'glow:4', W: 'glow:5'}),
 eye_right: drawn('glow', {front: mirrored(eye)}, {o: 'bolt:1', y: 'glow:2', Y: 'glow:4', W: 'glow:5'}),
 brow: f => navy[f.side === 1 ? f.y ? 3 : 5 : f.side === 4 ? f.x % 3 ? 5 : 4 : 1],
 mount: f => surface(navy, f, f.side === 4 ? 1 : 0),
 door(f) {
  const {x, y, W, H, side} = f, n = noise(f)
  if (side === 3) {
   if (edge(f) === 0) return slate[1]
   if ((x === 2 || x === W - 3) && (y === 1 || y === H - 2)) return gold[3]
   return slate[clamp(2 + (y % 3 === 0 ? 1 : 0) + (n > .7 ? 1 : 0))]
  }
  if (side !== 1) return surface(red, f, -1)
  if (y === 0) return red[1]
  if ((x === 1 || x === W - 2) && (y === 2 || y === H - 2)) return gold[4]
  if (x === 0 || x === W - 1 || y === H - 1) return red[x === 0 ? 5 : 1]
  return red[clamp(4 - y / H + mottle(n, .8))]
 },
 lip(f) {
  const {x, y, W, side} = f, n = noise(f)
  if (side < 4 && W > 3) {
   if (x < 2 || x > W - 3) return gold[y === 0 ? 5 : y === 1 ? 3 : 1]
   if (x === 2 || x === W - 3) return cream[1]
   return cream[y === 0 ? 5 : y === 1 ? n > .4 ? 4 : 3 : speck(x, y, 3) < .08 ? 0 : 2]
  }
  if (side === 0 || side === 2) return gold[y === 0 ? 5 : y === 1 ? 3 : 1]
  if (x < 2 || x > W - 3) return gold[side === 4 ? 5 : 1]
  return side === 4 ? cream[n > .3 ? 5 : 4] : cream[n > .5 ? 1 : 0]
 },
 envelope: drawn('cream', {front: `
  cWWWWWWWc
  WcWWWWWcW
  WWcrRrcWW
  WWWrrrWWW
  ddddddddd`}, {W: 'cream:5', c: 'cream:1', r: 'red:3', R: 'red:5', d: 'cream:2'}),
 letter(f) {
  if (f.side !== 1 && f.side !== 3) return cream[f.side === 4 ? 5 : 3]
  const {x, y, W, H} = f
  if (edge(f) === 0) return airmail[Math.floor((x + y + 1) / 2) % 4]
  if (x > W - 5 && x < W - 1 && y > 0 && y < 4) return red[y === 1 ? 5 : 3]
  if (x > 1 && x < 6 && (y === H - 3 || y === H - 4 && x < 5)) return ink[5]
  return cream[noise(f) > .6 ? 5 : 4]
 },
 // The post inside the mouth: plain envelopes with a stamp and two lines of address.
 note(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return cream[side === 4 ? 5 : noise(f) > .55 ? 2 : 1]
  if (edge(f) === 0) return cream[y === 0 ? 5 : 1]
  if (x > W - 4 && y < 3) return red[y === 1 ? 5 : 3]
  if (x > 1 && x < 7 && (y === 3 || y === 5 && x < 5)) return navy[3]
  return cream[noise(f) > .5 ? 4 : 3]
 },
 arm(f) {
  if (f.side < 4) return f.y === 0 ? gold[5] : navy[f.y === f.H - 1 ? 1 : f.y % 4 === 3 ? 3 : 4]
  return gold[f.side === 4 ? 5 : 1]
 },
 flag_hoist: drawn('red', {sides: `
  WRRRR
  WrRRr
  wrWWr
  WrWWr
  Wrmrr
  wmmmm`, back: 'r\nr\nm\nm\nd\nd', front: 'W\nW\nw\nW\nW\nw'}, cloth),
 flag_fly: drawn('red', {sides: `
  RRr
  rrR
  rmr
  mmm`}, cloth),
 flag_tip: drawn('red', {sides: `
  rR
  mr`}, cloth),
 // Brown paper with folded ends, and an address label between the straps.
 parcel(f) {
  const {x, y, W, H, side} = f, n = noise(f)
  if (side === 0 || side === 2) return hemp[x === y || W - 1 - x === y ? 2 : y > x && y > W - 1 - x ? 3 : n > .6 ? 4 : 3]
  if (side === 3 && x > 5 && x < 10 && y > 0) return y === 1 ? cream[5] : x === 9 ? red[y === 2 ? 5 : 3] : y === 2 ? ink[5] : cream[4]
  if (side < 4 && y === 1 && (x < 2 || x > W - 3)) return hemp[1]
  return surface(hemp, f, side === 4 ? 1 : .4)
 },
 // One envelope per row, and the topmost with its airmail border, flap and seal.
 bundle(f) {
  const {x, y, W, H, side} = f, n = speck(Math.floor(x / 2), y, side)
  if (side === 5) return cream[n > .5 ? 1 : 0]
  if (side < 4) return y === 0 ? airmail[Math.floor((x + 1) / 2) % 4] : cream[y === 1 ? 1 : y === 2 ? n > .8 ? 4 : 5 : n > .7 ? 3 : 2]
  if (edge(f) === 0) return airmail[Math.floor((x + y + 1) / 2) % 4]
  if ((x === 6 || x === 7) && (y === 2 || y === 3)) return red[y === 2 ? 5 : 3]
  return cream[Math.abs(x - 6.5) + .5 === 8 - y * 1.5 ? 1 : n > .6 ? 5 : 4]
 },
 strap(f) {
  if (f.side > 3 && f.W < 2 || f.side === 0 || f.side === 2) return leather[f.y % 2 ? 1 : 2]
  return f.y % 3 === 1 && f.x === 0 ? hemp[4] : leather[clamp(3 + (f.x ? -1 : 1) + (f.side === 4 ? 1 : 0))]
 },
 buckle(f) {
  if (f.side !== 3) return gold[f.side === 4 ? 5 : f.side === 5 ? 0 : 2]
  return f.y === 1 && (f.x === 1 || f.x === 2) ? f.x === 1 ? gold[1] : leather[0] : gold[f.y === 0 ? 5 : f.y === 1 ? 4 : 3]
 },
 cradle: f => surface(navy, f, 1),
 trouser(f, [out]) {
  if (f.side === +out) return f.x === 1 ? red[f.y % 3 ? 4 : 3] : f.x === 2 ? navy[1] : surface(navy, f)
  return surface(navy, f, f.side === 1 && f.x === 2 ? 1 : 0)
 },
 knee(f) {
  if (f.side === 1) return gold[f.y === 0 ? 5 : f.y === 2 ? 1 : f.x === 1 ? 5 : 3]
  return gold[f.side === 4 ? 4 : f.side === 5 ? 0 : f.y === 0 ? 4 : f.y === 2 ? 1 : 2]
 },
 // A ribbed sleeve over the piston.
 hose: f => navy[f.side > 3 ? 1 : clamp((f.y % 2 ? 1 : 3) + (f.x === 2 ? -1 : 0))],
 spat(f, [out]) {
  if (f.side === +out && f.H === 5) {
   const front = f.side === 2 ? f.x : f.W - 1 - f.x
   if (front === 2 && f.y % 2 === 0 && f.y < 4) return ink[2]
   if (front === 1) return cream[2]
  }
  if (f.side < 4 && f.H === 5 && f.y === 4) return cream[1]
  return surface(cream, f, f.side === 4 ? 1 : .5)
 },
 toecap(f) {
  const n = noise(f)
  if (f.side === 4) return slate[f.y === f.H - 1 ? 5 : (f.x === 1 || f.x === 5) && f.y === 1 ? 5 : n > .6 ? 4 : 3]
  if (f.side === 5) return ink[n > .5 ? 1 : 0]
  return f.y === 0 ? slate[n > .5 ? 4 : 3] : f.y === 2 ? ink[1] : slate[n > .6 ? 2 : 1]
 },
 boot(f) {
  if (f.side === 5) return ink[(f.x + f.y) % 3 ? 0 : 3]
  return f.H === 1 ? ink[noise(f) > .6 ? 2 : 1] : slate[clamp((f.y ? 1 : 2) + mottle(noise(f), .8))]
 }
}

// The front boots step high like a drummer's, the rear ones follow lower.
const legs = quadruped({beat: 'amble', hock: 1}).map(leg => ({...leg, lift: leg.end === 'front' ? 5.2 : 3.8}))
const gait = {reach: 8, duty: .6, lift: 4, peel: 16, curl: 8, toe: 12}
// The eyes glance to a side and narrow, and the brow comes down over them.
function look(p, {x = 0, open = 1, frown = 0, tilt = frown} = {}) {
 for (const s of sides) {
  p.move('eye_' + side(s), x)
  p.grow('eye_' + side(s), 1, open, 1)
  p.move('brow_' + side(s), .5 * x, -.9 * frown)
  p.turn('brow_' + side(s), 0, 0, s * 11 * tilt)
 }
}
const bone = (p, name) => p.bones.find(b => b.name === name)
const frame = (p, name) => settle(bone(p, name), p.pose[name], name === 'heart' ? undefined : frame(p, 'heart'))
// Puts the loose letter anywhere in the world.
function post(p, turn, at, size = 1) {
 const {m, t} = frame(p, 'heart'), local = times(flip(m), turn)
 p.turn('fx_letter')
 p.move('fx_letter')
 p.pose.fx_letter.rotation = [-Math.atan2(local[2][1], local[2][2]), Math.asin(Math.max(-1, Math.min(1, -local[2][0]))), -Math.atan2(local[1][0], local[0][0])].map(v => v * degrees)
 p.pose.fx_letter.position = minus(apply(flip(m), minus(at, t)), bone(p, 'fx_letter').pivot)
 p.grow('fx_letter', size)
}
// Lays the letter on the inside of the open door, `along` units past the hinge.
function ride(p, along, size, twist = 0) {
 const {m, t} = frame(p, 'door')
 post(p, times(m, matrix(0, 0, twist)), plus(apply(m, [0, 19 + along, -10.4]), t), size)
}
// Opens the door as far as asked, or until its lip lies on the floor.
function drop(p, angle) {
 p.turn('door')
 for (let a = angle; a > 0; a -= .5) {
  p.pose.door.rotation = [a, 0, 0]
  const pose = Object.fromEntries(p.bones.map(({name}) => [name, {...still(), ...p.pose[name]}]))
  if (Math.min(...vertices(p.bones, pose, b => b.name === 'door').map(v => v[1])) > .05) return
 }
}
// A leg that gives way: the boot tips over and slides out from under the body, as far as the height of the hip lets it.
function sprawl(p, {s, end, chain, bend}, given) {
 const k = 1 - (1 - given) ** 2
 const {m, t} = frame(p, 'heart'), socket = plus(apply(m, bone(p, chain[0]).pivot), t)
 const roll = 82 * smooth(k * 1.2), a = roll / degrees, z = (end === 'front' ? -2.5 : 3.5) * k
 const high = socket[1] - (ankle * Math.cos(a) + 3.5 * Math.sin(a)), reach = Math.sqrt(Math.max(0, (.97 * (thigh + shin)) ** 2 - high ** 2 - z ** 2))
 const x = Math.min(12 * k, reach) + s * socket[0] - wide
 place(p, chain, {x: s * (Math.max(0, x) + ankle * Math.sin(a)), z, roll: s * roll, bend})
}

const strider = {
 clips: [
  {key: 'idle', length: 4, loop: true, step: .05}, {key: 'walk', length: 1, loop: true, step: .05, ...paced(1, gait)},
  {key: 'deliver', length: 3.4, gesture: true, step: .05}, hit(), {...death(2.6), step: .05}
 ],
 trail: {
  flag: {hz: 2.6, fade: .2, limit: [14, 14, 3], deliver: {hz: 5, fade: .22, limit: [50, 50, 3]}, death: {hz: 3, fade: .3, limit: [40, 40, 3]}},
  load: {hz: 3.4, fade: .22, limit: [3, 3, 3]}
 },
 idle(p, u) {
  const glance = hold(u, .14, .19, .32, .37) - hold(u, .4, .45, .56, .61), body = hold(u, .17, .27, .33, .43) - hold(u, .42, .52, .58, .7)
  p.grow('fx_letter', 0)
  p.move('heart', .5 * body, -.45 * breath(2 * u))
  p.turn('heart', .6 * wave(u, .1, 2), -4 * body, -1 * body)
  look(p, {x: glance, open: 1 - .9 * Math.min(1, 1.6 * strike(u, .385, .03) + 1.6 * strike(u, .8, .03)), frown: .9 * hold(u, .4, .44, .56, .62) + .8 * strike(u, .8, .05)})
  p.turn('door', -5 * strike(u, .74, .03) - 3 * strike(u, .79, .03))
  p.turn('flag', -14 * strike(u, .86, .03))
  p.move('load', 0, .25 * breath(2 * u - .15))
  stand(p, legs)
 },
 // A march: both feet of one side land in quick succession, and the box rocks over them.
 walk(p, u) {
  const over = Math.cos(2 * Math.PI * (u - .36)), rise = Math.cos(4 * Math.PI * (u - .36))
  p.grow('fx_letter', 0)
  // Each landing knocks the box down, the rear boot first and then the front one, and it swings up over the stance.
  const land = at => strike((u - at + 1.5) % 1 - .5, .05, .1), rear = land(0) + land(.5), front = land(.12) + land(.62)
  p.move('heart', 1.9 * over, -.8 + .6 * rise - .45 * rear - .55 * front)
  p.turn('heart', -1 + 1.6 * rear - 2.2 * front, -3.5 * Math.cos(2 * Math.PI * (u - .56)), -5.5 * over)
  look(p, {frown: .35 * front})
  p.turn('door', -2 + 2 * Math.cos(4 * Math.PI * (u - .42)))
  p.move('load', 0, .45 - .45 * Math.cos(4 * Math.PI * (u - .2)))
  walk(p, u, legs, gait)
 },
 deliver(p, u) {
  const t = u * 3.4, dip = hold(t, .55, .9, 1.95, 2.2), push = strike(t, 1.42, .16) + 1.3 * strike(t, 1.72, .16), nod = strike(t, 2.5, .22) + .6 * strike(t, 2.86, .2)
  const clap = ring(t, 2.08, 5, 9)
  p.move('heart', 0, -1.1 * dip - .6 * hold(t, .08, .32, .4, .5) - .9 * nod - .5 * clap, .8 * hold(t, .9, 1.2, 1.28, 1.4) - 1.6 * dip - .9 * push)
  p.turn('heart', 3 * hold(t, .08, .34, .42, .58) - 8 * dip - 3 * push - 9 * nod + 3 * clap)
  p.turn('door', -knots(t, [[.92, 0], [1.14, 102], [1.24, 90], [1.34, 95], [1.96, 95], [2.08, 0], [2.15, 7], [2.23, 0]]))
  p.turn('flag', -knots(t, [[0, 0], [.32, -56], [.4, -56], [.5, 20], [2.75, 20], [3.1, 0]]))
  p.move('load', 0, .7 * Math.abs(clap) + .5 * strike(t, .52, .12))
  look(p, {open: 1 - .9 * Math.min(1, 1.5 * strike(t, 2.1, .12)) - .3 * hold(t, 2.2, 2.35, 2.9, 3.1), frown: .6 * hold(t, .1, .3, .4, .5) - .5 * hold(t, .42, .52, .9, 1.1) + 1.1 * push + .8 * strike(t, 2.1, .2)})
  stand(p, legs)
  const along = knots(t, [[1.1, -8], [1.44, 2], [1.56, 2], [1.78, 11.5]])
  if (t < 1.1 || t > 3.35) return p.grow('fx_letter', 0)
  if (t <= 1.75) return ride(p, along, smooth((t - 1.1) / .1), 3)
  // Off the lip it tips over, flutters down and lies in front of the postbox until the job is done.
  const f = Math.min(1, (t - 1.75) / .55), rock = 30 * Math.sin(2 * Math.PI * f) * (1 - f)
  post(p, matrix(-98 + 8 * f - rock, 3 + 19 * f, 0), [1.2 * f, .6 + 18.6 * (1 - f ** 1.6) + .8 * Math.sin(Math.PI * f), -26 - 6 * f], 1 - smooth((t - 3.05) / .3))
 },
 hit(p, u) {
  const k = hold(u, 0, .28, .32, 1), back = hold(u, .4, .65, .7, 1)
  p.grow('fx_letter', 0)
  p.move('heart', 0, -.5 * k, 2 * k - .5 * back)
  p.turn('heart', 8 * k - 2 * back, 0, 3 * k)
  p.turn('door', -14 * hold(u, .1, .35, .4, .8))
  p.move('load', 0, .6 * k)
  look(p, {open: 1 - .6 * k, frown: 1.2 * k})
  stand(p, legs, {pitch: 10 * k})
 },
 death(p, u) {
  const t = u * 2.6, [fl, rr, fr, rl] = [.2, .5, .74, .92].map(at => fall((t - at) / .32))
  const bounce = t > 1.24 ? 1.1 * Math.max(0, Math.sin(Math.PI * (t - 1.24) / .24)) * (t < 1.48 ? 1 : 0) : 0
  const sunk = .16 * fl + .2 * rr + .24 * fr + .4 * rl
  p.move('heart', 1.5 * fl - 1.5 * rr, .5 * strike(t, .12, .12) - 13.1 * sunk + bounce, 1.2 * strike(t, .12, .14) - 1.5 * fl)
  p.turn('heart', -5 * fl + 6 * rr - 5 * fr + 1.5 * rl - .8 * bounce, 5 * fl - 3 * fr, -6 * fl + 9 * rr + 1 * fr - 1.5 * rl + bounce)
  p.move('load', 0, 1.2 * bounce)
  p.turn('flag', knots(t, [[.95, 0], [1.4, 84], [1.55, 74], [1.75, 84]]))
  look(p, {open: 1 - .4 * strike(t, .12, .12) - .85 * smooth((t - 1.5) / .5), frown: .8 * fl + .9 * smooth((t - 1.5) / .5), tilt: .9 * fl * (1 - smooth((t - .9) / .3)) - .9 * smooth((t - 1.3) / .6)})
  for (const leg of legs) sprawl(p, leg, {front_1: fl, 'rear_-1': rr, 'front_-1': fr, rear_1: rl}[leg.end + '_' + leg.s])
  drop(p, knots(t, [[1.0, 0], [1.3, 125], [1.42, 88], [1.58, 125]]))
  if (t < 1.35) p.grow('fx_letter', 0)
  else ride(p, knots(t, [[1.35, -7], [1.85, 6]]), smooth((t - 1.35) / .1), 14 * smooth((t - 1.4) / .4))
 }
}

export default {
 id: 'postbox_strider',
 story: 'A postbox grew tired of waiting for letters. It now walks the quay on four legs and opens its door to anyone with a stamp.',
 role: 'Creature', health: 34, collision: {width: 1.4, height: 2.3}, yaw: .6, pitch: .18,
 egg: ['#b82e2e', '#1f475e'], build, coats, motion: strider
}
