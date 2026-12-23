import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, puffs, hit, death} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {strap, trim, joint} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, stripe} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper, lava} = ramps
const {floor, hypot, min, max, abs, sin, cos, PI} = Math

// Coke: rounded grey nuggets with a lit upper edge, split by dark crevices. `heat` is the share that glows.
const coke = [...iron.slice(0, 4), ...slate.slice(2)]
function ramCoke(f, heat = 0) {
 const {x, y, W, H, side} = f, size = min(W, H) > 6 ? 5 : 4
 const [a, b] = [-1, 0, 1].flatMap(j => [-1, 0, 1].map(i => {
  const u = floor(x / size) + i, v = floor(y / size) + j
  const dx = x + .5 - size * (u + .25 + .5 * noise(u, v, f, side + 3, 1)), dy = y + .5 - size * (v + .25 + .5 * noise(u, v, f, side + 8, 1))
  return {d: hypot(dx, dy), light: -.5 * dx - dy, tone: noise(u, v, f, side + 13, 1)}
 })).sort((a, b) => a.d - b.d)
 const gap = b.d - a.d
 if (gap < .85) return noise(x, y, f, side + 29, 5) < heat ? pick(lava, 3.4 - 4 * gap) : iron[0]
 const edge = side < 4 ? (y === 0 ? 1 : y === H - 1 ? -1.4 : 0) : side === 4 ? .7 : -1
 return pick(coke, 2.4 + 1.8 * a.tone + (a.light > .9 ? 1.4 : a.light < -.9 ? -1.2 : 0) + edge)
}
// Copper steam pipe: a steel flange at the start of every section, then rings. `along` 1 runs with the depth, 0 with the height.
function ramHorn(f, along = 1) {
 const {x, y, W, H, side} = f
 if (along ? side === 1 || side === 3 : side > 3) return pick(copper, rim(f) === 0 ? 3 : 1)
 const [at, across, wide] = along && side < 4 ? [side ? x : W - 1 - x, y, H] : [y, x, W]
 const tone = [3.3, 2.4, 1][at % 3] + (across === 0 ? .8 : across === wide - 1 ? -.8 : 0)
 return pick(copper, tone + (noise(x, y, f, side + 17) - .5))
}
// Horn tip: hazard stripes around the open mouth of the pipe.
function ramTip(f) {
 const {x, y, side} = f
 if (side < 4) return stripe(x, side === 0 || side === 3 ? y : -y, f)
 return side === 4 && rim(f) > 0 ? iron[0] : pick(steel, side === 4 ? 4 : 1)
}
// Steel face plate with a bright ridge and a bolt in each upper corner.
function ramFace(f) {
 const {x, y, W, H, side} = f
 if (side !== 1) return metal(steel, 2, f)
 if (y === 1 && (x === 0 || x === W - 1)) return iron[1]
 const mid = abs(x + .5 - W / 2)
 return pick(steel, (mid < 1 ? 4 : mid < 2 ? 3 : 2) + (y === 0 ? 1 : y === H - 1 ? -1 : 0) + (noise(x, y, f, 5) > .72 ? 1 : 0) - (noise(x, y, f, 9) > .8 ? 1 : 0))
}
// Enamel brow with a dark seam down the middle. It has no rivets, because a pair of them reads as eyes.
function ramBrow(f) {
 const {x, y, W, H, side} = f
 if (side < 4 && y === H - 1) return pick(ivory, 2 + (noise(x, y, f, side) > .6 ? 1 : 0))
 return side === 1 && x === (W - 1) / 2 && y > 0 ? red[1] : metal(red, 3, {...f, H: H - 1})
}
// Dark muzzle with a nostril in each upper corner.
function ramNose(f) {
 const {x, y, W, side} = f
 return side === 1 && y === 1 && (x === 0 || x === W - 1) ? iron[0] : metal(slate, side === 1 && y === 0 ? 3 : 2, f)
}
// A lid row over one hot row. The eye sits on the corner of the skull, so the row runs around to the side.
function ramEye(f) {
 const {x, y, H, side} = f
 if (side > 2 || y < H - 1) return iron[(x + y) % 2]
 return lava[side === 1 ? 5 : 4]
}
// Cloven hoof: a steel band over dark horn that splits in the middle.
function ramHoof(f) {
 const {x, y, W, H, side} = f, mid = abs(x + .5 - W / 2) < 1
 if (mid && (side === 1 || side === 4 && y > H - 3)) return iron[0]
 return side < 4 && y === 0 ? pick(steel, 2 + noise(x, y, f, side) * 2) : metal(slate, side < 4 ? 2 : 3, f)
}

export const styles = {strap, trim, joint, ramCoke, ramHorn, ramTip, ramFace, ramBrow, ramNose, ramEye, ramHoof}

export function model(creature) {
 const {bone, box} = creature('coke_ram', {
  story: 'A ram with a fleece of coke and horns of coiled steam pipe. It guards the fuel heap and butts the barrow of anyone who takes more than their share.',
  role: 'Creature', health: 32, collision: {width: 1.1, height: 1.7}, yaw: .62, pitch: .2
 })
 // A steel girth cinches the coke into two loose heaps, one over the shoulders and one over the hips.
 bone('heart', 0, 16, -1, null)
 box('strap', 0, 17.2, 2.9, 14, 10, 2)
 box('trim', 0, 14.8, -5.1, 8, 8, 3)
 bone('hips', 0, 16, 4)
 box('slate', 0, 12.4, 7.6, 5, 3, 8)

 bone('fleece_front', 0, 16, -1)
 box('ramCoke:.12', 0, 16.7, -.9, 12, 8, 6)
 box('ramCoke:.12', .5, 21.7, -.5, 7, 3, 4, {yaw: 9})
 for (const s of sides) {
  box('ramCoke:.08', s * 6.6, 17.7, -.4 - s * .4, 3, 7, 6, {pitch: s * 10})
 }
 bone('fleece_rear', 0, 16, 6, 'hips')
 box('ramCoke:.12', 0, 17, 8.6, 13, 9, 9)
 box('ramCoke:.08', .5, 16.6, 13.4, 8, 7, 2, {roll: 7})
 for (const s of sides) {
  box('ramCoke:.08', s * 6.6, 17.4, 8.4 + s * .4, 3, 7, 6, {pitch: -s * 9})
  box('ramCoke:.12', s * 4.8, 20.7, 11.4 - s * .3, 5, 5, 4, {yaw: s * 18})
 }
 bone('crest', 0, 20, 3)
 box('ramCoke:.16', .8, 21.9, 7, 8, 4, 6, {yaw: -12})
 box('ramCoke:.16', -2.8, 22.6, 2.8, 6, 4, 5, {yaw: 20})
 box('ramCoke:.12', 3, 22.2, 2.2, 5, 3, 4, {yaw: -16})
 bone('tail', 0, 18, 13.6, 'hips')
 beam(box, 'ramCoke:.12', 0, [18.6, 13.4], [14, 16], 3, 3)

 // The neck is a hydraulic cylinder. The head rides on its rod.
 bone('neck', 0, 18, -4)
 beam(box, 'iron', 0, [17, -3.4], [23.6, -10.6], 6, 6)
 beam(box, 'strap', 0, [21.4, -8.2], [22.9, -9.8], 8, 8, 1)
 box('ramCoke:.12', 0, 23.2, -6.6, 5, 4, 5, {pitch: -24})
 bone('head', 0, 24.4, -11.4, 'neck')
 beam(box, 'steel', 0, [18.4, -4.9], [24.4, -11.4], 4, 4)
 box('iron', 0, 25, -14.4, 8, 7, 6)
 box('ramCoke:.12', 0, 29.2, -13.6, 5, 3, 5, {yaw: 9})
 box('ramBrow', 0, 27.6, -17.4, 7, 4, 2, {pitch: 14})
 box('ramFace', 0, 23.4, -20, 5, 8, 2, {pitch: 38})
 box('slate', 0, 22.2, -18.2, 4, 4, 5)
 box('ramNose', 0, 20.2, -22.4, 4, 3, 3)
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.4, 25, -16.8, 'head')
  box('ramEye', s * 3.4, 25, -16.8, 2, 2, 2)
 }
 bone('jaw', 0, 21.4, -15.6, 'head')
 box('steel', 0, 19.3, -18.8, 3, 2, 7)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.8, 25.4, -12.8, 'head')
  box('red', s * 6.4, 24.8, -12.8, 5, 1, 3, {roll: -s * 14, pivot: [s * 3.8, 25.4, -12.8]})
 }
 // Each horn is one turn of pipe that shrinks and works its way outward, so every joint overlaps the last.
 for (const s of sides) {
  bone('horn_' + side(s), s * 3, 28, -12, 'head')
  const cy = 24.6, cz = -11
  const coil = [[-22, 5.4, 5, 5, 3.6], [23, 5.6, 5, 6, 4.4], [68, 5.5, 4, 5, 5.3], [113, 5.4, 4, 5, 6], [158, 5.2, 3, 5, 6.9], [203, 5, 3, 5, 7.4]]
  for (const [a, r, t, l, x] of coil) box('ramHorn:1', s * x, cy + r * cos(a * PI / 180), cz + r * sin(a * PI / 180), t, t, l, {pitch: a > 90 ? a - 180 : a})
  box('ramTip', s * 8.2, cy - .6, cz - 5.2, 3, 5, 3, {pitch: -22})
 }
 // Sparks fly from the front of the horns when they strike.
 for (const s of sides) {
  bone('ember_' + side(s), s * 4, 31, -14.6, 'head')
  box('lava', s * 4, 31, -14.6, 1, 1, 1)
 }

 for (const s of sides) {
  // Front leg: enamel shoulder and forearm down to the knee, then a thin cannon and the hoof.
  bone('leg_front_' + side(s), s * 4.6, 14, -1)
  beam(box, 'guard', s * 6, [15.8, -2.2], [9.6, -1], 3, 5)
  beam(box, 'iron', s * 4.6, [11.4, -1.2], [5.4, -2.9], 3, 3)
  bone('shin_front_' + side(s), s * 4.6, 5.8, -2.9, 'leg_front_' + side(s))
  box('joint', s * 4.6, 5.8, -3, 4, 3, 3)
  beam(box, 'slate', s * 4.6, [7, -3], [1.6, -1.8], 2, 2)
  bone('foot_front_' + side(s), s * 4.6, 2, -1.8, 'shin_front_' + side(s))
  box('ramHoof', s * 4.6, 1, -2.4, 4, 2, 4)

  // Rear leg: haunch forward to the stifle, shin back to the hock, then the upright cannon and the hoof.
  bone('leg_rear_' + side(s), s * 4.6, 15, 9.8, 'hips')
  beam(box, 'guard', s * 6, [16.4, 10.4], [9.4, 8], 3, 6)
  bone('shin_rear_' + side(s), s * 4.6, 9.8, 8.2, 'leg_rear_' + side(s))
  beam(box, 'iron', s * 4.6, [10.2, 8.2], [6, 12], 3, 3, 1)
  bone('foot_rear_' + side(s), s * 4.6, 6, 12, 'shin_rear_' + side(s))
  box('joint', s * 4.6, 6.1, 12.1, 4, 3, 3)
  beam(box, 'slate', s * 4.6, [6, 12], [1.6, 11], 2, 2)
  box('ramHoof', s * 4.6, 1, 10.4, 4, 2, 4)
 }
}

const legs = quadruped({beat: 'walk', knee: 1, hock: 1})
const gait = {reach: 7.2, duty: .6, lift: 2.4, peel: 16, curl: 8, toe: 6}
const long = {idle: 4, walk: .85, butt: 2.8, death: 2.6}

// One foot through a list of steps. Each step runs from one second to another and ends at a new spot.
function tread(t, steps, height = 2) {
 let z = 0, y = 0, pitch = 0
 for (const [from, to, spot, lift = height] of steps) {
  const k = (t - from) / (to - from)
  if (k <= 0) break
  if (k < 1) y = lift * sin(PI * k) ** 1.6, pitch = -14 * sin(2 * PI * k) * sin(PI * k)
  z += (spot - z) * smooth(k)
 }
 return {y, z, pitch}
}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'butt', length: long.butt, gesture: true}, hit, death(long.death)
 ],
 // The coke lies loose on the frame. Each heap swells and shifts a moment after the body.
 fleece(p, swell, rock = 0, shake = 0) {
  p.grow('fleece_front', 1 + .025 * swell, 1 + .035 * swell, 1)
  p.grow('fleece_rear', 1 + .02 * swell, 1 + .035 * swell, 1)
  p.turn('fleece_front', rock, 0, shake)
  p.turn('fleece_rear', -rock, 0, shake)
  p.move('crest', 0, .5 * swell)
  p.turn('crest', -rock, 0, 1.6 * shake)
 },
 ears(p, swing, raise) {
  for (const s of sides) p.turn('ear_' + side(s), 0, s * swing, s * raise)
 },
 // The lower jaw grinds sideways while it opens and shuts.
 chew(p, t, k) {
  p.turn('jaw', -k * (5 - 5 * cos(2 * PI * 2 * t)), k * 6 * sin(2 * PI * 2 * t))
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .08)
  const look = through(u, [[0, 0], [.3, 0], [.39, 1], [.62, 1], [.72, -.35], [.86, -.35], [1, 0]])
  const munch = max(1 - smooth((t - 1) / .25), smooth((t - 2.95) / .25))
  // The weight rolls off the left foreleg before the hoof scrapes the floor.
  const shift = hold(t, 1.75, 2.1, 2.6, 3), hoof = tread(t, [[1.95, 2.35, -2.2, 2.4], [2.4, 2.75, 0, .5]])
  p.move('heart', .3 * sway - .6 * shift, -.2 - .3 * breath(2 * u))
  p.turn('heart', .6 * wave(2 * u, .1), 0, -.7 * sway + 1.4 * shift)
  p.turn('hips', 0, -1.4 * sway, 1.1 * sway - 1.2 * shift)
  p.move('neck', 0, .4 * abs(look), -.9 * abs(look))
  p.turn('neck', 2 * wave(2 * u, .2) + 2 * abs(look), 4 * look)
  p.turn('head', -3 + 2 * wave(2 * u, .32) + 2 * abs(look), 14 * look, 3 * look)
  motion.chew(p, t, munch)
  motion.fleece(p, 2 * breath(2 * u - .12) - .4, .5 * wave(2 * u, .3), .7 * wave(u, .25))
  motion.ears(p, 3 * wave(u, .2), 3 + 3 * wave(2 * u, .4))
  p.turn('ear_left', 0, 0, 26 * ring(t, 1.15, 3.5, 6) - 24 * ring(t, 2.9, 3.5, 8))
  p.turn('ear_right', 0, 0, -26 * ring(t, 2.4, 3.5, 6))
  p.turn('tail', 3 * wave(2 * u, .4), 5 * wave(u, .3) + 20 * ring(t, .55, 3.5, 3.4))
  blink(p, t, [.7, 1.4, 3])
  for (const leg of legs) place(p, leg.chain, {bend: leg.bend, ...leg.s > 0 && leg.end === 'front' ? hoof : {}})
 },
 walk(p, u) {
  const beat = lag => wave(2 * u, lag)
  p.move('heart', .35 * wave(u, .05), -1.15 + .3 * beat(.1))
  p.turn('heart', 1.2 * beat(.35), 1.5 * wave(u, .1), 1.6 * wave(u, .05))
  p.turn('hips', -1.2 * beat(.4), -3 * wave(u, .1), -2.4 * wave(u, .02))
  p.turn('neck', -4 + 4.5 * beat(.3), -1 * wave(u, .1))
  level(p, 'head', -5 + 5 * beat(.42), 2 * wave(u, .3), 1.5 * wave(u, .2))
  p.turn('jaw', -2 - 2 * beat(.6))
  motion.fleece(p, .5 + .9 * beat(.35), 1 * beat(.5), 1.6 * wave(u, .22))
  motion.ears(p, 5 * beat(.6), 3 + 10 * beat(.55))
  p.turn('tail', 4 + 5 * beat(.5), 13 * wave(u, .25))
  walk(p, u, legs, gait)
 },
 butt(p, u) {
  const t = u * long.butt
  // Back two steps with the horns down, crouch, charge, stop dead on the horns, then shake the blow off.
  const back = smooth((t - .15) / .6), charge = drop((t - .95) / .2), home = smooth((t - 1.95) / .65)
  const aimed = hold(t, .1, .6, 1.25, 1.6), crouch = hold(t, .55, .85, .95, 1.1), jolt = t > 1.05 ? bounce(t, 1.15, .22) : 0
  const daze = hold(t, 1.5, 1.65, 1.95, 2.25), rattle = lag => daze * wave(t * 3.6, lag), after = ring(t, 1.15, 3.2, 4.5)
  p.move('heart', 0, -.2 - 1.7 * crouch - .5 * jolt - .5 * daze, 5 * back - 13 * charge * (1 - .15 * smooth((t - 1.15) / .3)) + (8 - 13 * .15) * home)
  p.turn('heart', -3 * aimed - 2 * crouch - 5 * jolt, 0, 3 * rattle(.25))
  p.turn('hips', 2 * crouch + 6 * jolt, 0, -4 * rattle(.35))
  p.turn('neck', -22 * aimed - 5 * crouch + 9 * jolt + 4 * after + 6 * daze, 0, 3 * rattle(.05))
  p.turn('head', -30 * aimed + 8 * jolt + 5 * after + 5 * daze, 6 * rattle(.1), 13 * rattle(0))
  p.turn('jaw', -12 * jolt - 4 * daze)
  motion.fleece(p, 1.4 * crouch, -3 * jolt + 2 * after, 4 * rattle(.35))
  motion.ears(p, 16 * aimed - 34 * jolt, 14 * aimed - 22 * jolt + 20 * after)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, 24 * rattle(.15))
  p.turn('tail', -8 * aimed + 26 * jolt, 16 * rattle(.5) + 10 * after)
  lids(p, 1 - .45 * hold(t, .3, .6, .95, 1.05) - hold(t, 1.05, 1.15, 1.3, 1.45) - .5 * daze)
  puffs(p, ['ember_left', 'ember_right'], 0, {cycles: 1, strength: 0, travel: [0, 0, 0]})
  for (const s of sides) p.grow('ember_' + side(s), hold(t, 1.05, 1.1, 1.4, 1.5))
  const steps = {
   rear_1: [[.1, .36, 4, 1.7], [.96, 1.16, -8, 1.6], [2.02, 2.3, 0, 1.6]], 'rear_-1': [[.34, .6, 4.6, 1.7], [.98, 1.18, -7, 1.6], [2.22, 2.5, 0, 1.6]],
   front_1: [[.24, .48, 4.4], [.94, 1.14, -8.6, 3], [2.12, 2.38, 0]], 'front_-1': [[.46, .7, 4], [.96, 1.16, -7.4, 3], [2.34, 2.6, 0]]
  }
  for (const {s, end, chain, bend} of legs) place(p, chain, {bend, ...tread(t, steps[end + '_' + s])})
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.2 - 1.4 * k, 1.8 * k)
  p.turn('heart', 6 * k, 0, 3 * k)
  p.turn('hips', -7 * k)
  p.turn('neck', 6 * k, 3 * k)
  p.turn('head', 5 * k, 12 * k, 5 * k)
  p.turn('jaw', -14 * k)
  motion.fleece(p, 1.5 * k, 3 * k, 5 * ring(t, 0, 5, 7))
  motion.ears(p, -20 * k, 24 * k)
  p.turn('tail', 24 * k, 20 * ring(t, 0, 5, 7))
  for (const s of sides) p.grow('ember_' + side(s), 0)
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // It beds down like a sheep: one foreknee, then the other. Then all four legs slide out from under it and the head sinks.
  const knees = {1: smooth((t - .15) / .38), '-1': smooth((t - .34) / .36)}, kneel = (knees[1] + knees[-1]) / 2, dip = knees[1] * knees[-1]
  const slip = smooth((t - .8) / .4), sit = smooth((t - .92) / .5), lean = smooth((t - 1.2) / .5), nod = drop((t - 1.4) / .5)
  const thud = t > .6 ? bounce(t, .72, .14) : 0, settle = t > 1.25 ? bounce(t, 1.4, .16) : 0, rest = smooth((t - 1.9) / .5)
  p.move('heart', -1.5 * (knees[1] - knees[-1]), -.2)
  p.turn('heart', -16 * dip * (1 - sit) - 2 * thud, 0, -7 * (knees[1] - knees[-1]) + 5 * lean)
  p.turn('hips', 7 * dip * (1 - sit) - 3 * settle, 0, 4 * (knees[1] - knees[-1]) + 3 * lean)
  p.turn('neck', 12 * kneel * (1 - nod) - 19 * nod)
  p.turn('head', -2 * kneel - 7 * thud + 3 * nod, 5 * nod, 3 * nod)
  p.turn('jaw', -8 * hold(t, .3, .6, 1.4, 1.8) - 3 * rest)
  motion.fleece(p, 1.4 * settle - .6 * rest, 2 * thud, 3 * ring(t, 1.38, 3, 4))
  motion.ears(p, -10 * nod, -8 * kneel - 14 * rest + 14 * ring(t, .72, 3, 4))
  p.turn('tail', 10 * kneel - 14 * sit, 12 * ring(t, 1.38, 2.5, 4))
  for (const s of sides) p.grow('ember_' + side(s), 0)
  lids(p, 1 - .5 * hold(t, .1, .3, .5, .8) - smooth((t - 1.55) / .5))
  // The forelegs fold at the knee, then slip forward until they lie flat beside the chin.
  for (const s of sides) {
   const k = knees[s], out = smooth((t - .88) / .5), thigh = 14 * k + 62 * smooth((t - .82) / .36), cannon = -78 * k + 166 * out
   p.turn('leg_front_' + side(s), thigh, -s * 5 * out)
   p.move('leg_front_' + side(s), 1.6 * s * out)
   p.turn('shin_front_' + side(s), cannon - thigh)
   p.turn('foot_front_' + side(s), 12 * k - 50 * out)
  }
  p.land(1, /heart|hips|fleece|front/)
  for (const {s, end, chain, bend} of legs) if (end === 'rear') {
   place(p, chain, {bend, x: .8 * s * slip, z: 11.5 * slip, pitch: -84 * slip, yaw: -s * 8 * slip})
   p.move(chain[0], 1.8 * s * slip)
  }
 }
}
