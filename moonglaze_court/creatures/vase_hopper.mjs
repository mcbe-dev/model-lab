import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, ramp, stops, hold, accent, wobble, drop, stride, strideLength, hit, death} from '../curves.mjs'
import {blink} from '../limbs.mjs'

const {sin, cos, PI, max} = Math
export const id = 'vase_hopper'

// Blue and white ware in the shape of a meiping: small foot, high round shoulder, slim neck.
// The body is an octagon, so a pattern has to work on sides eight wide and corners six wide.
const face = `
 ........
 ........
 ........
 ........
 ........
 ..k..k..
 ts.kk.st
 ........`
// An open lotus on each side and a bud with leaves on each rear corner.
const lotus_side = `
 ........
 ........
 ...bb...
 bb.tt.bb
 btbttbtb
 bstbbtsb
 .bssssb.
 b.bbbb.b`
const lotus_bud = `
 ......
 ..bb..
 .bttb.
 .bssb.
 ..bb.b
 b.b.bb
 bbb.b.
 .bbbb.`
const calm = `
 ......
 ......
 ......
 ......
 ......
 ......
 ......
 ......`

export const paints = ({drawing, styles, hash}) => {
 const slip = 'coat:marble:0'
 const sided = faces => drawing({base: slip, faces})
 return {
  vase_face: sided({front: face, back: lotus_side}),
  vase_side: sided({sides: lotus_side}),
  vase_corner: sided({front: calm, back: lotus_bud}),
  vase_foot: sided({front: '.......\n.......\nccccccc\n.......'}),
  vase_eye: drawing({base: 'maw', faces: {front: 'kkk\nLkk\nkkk\nbHc'}}),
  // Upright lotus lappets, one to a side.
  vase_lappet: drawing({base: slip, faces: {front: '..c..\n.cdc.\ncdsdc\ncdsdc\ncdtdc\ncdtdc\nccccc', top: 'ccccc'}}),
  // Cloud collar: ruyi heads hang from the neck, large on the sides and small on the corners.
  vase_cloud: sided({front: 'bcdddcb\nbcdsdcb\n.bcdcb.\n..bbb..'}),
  vase_cloudlet: sided({front: 'bcdcb\nbcscb\n.bcb.\n..b..'}),
  vase_yoke: f => styles.glaze({...f, y: f.side === 1 ? 1 : f.y, H: 9}),
  vase_neck: sided(Object.fromEntries(['front', 'back', 'sides'].map(k => [k, '....\ncccc\n....'])))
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
 // Eight leaning slabs make a slope: `r` is the radius at the bottom edge and `lean` tips the top
 // outward. Corners stand a little further out than sides.
 const slope = (y, r, lean, h, [paint, w], [cornerPaint, cornerW], out = .4) => {
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4, far = r - .5 + i % 2 * out, x = -far * sin(a), z = -far * cos(a)
   box(i % 2 ? cornerPaint : paint, x, y + h / 2, z, i % 2 ? cornerW : w, h, 1, {pitch: -lean, yaw: 45 * i, pivot: [x, y, z]})
  }
 }
 course('ivory', 1.3, 8, 2, 3)
 box('glaze', 0, 5, 0, 6, 6, 6)
 slope(1.9, 4.2, 25, 7, ['vase_lappet', 5], ['vase_lappet', 5], .1)
 box('glaze', 0, 9.5, 0, 10, 4, 10)
 slope(8.1, 7, 15, 4, ['vase_foot', 7], ['vase_foot', 5])
 box('vase_face', 0, 15.2, 0, 8, 8, 16)
 box('vase_side', 0, 14.9, 0, 16, 8, 8)
 for (const s of sides) box('vase_corner', 0, 15.05, 0, 6, 8, 17, {yaw: 45 * s})
 slope(18.2, 8.3, -30, 4, ['vase_cloud', 7], ['vase_cloudlet', 5], .7)
 slope(21.4, 6.5, -62, 3, ['vase_yoke', 5], ['vase_yoke', 4])
 box('glaze', 0, 20.6, 0, 9, 3, 9)
 box('brass', 0, 22.9, 0, 7, 1, 7)
 course('vase_neck', 24.7, 6, 3, 2)
 course('ivory', 26.6, 8, 1, 3)
 course('brass', 27.5, 10, 1, 3)
 // Moonlight fills the vase. It shows only while the lid is up.
 box('pearl', 0, 27.8, 0, 4, 1, 4)
 for (const s of sides) {
  bone('eye_' + side(s), s * 3, 15.4, -7.8, 'ware')
  box('vase_eye', s * 3, 15.4, -7.85, 3, 4, 1)
 }
 for (const s of sides) {
  bone('handle_' + side(s), s * 2.8, 25.4, 0, 'ware')
  box('glaze', s * 4.5, 25.4, 0, 4, 1, 1)
  box('glaze', s * 6.6, 24.4, 0, 1, 3, 2)
  box('brass', s * 6.9, 22.7, 0, 2, 1, 1)
 }
 // The blossom and a side bud grow straight out of the lid, so they hide its middle.
 bone('lid', 0, 28, 0, 'ware')
 course('glaze', 28.7, 8, 1, 3)
 box('brass', 0, 29.4, 0, 5, 1, 5)
 bone('stem', 0, 29, 0, 'lid')
 box('vine', 0, 30, 0, 3, 2, 3)
 bone('flower', 0, 30, 0, 'stem')
 lotus(0, 30.1, 0)
 bone('bud', 3, 28.7, -1.8, 'lid')
 const bud = (paint, far, y, w, h, d, pitch) => box(paint, .85 * far, y, -.53 * far, w, h, d, {yaw: -58, pitch})
 bud('vine', 6.2, 28.9, 1, 1, 5, 8)
 bud('glaze', 9, 29.4, 2, 2, 2, -50)
 bud('petal:2:20:80', 10.2, 30.3, 3, 2, 3, -50)
 bud('petal:4:50:100', 11.5, 31.4, 2, 2, 2, -50)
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
 // The blossom sits deep in the mouth, so it only nods. The bud on its long stem bobs freely.
 nod(p, pitch, roll, bob) {
  p.turn('stem', .4 * pitch, 0, .4 * roll)
  p.turn('flower', .6 * pitch, 0, .6 * roll)
  p.turn('bud', .5 * bob, 0, .85 * bob)
 },
 idle(p, u) {
  // It rocks on its foot ring, blinks, then leans back to admire its own flower.
  const gaze = hold(u, .52, .64, .8, .92), rest = 1 - hold(u, .4, .52, .9, .99)
  motion.tilt(p, 1.6 * wave(u, .1) * rest + 6 * gaze, 2.6 * wave(u, 0, 2) * rest + 2 * gaze)
  motion.nod(p, -17 * gaze + 4 * wave(u, .34), 7 * wave(u, .16, 2) * rest, 6 * wave(u, .24, 2) * rest + 9 * gaze)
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
  motion.nod(p, stops(u, [[0, -9], [.14, -3], [.35, 17], [.54, 11], [.76, -3], [.88, -19], [1, -9]]), 0,
   stops(u, [[0, 4], [.16, 9], [.34, -16], [.52, -6], [.68, 14], [.84, -20], [.94, 10], [1, 4]]))
  motion.arms(p, stops(u, [[0, 0], [.14, -8], [.4, 42], [.6, 34], [.76, -10], [.9, 5], [1, 0]]))
 },
 spin(p, u) {
  // The coin spin: wind up, whirl, sink into a slower and lower precession, stand and shake.
  const whirl = hold(u, .16, .34, .5, .74), lean = stops(u, [[.12, 0], [.3, 15], [.52, 11], [.72, 7], [.86, 2.5], [.96, 0]])
  const round = 2 * PI * 3.5 * stops(u, [[.12, 0], [.5, .5], [1, 1]])
  motion.tilt(p, lean * cos(round) - 5 * hold(u, .02, .1, .12, .2), lean * sin(round), 1.5 * whirl * sin(PI * ramp(u, .16, .4)))
  p.turn('ware', 0, stops(u, [[0, 0], [.14, -38], [.68, 735], [.78, 714], [.88, 720]]))
  motion.nod(p, 24 * whirl - 9 * hold(u, .02, .12, .14, .22), 16 * wobble(u, .71, 7, 8), -8 * hold(u, .02, .12, .14, .22) + 12 * whirl + 22 * wobble(u, .7, 6, 6))
  motion.arms(p, -10 * hold(u, .02, .12, .14, .22) + 48 * whirl + 14 * wobble(u, .72, 7, 8))
  p.move('lid', 0, .8 * whirl + 1.3 * accent(u, .8, .04, .05) + .6 * accent(u, .9, .03, .04))
  p.turn('lid', 0, -50 * whirl, 5 * wobble(u, .76, 7, 8))
  blink(p, ['eye_right', 'eye_left'], u, [.13, .92], .05)
 },
 hit(p, u) {
  const k = stops(u, [[0, 0], [.25, 1], [.65, -.22], [1, 0]]), late = stops(u, [[0, 0], [.4, 1], [.75, -.2], [1, 0]])
  motion.tilt(p, 13 * k, 5 * k)
  p.move('lid', 0, 2.4 * max(0, late))
  p.turn('lid', -9 * late, 0, -6 * late)
  motion.nod(p, -12 * k - 10 * late, 0, -16 * k + 14 * late)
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
  motion.nod(p, 18 * rest - 23 * loose - 4 * wobble(u, .84, 6, 20), 28 * hold(u, .31, .48, .52, .69), 14 * hold(u, .1, .2, .3, .42) - 20 * rest)
  motion.arms(p, 30 * hold(u, .04, .12, .4, .5) - 8 * rest)
  for (const s of sides) p.grow('eye_' + side(s), 1, 1 - .88 * smooth((u - .5) / .2), 1)
  p.land(1, /^ware$/)
 }
}
