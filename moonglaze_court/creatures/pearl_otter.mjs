import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {transforms} from '../rig.mjs'
import {wave, breath, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {max, min} = Math
export const id = 'pearl_otter'

// Wet fur: glazed cobalt with long streaks of sheen, cream porcelain below, and one painted wave
// between them. `dark` is how many texels of a side the glaze covers. `at` is where the box starts
// along the body, so wave and streaks run on from box to box.
const flip = rows => rows.trim().split('\n').map(row => [...row.trim()].reverse().join('')).join('\n')
const pad = `
  6777
  7d7d
  d665`
export const paints = ({styles, ramps, flow, drawing}) => ({
 otter_hide(f, dark = 4, at = 0) {
  const {x, y, W, H, side} = f, [along] = flow(f), z = along + Number(at), {cobalt, petal, marble} = ramps
  if (side === 5) return styles.coat(f)
  const far = Math.abs(x + .5 - W / 2)
  if (side === 4) {
   if (far < 1) return cobalt[3]
   if (far > W / 2 - 1) return cobalt[z % 7 < 5 ? 5 : 4]
   const run = (z + (x < W / 2 ? 0 : 4)) % 9
   return far < 2.6 && far >= 1.4 && run < 6 ? petal[run > 0 && run < 5 ? 4 : 3] : cobalt[4]
  }
  // From the front the cream climbs up the middle, from behind it stays low.
  const swell = side % 2 ? (side === 1 && far < W * .3 ? -2 : 0) : [0, 0, 1, 1, 1, 1, 0, 0][z % 8]
  const edge = Math.min(H - 1, Number(dark) + swell)
  if (y > edge) return marble[y === edge + 1 ? 7 : y === H - 1 ? 4 : y > edge + 3 ? 5 : 6]
  if (y === edge) return petal[4]
  if (y === 1 && edge > 3 && side % 2 < 1 && z % 9 < 5) return petal[z % 9 % 4 ? 3 : 2]
  return cobalt[y === 0 ? 5 : y < edge * .5 ? 4 : y < edge - 1 ? 3 : 2]
 },
 // A glazed cap with a peak between the eyes. Cream runs around the eyes and down the cheeks.
 otter_face: drawing({base: 'otter_hide:3:2', faces: {front: `
  dsttfftttd
  7kkkeekkk7
  7kkk66kkk7
  7kkk77kkk7
  7777777777
  6777777776
  6666666666`, sides: `
  feeeddd
  7teeedd
  77teedd
  777ttee
  777777t
  7777777
  6666666`}}),
 otter_cheek: drawing({base: 'coat', faces: {sides: `
  eeedd
  7tedd
  77tte
  77777
  66666`, front: `
  dddddddddddd
  777777777777
  777777777777
  777777777777
  666666666666`, back: `
  dddddddddddd
  dddddddddddd
  dddddddddddd
  tddddddddddt
  6tttddddttt6`, top: `
  dddddddddddd
  eeeeeeeeeeee
  eeeeeeeeeeee
  eeeeeeeeeeee
  eeeeeeeeeeee`}}),
 otter_crown: drawing({base: 'coat:cobalt:0', faces: {top: `
  dddddddd
  dedddded
  eeeeeeee
  esteeeee
  esttseee
  eeeeeeee`, front: 'eeffffee'}}),
 // Wet, shiny eyes: one spark above and a little blue light below.
 otter_eye: drawing({base: 'maw', faces: {front: `
  Lkk
  kkc
  kde`}}),
 // Calm haunch and shoulder: one brushed highlight follows the round of the muscle.
 otter_hip: drawing({base: 'coat:cobalt:0', faces: {sides: `
  feeffee
  eettsee
  eeeeeed
  eeeeddd
  ddddddd
  dddcccd`}}),
 otter_arm: drawing({base: 'coat:cobalt:0', faces: {sides: `
  feffe
  ettse
  eeeed
  eeedd
  ddddd
  dcccd`}}),
 otter_pad: drawing({base: 'coat:marble:0', faces: {front: pad}}),
 otter_pad_r: drawing({base: 'coat:marble:0', faces: {front: flip(pad)}}),
 otter_nose: drawing({base: 'maw', faces: {front: `
  cfc
  nkn`, top: `
  ddd
  dfd`}}),
 otter_chin: drawing({base: 'coat:marble:0', faces: {front: `
  mkkkm
  67776`, top: `
  mnnnm
  mvwvm
  nvwvn
  kvvvk`}}),
 otter_sock: drawing({base: 'coat:marble:0', faces: {sides: `
  ee
  dd
  dd
  tt`, front: `
  ee
  ee
  dd
  tt`, back: `
  dd
  dd
  cc
  ss`}}),
 // Mitts of cream with cobalt webs between the toes.
 otter_web: drawing({base: 'coat:marble:0', faces: {top: `
  ddd
  6t6
  777
  7s7
  7s7`, front: `
  7s7
  6c6`}}),
 otter_hand: drawing({base: 'coat:marble:0', faces: {top: `
  ddd
  6t6
  777
  7s7`, front: `
  7s7
  6c6`}}),
 // A porcelain pearl with a crescent of light, so it still reads when the light is out.
 otter_pearl: drawing({base: 'pearl', faces: Object.fromEntries(['front', 'back', 'sides', 'top', 'bottom'].map(face => [face, `
  77I
  7JI
  777`]))})
})

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'An otter that dives for the pearls the moon left in the pool. It keeps the best one on its belly and rolls it from paw to paw.',
  role: 'Creature', health: 16, collision: {width: .7, height: .9}, yaw: .74, pitch: .26
 })
 // The hips are the root, so the otter can stand up over its hind feet. The back climbs from the
 // shoulders to the loins and falls away into the tail.
 bone('heart', 0, 8.6, 8, null)
 box('otter_hide:4:7', 0, 9.2, 6.9, 9, 8, 8, {pitch: 2})
 box('otter_hide:3:5', 0, 8.6, 12, 8, 7, 5, {pitch: 20})
 bone('waist', 0, 8.8, 4)
 box('otter_hide:2:0', 0, 9.1, .6, 7, 6, 8, {pitch: -13})
 bone('chest', 0, 8.4, -2, 'waist')
 box('otter_hide:2:0', 0, 7.6, -4.4, 8, 7, 8, {pitch: -3})
 box('brass', 0, 4.7, -9.3, 3, 1, 3)
 bone('neck', 0, 9, -6.5, 'chest')
 box('otter_hide:2:2', 0, 11.1, -8.8, 7, 6, 7, {pitch: 32})
 box('collar', 0, 8.9, -8.7, 8, 2, 6, {pitch: -22})

 bone('head', 0, 13, -9.8, 'neck')
 box('otter_face', 0, 13.8, -13, 10, 7, 7)
 box('otter_cheek', 0, 13.4, -12.6, 12, 5, 5)
 box('otter_crown', 0, 17.7, -12.8, 8, 1, 6)
 box('otter_nose', 0, 13.1, -18.4, 3, 2, 2)
 for (const s of sides) {
  box(s > 0 ? 'otter_pad_r' : 'otter_pad', s * 2.1, 11.8, -17.4, 4, 3, 3)
  // Whiskers are flat slivers, so they stay hair thin from the front.
  for (const [y, tilt, sweep] of [[12.6, 16, 14], [11.9, 3, 22], [11.1, -14, 14]])
   box('ivory', s * 3.6, y + 2.5, -17.6, 0, 5, 1, {roll: -s * (90 - tilt), pitch: sweep, pivot: [s * 3.6, y, -17.6]})
  bone('ear_' + side(s), s * 5, 16.4, -11.2, 'head')
  box('coat:cobalt', s * 5.8, 16.7, -11.4, 2, 2, 1)
  box('blush', s * 5.7, 16.7, -11.8, 1, 1, 1)
  bone('eye_' + side(s), s * 2.5, 14.8, -16.4, 'head')
  box('otter_eye', s * 2.5, 14.8, -16.35, 3, 3, 1)
 }
 bone('jaw', 0, 10.8, -13.4, 'head')
 box('otter_chin', 0, 9.75, -16, 5, 2, 4)

 bone('pearl', 0, 6.7, -11, 'chest')
 box('otter_pearl', 0, 6.7, -11, 3, 3, 3)

 bone('tail_0', 0, 8, 13.6)
 box('otter_hide:3:3', 0, 7.1, 16.4, 6, 5, 7, {pitch: 14})
 bone('tail_1', 0, 6.2, 19, 'tail_0')
 box('otter_hide:2:1', 0, 5.6, 21.4, 5, 4, 6, {pitch: 9})
 bone('tail_2', 0, 5.2, 23.8, 'tail_1')
 box('otter_hide:2:6', 0, 5.1, 25.6, 4, 3, 5, {pitch: 2})
 box('coat:petal', 0, 5.2, 28.4, 3, 2, 2, {pitch: -4})

 for (const s of sides) {
  const n = side(s)
  bone('leg_front_' + n, s * 3.4, 7.8, -4, 'chest')
  box('otter_arm', s * 3.9, 6.6, -3.4, 3, 6, 5, {pitch: -14})
  bone('shin_front_' + n, s * 4, 4.7, -2.4, 'leg_front_' + n)
  box('otter_sock', s * 4, 3.3, -3.4, 2, 4, 2, {pitch: 34})
  bone('paw_front_' + n, s * 4, 1.7, -4.4, 'shin_front_' + n)
  box('otter_hand', s * 4, 1, -5.3, 3, 2, 4)

  bone('leg_rear_' + n, s * 3.5, 8, 9)
  box('otter_hip', s * 4.4, 7.7, 8, 3, 6, 7, {pitch: 10})
  bone('shin_rear_' + n, s * 4.3, 4.4, 6.4, 'leg_rear_' + n)
  box('otter_sock', s * 4.3, 3.2, 7.6, 2, 4, 2, {pitch: -36})
  bone('paw_rear_' + n, s * 4.3, 1.7, 8.8, 'shin_rear_' + n)
  box('otter_web', s * 4.3, 1, 7.4, 3, 2, 5)
 }
}

const chain = (kind, s) => ['leg_', 'shin_', 'paw_'].map(part => part + kind + '_' + side(s))
const hands = sides.map(s => ({s, bones: chain('front', s), knee: -1}))
const feet = sides.map(s => ({s, bones: chain('rear', s), knee: 1}))
const eyes = sides.map(s => 'eye_' + side(s)), tail = ['tail_0', 'tail_1', 'tail_2']
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const stand = (p, legs) => { for (const {bones, knee} of legs) plant(p, bones, {knee}) }
// Where a point drawn on a bone has gone in this pose, in world space.
const spot = (p, bone, point) => transforms(p.bones, p.pose)[bone](point)
// Carry the pearl to a place in the world, whatever the chest does.
const home = [0, 6.7, -11]
function carry(p, target) {
 const space = transforms(p.bones, p.pose).chest, now = space(home)
 p.move('pearl', ...[[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => space(axis, true).reduce((sum, v, i) => sum + v * (target[i] - now[i]), 0)))
}
// A thrown pearl: straight across, with gravity on the way and room to pass the snout.
const throwTo = (a, b, k, height, out = 0) => mix(a, b, k).map((v, i) => v + 4 * k * (1 - k) * [0, height, -out][i])

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true, stride: strideLength(4.6, .46)},
  {key: 'juggle', length: 2.8, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  const sniff = stops(u, [[.04, 0], [.08, 1], [.12, .2], [.16, 1], [.2, .2], [.24, 1], [.3, 0]])
  const look = stops(u, [[.32, 0], [.38, 1], [.52, 1], [.59, -.8], [.72, -.8], [.8, 0]])
  const thump = stops(u, [[.76, 0], [.84, 1], [.87, 0]]), jolt = accent(u, .88, .02, .1)
  p.move('heart', .35 * wave(u, .1), -.25 * breath(2 * u), 0)
  p.turn('heart', .8 * wave(u, .05, 2), 0, -1.2 * wave(u, .1))
  p.turn('chest', 1.4 * wave(u, .1, 2), 4 * look)
  p.turn('neck', 3 * sniff, 8 * look)
  p.turn('head', 5 * sniff + 1.5 * wave(u, .2, 2) - jolt, 16 * look, -5 * look)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 12 * accent(u, .4 + .1 * s, .03, .1))
  tail.forEach((name, i) => p.turn(name, -[9, 13, 10][i] * thump + 2.5 * jolt + 1.5 * wave(u, .2 + .12 * i), (3 + 2.5 * i) * wave(u, .1 + .14 * i)))
  blink(p, eyes, u, [.34, .62])
  stand(p, [...hands, ...feet])
 },
 // A bounding lope: the hands land, the back arches, the hind feet swing in beneath the chest.
 walk(p, u) {
  const arch = wave(u, .2), late = wave(u, .28)
  p.move('heart', 0, -.1 + .7 * wave(u, .42), -.6 * arch)
  p.turn('heart', 2 + 12 * arch)
  p.turn('waist', -12 * arch)
  p.turn('chest', -4 - 9.5 * arch, 0, 1.6 * wave(u, .1))
  p.turn('neck', 3 + 6 * late)
  p.turn('head', -1 + 5 * late)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * (10 + 8 * late))
  p.move('pearl', 0, .3 * max(0, wave(u, .5)), 0)
  tail.forEach((name, i) => p.turn(name, [-6, -5, -5][i] - (6 + 3 * i) * wave(u, .32 + .13 * i), 2 * wave(u, .2 + .1 * i)))
  pace(p, u, [
   ...hands.map(leg => ({...leg, delay: leg.s > 0 ? 0 : .91, x: -leg.s * .5, z: 1})),
   ...feet.map(leg => ({...leg, delay: leg.s > 0 ? .49 : .58, x: leg.s * .5, raise: 1.7, roll: 9}))
  ], {duty: .46, reach: 4.6, raise: 2.2, roll: 20})
 },
 juggle(p, u) {
  const crouch = accent(u, .06, .06, .08) + .8 * accent(u, .93, .05, .07)
  const up = stops(u, [[.06, 0], [.17, 1.06], [.22, 1], [.85, 1], [.95, 0]])
  const left = ramp(u, .2, .34) - ramp(u, .35, .46), poise = stops(u, [[.5, 0], [.6, 1], [.79, 1], [.84, 0]])
  const wind = accent(u, .47, .05, .04), catchIt = accent(u, .64, .02, .07), sway = poise * wave(u, 0, 5.5)
  p.move('heart', 0, -1.2 * crouch + .8 * up - .5 * wind - .6 * catchIt, -.8 * up + .5 * crouch)
  p.turn('heart', 57 * up - 3 * crouch, 0, 2.5 * sway)
  p.turn('waist', 12 * up - 5 * wind + 3 * poise)
  p.turn('chest', 8 * up - 4 * wind, -7 * (left - .4 * up) * up, -2 * sway)
  p.turn('neck', -28 * up + 10 * poise)
  p.turn('head', -38 * up + 30 * poise - 3 * wind - 5 * catchIt - 7 * crouch, 8 * (left - .5) * up * (1 - poise), -1.5 * sway)
  // Upright, the head slides back over the neck, so throat and nape stay in one line.
  p.move('head', 0, 1.6 * up, .4 * up)
  p.turn('jaw', -13 * stops(u, [[.47, 0], [.51, 1], [.6, .1], [.68, 0], [.8, 0], [.85, .8], [.95, 0]]))
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 14 * poise)
  tail.forEach((name, i) => p.turn(name, -[54, 19, 13][i] * up + 4 * crouch - 2 * (catchIt + wind), [3, 5, 7][i] * (sway + .6 * wave(u, .1 * i, 2) * up)))
  stand(p, feet)

  // The hands wait below the pearl; the one that throws dips and follows through.
  const palm = s => spot(p, 'chest', [s * 4, .6, -5.4])
  const cup = spot(p, 'chest', home), [right, away] = [palm(1), palm(-1)], both = mix(right, away, .5)
  const nose = spot(p, 'head', [0, 14, -19.9])
  const legs = [
   [0, .09, () => cup], [.09, .17, k => mix(cup, both, ramp(k, 0, 1))], [.17, .22, k => mix(both, right, ramp(k, 0, 1))],
   [.22, .24, () => right], [.24, .33, k => throwTo(right, away, k, 4.4, 1.5)], [.33, .36, () => away],
   [.36, .43, k => throwTo(away, both, k, 3)], [.43, .47, () => both], [.47, .63, k => throwTo(both, nose, k, 9, 3)], [.63, .79, () => nose],
   [.79, .85, k => throwTo(nose, both, k, 1, 2)], [.85, .93, k => mix(both, cup, ramp(k, 0, 1))], [.93, 1.01, () => cup]
  ]
  const [from, to, path] = legs.find(([, end]) => u < end), pearl = path((u - from) / (to - from))
  // How closely each hand follows the pearl: it lets go after a throw and comes back for the catch.
  const grip = {
   1: stops(u, [[.24, 1], [.28, 0], [.37, 0], [.43, 1], [.5, 1], [.55, 0], [.77, 0], [.84, 1]]),
   '-1': stops(u, [[.13, 1], [.2, 0], [.29, 0], [.33, 1], [.36, 1], [.385, .3], [.43, 1], [.5, 1], [.55, 0], [.77, 0], [.84, 1]])
  }
  const seek = u > .6 && u < .85 ? both : pearl, cupped = 1 - stops(u, [[.16, 0], [.21, 1], [.38, 1], [.43, 0]])
  for (const {s, bones} of hands) {
   const lifted = stops(u, [[.06, 0], [.15, 1], [.87, 1], [.95, 0]]), foot = p.bones.find(b => b.name === bones[2]).pivot
   const dip = 1.6 * accent(u, s > 0 ? .24 : .36, .02, .05) + 2 * accent(u, .5, .03, .08) - 1.2 * poise, open = palm(s)
   const aim = mix([open[0], open[1] - 2.6 + dip, open[2] + .4], [seek[0] + s * 1.8 * cupped, seek[1] - 2.6, seek[2] + .6], grip[s])
   plant(p, bones, {x: (aim[0] - foot[0]) * lifted, y: max(0, aim[1] - 1.2) * lifted, z: (aim[2] - foot[2]) * lifted, toe: 24 * lifted, knee: -1})
  }
  carry(p, pearl)
 },
 hit(p, u) {
  const k = accent(u, .25, .22, .7), late = accent(u, .4, .3, .6)
  p.move('heart', 0, -.7 * k, 1.6 * k)
  p.turn('heart', 2 * k, 0, 3 * k)
  p.turn('waist', 6 * k)
  p.turn('chest', -6 * k, 5 * k)
  p.turn('neck', 9 * k)
  p.turn('head', 9 * k - 6 * late, 10 * k, 4 * late)
  p.turn('jaw', -14 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 22 * k)
  tail.forEach((name, i) => p.turn(name, -[10, 12, 12][i] * (i ? late : k), 5 * late))
  p.move('pearl', 0, .9 * late, -.4 * late)
  stand(p, [...hands, ...feet])
 },
 // It rolls over like an otter afloat. The jolt tosses the pearl onto its belly.
 death(p, u) {
  const sag = ramp(u, 0, .14), tip = stops(u, [[.1, 0], [.17, -6], [.46, 184], [.53, 174], [.6, 180]]), over = ramp(u, .2, .42)
  const rest = drop(u, .6, .74) - .12 * accent(u, .78, .04, .06), flop = drop(u, .5, .66) - .16 * accent(u, .71, .05, .07)
  p.turn('heart', 4 * sag * (1 - over), 0, tip)
  p.turn('waist', -5 * over)
  p.turn('chest', -6 * over, 5 * over * (1 - rest))
  p.turn('neck', -8 * sag - 8 * over + 2 * rest)
  p.turn('head', -4 * over + 12 * rest, 0, 7 * rest)
  p.turn('jaw', -10 * rest)
  for (const {s, bones: [hip, knee, wrist]} of hands) {
   const fall = drop(u, .62 + .04 * s, .76 + .04 * s)
   p.turn(hip, 26 * sag * (1 - over) - 33 * over, 0, -s * 9 * over)
   p.turn(knee, -34 * sag * (1 - over) + 40 * over + 8 * fall)
   p.turn(wrist, 14 * sag * (1 - over) - 20 * fall)
  }
  for (const {s, bones: [hip, knee, ankle]} of feet) {
   const fall = drop(u, .56 + .05 * s, .72 + .05 * s)
   p.move(hip, s * .8 * fall)
   p.turn(hip, -16 * sag + 10 * over, 0, s * (14 * over + 26 * fall))
   p.turn(knee, 30 * sag - 20 * over - 16 * fall)
   p.turn(ankle, -14 * sag - 24 * over)
  }
  tail.forEach((name, i) => p.turn(name, -[13, 15, 12][i] * flop * over, [5, 8, 10][i] * wobble(u, .5, 2.4, 5)))
  p.land(1)
  const hop = min(1, max(0, (u - .47) / .16)), roll = .4 * wobble(u, .63, 4, 9)
  const [, y, z] = throwTo(home, [0, 2.7, -8.7], hop, 0, 3)
  p.move('pearl', roll, y - home[1] - 4 * 4 * hop * (1 - hop), z - home[2])
 }
}
