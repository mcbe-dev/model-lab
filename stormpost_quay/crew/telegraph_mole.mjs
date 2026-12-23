import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, smooth, strike, ring, hit, death} from '../curves.mjs'
import {quadruped, stand, place, step, paced} from '../gait.mjs'
import {blink, blow, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, eye, ramp} from './coats.mjs'
import {limb} from './parts.mjs'

function build({bone, box, within}) {
 const beam = limb(box)
 // A length of the barrel: flanks, back and belly, with rounded shoulders above.
 const barrel = (paint, z, d, y, W, H, sag, c = 3) => {
  box(paint, 0, y + (H - c - sag + 2) / 2, z, Math.round(2 * W), Math.round(H - c + sag - 2), d)
  box(paint, 0, y + (H - sag) / 2, z + .25, Math.round(2 * (W - c)) + 2, Math.round(H + sag), d)
  for (const s of sides) box(paint, s * (W - c / 2 - 1.06), y + H - c / 2 - 1.06, z, Math.round(c * 1.414) + 1, 3, d - 1, {roll: -45 * s})
 }
 bone('heart', 0, 7.5, 3, null)
 barrel('coat', 3.6, 8, 7.2, 6.6, 6.5, 5.6)
 // The telegraph set: a timber base with brass corners on a leather girth.
 for (const s of sides) {
  box('leather', s * 6, 7.5, 3.5, 2, 7, 3)
  box('leather', s * 4.4, 11.4, 3.5, 6, 3, 3, {roll: -45 * s})
 }
 box('leather', 0, 2.6, 3.5, 11, 2, 3)
 box('gold', 6.8, 8.4, 3.5, 1, 3, 4)
 box('base', 0, 14.2, 3.5, 9, 2, 10)
 for (const s of sides) box('gold', s * 1.6, 16.2, 2.8, 1, 3, 2)
 box('gold', 0, 15.5, -.4, 2, 1, 2)
 for (const s of sides) {
  for (const yaw of [0, 45]) box('coil', s * 2.8, 16.6, 5.8, 3, 3, 3, {yaw})
  box('ink', s * 2.8, 18.4, 5.8, 2, 1, 2)
 }
 bone('hips', 0, 7.5, 6)
 barrel('coat', 8.5, 6, 7.3, 5.7, 5.1, 4.4)
 box('coat', 0, 6.6, 11.8, 8, 7, 2)
 bone('chest', 0, 7.5, 0)
 barrel('coat', -3.5, 8, 7.6, 7.1, 5.9, 4.7)
 bone('key', 0, 17.4, 2.8)
 box('gold', 0, 17.4, 2.6, 1, 1, 8)
 box('ink', 0, 18.2, -.6, 1, 1, 1)
 for (const yaw of [0, 45]) box('red', 0, 19, -.6, 3, 1, 3, {yaw})
 bone('pole', 0, 15, 7.4)
 box('timber', 0, 18, 7.4, 1, 7, 1)
 box('timber', 0, 20.4, 7.4, 8, 1, 1)
 for (const s of sides) {
  box('cream', s * 3.4, 21.4, 7.4, 1, 1, 1)
  box('wire', s * 3.1, 19.6, 6, 0, 3, 3)
 }
 bone('lamp', 0, 21.4, 7.4, 'pole')
 box('gold', 0, 21.7, 7.4, 2, 1, 2)
 box('glow', 0, 23.4, 7.4, 3, 3, 3)
 box('gold', 0, 25.2, 7.4, 2, 1, 2)
 // The head grows out of the shoulders and tapers into the snout.
 bone('head', 0, 7.8, -6, 'chest')
 barrel('coat', -8.7, 5, 7.8, 5.2, 4.7, 3.9, 2.4)
 box('coat', 0, 6.9, -12, 6, 5, 4)
 // Earphones: a navy band over the crown and a brass cup on each side.
 box('navy', 0, 13, -8.4, 9, 1, 2)
 for (const s of sides) {
  box('navy', s * 5, 11.7, -8.4, 4, 1, 2, {roll: 62 * -s})
  within([s * 5.75, 8.2, -8.3], {roll: 90}, () => {
   box('gold', 0, 0, 0, 5, 2, 3)
   box('gold', 0, s * .25, 0, 3, 2, 5)
   box('gold', 0, 0, 0, 4, 1, 4)
   box('navy', 0, s * -1.2, 0, 3, 1, 3)
  })
 }
 bone('eyes', 0, 10.2, -11.2, 'head')
 for (const s of sides) box('eye', s * 2.7, 10.2, -11, 2, 2, 1)
 bone('snout', 0, 6.8, -13, 'head')
 box('snout', 0, 6.8, -15, 4, 3, 4)
 for (const s of sides) for (const e of [-1, 1]) box('whisker', s * 3.4, 6.6 + e * .5, -15.2, 3, 0, 1, {roll: -s * e * 12, yaw: s * 16})
 bone('nose', 0, 6.8, -16.6, 'snout')
 box('snout', 0, 6.8, -17.8, 3, 2, 3)
 box('nose', 0, 7, -19.4, 4, 3, 1)
 bone('jaw', 0, 5, -13.4, 'head')
 box('snout', 0, 4.8, -14.8, 3, 1, 3)
 for (const s of sides) {
  const end = side(s)
  bone('leg_front_' + end, s * 5, 6.6, -4, 'chest')
  beam('coat:leg', [s * 4.6, 7.4, -3.8], [s * 6.6, 3.6, -4], 5, 5)
  bone('shin_front_' + end, s * 6.6, 4, -3.6, 'leg_front_' + end)
  beam('coat:leg', [s * 6.6, 4.2, -3.6], [s * 7.2, 1.6, -5.4], 4, 4)
  bone('foot_front_' + end, s * 7.2, 1.8, -5.4, 'shin_front_' + end)
  within([s * 7.2, 1, -5.4], {yaw: -34 * s}, () => {
   box('spade', 0, .2, -2, 6, 2, 6)
   for (const i of [0, 1, 2, 3]) box('claw', 1.65 * (i - 1.5), -.4, -5.8 + .5 * (i - 1.5) ** 2 / 2, 1, 1, 3, {yaw: -7 * (i - 1.5)})
  })
  bone('leg_rear_' + end, s * 4, 6, 8, 'hips')
  beam('coat:leg', [s * 4, 6.6, 8.6], [s * 4.6, 3.2, 7], 4, 5)
  bone('shin_rear_' + end, s * 4.6, 3.4, 6.8, 'leg_rear_' + end)
  beam('coat:leg', [s * 4.6, 3.6, 6.8], [s * 4.8, 1.2, 9], 3, 3)
  bone('foot_rear_' + end, s * 4.8, 1.2, 9, 'shin_rear_' + end)
  box('toes', s * 4.9, .5, 7.8, 3, 1, 5, {yaw: -12 * s})
 }
 bone('tail_0', 0, 7.4, 12, 'hips')
 within([0, 7.4, 12], {pitch: -26}, () => box('snout', 0, 0, 2, 2, 2, 4))
 bone('tail_1', 0, 9, 15.2, 'tail_0')
 within([0, 9, 15.2], {pitch: -44}, () => box('snout', 0, 0, 1.4, 1, 1, 4))
}

const velvet = ramp('15100f 221917 30241f 43332b 5c483c 7d6553')
// The nap shines in two soft lines beside the spine and turns paler around the eyes and the snout.
const pelt = fur((x, y, z, {side}, [part]) => {
 const wide = Math.abs(x)
 if (part === 'leg') return [velvet, y < 3 ? 1.4 : 2.4]
 if (z < -10.4 && Math.hypot(wide - 2.8, y - 10.2) < 1.9) return [velvet, 5]
 if (z < -12.6) return [velvet, 4]
 if (y < 4.4) return [velvet, 2.6]
 return [velvet, y > 11 && wide > 1.4 && wide < 4.4 ? 4 : y > 10 ? 3 : y > 7 ? 2.2 : 1.6]
}, {seed: 6, long: 6, wide: 2, jag: .8, grain: .4, crisp: .5})
const coats = {
 coat: pelt,
 eye: eye('5c483c'),
 snout: ({side, x, y, W, H}) => ramps.pink[side === 5 ? 1 + (y % 3 === 1) : side === 4 ? (y % 3 ? 4 : 3) : side === 3 ? 2 : y === H - 1 ? 1 : (side === 1 ? y : x) % 3 ? 3 : 2],
 nose: ({side, x, y, W, H}) => side === 1 && y === 1 && (x === 0 || x === W - 1) ? velvet[0] : ramps.pink[side === 5 ? 1 : y === 0 || side === 4 ? 5 : y === H - 1 ? 2 : 4],
 // A broad palm with creases that run up between the fingers.
 spade: ({side, x, y, W, H}) => side === 5 ? ramps.pink[x % 2 ? 1 : 2] : side === 4 ? ramps.pink[y > H - 4 && (x === 1 || x === 4) ? 2 : y > H - 2 ? 5 : y < 1 ? 3 : 4] : ramps.pink[y === H - 1 ? 1 : x % 3 === 1 ? 2 : 3],
 toes: ({side, x, y, H}) => ramps.pink[side === 4 ? y > H - 3 && x === 1 ? 2 : 4 : side === 5 ? 1 : x % 2 ? 2 : 3],
 claw: ({side, y, H}) => ramps.cream[side === 4 ? y > H - 2 ? 5 : 4 : side === 5 ? 1 : side === 1 ? 5 : 3],
 whisker: ({x}) => velvet[5 - x % 2],
 base: face => {
  const {side, x, y, W, H} = face, far = Math.min(x, W - 1 - x), deep = side > 3 ? Math.min(y, H - 1 - y) : 0
  if (far + deep < 3 && far < 2 && deep < 2) return far + deep ? ramps.gold[far && deep ? 2 : 3] : ramps.gold[5]
  return side === 4 && (!far || !deep) ? ramps.wood[5] : surface(ramps.wood, {...face, W: 9, H: 9, x: Math.floor(x / 3), y: 1 + y % 5}, side === 4 ? 0 : -1)
 },
 // Copper wire in even turns.
 coil: ({side, x, y}) => side > 3 ? ramps.gold[2] : ramps.orange[y % 2 ? 0 : 3 + (x === 1)],
 wire: ({side, x, y, W, H}) => {
  if (side !== 0 && side !== 2) return
  const back = side === 0 ? W - 1 - x : x
  return [2, 1, 0][back] === y || back === 1 && y === 2 ? ramps.gold[back ? 3 : 4] : undefined
 }
}

const legs = quadruped({beat: 'trot', knee: -1, hock: 1})
const gait = {reach: 7, duty: .5, lift: 1.7, peel: 16, curl: 10, toe: 6}
// Down strokes of the key, in seconds: long, short, long, a rest, then short, short, long.
const strokes = [[1.1, 1.4], [1.5, 1.6], [1.7, 2], [2.3, 2.4], [2.5, 2.6], [2.7, 3]]
const morse = (t, edge = .05) => strokes.reduce((most, [on, off]) => Math.max(most, Math.min(1, (t - on) / edge + 1, (off - t) / edge)), 0)
const nose = (p, angle, size) => {
 p.turn('snout', 6 * size * Math.cos(angle), 9 * size * Math.sin(angle))
 p.turn('nose', 8 * size * Math.cos(angle - .6), 12 * size * Math.sin(angle - .6))
}
const solid = /^(?!tail|pole|lamp|key)/
const motion = {
 step: .05,
 trail: {
  tail_1: {hz: 3.4, fade: .24, limit: 34, death: {limit: 40}},
  pole: {hz: 4, fade: .14, limit: 7}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'scurry', length: .45, loop: true, travel: true, ...paced(.45, gait)},
  {key: 'telegraph', length: 4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // The nose does the looking: it draws circles in the air, left and then right.
  const t = 4 * u, first = hold(u, .08, .16, .38, .46), second = hold(u, .56, .62, .8, .88)
  p.move('heart', .3 * wave(u, .1), .14 * wave(u, 0, 2) - .14)
  p.turn('chest', .6 * wave(u, .05, 2), 1.5 * second - 1.5 * first)
  p.turn('hips', 0, 1.4 * wave(u, .15))
  p.turn('head', 7 * first + 2 * second + 1.2 * wave(u, .2, 2), 13 * second - 11 * first, 5 * second)
  nose(p, 5 * Math.PI * t * (first ? 1 : -1), Math.max(first, second))
  p.turn('jaw', -4 * second * Math.max(0, wave(u, 0, 10)))
  p.turn('key', -5 * strike(u, .5, .02) - 5 * strike(u, .54, .02))
  p.turn('tail_0', 0, 12 * wave(u, 0, 2))
  stand(p, legs)
  blink(p, t, [.3, 1.96, 2.2, 3.7])
 },
 scurry(p, u) {
  p.move('heart', 0, .35 * wave(u, .1, 2) + 1)
  p.turn('heart', 0, 0, 2.4 * wave(u, .25))
  p.turn('chest', 1.4 * wave(u, .1, 2), 5 * wave(u, .25))
  p.turn('hips', 0, -5 * wave(u, .25))
  p.turn('head', 3 - 1.2 * wave(u, .15, 2), -5 * wave(u, .25), -1.6 * wave(u, .25))
  nose(p, 4 * Math.PI * u, .35)
  p.turn('key', -3 - 3 * wave(u, .1, 2))
  p.turn('tail_0', 4 * wave(u, 0, 2), 14 * wave(u, .1))
  // The spades swing out and forward edge up, bite flat and row back.
  for (const {s, end, at, chain, bend} of legs) {
   const {y, z, pitch} = step(u - at, end === 'front' ? gait : {...gait, reach: 5.6, duty: .4, lift: 1.4, curl: 4}), air = y / gait.lift
   place(p, chain, end === 'front' ? {bend, x: 3.6 * s * air, y, z, pitch, yaw: 14 * s * air, roll: 34 * s * air} : {bend, y, z, pitch})
  }
 },
 telegraph(p, u) {
  const t = 4 * u, listen = hold(t, .1, .5, 3.4, 3.85), still = hold(t, .5, .7, .95, 1.1), nod = hold(t, 3, 3.12, 3.2, 3.36)
  const beat = morse(t - .05, .1), send = morse(t), tilt = 4 * still - 5 * beat - 13 * nod
  p.move('heart', -.8 * listen, -.3 * listen + .3 * beat, .4 * listen)
  p.turn('heart', 5 * listen, 0, 3 * listen)
  p.turn('chest', 2 * listen)
  p.turn('head', 5 * listen + tilt, -7 * listen, -11 * listen)
  nose(p, 9 * t, .25 * listen)
  p.turn('key', -14 * send)
  p.grow('lamp', 1 + .22 * send, 1 + .22 * send, 1 + .22 * send)
  p.turn('tail_0', 0, 7 * listen - 14 * beat)
  p.turn('jaw', -8 * nod)
  stand(p, legs)
  // The left paw swings out and lays its palm on the earphone, where it follows the nods.
  const {chain, bend} = legs.find(({s, end}) => s > 0 && end === 'front'), out = Math.sin(Math.PI * listen)
  place(p, chain, {bend, x: 3 * out - 3 * listen, y: (3.76 + .04 * tilt) * listen - .8 * out, z: -3 * listen, pitch: 14 * listen, yaw: 65 * listen, roll: -86 * listen})
  blink(p, t, [.3, 3.7], .55 * still + nod)
 },
 hit(p, u) {
  p.turn('chest', 5 * blow(u))
  const k = flinch(p, u, legs, {pitch: 4, nod: 10})
  p.turn('snout', -12 * k, 8 * k)
  p.turn('jaw', -14 * k)
  p.turn('key', -10 * k)
  p.turn('tail_0', -16 * k)
 },
 death(p, u) {
  const {rest, shock, thud} = topple(p, u, legs, {height: 7, sag: 1}), fold = smooth((u - .21) / .13), droop = smooth((u - .38) / .16)
  // The lower spade folds under the chest and the upper one drops over the belly, so the flank lies on the floor.
  p.move('leg_front_right', -.8 * fold, -.8 * fold)
  p.turn('leg_front_right', 0, 0, 22 * fold)
  p.move('foot_front_right', 0, -.5 * fold)
  p.turn('foot_front_right', 0, -34 * fold, -34 * fold)
  p.turn('leg_front_left', 0, 0, -26 * droop)
  p.turn('foot_front_left', 0, 0, -72 * droop)
  p.turn('leg_rear_right', 0, 0, 12 * fold)
  p.land(smooth((u - .15) / .07), solid)
  p.turn('snout', -6 * shock - 12 * rest, 0, 0)
  p.turn('nose', -14 * rest)
  p.turn('jaw', -12 * rest)
  p.turn('key', -10 * thud - 8 * rest + 6 * ring(1.8 * u, .85, 4, 6))
  p.turn('tail_0', -30 * shock + 16 * rest)
 }
}

export default {
 id: 'telegraph_mole',
 story: 'A mole listens to the telegraph wires through brass earphones and taps the replies on a key strapped to its back. It has never seen who it talks to.',
 role: 'Creature', health: 12, collision: {width: .8, height: .8}, yaw: .66, pitch: .26,
 egg: ['#43332b', '#ee9ca3'], build, coats, motion
}
