import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, bounce, ring, hit, death} from '../curves.mjs'
import {biped, stand, walk, paced, level} from '../gait.mjs'
import {ramps, metal, noise, pick} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, red, ivory, lava, bill} = ramps

export function model(creature) {
 const {bone, box} = creature('coal_chick', {
  story: 'It hatched in the coal bin and the red comb came in by morning. Every spark on the floor is worth a peck.',
  role: 'Juvenile', health: 6, collision: {width: .7, height: 1.2}, yaw: .5, pitch: .2
 })
 bone('heart', 0, 9, 0, null)
 box('chickCoal', 0, 10.1, .5, 9, 8, 10)
 // The outer down sits on its own bone, so it can breathe and fluff up without stretching the legs or the head.
 bone('plumage', 0, 10, .5)
 box('chickCoal', 0, 10.5, .5, 14, 5, 11)
 box('chickBody', 0, 10.5, .5, 12, 7, 13)
 box('chickCoal', 0, 6.1, -3.2, 8, 2, 4)
 box('chickChest', 0, 10.2, .5, 10, 6, 15)
 box('chickBib', 0, 11.3, -7.2, 7, 5, 2)
 box('chickCoal', 0, 9.6, 7.8, 8, 5, 2)
 bone('neck', 0, 12.5, .5)
 box('chickCoal', 0, 15.2, .5, 9, 6, 9)
 bone('head', 0, 14.5, .5, 'neck')
 box('chickCoal', 0, 17.4, 0, 15, 5, 11)
 box('chickHead', 0, 18, 0, 13, 8, 13)
 box('chickFace', 0, 18.4, 0, 11, 7, 15)
 box('chickCrown', 0, 19.2, 0, 11, 10, 11)
 box('chickCoal', 0, 24.4, 0, 8, 2, 8)
 for (const s of sides) box('chickCoal', s * 7.3, 15.9, .6, 2, 3, 5, {roll: s * 22})
 box('chickBill', 0, 17.3, -8.3, 3, 2, 2)
 box('chickBill', 0, 16.9, -9.8, 2, 1, 2)
 bone('bill', 0, 15.8, -7, 'head')
 box('chickBill:1', 0, 15.8, -8.6, 2, 1, 3)
 for (const s of sides) box('chickComb', s * 1.3, 14, -8, 1, 2, 1)
 for (const [i, z, h, tilt] of [[0, -3.2, 2, -14], [1, .2, 3, 2], [2, 3.6, 2, 20]]) {
  const pose = {pitch: tilt, pivot: [0, 25, z]}
  bone('comb_' + i, 0, 25, z, 'head')
  box('chickComb', 0, 24.6 + h / 2, z, 3, h, 3, pose)
  box('chickComb', 0, 25.6 + h, z, 2, 2, 2, pose)
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 5, 18, -6.8, 'head')
  box('chickEye', s * 5, 18, -6.8, 4, 5, 3)
  bone('lid_' + side(s), s * 4.4, 18.2, -4.3, 'head')
  box('chickLid', s * 4.4, 18.2, -4.3, 4, 5, 3)
 }
 // Sparks: one waits on the floor, one jumps up at the bill with each peck.
 bone('ember_3', 0, 1, -13)
 box('lava', 0, 1, -13, 1, 1, 1)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 16.8, -10.8, 'head')
  box('lava', 0, 16.8, -10.8, 1, 1, 1)
 }
 bone('tail', 0, 11.6, 8)
 box('chickTail', 0, 12.4, 10.2, 3, 2, 6, {pitch: -52, pivot: [0, 11.6, 8]})
 for (const s of sides) box('chickTail', s * 2, 12, 9.9, 2, 2, 5, {pitch: -36, yaw: s * 24, pivot: [s * 1.6, 11.6, 8]})
 for (const s of sides) {
  const pose = roll => ({pitch: 18, roll: s * roll, pivot: [s * 6.8, 13.4, -1]})
  bone('wing_' + side(s), s * 6.8, 13.4, -1)
  box('chickWing', s * 7.9, 11.4, .4, 2, 5, 7, pose(3))
  box('chickWing', s * 7.6, 9.6, 2.8, 1, 5, 7, pose(4))
  box('chickWing', s * 7.2, 8.4, 5.4, 1, 4, 5, pose(5))
  bone('leg_' + side(s), s * 3.2, 8.5, .8)
  box('chickCoal', s * 3.2, 8.1, 1.4, 4, 6, 4)
  box('bill', s * 3.2, 3.9, 2, 2, 2, 2)
  bone('shin_' + side(s), s * 3.2, 4.4, 2.1, 'leg_' + side(s))
  box('bill', s * 3.2, 2.5, 1.4, 1, 3, 1, {pitch: -20})
  bone('foot_' + side(s), s * 3.2, 1, .8, 'shin_' + side(s))
  box('bill', s * 3.2, .9, .3, 2, 1, 2)
  box('bill', s * 3.2, .5, -2, 1, 1, 4)
  for (const e of [-1, 1]) box('bill', s * 3.2 + e * 1.6, .5, -1.3, 1, 1, 3, {yaw: -e * 20})
  box('bill', s * 3.2, .5, 2, 1, 1, 2)
 }
}

const art = (rows, inks) => ({x, y}) => inks[rows[y]?.[x]]
const iris = art([' yy ', 'yWky', 'ykky', 'okko', ' oo '], {W: lava[6], y: lava[5], o: lava[3], k: iron[0]})
const heat = {1: lava[0], 2: lava[1], 3: lava[3], 4: lava[4]}
// The back of the head is split like the shell it came from, and a little heat shows beside the bib and at the wing roots.
const cracks = {
 crown: art(['.......1...', '.......2...', '......23...'], heat),
 ledge: art(['...2', '...2'], heat),
 nape: art(['......34...', '.....43....', '.....3.....', '....23.....', '....2......', '.....1.....'], heat),
 chest: art(['', '', '', '.........1', '........32', '......13..'], heat),
 wing: art(['', '.13....', '...2...'], heat)
}
// Coal down: soft light from above, 2-texel facets and a ragged lower edge instead of framed plates.
function down(f, base = 2) {
 const {x, y, H, side} = f, n = noise(x, y, f, side + 3)
 let tone = base + (n > .78 ? 1 : n < .2 ? -1 : 0)
 if (side < 5 && y > 0 && noise(x, y, f, side + 41) > .93) tone = (x + y) % 2 ? 4 : 1
 if (side === 4) tone += 1
 else if (side === 5) tone -= 1
 else if (y === 0) tone += 1
 else if (y === H - 1 && H > 2) tone -= noise(x, y, f, side + 9, 1) > .4 ? 1 : 0
 return pick(iron, tone)
}
const bib = art([' 12321 ', '1234432', '2344432', ' 123321', '  1221 '], {1: ivory[0], 2: ivory[2], 3: ivory[3], 4: ivory[4]})
export const styles = {
 chickCoal: f => down(f),
 chickHead: f => f.side === 4 && cracks.ledge({x: f.x - 1, y: f.y}) || down(f),
 chickBody: f => down(f),
 chickCrown: f => f.side === 3 && cracks.crown(f) || down(f),
 chickChest: f => f.side === 1 && cracks.chest(f) || down(f),
 chickFace: f => f.side === 3 && cracks.nape(f) || f.side === 4 && cracks.ledge(f) || down(f),
 // A shut eye is a soft gray lid over a dark smiling lash line.
 chickLid(f) {
  const {x, y, side} = f
  if (side === 1 && y === (x % 3 ? 3 : 2)) return iron[0]
  return pick(slate, side === 4 ? 4 : 3 - (y > 1 ? 1 : 0) - (noise(x, y, f, side) > .6 ? 1 : 0))
 },
 chickEye(f) {
  if (f.side === 1) return iris(f) ?? iron[0]
  const near = f.side === 0 ? f.W - 1 - f.x : f.x
  return f.side % 2 === 0 && f.side < 3 && near < 2 && f.y > 0 && f.y < f.H - 1 ? pick(lava, 5 - near - (f.y > 2 ? 1 : 0)) : iron[f.x % 2]
 },
 // The upper half is lit from above and has a nostril on each side, the lower half stays in its shadow.
 chickBill(f, lower = 0) {
  const {x, y, W, H, side} = f
  if (lower) return bill[side === 4 ? 0 : side === 5 ? 0 : x === 0 ? 2 : 1]
  if (H === 2 && side < 3 && side !== 1 && y === 0 && x === (side ? 0 : W - 1)) return bill[0]
  return bill[side === 4 ? 3 : side === 5 ? 0 : y === 0 ? 3 : 2]
 },
 // Soft flesh, lit on top and darker toward the root.
 chickComb(f) {
  const {x, y, H, side} = f, n = noise(x, y, f, side + 5)
  return pick(red, side === 4 ? 5 - (n < .3) : side === 5 ? 2 : 4 - y / Math.max(1, H - 1) - (n < .25 ? 1 : 0) + (n > .85 ? 1 : 0))
 },
 chickBib: f => f.side === 1 && bib(f) || down(f),
 // Feathers are painted from the shoulder to the tip: coal with a red rim along the trailing edge.
 chickWing(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return down(f)
  const rear = side === 0 ? x : side === 2 ? W - 1 - x : side === 3 ? 0 : 9, rim = Math.min(rear, H - 1 - y)
  if (rim === 0) return metal(red, (rear + H - 1 - y === 0 ? 2 : 4) - (W === 7 ? 1 : 0), f)
  return W === 7 && H === 5 && side < 3 && cracks.wing({x: W - 1 - rear, y}) || down(f, rim === 1 ? 1 : 3)
 },
 chickTail(f) {
  const {x, y, H, side} = f
  if (side === 3) return red[4]
  if (side < 4) return down(f)
  const tip = side === 4 ? y : H - 1 - y
  return tip < 2 ? pick(red, tip ? 3 : 4) : pick(iron, 2 + (x === 0 ? 1 : 0) + (noise(x, y, f, side) > .6 ? 1 : 0))
 }
}

// Eases through [second, value] pairs and holds where two values are equal.
function keys(t, ...list) {
 const i = list.findIndex(([at]) => at > t)
 if (i < 1) return list.at(i)[1]
 const [[a, from], [b, to]] = [list[i - 1], list[i]]
 return from + (to - from) * smooth((t - a) / (b - a))
}
const gait = {reach: 5.6, duty: .6, lift: 1.6, peel: 9, curl: 5, toe: 6}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .6, loop: true, extra: paced(.6, gait)},
  {key: 'peck', length: 2.8, gesture: true}, hit, death(1.9)
 ],
 legs: biped({bend: -1}),
 wings(p, open, sweep = 0) {
  for (const s of sides) p.turn('wing_' + side(s), sweep, 0, s * open)
 },
 // The lids wait inside the head. They slip out while the eyes draw back.
 lids(p, shut) {
  for (const s of sides) {
   p.move('lid_' + side(s), s * .8 * shut, -.2 * shut, -2.75 * shut)
   p.move('eye_' + side(s), 0, 0, 1.2 * shut)
  }
 },
 blink: (t, at) => keys(t, [at - .05, 0], [at, 1], [at + .1, 1], [at + .15, 0]),
 comb(p, sway) {
  for (const i of [0, 1, 2]) p.turn('comb_' + i, sway * (1 - .2 * i))
 },
 idle(p, u) {
  const t = 4 * u, air = breath(2 * u), fluff = keys(t, [2.95, 0], [3.15, 1], [3.45, 1], [3.8, 0])
  const shake = fluff * wave(t, .1, 5), lean = keys(t, [.4, 0], [.75, 1], [1.9, 1], [2.3, -1], [3, -1], [3.4, 0])
  p.move('heart', .5 * lean, -.6 + .25 * air - .5 * fluff)
  p.turn('heart', 1.5 * air, 3 * shake, -2 * lean)
  p.grow('plumage', 1 + .012 * air + .06 * fluff)
  const yaw = keys(t, [.45, 0], [.6, 34], [1.3, 34], [1.45, 6], [2.05, 6], [2.2, -32], [2.85, -32], [3, 0])
  const tilt = keys(t, [1.3, 0], [1.5, 18], [2, 18], [2.2, 0]), nod = keys(t, [1.3, 0], [1.5, -8], [2, -8], [2.2, 4], [2.85, 4], [3.1, 0])
  p.move('neck', 0, .3 * air - .6 * fluff + 2 * tilt / 18 + .4 * (bounce(t, .52, .14) + bounce(t, 2.12, .14)))
  p.turn('head', nod - 1.5 * air, yaw - 5 * shake, tilt + 2 * lean)
  motion.lids(p, motion.blink(t, .55) + motion.blink(t, 2.15) + motion.blink(t, 3.2))
  motion.comb(p, 9 * (ring(t, .55, 3.2, 6) - ring(t, 1.4, 3.2, 6) + ring(t, 2.15, 3.2, 6)) + 6 * shake)
  motion.wings(p, 1 + 1.5 * air + 13 * fluff + 5 * shake, 6 * shake)
  p.turn('tail', 3 * air + 12 * fluff, 9 * shake + 5 * ring(t, .7, 3, 5) - 5 * ring(t, 2.3, 3, 5))
  stand(p, motion.legs)
 },
 walk(p, u) {
  // The head holds still against the ground while the body passes under it, then thrusts forward once per step.
  const bob = -.3 * wave(u, -.045, 2), sway = wave(u, .05)
  p.move('heart', .7 * sway, bob - .4)
  p.turn('heart', -3, 4 * wave(u, -.25), -6 * sway)
  const half = (2 * u + 1 - gait.duty / 2 + .25) % 1, thrust = .4, travel = gait.reach / gait.duty / 2 * (1 - thrust)
  const drift = half < thrust ? 1 - smooth(half / thrust) : (half - thrust) / (1 - thrust)
  p.move('neck', -.4 * sway, -bob * .8, travel * (drift - .5) - .4)
  level(p, 'neck', 0, 0, -1.5 * sway)
  p.turn('head', 3 - 6 * drift)
  motion.comb(p, 7 * wave(u, .3, 2))
  motion.wings(p, 5 + 3 * wave(u, .1, 2))
  p.turn('tail', 4 * wave(u, .2, 2), -9 * wave(u, .15))
  walk(p, u, motion.legs, gait)
 },
 peck(p, u) {
  const t = 2.8 * u, beats = [1.25, 1.5, 1.75]
  const near = keys(t, [.72, 0], [.92, 1], [2.3, 1], [2.5, 0]), air = bounce(t, .82, .12) + bounce(t, 2.4, .12)
  const squat = keys(t, [.55, 0], [.7, 1], [.8, 0], [.92, 0], [.98, .8], [1.1, 0]) + keys(t, [2.18, 0], [2.3, 1], [2.38, 0], [2.5, 0], [2.56, .8], [2.7, 0])
  // Each peck is a fast strike with one frame on the floor and a slower lift.
  const dip = keys(t, [1.02, 0], [1.12, .35], [1.25, 1], [1.3, 1], [1.4, .55], [1.5, 1], [1.55, 1], [1.65, .5], [1.75, 1], [1.8, 1], [2, 0])
  const alert = keys(t, [0, 0], [.12, 1], [.55, 1], [.7, 0]), peer = keys(t, [.22, 0], [.34, 1], [.56, 1], [.72, 0])
  const gulp = keys(t, [1.85, 0], [2.02, 1], [2.2, 1], [2.34, 0]), swallow = gulp * wave(t, 0, 5)
  p.move('heart', 0, -.6 * Math.min(1, t / .2, (2.8 - t) / .2) - 1.3 * squat + 2.2 * air - 1 * dip, -2.6 * near + 2 * dip)
  p.turn('heart', -46 * dip + 6 * gulp - 5 * squat + 4 * air)
  p.move('neck', 0, 2.2 * peer + .5 * alert + gulp + .4 * swallow + 1.2 * dip, -3 * dip)
  p.turn('neck', -12 * dip)
  p.turn('head', -11 * dip + 17 * gulp - 10 * peer + 2 * swallow, 16 * peer, 22 * peer)
  p.turn('bill', -12 * gulp * breath(5 * t) - 8 * beats.reduce((sum, at) => sum + bounce(t, at - .08, .08), 0))
  motion.lids(p, motion.blink(t, .2) + motion.blink(t, 2.1))
  motion.comb(p, 7 * beats.reduce((sum, at) => sum + ring(t, at, 4, 9), 0) - 8 * air)
  motion.wings(p, 2 * alert + 34 * air + 9 * dip + 4 * gulp)
  p.turn('tail', 10 * dip + 14 * gulp - 6 * air, 16 * gulp * wave(t, 0, 5))
  for (const [i, at] of beats.entries()) p.grow('ember_' + i, bounce(t, at + .05, .12))
  p.grow('ember_3', keys(t, [0, 0], [.1, 1], [.5, 0]))
  stand(p, motion.legs, {z: -2.6 * near, y: 1.6 * air, pitch: -14 * air})
 },
 hit(p, u) {
  const t = .4 * u, hop = keys(t, [0, 0], [.13, 1], [.27, 0]), shock = keys(t, [0, 0], [.1, 1], [.2, .8], [.4, 0])
  const sink = keys(t, [.22, 0], [.3, 1], [.4, 0])
  p.move('heart', 0, 3.2 * hop - 1.4 * sink, 1.4 * shock)
  p.turn('heart', 9 * shock - 5 * sink)
  p.move('neck', 0, .8 * shock)
  p.turn('head', 7 * shock - 6 * sink, 6 * wave(t, 0, 5) * shock)
  p.turn('bill', -16 * shock)
  motion.wings(p, keys(t, [0, 0], [.1, 58], [.18, 22], [.26, 46], [.4, 0]))
  motion.comb(p, 12 * shock * wave(t, .1, 5))
  p.turn('tail', -14 * shock)
  stand(p, motion.legs, {y: 2.4 * hop, pitch: -16 * hop})
 },
 death(p, u) {
  const t = 1.9 * u, sag = keys(t, [.3, 0], [.75, 1], [.95, 1], [1.25, 0]), tip = 90 * (keys(t, [.7, 0], [.95, .1]) + .9 * drop((t - .88) / .35))
  const thud = bounce(t, 1.34, .1), limp = smooth((t - .95) / .3), kick = ring(t, 1.23, 3.5, 7)
  const wobble = keys(t, [0, 0], [.16, 9], [.36, -9], [.55, 5], [.75, 0]), open = keys(t, [0, 0], [.2, 26], [.75, 34], [1.2, 0])
  // The feet stay planted while it sways. Then the stiff legs go over together with the body.
  p.move('heart', 0, -2 * sag)
  p.turn('heart', 0, 0, wobble)
  stand(p, motion.legs)
  p.move('heart', 9 * Math.sin(tip * Math.PI / 180))
  p.turn('heart', 0, 0, 6 * thud - tip)
  p.move('neck', 0, .9 * Math.abs(wobble) / 9)
  p.turn('head', 5 * wave(t, 0, 2) * (1 - limp) - 5 * limp, 0, -.8 * wobble + 5 * thud - 3 * kick)
  p.turn('wing_right', -10 * limp, 0, -open - 3 * limp - 12 * Math.abs(kick))
  p.turn('wing_left', 0, 0, open)
  p.move('wing_left', -limp)
  p.turn('leg_right', 16 * limp + 10 * kick)
  p.turn('leg_left', -8 * limp - 8 * kick)
  for (const s of sides) p.turn('foot_' + side(s), -34 * limp + s * 12 * kick)
  motion.lids(p, keys(t, [.3, 0], [.35, 1], [.45, 1], [.5, 0], [1.2, 0], [1.25, 1]))
  motion.comb(p, 8 * kick)
  p.turn('tail', 8 * kick)
  p.land(smooth((t - .7) / .1))
 }
}
