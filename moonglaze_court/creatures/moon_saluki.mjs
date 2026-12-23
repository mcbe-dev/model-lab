import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, ramp, stops, accent, wobble, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

const {sin, cos, PI, max, min} = Math
export const id = 'moon_saluki'

// White porcelain under a grizzled cobalt saddle, with the moon it chases painted on the ribs.
export const paints = ({drawing, styles, ramps, hash}) => ({
 // The saddle ends in a ragged edge and thins out into single brush marks.
 saluki_coat(f, line = 60) {
  if (f.side > 3 || f.side === 1 && line < 60) return styles.coat(f, f.side === 4 ? 'cobalt' : 'marble')
  const edge = f.H * line / 100 + (hash(f.x >> 1, f.side, f.W + f.H) - .5) * 2.6
  if (f.y <= edge - 1) return styles.coat(f, 'cobalt')
  if (f.y <= edge) return ramps.petal[2]
  return f.y < edge + 1.6 && hash(f.x * 5 + f.y * 11, f.side) > .8 ? ramps.petal[3] : styles.coat(f, 'marble')
 },
 saluki_moon: drawing({base: 'saluki_coat:82', faces: {
  sides: `
   ........
   .....67.
   ....77..
   ....7...
   ....7..s
   ....77..
   .....67.
   ........
   ........
   ........`
 }}),
 saluki_star: drawing({base: 'saluki_coat:62', faces: {sides: `
  .......
  ..s....
  .s7s...
  ..s..7.
  .......
  .......
  .......
  .......`}}),
 saluki_face: drawing({base: 'coat:cobalt', faces: {
  front: `
   de77ed
   dd77dd
   d7777d
   c7777c
   677776
   566665`,
  sides: `
   eeeedd
   dddddd
   dddddc
   7ddddc
   677dcc
   5667cb`,
  top: `
   dcccdd
   de77ed
   de77ed
   de77ed
   de77ed
   ed77de`
 }}),
 saluki_snout: drawing({base: 'coat', faces: {
  top: `
   c7c
   c7c
   d7d
   777`,
  sides: `
   7cdd
   777c
   6666`
 }}),
 saluki_tip: drawing({base: 'coat', faces: {
  sides: `
   dc7
   kk6`,
  front: `
   dd
   kk`,
  top: `
   77
   7c
   cc`
 }}),
 // The eye wraps around the corner of the narrow skull, as sighthound eyes do.
 saluki_eye_r: drawing({base: 'coat:cobalt', faces: {front: `
   se
   Lk
   ck`, sides: `
   edd
   kkd
   kcd`}}),
 saluki_eye_l: drawing({base: 'coat:cobalt', faces: {front: `
   es
   kL
   kc`, sides: `
   edd
   kkd
   kcd`}}),
 saluki_pendant: drawing({base: 'brass', faces: {front: `
   LK
   JI`}})
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A sighthound that races the moon along the terrace rim every night and has never once let it win. Its feathered ears stream behind it like banners.',
  role: 'Creature', health: 18, collision: {width: .7, height: 1.6}, yaw: .74, pitch: .2
 })
 bone('heart', 0, 17, 0, null)
 box('saluki_moon', 0, 15, -1, 6, 10, 8)
 box('coat:cobalt', 0, 19.7, -1.4, 4, 1, 6)
 box('coat', 0, 14.2, -4.9, 5, 8, 2, {pitch: 6})
 box('coat', 0, 9.8, -.6, 4, 2, 6, {pitch: -8})
 // Tucked waist under an arched loin, then a sloping croup.
 bone('rump', 0, 17.6, 3)
 box('saluki_coat:80', 0, 17.7, 5.4, 4, 5, 7, {pitch: -3})
 box('coat', 0, 14.8, 4.2, 3, 2, 5, {pitch: -24})
 box('saluki_coat:62', 0, 16.8, 10, 5, 6, 6, {pitch: 13})

 bone('neck', 0, 17.8, -3.6)
 box('saluki_coat:52', 0, 19.7, -4.9, 4, 7, 5, {pitch: -36})
 bone('throat', 0, 22.2, -6.8, 'neck')
 box('collar', 0, 22.4, -6.7, 5, 3, 6, {pitch: -32})
 box('saluki_coat:55', 0, 25.3, -8.6, 3, 7, 4, {pitch: -26})
 bone('moon', 0, 20.6, -9.4, 'throat')
 box('brass', 0, 20.2, -9.4, 1, 1, 1)
 box('saluki_pendant', 0, 18.9, -9.5, 2, 2, 1)

 bone('head', 0, 27.6, -9.4, 'throat')
 box('saluki_face', 0, 29, -12, 6, 6, 6)
 box('saluki_snout', 0, 27.9, -16.7, 3, 3, 4)
 box('saluki_tip', 0, 27.7, -20, 2, 2, 3)
 box('coat', 0, 26.2, -17.2, 2, 1, 6)
 box('nose', 0, 28.35, -21.3, 2, 1, 1)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.3, 29.3, -13.8, 'head')
  box(s > 0 ? 'saluki_eye_r' : 'saluki_eye_l', s * 2.3, 29.6, -13.8, 2, 3, 3)
 }
 for (const s of sides) {
  // Silky ears hang from high on the skull and end in loose feathering.
  const lean = more => ({roll: s * (7 + more), pivot: [s * 2.6, 31.4, -11]})
  bone('ear_' + side(s), s * 2.6, 31.4, -11, 'head')
  box('locks:cobalt:petal:0', s * 3.5, 29.2, -10.6, 1, 5, 4, lean(0))
  bone('fringe_' + side(s), s * 3.7, 27.2, -10.6, 'ear_' + side(s))
  box('locks:cobalt:petal:40', s * 3.8, 24.6, -10.4, 1, 6, 5, lean(2))
  box('tuft:petal', s * 3.8, 21.8, -10.2, 0, 4, 5, lean(2))
 }

 // A low tail that sweeps down and hooks up, with feathering under its length.
 use('rump')
 let at = [18, 12.4], parent = 'rump'
 for (const [i, [length, w, rise, tone, fringe]] of [
  [5, 2, -58, 'coat:cobalt', 0], [5, 2, -40, 'coat:cobalt', 4], [5, 2, -8, 'locks:cobalt:marble:0', 5], [4, 1, 34, 'coat', 4]
 ].entries()) {
  const a = rise * PI / 180, dy = sin(a), dz = cos(a), on = (far, drop = 0) => [at[0] + dy * far - dz * drop, at[1] + dz * far + dy * drop]
  bone('tail_' + i, 0, ...at, parent)
  parent = 'tail_' + i
  box(tone, 0, ...on(length / 2), w, w, length + 1, {pitch: -rise})
  if (fringe) box('tuft:marble', 0, ...on(length / 2, w / 2 + fringe / 2 - .4), 0, fringe, length + 1, {pitch: -rise})
  at = on(length)
 }

 for (const s of sides) {
  const n = side(s)
  bone('leg_front_' + n, s * 2.2, 14.6, -3.6)
  box('coat', s * 2.3, 12.2, -2.6, 2, 6, 4, {pitch: -20})
  bone('shin_front_' + n, s * 2.2, 9.6, -1.2, 'leg_front_' + n)
  box('coat', s * 2.4, 6, -2.4, 2, 9, 2, {pitch: 18})
  box('tuft:cobalt', s * 2.4, 6.8, -1.1, 0, 5, 2, {pitch: 18})
  bone('paw_front_' + n, s * 2.2, 2.1, -3.8, 'shin_front_' + n)
  box('paw', s * 2.4, 1, -4.4, 3, 2, 4)
  bone('leg_rear_' + n, s * 2.2, 16, 9.4, 'rump')
  box('saluki_star', s * 2.3, 13.8, 10, 3, 8, 7, {pitch: -16})
  box('coat', s * 2.4, 9.4, 12.4, 2, 5, 3, {pitch: -38})
  bone('shin_rear_' + n, s * 2.2, 7.6, 14.2, 'leg_rear_' + n)
  box('coat', s * 2.4, 4.9, 13.1, 2, 7, 2, {pitch: 24})
  box('tuft:cobalt', s * 2.4, 6.2, 14.9, 0, 4, 2, {pitch: 24})
  bone('paw_rear_' + n, s * 2.2, 2.1, 11.7, 'shin_rear_' + n)
  box('paw', s * 2.4, 1, 11.1, 3, 2, 4)
 }
}

const plume = ['tail_0', 'tail_1', 'tail_2', 'tail_3'], eyes = ['eye_right', 'eye_left']
const leg = (name, s) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), knee: -1, s, rear: name === 'rear',
 delay: (name === 'rear') === s > 0 ? 0 : .5, x: -.6 * s, z: name === 'rear' ? -1.2 : 0
})
const legs = sides.flatMap(s => [leg('front', s), leg('rear', s)])
const stand = (p, front = {}, rear = front) => {
 for (const l of legs) plant(p, l.bones, {knee: -1, ...(l.rear ? rear : front)})
}
// Ear leather leads and its fringe follows a beat later.
const ears = (p, pitch, roll, lag = pitch) => {
 for (const s of sides) {
  p.turn('ear_' + side(s), pitch, 0, s * roll)
  p.turn('fringe_' + side(s), lag, 0, s * roll * .5)
 }
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .8, loop: true, stride: strideLength(4.8, .46)},
  {key: 'bow', length: 2.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  // It stands square, scans the horizon once and rests again.
  const scan = hold(u, .3, .37, .5, .6), back = hold(u, .52, .6, .66, .76)
  p.move('heart', .3 * wave(u, .1), -.25 + .22 * wave(u, 0, 2), 0)
  p.turn('heart', .6 * wave(u, .05, 2), 0, wave(u, .1))
  p.turn('neck', -1.5 * wave(u, .1, 2) + 5 * scan, -10 * scan + 6 * back)
  p.turn('throat', -1.2 * wave(u, .16, 2) + 3 * scan, -14 * scan + 8 * back)
  p.turn('head', 1.5 * wave(u, .2, 2) - 5 * scan, -16 * scan + 10 * back, -3 * scan)
  ears(p, 2 * wave(u, .3, 2) + 5 * accent(u, .39, .04, .12) + 4 * accent(u, .61, .04, .12), 2 + 2 * wave(u, .25, 2), 3 * wave(u, .38, 2))
  plume.forEach((name, i) => p.turn(name, 2 * wave(u, .1 + i * .1, 2), (3 + 2 * i) * wave(u, i * .1)))
  blink(p, eyes, u, [.29, .7], .022)
  stand(p)
  hang(p, 'moon', 3 * wave(u, .3, 2), 2 * wave(u, .2))
 },
 walk(p, u) {
  // A floating trot: both pairs leave the floor for a moment, ears and feathering trail behind.
  p.move('heart', 0, -.7 + .75 * wave(u, .1, 2), 0)
  p.turn('heart', .8 * wave(u, .3, 2), 2 * wave(u, .02), 1.4 * wave(u, .1))
  p.turn('rump', 0, -4 * wave(u, .02), -1.6 * wave(u, .1))
  p.turn('neck', -8 - 2.2 * wave(u, .22, 2), -1.4 * wave(u, .02))
  p.turn('throat', -4 + 1.5 * wave(u, .26, 2))
  p.turn('head', 11 + 1.6 * wave(u, .32, 2), -1 * wave(u, .02))
  ears(p, -14 + 6 * wave(u, .38, 2), 5 + 4 * wave(u, .3, 2), -12 + 9 * wave(u, .5, 2))
  plume.forEach((name, i) => p.turn(name, -[20, 8, 4, 0][i] + 4 * wave(u, .2 + i * .13, 2), (2 + 2 * i) * wave(u, .1 + i * .13)))
  pace(p, u, legs, {duty: .46, reach: 4.8, raise: 2.4, roll: 13})
  hang(p, 'moon', -8 + 9 * wave(u, .4, 2))
 },
 bow(p, u) {
  // A play bow: elbows down, rump high, two inviting bobs, then a light hop back up.
  const dip = stops(u, [[.03, 0], [.08, -.07], [.2, 1.05], [.26, .97], [.36, 1.04], [.44, .94], [.52, 1.04], [.6, 1], [.66, 1.04], [.76, 0]])
  const k = max(0, dip), up = max(0, min(1, (u - .7) / .15)), hop = 4 * up * (1 - up), wag = hold(u, .2, .27, .58, .68)
  const settle = accent(u, .87, .03, .09)
  p.move('heart', 0, -4.5 * dip + 3 * hop - .8 * settle, .8 * k)
  p.turn('heart', -29 * dip + 7 * hop)
  p.turn('rump', 4 * k, 5 * wag * wave(u, .02, 8), 3 * wag * wave(u, .02, 8))
  p.turn('neck', 17 * k - 4 * hop)
  p.turn('throat', 12 * k)
  p.turn('head', 2 * k + 3 * hop, 0, stops(u, [[.24, 0], [.33, 15], [.41, 15], [.49, -13], [.6, -13], [.68, 0]]))
  ears(p, -6 * k + 12 * wobble(u, .2, 5, 9) - 22 * hop + 14 * wobble(u, .85, 7, 20), 3 * k + 10 * hop, 14 * wobble(u, .22, 5, 9) - 18 * hop + 16 * wobble(u, .87, 7, 20))
  plume.forEach((name, i) => p.turn(name, -[74, 18, 6, 0][i] * k - 5 * hop + 6 * wobble(u, .87 + i * .01, 7, 22), (14 + 3 * i) * wag * wave(u, .02 + i * .05, 8)))
  const slide = ramp(u, .07, .2), reach = slide * (1 - ramp(u, .68, .79))
  const lead = max(0, min(1, (u - .68) / .14)), rise = 4 * lead * (1 - lead)
  stand(p, {z: -7.2 * reach, y: 5 * slide * (1 - slide) + 2.6 * rise, toe: -14 * rise}, {y: 2.4 * hop, toe: -18 * hop})
  hang(p, 'moon', 14 * wobble(u, .2, 4, 8) + 14 * wobble(u, .85, 6, 18))
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7)
  p.move('heart', 0, -.9 * k, 1.6 * k)
  p.turn('heart', 4 * k, 2 * k, 4 * k)
  p.turn('neck', 10 * k, 6 * k)
  p.turn('throat', 6 * k, 6 * k)
  p.turn('head', -6 * k, 8 * k, 5 * k)
  ears(p, 14 * accent(u, .3, .3, .7), 14 * k, 18 * accent(u, .4, .3, .6))
  plume.forEach((name, i) => p.turn(name, 4 * k, (5 + 3 * i) * accent(u, .3 + i * .05, .3, .6)))
  stand(p)
  hang(p, 'moon', 24 * k)
 },
 death(p, u) {
  // Front knees go first, the rump follows and one hip rolls out; the long neck lowers last.
  const kneel = ramp(u, .02, .22), sink = ramp(u, .14, .4), roll = ramp(u, .32, .56), rest = ramp(u, .42, .74)
  const land = wobble(u, .4, 5, 16)
  p.move('heart', 0, -4 * kneel - 4.5 * sink + .4 * land, 0)
  p.turn('heart', -12 * kneel * (1 - sink), 0, 3 * roll)
  p.turn('rump', -2 * sink, 8 * roll, 9 * roll)
  p.turn('neck', 6 * kneel * (1 - rest) - 50 * rest, -10 * rest)
  p.turn('throat', 4 * sink * (1 - rest) - 40 * rest, -12 * rest)
  p.turn('head', 8 * kneel * (1 - rest) + 88 * rest + 4 * wobble(u, .74, 5, 20), -8 * rest, 6 * rest)
  ears(p, 8 * kneel * (1 - rest) + 12 * rest + 8 * wobble(u, .74, 5, 18), 40 * rest, 14 * rest)
  plume.forEach((name, i) => {
   const lay = ramp(u, .1 + i * .06, .42 + i * .08)
   p.turn(name, [-20, -14, 18, 38][i] * lay, [14, 18, 22, 20][i] * lay)
  })
  for (const l of legs) {
   p.move(l.bones[0], l.s * .5 * sink, (l.rear ? 2 : 1.6) * sink, 0)
   plant(p, l.bones, {knee: -1, x: l.s * (l.rear ? 1 : .4) * sink, z: l.rear ? -1.6 * sink : -3 * kneel - 5 * sink, y: l.rear ? 0 : 1.4 * kneel * (1 - sink)})
  }
  hang(p, 'moon', 10 * wobble(u, .4, 4, 10))
 }
}
