import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, ring, hit, death, puffs, embers} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {strap, trim, joint, lens, nose, paw} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper} = ramps
const {min, max, abs} = Math

// Flexible hose between two barrel segments: dark pleats that run around the spine.
function clinkerPleat(f) {
 const {x, y, side} = f, along = side > 3 ? y : x
 return along % 2 ? iron[noise(x, y, f, side) > .6 ? 1 : 0] : metal(slate, 1, f)
}
// Ash grate on the flank: an enamel frame with bolted corners around two glowing slots and the bar between them.
function clinkerGrate(f) {
 const {x, y, W, H, side} = f
 if (side !== 0 && side !== 2) return metal(red, 3, f)
 if (rim(f) === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? steel[3] : metal(red, 3, f)
 if (y % 2 === 0) return iron[x % 2 ? 1 : 0]
 return molten(f, 2 + 2.6 * y / H - .5 * abs(x + .5 - W / 2))
}
// Shovel blade: worn steel with toe grooves and a bright digging edge.
function clinkerShovel(f) {
 const {x, y, W, H, side} = f
 if (side === 4 && y === 0 || side === 1) return x % 2 ? iron[1] : ivory[4 - (noise(x, y, f, 3) > .6 ? 1 : 0)]
 if (side === 4 && x % 2 && y < H - 1) return steel[1]
 return metal(steel, 3, f)
}
// Chain link: a steel ring around a dark eye on its two broad faces.
function clinkerLink(f) {
 const {x, y, W, H} = f
 if (rim(f) > 0) return iron[(x + y) % 2]
 return metal(W < 2 || H < 2 ? slate : steel, 2, f)
}
// Ear enamel: one bolt at the hinge, an ivory lip along the bottom.
function clinkerEar(f) {
 const {x, y, W, H, side} = f
 if (side < 4 && y === H - 1) return pick(ivory, 3 + (noise(x, y, f, side) > .6 ? 1 : 0))
 return metal(red, 3, {...f, H: H - 1})
}
// Small enamel plate with one bright bolt in each corner. `lip` 1 adds an ivory lower edge.
function clinkerPlate(f, lip) {
 const {x, y, W, H, side} = f, tall = lip && side < 4 ? H - 1 : H
 if (y >= tall) return pick(ivory, 2 + (noise(x, y, f, side) > .6 ? 1 : 0))
 const dx = min(x, W - 1 - x), dy = min(y, tall - 1 - y)
 if (side !== 5 && W > 3 && tall > 3 && dy === 1) {
  if (dx === 1) return steel[W > 5 ? 4 : 3]
  if (dx === 2 && W > 7) return red[1]
 }
 return metal(red, 3, {...f, H: tall})
}
// Dark flange of the outer segments with a bolt on every third pixel.
function clinkerFlange(f) {
 const {x, y, W, H, side} = f, along = W >= H ? x : y
 return side !== 5 && along % 3 === 1 ? steel[4] : metal(slate, 2, f)
}
// Tan brow points of the breed, in dull copper so that they stay apart from the eyes.
const clinkerBrow = f => metal(copper, 1, f)
// Copper cap with a seam under its rim.
const clinkerCopper = f => f.side < 4 && f.H > 2 && f.y === 1 ? copper[1] : metal(copper, 3, f)

export const styles = {strap, trim, joint, lens, nose, paw, clinkerPleat, clinkerFlange, clinkerPlate, clinkerGrate, clinkerShovel, clinkerLink, clinkerEar, clinkerCopper, clinkerBrow}

const ash = ['smoke_0', 'smoke_1']

export function model(creature) {
 const {bone, box} = creature('clinker_dachshund', {
  story: 'A long low dog that noses through the ash pit for clinker. Its enamel ears drag in the cinders and its tail lamp shows where it has been digging.',
  role: 'Creature', health: 20, collision: {width: .8, height: .9}, yaw: .75, pitch: .24
 })
 // One boiler barrel in three segments. Bolted flanges end each segment and a pleated hose joins them, so the spine bends.
 const barrel = (z, d) => {
  box('iron', 0, 6.8, z, 7, 5, d)
  box('slate', 0, 6.6, z + .2, 5, 7, d - 1)
 }
 const flange = (paint, z, inward) => {
  box(paint, 0, 6.8, z, 8, 6, 1)
  box(paint, 0, 6.8, z + inward, 6, 8, 1)
 }
 bone('heart', 0, 7, -5, null)
 barrel(-6.5, 5)
 box('clinkerPlate:1', 0, 10.2, -6.65, 6, 2, 4)
 box('clinkerPlate', 0, 7.2, -9.2, 6, 5, 1)
 flange('clinkerFlange', -3.5, -.3)
 box('clinkerPleat', 0, 6.8, -2.5, 5, 5, 3)

 bone('waist', 0, 7, -2.5)
 flange('strap', -1.5, .3)
 barrel(2, 6)
 box('clinkerPlate:1', 0, 10.2, 2, 6, 2, 4)
 for (const s of sides) box('clinkerGrate', s * 3.7, 7.1, 2, 1, 5, 5)
 flange('strap', 5.5, -.3)
 box('clinkerPleat', 0, 6.8, 6.5, 5, 5, 3)

 bone('hips', 0, 7, 6.5, 'waist')
 flange('clinkerFlange', 7.5, .3)
 barrel(10.5, 5)
 box('clinkerPlate:1', 0, 10.2, 10.35, 6, 2, 4)
 box('clinkerPlate', 0, 7.2, 13.2, 5, 5, 1)
 box('stripes', 0, 4.4, 13.5, 7, 2, 1)

 // The tail is a chain that arcs up from the rump and carries the pit lamp.
 const links = [[9.8, 13.4], [11.2, 16], [13.2, 18.2], [15.7, 19.8], [16.9, 22.4]]
 for (let i = 0; i < 4; i++) {
  bone('tail_' + i, 0, ...links[i], i ? 'tail_' + (i - 1) : 'hips')
  beam(box, 'clinkerLink', 0, links[i], links[i + 1], i % 2 ? 1 : 3, i % 2 ? 3 : 1, 1)
 }
 bone('lamp', 0, 16.9, 22.4, 'tail_3')
 box('steel', 0, 16.1, 22.4, 2, 2, 1)
 box('clinkerCopper', 0, 14.7, 22.4, 4, 1, 4)
 box('lamp', 0, 12.8, 22.4, 3, 3, 3)
 box('iron', 0, 11.1, 22.4, 2, 1, 2)

 bone('neck', 0, 8.5, -8)
 beam(box, 'iron', 0, [8, -7.6], [14, -12], 4, 5)
 beam(box, 'clinkerCopper', 0, [11, -9.9], [11.8, -10.5], 5, 6)
 bone('tag', 0, 9.6, -12.6, 'neck')
 box('ivory', 0, 8.6, -12.8, 2, 2, 1)
 bone('head', 0, 14, -12, 'neck')
 box('iron', 0, 15.5, -13, 7, 6, 6)
 box('clinkerPlate:1', 0, 18.4, -13, 6, 2, 5)
 box('slate', 0, 13.7, -17, 5, 4, 3)
 box('slate', 0, 13.9, -20.4, 4, 3, 6)
 box('steel', 0, 15.5, -19.6, 2, 1, 6)
 box('nose', 0, 15, -23.6, 3, 2, 1)
 for (const s of sides) box('clinkerBrow', s * 2.4, 18.5, -15.8, 3, 1, 2, {roll: -s * 14})
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.3, 17, -16, 'head')
  box('lens', s * 2.3, 17, -15.9, 1, 2, 1)
 }
 bone('jaw', 0, 12.2, -15.5, 'head')
 box('steel', 0, 11.7, -19.3, 3, 1, 7)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.6, 17.6, -12.4, 'head')
  box('steel', s * 3.7, 17.2, -12.4, 1, 2, 3)
  box('red', s * 4.2, 14.8, -12.4, 1, 5, 4, {roll: s * 8, pivot: [s * 3.6, 17.6, -12.4]})
  bone('eartip_' + side(s), s * 4.6, 12.4, -12.4, 'ear_' + side(s))
  box('clinkerEar', s * 4.9, 10.4, -12.4, 1, 5, 5, {roll: s * 12, pivot: [s * 4.6, 12.4, -12.4]})
 }

 for (const s of sides) {
  // Front leg: enamel shoulder, stub forearm and a shovel for a paw.
  bone('leg_front_' + side(s), s * 4.6, 8, -7.4)
  beam(box, 'clinkerPlate', s * 5.1, [9.6, -7.6], [5.4, -6.1], 2, 5)
  bone('shin_front_' + side(s), s * 4.8, 4.8, -5.6, 'leg_front_' + side(s))
  beam(box, 'iron', s * 4.7, [5.6, -5.4], [1.4, -6.6], 2, 3)
  bone('foot_front_' + side(s), s * 5, 1.8, -6.6, 'shin_front_' + side(s))
  box('slate', s * 5, 1.4, -6.6, 4, 2, 3)
  box('clinkerShovel', s * 5.2, .5, -8.2, 5, 1, 4)

  // Rear leg: round haunch, short shin back to the hock and a flat paw.
  bone('leg_rear_' + side(s), s * 4.6, 8, 10.6, 'hips')
  beam(box, 'clinkerPlate', s * 5.1, [10, 11.4], [5.2, 9.7], 2, 6)
  bone('shin_rear_' + side(s), s * 4.8, 4.8, 9.2, 'leg_rear_' + side(s))
  beam(box, 'iron', s * 4.7, [5.4, 8.6], [2, 11.8], 2, 3)
  bone('foot_rear_' + side(s), s * 5, 1.8, 11.8, 'shin_rear_' + side(s))
  box('paw', s * 5, 1, 10.8, 4, 2, 5)
 }
 // Cinders and ash that the paws throw back under the belly. They play as particles.
 for (const name of embers) {
  bone(name, 0, 1.6, -3)
  box('lava', 0, 1.6, -3, 1, 1, 1)
 }
 for (const name of ash) {
  bone(name, 0, 1.6, 8)
  box('smoke', 0, 1.6, 8, 2, 2, 2)
 }
}

const legs = quadruped({beat: 'trot', knee: -1, hock: 1})
const gait = {reach: 5, duty: .54, lift: 1.7, peel: 18, curl: 8, toe: 6}
const long = {idle: 4.4, walk: .5, dig: 3.2, death: 2.5}
const tail = [0, 1, 2, 3].map(i => 'tail_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'dig', length: long.dig, gesture: true}, hit, death(long.death)
 ],
 // The ears hang on their hinges, so they answer the head late and keep pointing at the floor.
 ears(p, swing, spread = 0, tip = spread, curl = .3) {
  for (const s of sides) {
   p.turn('ear_' + side(s), swing, 0, s * spread)
   p.turn('eartip_' + side(s), swing * curl, 0, s * tip)
  }
 },
 // The chain passes a wag from link to link and the lamp swings behind the last one.
 tail(p, pitch, wag, swing) {
  tail.forEach((name, i) => p.turn(name, pitch * (1 - .15 * i), wag(i)))
  p.turn('lamp', -pitch * 2.6, 0, swing)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u)
  // Nose to the floor on the left, across to the right, then up for a look at the noise.
  const low = at => through((at + 1) % 1, [[0, 0], [.08, 0], [.2, 1], [.52, 1], [.62, -.35], [.84, -.35], [.96, 0], [1, 0]])
  const turn = at => through((at + 1) % 1, [[0, 0], [.1, 0], [.2, 1], [.3, 1], [.4, -1], [.5, -1], [.62, .5], [.82, .5], [.95, 0], [1, 0]])
  const down = max(0, low(u)), sniff = hold(u, .18, .22, .5, .55) * wave(t * 3.5)
  p.move('heart', .3 * sway, -.35 - .25 * breath(2 * u) - .5 * down)
  p.turn('heart', -2 * down, 1.5 * turn(u) * down, -1 * sway)
  p.turn('waist', 1.2 * down, -2 * turn(u) * down + 1.5 * sway, .7 * sway)
  p.turn('hips', .8 * wave(2 * u, .2), -2.5 * turn(u - .03) * down + 2 * wave(u, .1), .6 * sway)
  p.turn('neck', -37 * low(u) + 1.2 * wave(2 * u, .2), 11 * turn(u))
  p.turn('head', 4 * low(u) + 4 * sniff, 14 * turn(u), 5 * turn(u) * (1 - down))
  p.turn('jaw', -3 * hold(u, .64, .67, .8, .84) * breath(t * 3))
  motion.ears(p, 34 * low(u - .035) + 4 * wave(t * 3.5, .3) * down, 2 + 3 * turn(u - .04) + 2 * wave(2 * u, .3))
  const eager = hold(u, .55, .64, .82, .95)
  motion.tail(p, 2 * wave(2 * u, .3) - 5 * eager, i => 5 * wave(3 * u, .1 * i) + 5 * eager * wave(6 * u, .1 * i), 12 * wave(3 * u, .5) + 10 * eager * wave(6 * u, .5))
  p.turn('tag', 26 * low(u - .02), 0, 10 * wave(3 * u, .2))
  blink(p, t, [.35, 1.9, 3.1, 3.3])
  stand(p, legs)
 },
 walk(p, u) {
  // The trunk snakes: each segment turns a little later than the one before it.
  p.move('heart', .35 * wave(u, .02), -.4 + .3 * wave(2 * u, -.3))
  p.turn('heart', 1.4 * wave(2 * u, .1), 4 * wave(u, .1), 2 * wave(u))
  p.turn('waist', -2.4 * wave(2 * u, .2), -6 * wave(u, .18), -2 * wave(u, .1))
  p.turn('hips', 2.6 * wave(2 * u, .35), -6 * wave(u, .3), -2.5 * wave(u, .15))
  p.move('waist', 0, 0, .25 * wave(2 * u, .1))
  p.move('hips', 0, 0, .25 * wave(2 * u, .3))
  p.turn('neck', -5 + 2.5 * wave(2 * u, .15), -2 * wave(u, .1))
  level(p, 'head', -4 + 3 * wave(2 * u, .3), 2.5 * wave(u, .35), 1.5 * wave(u, .1))
  motion.ears(p, -8 + 11 * wave(2 * u, .45), 7 + 5 * wave(2 * u, .3), 4 + 6 * wave(2 * u, .5))
  motion.tail(p, 4 + 3 * wave(2 * u, .3), i => 7 * wave(u, .15 + .1 * i), 16 * wave(u, .65))
  p.turn('tag', -6 + 14 * wave(2 * u, .4), 0, 10 * wave(u, .3))
  walk(p, u, legs, gait)
 },
 dig(p, u) {
  const t = u * long.dig, bow = hold(t, .3, .6, 2.35, 2.75), work = hold(t, .55, .7, 1.7, 1.85)
  // One paw after the other rakes the ash under the belly.
  const beat = .4, rake = s => (((t - .55) / beat + (s > 0 ? 0 : .5)) % 1 + 1) % 1
  const wiggle = lag => work * wave((t - .55) / beat, lag)
  const sniff = hold(t, 1.85, 1.95, 2.2, 2.3) * wave(t * 5)
  const down = through(t, [[0, 0], [.08, 0], [.32, .8], [.62, .7], [1.75, .7], [1.95, 1.1], [2.25, 1.1], [2.5, -.4], [2.85, -.4], [3.15, 0], [3.2, 0]])
  const late = through(max(0, t - .1), [[0, 0], [.08, 0], [.32, .8], [.62, .7], [1.75, .7], [1.95, 1.1], [2.25, 1.1], [2.5, -.4], [2.85, -.4], [3.0, 0], [3.2, 0]])
  const glance = hold(t, 2.4, 2.55, 2.85, 3.1), brace = hold(t, .05, .25, .35, .6)
  p.move('heart', .3 * wiggle(.1), -.35 * (1 - bow) - .8 * bow - .5 * brace + .25 * wiggle(.3), .8 * brace)
  p.turn('heart', -10 * bow, 3 * wiggle(.1), 4 * wiggle(.05))
  p.turn('waist', 3 * bow, -4 * wiggle(.2), -4 * wiggle(.15))
  p.turn('hips', -7 * bow, -6 * wiggle(.35), -3 * wiggle(.3))
  p.turn('neck', -36 * down + 10 * bow, 5 * wiggle(.15) + 6 * glance)
  p.turn('head', 2 * down + 5 * sniff + 5 * bow, 3 * wiggle(.2) + 10 * glance, 5 * glance)
  p.turn('jaw', -5 * glance * breath(t * 4))
  motion.ears(p, 30 * late + 9 * wiggle(.4), 5 * bow + 12 * glance + 5 * wiggle(.5) + 6 * ring(t, 2.5, 3, 5), 4 * bow)
  motion.tail(p, -7 * bow, i => 9 * wiggle(.3 + .1 * i) + 6 * hold(t, 1.8, 2, 2.9, 3.2) * wave(t * 3, .1 * i), 20 * wiggle(.7) + 12 * ring(t, 1.75, 2.5, 2.5) * (1 - u))
  p.turn('tag', 24 * late, 0, 14 * wiggle(.4))
  lids(p, 1 - max(.5 * work, hold(t, .1, .2, .25, .4), hold(t, 2.35, 2.45, 2.5, 2.65)))
  puffs(p, embers, u, {cycles: 8, strength: work, travel: [0, 4, 14]})
  puffs(p, ash, u, {cycles: 5, strength: work, travel: [0, 3, 14], spread: .5})
  for (const leg of legs) {
   if (leg.end === 'rear') { place(p, leg.chain, {bend: leg.bend, pitch: -14 * bow}); continue }
   const at = rake(leg.s), pull = smooth(at / .55), back = smooth((at - .55) / .45)
   const far = at < .55 ? -3.2 + 5.2 * pull : 2 - 5.2 * back
   place(p, leg.chain, {bend: leg.bend, x: -leg.s * .8 * work, z: far * work - 1.5 * bow * (1 - work),
    y: work * (at < .55 ? 0 : 1.3 * Math.sin(Math.PI * (at - .55) / .45)), pitch: work * (at < .55 ? 10 - 28 * pull : -18 + 28 * back)})
  }
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  // The segments run into each other like buffers and spring apart again.
  p.move('heart', 0, -.35 - 1.3 * k, 1.9 * k)
  p.turn('heart', 6 * k, 0, 3 * k)
  p.move('waist', 0, 0, -.6 * k)
  p.move('hips', 0, 0, -.6 * k)
  p.turn('waist', -9 * k, 4 * k)
  p.turn('hips', 5 * k, 5 * k)
  p.turn('neck', 6 * k, 9 * k)
  p.turn('head', 8 * k, 12 * k, 9 * k)
  p.turn('jaw', -14 * k)
  motion.ears(p, 24 * k, 24 * k, 16 * k)
  motion.tail(p, -8 * k, i => 5 * ring(t, .03 * i, 4, 7), 26 * ring(t, 0, 4, 7))
  p.turn('tag', 26 * k)
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The barrel sags segment by segment from the chest to the rump.
  const stagger = hold(t, 0, .2, .3, .6), front = drop((t - .3) / .34), middle = smooth((t - .72) / .32), rear = drop((t - .98) / .34)
  const nod = drop((t - .72) / .4), slack = smooth((t - .74) / .42), chain = i => smooth((t - 1.3 - .09 * i) / .36)
  p.move('heart', 0, -.8 * stagger)
  p.turn('heart', 5 * stagger - 11 * front * (1 - middle), 0, 4 * stagger)
  p.turn('waist', -11 * middle * (1 - rear) + 2.5 * bounce(t, 1.08, .1), 0, -3 * stagger)
  p.turn('hips', 5 * middle * (1 - rear) + 3 * bounce(t, 1.4, .1))
  p.move('neck', 0, -2.2 * nod, -1.5 * nod)
  p.turn('neck', 7 * stagger + 6 * front * (1 - nod) - 56 * nod + 3 * bounce(t, 1.2, .1))
  p.turn('head', -8 * stagger + 56 * nod, 8 * nod, 13 * nod)
  p.turn('jaw', -8 * front * (1 - nod))
  motion.ears(p, 10 * front * (1 - nod), 14 * front * (1 - nod) + 2 * slack, 66 * slack, 0)
  p.turn('tail_0', -8 * front * (1 - middle) + 66 * drop((t - 1.3) / .5) - 7 * bounce(t, 1.93, .13))
  p.turn('tail_1', 14 * chain(1))
  p.turn('tail_2', -11 * chain(2))
  p.turn('tail_3', -41 * smooth((t - 1.2) / .4))
  p.turn('tag', -86 * nod)
  p.turn('lamp', 14 * ring(t, .6, 2, 3) - 105 * smooth((t - 1.25) / .42), 0, 14 * ring(t, .9, 2, 3))
  lids(p, 1 - .5 * stagger - smooth((t - 1.05) / .35) * (1 - .5 * stagger))
  const slide = smooth((t - .3) / .4), kick = smooth((t - .95) / .45)
  const slump = () => legs.forEach(({s, end, chain, bend}) => end === 'front'
   ? place(p, chain, {bend, x: s * 3.6 * slide, z: -.5 * slide, yaw: -s * 24 * slide})
   : place(p, chain, {bend, x: s * .6 * kick, z: 4.6 * kick, pitch: -64 * kick}))
  p.land(max(front, rear), /heart|waist|hips/)
  slump()
 }
}
