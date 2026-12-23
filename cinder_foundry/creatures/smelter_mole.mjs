import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, puffs, hit, death} from '../curves.mjs'
import {quadruped, stand, place, step, level, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {strap, trim, joint, paw} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, stripe} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, lava} = ramps

export const styles = {
 strap, trim, joint, paw,
 // Drill stage `tier`, brighter toward the tip. The outer stages carry one dark flute that winds along them.
 moleBit(f, tier) {
  const {x, y, W, H, side} = f
  if (side === 1) return tier ? pick(steel, (rim(f) ? 1 : 3) + tier) : metal(slate, rim(f) ? 1 : 3, f)
  if (side === 3) return metal(iron, 2, f)
  const [along, around, depth, span] = side === 0 ? [W - 1 - x, H - 1 - y, W, H] : side === 2 ? [x, y, W, H] : [H - 1 - y, side === 4 ? x : W - 1 - x, H, W]
  if (tier ? Math.floor(around * depth / span) === along : along === depth - 1) return iron[2]
  return along === 0 ? steel[5] : pick(steel, 3 - (side === 5 ? 1 : 0) - (noise(x, y, f, side) > .6 ? 1 : 0))
 },
 // Small eye with a dark pupil low on the side of the nose.
 moleEye(f) {
  const {x, y, side} = f
  return side === 1 ? lava[y ? 4 : 6] : iron[(x + y) % 2]
 },
 // Ore bin: hazard stripes under a steel lip and a dark mouth on top.
 moleBin(f) {
  const {x, y, side} = f
  if (side === 4) return rim(f) === 0 ? metal(steel, 3, f) : iron[noise(x, y, f, 7) > .6 ? 1 : 0]
  if (side === 5) return metal(steel, 1, f)
  return y === 0 ? steel[noise(x, y, f, side) > .5 ? 5 : 4] : stripe(x, y, f)
 },
 // Miner's lamp: a steel bezel around a dark glass. The flame is a part of its own, so it can go out.
 moleLamp(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(steel, 2, f)
  if (rim(f) === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? iron[1] : pick(steel, y === 0 ? 5 : y === H - 1 ? 2 : 4)
  return iron[y === 1 ? 1 : 0]
 },
 moleFlame: ({x, y}) => lava[y === 0 ? 6 : x === 0 ? 5 : 4]
}

const sparks = [0, 1, 2].map(i => 'spark_' + i)

export function model(creature) {
 const {bone, box} = creature('smelter_mole', {
  story: 'A mole with a drill bit for a nose and a miner\'s lamp on its brow. It bores ore veins under the foundry floor and comes up wherever the furnace is hungry.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.1}, yaw: .62, pitch: .28
 })
 // A barrel of a body: iron core, slate flanks and an enamel hood over the digging shoulders.
 bone('heart', 0, 8, 1, null)
 box('iron', 0, 8.9, 1.2, 12, 10, 12)
 box('slate', 0, 7.2, .8, 14, 6, 8)
 box('iron', 0, 3.2, 1.5, 9, 2, 13)
 box('trim', 0, 14.6, -2.2, 11, 2, 6)
 box('strap', 0, 8.6, 5.6, 13, 12, 1)

 bone('hips', 0, 8, 6)
 box('iron', 0, 7.7, 9.7, 11, 9, 6)
 box('plate', 0, 7.4, 13.3, 8, 6, 2)
 box('trim', 0, 12.3, 10, 9, 2, 5, {pitch: 9})
 bone('tail_0', 0, 8, 14, 'hips')
 beam(box, 'iron', 0, [8, 13.6], [9, 16.6], 3, 3, 1)
 bone('tail_1', 0, 9, 16.8, 'tail_0')
 beam(box, 'copper', 0, [9, 16.6], [11.6, 19], 1, 1, 1)

 // The ore bin rides loose on the back and the nuggets rattle in it.
 bone('bin', 0, 13.8, 4.7)
 box('moleBin', 0, 15.6, 4.7, 8, 4, 6)
 bone('nuggets', 0, 17, 4.7, 'bin')
 box('gold', -1.5, 17.7, 4.4, 3, 3, 3, {yaw: 18})
 box('gold', 1.7, 17.5, 5.2, 3, 2, 3, {yaw: -24})
 box('gold', 1.2, 18, 3.3, 2, 2, 2, {yaw: 38})

 // The head tapers into the drill and wears an enamel helmet with an ivory brim.
 bone('head', 0, 8, -5)
 box('iron', 0, 7.4, -7.6, 11, 8, 6)
 box('guard', 0, 12.3, -7.7, 10, 2, 5)
 box('red', 0, 13.4, -7.6, 6, 1, 4)
 box('ivory', 0, 10.9, -10.8, 12, 1, 3)
 box('moleLamp', 0, 13.4, -11.3, 4, 4, 2)
 for (const s of sides) box('trim', s * 5.7, 6.4, -7.4, 1, 5, 4)
 for (const s of sides) {
  bone('eye_' + side(s), s * 4.2, 8.8, -10.5, 'head')
  box('moleEye', s * 4.2, 8.8, -10.5, 2, 2, 1)
 }
 bone('flame', 0, 13.4, -12.1, 'head')
 box('moleFlame', 0, 13.4, -12.1, 2, 2, 1)
 bone('snout', 0, 5.6, -10, 'head')
 box('slate', 0, 5.6, -11, 6, 6, 3)
 box('copper', 0, 5.6, -12.8, 7, 7, 1)
 bone('jaw', 0, 3, -8, 'head')
 box('steel', 0, 2.2, -10, 5, 1, 5)

 // Each stage of the drill fits inside the one behind it. Ivory cutters stick out between the flutes.
 bone('drill', 0, 5.6, -13, 'snout')
 box('moleBit:0', 0, 5.6, -14, 6, 6, 2)
 box('ivory', 0, 5.6, -14.1, 8, 1, 1)
 box('ivory', 0, 5.6, -14.1, 1, 8, 1)
 box('moleBit:1', 0, 5.6, -16.2, 4, 4, 3, {roll: 45})
 box('ivory', 0, 5.6, -16.3, 6, 1, 1, {roll: 45})
 box('ivory', 0, 5.6, -16.3, 1, 6, 1, {roll: 45})
 box('moleBit:2', 0, 5.6, -18.8, 2, 2, 3)
 box('ivory', 0, 5.6, -20.8, 1, 1, 2, {roll: 45})

 sparks.forEach((name, i) => {
  bone(name, i - 1, 5.6, -21, 'snout')
  box('gold', i - 1, 5.6, -21, 1, 1, 1)
 })

 for (const s of sides) {
  // Front leg: the enamel shoulder slopes back to the elbow and the forearm reaches forward to the shovel.
  bone('leg_front_' + side(s), s * 6.4, 8.6, -2.6)
  beam(box, 'guard', s * 8, [11, -3.8], [5.8, .4], 3, 6)
  bone('shin_front_' + side(s), s * 8, 5.6, .6, 'leg_front_' + side(s))
  box('joint', s * 10, 5.6, .6, 2, 3, 3)
  beam(box, 'iron', s * 9, [5.6, .6], [2.4, -4.8], 3, 3)
  bone('foot_front_' + side(s), s * 9.4, 2.4, -5, 'shin_front_' + side(s))
  const fan = {yaw: -s * 16, pivot: [s * 9.4, 2, -5]}
  box('slate', s * 10.4, 1, -6.8, 8, 2, 5, fan)
  box('red', s * 10.4, 2.2, -6.6, 6, 1, 4, fan)
  for (const i of [0, 1, 2, 3]) box('ivory', s * 10.4 + 2 * i - 3, .9, -10.4 - (i % 3 ? .8 : 0), 1, 1, 3, fan)

  // Rear leg: a compact haunch, a short shin and a flat foot.
  bone('leg_rear_' + side(s), s * 5, 7, 9.5, 'hips')
  beam(box, 'guard', s * 6.5, [9, 11], [4.6, 6.8], 3, 5)
  bone('shin_rear_' + side(s), s * 6, 4.6, 6.4, 'leg_rear_' + side(s))
  beam(box, 'iron', s * 6.6, [5, 6.2], [1.6, 10.2], 2, 2)
  bone('foot_rear_' + side(s), s * 6.6, 1.8, 10.2, 'shin_rear_' + side(s))
  box('paw', s * 6.8, 1, 8.8, 5, 2, 6)
 }
}

const legs = quadruped({beat: 'trot', knee: -1, hock: 1})
const gait = {reach: 6.4, duty: .6, lift: 1.6, peel: 6, curl: 3, toe: 4}
const paws = {front: {...gait, lift: 1.8, shift: -1.5, peel: 0, toe: 0}, rear: {...gait, lift: 1.4, shift: .6}}
const long = {idle: 4, walk: .7, bore: 3, death: 2.2}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'bore', length: long.bore, gesture: true}, hit, death(long.death)
 ],
 // The bin is loose on its strap and the ore in it answers every jolt a moment later.
 cargo(p, tilt, rattle, hop = 0) {
  p.move('bin', 0, .5 * hop)
  p.turn('bin', tilt, 0, rattle)
  p.move('nuggets', 0, .3 + .9 * hop)
  p.turn('nuggets', -tilt, 3 * rattle, -.6 * rattle)
 },
 tail(p, pitch, wag, lag = wag) {
  p.turn('tail_0', pitch, wag)
  p.turn('tail_1', pitch * .8, lag * 1.2)
 },
 sparks(p, u, cycles, strength) {
  puffs(p, sparks, u, {cycles, strength, travel: [0, 5, 5]})
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u)
  const look = through(u, [[0, 0], [.06, 0], [.14, 1], [.36, 1], [.46, -.9], [.7, -.9], [.8, 0], [1, 0]])
  const sniff = hold(t, .7, .85, 1.25, 1.4) + hold(t, 1.95, 2.1, 2.6, 2.75)
  // Two nervous test spins with a pause between them. Together they make one whole turn.
  const spin = through(t, [[0, 0], [.2, -8], [.65, 135], [2.75, 135], [2.95, 125], [3.6, 360], [4, 360]])
  const buzz = hold(t, .2, .35, .5, .75) + hold(t, 2.95, 3.1, 3.4, 3.65), pat = hold(t, 1.4, 1.6, 1.95, 2.1)
  p.move('heart', .5 * sway, -.55 - .4 * breath(2 * u))
  p.turn('heart', .8 * wave(2 * u, .1), 1.2 * look, -1.4 * sway)
  p.turn('hips', -.8 * wave(2 * u, .2), -2.5 * look - 1.5 * sway, 1.6 * sway)
  p.turn('head', 3 * sniff - 2 * buzz + 1.5 * wave(2 * u, .3), 9.5 * look, 3 * look + 1.2 * buzz * wave(t * 5))
  p.turn('snout', sniff * (4 + 6 * wave(t * 4)), 5 * look + 5 * sniff * wave(t * 2, .1))
  p.turn('jaw', -4 * sniff - 2 * breath(2 * u))
  p.turn('drill', 0, 0, spin)
  p.grow('flame', 1 + .08 * wave(3 * u) + .1 * buzz)
  motion.cargo(p, 1.2 * wave(2 * u, .25), 1.6 * wave(u, .12) + 2.5 * buzz * wave(t * 5, .2), .3 * buzz)
  motion.tail(p, 3 * wave(2 * u, .35), 9 * wave(2 * u, .1), 9 * wave(2 * u, .28))
  motion.sparks(p, u, 3, 0)
  blink(p, t, [.55, 2, 3.3])
  // The left paw lifts off the floor and pats it twice while the mole looks away.
  for (const {s, end, chain, bend} of legs) {
   const k = end === 'front' && s < 0 ? pat : 0
   place(p, chain, {bend, y: k * (1.3 + .9 * wave(t * 4)), pitch: k * (10 + 7 * wave(t * 4, .1)), roll: -5 * k})
  }
 },
 walk(p, u) {
  p.move('heart', .7 * wave(u, .02), -.55 + .4 * wave(2 * u, -.3))
  p.turn('heart', 1.3 * wave(2 * u, .1), 3.4 * wave(u, .1), 2.8 * wave(u))
  p.turn('hips', -1.2 * wave(2 * u, .2), -5.5 * wave(u, .1), -3.2 * wave(u))
  level(p, 'head', 1.5 + 2.2 * wave(2 * u, .3), 3.5 * wave(u, .32), 1.5 * wave(u, .2))
  p.turn('snout', 3 * wave(2 * u, .45), 3 * wave(u, .5))
  p.turn('jaw', -3 - 2.5 * wave(2 * u, .4))
  p.turn('drill', 0, 0, 360 * u)
  p.grow('flame', 1 + .08 * wave(2 * u))
  motion.cargo(p, 2 * wave(2 * u, .3), 3.2 * wave(u, .16), .35 + .35 * wave(2 * u, .5))
  motion.tail(p, 4 + 4 * wave(2 * u, .3), 12 * wave(u, .15), 13 * wave(u, .32))
  motion.sparks(p, u, 1, 0)
  // The shovels row: they swing out to the side through the air, dig in ahead and pull the body past them.
  for (const {s, end, at, chain, bend} of legs) {
   const {y, z, pitch, planted} = step(u - at, paws[end]), phase = ((u - at) % 1 + 1) % 1
   const row = planted || end === 'rear' ? 0 : Math.sin(Math.PI * (phase - gait.duty) / (1 - gait.duty)) ** 2
   place(p, chain, {bend, y, z, pitch: pitch + 7 * row, x: s * 2.4 * row, yaw: -s * 14 * row, roll: s * 9 * row})
  }
 },
 bore(p, u) {
  const t = u * long.bore, back = hold(t, 0, .4, .55, .85), dig = hold(t, .6, .95, 1.95, 2.2), grind = hold(t, .85, 1.1, 1.8, 2.05)
  const shake = hold(t, 2.15, 2.3, 2.55, 2.85), rattle = lag => shake * wave(t * 4, lag), hum = lag => grind * wave(t * 5, lag)
  const spin = 720 * (t < .7 ? 0 : t > 2.15 ? 1 : through(t, [[.7, 0], [2.15, 1]]) * .45 + .55 * (t - .7) / 1.45)
  p.move('heart', .3 * hum(0), -.55 * (1 - dig) + .3 * back - .4 * dig, 1.8 * back - 1.8 * dig)
  p.turn('heart', 4 * back - 3.6 * dig + .4 * hum(.3), 0, 1.3 * hum(.1) + 5 * rattle(.2))
  p.turn('hips', -3 * back + 5 * dig, 2 * hum(.5) + 4 * rattle(.55), -1.4 * hum(.2) - 7 * rattle(.35))
  p.turn('head', 10 * back - 6.6 * dig + 7 * hold(t, 2, 2.25, 2.55, 2.95) + .4 * hum(0), 5 * rattle(.1), 1.8 * hum(.25) + 15 * rattle(0))
  p.turn('snout', 4 * back - 3 * dig, 6 * rattle(.15))
  p.turn('jaw', -10 * back - 4 * shake)
  p.turn('drill', 0, 0, spin)
  p.grow('flame', 1 + .25 * grind + .12 * hum(.4))
  motion.cargo(p, 5 * back - 4 * dig + 5 * ring(t, 2.1, 2, 5), 3 * hum(.3) + 6 * rattle(.45), .5 * grind * breath(t * 5) + .7 * shake * breath(t * 4))
  motion.tail(p, -12 * back + 16 * dig, 8 * hum(.6) + 14 * rattle(.6), 10 * hum(.75) + 16 * rattle(.8))
  motion.sparks(p, u, 9, grind)
  lids(p, 1 - .55 * dig - .9 * shake * (1 - dig))
  p.land(dig, /^drill/)
  // One paw after the other comes up and digs in before the drill goes down.
  for (const {s, end, chain, bend} of legs) {
   const k = end === 'front' ? hold(t, s > 0 ? .05 : .3, s > 0 ? .2 : .45, s > 0 ? .22 : .47, s > 0 ? .35 : .6) : 0
   place(p, chain, {bend, y: 2.6 * k, z: -1.2 * k, pitch: 14 * k, roll: s * 6 * k})
  }
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.55 - .7 * k, 1.1 * k)
  p.turn('heart', 4.5 * k, 0, 4 * k)
  p.turn('hips', -5.5 * k, 0, -3 * k)
  p.turn('head', 8.5 * k, 7 * k, 7 * k)
  p.turn('snout', 9 * k, 7 * k)
  p.turn('jaw', -14 * k)
  p.turn('drill', 0, 0, -28 * k)
  p.grow('flame', 1 - .5 * k)
  motion.cargo(p, 7 * k, -6 * ring(t, 0, 4, 7), 1.4 * k)
  motion.tail(p, -16 * k, 0, 16 * ring(t, 0, 4, 7))
  motion.sparks(p, u, 1, 0)
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The drill winds down in jerks, and each jerk takes a little more of the mole with it.
  const spin = through(t, [[0, 0], [.4, 130], [.6, 150], [.85, 235], [1.05, 235], [1.25, 285], [1.45, 278], [1.65, 300], [1.8, 296], [2.2, 296]])
  const jerk = hold(t, .1, .2, .25, .45) + .7 * hold(t, .6, .7, .75, .9) + .45 * hold(t, 1.05, 1.15, 1.2, 1.35)
  const sag = .35 * smooth(t / .4) + .65 * drop((t - .45) / .4), slide = smooth((t - .5) / .7), kick = smooth((t - .65) / .6)
  const thud = t > .75 ? bounce(t, .9, .15) : 0, nod = drop((t - .8) / .35), rest = smooth((t - 1.2) / .6)
  p.move('heart', .5 * jerk, -.55 * (1 - sag) - 1.8 * sag)
  p.turn('heart', 5 * jerk * (1 - sag) + 2 * thud, 0, 4 * jerk - 2 * rest)
  p.turn('hips', -3 * jerk - 2 * thud - 2 * rest, .8 * rest, -4 * jerk + 1.2 * rest)
  p.move('hips', 0, 1 * sag)
  p.move('head', 0, .9 * nod)
  p.turn('head', 9 * jerk + 5 * sag * (1 - nod) + 3 * bounce(t, 1.2, .12) - 3.5 * rest, 8 * rest, 7 * jerk + 8 * rest)
  p.turn('snout', -5 * jerk + 2 * nod - 5 * rest, 4 * rest)
  p.turn('jaw', -9 * sag * (1 - nod))
  p.turn('drill', 0, 0, spin)
  p.grow('flame', Math.max(.08, 1 + .2 * jerk - .55 * smooth(t / 1.1) - .55 * smooth((t - 1.2) / .6)))
  motion.cargo(p, 3 * jerk + 7 * ring(t, .85, 2.2, 5), 4 * jerk + 5 * ring(t, .85, 2.6, 4), 1.2 * thud)
  motion.tail(p, 10 * jerk + 24 * nod, 9 * jerk, 12 * ring(t, .9, 2, 4))
  motion.sparks(p, u, 5, .7 * jerk * (1 - rest))
  lids(p, 1 - .5 * jerk * (1 - rest) - .9 * smooth((t - 1) / .5) * (1 - .5 * jerk))
  const slump = () => legs.forEach(({s, end, chain, bend}) => end === 'front'
   ? place(p, chain, {bend, x: s * 2.8 * slide, z: -3 * slide, yaw: -s * 8 * slide})
   : place(p, chain, {bend, x: s * 2 * kick, z: 2.4 * kick}))
  p.land(sag, /heart|hips|head|snout|jaw|drill/)
  slump()
 }
}
