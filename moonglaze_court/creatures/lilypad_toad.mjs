import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, stops, hold, accent, wobble, drop, hit, death} from '../curves.mjs'
import {plant, hang} from '../limbs.mjs'

const {sin, cos, floor, hypot, max, min, abs, round, PI} = Math
const rad = v => v * PI / 180

export const id = 'lilypad_toad'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A toad wears a lily pad for a hat and calls it an umbrella. It croaks once before rain and twice before guests.',
  role: 'Creature', health: 16, collision: {width: 1.3, height: 1.4}, yaw: .5, pitch: .24
 })

 // The pale belly rests just above the floor. The mottled torso sits over it on its own
 // bone, so it can fill with air and empty again without stretching the head or the legs.
 bone('heart', 0, 6, 5, null)
 box('toad_belly', 0, 4, 3.4, 16, 6, 17)
 box('toad_belly', 0, 4.4, 12.6, 13, 5, 4)

 bone('body', 0, 3, 4)
 box('toad_hide:86:26', 0, 9, 3.6, 21, 8, 13, {pitch: 13})
 box('toad_hide:86:44', 0, 12.7, -.6, 17, 6, 9, {pitch: 8})
 box('toad_hide:84:26', 0, 7, 11.6, 17, 7, 9, {pitch: 26})
 box('toad_hide:76:22', 0, 5.6, 16, 11, 5, 4, {pitch: 36})
 // Glazed warts in rows that shrink towards the rump.
 for (const s of sides) {
  box('toad_bead', s * 5.4, 15.4, 2.2, 3, 2, 3, {pitch: 8, yaw: s * 20})
  box('toad_bead', s * 6.4, 13.4, 6.4, 3, 1, 3, {pitch: 13, yaw: s * 20})
  box('toad_bead', s * 4.4, 11.7, 10.2, 2, 2, 2, {pitch: 26})
  box('toad_bead', s * 6.6, 9.6, 13, 2, 1, 2, {pitch: 26})
  box('toad_bead', s * 1.7, 13.4, 7.6, 2, 1, 2, {pitch: 13})
 }

 // A blunt round muzzle in three facets. One mouth line runs around all of them and rises
 // to a corner under each ear.
 bone('head', 0, 11, -3)
 box('toad_cheek', 0, 14.8, -4.8, 22, 6, 10)
 box('toad_muzzle', 0, 14.4, -11.2, 10, 5, 7)
 box('toad_hide:74:40', 0, 17.2, -5.4, 12, 3, 11, {pitch: -6})
 box('toad_hide:66:30', 0, 16.5, -11, 11, 2, 6, {pitch: -16})
 // The nape carries the stem of the hat.
 box('toad_hide:84:50', 0, 16.4, 2, 12, 5, 7, {pitch: 8})
 box('toad_lip', 0, 11.7, -11.6, 10, 1, 7)
 box('toad_jaw', 0, 9.7, -10.8, 10, 3, 7)
 box('toad_jaw', 0, 9.8, -4.6, 19, 3, 9)
 box('toad_chin', 0, 7.7, -6.4, 15, 2, 11)
 for (const s of sides) {
  const turn = {yaw: -s * 37}
  box('toad_side', s * 6.6, 14.2, -9.4, 8, 5, 6, turn)
  box('toad_lip', s * 6.8, 11.7, -9.7, 9, 1, 6, turn)
  box('toad_jaw', s * 6.2, 9.7, -9, 8, 3, 6, turn)
  box('toad_lip', s * 10.8, 12.3, -4.2, 2, 1, 9, {pitch: -8})
  const dome = [s * 7.6, 18.6, -7.6], look = {yaw: -s * 16, pivot: dome}
  box('toad_dome', ...dome, 8, 7, 8, look)
  box('toad_lid', s * 7.8, 22.2, -8.2, 9, 2, 9, {yaw: -s * 16, roll: -s * 7, pitch: -4})
  box('toad_gland', s * 9.4, 16.2, 2, 5, 4, 8, {yaw: s * 14, pitch: 16})
  box('toad_gland', s * 9.2, 17.8, .8, 3, 3, 5, {yaw: s * 14, pitch: 16})
  box('toad_drum', s * 11.2, 15.6, -2.6, 1, 4, 4)
 }
 for (const s of sides) {
  // The eye bone holds only the eyeball. It pivots on the lower lid, so a blink closes from above.
  const dome = [s * 7.6, 18.6, -7.6]
  bone('eye_' + side(s), s * 9, 16.1, -9.6, 'head')
  box('toad_eye', s * 9.1, 18.5, -9.8, 6, 5, 5, {yaw: -s * 16, pivot: dome})
 }

 // A soft pouch under the chin breathes at rest. The moonlit sac waits inside it.
 bone('throat', 0, 8, -5, 'head')
 box('toad_pouch', 0, 5.9, -7.2, 13, 3, 7)
 box('toad_pouch', 0, 5.3, -7.2, 10, 5, 6)
 box('toad_pouch', 0, 5.6, -7.4, 9, 4, 9)
 bone('sac', 0, 8, -5, 'head')
 box('toad_sac', 0, 5.6, -7.2, 9, 3, 5)
 box('toad_sac', 0, 5.4, -7.2, 7, 5, 5)
 box('toad_sac', 0, 5.6, -7.3, 7, 3, 7)
 box('toad_sac', 0, 5.4, -7.2, 5, 4, 6)

 // The hat tilts to the left, so one eye peeps through its notch.
 bone('pad', .6, 20, 3, 'head')
 const top = [.6, 25, 3], lean = -6
 const tip = ([x, y, z]) => {
  const [dx, dy] = [x - top[0], y - top[1]], a = rad(-lean)
  return [top[0] + dx * cos(a) - dy * sin(a), top[1] + dx * sin(a) + dy * cos(a), z]
 }
 function hat(paint, x, y, z, w, h, d, {pitch = 0, yaw = 0, pivot = [x, y, z]} = {}) {
  const moved = tip(pivot)
  box(paint, x + moved[0] - pivot[0], y + moved[1] - pivot[1], z, w, h, d, {pitch, yaw, roll: lean, pivot: moved})
 }
 hat('vine', .6, 19.5, 3, 2, 11, 2)
 for (let i = 0; i < 10; i++) {
  if (i === 9) continue
  const angle = i * 36, a = rad(angle), long = [8, 9, 11, 12, 11, 12, 11, 12, 10][i]
  const at = r => [top[0] - r * sin(a), top[2] - r * cos(a)]
  const [x, z] = at(2.2 + long / 2), [rx, rz] = at(2.6 + long), droop = [3, 5, 4, 6, 3, 5, 4, 7, 4][i]
  hat('toad_pad:' + i, x, top[1] + i % 2 * .3, z, 9, 1, long, {pitch: -droop, yaw: angle})
  hat('toad_rim:' + i, rx, top[1] + .2 - long * sin(rad(droop)) / 2 + i % 2 * .3, rz, 9, 2, 1, {pitch: 34, yaw: angle})
 }
 hat('toad_pad:9', ...[top[0], top[1] + .4, top[2]], 8, 1, 8, {yaw: 18})
 hat('brass', top[0], top[1] + 1.2, top[2], 8, 1, 8, {yaw: 18})
 hat('collar', top[0], top[1] + 2.4, top[2], 6, 2, 6, {yaw: 18})
 const flower = top[1] + 3
 for (const [radius, total, offset, tilt, w, h, tone] of [[2.4, 6, 0, 56, 5, 6, 0], [1.8, 5, 30, 24, 4, 7, 2]]) {
  for (let i = 0; i < total; i++) {
   const angle = offset + i * 360 / total, x = top[0] - radius * sin(rad(angle)), z = top[2] - radius * cos(rad(angle))
   const cut = round(h * .72), share = round(cut * 100 / h), turn = {pitch: -tilt, yaw: angle, pivot: [x, flower, z]}
   hat('petal:' + tone + ':0:' + share, x, flower + cut / 2, z, w, cut, 2, turn)
   hat('petal:' + tone + ':' + share + ':100', x, flower + (cut + h) / 2, z, w - 2, h - cut, 1, turn)
  }
 }
 hat('pearl', top[0], flower + 3.5, top[2], 2, 7, 2, {yaw: 45})

 // One dew pearl hangs from the low side of the rim.
 const rim = tip([top[0] + 12.6, top[1] - .2, top[2] - 4])
 bone('dew', ...rim, 'pad')
 box('vine', rim[0], rim[1] - 1.2, rim[2], 1, 2, 1)
 box('brass', rim[0], rim[1] - 2.6, rim[2], 2, 1, 2)
 box('toad_dew', rim[0], rim[1] - 4.6, rim[2], 3, 3, 3, {yaw: 45})

 for (const s of sides) {
  const n = '_' + side(s)
  // Forelegs bow out at the elbow and turn in at the wrist.
  bone('leg_front' + n, s * 9, 10, -5)
  box('toad_hide:70:24', s * 11.8, 7.8, -3.6, 5, 7, 6, {roll: s * 16, pitch: 20})
  box('toad_wart', s * 13.6, 9.4, -3, 2, 2, 2, {roll: s * 16, pitch: 20})
  bone('shin_front' + n, s * 13.5, 5.6, -2, 'leg_front' + n)
  box('toad_limb', s * 12.7, 3.8, -4.8, 4, 4, 8, {pitch: -30, yaw: s * 16})
  box('collar', s * 11.9, 2.6, -7, 5, 5, 2, {pitch: -30, yaw: s * 16})
  bone('foot_front' + n, s * 11.5, 1.6, -8.5, 'shin_front' + n)
  box('toad_palm', s * 11.1, 1, -9.6, 5, 2, 4, {yaw: s * 18})
  for (let i = 0; i < 4; i++) {
   const angle = s * (18 + (i - 1.5) * 26), long = [4, 5, 5, 4][i], a = rad(angle), r = 1.6 + long / 2
   box('toad_toe', s * 11.1 - r * sin(a), 1 - i % 2 * .2, -9.8 - r * cos(a), 2, 2 - i % 2, long, {yaw: angle})
  }

  // Hind legs fold in a flat Z: thigh forward, shin back, long webbed foot forward.
  bone('leg_rear' + n, s * 7, 8, 12)
  box('toad_haunch', s * 11.4, 8, 8, 6, 8, 9, {yaw: -s * 12})
  box('toad_hide:72:22', s * 13, 8.4, 2.6, 5, 6, 5, {yaw: -s * 24, pitch: 10})
  box('toad_wart', s * 14, 10, 9.4, 2, 2, 3, {yaw: -s * 12})
  box('toad_wart', s * 13.4, 9.4, 5.6, 2, 2, 2, {yaw: -s * 12})
  bone('shin_rear' + n, s * 14, 8, 2.5, 'leg_rear' + n)
  box('toad_limb', s * 13.7, 5, 8, 4, 4, 12, {pitch: 27, yaw: -s * 8})
  bone('foot_rear' + n, s * 12, 2.2, 13.5, 'shin_rear' + n)
  box('toad_palm', s * 12.7, 1, 10.4, 4, 2, 7, {yaw: -s * 10})
  box('toad_web', s * 14.4, 1, 4.4, 7, 1, 7, {yaw: -s * 14})
  for (let i = 0; i < 4; i++) {
   const angle = -s * (14 + (i - 1.5) * 14), long = [7, 8, 8, 7][i], a = rad(angle), r = 2.4 + long / 2
   box('toad_toe', s * 13.6 - r * sin(a), 1.4 + i % 2 * .2, 7 - r * cos(a), 1, 1, long, {yaw: angle})
  }
 }
}

// Cobalt mottling on pale porcelain, a gland with pores, a hand-drawn face and a veined leaf.
export const paints = ({ramps, styles, hash, flow, glaze, gilt, clamp, cluster, drawing}) => {
 const ease = t => t * t * (3 - 2 * t)
 // Smooth value noise, one lattice point per unit of x and y.
 function cloud(x, y, seed) {
  const [i, j] = [floor(x), floor(y)], [u, v] = [ease(x - i), ease(y - j)], at = (a, b) => hash(i + a, j + b, seed)
  const [up, low] = [0, 1].map(b => at(0, b) + (at(1, b) - at(0, b)) * u)
  return up + (low - up) * v
 }
 const mix = (a, b, t) => [0, 2, 4].map(i => round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')
 const wash = [.2, .42, .64, .84].map(t => mix(ramps.marble[6], ramps.cobalt[5], t))
 // Warm cream for the underside, one step for each marble tone.
 const cream = ramps.marble.map(tone => mix(tone, ramps.gold[5], .3))
 // Low warts in staggered rows, two texels wide: 1 catches the light, 2 is the bead, 3 its shadow.
 function wart({x, y, side}, seed) {
  const row = floor(y / 4), X = x + row % 2 * 2, cell = floor(X / 4)
  if (hash(cell, row, seed + side) < .66) return 0
  const dx = X - cell * 4 - (hash(cell, row, seed + 7) > .5 ? 1 : 0), dy = y - row * 4 - (hash(cell, row, seed + 9) > .5 ? 1 : 0)
  return dx < 0 || dx > 1 || dy < 0 || dy > 1 ? 0 : 1 + dx + dy
 }
 // Underglaze wash: cobalt that sinks into the grain of the porcelain. `high` percent
 // gathers along the top edge and thins to `low` percent at the lower edge, where the skin
 // turns to the cream of the belly.
 function hide(f, high = 60, low = 0, base = 'coat') {
  const {x, y, W, H, side} = f, seed = side * 1.7 + W * .31 + H * .57, fall = min(1, (y + .5) / H * 1.1)
  high = Number(high), low = Number(low)
  const cover = (side === 4 ? high : side === 5 ? 0 : high + (low - high) * ease(fall)) / 100
  const n = cloud(x / 4.2 + seed, y / 3.4 + seed * 2, seed) * .82 + cloud(x / 2, y / 2 + seed, seed + 3) * .18
  const depth = round(clamp((n - .87 + cover) * 122 + (hash(x, y, seed) - .5) * 9, 100) / 12.5) / 8
  const skin = side === 5 ? mix(styles[base](f), ramps.gold[5], .3) : side < 4 && fall > .55 ? mix(styles[base](f), ramps.gold[5], (fall - .55) * .6) : styles[base](f)
  const tone = mix(skin, mix(ramps.cobalt[5], ramps.cobalt[3], depth * .85), depth * .95)
  const bead = side === 5 ? 0 : wart(f, seed)
  return !bead ? tone : bead === 1 ? mix(tone, ramps.marble[7], .6) : mix(tone, ramps.cobalt[bead === 2 ? 5 : 3], bead === 2 ? .2 : .34)
 }
 // Broad dark bands across a leg, like a frog's. They fade towards the underside.
 function banded(f, high, low) {
  const [along] = flow(f), {x, y, side} = f
  const band = 24 * cos((along + hash(x >> 1, y >> 1, side) * 1.4) * PI / 3)
  return hide(f, high + band, low + (side < 4 ? band * .5 : 0))
 }
 // The loose skin of the throat: cream, with folds that run from side to side.
 function throat(f) {
  const {x, y, H, side} = f, n = hash(x >> 1, y, side)
  if (side > 3) return cream[(side === 5 ? 4 : 6) - (hash(x >> 1, y >> 1, 3) > .7 ? 1 : 0)]
  if (hash(x >> 1, y >> 1, side + 11) > .9) return mix(cream[5], ramps.cobalt[5], .24)
  return cream[(y === H - 1 && H > 2 ? 4 : y % 3 === 2 ? 4 : y === 0 ? 7 : 6) - (n > .7 ? 1 : 0)]
 }
 return {
  toad_hide: hide,
  // Cream plates with a shaded groove, a stray freckle here and there.
  toad_belly(f) {
   const [along, across] = flow(f), n = hash(along >> 1, across >> 1, f.side)
   if (along % 3 !== 2 && hash(floor(along / 3), across >> 1, f.side + 4) > .9) return mix(cream[6], ramps.cobalt[5], .26)
   return cream[[6, 5, 3][along % 3] + (n > .74 ? 1 : 0) - (f.side === 5 ? 1 : 0)]
  },
  toad_chin: f => throat(f),
  toad_limb: f => banded(f, 60, 20),
  toad_palm: f => hide(f, 44, 14),
  // A small raised wart of pale glaze on the flanks and thighs.
  toad_wart(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return wash[x === W - 1 ? 2 : 1]
   return x === 0 && y === 0 ? ramps.marble[7] : wash[min(3, x + y + (x === W - 1 || y === H - 1 ? 1 : 0))]
  },
  // Toes end in round tips dipped in glaze.
  toad_toe(f) {
   const [along] = flow(f), {side, x} = f
   if (side === 5) return ramps.marble[hash(x, along) > .6 ? 3 : 4]
   if (side === 1 || along < 1) return ramps.cobalt[side === 4 ? 4 : 2]
   return along < 2 ? wash[1] : ramps.marble[7 - (hash(x, along) > .6 ? 1 : 0)]
  },
  // Pale skin between the toes that ends in a dark scalloped edge.
  toad_web(f) {
   const {x, y, W, H, side} = f
   if (side === 1) return ramps.cobalt[2 + x % 2]
   if (side !== 4) return ramps.marble[(side === 5 ? 4 : 5) - (hash(x >> 1, y) > .65 ? 1 : 0)]
   const edge = H - 1 - y - (x % 3 === 1 ? 1 : 0)
   return edge < 1 ? ramps.cobalt[3] : edge < 2 ? wash[1] : edge < 3 ? wash[0] : ramps.marble[hash(x, y) > .7 ? 5 : 6]
  },
  toad_bead(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return x === 0 && y === H - 1 ? ramps.petal[4] : ramps.cobalt[x < W / 2 && y >= H / 2 ? 5 : 4 - (x === W - 1 || y === 0 ? 1 : 0)]
   return ramps.cobalt[y ? 1 : 3]
  },
  // Pores in offset rows over a pale gland.
  toad_gland(f) {
   const [along, across] = flow(f)
   if (f.side < 5 && along % 3 === 1 && (across + (floor(along / 3) % 2) * 2) % 4 === 1) return ramps.cobalt[f.side === 4 ? 4 : 3]
   return hide(f, 52, 14)
  },
  toad_drum: drawing({base: 'brass', faces: {sides: `
   DEED
   EIJD
   EHID
   CDDC`}}),
  // The lash line of the closed eye waits behind the eyeball.
  toad_dome: drawing({base: 'toad_hide:80:55', faces: {front: `
   ........
   .cddddc.
   cdeeeedc
   kcddddck
   ckkkkkkc
   .bbbbbb.
   ........`, sides: `
   ........
   ........
   ........
   kkk.....
   ........
   ........
   ........`}}),
  toad_lid(f) {
   const {x, y, H, side} = f
   if (side < 4 && y === H - 1) return gilt(f, 3)
   return glaze(f)
  },
  // A toad's pupil is a level bar, and it wraps around the corner of the eyeball.
  toad_eye: drawing({base: 'maw', faces: {front: `
   akkkka
   kIJJIk
   HLkkkI
   HkkkkH
   bGHHGb`, sides: `
   kkkka
   JJIHk
   kkkIH
   kkkHG
   HHGbb`}}),
  // Two small nostrils sit high and wide on the round muzzle.
  toad_muzzle(f) {
   const {x, y, W, side} = f
   if (side === 1 && y === 1 && (x === 1 || x === W - 2)) return ramps.maw[0]
   if (side === 1 && y === 0 && (x === 1 || x === W - 2)) return wash[2]
   return hide(f, 50, 4)
  },
  toad_side: f => hide(f, 60, 6),
  toad_cheek: f => hide(f, 72, 14),
  toad_lip(f) {
   const {x, y, side} = f
   if (side === 5) return ramps.cobalt[0 + (x + y) % 2]
   return ramps.marble[(side === 4 ? 6 : 7) - (hash(x >> 1, y >> 1, side) > .7 ? 1 : 0)]
  },
  // The top row of the lower jaw is the shadow of the closed mouth.
  toad_jaw(f) {
   const {x, y, side} = f
   if (side < 4 && y === 0) return ramps[x % 5 === 2 ? 'cobalt' : 'maw'][0]
   if (side > 3) return cream[hash(x >> 1, y >> 1, side) > .7 ? 3 : 4]
   return cream[y === 1 ? (hash(x >> 1, side) > .5 ? 6 : 5) : hash(x >> 1, side) > .6 ? 5 : 4]
  },
  toad_pouch: f => throat(f),
  // The sac is thin skin with moonlight behind it: pale at the heart, blue at the rim, with fine veins.
  toad_sac(f) {
   const {x, y, W, H, side} = f
   const far = hypot((x + .5 - W / 2) / W * 2, (y + .5 - H * .45) / H * 2)
   if (x === 1 && y === 1 && side < 4) return ramps.glow[5]
   if (side < 4 && far > .5 && (x * 3 + y * 5) % 7 === 0) return ramps.petal[4]
   return far < .45 ? ramps.glow[3] : ramps.petal[far < .8 ? 7 : far < 1.15 ? 6 : 5]
  },
  toad_dew: f => f.side === 4 ? ramps.glow[4] : f.x === 0 && f.y === 0 ? ramps.glow[5] : ramps.glow[clamp(3.6 - f.y, 5)],
  toad_haunch: f => banded(f, 72, 20),
  // One wedge of the lily pad. The front edge of the box is the rim of the leaf.
  toad_pad(f, seed = 0) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.leaf[side === 1 ? 4 : 1]
   const [along, across] = side === 4 ? [y, x] : [H - 1 - y, x], off = abs(across + .5 - W / 2)
   const n = cluster(x + seed * 3, y + seed * 5, W, H)
   if (side === 5) return ramps.leaf[off < 1 ? 2 : (along + round(off)) % 4 === 0 ? 1 : 0]
   if (off < 1) return ramps.leaf[along > H - 3 ? 4 : 5]
   if ((along - round(off * 1.1) + 12) % 4 === 0) return ramps.leaf[4]
   return ramps.leaf[clamp((n > .72 ? 3 : n < .2 ? 2 : 3) - (along < 3 ? 1 : 0) + (along === H - 1 ? 1 : 0), 5)]
  },
  toad_rim(f, seed = 0) {
   const {x, y, side} = f, n = hash(x >> 1, y, Number(seed))
   if (side === 4) return ramps.leaf[n > .4 ? 5 : 4]
   if (side === 3) return ramps.leaf[y ? 3 : 4]
   return ramps.leaf[y ? 1 : n > .5 ? 3 : 2]
  }
 }
}

const legs = sides.flatMap(s => ['front', 'rear'].map(end => ({
 s, end, bones: ['leg_', 'shin_', 'foot_'].map(part => part + end + '_' + side(s)), knee: end === 'front' ? -1 : 1
})))
// Keep all four feet where they stand, or where `spot` puts them. Call it after the body moved.
function stand(p, spot = () => ({})) {
 for (const {bones, knee, s, end} of legs) plant(p, bones, {knee, ...spot(end, s)})
}
// In the air the legs leave the floor for a pose of their own: [pitch, outward yaw] for each
// joint. The hind legs swing around the sides like a frog's kick, never through the floor.
function leap(p, end, amount, pose) {
 for (const {bones, s} of legs.filter(leg => leg.end === end)) bones.forEach((name, i) => {
  p.pose[name].rotation = p.pose[name].rotation.map(v => v * (1 - amount))
  p.turn(name, pose[i][0] * amount, -s * pose[i][1] * amount, 0)
 })
}
// Close an eye by an amount from 0 to 1. At the end the eyeball sinks into its dome, so only the lash line shows.
function shut(p, k, names = ['eye_right', 'eye_left']) {
 const sink = ramp(k, .6, 1)
 for (const name of names) p.grow(name, 1 - .32 * sink, 1 - .9 * k, 1 - .34 * sink)
}
const wink = (u, ...times) => max(...times.map(at => min(1, 1.6 * max(0, 1 - abs(u - at) / .04))))
// A straight line between [time, value] stops, for feet that ride the ground backwards.
function line(u, list) {
 const i = max(1, list.findIndex(([t]) => t >= u)), [[t0, a], [t1, b]] = [list[i - 1], list[i]]
 return a + (b - a) * min(1, max(0, (u - t0) / (t1 - t0)))
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'croak', length: 2.4, gesture: true}, hit(.5), death(2.6)
 ],
 // Two slow breaths. The weight goes to one side while the head looks there, the free hand
 // pats the floor once, then it all comes back.
 idle(p, u) {
  const air = breath(2 * u), lean = hold(u, .3, .44, .68, .86), late = hold(u, .36, .52, .74, .94)
  const pat = hold(u, .47, .53, .55, .59)
  p.move('heart', 1.1 * lean, .4 * air - .2 * lean)
  p.turn('heart', 0, 0, -2 * lean)
  p.grow('body', 1 + .015 * air, 1 + .04 * air, 1 + .012 * air)
  p.turn('head', 1.4 * air + 1.5 * lean, -10 * lean, 2.4 * lean)
  p.grow('throat', 1 + .05 * air, 1 + .22 * air, 1 + .12 * air)
  p.turn('pad', 1.2 * air, 0, -2.4 * late)
  shut(p, wink(u, .2, .76), ['eye_right'])
  shut(p, wink(u, .28, .76), ['eye_left'])
  hang(p, 'dew', 2 * wave(2 * u, .2), 5 * wave(u, .62))
  stand(p, (end, s) => end === 'front' && s < 0 ? {y: 1.5 * pat, toe: 14 * pat} : {})
 },
 // Crouch, kick off with the hind legs stretched out behind, sweep the arms back, reach, land
 // on the hands, then the rump comes down and the belly squashes. While the feet are down they
 // ride back with the ground at one speed, and the body rides with them.
 hop(p, u) {
  const speed = 18, t = (u - .2) / .5, air = t > 0 && t < 1 ? 4 * t * (1 - t) : 0
  const crouch = hold(u, 0, .11, .15, .23), slap = accent(u, .76, .07, .2)
  const ground = (u < .5 ? u : u - 1) * speed
  p.move('heart', 0, 10 * air - 1.1 * crouch - 1.1 * slap, u > .2 && u < .7 ? 3.6 - 7.2 * ramp(u, .2, .7) : 3.6 * ((u < .5 ? u : u - 1) + .05) / .25)
  p.turn('heart', stops(u, [[0, 0], [.12, 5], [.27, 15], [.46, 4], [.63, -12], [.71, -7], [.8, 2], [.92, 0]]))
  p.grow('body', 1 + .035 * crouch + .05 * slap, 1 - .13 * crouch - .15 * slap, 1 + .02 * crouch + .02 * slap)
  p.move('head', 0, -1.3 * crouch - .8 * slap)
  p.turn('head', stops(u, [[0, 0], [.12, 3], [.29, -10], [.5, -2], [.65, 10], [.77, -5], [.89, 2], [1, 0]]))
  p.grow('throat', 1 + .08 * crouch + .1 * slap, 1 - .16 * crouch - .2 * slap, 1 + .05 * crouch + .1 * slap)
  shut(p, .5 * slap)
  // The pad floats at the top of the jump and comes down after the toad.
  p.move('pad', 0, stops(u, [[.3, 0], [.52, 2], [.66, 2.4], [.82, 0], [.87, .6], [.93, 0]]))
  p.turn('pad', stops(u, [[.13, 0], [.27, -2], [.5, 4], [.68, 9], [.82, -1.5], [.92, 1], [1, 0]]), 0, stops(u, [[.3, 0], [.6, 5], [.82, -2], [.94, 0]]))
  hang(p, 'dew', stops(u, [[0, 2], [.14, 0], [.32, 22], [.6, -12], [.8, 18], [.92, -4], [1, 2]]))
  const push = hold(u, .16, .3, .36, .5)
  stand(p, end => end === 'front' ? {z: 1 + ground} : {z: .4 + ground, y: stops(u, [[.5, 0], [.62, 2.2], [.77, 0]]), toe: -26 * push})
  const tuck = hold(u, .22, .36, .44, .58), reach = hold(u, .46, .58, .63, .7)
  leap(p, 'front', hold(u, .18, .26, .61, .68), [[-72 * tuck + 24 * reach, 0], [-4 * tuck + 6 * reach, 0], [-34 * tuck + 4 * reach, 0]])
  const kick = hold(u, .26, .4, .5, .7)
  leap(p, 'rear', kick, [[0, 108], [-18, -112], [0, 166]])
  for (const s of sides) {
   p.move('leg_front_' + side(s), s * .7 * tuck, 0, .3 * tuck)
   p.move('leg_rear_' + side(s), s * .6 * kick, 0, .7 * kick)
  }
 },
 // Separate beats: a breath in, the note, and the pad answers. Then all of it again, smaller.
 croak(p, u) {
  const breathe = hold(u, .02, .14, .17, .24) + .7 * hold(u, .5, .58, .6, .67)
  const note = hold(u, .17, .25, .33, .42) + .62 * hold(u, .61, .68, .74, .83)
  const answer = hold(u, .33, .4, .43, .53) - .7 * hold(u, .74, .81, .84, .96)
  p.move('heart', 0, .5 * breathe + 1.7 * note, 1.2 * breathe - .4 * note)
  p.turn('heart', -3 * breathe + 7 * note)
  p.grow('body', 1 + .05 * breathe - .02 * note, 1 + .12 * breathe - .03 * note, 1 + .04 * breathe)
  p.turn('head', -5 * breathe + 8 * note)
  p.grow('throat', 1 + .06 * breathe - .08 * note, 1 + .2 * breathe - .1 * note, 1 + .1 * breathe - .1 * note)
  p.grow('sac', 1 + .6 * note, 1 + .7 * note, 1 + .72 * min(1, 1.6 * note))
  shut(p, .55 * note)
  p.move('pad', 0, 1.6 * abs(answer))
  p.turn('pad', -2 * breathe, 0, 8 * answer)
  hang(p, 'dew', 2 * wave(0, .2), 5 * wave(0, .62) * (1 - ramp(u, 0, .1) + ramp(u, .9, 1)) + 12 * (hold(u, .38, .45, .48, .6) - .7 * hold(u, .79, .86, .88, .99)))
  stand(p)
 },
 // A blow from the front left: it flinches down and away with both eyes shut, then recovers.
 hit(p, u) {
  const k = accent(u, .16, .16, .7), late = accent(u, .32, .24, .6)
  p.move('heart', -1 * k, .9 * k, 2.2 * k)
  p.turn('heart', -2 * k, 0, 3 * k)
  p.grow('body', 1 + .03 * k, 1 - .09 * k, 1)
  p.turn('head', -3 * k, 10 * k, 3 * k)
  p.grow('throat', 1 + .08 * k, 1 + .1 * k, 1 + .1 * k)
  shut(p, max(0, min(1, 1.5 * k)))
  p.move('pad', 0, 1.4 * late)
  p.turn('pad', 9 * late, 0, -9 * late)
  hang(p, 'dew', -16 * late, -20 * late)
  stand(p)
 },
 // It puffs up, sways both ways, lets the air go and slumps flat. The pad tips over its eyes last.
 death(p, u) {
  const puff = ramp(u, .02, .2) * (1 - ramp(u, .48, .64)), sway = hold(u, .18, .27, .29, .38) - .8 * hold(u, .3, .4, .43, .54)
  const fall = drop(u, .5, .66), thud = accent(u, .67, .02, .12), rest = ramp(u, .52, .7)
  const slide = ramp(u, .74, .9), rise = ramp(u, .7, .82), nod = accent(u, .9, .03, .08)
  p.move('heart', 1.6 * sway, 1.8 * puff - .9 * fall, 0)
  p.turn('heart', 5 * puff - 1 * fall, 0, -6 * sway)
  p.grow('body', 1 + .07 * puff + .03 * rest, 1 + .16 * puff - .2 * rest - .06 * thud, 1 + .04 * puff)
  p.turn('head', 3 * puff - 4 * rest - 1.5 * thud, 0, -3 * sway + 1.6 * rest)
  p.move('head', 0, -.8 * rest)
  // The skin of the throat takes the air here. The moonlit sac stays inside.
  p.grow('throat', 1 + .3 * puff + .1 * rest, 1 + .5 * puff - .55 * rest, 1 + .4 * puff)
  p.grow('sac', 1 - .1 * rest, 1 - .6 * rest, 1 - .1 * rest)
  shut(p, max(0, ramp(u, .56, .7)))
  p.move('pad', 0, .8 * puff + 1.2 * accent(u, .69, .05, .1) + 3.4 * rise, -8.5 * slide)
  p.turn('pad', 2 * puff - 25 * slide - 2 * nod, 0, 4 * sway + 5 * slide)
  hang(p, 'dew', 14 * wobble(u, .7, 5, 9), 10 * sway)
  stand(p, (end, s) => ({x: s * (end === 'front' ? 3.8 : 2) * rest, z: (end === 'front' ? -2.4 : 2.6) * rest, turn: -s * (end === 'front' ? 14 : 16) * rest}))
 }
}
