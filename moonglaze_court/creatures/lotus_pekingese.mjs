import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

export const id = 'lotus_pekingese'

// The flat face of a lion dog: a cobalt mask with the eyes low and wide, a wrinkle over the
// nose and the corners of a smile.
export const paints = ({drawing}) => ({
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
 const {bone, box, lotus, use} = creature(id, {
  story: 'A lapdog of the old court, small enough to sleep in a tea bowl. It carries its lotus like a crown and its plumed tail like a banner.',
  role: 'Companion', health: 12, collision: {width: .8, height: 1.1}, yaw: .7, pitch: .22
 })
 // Low and long: a broad chest, a softer loin and round hips, under a mantle of glazed hair.
 bone('heart', 0, 7, 2, null)
 box('coat', 0, 7.7, -1.6, 12, 8, 7)
 box('coat', 0, 7.75, 5, 10, 7, 7)
 box('coat', 0, 8.1, 9.5, 11, 7, 6)
 box('locks:cobalt:petal:20', 0, 12.2, 4.7, 9, 2, 13)
 for (const s of sides) {
  box('locks:cobalt:petal:24', s * 5.4, 9.6, 1.4, 3, 6, 5, {roll: s * 15})
  box('locks:cobalt:petal:24', s * 5.1, 10.1, 5.4, 3, 5, 5, {roll: s * 17})
  box('locks:cobalt:petal:24', s * 5.6, 9.4, 10, 3, 6, 5, {roll: s * 13})
 }
 bone('seat', 0, 10, 12)
 box('locks:marble:cobalt:20', 0, 7.2, 12.9, 10, 7, 2)

 // Side hair in two panels, so a step can ripple through it.
 for (const s of sides) for (const [name, z, d] of [['fore', 2.3, 6], ['hind', 8.7, 7]]) {
  bone('skirt_' + name + '_' + side(s), s * 5.6, 8.6, z)
  box('locks:marble:cobalt:26', s * 7, 5.7, z, 2, 8, d, {roll: s * 6})
 }

 // The lion ruff: a curled crown behind the head, two heavy side manes and a bib.
 bone('ruff', 0, 11, -4)
 box('curl:marble', 0, 14.2, -2.8, 15, 9, 3)
 box('locks:marble:cobalt:18', 0, 7.6, -6.6, 11, 7, 4)
 for (const s of sides) {
  box('locks:marble:cobalt:20', s * 7.2, 10.2, -4.4, 5, 12, 5, {roll: s * 6})
  box('tuft:marble', s * 9.4, 8.8, -3.4, 0, 11, 5, {roll: s * 6, yaw: -s * 8})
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
 box('peke_tongue', 0, 7.6, -13.4, 2, 2, 1)
 for (const s of sides) {
  bone('eye_' + side(s), s * 4, 12.4, -11.9, 'head')
  box('peke_eye', s * 4, 13, -11.95, 4, 4, 1)
  bone('ear_' + side(s), s * 6.4, 17, -8.6, 'head')
  box('coat:cobalt', s * 6.8, 17.2, -8.6, 4, 2, 4, {roll: s * 16})
  box('locks:cobalt:petal:16', s * 8.2, 14, -8.7, 2, 7, 5, {roll: s * 9})
  box('locks:cobalt:petal:26', s * 8.8, 9.7, -8.9, 2, 5, 4, {roll: s * 5})
 }
 bone('crown', 0, 18, -6.6, 'head')
 box('brass', 0, 18.3, -6.6, 6, 1, 6)
 lotus(0, 18.4, -6.6)

 // The plume climbs, folds forward over the back and spills to the right.
 bone('tail_0', 0, 11, 11.6)
 box('coat', 0, 14, 12.5, 4, 7, 4, {pitch: -10})
 bone('tail_1', 0, 16.8, 12.6, 'tail_0')
 for (const s of sides) {
  box('locks:marble:cobalt:26', .4 + s * 2.1, 17.2 + s * .3, 9.8, 4, 7, 8, {pitch: 14, roll: s * 13})
  box('tuft:marble', .4 + s * 4.7, 14.9, 10.2, 0, 5, 7, {pitch: 14, roll: s * 18})
 }
 box('locks:cobalt:petal:20', .4, 20.8, 9.2, 3, 2, 8, {pitch: 14})
 bone('tail_2', .6, 19, 6.6, 'tail_1')
 for (const s of sides) box('locks:marble:cobalt:34', 1.2 + s * 2.2, 17.8 - s * .6, 4.4, 4, 6, 5, {pitch: -14, roll: s * 13 - 10})
 box('locks:cobalt:petal:24', 1.6, 20.9, 3.8, 3, 2, 5, {pitch: -14, roll: -10})
 box('locks:petal:cobalt:30', 2.2, 16.8, 1.7, 5, 5, 2, {pitch: -22, roll: -14})

 for (const s of sides) for (const [name, z, back] of [['front', -3.6, -.7], ['rear', 8.8, .8]]) {
  const n = name + '_' + side(s), x = s * 4.4
  bone('leg_' + n, x, 6, z)
  box('coat', x - s * .1, 5.5, z + (name === 'front' ? .1 : .4), 4, 3, 4)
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
  for (const [i, name] of ['tail_0', 'tail_1', 'tail_2'].entries()) p.turn(name, 0, yaw * (.5 + i * .3) * wave(u, i * .11, cycles), roll * (.4 + i * .3) * wave(u, i * .11, cycles))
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
  p.move('heart', 0, 4.7 * sit + .8 * hop - .5 * Math.max(0, -up) * 8 - .4 * settle, 1.6 * sit)
  p.turn('heart', 45 * up)
  p.turn('seat', -26 * sit)
  p.turn('head', -30 * sit + 6 * up * (1 - sit) + 5 * hop + 3 * settle, 0, 7 * held * wave(u, .1, 2.5))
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
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 4 * k, 0, 4 * k)
  p.turn('head', 12 * k, -7 * k, -6 * k)
  for (const s of sides) p.turn('ear_' + side(s), -8 * late, 0, s * 14 * late)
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
  p.move('heart', .8 * sway, -2.6 * fall + .45 * bounce)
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
  p.turn('tail_0', 8 * late - 4 * bounce, 0, -35 * late)
  p.turn('tail_1', 4 * late, 0, -14 * late)
  p.turn('tail_2', -6 * late, 0, -14 * late)
  p.turn('bell', 74 * ramp(u, .22, .42))
  motion.stand(p, ({end, s}) => ({x: s * (end === 'front' ? 1.4 : 2.2) * k, z: (end === 'front' ? -4.4 : 3) * k, turn: -s * (end === 'front' ? 6 : 14) * k}))
 }
}
