import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

export const id = 'beckon_cat'

// The calico patches are laid out once for the whole trunk, as [z, around, half length, half
// width, tone]. `around` runs from the spine down the flanks, so a patch crosses every box edge.
const patches = [[-3, -3.4, 3.4, 4.6, 'cobalt'], [1.6, 4.6, 2.9, 4, 'petal'], [7.6, 1.6, 3.6, 5.4, 'cobalt'], [5, -7.4, 2.6, 2.8, 'petal']]
export const paints = ({drawing, styles, ramps, cutouts, flow, hash}) => {
 cutouts.add('cat_smile')
 const patch = (f, tone, rim) => rim ? ramps.cobalt[tone === 'cobalt' ? 1 : 3] : styles.coat(f, tone, 0)
 const mask = drawing({base: 'coat', faces: {
  front: `
   bbbb.....
   cccb.....
   cccb.....
   ccb......
   cb.......
   b........
   .........`,
  top: `
   .bbb.....
   bcccb....
   bccccb...
   bcccdb.rr
   bccdcb.st
   bbbbb..tt`,
  right: `
   ddccbb
   ddccb.
   dccb..
   ccb...
   cb....
   b.....
   ......`,
  left: `
   sssr..
   tsr...
   sr....
   r.....
   ......
   ......
   ......`
 }})
 return {
  cat_calico(f, width, front) {
   const [along, across] = flow(f), half = width / 2
   const z = f.side === 1 ? Number(front) : f.side === 3 ? Number(front) + 9 : Number(front) + along + .5
   const t = f.side === 0 ? -half - across - .5 : f.side === 2 ? half + across + .5 : f.x + .5 - half
   if (f.side === 5) return styles.coat({...f, side: 4}) // The belly faces the visitor when it sits.
   for (const [cz, ct, rz, rt, tone] of patches) {
    const far = Math.hypot((z - cz) / rz, (t - ct) / rt) + (hash(f.x >> 1, f.y >> 1, f.side) - .5) * .12
    if (far < 1) return patch(f, tone, far > .76)
   }
   return styles.coat(f)
  },
  cat_face: mask,
  cat_ring: (f, shift = 0) => styles.coat(f, (flow(f)[0] + Number(shift)) % 4 < 2 ? 'cobalt' : 'marble', 0),
  // The crown carries the mask on and adds the forehead stripes of a tabby.
  cat_crown: drawing({base: 'coat', faces: {front: 'bcb.b.r', top: `
   .bb....
   bccb...
   bccb.br
   bcb.b.s`}}),
  cat_muzzle: drawing({base: 'coat', faces: {front: `
   77777
   72727
   77277`}}),
  // Wide kitten eyes: one sparkle and a petal gleam low in dark glaze.
  cat_eye: drawing({base: 'gaze:round', faces: {front: `
   kLk
   kkb
   bst`}}),
  // The leg on the glazed side wears its own patches.
  cat_shoulder: drawing({base: 'coat', faces: {sides: `
   bcc
   ccc
   bcb
   .b.
   ...`, front: `
   ccb
   cb.
   b..`, top: `
   bcb
   ccc
   bcb`}, at: {front: [0, 0]}}),
  cat_haunch: drawing({base: 'coat', faces: {sides: `
   .rsss
   rstts
   rssts
   .rssr
   ..rr.`, top: `
   rss
   stt
   sts
   rst
   .rs`}}),
  // Closed, smiling eyes. They wait inside the skull and step forward for the wave.
  cat_smile: (f, ink) => [1, 3, 5].includes(f.x + 3 * f.y) || f.side % 2 || f.side > 3 ? ramps[ink][ink === 'marble' ? 7 : 0] : undefined,
  cat_koban: drawing({base: 'brass', faces: {front: `
   DEF
   EBE
   CED`}})
 }
}

const limb = (name, s) => ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s))
const legs = sides.flatMap(s => [
 {s, front: true, bones: limb('front', s), knee: -1, delay: s > 0 ? .25 : .75},
 {s, bones: limb('rear', s), knee: -1, delay: s > 0 ? .5 : 0}
])
const tail = ['tail_0', 'tail_1', 'tail_2', 'tail_3'], rises = [30, 58, 88, 128]

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A porcelain cat from the gate shrine that stepped down from its shelf. When it sits it still lifts one paw to wave visitors into the court.',
  role: 'Companion', health: 12, collision: {width: .6, height: 1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 9, 6, null)
 box('cat_calico:6:2.3', 0, 9.3, 5.9, 6, 6, 7)
 box('cat_calico:5:-1.5', 0, 9.5, 1, 5, 5, 6)

 bone('chest', 0, 9.5, 1.5)
 box('cat_calico:6:-5.1', 0, 9.4, -2.2, 6, 6, 6, {pitch: 6})
 box('locks:marble:cobalt:0', 0, 9.2, -4.8, 4, 5, 2, {pitch: 10})
 box('coat', 0, 12.6, -4.4, 4, 5, 4, {pitch: -32})
 box('collar', 0, 12.5, -4.7, 5, 2, 5, {pitch: -20})
 box('cat_koban', 0, 8.3, -5.6, 3, 3, 1, {pitch: 10})
 bone('bell', 0, 11.9, -7.2, 'chest')
 box('brass', 0, 11.6, -7.3, 2, 1, 2)
 box('pearl', 0, 10.3, -7.3, 2, 2, 2, {yaw: 45})

 bone('head', 0, 13.8, -4.8, 'chest')
 box('cat_face', 0, 16.9, -7.6, 9, 7, 6)
 box('cat_crown', 0, 20.7, -7.4, 7, 1, 4)
 box('coat', 0, 15.25, -8.3, 10, 3, 4)
 box('cat_muzzle', 0, 14.6, -11.1, 5, 3, 2)
 box('blush', 0, 16, -11.9, 1, 1, 1)
 for (const s of sides) {
  const patched = s > 0 ? 'coat' : 'coat:cobalt'
  bone('ear_' + side(s), s * 2.9, 20, -6.9, 'head')
  box(patched, s * 3, 21.1, -6.8, 4, 4, 2, {roll: -s * 50})
  box('blush', s * 3.05, 21, -7.6, 3, 3, 1, {roll: -s * 50})
  bone('eye_' + side(s), s * 2.7, 17.4, -10, 'head')
  box('cat_eye', s * 2.7, 17.4, -10.45, 3, 3, 1)
  bone('smile_' + side(s), s * 2.7, 17.2, -9.6, 'head')
  box('cat_smile:' + (s > 0 ? 'cobalt' : 'marble'), s * 2.7, 17.2, -9.9, 0, 2, 3, {yaw: 90})
 }

 for (const s of sides) {
  const dipped = s > 0 ? ':cobalt' : '' // The waving paw was dipped in glaze.
  bone('leg_front_' + side(s), s * 2.4, 10.2, -2, 'chest')
  box(s > 0 ? 'cat_shoulder' : 'coat', s * 2.2, 8.5, -1.4, 3, 5, 3, {pitch: -16})
  bone('shin_front_' + side(s), s * 2.4, 6.1, -.6, 'leg_front_' + side(s))
  box('coat' + dipped, s * 2.4, 4.1, -1.1, 2, 5, 2, {pitch: 14})
  bone('paw_front_' + side(s), s * 2.4, 1.8, -1.9, 'shin_front_' + side(s))
  box('paw' + dipped, s * 2.4, 1, -2.7, 3, 2, 4)

  bone('leg_rear_' + side(s), s * 2.4, 9.5, 5, 'heart')
  box(s > 0 ? 'cat_haunch' : 'blossom:coat:100', s * 2.25, 8.4, 5.7, 3, 5, 5, {pitch: -14})
  box('coat', s * 2.4, 5.8, 7.1, 2, 3, 3, {pitch: -30})
  bone('shin_rear_' + side(s), s * 2.4, 5, 7.9, 'leg_rear_' + side(s))
  box('coat', s * 2.4, 3.6, 7.4, 2, 5, 2, {pitch: 20})
  bone('paw_rear_' + side(s), s * 2.4, 1.8, 6.7, 'shin_rear_' + side(s))
  box('paw', s * 2.4, 1, 5.9, 3, 2, 4)
 }

 // A ringed tail that climbs from the rump and hooks over at the tip.
 let at = [10.8, 8.6]
 for (const [i, [length, w]] of [[5, 3], [5, 2], [4, 2], [4, 2]].entries()) {
  const a = rises[i] * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone(tail[i], 0, at[0], at[1], i ? tail[i - 1] : 'heart')
  box(i === 3 ? 'coat:cobalt' : 'cat_ring:' + i * 2, 0, at[0] + dy * length / 2, at[1] + dz * length / 2, w, w, length + 1, {pitch: -rises[i]})
  at = [at[0] + dy * length * .9, at[1] + dz * length * .9]
 }
 use('heart')
}

// Blend a planted limb into a free pose.
function reachOut(p, name, k, pitch, yaw = 0, roll = 0) {
 const now = p.pose[name].rotation
 ;[-pitch, yaw, -roll].forEach((v, i) => { now[i] += (v - now[i]) * k })
}
// Lay the tail on the floor behind a body pitched by `lean`. Each segment gets a heading and a
// slope in the world, scaled by `k`, so the tail sweeps around the hip without leaving the ground.
function layTail(p, lean, k, headings, slopes) {
 const {sin, cos, asin, atan2, PI} = Math, rad = PI / 180
 let from = lean * rad, facing = 0
 tail.forEach((name, i) => {
  const to = (rises[i] + slopes[i]) * k * rad, heading = headings[i] * k * rad, y = heading - facing
  p.turn(name, atan2(cos(from) * cos(y) * sin(to) - sin(from) * cos(to), sin(from) * sin(to) + cos(from) * cos(y) * cos(to)) / rad,
   asin(cos(from) * sin(y)) / rad, atan2(-sin(from) * sin(y), cos(y)) / rad)
  from = to
  facing = heading
 })
}
const stand = p => { for (const {bones, knee} of legs) plant(p, bones, {knee}) }

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1, loop: true, stride: strideLength(3.5, .62)},
  {key: 'beckon', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  const look = stops(u, [[.12, 0], [.2, 1], [.42, 1], [.52, -.35], [.7, -.35], [.82, 0]]), air = breath(2 * u)
  p.move('heart', .35 * wave(u, .1), -.3 + .15 * air)
  p.turn('heart', 0, 0, 1.2 * wave(u, .1))
  p.turn('chest', 1.2 * air, 2 * wave(u, .2))
  p.turn('head', -1.2 * air + 3 * look, -20 * look, 5 * look)
  p.turn('ear_right', 0, 26 * hold(u, .56, .6, .64, .7), 0)
  p.turn('ear_left', 14 * accent(u, .9, .03, .05), 0, 0)
  const flick = accent(u, .3, .05, .09) - .7 * accent(u, .42, .05, .1)
  tail.forEach((name, i) => p.turn(name, 2 * wave(u, .1 * i), (4 + 2 * i) * wave(u, .12 * i) + 9 * i * flick))
  blink(p, ['eye_right', 'eye_left'], u, [.62], .07)
  stand(p)
  hang(p, 'bell', 0, 3 * wave(u, .25))
 },
 walk(p, u) {
  // A catwalk: one line of prints, rolling shoulders, a level head and the hook of the tail held high.
  p.move('heart', .5 * wave(u, .1), -.75 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 4 * wave(u, .05), 3 * wave(u, .1))
  p.turn('chest', 1.5 * wave(u, .3, 2), -7 * wave(u, .08), -5 * wave(u, .12))
  p.turn('head', -1.5 * wave(u, .3, 2), 3 * wave(u, .08), 2 * wave(u, .12))
  tail.forEach((name, i) => p.turn(name, i ? 0 : -14, (3 + 3 * i) * wave(u, .15 + .12 * i), 0))
  for (const s of sides) p.turn('ear_' + side(s), 3 * wave(u, .4, 2))
  pace(p, u, legs.map(leg => ({...leg, x: -leg.s * 1.1, z: -.4})), {duty: .62, reach: 3.5, raise: 1.5, roll: 18})
  hang(p, 'bell', 8 * wave(u, .35, 2), 6 * wave(u, .3))
 },
 beckon(p, u) {
  // Sit like the shrine figure, lift the glazed paw beside the ear and wave three times.
  const sit = stops(u, [[.04, 0], [.08, -.06], [.21, 1.05], [.26, 1], [.8, 1], [.95, 0]])
  const arm = stops(u, [[.24, 0], [.33, 1.06], [.37, 1], [.73, 1], [.81, 0]])
  const flex = [0, 1, 2].reduce((sum, i) => sum + hold(u, .37 + .12 * i, .42 + .12 * i, .43 + .12 * i, .485 + .12 * i), 0)
  const smile = hold(u, .33, .35, .72, .75), look = hold(u, 0, .05, .1, .16)
  p.move('heart', -.3 * arm, -3.9 * sit - .2 * flex, -1.4 * sit)
  p.turn('heart', 36 * sit, 0, 0)
  p.turn('chest', 16 * sit, 0, 4 * arm)
  p.turn('head', -50 * sit - 3 * flex + 6 * look, 5 * arm, 7 * arm + 2 * flex)
  for (const s of sides) {
   p.turn('ear_' + side(s), 4 * flex, 0, -s * 4 * arm)
   p.move('eye_' + side(s), 0, 0, 1.2 * smile)
   p.move('smile_' + side(s), 0, 0, -1.2 * smile)
  }
  const sway = wave(u, .1, 4) * hold(u, .3, .4, .7, .8)
  layTail(p, 36 * sit, sit, [-24, -68, -112, -150 - 14 * sway], [27, 5, 0, -4])
  for (const {s, front, bones, knee} of legs) {
   // The hind paws step under the body one after the other.
   const late = s > 0 ? .05 : 0, tuck = ramp(u, .09 + late, .16 + late) * (1 - ramp(u, .83 + late, .9 + late)), up = 4 * tuck * (1 - tuck)
   plant(p, bones, front ? {knee, z: 1.3 * sit, x: -s * .4 * sit} : {knee, y: .9 * up, z: -2.4 * tuck, x: s * .7 * tuck, turn: -s * 10 * tuck})
   if (front && s > 0) {
    reachOut(p, bones[0], arm, 108 + 3 * flex, -40)
    reachOut(p, bones[1], arm, 40 - 12 * flex)
    reachOut(p, bones[2], arm, -88 - 62 * flex)
   }
  }
  hang(p, 'bell', 38 * sit, 12 * wobble(u, .2, 6, 9) + 9 * flex * wave(u, 0, 8))
 },
 hit(p, u) {
  const k = accent(u, .22, .22, .7)
  p.move('heart', 0, -.7 * k, 1.1 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('head', 12 * k, 14 * k, 5 * k)
  for (const s of sides) p.turn('ear_' + side(s), -28 * k)
  tail.forEach(name => p.turn(name, 5 * k, 9 * k))
  stand(p)
  hang(p, 'bell', 20 * k)
 },
 death(p, u) {
  // The legs fold, the cat rolls over as if to sleep and one paw stretches out last.
  const fall = drop(u, .2, .46), thud = wobble(u, .46, 5, 13), rest = ramp(u, .4, .7), last = stops(u, [[.6, 0], [.74, 1.1], [.8, 1]]), limp = ramp(u, .24, .44)
  p.move('heart', 0, -3.6 * ramp(u, 0, .3))
  p.turn('heart', 5 * hold(u, 0, .16, .2, .4), 0, 86 * fall - 7 * thud)
  p.turn('chest', -6 * rest, -6 * rest)
  p.turn('head', -14 * rest, 0, -24 * ramp(u, .2, .4) * (1 - rest) + 4 * rest - 7 * wobble(u, .62, 4, 12))
  for (const {s, front, bones, knee} of legs) {
   plant(p, bones, {knee})
   const upper = front && s > 0
   reachOut(p, bones[0], limp, front ? (upper ? 26 + 50 * last : 48) : 18 + 6 * s)
   reachOut(p, bones[1], limp, front ? (upper ? -36 + 30 * last : -30) : 24 - 6 * s)
   reachOut(p, bones[2], limp, front ? 8 : -26)
  }
  // On its side the tail already lies level: pitch curls it towards the paws, yaw drops it.
  tail.forEach((name, i) => {
   const k = stops(u, [[.34 + .05 * i, 0], [.6 + .06 * i, 1.08], [.68 + .06 * i, 1]])
   p.turn(name, [34, 24, 20, 16][i] * k, [-16, 10, 4, 2][i] * k)
  })
  for (const s of sides) {
   p.turn('ear_' + side(s), -10 * rest)
   p.move('eye_' + side(s), 0, 0, 1.2 * ramp(u, .5, .56))
   p.move('smile_' + side(s), 0, 0, -1.2 * ramp(u, .5, .56))
  }
  p.turn('bell', 0, 0, 20 * fall * (1 - rest))
  p.land(1)
 }
}
