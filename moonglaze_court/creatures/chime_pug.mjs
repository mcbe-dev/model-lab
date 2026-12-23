import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, stops, accent, wobble, drop, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

const {sin, cos, PI, max, min, abs} = Math
export const id = 'chime_pug'

export const paints = ({drawing, styles, ramps, hash}) => ({
 // Smooth porcelain fur with the pug's dark trace painted down the spine.
 pug_fawn(f) {
  const {x, y, W, H, side} = f, off = abs(x + .5 - W / 2)
  if (side === 4 || side % 2 && (side === 3 || y < 2)) {
   const half = 1.1 + (hash(y >> 1, x > W / 2 ? 1 : 0, W) > .5 ? 1 : 0) + (W > 8 ? .5 : 0)
   if (off < half) return off < .6 + W % 2 * .1 && y % 4 === 1 ? ramps.petal[3] : ramps.cobalt[off > half - 1 ? 3 : 2]
  }
  return styles.coat(f)
 },
 // Soft folds around the neck.
 pug_rolls: f => f.side < 4 && f.y % 3 === 2 && f.y < f.H - 1 ? ramps.marble[(f.x + f.y) % 5 ? 3 : 4] : styles.coat(f),
 // Worried folds over a pale face, darkening into the muzzle.
 pug_brow: drawing({base: 'coat', faces: {front: `
   ..cbb..bbc..
   ....b..b....
   .....bb.....
   ....b..b....
   ....cbbc....
   a..bccccb..a
   ba.cccccc.ab
   abbccccccbba`}}),
 pug_crown: drawing({base: 'coat', faces: {top: `
   ....bb....
   ....cc....
   ...bddb...
   ...cddc...
   ....cc....
   ....bb....`}}),
 // Glossy bulging eyes: the pale corners round them off.
 pug_eye: drawing({base: 'maw', faces: {front: `
   5kk5
   kLkk
   kkkc
   5cd5`}}),
 pug_mask: drawing({base: 'coat:cobalt', faces: {front: `
   ccd..dcc
   bccbbccb
   bcckkccb
   bccakccb`,
  bottom: 'bbabbabb'}}),
 // Upper legs melt into the barrel, so they skip the bright edge of a coat.
 pug_limb: f => styles.coat({...f, y: f.y + 2, H: f.H + 2}),
 // A breeze curls over each haunch.
 pug_breeze: drawing({base: 'pug_limb', faces: {sides: `
   ......
   ..de..
   .c..d.
   .c.cd.
   ..c...
   ...ccd`}}),
 pug_bell: drawing({base: 'marble', faces: {
  front: `
   666
   b7b
   cbc`,
  back: `
   666
   b7b
   cbc`,
  sides: `
   666
   b7b
   cbc`
 }})
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A pug that wears a porcelain wind chime on its collar. It snores in the pavilion doorway, and the chime rings softly with every breath.',
  role: 'Companion', health: 14, collision: {width: .7, height: .9}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 9, 3, null)
 box('pug_fawn', 0, 10.4, -.6, 11, 8, 9, {pitch: 3})
 box('pug_fawn', 0, 10, 6.5, 10, 7, 7, {pitch: -4})
 box('plates', 0, 6.4, 2.6, 8, 2, 12)

 bone('head', 0, 13, -4)
 box('pug_rolls', 0, 13.6, -4.4, 10, 7, 4, {pitch: -8})
 box('pug_brow', 0, 16.8, -8.6, 12, 8, 8)
 box('pug_crown', 0, 20.6, -8.3, 10, 2, 6)
 // The muzzle hangs in two soft flews with the chin between them.
 box('pug_mask', 0, 14.5, -13.3, 8, 4, 2)
 box('coat:cobalt', 0, 12.3, -12, 4, 2, 3)
 for (const s of sides) box('coat:cobalt', s * 2.2, 12.8, -14.4, 3, 3, 2, {roll: -s * 6})
 box('coat:cobalt', 0, 17.7, -12.8, 3, 1, 1)
 box('nose', 0, 16, -14, 4, 2, 2)
 for (const s of sides) {
  // Button ears: a stub on the crown whose tip folds down over the temple.
  const fold = {roll: -s * 14, pivot: [s * 5, 21, -8]}
  bone('ear_' + side(s), s * 4.8, 21, -8, 'head')
  box('coat:cobalt', s * 5.4, 21.1, -8, 4, 2, 4, fold)
  box('coat:cobalt', s * 7, 18.8, -8.9, 1, 4, 5, fold)
  box('coat:cobalt', s * 7.2, 16.3, -9.6, 1, 2, 3, fold)
  use('head')
 }
 bone('eyes', 0, 17.2, -12.6, 'head')
 for (const s of sides) box('pug_eye', s * 3.7, 17.2, -12.55, 4, 4, 1)
 bone('tongue', 0, 12.4, -14.2, 'head')
 box('blush', 0, 11.6, -14.4, 2, 2, 1)

 // The chime hangs from the collar in front of the chest, clear of both legs.
 bone('collar', 0, 10, -4)
 box('collar', 0, 10.3, -5.1, 9, 2, 2)
 bone('chime', 0, 9.8, -7.2, 'collar')
 box('brass', 0, 9.2, -7.2, 2, 2, 2)
 box('pug_bell', 0, 7.2, -7.2, 3, 3, 3)
 bone('clapper', 0, 6.8, -7.2, 'chime')
 box('pearl', 0, 5.2, -7.2, 2, 2, 2)

 // The tail is one tight curl: short pieces turn around its middle like a snail.
 const coil = degrees => {
  const a = degrees * PI / 180
  box('pug_fawn', degrees % 90 ? -.15 : .15, 16.4 + 3 * sin(a), 9.6 + 3 * cos(a), 3, 2, 3, {pitch: 90 - degrees})
 }
 bone('tail_0', 0, 13, 9.4)
 box('coat', .15, 13.4, 10.2, 3, 2, 3)
 coil(-45)
 coil(0)
 bone('tail_1', 0, 17.6, 12.4, 'tail_0')
 coil(45)
 coil(90)
 bone('tail_2', 0, 19.4, 8.4, 'tail_1')
 coil(135)
 coil(180)
 box('coat:cobalt', 0, 16, 9, 4, 2, 2)

 for (const s of sides) {
  const n = side(s), x = s * 3.7
  bone('leg_front_' + n, x, 9, -2.2)
  box('pug_limb', x + s * .2, 7.6, -2.2, 4, 5, 5)
  bone('shin_front_' + n, x, 5.2, -3, 'leg_front_' + n)
  box('coat:cobalt', x, 3.6, -2.7, 3, 4, 3)
  bone('paw_front_' + n, x, 1.9, -2.2, 'shin_front_' + n)
  box('paw:cobalt', x, 1, -2.9, 4, 2, 5)
  bone('leg_rear_' + n, x, 9.4, 7)
  box('pug_breeze', x + s * .2, 8, 7.2, 4, 6, 6)
  bone('shin_rear_' + n, x, 5, 8.8, 'leg_rear_' + n)
  box('coat:cobalt', x, 3.6, 8.6, 3, 4, 3)
  bone('paw_rear_' + n, x, 1.9, 8, 'shin_rear_' + n)
  box('paw:cobalt', x, 1, 7.2, 4, 2, 5)
 }
}

const legs = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, knee]) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), name, s, knee, delay: s * knee > 0 ? 0 : .5
})))
const stand = (p, step = () => ({})) => legs.forEach(leg => plant(p, leg.bones, {knee: leg.knee, ...step(leg)}))
const reach = 3, duty = .54

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true, stride: strideLength(reach, duty)},
  {key: 'tilt', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // A dozing snore: a long breath in, the head sinks as it goes out, and the chime answers.
  const air = stops(u, [[.02, 0], [.36, 1], [.46, 1], [.78, 0]]), start = accent(u, .84, .02, .08)
  p.move('heart', .3 * wave(u, .1), .5 * air - .3)
  p.turn('heart', 1.4 * air)
  p.turn('head', 3.5 * air - 1.5 + 5 * start, 0, 2.5 * wave(u, .1))
  p.move('head', 0, .4 * air, 0)
  p.move('tongue', 0, .5 * air)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * (2 * air + 12 * accent(u, s > 0 ? .84 : .87, .02, .06)))
  p.turn('tail_0', 0, 0, 7 * wave(u, 0, 5) * hold(u, .5, .56, .7, .76))
  p.turn('tail_2', 4 * wave(u, .2))
  hang(p, 'chime', 5 * wave(u, .3) + 6 * wobble(u, .84, 6, 14), 5 * wave(u, .12))
  p.turn('clapper', -7 * wave(u, .4), 0, 8 * wave(u, .25))
  // Heavy lids: half closed on the breath out, awake again after the snort.
  const doze = stops(u, [[0, 0], [.42, .15], [.6, 1], [.8, 1], [.85, 0]])
  p.grow('eyes', 1, 1 - .85 * doze, 1)
  stand(p)
 },
 walk(p, u) {
  // A perky trot: the rear wiggles against the head and the chime skips along.
  p.move('heart', .35 * wave(u, .1), .7 * wave(u, .06, 2) - .5)
  p.turn('heart', 1.2 * wave(u, .1, 2), 5 * wave(u, .02), 3 * wave(u, .08))
  p.turn('head', 2.4 * wave(u, .22, 2), -6 * wave(u, .04), -2.5 * wave(u, .08))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * (5 + 6 * wave(u, .3, 2)))
  p.move('tongue', 0, -.3 - .3 * wave(u, .3, 2))
  p.turn('tail_0', 4 * wave(u, .2, 2), 0, 14 * wave(u, .12))
  p.turn('tail_2', 5 * wave(u, .3, 2))
  pace(p, u, legs, {duty, reach, raise: 2.2, roll: 14})
  hang(p, 'chime', 11 * wave(u, .32, 2), 9 * wave(u, .22))
  p.turn('clapper', -12 * wave(u, .4, 2), 0, 8 * wave(u, .3))
 },
 tilt(p, u) {
  // Was that my chime? One long tilt, then the other, then a small hop because it was.
  const left = stops(u, [[.07, 0], [.11, -.12], [.18, 1.1], [.23, 1], [.36, 1], [.46, 0]]), right = stops(u, [[.4, 0], [.5, 1.1], [.55, 1], [.67, 1], [.74, 0]])
  const both = max(left, right, 0), perk = hold(u, .06, .12, .7, .8)
  const t = max(0, min(1, (u - .79) / .11)), air = sin(PI * t), crouch = hold(u, .72, .77, .78, .81) + .8 * hold(u, .885, .91, .92, .98)
  p.move('heart', .8 * (right - left), 3 * air - 1.5 * crouch)
  p.turn('heart', -3 * crouch + 5 * air * (1 - 2 * t), 0, 1.5 * (left - right))
  p.turn('head', 5 * both - 4 * crouch + 5 * air, 7 * (left - right), 25 * (left - right))
  p.move('head', 0, 1.3 * both, -.8 * both)
  for (const s of sides) {
   const up = s > 0 ? left : right
   p.turn('ear_' + side(s), 6 * perk, 0, s * (9 * perk + 9 * max(0, up)) - s * 16 * air)
  }
  p.move('tongue', 0, .9 * perk - .6 * air)
  p.turn('tail_0', 0, 0, 16 * wave(u, 0, 6) * hold(u, .66, .72, .92, .99) + 6 * perk)
  p.turn('tail_2', -8 * air)
  blink(p, ['eyes'], u, [.42, .7], .025)
  stand(p, () => ({y: 3.6 * air, toe: -14 * air}))
  hang(p, 'chime', 22 * wobble(u, .01, 5, 9) - 14 * air + 16 * wobble(u, .9, 9, 26), -8 * left + 8 * right + 12 * wobble(u, .46, 6, 12))
  p.turn('clapper', -18 * wobble(u, .03, 5, 9), 0, -14 * wobble(u, .48, 6, 12))
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .42, .36, .58)
  p.move('heart', 0, -.5 * k, 1.5 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('head', 8 * k, 9 * k, 6 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 13 * k)
  p.move('tongue', 0, .8 * k)
  p.grow('eyes', 1, 1 - .7 * k, 1)
  p.turn('tail_0', -12 * late)
  stand(p)
  hang(p, 'chime', 28 * late, 8 * k)
 },
 death(p, u) {
  // It sits down with a sigh, tips onto its side and goes soft; the chime comes to rest last.
  const sit = ramp(u, .04, .24), tip = drop(u, .28, .5), land = accent(u, .5, .01, .12), limp = ramp(u, .46, .7)
  const settle = wobble(u, .5, 5, 13), fold = sit * (1 - .55 * tip)
  p.turn('heart', 21 * sit * (1 - tip), 8 * tip, 86 * tip - 7 * land)
  p.move('heart', 5 * tip, 0, 0)
  p.turn('head', -14 * sit + 12 * tip, 0, -14 * tip + 20 * limp + 7 * settle)
  p.move('head', 0, 0, -.6 * tip)
  for (const s of sides) {
   const n = side(s)
   p.turn('leg_rear_' + n, 62 * fold, 0, s * 6 * fold - (s > 0 ? 10 : 0) * limp)
   p.turn('shin_rear_' + n, -50 * fold + 14 * limp)
   p.turn('paw_rear_' + n, -26 * fold - 14 * limp)
   p.turn('leg_front_' + n, -22 * sit * (1 - tip) + 10 * tip - 6 * settle, 0, -(s > 0 ? 10 : 0) * limp)
   p.turn('shin_front_' + n, -20 * limp)
   p.turn('paw_front_' + n, 12 * limp)
   p.turn('ear_' + n, 0, 0, -s * 12 * sit + s * 14 * settle)
  }
  p.grow('eyes', 1, 1 - .9 * ramp(u, .2, .5), 1)
  p.turn('tongue', 0, 0, -20 * limp)
  p.move('tongue', 0, -.7 * limp)
  p.turn('tail_0', 0, 0, 12 * tip - 8 * settle)
  p.turn('tail_1', 10 * limp)
  p.turn('tail_2', 14 * limp)
  hang(p, 'chime', 6 * sit * (1 - tip), -26 * limp - 14 * wobble(u, .5, 4, 8))
  p.turn('clapper', 0, 0, -18 * limp)
  p.land(1, /^(?!chime|clapper)/)
 }
}
