import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {transforms} from '../rig.mjs'
import {wave, breath, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {max, min} = Math
export const id = 'pearl_otter'

// Wet fur: glazed cobalt above a painted ripple, cream porcelain below. `split` is the share
// of a side that stays dark, and the ripple runs on from box to box along the flank.
export const paints = ({styles, ramps, flow, hash, drawing}) => ({
 otter_hide(f, split = 55) {
  const {x, y, W, H, side} = f, [along] = flow(f)
  if (side === 5) return styles.coat(f)
  if (side === 4) {
   const far = Math.abs(x + .5 - W / 2)
   if (far < 1 && hash(y >> 1, W, H) > .3) return ramps.petal[y % 4 ? 2 : 3]
   if (far > 1 && (along + Math.floor(far)) % 4 === 0) return ramps[far > 2 ? 'cobalt' : 'petal'][far > 2 ? 5 : 2]
   return styles.coat(f, 'cobalt')
  }
  const swell = side % 2 ? (Math.abs(x + .5 - W / 2) < W * .28 ? -1 : 0) : [0, 0, 1, 1, 0, 0, -1, -1][(along + 1) % 8]
  const edge = Math.round(H * split / 100) + swell
  if (y < edge) return y === 1 && hash(along >> 1, W, side) > .45 ? ramps.cobalt[5] : styles.coat({...f, H: edge + 1}, 'cobalt')
  if (y === edge) return ramps.petal[(along + 1) % 8 < 4 ? 4 : 3]
  if (y === edge + 1 && y < H - 1 && (along + 1) % 8 < 4) return ramps.marble[7]
  return styles.coat({...f, y: y - edge, H: H - edge})
 },
 // A dark cap that runs down to the nose, cream cheeks, and closed lids behind the eye plates.
 otter_face: drawing({base: 'otter_hide:52', faces: {front: `
  cddeeeddc
  dedefeded
  766ded667
  7kkdedkk7
  677dcd776
  777666777
  566555665`}}),
 // Wet, shiny eyes: one spark above and a little blue light below.
 otter_eye: drawing({base: 'maw', faces: {front: `
  Lkk
  kkk
  kce`}}),
 // One brushed curl of water on each shoulder and hip.
 otter_hip: drawing({base: 'coat:cobalt:0', faces: {sides: `
  ..tt..
  .t..s.
  t.t..s
  t.ts.s
  .s..s.
  ..ss..`}}),
 otter_arm: drawing({base: 'coat:cobalt:0', faces: {sides: `
  .tt..
  t..s.
  t.ts.
  .s...
  ..ss.`}}),
 otter_cheek: drawing({base: 'coat', faces: {front: `
  67777777776
  66777777766
  55666666655`}}),
 otter_pad: drawing({base: 'coat', faces: {front: `
  777
  7c7
  676`}}),
 otter_chin: drawing({base: 'coat', faces: {front: `
  mkkkm
  67776`, top: `
  mnnnm
  mvwvm
  nvwvn
  kvvvk`}}),
 otter_web: drawing({base: 'coat:cobalt', faces: {top: `
  bcb
  cdc
  rsr
  srs
  tst`, front: `
  tst
  sks`}}),
 otter_hand: drawing({base: 'coat:cobalt', faces: {top: `
  bcb
  cdc
  rsr
  tst`, front: `
  tst
  sks`}})
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'An otter that dives for the pearls the moon left in the pool. It keeps the best one on its belly and rolls it from paw to paw.',
  role: 'Creature', health: 16, collision: {width: .7, height: .9}, yaw: .74, pitch: .26
 })
 // The hips are the root, so the otter can stand up over its hind feet.
 bone('heart', 0, 8, 8, null)
 box('otter_hide:36', 0, 7.6, 7.4, 9, 8, 8)
 box('otter_hide:36', 0, 7.7, 11.6, 7, 6, 4, {pitch: 8})
 bone('waist', 0, 8.2, 4)
 box('otter_hide:34', 0, 8.1, 1.4, 7, 6, 7)
 bone('chest', 0, 8.2, -1.5, 'waist')
 box('otter_hide:30', 0, 7.9, -4.3, 8, 7, 7)
 bone('neck', 0, 9, -6, 'chest')
 box('otter_hide:46', 0, 10.4, -8.3, 7, 6, 5, {pitch: 22})
 box('collar', 0, 8.5, -8.6, 8, 3, 5, {pitch: -16})
 box('brass', 0, 5.3, -11.4, 3, 1, 2)

 bone('head', 0, 11.6, -9.4, 'neck')
 box('otter_face', 0, 13.3, -13.2, 9, 7, 7)
 box('coat:cobalt', 0, 16.8, -13, 7, 1, 5)
 box('otter_cheek', 0, 10.4, -12.8, 11, 3, 5)
 box('nose', 0, 11.8, -17.4, 3, 2, 2)
 for (const s of sides) {
  box('otter_pad', s * 1.6, 10.7, -16.5, 3, 3, 3)
  // Whiskers are flat slivers, so they stay hair thin from the front.
  for (const [y, tilt, sweep] of [[11.5, 16, 14], [10.6, 0, 22], [9.8, -16, 14]])
   box('ivory', s * 2.6, y + 2.5, -16.8, 0, 5, 1, {roll: -s * (90 - tilt), pitch: sweep, pivot: [s * 2.6, y, -16.8]})
  bone('ear_' + side(s), s * 4.3, 15, -11, 'head')
  box('coat:cobalt', s * 5.1, 15.2, -11.2, 2, 2, 1)
  box('blush', s * 5, 15.2, -11.6, 1, 1, 1)
  bone('eye_' + side(s), s * 2.7, 13.3, -16.6, 'head')
  box('otter_eye', s * 2.7, 13.6, -16.55, 3, 3, 1)
 }
 bone('jaw', 0, 9.4, -13, 'head')
 box('otter_chin', 0, 8.5, -15.4, 5, 2, 4)

 bone('pearl', 0, 7, -11.9, 'chest')
 box('pearl', 0, 7, -11.9, 3, 3, 3)

 bone('tail_0', 0, 8, 12.4)
 box('otter_hide:46', 0, 7.4, 14.6, 6, 5, 6, {pitch: 8})
 bone('tail_1', 0, 6.9, 16.8, 'tail_0')
 box('otter_hide:46', 0, 6.4, 18.7, 5, 4, 6, {pitch: 10})
 bone('tail_2', 0, 5.8, 20.8, 'tail_1')
 box('coat:cobalt', 0, 5.4, 22.7, 5, 2, 5, {pitch: 6})
 box('coat:petal', 0, 5.2, 25, 3, 1, 2, {pitch: 6})

 for (const s of sides) {
  const n = side(s)
  bone('leg_front_' + n, s * 3.4, 7.8, -4, 'chest')
  box('otter_arm', s * 3.9, 6.3, -3.3, 3, 5, 5, {pitch: -20})
  bone('shin_front_' + n, s * 4, 4.7, -2.4, 'leg_front_' + n)
  box('coat:cobalt', s * 4, 3.3, -3.4, 2, 4, 2, {pitch: 34})
  bone('paw_front_' + n, s * 4, 1.7, -4.4, 'shin_front_' + n)
  box('otter_hand', s * 4, 1, -5.3, 3, 2, 4)

  bone('leg_rear_' + n, s * 3.5, 7.4, 9)
  box('otter_hip', s * 4.3, 6.4, 7.9, 3, 6, 6, {pitch: 14})
  bone('shin_rear_' + n, s * 4.3, 4.4, 6.4, 'leg_rear_' + n)
  box('coat:cobalt', s * 4.3, 3.2, 7.6, 2, 4, 2, {pitch: -36})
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
const home = [0, 7, -11.9]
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
  p.turn('heart', 2 + 11 * arch)
  p.turn('waist', -9 * arch)
  p.turn('chest', -4 - 10 * arch, 0, 1.6 * wave(u, .1))
  p.turn('neck', 3 + 6 * late)
  p.turn('head', -1 + 5 * late)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * (10 + 8 * late))
  p.move('pearl', 0, .3 * max(0, wave(u, .5)), 0)
  tail.forEach((name, i) => p.turn(name, [-5, -4, -3][i] - (6 + 3 * i) * wave(u, .32 + .13 * i), 2 * wave(u, .2 + .1 * i)))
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
  p.turn('head', -42 * up + 34 * poise - 8 * wind - 5 * catchIt - 7 * crouch, 8 * (left - .5) * up * (1 - poise), -1.5 * sway)
  p.turn('jaw', -16 * stops(u, [[.44, 0], [.5, 1], [.6, .1], [.68, 0], [.8, 0], [.85, .8], [.95, 0]]))
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 14 * poise)
  tail.forEach((name, i) => p.turn(name, -[49.5, 7.5, 3][i] * up + 4 * crouch, [3, 5, 7][i] * (sway + .6 * wave(u, .1 * i, 2) * up)))
  stand(p, feet)

  // The hands wait below the pearl; the one that throws dips and follows through.
  const palm = s => spot(p, 'chest', [s * 4, .6, -5.4])
  const cup = spot(p, 'chest', home), [right, away] = [palm(1), palm(-1)], both = mix(right, away, .5)
  const nose = spot(p, 'head', [0, 14, -19.9])
  const legs = [
   [0, .09, () => cup], [.09, .17, k => mix(cup, both, ramp(k, 0, 1))], [.17, .22, k => mix(both, right, ramp(k, 0, 1))],
   [.22, .24, () => right], [.24, .33, k => throwTo(right, away, k, 4.4)], [.33, .36, () => away],
   [.36, .43, k => throwTo(away, both, k, 3)], [.43, .47, () => both], [.47, .63, k => throwTo(both, nose, k, 9, 3)], [.63, .79, () => nose],
   [.79, .85, k => throwTo(nose, both, k, 1, 2)], [.85, .93, k => mix(both, cup, ramp(k, 0, 1))], [.93, 1.01, () => cup]
  ]
  const [from, to, path] = legs.find(([, end]) => u < end), pearl = path((u - from) / (to - from))
  const held = u < .22 || u >= .43 && u < .5 || u >= .83
  for (const {s, bones} of hands) {
   const lifted = stops(u, [[.06, 0], [.15, 1], [.87, 1], [.95, 0]]), foot = p.bones.find(b => b.name === bones[2]).pivot
   const mine = palm(s), near = held || (s > 0 ? u < .24 : u >= .33 && u < .36)
   const throwing = s > 0 ? accent(u, .24, .02, .05) : accent(u, .36, .02, .05)
   const aim = near ? [pearl[0] + (held ? s * 1.6 : 0), pearl[1] - 2.2, pearl[2] + .6] : [mine[0], mine[1] - 2.6 + 1.6 * throwing + 2.5 * accent(u, .5, .03, .08), mine[2] + .4]
   aim[1] -= 1.2 * poise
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
   p.turn(hip, -16 * sag + 10 * over, 0, s * (16 * over + 34 * fall))
   p.turn(knee, 30 * sag - 20 * over - 16 * fall)
   p.turn(ankle, -14 * sag - 24 * over)
  }
  tail.forEach((name, i) => p.turn(name, -[13, 15, 12][i] * flop * over, [5, 8, 10][i] * wobble(u, .5, 2.4, 5)))
  p.land(1)
  const hop = min(1, max(0, (u - .47) / .16)), roll = .4 * wobble(u, .63, 4, 9)
  const [, y, z] = throwTo(home, [0, 2.9, -3.4], hop, 0)
  p.move('pearl', roll, y - home[1] - 4 * 4 * hop * (1 - hop), z - home[2])
 }
}
