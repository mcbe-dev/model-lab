import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {stove, strap, trim, joint, lens, nose, paw} from '../finish.mjs'
import {side} from '../../_build/sides.mjs'

export const styles = {stove, strap, trim, joint, lens, nose, paw}

export function model(creature) {
 const {bone, box} = creature('cinder_hound', {
  story: 'A night watch hound with a firebox in its chest and enamel ears that hang to its jaw. It walks the furnace line and shakes the soot off its coat at every corner.',
  role: 'Creature', health: 30, collision: {width: .9, height: 1.5}, yaw: .62, pitch: .2
 })
 // Deep ribcage around the firebox, with an enamel shoulder plate and a steel girth strap.
 bone('heart', 0, 15, -1, null)
 box('iron', 0, 16.5, -1, 9, 6, 10)
 box('slate', 0, 12.2, -.7, 6, 4, 8)
 box('stove', 0, 14.2, -6.7, 7, 8, 2)
 box('trim', 0, 19.7, -1.4, 10, 2, 7)
 box('strap', 0, 14.9, 3.8, 9, 10, 1)
 for (const s of sides) box('guard', s * 4.4, 16.2, 1.2, 1, 4, 5)

 // The waist and hips turn on their own bone, so the spine can bend.
 bone('hips', 0, 16, 5)
 box('slate', 0, 16, 7, 7, 6, 6)
 box('guard', 0, 19, 6.2, 6, 1, 4)
 box('iron', 0, 16, 11, 9, 7, 6)
 box('trim', 0, 19.4, 10.6, 10, 2, 6)

 // The tail climbs to a crane arm that carries the watch lantern.
 bone('tail_0', 0, 18, 13.2, 'hips')
 beam(box, 'iron', 0, [18, 13.2], [20.8, 17], 3, 3, 1)
 bone('tail_1', 0, 20.8, 17, 'tail_0')
 beam(box, 'slate', 0, [20.8, 17], [25.6, 19.4], 2, 2, 1)
 bone('tail_2', 0, 25.8, 19.5, 'tail_1')
 beam(box, 'steel', 0, [25.8, 18.6], [26.4, 24], 1, 2, 1)
 bone('lantern', 0, 25.6, 23.6, 'tail_2')
 box('iron', 0, 24.6, 23.6, 2, 1, 2)
 box('red', 0, 23.6, 23.6, 4, 1, 4)
 box('lamp', 0, 21.6, 23.6, 3, 3, 3)
 box('iron', 0, 19.8, 23.6, 4, 1, 4)

 bone('neck', 0, 18, -4)
 beam(box, 'iron', 0, [17, -3.5], [24, -8], 6, 6)
 beam(box, 'strap', 0, [19.9, -5.3], [21.7, -6.5], 8, 7)
 bone('head', 0, 24, -8, 'neck')
 box('iron', 0, 25.5, -10.5, 8, 7, 7)
 box('guard', 0, 29.2, -10.5, 7, 1, 6)
 box('slate', 0, 24, -16, 5, 3, 5)
 box('steel', 0, 25.7, -15.6, 3, 1, 5)
 box('nose', 0, 25, -18.7, 3, 2, 1)
 for (const s of sides) box('red', s * 2.6, 28.7, -13.8, 3, 1, 2, {roll: -s * 14})
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.6, 26.9, -14, 'head')
  box('lens', s * 2.6, 26.9, -13.8, 2, 2, 1)
 }
 bone('jaw', 0, 22.6, -12.5, 'head')
 box('steel', 0, 22, -15.2, 4, 1, 6)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 28.4, -10, 'head')
  box('steel', s * 4.6, 28, -10, 1, 2, 4)
  box('guard', s * 5, 25, -10, 1, 6, 5, {roll: s * 10, pivot: [s * 4, 28.4, -10]})
  bone('eartip_' + side(s), s * 5.6, 22.3, -10, 'ear_' + side(s))
  box('stripes', s * 5.9, 20.6, -10, 1, 4, 5, {roll: s * 16, pivot: [s * 5.6, 22.3, -10]})
 }

 // The legs stand outside the body, so a swinging joint never cuts into the plates.
 for (const s of sides) {
  // Front leg: the enamel shoulder slopes back to the elbow and the forearm drops to the paw.
  bone('leg_front_' + side(s), s * 5, 15.5, -4)
  beam(box, 'guard', s * 5.5, [17.4, -5], [10, -1.4], 3, 5)
  bone('shin_front_' + side(s), s * 5, 10, -1.6, 'leg_front_' + side(s))
  box('joint', s * 5.9, 10, -1.6, 3, 3, 4)
  beam(box, 'iron', s * 5.2, [12, -1.4], [2, -2.6], 3, 3)
  bone('foot_front_' + side(s), s * 5.1, 2, -2.6, 'shin_front_' + side(s))
  box('paw', s * 5.1, 1, -3.4, 4, 2, 5)

  // Rear leg: haunch forward to the knee, shin back to the hock, then the upright cannon and paw.
  bone('leg_rear_' + side(s), s * 5, 17, 11, 'hips')
  beam(box, 'guard', s * 5.5, [18.4, 11.6], [10, 8], 3, 6)
  bone('shin_rear_' + side(s), s * 5, 10.6, 8.2, 'leg_rear_' + side(s))
  beam(box, 'iron', s * 5.2, [12, 7.2], [6, 13], 3, 3, 1)
  bone('foot_rear_' + side(s), s * 5.1, 6, 13, 'shin_rear_' + side(s))
  box('joint', s * 5.9, 6, 13.2, 3, 3, 3)
  beam(box, 'slate', s * 5.1, [6, 13], [1.4, 12], 2, 2)
  box('paw', s * 5.1, 1, 11, 4, 2, 5)
 }
}

const legs = quadruped({beat: 'trot', knee: -1, hock: 1})
const gait = {reach: 9, duty: .54, lift: 3, peel: 26, curl: 22, toe: 8}
const long = {idle: 4, walk: .8, shake: 2.4, death: 2.4}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'shake', length: long.shake, gesture: true}, hit, death(long.death)
 ],
 // The ears and the lantern hang free, so they answer the head and the tail a moment late.
 ears(p, swing, spread = 0, curl = .6) {
  for (const s of sides) {
   p.turn('ear_' + side(s), swing, 0, s * spread)
   p.turn('eartip_' + side(s), swing * curl, 0, s * spread * curl)
  }
 },
 tail(p, pitch, wag, lag = wag) {
  p.turn('tail_0', pitch, wag * .7)
  p.turn('tail_1', pitch * .7, lag * .6)
  p.turn('lantern', -pitch * 1.4, 0, lag * .7)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u)
  const look = through(u, [[0, 0], [.1, 0], [.17, 1], [.36, 1], [.46, -.8], [.7, -.8], [.8, 0], [1, 0]])
  p.move('heart', .35 * sway, -.45 - .35 * breath(2 * u))
  p.turn('heart', .5 * wave(2 * u, .1), 0, -.8 * sway)
  p.turn('hips', 0, -1.5 * sway, 1.2 * sway)
  p.turn('neck', 1.5 * wave(2 * u, .2), 8 * look)
  p.turn('head', 1.5 * wave(2 * u, .3) - 3 * Math.abs(look), 16 * look, 4 * look)
  motion.ears(p, 2 * wave(2 * u, .4), 2 + 2 * wave(u, .3))
  motion.tail(p, 2 * wave(2 * u, .3), 9 * wave(2 * u), 9 * wave(2 * u, .16))
  blink(p, t, [.5, 1.6, 3.1])
  stand(p, legs)
 },
 walk(p, u) {
  p.move('heart', .3 * wave(u, .02), -.9 + .45 * wave(2 * u, -.3))
  p.turn('heart', 1.2 * wave(2 * u, .1), 2.5 * wave(u, .1), 1.6 * wave(u))
  p.turn('hips', -1.2 * wave(2 * u, .2), -5 * wave(u, .1), -2 * wave(u))
  p.turn('neck', -2 + 2 * wave(2 * u, .15), -1.5 * wave(u, .1))
  level(p, 'head', -3 + 2.5 * wave(2 * u, .3), 2 * wave(u, .3), 0)
  motion.ears(p, -7 + 9 * wave(2 * u, .42), 5 + 4 * wave(2 * u, .3))
  motion.tail(p, 5 + 3 * wave(2 * u, .3), 12 * wave(u, .12), 12 * wave(u, .3))
  walk(p, u, legs, gait)
 },
 shake(p, u) {
  const t = u * long.shake, k = hold(t, .3, .6, 1.5, 1.95), brace = hold(t, .05, .35, 1.7, 2.3)
  const rattle = lag => k * wave(t * 4, lag)
  p.move('heart', 0, -.45 * (1 - brace) - 2 * brace)
  p.turn('heart', -3 * brace, 0, 6 * rattle(.2))
  p.turn('hips', 3 * brace, 5 * rattle(.55), -9 * rattle(.3))
  p.turn('neck', -16 * brace, 0, 8 * rattle(0))
  p.turn('head', 8 * brace - 9 * hold(t, 1.75, 1.95, 2, 2.3), 6 * rattle(.1), 20 * rattle(0))
  p.turn('jaw', -5 * k)
  for (const s of sides) {
   p.turn('ear_' + side(s), -6 * k, 0, s * 34 * k + 21 * rattle(.12))
   p.turn('eartip_' + side(s), 0, 0, s * 12 * k + 20 * rattle(.24))
  }
  p.turn('tail_0', 8 * brace, 16 * rattle(.6))
  p.turn('tail_1', 4 * brace, 14 * rattle(.75))
  p.turn('lantern', -12 * brace, 0, 20 * rattle(.85) + 12 * ring(t, 1.75, 1.6, 4))
  lids(p, 1 - hold(t, .25, .4, 1.6, 1.8))
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.45 - 1.6 * k, 1.8 * k)
  p.turn('heart', 7 * k, 0, 3 * k)
  p.turn('hips', -9 * k)
  p.turn('neck', 7 * k, 9 * k)
  p.turn('head', 9 * k, 12 * k, 8 * k)
  p.turn('jaw', -16 * k)
  motion.ears(p, 22 * k, 20 * k)
  motion.tail(p, -16 * k, 0, 24 * ring(t, 0, 4, 7))
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The fire goes out: the legs slide apart, the belly thuds down and the head and the lantern follow late.
  const stagger = hold(t, 0, .2, .3, .65), front = drop((t - .3) / .5), rear = drop((t - .5) / .45)
  const slide = smooth((t - .3) / .45), kick = smooth((t - .38) / .5)
  const thud = t > .8 ? bounce(t, .92, .14) : 0, nod = drop((t - .8) / .4), rest = smooth((t - 1.2) / .5)
  p.move('heart', -1.2 * stagger)
  p.turn('heart', -11 * front * (1 - rear) + 3 * thud, 0, 5 * stagger - 2 * rear)
  p.turn('hips', 8 * front * (1 - rear) - 5 * rear, 0, -4 * stagger)
  p.move('neck', 0, -.3 * nod, -3.4 * nod)
  p.turn('neck', 9 * stagger + 10 * front - 46 * nod + 4 * bounce(t, 1.27, .1))
  p.turn('head', -14 * stagger - 4 * front + 36 * nod, 12 * nod, 7 * nod)
  p.turn('jaw', -9 * front * (1 - nod) - 3 * rest)
  motion.ears(p, 12 * front - 22 * nod, 12 * front - 2 * nod + 8 * rest)
  p.turn('tail_0', -10 * front + 38 * nod)
  p.turn('tail_1', -12 * rear + 48 * smooth((t - .9) / .4))
  p.turn('tail_2', 12 * smooth((t - .95) / .4))
  p.turn('lantern', -14 * front - 60 * smooth((t - .9) / .4), 0, 20 * ring(t, .9, 1.7, 3))
  lids(p, 1 - .5 * stagger - smooth((t - 1.1) / .4) * (1 - .5 * stagger))
  const slump = () => legs.forEach(({s, end, chain, bend}) => end === 'front'
   ? place(p, chain, {bend, x: s * slide, z: -14.8 * slide, pitch: 42 * slide})
   : place(p, chain, {bend, x: s * kick, z: 13 * kick, pitch: -66 * kick}))
  p.land(Math.max(front, rear), /heart|hips/)
  slump()
  p.land(1, /heart|hips|leg|shin/)
  slump()
 }
}
