import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {quadruped, place, stand, level, walk, paced} from '../gait.mjs'
import {blink, lids} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {stove, strap, trim, joint, nose, paw} from '../finish.mjs'
import {ramps, metal, noise, pick, rim} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, max, PI} = Math
const {red, ivory, lava, iron} = ramps

export const styles = {
 stove, strap, trim, joint, nose, paw,
 // Ear plate: enamel outside with a lighter rim, pale lining inside. `out` is the side that faces away from the head.
 pupEar(f, out) {
  const {x, y, W, side} = f
  if (side !== 0 && side !== 2) return pick(red, side === 1 || side === 4 ? 4 : 2)
  if (side === (out > 0 ? 2 : 0)) return rim(f) === 0 && y > 0 ? pick(red, noise(x, y, f, 3) > .4 ? 4 : 5) : metal(red, 3, f)
  return x === 0 || x === W - 1 ? pick(red, 3) : pick(ivory, 2 + (noise(x, y, f, 7) > .5 ? 1 : 0))
 },
 // Spark plug insulator: pale ribs with dark grooves.
 pupPlug: f => f.side < 4 && f.y % 2 ? ivory[0] : metal(ivory, 3, f),
 // Round puppy eye: warm, with a glint on top and a dark pupil low toward the nose, so it looks up at you.
 pupEye(f, s) {
  const {x, y, W, side} = f
  if (side !== 1) return iron[(x + y) % 2]
  return y && (s > 0 ? x : W - 1 - x) === 0 ? iron[0] : lava[y ? 4 : 5]
 }
}

export function model(creature) {
 const {bone, box} = creature('spark_pup', {
  story: 'The hound\'s pup still trips over its ears. It chases the sparks that bounce off the anvil and pounces on the ones that land.',
  role: 'Juvenile', health: 10, collision: {width: .7, height: 1.2}, yaw: .66, pitch: .2
 })
 // A small ribcage around the stove, with the hound's enamel back and girth strap.
 bone('heart', 0, 7.4, -1, null)
 box('iron', 0, 7.8, -1, 6, 5, 6)
 box('slate', 0, 5.3, -.9, 4, 2, 5)
 box('stove', 0, 7.3, -4.7, 5, 6, 1)
 box('trim', 0, 10.5, -.8, 7, 2, 4)
 box('strap', 0, 8, 2.6, 7, 5, 1)

 bone('hips', 0, 7.6, 2.8)
 box('iron', 0, 7.5, 5, 6, 5, 5)
 box('trim', 0, 10.1, 5.2, 7, 2, 4)
 box('plate', 0, 6.9, 7.5, 4, 3, 1)

 // A stub of a tail that ends in a spark plug. The spark sits on its own bone, so it can flare up and go out.
 bone('tail_0', 0, 9.2, 6.8, 'hips')
 beam(box, 'iron', 0, [9, 6.4], [11, 8], 2, 2)
 bone('tail_1', 0, 10.8, 7.8, 'tail_0')
 beam(box, 'copper', 0, [10.7, 7.7], [11.6, 8.3], 3, 3)
 beam(box, 'pupPlug', 0, [11.6, 8.3], [14.1, 9.9], 2, 2)
 beam(box, 'steel', 0, [14.1, 9.9], [15.6, 10.9], 1, 1)
 bone('tail_glow', 0, 15.2, 10.6, 'tail_1')
 beam(box, 'lamp', 0, [14, 9.8], [16.4, 11.4], 3, 3)

 bone('neck', 0, 9.6, -3.2)
 beam(box, 'iron', 0, [9.2, -2], [12.8, -5], 4, 4)
 bone('head', 0, 11.8, -4.4, 'neck')
 box('iron', 0, 14, -6.4, 8, 7, 6)
 box('plate', 0, 14, -3.2, 6, 5, 1)
 box('slate', 0, 12.8, -6.2, 10, 4, 4)
 box('guard', 0, 17.6, -6.1, 9, 2, 6)
 box('red', 0, 18.9, -6, 5, 1, 4)
 box('red', 0, 15.7, -9.3, 2, 3, 1)
 box('ivory', 0, 11.7, -10.4, 6, 3, 3)
 box('steel', 0, 13.6, -10.1, 4, 1, 3)
 box('nose', 0, 13.4, -12.1, 2, 2, 1)
 for (const s of sides) {
  box('ivory', s * 2.7, 16.8, -9.4, 2, 1, 1, {roll: -s * 10})
  box('slate', s * 4.8, 16, -6.2, 1, 1, 5)
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.6, 14.7, -9.4, 'head')
  box('pupEye:' + s, s * 2.6, 14.7, -9.4, 2, 2, 1)
 }
 bone('jaw', 0, 10.6, -8.4, 'head')
 box('slate', 0, 9.6, -9.7, 4, 1, 4)
 bone('tongue', 0, 10.2, -11.4, 'jaw')
 box('red', 0, 9.5, -11.8, 2, 2, 1)

 // Each ear is three hinged plates. The right one hangs almost to the floor, the left one stands up and folds over.
 for (const [s, bend, lean, plates] of [
  [-1, [10, 6, 3], 24, [[5, 4], [5, 5], [4, 5]]],
  [1, [150, 20, 8], 42, [[4, 4], [4, 4], [3, 4]]]
 ]) {
  let x = s * 5, y = 15.8, parent = 'head'
  for (const [i, [length, width]] of plates.entries()) {
   const roll = s * bend[i], a = roll * PI / 180, pivot = [x, y, -6.2], name = ['ear_', 'earfold_', 'eartip_'][i] + side(s)
   bone(name, ...pivot, parent)
   box(i < 2 ? 'pupEar:' + s : 'stripes', x + s * .35 * i, y - length / 2, -6.2, 1, length, width, {yaw: s * (i || s < 0 ? lean : -lean), roll, pivot})
   x += (length - .4) * sin(a)
   y -= (length - .4) * cos(a)
   parent = name
  }
 }

 // Short legs on oversized paws. They stand a little wide, so the belly stays clear of the stride.
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 3.6, 7.8, -2.4)
  beam(box, 'guard', s * 3.9, [9.2, -3.2], [5, -.8], 3, 4)
  bone('shin_front_' + side(s), s * 3.6, 4.8, -.7, 'leg_front_' + side(s))
  beam(box, 'iron', s * 3.6, [5.2, -.6], [1.7, -2.3], 3, 3)
  bone('foot_front_' + side(s), s * 3.6, 2, -2.2, 'shin_front_' + side(s))
  box('paw', s * 3.8, 1, -3.1, 4, 2, 5)

  bone('leg_rear_' + side(s), s * 4.1, 7.9, 5.4, 'hips')
  beam(box, 'guard', s * 4.9, [9.6, 6.2], [5.2, 4], 3, 4)
  bone('shin_rear_' + side(s), s * 3.7, 4.8, 3.3, 'leg_rear_' + side(s))
  beam(box, 'iron', s * 3.7, [5, 3.1], [2.9, 6.2], 2, 2)
  bone('foot_rear_' + side(s), s * 3.7, 2.8, 6.4, 'shin_rear_' + side(s))
  box('joint', s * 4, 3.3, 6.7, 2, 2, 2)
  box('paw', s * 4.2, 1, 5.6, 4, 2, 5)
 }
}

const legs = quadruped({beat: 'trot', knee: -1, hock: 1}).map(leg => ({...leg, lift: leg.end === 'front' ? 1.9 : 1.4}))
const gait = {reach: 4.2, duty: .44, peel: 18, curl: 8, toe: 6}
const long = {idle: 4, walk: .6, pounce: 3, death: 2.4}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'pounce', length: long.pounce, gesture: true}, hit, death(long.death)
 ],
 // `out` flings the long ear away from the head and dips the folded one, `swing` drives both back and forth.
 ears(p, out, swing = 0, late = out) {
  p.turn('ear_right', swing, 0, -out)
  p.turn('earfold_right', swing * .5, 0, -late * .6)
  p.turn('eartip_right', swing * .4, 0, -late * .5)
  p.turn('ear_left', swing * .5, 0, out * .25)
  p.turn('earfold_left', swing * .4, 0, late * .6)
  p.turn('eartip_left', swing * .3, 0, late * .5)
 },
 tail(p, pitch, wag, late = wag) {
  p.turn('tail_0', pitch, wag * .6)
  p.turn('tail_1', pitch * .6, late * .6)
 },
 idle(p, u) {
  const t = u * long.idle
  const cock = at => 18 * hold(at, .35, .6, 1.45, 1.75) - 16 * hold(at, 1.95, 2.2, 2.95, 3.3), tilt = cock(t), late = cock(t - .1)
  const happy = hold(t, .7, .95, 1.5, 1.85) + hold(t, 2.3, 2.6, 3.2, 3.7), wag = lag => happy * wave(t * 3, lag)
  const tap = hold(t, .5, .7, 1.3, 1.5)
  p.move('heart', -.3 * tap, -.3 - .3 * breath(2 * u))
  p.turn('heart', .8 * wave(2 * u, .1) + 1.5 * tap, 0, 1.5 * tap)
  p.turn('hips', 0, 5 * wag(.1), 4 * wag(0))
  p.turn('neck', 2 * wave(2 * u, .2), -.2 * tilt, .25 * tilt)
  p.turn('head', 2 * wave(2 * u, .3) + .15 * Math.abs(tilt), -.35 * tilt, .75 * tilt)
  p.turn('jaw', -3 - 7 * happy - 3 * happy * wave(t * 3, .3))
  p.turn('tongue', 6 * happy * wave(t * 3, .5))
  motion.ears(p, 2 + 2 * wave(2 * u, .4) + max(0, late), .3 * (late - tilt), 3 * wave(2 * u, .5) + .4 * (tilt - late))
  motion.tail(p, 3 * wave(2 * u, .3) + 6 * happy, 34 * wag(0), 34 * wag(.14))
  p.grow('tail_glow', 1 + .16 * happy + .06 * wave(4 * u))
  blink(p, t, [.4, 1.85, 3.6])
  for (const {s, end, chain, bend} of legs) {
   const k = end === 'front' && s > 0 ? tap : 0
   place(p, chain, {bend, y: 1.5 * k, z: -.8 * k, pitch: -14 * k})
  }
 },
 walk(p, u) {
  // The body is highest just before a pair of paws lands, and everything loose follows that beat.
  const bob = lag => wave(2 * u, .67 + lag)
  p.move('heart', .25 * wave(u, .02), -.65 + .5 * bob(0))
  p.turn('heart', 3 * bob(.3), 3 * wave(u, .1), 2 * wave(u))
  p.turn('hips', -3 * bob(.4), -6 * wave(u, .1), -3 * wave(u))
  p.turn('neck', 2 + 3 * bob(.35), -2 * wave(u, .1))
  level(p, 'head', 4 + 3 * bob(.45), 2 * wave(u, .3), 4 * wave(u, .2))
  p.turn('jaw', -10 - 4 * bob(.3))
  p.turn('tongue', -8 + 14 * bob(.5))
  motion.ears(p, 11 + 12 * bob(.3), -6 + 6 * bob(.4), 5 + 17 * bob(.45))
  motion.tail(p, 6 + 5 * bob(.3), 26 * wave(2 * u), 26 * wave(2 * u, .16))
  walk(p, u, legs, gait)
 },
 pounce(p, u) {
  // Play bow, a wiggle of the bottom, a leap onto the spark, a look at the catch and a hop back.
  const t = u * long.pounce, notice = hold(t, .02, .2, .35, .6), bow = hold(t, .35, .7, 1.35, 1.6)
  const wiggle = lag => hold(t, .7, .85, 1.25, 1.42) * wave(t * 3, lag), coil = hold(t, 1.3, 1.5, 1.5, 1.66)
  const span = (from, to) => max(0, Math.min(1, (t - from) / (to - from))), arc = k => 4 * k * (1 - k)
  const air = span(1.58, 1.98), back = span(2.6, 2.84), squash = hold(t, 1.93, 2.05, 2.1, 2.4)
  const seek = hold(t, 1.9, 2.08, 2.25, 2.45), peek = hold(t, 2.3, 2.46, 2.62, 2.9)
  const reach = 5.5 * (air - smooth(back))
  const rise = hold(t, 1.5, 1.64, 1.68, 1.84), dive = hold(t, 1.72, 1.9, 1.94, 2.12)
  p.move('heart', 0, 5 * arc(air) + 1.5 * arc(back) - 1.8 * bow - .6 * coil - 1.5 * squash - .3, 1.4 * coil - reach)
  p.turn('heart', -20 * bow + 4 * coil + 17 * rise - 14 * dive - 5 * squash, 2 * wiggle(.3))
  p.turn('hips', 5 * bow + 3 * squash - 6 * rise, 11 * wiggle(.1), 9 * wiggle(0))
  p.turn('neck', 6 * notice + 13 * bow - 8 * seek + 5 * peek, 3 * wiggle(.4))
  p.turn('head', 6 * notice + 7 * bow + 6 * dive - 16 * seek + 10 * peek, 0, 12 * notice - 15 * peek)
  p.turn('jaw', -10 * bow - 12 * rise - 6 * peek)
  p.turn('tongue', 10 * wiggle(.5))
  motion.ears(p, 4 * notice + 10 * bow + 6 * wiggle(.4) + 16 * rise + 34 * dive - 4 * seek, -10 * rise, 10 * wiggle(.6) - 14 * rise + 40 * hold(t, 1.8, 1.98, 2, 2.2) + 14 * ring(t, 2.05, 2.5, 4))
  motion.tail(p, 10 * bow + 8 * peek - 10 * rise, 34 * wiggle(.2) + 26 * peek * wave(t * 3), 34 * wiggle(.36) + 26 * peek * wave(t * 3, .16))
  p.grow('tail_glow', 1 + .22 * bow + .12 * wiggle(.25) + .2 * peek)
  lids(p, 1 - hold(t, 1.88, 1.96, 2, 2.1) - hold(t, 2.35, 2.4, 2.45, 2.55))
  for (const {s, end, chain, bend} of legs) {
   const front = end === 'front', fly = front ? span(1.52, 2) : span(1.62, 2.04), home = 5.5 * smooth(back)
   if (front) place(p, chain, {bend, x: -s * .7 * hold(t, 1.6, 1.9, 2.6, 2.84), y: 5.2 * arc(fly) + 1.4 * arc(back), z: home - 2.4 * bow - 5.5 * smooth(fly) - 1.2 * arc(fly), pitch: 10 * hold(t, 1.7, 1.85, 1.88, 1.94)})
   else place(p, chain, {bend, y: 4.6 * arc(fly) + 1.4 * arc(back), z: home - 5.5 * smooth(fly) + 1.6 * arc(fly) * (1 - fly), pitch: -34 * hold(t, 1.52, 1.68, 1.72, 1.94)})
  }
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.3 - 1.3 * k, 1.5 * k)
  p.turn('heart', 6 * k, 0, 5 * k)
  p.turn('hips', -7 * k, 0, -3 * k)
  p.turn('neck', 3 * k, 8 * k)
  p.turn('head', 4 * k, 12 * k, 11 * k)
  p.turn('jaw', -14 * k)
  motion.ears(p, 38 * k, 8 * k, 44 * k)
  motion.tail(p, -16 * k, 26 * ring(t, 0, 4, 7))
  p.grow('tail_glow', 1 - .4 * k)
  lids(p, 1 - .95 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // It sits down, wobbles, and the paws slide away until it lies flat with its chin on the floor.
  // The tail thumps once more before its spark goes out.
  const sit = smooth((t - .05) / .4), scoot = smooth(t / .32), sway = hold(t, .4, .55, .8, 1.05) * wave((t - .4) * 1.7, .5)
  const front = smooth((t - .95) / .4), rear = smooth((t - 1.05) / .4), down = drop((t - 1) / .4), up = sit * (1 - down)
  const thud = t > 1.38 ? bounce(t, 1.46, .1) : 0, nod = drop((t - 1.2) / .36), rest = smooth((t - 1.5) / .4), thump = bounce(t, 1.85, .14)
  p.turn('heart', 22 * up + 3 * thud, 0, 9 * sway + 3 * rest)
  p.move('hips', 0, .9 * rear)
  p.turn('hips', 14 * up - 9 * rear, 0, 3 * sway - 2 * rest)
  p.turn('neck', -8 * up - 26 * nod, 0, 6 * sway)
  p.turn('head', -14 * up + 22 * nod + 4 * bounce(t, 1.62, .1), 14 * rest, 12 * sway + 9 * rest)
  p.turn('jaw', -5 * sit)
  motion.ears(p, 20 * sit * (1 - nod) + 30 * nod - 12 * bounce(t, 1.6, .12), 0, 22 * nod)
  motion.tail(p, -14 * sit * (1 - down) + 58 * smooth((t - 1.6) / .35) - 30 * bounce(t, 1.95, .14), 12 * rest, 16 * rest)
  lids(p, 1 - .45 * sit - .55 * smooth((t - 1.45) / .35))
  p.grow('tail_glow', 1 - .25 * sit + .2 * sit * wave(t * 5) * (1 - smooth((t - 1.9) / .3)) - .6 * smooth((t - 1.95) / .3))
  const slump = () => {
   for (const {s, end, chain, bend} of legs) {
    if (end === 'front') place(p, chain, {bend, x: s * .8 * front, z: -.6 * sit - 6 * front, pitch: 40 * front})
    else place(p, chain, {bend, x: s * (1.2 * scoot + 3 * rear), z: -5.2 * scoot * (1 - rear) + .35 * smooth((t - .5) / .4) + 1 * rear, pitch: -20 * rear})
   }
  }
  p.land(Math.max(sit, down), /hips|heart/)
  slump()
  p.land(1, /heart|hips|leg|shin|foot/)
  slump()
  for (const s of sides) p.move('leg_rear_' + side(s), s * .9 * rear)
 }
}
