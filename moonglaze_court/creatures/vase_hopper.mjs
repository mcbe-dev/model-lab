import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, ramp, stops, hold, accent, wobble, drop, stride, strideLength, hit, death} from '../curves.mjs'
import {blink} from '../limbs.mjs'

const {sin, cos, PI, max} = Math
export const id = 'vase_hopper'

// Blue and white ware. Every course is two crossed boxes, so each band repeats over a face
// that is a multiple of its motif and the scallops meet at the corners.
const tiled = (rows, width) => rows.map(r => r.repeat(width / r.length))
const collar = ['cddc', '.bb.', '....'], line = ['c..c']
const scroll = `
 .c...cc...c.
 ..c.cssc.c..
 .csccttccsc.
 .cssdttdssc.
 ..cdssssdc..
 c...cccc...c`.trim().split('\n').map(r => r.trim())
// Bare porcelain keeps the face readable: only the cheeks and a small smile.
const smile = `
 ............
 ............
 ............
 ............
 st..k..k..ts
 .....kk.....`.trim().split('\n').map(r => r.trim())
const blank = Array(6).fill('....')

export const paints = ({drawing, styles}) => {
 const slip = 'coat:marble:0'
 // Glaze pools on the ledge that each course leaves above itself.
 const ware = faces => {
  const art = drawing({base: slip, faces})
  return f => f.side === 4 ? styles.glaze(f) : art(f)
 }
 const panel = (body, width) => [...tiled(collar, width), ...(body[0].length === width ? body : tiled(body, width)), ...tiled(line, width)].join('\n')
 // Lappets three texels wide, laid out from the middle of the face.
 const lappet = width => ['.c.', '.d.', 'cdc', 'cec'].map(r => Array.from({length: width}, (_, x) => r[Math.floor(Math.abs(x + .5 - width / 2)) % 3]).join('')).join('\n')
 return {
  vase_face: ware({front: panel(smile, 12), back: panel(scroll, 12), sides: panel(blank, 16)}),
  vase_eye: drawing({base: 'maw', faces: {front: 'kkk\nLkk\nkkk\nbHc'}}),
  vase_side: ware({sides: panel(scroll, 12), front: panel(blank, 16), back: panel(blank, 16)}),
  vase_lappet: f => ware({sides: lappet(f.W), front: lappet(f.W), back: lappet(f.W)})(f),
  vase_neck: drawing({base: slip, faces: Object.fromEntries(['front', 'back', 'sides'].map(k => [k, 'c..c\nbc.b\nbccb\nbddb']))})
 }
}

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A plum vase that woke when the moon fell into the pool. It hops after visitors, and its lid rattles every time it lands.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.9}, yaw: .62, pitch: .2
 })
 // The heart sits on the floor and tilts the vase; `ware` turns it about its own axis.
 bone('heart', 0, 0, 0, null)
 bone('ware', 0, 0, 0)
 // A course is round because the second box is turned a quarter; it sits a hair lower.
 const course = (paint, y, w, h, cut, across = paint) => {
  box(paint, 0, y, 0, w - cut, h, w)
  box(across, 0, y - .3, 0, w, h, w - cut)
 }
 course('ivory', 1.3, 8, 2, 3)
 course('glaze', 2.9, 10, 2, 3)
 course('vase_lappet', 5.4, 14, 4, 4)
 course('vase_face', 11.8, 16, 10, 4, 'vase_side')
 course('glaze', 17.5, 14, 2, 4)
 course('glaze', 18.7, 11, 1, 3)
 box('brass', 0, 19.5, 0, 7, 1, 7)
 course('vase_neck', 21, 6, 4, 2)
 box('brass', 0, 23.2, 0, 8, 1, 8)
 // Moonlight fills the vase. It shows only while the lid is up.
 box('pearl', 0, 23.6, 0, 4, 1, 4)
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.5, 11.8, -7.8, 'ware')
  box('vase_eye', s * 3.5, 11.8, -7.85, 3, 4, 1)
 }
 for (const s of sides) {
  bone('handle_' + side(s), s * 3, 21.4, 0, 'ware')
  box('glaze', s * 4.7, 21.7, 0, 4, 2, 1)
  box('glaze', s * 6.6, 20.4, 0, 2, 4, 2)
  box('brass', s * 7.5, 18.7, 0, 2, 1, 1)
 }
 bone('lid', 0, 23.7, 0, 'ware')
 course('ivory', 24.7, 10, 2, 3)
 box('glaze', 0, 25.9, 0, 6, 1, 6)
 box('brass', 0, 26.7, 0, 4, 1, 4)
 bone('stem', 0, 26.5, 0, 'lid')
 box('vine', 0, 28.4, 0, 2, 4, 2)
 bone('flower', 0, 29.6, 0, 'stem')
 lotus(0, 29.6, 0)
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: 1, loop: true, travel: true, stride: strideLength(3.4, .58)},
  {key: 'spin', length: 2, gesture: true}, hit(), death(2.4)
 ],
 // Tilt on the rim of the foot ring: the low edge stays on the floor.
 tilt(p, pitch, roll, up = 0) {
  const [a, b] = [pitch, roll].map(v => sin(v * PI / 180))
  const rim = [[4, 2.5], [2.5, 4]].map(([x, z]) => x * Math.abs(b) + z * Math.abs(a))
  p.turn('heart', pitch, 0, roll)
  p.move('heart', 0, max(...rim) + up)
 },
 arms(p, up) {
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, s * up)
 },
 idle(p, u) {
  // It rocks on its foot ring, blinks, then leans back to admire its own flower.
  const gaze = hold(u, .52, .64, .8, .92), rest = 1 - hold(u, .4, .52, .9, .99)
  motion.tilt(p, 1.6 * wave(u, .1) * rest + 6 * gaze, 2.6 * wave(u, 0, 2) * rest + 2 * gaze)
  p.turn('stem', -9 * gaze + 3 * wave(u, .3), 0, 4 * wave(u, .12, 2) * rest)
  p.turn('flower', -16 * gaze + 3 * wave(u, .4), 0, 5 * wave(u, .2, 2) * rest)
  motion.arms(p, 3 * wave(u, .15, 2) * rest + 16 * gaze)
  p.move('lid', 0, .5 * accent(u, .93, .02, .03))
  p.turn('lid', 0, 0, -3 * accent(u, .93, .02, .03))
  blink(p, ['eye_right', 'eye_left'], u, [.22, .3, .71])
 },
 hop(p, u) {
  // Off the front edge, over, and down on the back edge. While it stands, it stays put on the ground.
  const {fore} = stride(u, .3, .58), t = (u - .28) / .42, air = t > 0 && t < 1 ? sin(PI * t) : 0
  const pitch = stops(u, [[0, 0], [.14, 7], [.28, -13], [.46, -5], [.7, 9], [.84, -4], [.97, 0]])
  motion.tilt(p, pitch, 0, 7 * air)
  p.move('heart', 0, 0, -3.4 * fore)
  p.move('lid', 0, stops(u, [[.3, 0], [.56, 1.6], [.7, 2], [.78, 0], [.85, 1], [.91, 0], [.95, .3], [.99, 0]]))
  p.turn('lid', stops(u, [[.3, 0], [.6, -5], [.78, 2], [.86, -3], [.95, 0]]), 0, stops(u, [[.7, 0], [.8, 4], [.9, -3], [.99, 0]]))
  const whip = stops(u, [[0, -8], [.12, -2], [.32, 15], [.5, 8], [.72, -3], [.84, -20], [1, -8]])
  p.turn('stem', .7 * whip)
  p.turn('flower', stops(u, [[0, -14], [.14, -6], [.38, 18], [.56, 12], [.78, -4], [.9, -20], [1, -14]]))
  motion.arms(p, stops(u, [[0, 0], [.14, -8], [.4, 42], [.6, 34], [.76, -10], [.9, 5], [1, 0]]))
 },
 spin(p, u) {
  // The coin spin: wind up, whirl, sink into a slower and lower precession, stand and shake.
  const whirl = hold(u, .16, .34, .5, .74), lean = stops(u, [[.12, 0], [.3, 15], [.52, 11], [.72, 7], [.86, 2.5], [.96, 0]])
  const round = 2 * PI * 3.5 * stops(u, [[.12, 0], [.5, .5], [1, 1]])
  motion.tilt(p, lean * cos(round) - 5 * hold(u, .02, .1, .12, .2), lean * sin(round), 1.5 * whirl * sin(PI * ramp(u, .16, .4)))
  p.turn('ware', 0, stops(u, [[0, 0], [.14, -38], [.68, 735], [.78, 714], [.88, 720]]))
  p.turn('stem', 22 * whirl - 10 * hold(u, .02, .12, .14, .22), 0, 7 * wobble(u, .7, 7, 9))
  p.turn('flower', 30 * whirl, 0, 14 * wobble(u, .72, 7, 8))
  motion.arms(p, -10 * hold(u, .02, .12, .14, .22) + 58 * whirl + 14 * wobble(u, .72, 7, 8))
  p.move('lid', 0, .8 * whirl + 1.3 * accent(u, .8, .04, .05) + .6 * accent(u, .9, .03, .04))
  p.turn('lid', 0, -50 * whirl, 5 * wobble(u, .76, 7, 8))
  blink(p, ['eye_right', 'eye_left'], u, [.13, .92], .05)
 },
 hit(p, u) {
  const k = stops(u, [[0, 0], [.25, 1], [.65, -.22], [1, 0]]), late = stops(u, [[0, 0], [.4, 1], [.75, -.2], [1, 0]])
  motion.tilt(p, 13 * k, 5 * k)
  p.move('lid', 0, 2.4 * max(0, late))
  p.turn('lid', -9 * late, 0, -6 * late)
  p.turn('stem', -14 * k + 6 * late)
  p.turn('flower', -18 * late)
  motion.arms(p, 38 * late)
  blink(p, ['eye_right', 'eye_left'], u, [.25], .35)
 },
 death(p, u) {
  // It totters round its rim, goes over, rolls onto its back and rocks to rest. The lid comes loose
  // and the flower sinks to the floor last.
  const fall = 90 * drop(u, .3, .48) - 7 * accent(u, .53, .05, .06)
  const turn = stops(u, [[.04, 0], [.34, -34], [.48, -40], [.68, -99], [.78, -85], [.86, -92], [.92, -90]])
  p.turn('heart', stops(u, [[0, 0], [.1, 7], [.22, -7], [.32, 0]]), 0, stops(u, [[0, 0], [.08, -4], [.18, -9], [.3, 0]]) + fall)
  p.turn('ware', 0, turn)
  p.move('heart', 0, 0, 8 * max(0, -40 - turn) * PI / 180)
  const loose = smooth((u - .46) / .12), rest = smooth((u - .62) / .26)
  p.move('lid', 0, 1.4 * loose, .5 * loose)
  p.turn('lid', 7 * loose + 5 * wobble(u, .5, 5, 9))
  p.turn('stem', 9 * rest - 15 * loose, 0, 16 * hold(u, .3, .46, .5, .66) + 6 * wobble(u, .5, 5, 8))
  p.turn('flower', 14 * rest - 18 * loose - 5 * wobble(u, .84, 6, 20), 0, 20 * hold(u, .32, .5, .54, .72))
  motion.arms(p, 30 * hold(u, .04, .12, .4, .5) - 8 * rest)
  for (const s of sides) p.grow('eye_' + side(s), 1, 1 - .88 * smooth((u - .5) / .2), 1)
  p.land(1, /^ware$/)
 }
}
