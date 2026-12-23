import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, ramp, stops, hold, accent, wobble, drop, stride, strideLength, hit, death} from '../curves.mjs'
import {plant, blink} from '../limbs.mjs'

const {sin, PI} = Math
export const id = 'cobalt_magpie'

export const paints = ({drawing, ramps}) => ({
 // The hood: a light brow over each eye and a sheen on the cheek keep the dark head readable.
 magpie_hood: drawing({base: 'covert:cobalt', faces: {
  sides: `
   detsed
   ....dc
   ....tc
   ...stc
   bcstcb`,
  front: `
   decced
   ......
   ......
   ......
   .ebbe.`
 }}),
 // One sparkle wraps round the outer corner, so the eye reads from the front and the side alike.
 magpie_eye({x, y, W, side}, hand) {
  const far = side === 1 ? (hand === 'r' ? x : W - 1 - x) : side === 0 ? W - 1 - x : x
  if (side > 2) return ramps.maw[1]
  if (y === 1 && !far) return side === 1 ? ramps.glow[5] : ramps.petal[6]
  return y < 2 ? ramps.maw[y ? 0 : 1] : far === 1 ? ramps.petal[3] : ramps.cobalt[far ? 1 : 4]
 },
 // A dark beak with a light ridge and a gilt tip, from the last shard it opened.
 magpie_beak: ({y, side}) => side === 4 ? ramps.cobalt[5] : side === 5 ? ramps.maw[0] : ramps.maw[y ? 0 : 2],
 // The dark hood ends in a soft curve on the white breast. The curve runs over three boxes: the
 // broad breast, the keel in front of it and the lower keel that turns under to the belly.
 magpie_breast: drawing({base: 'coat:marble:0', faces: {
  front: 'cddddc\ncddddc\nbcddcb\n66cc66', sides: 'ccb\nccb\nbbc\n766', top: 'cddddc\ncdcddc\ncddddc'
 }}),
 magpie_keel: drawing({base: 'covert:cobalt', faces: {front: 'deed\ndeed\ncddc', sides: 'dd\ndc\ncb'}}),
 magpie_apron: drawing({base: 'coat:marble:0', faces: {front: '.bbb.\n.....', sides: 'b6\n76', top: 'ccccc\ncbbbc'}}),
 // White belly up to the flank; only the edge under the wing is dark.
 magpie_flank: drawing({base: 'coat:marble:0', faces: {sides: `
  bbbccc
  66bbbc
  7666bb
  776665`}}),
 // Pale rump band: two rows of small feathers that close over the dark tail.
 magpie_rump: drawing({base: 'coat:marble:0', faces: {top: `
  c66c
  6776
  7667
  c77c`, sides: `
  c766
  b656
  bb5b`, back: `
  5665
  4554
  bccb`}}),
 // Dark feathers under the tail that thin out into the white belly.
 magpie_vent: drawing({base: 'coat:marble:0', faces: {back: 'bccb\nbccb\n5bb5', sides: '..bc\n...b\n....'}}),
 // Folded wing: dark at the bend, pale edges on the flight feathers. The white shoulder patch is
 // a group of feathers that lie over each other and end in round tips towards the tail.
 magpie_wing: drawing({base: 'quill:cobalt:petal:25', faces: {sides: `
  dc77776cd
  dc6777665
  cc5667776
  bcb556665
  bbccb555c
  abbccdest`}}),
 magpie_scapular: drawing({base: 'coat:marble:0', faces: {
  top: `
   c6
   67
   77
   76
   dd
   cd`,
  sides: 'dd6776', front: 'dc', back: '56'
 }}),
 // One leg wears a gilt ring: somebody once tried to keep this bird.
 magpie_leg: ({y, side}, ring) => ring && side < 4 && y === 1 ? ramps.gold[side ? 4 : 2] : ramps.cobalt[side === 4 ? 4 : y % 2 ? 1 : 3]
})

const tail = [[4, 2, 5, 'covert:cobalt'], [5, 1, 6, 'quill:cobalt:petal:20'], [4, 1, 6, 'quill:cobalt:petal:40'], [3, 1, 5, 'quill:petal:cobalt:0']]

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A magpie dipped tail first in cobalt glaze. It collects every shard that falls from the broken columns and chatters at anyone who walks too close to its hoard.',
  role: 'Creature', health: 8, collision: {width: .5, height: .9}, yaw: .62, pitch: .22
 })
 // A plump teardrop, round from the front and from the side: every box is a little narrower or
 // more tilted than its neighbour. The dark back runs out into the tail over a pale rump.
 bone('heart', 0, 8, 1, null)
 box('covert:cobalt:petal', 0, 11.2, 1.4, 6, 3, 7, {pitch: 20})
 box('magpie_flank', 0, 8.7, .3, 5, 4, 6, {pitch: 16})
 box('coat:marble:0', 0, 6.5, .6, 4, 2, 5, {pitch: 8})
 box('coat:marble:0', 0, 5.6, .8, 3, 1, 4, {pitch: 2})
 box('magpie_vent', 0, 7.7, 4, 4, 3, 4, {pitch: -20})
 box('magpie_rump', 0, 10.2, 5, 4, 3, 4, {pitch: 6})
 bone('breast', 0, 9.5, -2)
 box('magpie_breast', 0, 10, -2.6, 6, 4, 3, {pitch: 8})
 box('magpie_keel', 0, 10.4, -4.1, 4, 3, 2, {pitch: 12})
 box('magpie_apron', 0, 8.5, -3.75, 5, 2, 2, {pitch: -12})
 box('coat:marble:0', 0, 7.15, -2.45, 4, 2, 3, {pitch: -32})

 bone('head', 0, 12.4, -3)
 box('covert:cobalt', 0, 12.6, -2.5, 5, 3, 4, {pitch: 20})
 box('magpie_hood', 0, 15.1, -4.3, 6, 5, 6)
 box('covert:cobalt', 0, 17.5, -3.9, 4, 1, 5, {pitch: 5})
 box('covert:cobalt', 0, 14.8, -1, 4, 4, 2, {pitch: 14})
 box('magpie_beak', 0, 14.9, -8.3, 2, 2, 3, {pitch: -4})
 box('brass', 0, 14.7, -10.2, 1, 1, 2, {pitch: -14})
 // The find waits inside the hood until the beak picks it up.
 bone('shard', 0, 14.9, -4.6, 'head')
 box('pearl', 0, 14.9, -4.6, 2, 2, 1, {roll: 45})
 bone('jaw', 0, 13.7, -7, 'head')
 box('magpie_beak', 0, 13.5, -8.2, 1, 1, 3)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.3, 15.3, -6.2, 'head')
  box(s < 0 ? 'magpie_eye:r' : 'magpie_eye', s * 2.35, 15.3, -6.1, 2, 3, 3)
 }

 // Folded wings hang from the shoulder, with the long flight feathers crossing over the rump.
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.3, 12.4, -1.6)
  box('magpie_wing', s * 3.6, 9.7, 1.7, 1, 6, 9, {pitch: 16, roll: s * 7})
  // White shoulder feathers round the edge between wing and back: from behind they form a V.
  box('magpie_scapular', s * 2.7, 12.75, 1.5, 2, 1, 6, {pitch: 18, roll: -s * 24, yaw: -s * 9})
  bone('tip_' + side(s), s * 3.7, 9.4, 4.6, 'wing_' + side(s))
  box('quill:cobalt:petal:45', s * 3.4, 8.6, 7.2, 1, 3, 7, {pitch: 6})
 }

 // A long graduated tail that lifts towards the tip.
 let [y, z] = [10.2, 6.4]
 for (const [i, [w, h, d, paint]] of tail.entries()) {
  const rise = 6 + i * 3, a = rise * PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(paint, 0, y + sin(a) * d / 2, z + Math.cos(a) * d / 2, w, h, d, {pitch: -rise})
  if (i === 1) box('quill:cobalt:petal:0', 0, y - .6 + sin(a) * d / 2, z + 1 + Math.cos(a) * d / 2, 6, 1, 5, {pitch: -rise})
  ;[y, z] = [y + sin(a) * (d - 1.4) + .26, z + Math.cos(a) * (d - 1.4)]
 }

 for (const s of sides) {
  const x = s * 1.8, n = side(s)
  bone('leg_' + n, x, 6.4, .8)
  box('covert:cobalt', x, 5.4, 1.3, 2, 3, 3, {pitch: -14})
  bone('shin_' + n, x, 4.1, 2, 'leg_' + n)
  box(s > 0 ? 'magpie_leg:ring' : 'magpie_leg', x, 2.6, 1.7, 1, 4, 1, {pitch: 10})
  bone('foot_' + n, x, .9, 1.3, 'shin_' + n)
  // Two jointed toes in front and one behind, at slightly different heights so they stay thin.
  for (const t of sides) box('magpie_leg', x + t * .72, .74 + t * .12, .6, 1, 1, 2, {yaw: -t * 24})
  box('magpie_leg', x + s * .26, 1, 2.4, 1, 1, 2, {pitch: 12})
  bone('toes_' + n, x, .8, -.1, 'foot_' + n)
  for (const t of sides) box('magpie_leg', x + t * 1.15, .68 + t * .05, -.9, 1, 1, 2, {yaw: -t * 10, pitch: -8})
 }
}

const legs = sides.map(s => ['leg_', 'shin_', 'foot_'].map(n => n + side(s)))
// The roots of the toes stand this far above the floor; the claws touch it.
const sole = .12
const eyes = ['eye_right', 'eye_left'], feathers = ['tail_0', 'tail_1', 'tail_2', 'tail_3']
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .6, loop: true, stride: strideLength(2.4, .5)},
  {key: 'peck', length: 2.4, gesture: true}, hit(), death(2)
 ],
 stand(p, foot = {}) {
  for (const leg of legs) plant(p, leg, {knee: -1, ...foot, y: sole + (foot.y ?? 0)})
 },
 // Positive lifts the tail; each joint follows a little less.
 rudder(p, lift, late = lift) {
  feathers.forEach((name, i) => p.turn(name, -(i ? late : lift) * [.5, .3, .25, .2][i]))
 },
 idle(p, u) {
  // Birds look in jumps: a snap, then a real hold.
  const yaw = stops(u, [[.08, 0], [.11, 34], [.29, 34], [.32, -26], [.5, -26], [.53, 6], [.8, 6], [.83, 0]])
  const roll = stops(u, [[.29, 0], [.32, 13], [.5, 13], [.53, 0]])
  p.move('heart', 0, .15 * wave(u, .1, 2))
  p.turn('heart', 1.2 * wave(u, 0, 2) - 3 * accent(u, .55, .04, .09))
  p.turn('head', -2 * wave(u, .05, 2) + 7 * hold(u, .52, .55, .66, .72), yaw, roll)
  motion.rudder(p, 16 * accent(u, .13, .03, .1) + 22 * accent(u, .56, .03, .12) + 2 * wave(u, .2), 9 * accent(u, .17, .05, .1) + 14 * accent(u, .6, .05, .12) + 3 * wave(u, .3))
  sides.forEach((s, i) => {
   const shrug = accent(u, .7 + i * .035, .03, .07)
   p.turn('wing_' + side(s), -7 * shrug, 0, s * (15 * shrug + breath(2 * u)))
   p.turn('tip_' + side(s), 6 * shrug)
  })
  p.move('breast', 0, .15 * wave(u, .15, 2), -.2 * breath(2 * u))
  blink(p, eyes, u, [.1, .31, .74], .03)
  motion.stand(p)
 },
 walk(p, u) {
  // The magpie bounce: both feet land together, the tail pumps against the body.
  const air = u > .5 ? sin(PI * (u - .5) / .5) : 0
  p.move('heart', 0, stops(u, [[0, -.2], [.16, -1.3], [.36, -.5], [.5, 0], [1, -.2]]) + 2.6 * air)
  p.turn('heart', stops(u, [[0, 3], [.18, -5], [.42, 5], [.62, 9], [.85, -2], [1, 3]]))
  p.turn('head', stops(u, [[0, -2], [.2, 5], [.45, -6], [.65, -7], [.88, 3], [1, -2]]))
  p.move('head', 0, 0, stops(u, [[0, -.5], [.3, .3], [.6, .3], [1, -.5]]))
  motion.rudder(p, stops(u, [[0, 2], [.2, 20], [.5, -8], [.75, -14], [1, 2]]), stops(u, [[0, -9], [.12, 0], [.34, 16], [.62, -8], [.86, -14], [1, -9]]))
  for (const s of sides) {
   p.turn('wing_' + side(s), -4 * air, 0, s * (14 * air + 2))
   const {fore, up} = stride(u, s > 0 ? 0 : -.03, .5)
   p.turn('toes_' + side(s), -46 * up)
   plant(p, ['leg_', 'shin_', 'foot_'].map(n => n + side(s)), {z: -2.4 * fore, y: sole + 2.6 * up, toe: -26 * up, knee: -1})
  }
 },
 peck(p, u) {
  // Something shines. One eye takes aim, a hop, three pecks, and the find goes up in the air.
  const near = ramp(u, .22, .3) - ramp(u, .9, .97), leap = hold(u, .21, .255, .265, .31) + .8 * hold(u, .89, .93, .94, .98)
  const aim = hold(u, .03, .07, .18, .23), down = hold(u, .28, .34, .63, .69), proud = hold(u, .72, .79, .87, .94)
  const tap = [.37, .5, .62].reduce((sum, at) => sum + accent(u, at, .045, .055), 0), flip = hold(u, .64, .7, .8, .88)
  p.move('heart', 0, 1.8 * leap - 1.5 * down - .7 * hold(u, .17, .205, .21, .24) + .5 * proud, -3 * near)
  p.turn('heart', -25 * down - 15 * tap + 13 * proud + 3 * leap)
  p.turn('head', -14 * down - 22 * tap + 5 * aim + 40 * flip * (1 - proud) + 14 * proud, 38 * aim + 16 * hold(u, .42, .44, .45, .47), 26 * aim)
  p.turn('jaw', 0); p.turn('jaw', -16 * hold(u, .56, .6, .61, .64) - 24 * hold(u, .7, .73, .755, .79))
  motion.rudder(p, 12 * down + 14 * tap + 34 * proud - 10 * leap, 6 * down + 10 * tap + 24 * hold(u, .75, .83, .89, .96) - 14 * leap)
  p.move('breast', 0, .5 * proud, -1.1 * proud)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (26 * leap + 16 * proud + 5 * tap))
   p.turn('tip_' + side(s), 10 * proud)
  }
  // The beak closes on the shard, tosses it along its own line, catches it and tucks it away.
  const held = u > .625 && u < .9 ? 1 : 0, toss = u > .73 && u < .81 ? sin(PI * (u - .73) / .08) : 0
  p.move('shard', 0, -.7 * held, (-6.4 - 6 * toss) * held)
  p.turn('shard', 0, 0, 180 * ramp(u, .73, .81))
  blink(p, eyes, u, [.2, .37, .5, .62, .84], .025)
  motion.stand(p, {z: -3 * near, y: 1.6 * leap, toe: -20 * leap})
 },
 hit(p, u) {
  const k = stops(u, [[0, 0], [.25, 1], [.7, -.15], [1, 0]]), late = stops(u, [[0, 0], [.4, 1], [.8, -.12], [1, 0]])
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 14 * k, 0, 5 * k)
  p.turn('head', -12 * k + 6 * late, 12 * late, -8 * k)
  p.turn('jaw', -22 * k)
  motion.rudder(p, -26 * k, -22 * late)
  for (const s of sides) {
   p.turn('wing_' + side(s), -10 * k, 0, s * 46 * k)
   p.turn('tip_' + side(s), 14 * late)
  }
  blink(p, eyes, u, [.25], .3)
  motion.stand(p)
 },
 death(p, u) {
  // It totters, throws one wing out for balance, goes over on its side, and the tail falls last.
  const over = 86 * drop(u, .34, .52) - 6 * accent(u, .57, .05, .06), down = smooth((u - .3) / .22), rest = smooth((u - .56) / .24)
  const sway = stops(u, [[0, 0], [.08, -7], [.2, 9], [.3, -9], [.36, 0]])
  p.turn('heart', 6 * hold(u, .02, .1, .3, .42), 0, sway + over)
  p.move('heart', 3 * down)
  p.turn('head', -10 * hold(u, .1, .2, .3, .4) + 8 * rest, -14 * rest, -.6 * sway - 22 * hold(u, .36, .46, .5, .62) + 10 * rest)
  p.turn('jaw', -14 * hold(u, .1, .16, .4, .6) - 7 * rest)
  // The free wing flaps twice, then slides down over the flank.
  const free = side(1), open = hold(u, .06, .14, .46, .7), beat = u > .12 && u < .44 ? sin(2 * PI * (u - .12) / .16) : 0
  p.turn('wing_' + free, -8 * open, 0, 62 * open + 14 * beat + 10 * rest)
  p.turn('tip_' + free, 12 * open - 6 * beat, 0, 14 * open + 6 * rest)
  p.turn('wing_' + side(-1), 0, 0, -20 * hold(u, .1, .16, .28, .38))
  motion.rudder(p, 14 * hold(u, .08, .2, .4, .56), 10 * hold(u, .12, .24, .44, .6))
  feathers.forEach((name, i) => p.turn(name, 0, (i ? 7 : 4) * hold(u, .36, .5, .56 + i * .03, .72 + i * .04) - 2.5 * wobble(u, .74 + i * .03, 5, 16)))
  for (const s of sides) {
   const n = side(s), curl = smooth((u - .5 - (s > 0 ? .05 : 0)) / .24), step = hold(u, s > 0 ? .1 : .2, s > 0 ? .15 : .25, s > 0 ? .16 : .26, s > 0 ? .22 : .32)
   // The legs fold up against the belly and the toes close like a fist, the upper leg a little less.
   p.turn('leg_' + n, 26 * step + (s > 0 ? 76 : 92) * curl)
   p.turn('shin_' + n, -34 * step - (s > 0 ? 136 : 158) * curl)
   p.turn('foot_' + n, 8 * step - (s > 0 ? 54 : 62) * curl)
   p.turn('toes_' + n, -84 * smooth((u - .56 - (s > 0 ? .06 : 0)) / .24))
  }
  for (const name of eyes) p.grow(name, 1, 1 - .88 * smooth((u - .5) / .16), 1)
  p.land(1)
 }
}
