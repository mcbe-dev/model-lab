import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death, puffs} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {trim, joint} from '../finish.mjs'
import {ramps, metal, noise, pick, rivet, stripe} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper, lava} = ramps

// Hide shield: enamel studded with copper bolts, like the bumps on a real rhino.
function rhinoShield(f) {
 const {x, y, W, H, side} = f
 if (side > 3 || W < 6) return metal(red, 3, f)
 if (y === H - 1) return pick(red, noise(x, y, f, 3) > .6 ? 2 : 1)
 const row = y - 2, column = x - 1 - (row % 6 === 3 ? 2 : 0)
 if (row >= 0 && row % 3 === 0 && y < H - 3 && x > 0 && x < W - 1) {
  if (column % 4 === 0) return copper[4]
  if (column % 4 === 1) return red[0]
 }
 return metal(red, 3, f)
}
// Forged billet: scale flakes near the clamp, white heat at the tip.
function rhinoBillet(f, heat) {
 const {x, y, W, H, side} = f, n = noise(x, y, f, side * 5 + 3)
 if (side === 4) return pick(lava, heat + 1.5 + n - (x % (W - 1) && y % (H - 1) ? 0 : 1))
 if (heat < 3 && n > .82) return lava[0]
 return pick(lava, heat + 1.3 * (1 - y / H) + (x === 0 ? .7 : 0) + (n - .5) * 1.2)
}
// Side eye: it looks forward and outward, so the glow wraps around the outer corner beside a dark pupil.
function rhinoEye(f, inner) {
 const {x, y, W, side} = f
 if (side > 3 || side === 3) return iron[1]
 const outer = side === 1 ? (inner > 0) === (x > 0) : x === (side ? 0 : 1)
 return outer ? lava[y ? 4 : 5] : iron[0]
}
// Funnel ear: sheet steel around a dark opening with a copper throat.
function rhinoEar(f) {
 const {x, y, W, H, side} = f
 if (side === 1) return x === 0 || x === W - 1 || y === H - 1 ? pick(steel, y ? 3 : 4) : y === 0 ? iron[0] : copper[y > 1 ? 3 : 1]
 if (side === 4) return x === 0 || x === W - 1 || y === 0 ? steel[4] : iron[0]
 return metal(steel, 2, f)
}
// Overlapping rib: a dark plate with a bright leading edge and copper bolts.
function rhinoRib(f) {
 const {x, y, W, H, side} = f
 if (side !== 0 && side !== 2) return metal(steel, 1, f)
 const near = side === 0 ? W - 1 - x : x
 if (near === 0) return pick(steel, 3 + (noise(x, y, f, 3) > .6 ? 1 : 0))
 if (near === 1 && y % 4 === 1 && y < H - 1) return copper[4]
 return metal(slate, 2, f)
}
// Striped skirt under a shield, held in a steel edge that keeps it clear of the dark leg.
function rhinoSkirt(f) {
 const {x, y, H, side} = f
 if (side > 3) return metal(steel, 1, f)
 return y === H - 1 ? pick(steel, 2 + (noise(x, y, f, 5) > .6 ? 1 : 0)) : stripe(x, y, {...f, H: H + 2})
}
// Rump shield split by the groove that the tail hangs in.
function rhinoRump(f) {
 const {x, W} = f, half = W / 2
 if (f.side !== 3) return metal(red, 2, f)
 if (Math.abs(x + .5 - half) < 1) return iron[x % 2]
 const left = x < half
 return rivet({...f, x: left ? x : x - half - 1, W: half - 1}, copper[4], red[0]) ?? metal(red, 3, {...f, x: left ? x : x - half - 1, W: half - 1})
}
// Muzzle plate with a nostril at each front corner.
function rhinoNose(f) {
 const {x, y, W, side} = f, off = Math.min(x, W - 1 - x)
 if (side === 1 && off === 1 && (y === 1 || y === 2)) return iron[y - 1]
 if (side === 1 && off === 1 && y === 3) return slate[5]
 return metal(slate, 3, f)
}
// Cast foot with three steel toes.
function rhinoHoof(f) {
 const {x, y, W, H, side} = f
 if (side === 1 && y > 0) return x === 1 || x === W - 2 ? iron[0] : pick(steel, y === 1 ? 4 : 3)
 if (side < 4 && side !== 3 && y === H - 1) return pick(steel, 2 + (noise(x, y, f, 3) > .5 ? 1 : 0))
 return metal(slate, 2, f)
}

export const styles = {trim, joint, rhinoShield, rhinoBillet, rhinoEye, rhinoEar, rhinoRib, rhinoSkirt, rhinoRump, rhinoNose, rhinoHoof}

export function model(creature) {
 const {bone, box} = creature('billet_rhino', {
  story: 'A rhinoceros that wears a hot steel billet for a horn. It paws the floor plates and snorts soot before it charges the scrap pile.',
  role: 'Creature', health: 80, collision: {width: 1.5, height: 1.8}, yaw: .62, pitch: .2
 })
 // Dark barrel with a narrow belly between the legs, under the high shoulder hump.
 bone('heart', 0, 17, 0, null)
 box('iron', 0, 19, -1.2, 14, 9, 13)
 box('slate', 0, 12.2, -.4, 7, 6, 12)
 box('trim', 0, 26, -3.8, 11, 4, 9)
 // The saddle and the ribs are loose plates that open with every breath.
 bone('saddle', 0, 23.5, 3)
 box('plate', 0, 23.9, 3.7, 13, 2, 6)
 for (const s of sides) {
  bone('rib_' + side(s), s * 6.6, 23, 3.4)
  box('rhinoRib', s * 7.1, 17.1, 3, 2, 11, 3, {roll: s * 3})
  box('rhinoRib', s * 6.7, 17.1, 5.4, 2, 10, 3, {roll: s * 3})
 }

 bone('hips', 0, 18, 7)
 box('iron', 0, 18.8, 11.4, 12, 9, 10)
 box('slate', 0, 12.7, 10.6, 7, 5, 9)
 box('trim', 0, 24.4, 10.8, 11, 3, 8)
 beam(box, 'guard', 0, [23.9, 14.4], [19.6, 18.2], 7, 2)
 box('rhinoRump', 0, 16.4, 17.2, 8, 7, 1)
 bone('tail_0', 0, 20.6, 18, 'hips')
 beam(box, 'iron', 0, [20.8, 17.8], [15.8, 19.6], 2, 2)
 bone('tail_1', 0, 16, 19.5, 'tail_0')
 beam(box, 'steel', 0, [16.4, 19.4], [12, 20], 1, 1)
 box('stripes', 0, 11, 20.1, 3, 3, 2)

 bone('neck', 0, 19, -7)
 box('iron', 0, 18.3, -10.4, 8, 9, 7)
 bone('collar', 0, 19, -10, 'neck')
 box('trim', 0, 23.6, -10.2, 11, 2, 3)
 for (const s of sides) box('guard', s * 4.16, 19, -10.8, 1, 6, 4, {roll: -s * 5})

 bone('head', 0, 19, -13, 'neck')
 box('iron', 0, 17.7, -17.4, 9, 7, 8)
 beam(box, 'guard', 0, [22.6, -13.6], [19.6, -21.6], 7, 1)
 box('slate', 0, 14.9, -25, 6, 6, 9)
 box('rhinoNose', 0, 15.3, -29.7, 8, 5, 4)
 box('slate', 0, 12.4, -31.2, 4, 3, 2)
 for (const s of sides) {
  box('guard', s * 4.8, 16.2, -16.4, 1, 6, 5)
  box('steel', s * 4.1, 18.2, -20.6, 2, 4, 3)
  box('red', s * 4.5, 20.8, -21.2, 3, 1, 5, {roll: -s * 8})
 }
 // Bolted clamp on the nose and the small second horn behind it.
 box('steel', 0, 18.4, -27.2, 7, 2, 6)
 for (const s of sides) box('steel', s * 2.6, 20.8, -27.2, 1, 4, 5)
 box('copper', 0, 21.2, -27.2, 8, 1, 1)
 box('ivory', 0, 22.2, -20.2, 2, 4, 2, {pitch: 12})
 bone('horn', 0, 19.5, -27.2, 'head')
 beam(box, 'rhinoBillet:1', 0, [19.6, -27.4], [23.6, -27.4], 4, 4)
 beam(box, 'rhinoBillet:3', 0, [23, -27.5], [27, -26.5], 3, 3)
 beam(box, 'rhinoBillet:5', 0, [26.6, -26.5], [29.6, -25.1], 2, 2)
 for (const s of sides) {
  bone('eye_' + side(s), s * 4.6, 18.4, -22.1, 'head')
  box('rhinoEye:' + s, s * 4.6, 18.4, -22.1, 2, 2, 2)
 }
 bone('jaw', 0, 13, -20, 'head')
 box('steel', 0, 11.4, -24.6, 5, 2, 9)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.2, 21.6, -14.6, 'head')
  box('rhinoEar', s * 4.2, 24.4, -14.6, 3, 6, 3, {roll: -s * 16})
 }
 for (const s of sides) {
  bone('steam_' + side(s), s * 2.6, 15.6, -31.6, 'head')
  box('steam', s * 2.6, 15.6, -31.6, 2, 2, 2)
 }
 for (const [i, x, y, z] of [[0, 6.6, 1, -.4], [1, 9.6, 1.8, -3.4], [2, 4.4, .9, -.6]]) {
  bone('ember_' + i + '_rake', x, y, z)
  box('gold', x, y, z, 1, 1, 1)
 }

 for (const s of sides) {
  // The studded shoulder and hip shields hang on their own hinges and follow the legs at half their swing.
  bone('shield_front_' + side(s), s * 7, 23, -4)
  box('rhinoShield', s * 8.4, 19, -4, 3, 11, 9, {roll: s * 7})
  box('rhinoSkirt', s * 8.7, 12.5, -4, 2, 3, 8)
  bone('shield_rear_' + side(s), s * 7, 23, 11, 'hips')
  box('rhinoShield', s * 8.4, 18.6, 11, 3, 11, 10, {roll: s * 7})
  box('rhinoSkirt', s * 8.7, 12.1, 11, 2, 3, 9)

  // Front leg: a column with a real knee.
  bone('leg_front_' + side(s), s * 6.4, 18, -4)
  beam(box, 'iron', s * 6.5, [16.5, -3.6], [7.5, -4.6], 5, 6)
  bone('shin_front_' + side(s), s * 6.5, 8.2, -4.5, 'leg_front_' + side(s))
  beam(box, 'slate', s * 6.5, [10.4, -4.7], [1.6, -3.9], 4, 4)
  box('joint', s * 8.4, 8.2, -4.5, 2, 3, 3)
  bone('foot_front_' + side(s), s * 6.5, 2.4, -4, 'shin_front_' + side(s))
  box('rhinoHoof', s * 6.5, 1.5, -4.6, 6, 3, 7)
  box('steel', s * 6.5, 1.3, -8, 2, 2, 2)

  // Rear leg: the hock and an upright cannon.
  bone('leg_rear_' + side(s), s * 6.4, 18, 10.4, 'hips')
  beam(box, 'iron', s * 6.5, [16.4, 9.8], [7.4, 12.6], 5, 6)
  bone('shin_rear_' + side(s), s * 6.5, 8, 12.5, 'leg_rear_' + side(s))
  beam(box, 'slate', s * 6.5, [10.4, 13.2], [1.6, 11.2], 4, 4)
  box('joint', s * 8.4, 8, 12.5, 2, 3, 3)
  bone('foot_rear_' + side(s), s * 6.5, 2.4, 11.2, 'shin_rear_' + side(s))
  box('rhinoHoof', s * 6.5, 1.5, 10.6, 6, 3, 7)
  box('steel', s * 6.5, 1.3, 7.2, 2, 2, 2)
 }
}

const legs = quadruped({beat: 'walk'})
const gait = {reach: 10, duty: .6, lift: 2.6, peel: 14, curl: 8, toe: 6}
const long = {idle: 4.5, walk: 1.1, paw: 3.2, death: 2.6}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'paw', length: long.paw, gesture: true}, hit, death(long.death)
 ],
 // Opens the loose plates: the ribs swing out at their lower edge and the saddle floats up.
 plates(p, open, sway = 0) {
  for (const s of sides) p.turn('rib_' + side(s), 0, 0, s * open + sway)
  p.move('saddle', 0, .12 * open)
 },
 tail(p, pitch, wag, lag = wag) {
  p.turn('tail_0', pitch, 0, wag)
  p.turn('tail_1', pitch * .6, 0, lag)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u), air = breath(2 * u)
  const look = through(u, [[0, 0], [.08, 0], [.2, 1], [.4, 1], [.55, -.7], [.74, -.7], [.88, 0], [1, 0]])
  p.move('heart', .45 * sway, -.55 + .45 * air)
  p.turn('heart', .5 * wave(2 * u, .1), 0, -1.1 * sway)
  p.turn('hips', -.6 * wave(2 * u, .15), -1.2 * sway, 1.4 * sway)
  motion.plates(p, 4.5 * breath(2 * u - .06))
  p.turn('neck', -2 + 1.6 * wave(2 * u, .2), 6 * look)
  p.turn('collar', 1.2 * wave(2 * u, .3), -2.5 * look)
  p.turn('head', -3 + 1.8 * wave(2 * u, .32) - 3 * Math.abs(look), 11 * look, 3 * look)
  p.turn('jaw', -5 * hold(t, 1.2, 1.35, 1.4, 1.6) - 5 * hold(t, 1.55, 1.7, 1.75, 2))
  // Each ear listens on its own: one swivels back to the noise, the other follows late and flicks.
  p.turn('ear_left', 4 * wave(u, .2), -26 * hold(t, .5, .75, 1.7, 2) + 14 * hold(t, 2.9, 3.05, 3.1, 3.3), -8 * hold(t, 2.9, 3.05, 3.1, 3.3))
  p.turn('ear_right', 4 * wave(u, .6), 28 * hold(t, 2.2, 2.45, 3.4, 3.8), 9 * hold(t, 1, 1.15, 1.2, 1.4) + 7 * hold(t, 1.4, 1.5, 1.55, 1.75))
  const flick = hold(t, .3, .5, 1.1, 1.5) + hold(t, 2.7, 2.9, 3.5, 3.9)
  motion.tail(p, 3 + 2 * wave(2 * u, .3), 5 * sway + 20 * flick * wave(t * 2.5), 5 * wave(u, .1) + 22 * flick * wave(t * 2.5, .2))
  blink(p, t, [.4, 2.2, 3.7])
  stand(p, legs)
 },
 walk(p, u) {
  p.move('heart', .6 * wave(u, .1), -.9 + .4 * wave(2 * u, .2))
  p.turn('heart', 1 * wave(2 * u, .3), 2 * wave(u, .05), 2.2 * wave(u, .1))
  p.turn('hips', -.8 * wave(2 * u, .4), -3.5 * wave(u, .05), -2.6 * wave(u, .02))
  motion.plates(p, 3 + 1.6 * wave(2 * u, .45), 2.2 * wave(u, .3))
  p.turn('neck', -3 + 2.2 * wave(2 * u, .35), -1.5 * wave(u, .1))
  p.turn('collar', 1.5 * wave(2 * u, .5), 0, -2 * wave(u, .25))
  level(p, 'head', -9 + 3 * wave(2 * u, .45), 2.5 * wave(u, .3), 1.5 * wave(u, .3))
  p.turn('jaw', -2 + 1.5 * wave(2 * u, .6))
  for (const s of sides) p.turn('ear_' + side(s), -8 + 7 * wave(2 * u, .6), 0, s * 3 * wave(2 * u, .75))
  motion.tail(p, 6 + 4 * wave(2 * u, .5), 11 * wave(u, .2), 13 * wave(u, .36))
  for (const {s, end, at} of legs) p.turn('shield_' + end + '_' + side(s), 9 * wave(u - at, -.06), 0, s * (1.2 + 1.2 * wave(u - at, .2)))
  walk(p, u, legs, gait)
 },
 paw(p, u) {
  const t = u * long.paw, low = hold(t, .1, .55, 1.95, 2.2), toss = hold(t, 1.98, 2.25, 2.4, 2.95)
  // Three strokes: the foot reaches forward through the air, then rakes back over the floor and throws sparks.
  const strokes = [.5, .95, 1.4], reach = through(t, [
   [0, 0], [.3, 0], [.6, -5], [.85, 4], [1.05, -5], [1.3, 4], [1.5, -5], [1.75, 4], [1.98, 0], [3.2, 0]])
  const raise = Math.max(...strokes.map(at => hold(t, at - .18, at - .03, at + .02, at + .16)), .6 * hold(t, 1.75, 1.85, 1.88, 1.98))
  const rake = Math.max(...strokes.map(at => hold(t, at + .1, at + .2, at + .3, at + .42)))
  const lean = hold(t, .05, .4, 1.8, 2.15)
  p.move('heart', -1.3 * lean, -.5 - .7 * low + .3 * toss, .8 * lean - 1.2 * toss - .5 * rake)
  p.turn('heart', -3.5 * low + 4 * toss, 1.5 * lean, 2.2 * lean)
  p.turn('hips', 2.5 * low - 3 * toss, 0, -1.6 * lean)
  motion.plates(p, 3 * low + 4 * rake + 7 * ring(t, 2.2, 2, 4))
  p.turn('neck', -11 * low - 2 * rake + 13 * toss, 3 * lean)
  p.turn('collar', 4 * low - 5 * toss)
  p.turn('head', -9 * low + 2 * rake + 17 * toss + 3 * ring(t, 2.45, 2, 4), 4 * lean, 3 * lean - 5 * hold(t, 2.15, 2.35, 2.5, 2.9))
  p.turn('jaw', -9 * hold(t, 1.75, 1.9, 2, 2.15) - 12 * toss)
  for (const s of sides) p.turn('ear_' + side(s), 8 * low - 14 * toss + 4 * rake, s * 10 * low, -s * 5 * low + s * 9 * ring(t, 2.25, 2.5, 4))
  motion.tail(p, 4 - 10 * low - 12 * toss, 12 * lean * wave(t * 1.1), 16 * lean * wave(t * 1.1, .15) + 14 * ring(t, 2.3, 1.8, 3))
  lids(p, 1 - .4 * low * (1 - toss))
  p.turn('shield_front_left', -1.6 * reach - 6 * raise)
  sides.forEach(s => {
   const snort = hold(t, 1.62, 1.75, 1.95, 2.15), out = smooth((t - 1.62) / .5)
   p.move('steam_' + side(s), s * 2.5 * out, -1 * out, -4 * out)
   p.grow('steam_' + side(s), .01 + .99 * snort)
  })
  // Three spark emitters behind the heel, each a tick after the last, for every stroke.
  for (const i of [0, 1, 2]) {
   const spray = Math.max(...strokes.map(at => hold(t, at + .06 + .05 * i, at + .12 + .05 * i, at + .3, at + .42)))
   p.move(`ember_${i}_rake`, 0, 0, reach)
   p.grow(`ember_${i}_rake`, .01 + .99 * spray)
  }
  for (const leg of legs) place(p, leg.chain, {bend: leg.bend, ...leg.end === 'front' && leg.s > 0 && {z: reach, y: 2.8 * raise, pitch: -16 * raise + 5 * rake}})
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.5 - 1.2 * k, 1.6 * k)
  p.turn('heart', 4 * k, 0, 3 * k)
  p.turn('hips', -5 * k)
  motion.plates(p, 7 * k)
  p.turn('neck', 6 * k, 6 * k)
  p.turn('collar', -4 * k)
  p.turn('head', 10 * k, 9 * k, 7 * k)
  p.turn('jaw', -14 * k)
  for (const s of sides) p.turn('ear_' + side(s), -5 * k, 0, -s * 15 * k)
  motion.tail(p, -14 * k, 22 * ring(t, 0, 4, 7), 24 * ring(t, .05, 4, 7))
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The forelegs buckle and the chin reaches the floor. The hips stand a moment longer, then they sink as well.
  const stagger = hold(t, 0, .2, .3, .6), front = drop((t - .3) / .6), rear = drop((t - 1.05) / .5)
  const fold = smooth((t - .26) / .64), knock = bounce(t, .95, .12), thud = bounce(t, 1.62, .14)
  p.move('heart', -.9 * stagger, -.5 - .4 * stagger)
  p.turn('heart', -13 * front * (1 - rear) + 1.5 * knock, 0, 3.5 * stagger - 1.2 * rear)
  p.turn('hips', 12 * front * (1 - rear) + 2 * thud, 0, -3 * stagger + 2.5 * hold(t, .95, 1.15, 1.25, 1.55))
  p.turn('neck', 6 * stagger - 1 * front - 3 * rear + 2 * knock)
  // The shoulders push the loose collar up as the forelegs slide out.
  p.move('collar', 0, 1.6 * front, -.8 * front)
  p.turn('collar', -4 * knock + 3 * front - 3 * thud)
  p.turn('head', 9 * stagger + 4 * front * (1 - rear) + 2 * rear + 3 * thud, 0, 4 * rear)
  p.turn('jaw', -7 * hold(t, .1, .3, .6, .85))
  for (const s of sides) {
   p.turn('ear_' + side(s), 10 * front - 24 * smooth((t - 1.6) / .5), 0, -s * 16 * smooth((t - (s > 0 ? 1.6 : 1.75)) / .5) + s * 8 * ring(t, .85, 2.5, 4))
   p.turn('shield_front_' + side(s), 5 * front, 0, s * (4 * front + 5 * knock + 4 * thud))
   p.turn('shield_rear_' + side(s), -3 * rear, 0, s * (4 * rear + 6 * thud))
  }
  motion.plates(p, 6 * knock + 8 * thud + 2 * rear)
  motion.tail(p, -8 * front * (1 - rear) + 14 * smooth((t - 1.55) / .45), 8 * ring(t, .4, 1.4, 1.5), 12 * ring(t, .5, 1.4, 1.5))
  lids(p, 1 - .5 * stagger - smooth((t - 1.65) / .4) * (1 - .5 * stagger))
  const slump = () => legs.forEach(({s, end, chain, bend}) => end === 'front'
   ? place(p, chain, {bend, x: s * 2 * fold, z: -10 * fold, pitch: 14 * hold(t, .3, .5, .6, 1)})
   : place(p, chain, {bend, x: s * .6 * rear, z: 17.5 * rear, pitch: -71 * rear}))
  p.land(front, /heart|hips|head|jaw/)
  slump()
  p.land(rear, /heart|hips|leg|shin/)
  slump()
 }
}
