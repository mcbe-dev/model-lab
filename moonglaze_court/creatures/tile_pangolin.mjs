import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {sin, cos, abs, floor, PI} = Math
export const id = 'tile_pangolin'

export const paints = ({drawing, styles, ramps, flow, hash}) => ({
 // One course of roof tiles. The glaze darkens where the course ahead covers it, and every
 // rounded end shows bare porcelain, or gold where the ridge was mended.
 tile_course(f, trim = 'marble') {
  const {x, y, W, H, side} = f, end = trim === 'gold' ? ramps.gold : ramps.marble
  if (side === 5) return ramps.cobalt[hash(x >> 1, y >> 1) > .6 ? 1 : 0]
  const lateral = side === 0 || side === 2, across = lateral ? y : x, wide = lateral ? H : W
  const key = lateral ? (y + 1) % 3 === 0 ? 2 : 0 : floor(abs(across + .5 - wide / 2)) % 3, joint = key === 2 && wide > 3
  if (side === 3) return y === 0 ? end[trim === 'gold' ? 4 : 7] : y === 1 && !joint ? end[trim === 'gold' ? 2 : 4] : ramps.cobalt[joint ? 0 : 1]
  if (side === 1) return ramps.cobalt[joint ? 0 : 1]
  const [along] = flow(f), left = (lateral ? W : H) - 1 - along
  if (left === 0) return joint ? ramps.cobalt[0] : end[trim === 'gold' ? 4 : 6]
  // A long face shows the course ahead as well, with its joints staggered.
  if (left > 2) return ramps.cobalt[(lateral ? y % 3 === 0 : key === 0) ? 1 : left === 3 ? 4 : 2]
  if (joint) return ramps.cobalt[0]
  const n = hash(floor((across + .5 - wide / 2) / 3) + 9, side, W + H * 3)
  return ramps.cobalt[Math.min(5, (left === 1 ? 4 : left === 2 ? 3 : 2) + (n > .7 ? 1 : 0) + (side === 4 && key === 0 && left < 3 ? 1 : 0))]
 },
 tile_skull: drawing({base: 'coat', faces: {
  front: `
   cddddc
   7cddc7
   667766
   566665
   556655`,
  sides: `
   dddcc
   7cddc
   667cc
   66677
   55666`,
  top: `
   dcccd
   ddcdd
   cdddc
   dcdcd
   cdddc`
 }}),
 tile_eye: drawing({base: 'coat', faces: {
  front: `
   kk
   Lk
   ks`,
  sides: `
   kk
   kk
   sk`
 }}),
 tile_muzzle: drawing({base: 'coat', faces: {
  top: `
   7667
   7777
   6776
   6776`,
  sides: `
   7777
   7766
   bb56`
 }}),
 tile_snout: drawing({base: 'coat', faces: {
  sides: `
   777
   b66`
 }}),
 tile_ear: drawing({base: 'coat', faces: {sides: `
   77
   7v
   6u`}})
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A pangolin that grew its scales from fallen roof tiles. When a lantern goes out it rolls into a glazed ball and waits for the light to return.',
  role: 'Creature', health: 24, collision: {width: .8, height: .9}, yaw: .76, pitch: .26
 })
 // The spine hinges along the belly, so the back opens like a fan when it rolls up.
 bone('heart', 0, 4.6, 0, null)
 box('coat', 0, 7.7, 0, 7, 7, 6)
 box('plates', 0, 4.1, 0, 5, 2, 7)
 bone('chest', 0, 4.6, -2.6)
 box('coat', 0, 7.1, -4.6, 6, 6, 5)
 box('plates', 0, 3.8, -4.4, 4, 2, 5)
 bone('hips', 0, 4.6, 2.6)
 box('coat', 0, 7.2, 5, 6, 6, 6)
 box('plates', 0, 3.9, 4.9, 4, 2, 6)

 // Two courses of tiles over each part of the back, hung on their own bone so they can rattle.
 const courses = {chest: [[-5.9, 9.4, 4], [-3.5, 10.6, 5]], heart: [[-1, 11.4, 6], [1.5, 11.6, 6, .3]], hips: [[4, 10.9, 5], [6.4, 9.6, 4]]}
 for (const [part, rows] of Object.entries(courses)) {
  bone('tiles_' + part, 0, 8, rows[0][0], part)
  for (const [z, y, w, more = 0] of rows) {
   const out = w / 2 + more
   box('tile_course:gold', 0, y, z, w, 2, 5, {pitch: -13})
   for (const s of sides) {
    box('tile_course', s * (out + .8), y - 1.1, z, 3, 2, 5, {pitch: -11, roll: -s * 38})
    box('tile_course', s * (out + 1.5), y - (w < 5 ? 3.3 : 3.8), z, 2, w < 5 ? 4 : 5, 5, {yaw: s * 9, roll: -s * 9})
   }
  }
 }

 bone('neck', 0, 5.6, -6.6, 'chest')
 box('coat', 0, 7.1, -7.6, 5, 5, 3)
 box('tile_course', 0, 9.4, -7.8, 5, 2, 4, {pitch: -14})
 bone('head', 0, 6, -8.8, 'neck')
 box('tile_skull', 0, 7.5, -10.8, 6, 5, 5)
 box('tile_course:gold', 0, 10.1, -10.5, 4, 1, 4, {pitch: -7})
 box('tile_muzzle', 0, 6.4, -14.2, 4, 3, 4, {pitch: -8})
 box('tile_snout', 0, 5.7, -16.9, 2, 2, 3, {pitch: -5})
 box('nose', 0, 6, -18.4, 2, 1, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 8.8, -9, 'head')
  box('tile_ear', s * 3.5, 9, -9, 1, 3, 2, {roll: -s * 16, yaw: s * 24})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.3, 7.8, -12.6, 'head')
  box('tile_eye', s * 2.35, 7.8, -12.65, 2, 3, 2)
 }

 // A broad tail that sinks to the floor and lifts its lantern again at the tip.
 let at = [6, 7.6], parent = 'hips'
 for (const [i, [w, h, rise]] of [[7, 4, -13], [6, 4, -15], [5, 3, -9], [4, 3, 3], [3, 2, 18]].entries()) {
  const a = rise * PI / 180, on = (far, up = 0) => [at[0] + sin(a) * far + cos(a) * up, at[1] + cos(a) * far - sin(a) * up]
  bone('tail_' + i, 0, ...at, parent)
  parent = 'tail_' + i
  box('plates', 0, ...on(2.2, -h / 2 + 1), w - 2, 2, 5, {pitch: -rise})
  box('tile_course' + (i % 2 ? '' : ':gold'), 0, ...on(2.4, 1), w, h - 1, 6, {pitch: -rise - 7})
  if (i < 4) for (const s of sides) box('tile_course', s * (w / 2 + .2), ...on(2.6, .2), 2, h - 1, 5, {pitch: -rise - 3, yaw: s * 9, roll: -s * 12})
  if (i === 4) box('pearl', 0, ...on(6, .8), 3, 3, 3, {pitch: -rise})
  at = on(2.9)
 }

 for (const s of sides) {
  const n = side(s)
  bone('leg_front_' + n, s * 3.1, 8, -5.4, 'chest')
  box('coat:cobalt', s * 3.4, 6, -5, 3, 5, 4, {pitch: -12})
  bone('shin_front_' + n, s * 3.5, 4.4, -4.2, 'leg_front_' + n)
  box('coat:cobalt', s * 3.6, 3.2, -4.6, 2, 3, 3, {pitch: 18})
  bone('paw_front_' + n, s * 3.6, 1.9, -5.4, 'shin_front_' + n)
  box('paw', s * 3.6, 1.2, -5.5, 3, 2, 3)
  // Digging claws: a long one between two short ones.
  box('ivory', s * 3.6, 1, -7.8, 1, 2, 3, {pitch: -12})
  for (const e of sides) box('ivory', s * 3.6 + e * 1.3, .7, -7.2, 1, 1, 2, {yaw: -e * 8})
  bone('leg_rear_' + n, s * 3.1, 8, 5, 'hips')
  box('scale:cobalt:petal', s * 3.6, 6, 5.6, 3, 5, 5, {pitch: -10})
  bone('shin_rear_' + n, s * 3.5, 4.2, 6.9, 'leg_rear_' + n)
  box('coat:cobalt', s * 3.6, 3, 6.3, 2, 3, 3, {pitch: 20})
  bone('paw_rear_' + n, s * 3.6, 1.8, 5.8, 'shin_rear_' + n)
  box('paw', s * 3.6, 1, 5.2, 3, 2, 4)
 }
}

const tail = [0, 1, 2, 3, 4].map(i => 'tail_' + i), eyes = ['eye_right', 'eye_left'], tiles = ['tiles_chest', 'tiles_heart', 'tiles_hips']
const leg = (name, s, delay) => ({bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), knee: -1, s, rear: name === 'rear', delay})
const legs = [leg('rear', -1, 0), leg('front', -1, .75), leg('rear', 1, .5), leg('front', 1, .25)]
// Turn a planted leg towards a tucked pose by `k`.
function tuck(p, l, k, angles) {
 l.bones.forEach((name, i) => {
  const [pitch, yaw, roll] = angles[i], r = p.pose[name].rotation, to = [-pitch, yaw * l.s, -roll * l.s]
  to.forEach((v, n) => { r[n] += (v - r[n]) * k })
 })
}
const folded = {front: [[30, 0, -8], [-74, 0, 0], [30, 0, 0]], rear: [[-34, 0, -6], [70, 0, 0], [-40, 0, 0]]}
// Roll up by `k`, each part a little after the one before it.
function roll(p, body, head, wrap) {
 p.turn('chest', -34 * body)
 p.turn('hips', 36 * body)
 p.turn('neck', -34 * head)
 p.turn('head', -66 * head)
 tail.forEach((name, i) => p.turn(name, [45, 50, 48, 40, 52][i] * wrap(i)))
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(2.9, .64)},
  {key: 'curl', length: 3.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  // Sniffs to one side, then the other. The breath runs through the tiles from front to back.
  const look = stops(u, [[.1, 0], [.18, 1], [.36, 1], [.46, -.8], [.62, -.8], [.72, 0]])
  const sniff = hold(u, .18, .22, .32, .36) + hold(u, .46, .5, .58, .62)
  p.move('heart', .3 * wave(u, .1), -.3 + .2 * wave(u, 0, 2))
  p.turn('chest', 1.4 * wave(u, .02, 2), 5 * look)
  p.turn('hips', -1.2 * wave(u, .1, 2), -2 * look)
  p.turn('head', 3 * wave(u, .1, 2) + 7 * sniff + 2.4 * sniff * wave(u, 0, 10), 24 * look, -7 * look)
  tiles.forEach((name, i) => p.turn(name, -2.6 * wave(u, .06 + i * .12, 2)))
  p.turn('ear_right', 0, -20 * accent(u, .8, .02, .06))
  p.turn('ear_left', 0, 20 * accent(u, .85, .02, .06))
  tail.forEach((name, i) => p.turn(name, -[0, .5, 1, 5, 12][i] * hold(u, .55, .7, .86, .98), (1.5 + 1.6 * i) * wave(u, .1 + i * .09)))
  blink(p, eyes, u, [.14, .43, .9], .022)
  for (const l of legs) plant(p, l.bones, {knee: -1})
 },
 walk(p, u) {
  // A rolling amble: one wave runs from the shoulders to the pearl.
  p.move('heart', .5 * wave(u, .12), -.8 + .35 * wave(u, .1, 2))
  p.turn('heart', 0, 2 * wave(u, .2), 3.5 * wave(u, .1))
  p.turn('chest', -2 + 1.5 * wave(u, .15, 2), 7 * wave(u, .02), -2 * wave(u, .1))
  p.turn('hips', 1.5 * wave(u, .35, 2), 7 * wave(u, .34), 2 * wave(u, .2))
  p.turn('head', -3 + 3 * wave(u, .3, 2), -9 * wave(u, .02), -2 * wave(u, .1))
  tiles.forEach((name, i) => p.turn(name, -2 - 2.4 * wave(u, .2 + i * .12, 2)))
  tail.forEach((name, i) => p.turn(name, [-6, -2, 2, 2, -2][i] + 1.5 * wave(u, .3 + i * .1, 2), (4 + 1.6 * i) * wave(u, .4 + i * .11)))
  pace(p, u, legs, {duty: .64, reach: 2.9, raise: 1.5, roll: 12})
 },
 curl(p, u) {
  // Startled, it folds up from the nose, wraps the tail round, rocks once and waits.
  // Then the tail lets go first and a shake drops every tile back into place.
  const start = accent(u, .06, .05, .07)
  const body = ramp(u, .13, .3) * (1 - ramp(u, .7, .84)), head = ramp(u, .08, .2) * (1 - ramp(u, .77, .9))
  // The tail curls from its tip and tucks under last, then opens from its root, so it never props the body up.
  const wrap = i => ramp(u, .2 - i * .032, .33 - i * .032) * (1 - ramp(u, .63 + i * .032, .75 + i * .032))
  const raise = accent(u, .18, .1, .12) + accent(u, .77, .09, .13)
  const rock = 20 * wobble(u, .35, 7, 11), shake = hold(u, .87, .89, .92, .97) * wave(u, .02, 18)
  p.move('heart', 0, -.2 * body, .12 * rock)
  // It rises on its hind legs to make room for the nose, and again when it comes out.
  p.turn('heart', 26 * (accent(u, .17, .08, .12) + accent(u, .83, .09, .1)) - rock - 6 * body + 3 * start, 0, 2.5 * shake)
  roll(p, body, head, wrap)
  p.turn('head', 12 * start - 4 * accent(u, .56, .03, .05), 0, 5 * shake)
  tiles.forEach((name, i) => p.turn(name, -5 * body - 3 * start, 0, 4 * hold(u, .87 + i * .012, .89 + i * .012, .92 + i * .012, .97 + i * .01) * wave(u, .02 + i * .1, 18)))
  tail.forEach((name, i) => p.turn(name, -[38, 14, 0, 0, 0][i] * raise, (2 + i) * shake))
  blink(p, eyes, u, [.09, .9], .03)
  for (const l of legs) {
   plant(p, l.bones, {knee: -1})
   tuck(p, l, ramp(u, .12, .26) * (1 - ramp(u, .72, .84)), folded[l.rear ? 'rear' : 'front'])
  }
  p.land(1)
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7), late = accent(u, .38, .3, .6)
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 3 * k, 0, 4 * k)
  p.turn('chest', -9 * k, 5 * k)
  p.turn('head', -16 * k, 10 * k)
  for (const name of tiles) p.turn(name, -7 * late)
  tail.forEach((name, i) => p.turn(name, -4 * k, (4 + 2 * i) * late))
  for (const l of legs) plant(p, l.bones, {knee: -1})
 },
 death(p, u) {
  // The legs give, it topples onto its side, half curls there and comes undone. The pearl lands last.
  const sag = ramp(u, 0, .14), tip = drop(u, .1, .33), limp = i => ramp(u, .5 + i * .035, .7 + i * .035)
  const half = ramp(u, .2, .42), thud = wobble(u, .33, 5, 17)
  p.move('heart', 0, 0, 1.5 * tip)
  p.turn('heart', -3 * sag * (1 - tip), 0, 6 * sag + 80 * tip - 6 * thud)
  roll(p, .75 * half * (1 - .7 * limp(0)), .1 * sag + .8 * half * (1 - .75 * limp(0)), i => .72 * half * (1 - (.7 + .06 * i) * limp(i)))
  // Thinner than the body, head and tail sag from it until they touch the floor.
  p.turn('neck', 0, 6 * limp(0))
  p.turn('head', 4 * wobble(u, .7, 4, 14), 6 * limp(0))
  for (const name of tiles) p.turn(name, -9 * accent(u, .35, .03, .14) - 2 * limp(1))
  tail.forEach((name, i) => p.turn(name, 0, -[5, 4, 3, 2, 0][i] * limp(i) + 5 * wobble(u, .35 + i * .02, 4, 13) - 4 * wobble(u, .72 + i * .035, 5, 22)))
  for (const l of legs) {
   plant(p, l.bones, {knee: -1, x: l.s * .8 * sag})
   const loose = l.rear ? [[-14, 0, -4], [34, 0, 0], [-38, 0, 0]] : [[20, 0, -4], [-30, 0, 0], [-26, 0, 0]], late = l.s > 0 ? .06 : 0
   tuck(p, l, ramp(u, .14, .34), folded[l.rear ? 'rear' : 'front'])
   tuck(p, l, ramp(u, .48 + late, .7 + late), loose)
  }
  for (const name of eyes) p.grow(name, 1, 1 - .85 * ramp(u, .5, .66), 1)
  p.land(1)
 }
}
