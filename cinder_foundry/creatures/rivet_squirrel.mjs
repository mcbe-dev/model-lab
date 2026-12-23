import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {stand, place, level, step, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {strap, trim, joint, nose, paw} from '../finish.mjs'
import {ramps, metal, noise, pick, rim} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {min, max, abs, hypot, round, asin, atan2, PI} = Math
const {iron, slate, steel, red, ivory, copper, lava} = ramps

// Wire brush: rows of bristles that run from a dark root at the spine to a pale, uneven tip.
function squirrelBrush(f) {
 const {x, y, W, side} = f, n = noise(x, y, f, side + 4, 1), short = (y * 5 + side) % 3 === 1
 if (side > 3) return pick(copper, 1 + n)
 const edge = min(x, W - 1 - x)
 if (edge === 0) return ivory[short ? 2 : 4]
 if (edge === 1) return short ? copper[3] : side % 2 ? ivory[3] : copper[4]
 return pick(copper, edge === 2 && !short ? 4 : (y % 2 ? 1 : 2) + (W < 8 ? 1 : 0) + .6 * n)
}
// Bright eye with one glint near the brow.
function squirrelEye(f) {
 const {x, y, side} = f
 if (side !== 1) return iron[(x + y) % 2]
 return lava[y ? 3 : x ? 4 : 6]
}
// Enamel face: a dark lash line around each eye over a pale cheek.
function squirrelFace(f) {
 const {x, y, W, side} = f, column = min(x, W - 1 - x)
 if (side === 1) {
  if (y === 1 && (column === 1 || column === 2) || (y === 2 || y === 3) && column < 3) return iron[column && y > 1 ? 0 : 1]
  if (y > 3 && column < 3) return ivory[y === 4 ? 4 : 3]
 }
 return metal(red, 3, f)
}
// Ear plate with a copper hollow in front.
function squirrelEar(f) {
 const {x, y, W, side} = f
 return side === 1 && x > 0 && x < W - 1 && y > 0 ? copper[y > 2 ? 1 : 2] : metal(red, 3, f)
}
// Two front teeth with a dark gap between them.
const squirrelTeeth = f => f.side === 1 ? ivory[f.y ? 4 : 5] : ivory[3]
// The rivet it carries: polished copper with a bright arc on the round head.
function squirrelRivet(f) {
 const {x, y, W, side} = f
 if (side === 4) return rim(f) === 0 ? pick(copper, 3 + noise(x, y, f, 2, 1)) : x === 1 && y === 1 ? ivory[5] : copper[4]
 if (side === 5) return pick(copper, noise(x, y, f, 3, 1))
 return x === 0 && y === 0 && W > 2 ? ivory[4] : metal(copper, 3, f)
}
function squirrelHot(f) {
 const {x, y, side} = f
 return pick(lava, (side === 4 ? 5 : side === 5 ? 2 : 4 - y) + (noise(x, y, f, side, 1) > .6 ? 1 : 0))
}

export const styles = {strap, trim, joint, nose, paw, squirrelBrush, squirrelEye, squirrelFace, squirrelEar, squirrelTeeth, squirrelRivet, squirrelHot}

// A bar between two joints in space, `w` wide and `t` thick, with its long side rounded to whole pixels.
function limb(box, paint, [x, y, z], to, w, t, over = 0) {
 let d = [to[0] - x, to[1] - y, to[2] - z]
 const length = hypot(...d), size = max(1, round(length + over)), k = size / 2 / length, at = [x + d[0] * k, y + d[1] * k, z + d[2] * k]
 const tall = abs(d[1]) > abs(d[2])
 if (d[tall ? 1 : 2] > 0) d = d.map(v => -v)
 if (tall) box(paint, ...at, w, size, t, {pitch: asin(-d[2] / length) * 180 / PI, roll: atan2(d[0], -d[1]) * 180 / PI})
 else box(paint, ...at, w, t, size, {pitch: asin(d[1] / length) * 180 / PI, yaw: atan2(-d[0], -d[2]) * 180 / PI})
}
// The tail climbs behind the back in an S. Each joint lists its height and depth, then the width and depth of the brush above it.
const spine = [[4.2, 7.4, 4, 3], [6, 11.8, 6, 4], [11.6, 13.2, 8, 5], [17.4, 11, 10, 5], [22.4, 12.8, 7, 4], [24.8, 17]]

export function model(creature) {
 const {bone, box} = creature('rivet_squirrel', {
  story: 'It hoards dropped rivets in the rafters and sits up on the beam to polish the best one. The tip of its tail glows like a rivet fresh from the forge.',
  role: 'Creature', health: 8, collision: {width: .6, height: 1.3}, yaw: .62, pitch: .2
 })
 // Pear-shaped hips under a tool belt.
 bone('heart', 0, 6, 4, null)
 box('iron', 0, 5.4, 4.3, 7, 7, 7)
 box('guard', 0, 5.2, 8.1, 6, 5, 2)
 box('ivory', 0, 5.3, .3, 5, 6, 1)
 box('strap', 0, 9.2, 3.4, 8, 2, 8)
 box('copper', 0, 9.2, -.8, 3, 3, 1)

 // An enamel vest that stays open over the ivory bib.
 bone('chest', 0, 9.4, 3)
 box('iron', 0, 11.8, 1.4, 6, 6, 6)
 box('trim', 0, 12.4, 3.4, 8, 6, 4)
 box('ivory', 0, 12.2, -1.9, 4, 6, 1)
 for (const s of sides) box('trim', s * 3.3, 12.6, -.3, 2, 5, 4)
 box('steel', 0, 15.6, 1.2, 6, 1, 5)

 bone('head', 0, 15.4, .8)
 box('iron', 0, 19, .9, 7, 6, 4)
 box('squirrelFace', 0, 19.3, -2.3, 8, 6, 5)
 box('guard', 0, 22.4, -1.6, 6, 1, 6)
 box('ivory', 0, 17.2, -5.6, 4, 3, 3)
 box('nose', 0, 18.5, -7.3, 2, 1, 1)
 box('squirrelTeeth', 0, 15.1, -6.3, 2, 2, 1)
 for (const s of sides) box('ivory', s * 3.3, 16.9, -3.9, 3, 3, 3)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2, 19.3, -4.9, 'head')
  box('squirrelEye', s * 2, 19.3, -4.7, 2, 2, 1)
 }
 bone('jaw', 0, 15.8, -2.6, 'head')
 box('steel', 0, 15.2, -4.6, 3, 1, 4)
 for (const s of sides) {
  const lean = {roll: s * 16, pivot: [s * 3, 22, -.4]}
  bone('ear_' + side(s), s * 3, 22, -.4, 'head')
  box('squirrelEar', s * 3, 23.8, -.4, 3, 4, 1, lean)
  bone('tuft_' + side(s), s * 3.8, 25.4, -.4, 'ear_' + side(s))
  box('iron', s * 3.3, 26.6, .1, 1, 3, 1, lean)
 }

 for (const s of sides) {
  // Arm: an enamel shoulder cap, the elbow at the flank and the forearm reaching in to the rivet.
  const shoulder = [s * 4.4, 14, .4], elbow = [s * 5.2, 10.4, 1.6], wrist = [s * 2.8, 9.8, -4.2]
  bone('arm_' + side(s), ...shoulder, 'chest')
  limb(box, 'iron', shoulder, elbow, 2, 2, 1)
  box('guard', s * 4.8, 13.8, .5, 2, 3, 4, {roll: s * 12})
  bone('fore_' + side(s), ...elbow, 'arm_' + side(s))
  limb(box, 'slate', elbow, wrist, 2, 2)
  bone('paw_' + side(s), ...wrist, 'fore_' + side(s))
  box('steel', s * 2.2, 9.7, -5.6, 2, 2, 3)
 }
 bone('rivet', 0, 11, -5.8, 'chest')
 box('squirrelRivet', 0, 9.4, -5.8, 2, 4, 2)
 box('squirrelRivet', 0, 11.6, -5.8, 5, 2, 3)
 box('squirrelRivet', 0, 11.9, -5.8, 3, 2, 5)
 box('squirrelRivet', 0, 13.3, -5.8, 3, 1, 3)

 for (const s of sides) {
  // Hind leg, folded: a round haunch, the shin back to the heel and a long foot.
  const hip = [s * 4.6, 6.6, 5], knee = [s * 4.8, 5, -1], ankle = [s * 4.8, 1.8, 5.4]
  bone('leg_' + side(s), ...hip)
  box('iron', s * 5.1, 5.9, 2.8, 2, 6, 10, {pitch: 14})
  box('iron', s * 4.5, 5.9, 3.1, 2, 9, 6, {pitch: 14})
  box('guard', s * 5.8, 5.9, 2.9, 2, 7, 8, {pitch: 14})
  box('joint', s * 6.9, 6, 3.6, 1, 3, 3, {pitch: 14})
  bone('shin_' + side(s), ...knee, 'leg_' + side(s))
  limb(box, 'iron', knee, ankle, 2, 2, 1)
  bone('foot_' + side(s), ...ankle, 'shin_' + side(s))
  box('slate', s * 4.7, 1.35, 3.6, 3, 2, 5)
  box('paw', s * 4.9, 1, -1.8, 4, 2, 6)
 }

 // A wire brush of spring joints: enamel shingles outside, bristles inside and a hot rivet at the end.
 spine.slice(0, -1).forEach(([y, z, w, d], i) => {
  const [y2, z2] = spine[i + 1], length = hypot(y2 - y, z2 - z), a = atan2(z2 - z, y2 - y)
  const at = (along, out) => [0, y + along * Math.cos(a) - out * Math.sin(a), z + along * Math.sin(a) + out * Math.cos(a)]
  const pitch = a * 180 / PI, size = round(length)
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  if (!i) {
   box('iron', ...at(2.6, 0), 3, 6, 2, {pitch})
   for (const k of [1.2, 3.2, 5.2]) box('copper', ...at(k, 0), 4, 1, 4, {pitch})
   return
  }
  box('squirrelBrush', ...at(length / 2, 0), w, size, 2, {pitch})
  box('squirrelBrush', ...at(length / 2 + .3, -.3), 2 * round(w / 2) - 4, size, d, {pitch})
  box('trim', ...at(length / 2 - .3, d / 2 + .2), w - 1 - w % 2, size, 1, {pitch})
  if (i === 4) {
   box('steel', ...at(length + .6, 0), 3, 1, 3, {pitch})
   box('squirrelHot', ...at(length + 2, 0), 4, 2, 4, {pitch})
   box('squirrelHot', ...at(length + 3.4, 0), 2, 1, 2, {pitch})
  }
 })
}

const chain = (parts, s) => parts.map(part => part + '_' + side(s))
const hind = sides.map(s => ({s, chain: chain(['leg', 'shin', 'foot'], s), bend: 1}))
const arms = sides.map(s => ({s, chain: chain(['arm', 'fore', 'paw'], s), bend: -1}))
const long = {idle: 4, hop: .7, polish: 3.2, death: 2.5}
// A bound: the forepaws catch the landing, then the hind feet reach past them and push off together.
const gait = {reach: 5.6, duty: .4}
const bound = [
 ...arms.map(leg => ({...leg, x: -.5, at: leg.s * .03, duty: .3, reach: 4.2, lift: 1.6, shift: -6.8, peel: 10, curl: 8, toe: 6})),
 ...hind.map(leg => ({...leg, x: .3, at: .44 + leg.s * .015, lift: 1.8, shift: 0, peel: 14, curl: 2, toe: 5}))
]

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'hop', length: long.hop, loop: true, travel: true, extra: paced(long.hop, gait)},
  {key: 'polish', length: long.polish, gesture: true}, hit, death(long.death)
 ],
 // Every joint of the brush answers the one below it a moment later.
 tail(p, bend, sway = () => 0) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, bend(i), 0, sway(i))
 },
 ears(p, swing, spread = 0, lag = swing) {
  for (const s of sides) {
   p.turn('ear_' + side(s), swing, 0, s * spread)
   p.turn('tuft_' + side(s), lag * .8, 0, s * spread * .5)
  }
 },
 // Both paws in the space of the chest, so call it before the body moves. `spot` gives the offset of one paw.
 hands(p, spot) {
  for (const {s, chain, bend} of arms) {
   const {x = 0, y = 0, z = 0, pitch = 0} = spot(s)
   place(p, chain, {bend, x, y: 8.7 + y, z, pitch})
  }
 },
 idle(p, u) {
  const t = u * long.idle, air = breath(2 * u)
  const look = through(u, [[0, 0], [.07, 0], [.12, 1], [.27, 1], [.31, .6], [.42, .6], [.48, -1], [.68, -1], [.74, 0], [1, 0]])
  const late = through(u, [[0, 0], [.1, 0], [.18, 1], [.3, 1], [.36, .6], [.45, .6], [.55, -1], [.71, -1], [.81, 0], [1, 0]])
  const sniff = hold(t, .7, .8, 1.02, 1.12) * wave(t * 5) + hold(t, 3.05, 3.15, 3.5, 3.65) * wave(t * 5), up = hold(t, 2.95, 3.12, 3.5, 3.75)
  const flick = (s, at) => hold(t, at, at + .1, at + .1, at + .3) * (s > 0 ? 1 : .35)
  p.move('heart', .5 * late, -.45 - .3 * air)
  p.turn('heart', 1.2 * wave(2 * u, .1) + 2 * up, 0, -2 * late)
  p.turn('chest', 1.5 * air - 1.5 + 3 * up, 5 * late, 1.6 * late)
  p.turn('head', 1.5 * wave(2 * u, .3) - 4 * abs(look) + 7 * up + 2.4 * sniff, 22 * look, 6 * look)
  p.turn('jaw', -3 * abs(sniff))
  for (const s of sides) {
   const k = flick(s, 1.35) + flick(-s, 2.3) + flick(s, 3.6)
   p.turn('ear_' + side(s), -4 * up + 2 * wave(u, .3) - 16 * k, 0, s * (3 * abs(look) + 14 * k))
   p.turn('tuft_' + side(s), -10 * k, 0, s * (4 * wave(2 * u, .4) + 8 * k))
  }
  // A flick runs up the brush after each look.
  const pulse = i => bounce(t, .75 + i * .1, .3) + bounce(t, 2.2 + i * .1, .3)
  motion.tail(p, i => 2 * wave(2 * u, .15 + .09 * i) + 5 * pulse(i) * (i % 2 ? -1 : 1), i => (1.2 + .8 * i) * wave(u, .1 + .07 * i))
  p.turn('rivet', 0, 8 * late)
  blink(p, t, [.45, 1.8, 1.95, 3.7])
  stand(p, hind)
 },
 hop(p, u) {
  // `reach` is 1 with the spine stretched in the air and -1 with the hind feet drawn up beside the forepaws.
  const reach = wave(u, .68), rise = wave(u, .6)
  p.move('heart', 0, 2.4 + 1.3 * rise, -1 + 1 * reach)
  p.turn('heart', -24 + 6 * wave(u, .42))
  p.turn('chest', -10 + 5 * reach)
  level(p, 'head', -3 + 4 * wave(u, .62), 0, 0)
  p.turn('jaw', -3 * breath(u))
  motion.ears(p, 16 + 9 * wave(u, .8), 5 + 4 * wave(u, .9), 10 + 14 * wave(u, .92))
  motion.tail(p, i => [30, 14, 7, 2, -4][i] + (5 + 2.4 * i) * wave(u, .75 + .1 * i))
  for (const {s, x, at, chain, bend, ...own} of bound) {
   const {y, z, pitch} = step(u - at, {...gait, ...own})
   place(p, chain, {bend, x: s * x, y, z, pitch})
  }
 },
 polish(p, u) {
  const t = u * long.polish
  const rub = hold(t, .3, .5, 1.25, 1.45), show = hold(t, 1.4, 1.7, 2.1, 2.35), hug = hold(t, 2.2, 2.5, 2.8, 3.15), dip = hold(t, .02, .25, 1.2, 1.5)
  const stroke = lag => rub * wave(t * 3.2, lag), glint = hold(t, 1.65, 1.78, 1.9, 2.1)
  const up = 4.2 * show + .6 * hug - .8 * dip, out = -4.2 * show + .6 * hug - .7 * dip
  motion.hands(p, s => ({x: s * (1.7 * rub + .5 * hug), y: up + 1.4 * rub + .8 * hug, z: out + s * 1.5 * stroke(.1), pitch: 12 * show}))
  p.move('rivet', 0, up, out)
  p.turn('rivet', 5 * show, 30 * stroke(.18) + 35 * glint, 0)
  p.move('heart', .5 * stroke(.2), -.45 - .5 * dip - .3 * hug + .3 * show)
  p.turn('heart', -2 * dip + 4 * show - 2 * hug, 0, 1.5 * stroke(.2) + 2.5 * hug * wave(t * 1.6))
  p.turn('chest', -4 * dip + 4 * show - 3 * hug, 4 * stroke(.25))
  p.turn('head', -5 * dip + 7 * show - 6 * hug, -4 * stroke(.35) + 9 * glint, 9 * dip - 11 * show + 9 * hug)
  p.turn('jaw', -6 * show)
  motion.ears(p, 7 * dip - 9 * show + 14 * hug, 5 * dip + 4 * show + 12 * hug, 6 * dip - 12 * show + 16 * hug)
  motion.tail(p, i => 2.5 * rub * wave(t * 3.2, .3 + .1 * i) + 5 * hold(t, 1.4 + .06 * i, 1.7 + .06 * i, 2.1, 2.4) - 4 * hold(t, 2.2 + .05 * i, 2.5 + .05 * i, 2.75, 3.15),
   i => (1 + .8 * i) * (hug * wave(t * 1.6, .1 + .06 * i) + .5 * stroke(.4 + .08 * i)))
  lids(p, (1 - .45 * dip * (1 - show)) * (1 - max(hug, hold(t, 1.4, 1.48, 1.5, 1.6))))
  stand(p, hind)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 6 * k, 0, 2 * k)
  p.turn('chest', 6 * k)
  p.turn('head', 10 * k, 12 * k, 8 * k)
  p.turn('jaw', -14 * k)
  p.turn('rivet', 0, 10 * k)
  motion.ears(p, 20 * k, 16 * k, 28 * ring(t, 0, 3, 6))
  motion.tail(p, i => (i ? -7 : -5) * k + (2 + i) * 2 * ring(t, .04 * i, 4, 8) * (1 - smooth((u - .8) / .2)))
  lids(p, 1 - .9 * k)
  stand(p, hind)
 },
 death(p, u) {
  const t = u * long.death
  // It rocks back, sways once, tips softly onto its side and the brush comes down over it.
  const back = hold(t, 0, .3, .5, .95), sway = hold(t, .3, .6, .65, .95), fall = drop((t - .75) / .5), rest = smooth((t - 1.2) / .55)
  const thud = t > 1.25 ? bounce(t, 1.36, .12) : 0, limp = smooth((t - .1) / .45), curl = smooth((t - .9) / .6)
  p.turn('heart', 9 * back - 14 * fall, -2 * fall, -9 * sway + 84 * fall - 4 * thud)
  p.turn('chest', 5 * back - 9 * curl, 0, -4 * sway + 8 * rest)
  p.turn('head', 8 * back - 16 * curl, 6 * rest, -8 * sway + 12 * rest - 5 * thud)
  p.turn('jaw', -5 * back - 4 * rest)
  for (const s of sides) {
   p.turn('arm_' + side(s), -14 * limp + 10 * curl + (s > 0 ? -8 * rest : 0))
   p.turn('fore_' + side(s), -26 * limp + 12 * curl)
   p.turn('paw_' + side(s), -20 * limp)
   p.turn('leg_' + side(s), -7 * curl)
   p.turn('foot_' + side(s), -24 * curl)
  }
  motion.ears(p, 10 * back + 16 * rest, 6 * back + 8 * rest, 14 * back + 24 * rest)
  motion.tail(p, i => 6 * hold(t, .1 + .05 * i, .4 + .05 * i, .6, 1) - [4, 7, 9, 4, -4][i] * smooth((t - 1.05 - .08 * i) / .6), i => 5 * hold(t, .7 + .05 * i, 1 + .05 * i, 1.2, 1.7) + [5, 3, 1, 1, 2][i] * smooth((t - 1.1) / .5))
  lids(p, 1 - .5 * back - smooth((t - 1.2) / .35) * (1 - .5 * back))
  if (fall === 0) stand(p, hind)
  else for (const s of sides) p.turn('shin_' + side(s), s * 5)
  p.land(1, /^(?!rivet)/)
  // The rivet slips from the paws, lands on its side and rolls ahead until it runs out of speed.
  const slip = drop((t - .15) / .4), roll = 1 - (1 - max(0, min(1, (t - .5) / 1.3))) ** 2
  place(p, ['rivet'], {x: 5.5 * roll, y: 7.4 * (1 - slip) + 1.2 * bounce(t, .72, .14), z: -3.5 * slip, pitch: -90 * slip, roll: -120 * roll})
  // Keeps its turn in one direction while the body tips the other way.
  const {rotation} = p.pose.rivet
  if (rotation[2] < -90) rotation[2] += 360
 }
}
