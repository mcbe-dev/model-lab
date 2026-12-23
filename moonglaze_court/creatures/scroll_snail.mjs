import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, ramp, stops, accent, wobble, drop, hit, death} from '../curves.mjs'
import {blink} from '../limbs.mjs'

export const id = 'scroll_snail'
const rad = Math.PI / 180

export const paints = ({ramps, clamp, hash, flow, glaze, gilt, stone, drawing}) => {
 const {marble, cobalt, petal, gold} = ramps
 // Wet skin: rows of small lit warts over shaded marble, sinking into blue glaze at the sole.
 const skin = (f, dip = 0) => {
  const {x, y, W, H, side} = f, [along, across] = flow(f)
  const row = across >> 1, at = along + row % 2 * 2, n = hash(at >> 2, row, side + W)
  if (side === 5) return along % 3 === 2 ? petal[1] : hash(along, across >> 1, W) > .3 ? petal[2] : cobalt[3]
  const wart = at % 4 === 1 && across % 2 === 0, shadow = at % 4 === 2 && across % 2 === 1
  let step = side === 4 ? 6 : y === 0 ? 6.6 : 6 - 1.7 * y / H
  step += n > .74 ? .7 : n < .2 ? -.8 : 0
  if (wart && n > .3) step += 1
  if (shadow && n > .3) step -= 1.2
  if (side < 4 && Number(dip)) {
   const deep = (y + .5) / H - (1 - dip / 100) + (hash(x >> 1, side, W) - .5) * .3
   if (deep > .34) return n > .55 ? petal[3] : petal[2]
   if (deep > .12) return hash(x, y, side) > .5 ? petal[4] : petal[3]
   if (deep > 0) return hash(x, y, side) > .5 ? petal[4] : marble[5]
  }
  return marble[clamp(step, 7)]
 }
 return {
  snail_skin: skin,
  // The gliding sole: cobalt glaze with a lit wet edge.
  snail_sole(f) {
   if (f.side < 4 && f.y === 0) return petal[hash(f.x >> 1, f.side) > .5 ? 3 : 2]
   return glaze({...f, y: f.y + 1, H: f.H + 1})
  },
  // The skirt pales from the body to its rim.
  snail_skirt(f) {
   const {x, y, W, H, side} = f, n = hash(x, y, side + W)
   if (side === 5) return cobalt[(x >> 1) + y & 1 ? 1 : 2]
   if (side === 4) {
    const out = Math.min(x, W - 1 - x)
    return y % 3 === 1 && out ? cobalt[3] : petal[clamp(4 - out + (n > .7 ? 1 : 0), 4)]
   }
   return y === 0 ? petal[4 - (n > .6 ? 1 : 0)] : cobalt[2 + (n > .5 ? 1 : 0)]
  },
  // One plate of the coil. Lines follow the spiral: a lit crest, brushed growth marks and the
  // cobalt groove against the next whorl.
  snail_whorl(f, kind = 0, wash = 0) {
   const {x, y, W, H, side} = f
   if (side === 4) {
    // The plates behind the head lie in a blue wash, so the white face stands out in front of them.
    const n = hash(x >> 1, y >> 1, W + H)
    if (!Number(wash) || wash < 2 && y / H < .5 + (n - .5) * .5) return stone({...f, x: f.x + 9, W: W + 20}, 1)
    return y === 0 ? cobalt[2] : n > .72 ? petal[4] : n > .3 ? petal[3] : cobalt[5]
   }
   if (side === 1 || side === 3 || side === 5) return glaze(f)
   const X = side === 0 ? W - 1 - x : x, n = hash(X >> 1, y, W + Number(kind))
   if (y >= H - 2) return cobalt[y === H - 1 ? 0 : n > .6 ? 2 : 1]
   if (y === 0) return marble[7]
   if (y === H - 3) return (X + Number(kind)) % 3 === 0 ? marble[6] : cobalt[n > .5 ? 4 : 3]
   if (X === W - 1) return marble[4]
   if (X === W - 2 && y === 1) return marble[5]
   return marble[clamp(6.4 + (n > .75 ? .7 : n < .22 ? -.8 : 0), 7)]
  },
  // The side of the mouth: growth ridges that run down to the lip, with one brushed wave.
  snail_tube(f, hand) {
   const {x, y, W, H, side} = f
   // Glazed dark inside, where the neck comes out.
   if (side === 1 || side === 5 || side === {r: 2, l: 0}[hand]) return cobalt[hash(x >> 1, y >> 1, side) > .6 ? 1 : 0]
   if (hand === 'roof' || side > 2) return stone(f, 1)
   const X = side === 0 ? W - 1 - x : x, n = hash(X, y >> 1, 9)
   if (X === 1 || X === 3 && y % 3 < 2) return cobalt[n > .5 ? 3 : 2]
   if (y === 0) return marble[7]
   if (X === 5 && y > 1 && y < 6) return cobalt[y % 2 ? 4 : 3]
   return marble[clamp((X % 2 ? 5 : 6.4) + (n > .7 ? .7 : 0), 7)]
  },
  // The keel along the outer edge: enamel between gilt rims with a stud on every plate.
  snail_keel(f, calm = 0) {
   const {x, y, W, H, side} = f
   if (side !== 4) return gilt(f, 3)
   if (x === 0 || x === W - 1) return gold[hash(y >> 1, x, H) > .6 ? 4 : 3]
   const u = Math.abs(x + .5 - W / 2), v = Math.abs(y + .5 - H / 2)
   if (u < 1 && v < 1.1) return Number(calm) ? cobalt[y < H / 2 ? 5 : 4] : gold[y < H / 2 ? 5 : 4]
   if (y === 0) return cobalt[0]
   return cobalt[hash(x, y, H) > .7 ? 3 : 2]
  },
  // The lip of the mouth: dark glaze with one thin gilt line, quieter than the face it frames.
  snail_lip(f) {
   const {x, y, W, H, side} = f, n = hash(x >> 1, y >> 1, side + W)
   if (side === 4 || side < 4 && y === 0) return gold[hash(x >> 1, y, W) > .55 ? 3 : 2]
   if (side === 5) return cobalt[n > .5 ? 1 : 0]
   return cobalt[y === H - 1 ? 0 : n > .7 ? 3 : n > .25 ? 2 : 1]
  },
  // Rolled paper seen along its length, with the spiral of its layers on both ends.
  snail_roll(f) {
   const {x, y, W, H, side} = f
   if (side === 1 || side === 3) return x > 0 && y > 0 && x < W - 1 && y < H - 1 ? cobalt[x + y === 2 ? 3 : 1] : marble[(x + y) % 3 ? 6 : 4]
   const [along, across] = flow(f), L = side > 3 ? H : W, end = Math.min(along, L - 1 - along)
   if (end === 1) return cobalt[2]
   if (end === 0) return marble[7]
   return marble[clamp((side === 5 ? 4 : side === 4 ? 6.4 : 6.3 - across * .7) + (hash(along >> 1, across, side) > .7 ? .8 : 0), 7)]
  },
  // Court records in brushed columns, read from the front edge, with one gold seal.
  snail_page(f) {
   const {x, y, W, H, side} = f
   if (side !== 0 && side !== 2) return marble[side === 4 ? 6 : 5]
   const X = side === 0 ? W - 1 - x : x
   if (X === 0 || X === W - 1) return cobalt[y % 2 ? 2 : 3]
   if (X > W - 4 && y > H - 4 && X < W - 1 && y < H - 1) return gold[X === W - 3 && y === H - 3 ? 5 : 3]
   if (X % 2 === 0 && y > 0 && y < H - 1 && hash(X, y, 11) > .16) return cobalt[hash(X, y, 5) > .5 ? 1 : 2]
   return marble[hash(X >> 1, y, 8) > .75 ? 6 : 7]
  },
  snail_mouth: drawing({base: 'snail_skin', faces: {front: `
   ........
   b......b
   cb....bc
   .cbbbbc.`}}),
  // The white of the eye under a thin glazed lid.
  snail_ball(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return glaze(f)
   if (side === 5) return marble[(x + y) % 3 ? 4 : 3]
   if (y === 0) return cobalt[hash(x, side) > .5 ? 3 : 2]
   if (y === H - 1) return marble[(x + side) % 2 ? 5 : 4]
   return marble[clamp(7 - y * .4 + (hash(x, y, side) > .8 ? .6 : 0), 7)]
  },
  // A wide pupil in a glaze iris: one sparkle on the outer top, moonlight along the bottom.
  snail_iris(f, hand = 0) {
   const {x, y, W, side} = f, X = hand === 'r' ? W - 1 - x : x
   if (side !== 1) return cobalt[side === 4 ? 2 : (x + y) % 2]
   return {L: marble[7], k: ramps.maw[0], b: cobalt[2], c: cobalt[4], H: ramps.glow[4], I: ramps.glow[2]}[['kLk', 'kkb', 'cHI'][y][X]]
  }
 }
}

export function model(creature) {
 const {bone, box, ring, use} = creature(id, {
  story: 'A snail carries the court records in its shell. Each turn of the spiral holds one year.',
  role: 'Creature', health: 22, collision: {width: 1.1, height: 1.6}, yaw: .78, pitch: .24
 })
 bone('heart', 0, 4, 2, null)

 // The foot: a glazed sole, a rounded back and a wavy skirt in five segments.
 const segment = (name, z, boxes, lobes) => {
  bone(name, 0, 1.5, z)
  for (const b of boxes) box(...b)
  for (const s of sides) {
   bone('skirt_' + name.at(-1) + (name[0] === 't' ? 't' : '') + '_' + side(s), s * (lobes[0][0] - 1.5), 1.6, z, name)
   for (const [x, y, at, d, yaw, tilt] of lobes) box('snail_skirt', s * x, y, at, 4, 1, d, {yaw: s * yaw, roll: -s * tilt})
  }
 }
 segment('foot_a', -4, [
  ['snail_sole', 0, 1, -8.5, 11, 2, 10], ['snail_skin:90', 0, 3.8, -8, 9, 4, 9], ['snail_sole', 0, 1.2, -14, 8, 2, 2]
 ], [[5.8, 1.7, -11, 5, -16, 14], [6.3, 1.3, -6.4, 5, 10, 22]])
 segment('foot_b', 1, [['snail_sole', 0, 1.1, .5, 12, 2, 10], ['snail_skin:60', 0, 3.5, .5, 10, 3, 10]],
  [[6.6, 1.8, -2, 5, -10, 12], [6.8, 1.3, 2.6, 5, 10, 24]])
 segment('foot_c', 6, [['snail_sole', 0, 1, 9.2, 11, 2, 9], ['snail_skin:60', 0, 3.4, 9, 9, 3, 9]],
  [[6.6, 1.8, 7, 5, -10, 12], [6, 1.3, 11.6, 5, 14, 24]])
 segment('tail_a', 13, [['snail_sole', 0, 1.1, 16.2, 9, 2, 7], ['snail_skin:60', 0, 3.1, 15.8, 7, 3, 7, {pitch: 7}]],
  [[4.8, 1.7, 16, 5, 6, 12]])
 segment('tail_b', 19, [['snail_sole', 0, 1, 21, 6, 2, 6], ['snail_skin:60', 0, 2.5, 20.6, 4, 2, 6, {pitch: 9}], ['snail_sole', 0, .8, 24.6, 3, 1, 3]],
  [[3, 1.4, 20.6, 4, 16, 18]])

 // The neck rises out of the shell in soft folds and carries a blunt, friendly face.
 bone('neck_a', 0, 6, -4.5)
 box('snail_skin:35', 0, 6.8, -6, 8, 7, 3, {pitch: 38})
 box('snail_skin:35', 0, 8.6, -8.2, 7, 7, 3, {pitch: 38})
 bone('neck_b', 0, 9.8, -9.5, 'neck_a')
 box('snail_skin:35', 0, 10.4, -10.3, 8, 6, 3, {pitch: 48})
 box('snail_skin:20', 0, 12.4, -12.1, 7, 6, 3, {pitch: 48})
 bone('head', 0, 13.5, -13, 'neck_b')
 box('snail_skin:22', 0, 15.2, -15.4, 9, 7, 8, {pitch: -5})
 box('snail_skin', 0, 18.6, -15, 7, 1, 6, {pitch: -5})
 box('snail_mouth', 0, 13.8, -20, 8, 4, 3)
 box('snail_skin', 0, 16.2, -19.7, 6, 2, 2, {pitch: -12})
 for (const s of sides) {
  bone('feeler_' + side(s), s * 3.8, 12.2, -20.6, 'head')
  box('snail_skin', s * 4.2, 11.4, -22, 1, 1, 4, {pitch: -30, yaw: -s * 30})
  box('snail_skirt', s * 5.2, 10.3, -23.8, 2, 2, 2, {pitch: -30, yaw: -s * 30})
  bone('stalk_' + side(s), s * 2.5, 18.5, -16.5, 'head')
  box('snail_skin', s * 2.8, 20, -16.7, 3, 5, 3, {roll: -s * 9, pitch: -6})
  bone('stem_' + side(s), s * 3.2, 22, -17, 'stalk_' + side(s))
  box('snail_skin', s * 3.5, 23.6, -17.2, 2, 4, 2, {roll: -s * 9, pitch: -6})
  bone('eye_' + side(s), s * 3.8, 25.3, -17.4, 'stem_' + side(s))
  box('snail_ball', s * 4, 27, -17.6, 5, 5, 5, {yaw: s * 8})
  box('glaze', s * 4, 29.6, -17.4, 3, 1, 3, {yaw: s * 8})
  bone('iris_' + side(s), s * 4, 27, -20, 'eye_' + side(s))
  box(s < 0 ? 'snail_iris:r' : 'snail_iris', s * 3.7, 26.6, -20, 3, 3, 1, {yaw: s * 8})
 }

 // The coil. Radius falls and width grows along the spiral, so every whorl sits a step above the last.
 bone('shell', 0, 6, 4)
 const [cy, cz] = [17, 6]
 const plate = (paint, angle, r, w, h, d) => box(paint, 0, cy + r * Math.sin(angle * rad), cz - r * Math.cos(angle * rad), w, h, d, {pitch: angle - 94})
 const radius = angle => 12 - 4.4 * (300 - angle) / 360
 const wash = angle => { const a = ((angle % 360) + 360) % 360; return a < 66 || a > 330 ? 2 : a < 84 ? 1 : 0 }
 for (let i = 0; i < 10; i++) {
  const angle = 285 - 30 * i, R = radius(angle)
  plate('snail_whorl:' + i % 3 + ':' + wash(angle), angle, R - 3, 10, 6, Math.ceil(.536 * R))
  plate(angle > 0 && angle < 60 ? 'snail_keel:1' : 'snail_keel', angle, R, 6, 2, Math.ceil(.536 * R + .5))
 }
 for (let i = 0; i < 11; i++) {
  const angle = -15 - 36 * i, R = radius(angle) - .7
  plate('snail_whorl:' + i % 3 + ':' + wash(angle), angle, R - (i > 7 ? 2 : 2.5), i ? 13 + Math.floor(i / 4) : 12, i > 7 ? 4 : 5, Math.ceil(.65 * R + .3))
 }
 box('gold', 0, cy, cz, 17, 2, 2, {pitch: 30})
 // The mouth: a hollow tube with a flared gilt lip.
 box('snail_tube:roof', 0, 13.4, -3.2, 12, 2, 8, {pitch: 10})
 for (const s of sides) box('snail_tube:' + (s < 0 ? 'r' : 'l'), s * 5, 9, -3.4, 2, 8, 8)
 box('snail_lip', 0, 15.6, -7.6, 9, 3, 2, {pitch: 14})
 for (const s of sides) {
  box('snail_lip', s * 5.9, 14, -7.7, 5, 3, 2, {roll: -s * 45, pitch: 8})
  box('snail_lip', s * 6.9, 9, -7.8, 3, 7, 2, {yaw: s * 8})
  box('snail_lip', s * 6.7, 5, -7.8, 2, 2, 3)
 }
 // The lotus in its gilt cup.
 bone('bloom', 0, 27, 6, 'shell')
 box('gold', 0, 27.5, 6, 6, 2, 6)
 box('glaze', 0, 28.8, 6, 7, 1, 7, {yaw: 45})
 box('brass', 0, 29.4, 6, 5, 1, 5)
 ring(0, 29.4, 6, 2.2, 6, 0, 54, 4, 5, 0)
 ring(0, 29.4, 6, 1.5, 5, 30, 24, 3, 6, 2)
 box('pearl', 0, 32.4, 6, 2, 5, 2, {yaw: 45})

 // Hand scrolls strapped to both flanks, each hanging open by one page.
 for (const s of sides) {
  bone('scroll_' + side(s), s * 7, 7.4, 7, 'shell')
  box('snail_roll', s * 7.2, 7.4, 7, 4, 4, 14)
  for (const e of [-1, 1]) {
   box('gold', s * 7.2, 7.4, 7 + e * 7.5, 3, 3, 1)
   box('gold', s * 7.2, 7.4, 7 + e * 8.5, 2, 2, 2, {roll: 45})
   box('brass', s * 7.2, 7.4, 7 + e * 3.5, 5, 5, 1)
  }
  bone('page_' + side(s), s * 8.8, 7.4, 7, 'scroll_' + side(s))
  box('snail_page', s * 8.9, 4.6, 7, 1, 5, 11)
  box('gold', s * 8.9, 2, 7, 2, 1, 12)
 }
}

const segments = ['tail_b', 'tail_a', 'foot_c', 'foot_b', 'foot_a'], skirts = ['bt', 'at', 'c', 'b', 'a']
// Neck joints: rest [y, z] and tucked [y, z, pitch, scale].
const folds = [['neck_a', [6, -4.5], [5.8, 0, -38, .5]], ['neck_b', [9.8, -9.5], [5.8, -1.6, -48, .5]], ['head', [13.5, -13], [4.4, -5, 0, .75]]]
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'crawl', length: 2, loop: true, travel: true},
  {key: 'tuck', length: 3.8, gesture: true}, hit(.45), death(2.8)
 ],
 // One eye: `pull` draws the stalk in, `size` shrinks the ball, and the ball keeps its shape.
 // `ahead` slides the ball in front of the short stalk so the two never meet.
 eye(p, name, {pitch = 0, yaw = 0, roll = 0, bend = 0, pull = 0, size = 1, ahead = ramp(pull, .2, .95)} = {}) {
  const s = name === 'left' ? 1 : -1, short = 1 - .8 * pull
  p.turn('stalk_' + name, pitch, 0, -s * roll)
  p.turn('stem_' + name, bend + pitch * .5, 0, -s * roll * .6)
  p.turn('eye_' + name, -pitch * 1.45 - bend * .6, yaw, s * roll)
  p.grow('stalk_' + name, 1 - .3 * pull, short, 1 - .3 * pull)
  p.move('eye_' + name, 0, 0, -4.2 * ahead)
  p.grow('eye_' + name, size / (1 - .3 * pull), size / short, size / (1 - .3 * pull))
 },
 // A swell that runs through the foot from the tail to the head.
 ripple(p, u, amount) {
  segments.forEach((name, i) => {
   const t = u - .12 - i * .15
   // Each segment lifts, gathers forward and sets down again; the skirt flares as it lands.
   p.move(name, 0, amount * breath(t), .6 * amount * wave(t))
   p.turn(name, -5 * amount * wave(t))
   for (const s of sides) p.turn('skirt_' + skirts[i] + '_' + side(s), 0, 0, -s * (12 * amount * wave(t, .1) - 4 * amount))
  })
 },
 idle(p, u) {
  const air = breath(u), sway = wave(u, .1)
  p.move('shell', 0, .35 * air)
  p.turn('shell', .8 * sway, 0, .7 * wave(u, .3))
  p.turn('bloom', 2 * wave(u, .22), 0, 1.6 * wave(u, .45))
  p.turn('neck_a', 1.6 * air - 2 * stops(u, [[.1, 0], [.3, 1], [.5, 1], [.72, 0]]))
  p.turn('neck_b', -1.2 * air, 3 * stops(u, [[.06, 0], [.2, 1], [.46, 1], [.62, -.8], [.84, -.8], [.98, 0]]))
  p.turn('head', 0, 7 * stops(u, [[.08, 0], [.24, 1], [.46, 1], [.64, -.8], [.84, -.8], [1, 0]]), 2 * stops(u, [[.4, 0], [.55, 1], [.8, 1], [1, 0]]))
  // The right eye studies the ground while the left one looks about, slips in and peers out again.
  motion.eye(p, 'right', {
   pitch: stops(u, [[.05, 0], [.2, -13], [.44, -11], [.6, 5], [.82, 4], [1, 0]]), roll: stops(u, [[.05, 0], [.22, 7], [.46, 5], [.64, -2], [1, 0]]),
   yaw: stops(u, [[.14, 0], [.24, 16], [.4, 10], [.56, -14], [.8, -12], [.96, 0]]), bend: -4 * wave(u, .1)
  })
  const pull = stops(u, [[.44, 0], [.53, .7], [.64, .7], [.76, -.06], [.84, 0]])
  motion.eye(p, 'left', {
   pitch: stops(u, [[0, 0], [.16, 8], [.36, 5], [.5, 0], [.76, -7], [.9, 0]]), roll: stops(u, [[0, 0], [.18, 8], [.4, 3], [.52, 0], [.8, 6], [1, 0]]),
   yaw: stops(u, [[.05, 0], [.16, -18], [.32, -15], [.44, 0], [.78, 14], [.88, 12], [1, 0]]), pull, size: 1 - .22 * pull, ahead: .45 * pull
  })
  for (const s of sides) {
   const tap = stops(u, s < 0 ? [[.2, 0], [.26, 1], [.32, 0], [.38, 1], [.46, 0]] : [[.23, 0], [.3, 1], [.36, 0], [.42, 1], [.5, 0]])
   p.turn('feeler_' + side(s), -16 * tap, -s * 4 * tap)
   p.turn('page_' + side(s), 0, 0, s * 2 * breath(u - .1))
  }
  segments.forEach((name, i) => { for (const s of sides) p.turn('skirt_' + skirts[i] + '_' + side(s), 0, 0, -s * 4 * wave(u, .1 * i)) })
  blink(p, ['iris_right', 'iris_left'], u, [.12, .87], .03)
 },
 crawl(p, u) {
  motion.ripple(p, u, 1.25)
  const reach = breath(u - .2), follow = breath(u - .46)
  p.move('neck_a', 0, -.3 * reach, -2 * reach)
  p.turn('neck_a', -9 * reach)
  p.turn('neck_b', -7 * reach + 2)
  p.turn('head', 15 * reach - 2, 3 * wave(u, .3))
  p.move('shell', 0, .6 * breath(u - .5) + .3, -1.8 * follow)
  p.turn('shell', -3.6 * wave(u, .34), 0, 2.4 * wave(u, .1))
  p.turn('bloom', 4.5 * wave(u, .42), 0, -2.4 * wave(u, .25))
  motion.eye(p, 'right', {pitch: -4 + 9 * wave(u, .48), bend: 8 * wave(u, .6), roll: 4 * wave(u, .2), yaw: 10 * wave(u, .15)})
  motion.eye(p, 'left', {pitch: -4 + 8 * wave(u, .7), bend: 8 * wave(u, .82), roll: 5 * wave(u, .55), yaw: 9 * wave(u, .6)})
  for (const s of sides) {
   p.turn('feeler_' + side(s), 12 * wave(2 * u, s * .12), -s * 4 * wave(u, .2))
   p.turn('page_' + side(s), 0, 0, s * (4 + 4 * wave(u, .35)))
  }
 },
 // How far the snail has drawn itself in: eyes, feelers, neck, foot, and the shell on the floor.
 withdraw(p, {left = 0, right = 0, feel = 0, neck = 0, foot = 0, shell = 0, page = 0}, look = {}, glance = {}) {
  // The folds of the neck gather upright in the tube and the head backs in until only the face
  // shows. Each joint runs straight from its rest place [y, z, pitch, scale] to its tucked one.
  let at = [0, 0], angle = 0, size = 1, from = [0, 0]
  for (const [name, rest, home] of folds) {
   let [y, z, pitch, scale] = [...rest, 0, 1].map((v, i) => v + (home[i] - v) * neck)
   y += (name === 'head' ? 1.4 : 1.3) * breath(neck)
   const [dy, dz] = [y - at[0], z - at[1]]
   const c = Math.cos(angle * rad), s = Math.sin(angle * rad)
   p.move(name, 0, (dy * c - dz * -s) / size - rest[0] + from[0], (dy * -s + dz * c) / size - rest[1] + from[1])
   p.turn(name, pitch - angle)
   p.grow(name, scale / size)
   at = [y, z]; angle = pitch; size = scale; from = rest
  }
  motion.eye(p, 'left', {pull: left, size: 1 - .55 * left, ...look})
  motion.eye(p, 'right', {pull: right, size: 1 - .55 * right, ...glance})
  for (const s of sides) p.grow('feeler_' + side(s), 1 - .65 * feel)
  const slide = {tail_b: -6.2, tail_a: -2.5, foot_c: 0, foot_b: 0, foot_a: .5}
  for (const [name, z] of Object.entries(slide)) {
   p.move(name, 0, -.9 * foot, z * foot)
   p.grow(name, 1 - .22 * foot, 1 - .6 * foot, 1 - (name === 'foot_b' ? .1 : .45) * foot)
  }
  p.move('shell', 0, -3.5 * shell)
  for (const s of sides) p.grow('page_' + side(s), 1, 1 - .85 * page, 1)
 },
 // In: eyes, feelers, neck, foot, then the shell lands. Out, one after the other: the left eye looks
 // about, the right eye joins it, the shell lifts off the foot, the neck slides out, the feelers unfold.
 tuck(p, u) {
  const start = accent(u, .045, .045, .07)
  const land = drop(u, .19, .265) * (1 - ramp(u, .73, .84))
  const left = stops(u, [[.05, 0], [.11, 1], [.45, 1], [.52, .06], [.7, .06], [.8, 0]])
  const right = stops(u, [[.07, 0], [.13, .98], [.62, .98], [.68, .35], [.78, .35], [.88, -.05], [.93, 0]])
  motion.withdraw(p, {
   left, right, feel: ramp(u, .1, .16) - ramp(u, .9, .97), neck: ramp(u, .12, .24) - ramp(u, .77, .91),
   foot: ramp(u, .14, .26) - ramp(u, .73, .87), shell: land, page: ramp(u, .14, .25) - ramp(u, .82, .94)
  }, {
   ahead: ramp(left, 0, .75), pitch: stops(u, [[.46, 0], [.53, -48], [.7, -42], [.86, 0]]) + 12 * start,
   yaw: stops(u, [[.525, 0], [.555, 26], [.59, 26], [.625, -24], [.66, -24], [.74, 0]])
  }, {ahead: ramp(right, 0, .75), pitch: stops(u, [[.645, 0], [.7, -38], [.78, -36], [.88, 0]])})
  p.turn('head', 7 * start)
  p.move('neck_a', 0, 0, 1.2 * start)
  p.turn('shell', 7 * wobble(u, .265, 8, 13) - 2 * start - 3 * hold(u, .72, .78, .82, .94), 0, 5 * wobble(u, .265, 6, 10))
  p.turn('bloom', -9 * wobble(u, .275, 7, 9) + 4 * hold(u, .74, .8, .83, .96))
  blink(p, ['iris_left'], u, [.607], .014)
  blink(p, ['iris_right'], u, [.72], .014)
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .75), late = accent(u, .38, .3, .6)
  motion.withdraw(p, {left: .3 * k, right: .45 * k, feel: .5 * k, neck: .24 * k, page: 0}, {pitch: 12 * k}, {pitch: 18 * k})
  p.turn('neck_b', 0, -9 * k, 5 * k)
  p.turn('shell', 4 * k, 0, 6 * k - 3 * late)
  p.move('shell', 0, 0, 1 * k)
  p.turn('bloom', 9 * late, 0, -8 * late)
  for (const s of sides) p.turn('page_' + side(s), 0, 0, s * 12 * late)
  blink(p, ['iris_right', 'iris_left'], u, [.27], .26)
 },
 death(p, u) {
  // It draws in, but the shell tips over before the snail is home. It slips out again and goes limp:
  // the neck sinks to the floor, one eye stalk drops after the other and the lids fall half shut.
  const flinch = accent(u, .06, .06, .1), home = stops(u, [[.05, 0], [.3, .75], [.46, .7], [.72, .22]])
  const eyes = stops(u, [[.04, 0], [.14, .9], [.5, .8], [.72, .3]])
  motion.withdraw(p, {left: eyes, right: eyes * .8, feel: home, neck: home, foot: home * .8, shell: .5 * home, page: 0})
  const tip = drop(u, .33, .54), limp = at => ramp(u, at, at + .13) + .25 * wobble(u, at + .13, 4, 14)
  p.turn('heart', 0, 0, 5 * wave(ramp(u, .12, .35)) * (1 - tip) + 84 * tip - 9 * Math.abs(wobble(u, .54, 3.4, 9)))
  p.turn('bloom', 0, 0, -10 * wobble(u, .55, 5, 9) + 6 * limp(.56))
  p.turn('shell', -6 * flinch)
  p.turn('neck_b', 0, 0, 7 * limp(.58))
  p.turn('head', 0, 0, 9 * limp(.62))
  ;[['right', .64, 11], ['left', .7, 17]].forEach(([name, at, sag]) => {
   p.turn('stalk_' + name, 0, 0, sag * limp(at))
   p.turn('stem_' + name, 0, 0, .8 * sag * limp(at + .02))
   p.turn('feeler_' + name, 0, 0, sag * limp(at))
   p.grow('iris_' + name, 1, 1 - .55 * ramp(u, at, at + .12), 1)
  })
  skirts.forEach((name, i) => p.turn('skirt_' + name + '_left', 0, 0, 24 * limp(.56 + .02 * i)))
  p.land(1)
 }
}
