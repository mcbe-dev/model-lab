import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, ring, hit, death, puffs, embers} from '../curves.mjs'
import {blink, lids, through} from '../poses.mjs'
import {ramps, noise, pick} from '../brushes.mjs'
import {trim, joint, lens} from '../finish.mjs'
import {side} from '../../_build/sides.mjs'

const {abs, atan2, hypot, min, round, floor, PI} = Math
const {iron, steel, red, ivory, copper, lava} = ramps

// Wing plates seen from above as [distance from the body, width, front z, back z]. The first plates belong to the
// inner panel and the rest to the hinged outer panel. One drawing runs over all plates of a wing.
const wings = [
 {plates: [[4, 5, -4, 3], [9, 5, -5, 5], [14, 6, -7, 6], [20, 5, -8, 6], [25, 3, -9, 3]], spot: [20, -1], rings: [1.4, 2.6, 3.7, 4.7], root: [2, -1], veins: [-6, 9, 22], arc: 10.5},
 {plates: [[4, 5, 4, 13], [9, 6, 5, 18], [15, 4, 6, 17], [19, 3, 8, 14]], spot: [14.5, 11.5], rings: [1.1, 2.3, 3.2, 4.2], root: [2, 4], veins: [20, 42, 64], arc: 6}
]
const outside = (plates, a, z) => a > 4 && !plates.some(([at, w, front, back]) => a > at && a < at + w && z < back && (z > front || front < 0))
function rimOf(plates, a, z) {
 let least = 9
 for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (outside(plates, a + i, z + j)) least = min(least, hypot(i, j))
 return least
}
// Enamel wing: an ember eye spot in a dark and an ivory ring, veins from the root and a scalloped ivory edge
// with a glowing bead in every scallop.
function emberWing(f, part, left, front) {
 const {plates, spot, rings, root, veins, arc} = wings[part], {x, y, H, side: face} = f
 if (face < 4) return pick(face === 1 ? red : ivory, 1 + (x + y) % 2)
 const a = abs(left + x + .5), z = front + (face === 4 ? H - y : y + 1) - .5, under = face === 5 ? 1 : 0
 const n = noise(a, z + 20, {W: 9, H: 7}, 3 + part), edge = rimOf(plates, a, z)
 if (edge < 1.1) return (floor(a) + floor(z + 40)) % 5 ? pick(ivory, 4 - under - (n < .3 ? 1 : 0)) : red[2]
 const eye = hypot(a - spot[0], z - spot[1]), ring = rings.findIndex(r => eye < r)
 if (ring >= 0) return [lava[5], lava[n > .5 ? 3 : 2], iron[n > .6 ? 1 : 0], pick(ivory, 4 - under - (n < .25 ? 1 : 0))][ring]
 if (edge < 2.1) return red[1]
 const r = hypot(a - root[0], z - root[1]), way = atan2(z - root[1], a - root[0]) * 180 / PI
 if (r < arc - 3) return pick(iron, 2 + (n > .7 ? 1 : 0))
 if (abs(r - arc) < .5) return pick(copper, 3 - under + (n > .7 ? 1 : 0))
 if (veins.some(v => abs(way - v) * PI / 180 * r < .5)) return red[1]
 return pick(red, 3 - under + (n > .76 ? 1 : n < .22 ? -1 : 0) + (r > arc ? .6 : -1))
}
// Bristle ruff: strands that fan out from the middle and end in dark, uneven tips.
function mothRuff(f) {
 const {x, y, W, H, side: face} = f, u = x + .5 - W / 2, v = y + .5 - H / 2
 if (face === 1 || face === 3) {
  const strand = floor(atan2(v, u) * 14 / PI), n = noise(strand * 2, 3, {W: 5, H: 5}, 2), far = hypot(u, v)
  return pick(ivory, 1.6 + min(2.4, far * .5) + (n > .6 ? .8 : n < .3 ? -1.1 : 0))
 }
 const strand = noise(x * 2, floor((y + x % 2) / 2), {W: 5, H: 5}, face)
 return pick(ivory, (face === 4 ? 4 : face === 5 ? 2 : 3.6 - 1.6 * y / H) + (strand > .66 ? .8 : strand < .3 ? -1.2 : 0))
}
// Comb antenna: a dark shaft with ivory teeth on both sides.
function mothComb(f) {
 const {x, y, W, side: face} = f
 if (face !== 1 && face !== 3) return pick(ivory, 2 + (x + y) % 2)
 if (abs(x + .5 - W / 2) < 1) return iron[(y >> 1) % 2 ? 2 : 1]
 return y % 2 ? iron[1] : pick(ivory, 4 - (abs(x + .5 - W / 2) > 2 ? 1 : 0))
}

const mothPin = f => joint({...f, side: 0})

export const styles = {trim, lens, emberWing, mothRuff, mothComb, mothPin}

export function model(creature) {
 const {bone, box} = creature('ember_moth', {
  story: 'It found the foundry by its glow and never left. The eye spots on its wings are hot enough to read by, and every beat shakes loose a few sparks.',
  role: 'Creature', health: 12, collision: {width: 1.2, height: 1.9}, yaw: .55, pitch: .4
 })
 const plate = (s, part, i, y) => {
  const [at, w, front, back] = wings[part].plates[i], left = s > 0 ? at : -at - w
  box('emberWing:' + [part, left, front].join(':'), s * (at + w / 2), y, (front + back) / 2, w, 1, back - front)
 }
 // Thorax: an iron engine block under an enamel shield, with a copper hinge rail for each pair of wings.
 bone('heart', 0, 23, 0, null)
 box('iron', 0, 22.6, -.4, 7, 6, 8)
 box('trim', 0, 26.2, -.2, 6, 2, 7)
 box('slate', 0, 19.2, -.6, 5, 1, 6)
 for (const s of sides) box('copper', s * 3.7, 23.35, .4, 1, 3, 8)

 // The ruff is a wire brush of ivory bristles.
 bone('ruff', 0, 23, -4)
 box('mothRuff', 0, 22.8, -5.1, 12, 7, 2)
 box('mothRuff', 0, 22.8, -5.7, 7, 12, 2)
 box('mothRuff', 0, 22.8, -5.9, 10, 10, 3)

 bone('head', 0, 23.4, -7)
 box('iron', 0, 23.6, -10, 7, 6, 5)
 box('guard', 0, 26.8, -10.4, 8, 1, 5)
 box('slate', 0, 21.95, -13.2, 3, 2, 2)
 for (const s of sides) box('mothRuff', s * 3.4, 21.6, -10.6, 2, 3, 3)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.2, 24.4, -12.6, 'head')
  box('lens', s * 2.2, 24.4, -12.4, 2, 2, 1)
 }
 // The tongue is a copper spring that rolls up under the chin.
 bone('coil', 0, 20.8, -12.6, 'head')
 box('copper', 0, 19.7, -13, 1, 3, 3)
 for (const s of sides) {
  bone('antenna_' + side(s), s * 2.6, 27.4, -9.6, 'head')
  box('mothComb', s * 4, 30.9, -10, 5, 7, 1, {roll: -s * 22, pivot: [s * 2.6, 27.4, -9.6]})
  bone('feeler_' + side(s), s * 5.2, 34, -10, 'antenna_' + side(s))
  box('mothComb', s * 7, 35.8, -10.3, 3, 5, 1, {roll: -s * 48, pivot: [s * 5.2, 34, -10]})
 }

 // The abdomen is a string of lamps between enamel rings.
 bone('abdomen_0', 0, 22.6, 3.6)
 box('lamp', 0, 22.6, 4.6, 5, 5, 3)
 box('trim', 0, 22.5, 7, 7, 6, 2)
 bone('abdomen_1', 0, 22.2, 8, 'abdomen_0')
 box('lamp', 0, 22.2, 8.8, 4, 4, 3)
 box('trim', 0, 22, 11, 6, 5, 2)
 bone('abdomen_2', 0, 21.8, 12, 'abdomen_1')
 box('lamp', 0, 21.8, 12.8, 3, 3, 3)
 box('copper', 0, 21.6, 14.9, 4, 4, 2)
 box('lamp', 0, 21.4, 16.6, 2, 2, 2)

 for (const s of sides) {
  bone('forewing_' + side(s), s * 4, 24, -1)
  for (const i of [0, 1]) plate(s, 0, i, 24)
  box('steel', s * 9, 24.1, -4.6, 11, 2, 2, {yaw: s * 14})
  box('mothPin', s * 14.2, 24, -5.9, 3, 3, 3, {yaw: s * 14})
  box('copper', s * 14, 24, -.2, 1, 2, 7)
  bone('foretip_' + side(s), s * 14, 24, -2, 'forewing_' + side(s))
  for (const i of [2, 3, 4]) plate(s, 0, i, 24)
  box('blade', s * 21.6, 24.2, -7.7, 14, 2, 2, {yaw: s * 14})
  bone('hindwing_' + side(s), s * 4, 22.8, 6)
  plate(s, 1, 0, 22.8)
  box('steel', s * 6.6, 22.6, 4.2, 6, 2, 1)
  box('copper', s * 9, 22.8, 9.4, 1, 2, 8)
  bone('hindtip_' + side(s), s * 9, 22.8, 9, 'hindwing_' + side(s))
  for (const i of [1, 2, 3]) plate(s, 1, i, 22.8)
 }
 for (const s of sides) for (let i = 0; i < 3; i++) {
  const z = -2.6 + 2.4 * i, reach = 1.6 * (1 - i)
  bone('leg_' + i + '_' + side(s), s * 2.4, 19.4, z)
  box('steel', s * 3.4, 17.6, z - reach / 2, 1, 4, 1, {pitch: 24 * (1 - i), roll: s * 28})
  bone('shin_' + i + '_' + side(s), s * 4.3, 15.9, z - reach, 'leg_' + i + '_' + side(s))
  box('iron', s * 4, 14.2, z - reach + .7, 1, 4, 1, {pitch: -22, roll: -s * 10})
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 18, 0)
  box('lava', 0, 18, 0, 2, 2, 2)
 }
}

const long = {idle: 4, fly: 2, dust: 2.8, death: 2.6}
const segments = [0, 1, 2].map(i => 'abdomen_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'fly', length: long.fly, loop: true, travel: true},
  {key: 'dust', length: long.dust, gesture: true}, hit, death(long.death)
 ],
 // Raises the wings by their roll angles. The twist tilts the leading edges, the sweep swings the wings to the rear.
 wings(p, fore, hind, foretip = 0, hindtip = 0, twist = 0, sweep = 0) {
  for (const s of sides) {
   p.turn('forewing_' + side(s), -twist, -s * sweep, s * fore)
   p.turn('foretip_' + side(s), 0, 0, s * foretip)
   p.turn('hindwing_' + side(s), -twist * .5, -s * sweep, s * hind)
   p.turn('hindtip_' + side(s), 0, 0, s * hindtip)
  }
 },
 // One wing beat after the other. The forewings lead, the hindwings follow and the hinged panels lag behind both.
 beat(p, u, cycles, reach, base = 18, twist = 14, power = 1) {
  const at = delay => power * reach * wave(u, delay, cycles)
  motion.wings(p, base + at(0), base - 13 + .72 * at(.06), .42 * at(.2), .4 * at(.26), twist + .3 * at(.25))
 },
 // The combs bend back or forward from the root and curl at the tips.
 antennae(p, pitch, curl, spread = 0) {
  for (const s of sides) {
   p.turn('antenna_' + side(s), pitch, 0, -s * spread)
   p.turn('feeler_' + side(s), curl, 0, -s * spread * 1.4)
  }
 },
 legs(p, bend) {
  for (const s of sides) for (let i = 0; i < 3; i++) {
   const [swing, spread, knee] = bend(i, s)
   p.turn('leg_' + i + '_' + side(s), swing, 0, s * spread)
   p.turn('shin_' + i + '_' + side(s), knee, 0, -s * spread * .5)
  }
 },
 // Sparks that fall from the two wings and the tail.
 sparks(p, u, cycles, strength, reach = 11) {
  puffs(p, embers, u, {cycles, strength, travel: [0, -13, 7]})
  embers.forEach((name, i) => p.move(name, [-reach, reach, 0][i], 3, [0, 1, 9][i]))
 },
 idle(p, u) {
  const t = u * long.idle, beats = 6, sip = hold(u, .7, .76, .84, .92)
  p.move('heart', 1.6 * wave(u, .1), -1.3 * wave(u, .05, beats) + 1.1 * wave(u, .3, 2), .8 * wave(u, .4))
  p.turn('heart', 2 + 1.6 * wave(u, .2, beats), 3 * wave(u, .2), -4 * wave(u, .3))
  motion.beat(p, u, beats, 24)
  p.turn('ruff', 1.5 * wave(u, .3, beats))
  p.turn('head', -3 * sip + 1.8 * wave(u, .35, beats) + 3 * wave(u, .1),
   through(u, [[0, 0], [.08, 0], [.17, 15], [.36, 15], [.47, -14], [.64, -14], [.74, 0], [1, 0]]),
   through(u, [[0, 0], [.1, 0], [.2, -6], [.36, -6], [.48, 7], [.62, 7], [.76, 0], [1, 0]]))
  for (const s of sides) {
   const flick = 16 * hold(u, .5 + .03 * s, .53 + .03 * s, .54 + .03 * s, .64 + .03 * s)
   p.turn('antenna_' + side(s), 5 * wave(u, .4, beats) + 6 * wave(u, .15 + .05 * s) - flick, 0, -s * 3 * wave(u, .3, 2))
   p.turn('feeler_' + side(s), 7 * wave(u, .52, beats) + 8 * wave(u, .25 + .05 * s) - flick, 0, -s * 5 * wave(u, .4, 2))
  }
  p.turn('coil', 42 * sip + 4 * wave(u, .5, beats))
  segments.forEach((name, i) => p.turn(name, 2 + (2 + i) * wave(u, .3 + .1 * i, beats) + 2 * wave(u, .1 * i, 2), 5 * wave(u, .35 + .1 * i)))
  motion.legs(p, (i, s) => [5 * wave(u, .35 + .05 * i, beats) - 4 * wave(u, .2 + .1 * i + .06 * s), 2 * wave(u, .1 * i, 2), -5 - 7 * wave(u, .5 + .06 * i, beats)])
  motion.sparks(p, u, 2, .75)
  blink(p, t, [.55, 1.75, 2.95, 3.2])
 },
 fly(p, u) {
  const beats = 4
  p.move('heart', 1.4 * wave(u), -2 * wave(u, .05, beats), .6 * wave(u, .2, beats))
  p.turn('heart', -13 + 3 * wave(u, .22, beats), -3 * wave(u, .1), -6 * wave(u, .18))
  motion.beat(p, u, beats, 33, 20, 16)
  p.turn('ruff', -2 + 2 * wave(u, .35, beats))
  p.turn('head', 9 - 2.6 * wave(u, .3, beats), 3 * wave(u, .15), 4 * wave(u, .22))
  motion.antennae(p, 16 + 7 * wave(u, .42, beats), 14 + 10 * wave(u, .56, beats), 2 * wave(u, .3))
  p.turn('coil', -8 + 6 * wave(u, .5, beats))
  segments.forEach((name, i) => p.turn(name, -4 + (3 + i) * wave(u, .32 + .11 * i, beats), 5 * wave(u, .3 + .1 * i)))
  motion.legs(p, (i, s) => [-22 + 5 * wave(u, .4 + .05 * i + .04 * s, beats), 0, -26 + 8 * wave(u, .52 + .06 * i, beats)])
  motion.sparks(p, u, 2, 1)
  blink(p, u * long.fly, [1.2])
 },
 dust(p, u) {
  // Draws the wings up, throws them open in a bow so that all four eye spots face the front, and shivers.
  const t = u * long.dust, up = hold(t, 0, .45, .5, .72), open = hold(t, .5, .8, 2, 2.6)
  const shiver = hold(t, .95, 1.1, 1.75, 2.05), shake = shiver * wave(t, 0, 5), late = shiver * wave(t, .12, 5)
  const calm = 1 - hold(t, 0, .4, 2.05, 2.7)
  const settle = 8 * ring(t, .78, 2.2, 4) * hold(t, .78, .8, 1.3, 1.6)
  p.move('heart', .5 * shake, -1.3 * calm * wave(u, .05, 4) - 2 * up + 2.6 * open, 1.5 * up - 1.6 * open)
  p.turn('heart', 12 * up - 27 * open - .3 * settle, 0, 1.2 * late)
  const at = delay => 24 * calm * wave(u, delay, 4)
  motion.wings(p, 18 + 34 * up - 4 * open + at(0) + 5 * shake + settle, 5 + 26 * up - 9 * open + .72 * at(.06) + 5 * late + .8 * settle,
   14 * up + .42 * at(.2) - 5 * late - settle, 10 * up + .4 * at(.26) - 5 * shake - settle, 14 + 16 * open + .3 * at(.25), -5 * open)
  p.turn('ruff', 5 * up - 3 * open)
  p.turn('head', -8 * up + 19 * open, 0, 3 * late)
  motion.antennae(p, -14 * up + 12 * open + 4 * late, -18 * up + 14 * open + 7 * shake, -3 * up + 5 * open)
  p.turn('coil', 26 * hold(t, .7, 1, 1.9, 2.4) + 5 * late)
  segments.forEach((name, i) => p.turn(name, 9 * up - 7 * hold(t, .55 + .06 * i, .9 + .06 * i, 2.05, 2.7), 3.5 * shiver * wave(t, .15 * i, 5)))
  motion.legs(p, i => [10 * up - 6 * open + 4 * shiver * wave(t, .1 * i, 5), 12 * open, -20 * up + 8 * open])
  motion.sparks(p, u, 4, 1.5 * hold(t, .8, 1, 2.2, 2.7), 14)
  lids(p, 1 - .75 * up - .35 * shiver)
 },
 hit(p, u) {
  const t = u * hit.length, k = hold(t, 0, .1, .1, .3), late = hold(t, .05, .15, .16, .4)
  p.turn('heart', 16 * k, 8 * k, 20 * k)
  p.move('heart', -1.5 * k, 1.4 * k - 1.2 * late, 3.4 * k)
  motion.wings(p, 18 * (1 - k) + 44 * k, 5 * (1 - k) + 30 * k, -14 * k + 12 * late, -10 * k + 10 * late, 14)
  p.turn('head', -10 * k, -8 * k, -8 * k)
  motion.antennae(p, -22 * k, -26 * late, 6 * k)
  p.turn('coil', 34 * late)
  segments.forEach((name, i) => p.turn(name, 9 * (i ? late : k), -5 * late))
  motion.legs(p, (i, s) => [18 * late * (1 - i) - 8 * k, 14 * k, 20 * late])
  lids(p, 1 - hold(t, -.05, .02, .16, .32))
 },
 death(p, u) {
  // The beat stutters and dies, the moth spins down, its wings catch the air once more and sink to the floor late.
  const t = u * long.death, gasp = hold(t, 0, .2, .3, .6), fall = drop((t - .25) / .95), down = smooth((t - 1.15) / .3)
  const power = 1 - smooth((t - .1) / 1.05), knock = ring(t, 1.2, 3, 6)
  const fold = smooth((t - 1.3) / .55), hind = smooth((t - 1.2) / .5), last = hold(t, 1.95, 2.08, 2.1, 2.35)
  p.turn('heart', 14 * gasp - 16 * hold(t, .35, .8, .95, 1.25) + 7 * down + 5 * knock, 335 * smooth((t - .15) / 1.3), 13 * hold(t, .2, .6, .9, 1.25))
  const flap = delay => power * 26 * wave(t, delay, 2.2)
  const air = 24 * hold(t, .45, .95, 1.15, 1.35)
  motion.wings(p, 18 + flap(0) + air - 29 * fold + 3 * last, 5 + .72 * flap(.06) + air * .8 - 16 * hind,
   .42 * flap(.2) + air * .5 - 5 * smooth((t - 1.5) / .45) + 4 * last, .4 * flap(.26) + air * .4 - 3 * smooth((t - 1.4) / .4), 14 * (1 - fold), 10 * fold)
  p.turn('ruff', 3 * down)
  p.turn('head', 10 * gasp - 8 * down - 6 * smooth((t - 1.5) / .4) + 5 * last, 5 * smooth((t - 1.5) / .4), 7 * smooth((t - 1.45) / .4))
  const droop = smooth((t - 1.4) / .6)
  motion.antennae(p, -14 * gasp + 14 * (fall - down) - 34 * droop + 6 * knock, -12 * gasp + 16 * (fall - down) - 38 * smooth((t - 1.55) / .6) - 9 * last, 8 * droop)
  p.turn('coil', 30 * droop)
  segments.forEach((name, i) => p.turn(name, -8 * hold(t, .4, .8, .95, 1.25) + 2 * smooth((t - 1.3 - .1 * i) / .3) + 5 * ring(t, 1.25 + .08 * i, 3, 6), 5 * smooth((t - 1.4 - .1 * i) / .4)))
  motion.legs(p, (i, s) => [-10 * gasp + 26 * down * (1 - i), 62 * down, 14 * gasp - 12 * down])
  motion.sparks(p, u, 3, 1 - fall)
  lids(p, 1 - .6 * gasp - (1 - .6 * gasp) * smooth((t - 1.35) / .35))
  p.land(fall)
 }
}
