import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

const {hypot, asin, atan2, round, PI} = Math
export const id = 'lotus_pekingese'

// The flat face of a lion dog: a cobalt mask with the eyes low and wide, a wrinkle over the
// nose and the corners of a smile.
export const paints = ({drawing, ramps, cutouts, hash, flow}) => (cutouts.add('peke_fringe'), {
 // Long straight strands. Each column keeps its tone from root to tip, which is what makes a box
 // read as hair instead of brickwork. `dip` is the blue brush tip in texels, `cap` the blue of
 // the mantle that runs down over the root in points, and `shade` sets a layer back.
 peke_lock(f, tone = 'marble', dip = 0, cap = 0, shade = 0) {
  const {side, x, y, W, H} = f, at = flow(f)[side > 3 ? 1 : 0], c = side % 2 ? x : at
  const strand = [1, 0, -1, 0][(c + 2 * (side % 2)) % 4] + (hash(c, W, H) > .7 ? 1 : 0), turn = 2 + H * hash(c, 9, W)
  const tint = (name, step) => {
   const [ramp, base, top] = name === 'marble' ? [ramps.marble, 5, 7] : [ramps.cobalt, 2, 5]
   return ramp[Math.max(1, Math.min(top, base + step - shade))]
  }
  if (side === 4) return tint(Number(cap) ? 'cobalt' : tone, strand + 1)
  if (side === 5) return tint(dip > 2 ? 'cobalt' : tone, strand - 1)
  const end = H - 1 - y - [0, 1, -.6, .5][c % 4] * Math.min(1, dip / 2), root = y - cap * (.25 + hash(c >> 1, H, side)) - c % 2
  if (Number(cap) && root < 0) return root > -1 ? ramps.petal[2] : tint('cobalt', strand)
  if (Number(dip) && end < dip) return ramps.cobalt[(end < 1 ? 4 : 3) - (c % 3 === 1 ? 1 : 0)]
  return tint(tone, strand + (y === 0 ? 1 : 0) - (y > turn && y > H * .4 ? 1 : 0))
 },
 // Loose hair below a hem: points of different lengths, the last texels dipped in blue.
 peke_fringe(f) {
  const {side, x, y, W, H} = f
  if (side !== 0 && side !== 2) return
  const at = side === 2 ? x : W - 1 - x, end = H - round(hash(at >> 1, W, 3) * H * .45) - at % 2
  if (y < end) return y > end - 3 ? ramps.cobalt[y > end - 2 ? 4 : 2] : ramps.marble[at % 2 ? 4 : 5]
 },
 peke_face: drawing({base: 'coat', faces: {front: `
  ..............
  ..566....665..
  .6eed6776dee6.
  6eeeeddddeeee6
  .eeeedccdeeee.
  .deeedbbdeeed.
  .6deedbbdeed6.
  ..6dddccddd6..
  ....dccccd....
  ....55bb55....`, top: `
  ....bcddcb....
  ....bcddcb....
  .....cddc.....
  .....cddc.....
  ......dd......
  ......cc......
  ......77......`}}),
 // Wet dark eyes with one sparkle, on a paler ring so they read from far away.
 peke_eye: drawing({base: 'coat:cobalt', faces: {front: `
  ekke
  kLak
  kabk
  cefd`}}),
 peke_lip: drawing({base: 'coat', faces: {front: `
  777cc777
  7777b777
  b77bb77b`, top: `
  67777776
  77666677`, bottom: `
  55444455
  55444455`}}),
 peke_chin: drawing({base: 'coat', faces: {front: `
  kkkkkk
  466664`}}),
 peke_tongue: drawing({base: 'coat', faces: {front: `
  tt
  uu`, top: 'ss', sides: `
  s
  t`}})
})

export function model(creature) {
 const {bone, box, ring, use} = creature(id, {
  story: 'A lapdog of the old court, small enough to sleep in a tea bowl. It carries its lotus like a crown and its plumed tail like a banner.',
  role: 'Companion', health: 12, collision: {width: .8, height: 1.1}, yaw: .7, pitch: .22
 })
 // One lock of hair from its root to its tip.
 const lock = (paint, [x, y, z], [X, Y, Z], w, d) => {
  const [dx, dy, dz] = [X - x, Y - y, Z - z], length = hypot(dx, dy, dz)
  box(paint, (x + X) / 2, (y + Y) / 2, (z + Z) / 2, w, round(length), d, {pitch: -asin(dz / length) * 180 / PI, roll: atan2(dx, -dy) * 180 / PI})
 }
 // Low and long: a broad chest, a softer loin and round hips, under a mantle of glazed hair.
 bone('heart', 0, 7, 2, null)
 box('coat', 0, 7.7, -1.3, 12, 8, 7)
 box('coat', 0, 7.75, 5, 10, 7, 7)
 box('coat', 0, 8.1, 9.5, 11, 7, 6)
 box('peke_lock:cobalt', 0, 12.6, 5, 7, 2, 13)
 for (const s of sides) {
  box('peke_lock:cobalt', s * 5.2, 10.8, 2.6, 3, 5, 7, {roll: s * 18})
  box('peke_lock:cobalt', s * 5.3, 10.5, 9.2, 3, 5, 6, {roll: s * 16})
 }
 // Breeches: three locks of uneven length behind the hips.
 bone('seat', 0, 10, 12)
 box('peke_lock:marble:2:4', 0, 6.7, 13.4, 5, 8, 2, {pitch: -7})
 for (const s of sides) box('peke_lock:marble:2:4', s * 3.8, 7.4, 12.9, 4, 7, 2, {pitch: -4, roll: s * 8})

 // Side hair in two panels, so a step can ripple through it. The roots stay under the mantle.
 for (const s of sides) for (const [name, z, cut] of [['fore', 2.3, [[.7, 4, 8, 0, 1], [4, 3, 9, .4, 2]]], ['hind', 8.7, [[7, 4, 9, 0, 2], [10.9, 4, 7, .4, 1]]]]) {
  bone('skirt_' + name + '_' + side(s), s * 5.6, 9, z)
  for (const [at, d, h, out, dip] of cut) box('peke_lock:marble:' + dip + ':1', s * (6.9 + out), 10.7 - h / 2 - out, at, 2, h, d, {roll: s * 5})
  box('peke_fringe', s * (name === 'fore' ? 6.9 : 7.4), 2.9, z + .1, 0, 4, 6, {roll: s * 5})
 }

 // The lion ruff: a curled crown behind the head, a bib, and on each side two rows of locks
 // like shingles, the back ones shorter and dipped so the front ones keep a clear edge.
 bone('ruff', 0, 11, -4)
 box('curl:marble', 0, 14, -2.8, 13, 9, 3)
 box('locks:marble:cobalt:18', 0, 7.9, -6.6, 11, 7, 4)
 for (const s of sides) {
  lock('peke_lock:marble:2', [s * 6.6, 12.5, -1.6], [s * 8.4, 4.4, .2], 2, 4)
  lock('peke_lock:marble:1', [s * 6.8, 12, -4.9], [s * 7.9, 3, -5], 2, 4)
  lock('peke_lock:marble:3:0:1', [s * 5.8, 17.6, -1.1], [s * 9.7, 9.8, 1.2], 2, 4)
  lock('peke_lock:marble:2', [s * 6, 18.4, -4.4], [s * 9.6, 9.4, -3.6], 2, 4)
 }
 box('collar', 0, 7.9, -8.6, 8, 2, 1)
 bone('bell', 0, 6.4, -9.2, 'ruff')
 box('brass', 0, 6, -9.3, 1, 1, 1)
 box('brass', 0, 4.6, -9.3, 3, 2, 3)
 box('pearl', 0, 3.4, -9.3, 1, 1, 1)

 bone('head', 0, 12, -5.4)
 box('peke_face', 0, 13, -8.6, 14, 10, 7)
 box('nose', 0, 12.4, -12.8, 3, 2, 2)
 box('peke_lip', 0, 9.8, -12.9, 8, 3, 2)
 box('peke_chin', 0, 7.7, -12.4, 6, 2, 2)
 bone('tongue', 0, 8.6, -12.6, 'head')
 box('peke_tongue', 0, 7.3, -13.8, 2, 2, 1)
 for (const s of sides) {
  bone('eye_' + side(s), s * 4, 12.4, -11.9, 'head')
  box('peke_eye', s * 4, 13, -11.95, 4, 4, 1)
  bone('ear_' + side(s), s * 6.4, 17, -8.6, 'head')
  box('coat:cobalt', s * 6.7, 17.9, -8.6, 4, 3, 5, {roll: s * 22})
  box('locks:cobalt:petal:16', s * 8.2, 14, -8.3, 2, 7, 5, {roll: s * 9})
  box('locks:cobalt:petal:26', s * 8.8, 9.7, -8.5, 2, 5, 4, {roll: s * 5})
 }
 // The lotus sits in a hollow between the brow and the ears.
 for (const s of sides) box('peke_lock:marble', s * 3.3, 17.8, -11.3, 6, 2, 3, {roll: -s * 8})
 bone('crown', 0, 18, -6.2, 'head')
 box('brass', 0, 18.3, -6.2, 5, 1, 5)
 ring(0, 18.2, -6.2, 1.9, 6, 0, 54, 4, 5, 0)
 ring(0, 18.4, -6.2, 1.4, 5, 30, 24, 3, 6, 2)
 box('pearl', 0, 21.1, -6.2, 2, 6, 2, {yaw: 45})

 // The plume: a blue stem climbs and bends forward over the back. Locks in two sizes fan out from
 // its crown and fall behind, to both sides and in front, with air between them and the back.
 const fan = (root, bend, tip) => {
  for (const s of root[0] ? sides : [1]) {
   const at = ([x, y, z]) => [s * x, y, z]
   lock('peke_lock:marble', at(root), at(bend), 3, 5)
   lock('peke_lock:marble:2', at(bend.map((v, i) => v - (tip[i] - v) * .5)), at(tip), 2, 3)
  }
 }
 bone('tail_0', 0, 11, 11.6)
 lock('peke_lock:cobalt', [0, 17.6, 13.4], [0, 10.4, 11.6], 4, 4)
 bone('tail_1', 0, 16.8, 13, 'tail_0')
 lock('peke_lock:cobalt', [0, 21, 8.6], [0, 16.6, 13.6], 5, 4)
 fan([0, 20.6, 13], [0, 17.4, 17.4], [0, 13.6, 18.8])
 fan([1.6, 20.4, 12.4], [4.2, 17.2, 14.6], [5, 13.8, 16.2])
 bone('tail_2', 0, 20.2, 9, 'tail_1')
 lock('peke_lock:cobalt', [0, 20.8, 3.4], [0, 20.8, 9.4], 4, 4)
 fan([1.6, 21, 8.6], [4.6, 17.6, 8.3], [5.8, 14.3, 8.1])
 bone('tail_3', 0, 20.4, 4.4, 'tail_2')
 fan([1.5, 20.8, 4.4], [3.6, 17.8, 3], [4.4, 14.6, 1.8])

 for (const s of sides) for (const [name, z, back] of [['front', -3.6, -.7], ['rear', 8.8, .8]]) {
  const n = name + '_' + side(s), x = s * 4.4
  bone('leg_' + n, x, 6, z)
  box('coat', x + s * .3, 5.5, z + .4, 4, 3, 4)
  bone('shin_' + n, x + s * .5, 3.8, z + back, 'leg_' + n)
  box('coat', x + s * .4, 2.8, z + back * .7, 3, 3, 3)
  bone('paw_' + n, x + s * .2, 1.6, z, 'shin_' + n)
  box('paw', x + s * .2, 1, z - 1, 4, 2, 5)
 }
 use('heart')
}

const legs = [['rear', -1, 0], ['front', -1, .75], ['rear', 1, .5], ['front', 1, .25]].map(([end, s, delay]) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(n => n + end + '_' + side(s)), delay, knee: end === 'front' ? 1 : -1, end, s
}))
const eyes = ['eye_right', 'eye_left'], reach = 2.3, duty = .6

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true, stride: strideLength(reach, duty)},
  {key: 'beg', length: 2.4, gesture: true}, hit(), death(2)
 ],
 stand(p, move = () => ({})) {
  for (const leg of legs) plant(p, leg.bones, {knee: leg.knee, ...move(leg)})
 },
 // Hair follows the body a beat late. `amount` is how hard the body moves.
 fluff(p, u, amount, cycles = 1) {
  for (const s of sides) {
   p.turn('skirt_fore_' + side(s), 0, 0, s * amount * (.5 + .5 * wave(u, .15 + (s > 0 ? 0 : .5), cycles)))
   p.turn('skirt_hind_' + side(s), 0, 0, s * amount * (.5 + .5 * wave(u, .28 + (s > 0 ? 0 : .5), cycles)))
  }
 },
 plume(p, u, yaw, roll, cycles = 1) {
  for (const [i, name] of ['tail_0', 'tail_1', 'tail_2', 'tail_3'].entries()) p.turn(name, 0, yaw * (.5 + i * .3) * wave(u, i * .11, cycles), roll * (.4 + i * .3) * wave(u, i * .11, cycles))
 },
 idle(p, u) {
  const tilt = hold(u, .34, .41, .6, .7), pant = wave(u, 0, 4)
  p.move('heart', .25 * wave(u, .1), .12 * pant)
  p.turn('heart', 0, 0, .8 * wave(u, .1))
  p.turn('ruff', .9 * wave(u, .12, 4))
  p.turn('head', 1.2 * pant + 3 * tilt, 5 * tilt, 13 * tilt + 1.5 * wave(u, .2) * (1 - tilt))
  p.turn('tongue', 9 * wave(u, .1, 4))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, 9 * hold(u, .37, .45, .62, .74) + s * (2 + 2 * wave(u, .2)))
  p.turn('crown', 2 * wave(u, .3), 0, -5 * hold(u, .36, .44, .61, .72))
  motion.fluff(p, u, 2)
  motion.plume(p, u, 5, 6)
  blink(p, eyes, u, [.2, .8], .03)
  hang(p, 'bell', 0, 4 * wave(u, .2))
  motion.stand(p)
 },
 walk(p, u) {
  // The lion dog's roll: the whole body tips over the feet that carry it.
  p.move('heart', .7 * wave(u, .13), .2 * wave(u, .1, 2) - .2)
  p.turn('heart', .8 * wave(u, .3, 2), 3 * wave(u, .02), -5 * wave(u, .13))
  p.turn('ruff', 1.5 * wave(u, .2, 2), 0, -1.5 * wave(u, .25))
  p.turn('head', 1.5 * wave(u, .15, 2), -3 * wave(u, .02), 4 * wave(u, .15))
  p.turn('tongue', 12 * wave(u, .25, 2))
  for (const s of sides) p.turn('ear_' + side(s), 4 * wave(u, .3, 2), 0, s * 4 - 4 * wave(u, .28))
  p.turn('crown', 2 * wave(u, .3, 2), 0, -3 * wave(u, .25))
  p.turn('seat', 0, 0, 4 * wave(u, .25))
  motion.fluff(p, u, 9)
  motion.plume(p, u, 7, 9)
  hang(p, 'bell', 8 * wave(u, .2, 2), 12 * wave(u, .2))
  pace(p, u, legs, {duty, reach, raise: 1, roll: 5})
 },
 beg(p, u) {
  // Dip, rock back onto the haunches, two eager bounces, then drop and let the hair settle.
  const up = stops(u, [[0, 0], [.08, -.12], [.25, 1.07], [.32, 1], [.72, 1], [.85, -.07], [.93, 0]])
  const sit = Math.max(0, up), hop = accent(u, .43, .06, .07) + accent(u, .59, .06, .07)
  const settle = wobble(u, .85, 9, 14), held = hold(u, .24, .32, .68, .76), wag = held * wave(u, 0, 5)
  p.move('heart', 0, 5.3 * sit + .8 * hop - .5 * Math.max(0, -up) * 8 - .4 * settle, 1.6 * sit)
  p.turn('heart', 45 * up)
  p.turn('seat', -52 * sit)
  p.turn('head', -26 * sit + 6 * up * (1 - sit) + 5 * hop + 3 * settle, 0, 7 * held * wave(u, .1, 2.5))
  p.turn('tongue', 10 * hop)
  for (const s of sides) {
   const n = side(s), pat = held * wave(u, .05, 5)
   p.turn('ear_' + n, 16 * sit + 5 * settle, 0, s * (4 * sit + 10 * hop + 6 * settle))
   p.turn('skirt_fore_' + n, 0, 0, s * (8 * sit + 6 * hop + 9 * Math.abs(settle)))
   p.turn('skirt_hind_' + n, 0, 0, s * (24 * sit + 6 * hop + 9 * Math.abs(settle)))
   p.turn('leg_front_' + n, 16 * held + 5 * pat, 0, -s * 16 * held)
   p.turn('shin_front_' + n, -52 * held)
   p.turn('paw_front_' + n, -26 * held + 6 * pat)
  }
  p.turn('crown', 6 * hop - 6 * settle)
  p.turn('tail_0', 6 * sit, 9 * wag)
  p.turn('tail_1', 5 * sit - 4 * settle, 10 * wag, 6 * wag)
  p.turn('tail_2', 5 * sit - 8 * settle, 8 * wag, 8 * wag)
  hang(p, 'bell', 10 * hop + 8 * settle, 6 * wag)
  // Front paws leave the floor with the body; the hind paws only shuffle forward.
  for (const {bones, knee, end, s} of legs) {
   if (end === 'rear') plant(p, bones, {knee, x: s * sit, z: -2.2 * sit, y: .5 * accent(u, .17, .08, .08), turn: -s * 12 * sit})
   else if (held < .01 && sit < .02) plant(p, bones, {knee})
  }
 },
 hit(p, u) {
  const k = stops(u, [[0, 0], [.25, 1], [.55, .35], [1, 0]]), late = stops(u, [[0, 0], [.4, 1], [.7, .3], [1, 0]])
  p.move('heart', 0, -.2 * k, 1.2 * k)
  p.turn('heart', 4 * k, 0, 3 * k)
  p.turn('head', 11 * k, -4 * k, -5 * k)
  for (const s of sides) p.turn('ear_' + side(s), -6 * late, 0, s * 11 * late)
  for (const name of ['fore', 'hind']) for (const s of sides) p.turn('skirt_' + name + '_' + side(s), 0, 0, s * 12 * late)
  p.turn('crown', 8 * late)
  p.turn('tail_0', 8 * late)
  p.turn('tail_1', 6 * late)
  hang(p, 'bell', -14 * late)
  motion.stand(p)
 },
 death(p, u) {
  // A rug of a dog: it sways, the legs slide out under the hair and the chin lands last.
  const sway = hold(u, .02, .14, .2, .34), fall = drop(u, .18, .4), k = ramp(u, .16, .42), bounce = accent(u, .46, .05, .1)
  const chin = drop(u, .42, .62), nod = accent(u, .68, .05, .09), late = ramp(u, .4, .74)
  p.move('heart', .8 * sway, -2.2 * fall + .45 * bounce)
  p.turn('heart', 2 * sway, 0, -5 * sway + ramp(u, .3, .5))
  p.turn('head', 5 * sway + 5 * k * (1 - chin) - 9 * chin + 4 * nod, 5 * chin, 4 * chin)
  p.move('head', 0, -.9 * chin, -.8 * chin)
  p.turn('ruff', -3 * chin)
  p.turn('tongue', -14 * chin)
  for (const s of sides) {
   const n = side(s)
   p.turn('ear_' + n, 6 * bounce, 0, s * (12 * late + 8 * bounce))
   for (const name of ['fore', 'hind']) p.turn('skirt_' + name + '_' + n, 0, 0, s * (44 * ramp(u, .18, .4) + 8 * bounce))
  }
  p.turn('seat', -34 * k)
  p.turn('crown', -8 * late - 5 * nod, 0, -12 * late)
  // The plume tips over backwards and its locks go limp.
  p.turn('tail_0', 48 * late - 5 * bounce, 0, -14 * late)
  p.turn('tail_1', -22 * late, 0, -6 * late)
  p.turn('tail_2', -24 * late, 0, -6 * late)
  p.turn('tail_3', -16 * late)
  p.turn('bell', 74 * ramp(u, .22, .42))
  motion.stand(p, ({end, s}) => ({x: s * (end === 'front' ? 1.9 : 2.6) * k, z: (end === 'front' ? -3.8 : 3) * k, turn: -s * (end === 'front' ? 6 : 14) * k}))
 }
}
