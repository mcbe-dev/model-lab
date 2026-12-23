import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, strike, smooth, fall, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, level, paced} from '../gait.mjs'
import {blink, glance, blow, flinch} from './acts.mjs'
import {ramps, clamp, surface} from '../tones.mjs'
import {bolt} from '../motifs.mjs'
import {fur, eye, paw, ramp} from './coats.mjs'
import {limb} from './parts.mjs'

const ends = [['front', -7.2], ['rear', 12.4]], middle = 2.7
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 9.5, 2, null)
 box('coat', 0, 10.1, 3, 9, 8, 9)
 bone('hips', 0, 10, 6)
 box('coat', 0, 10.3, 10.9, 10, 9, 9)
 bone('chest', 0, 9.5, -1)
 box('coat:chest', 0, 9.9, -4.8, 10, 10, 9)
 box('coat', 0, 5.2, -5.4, 3, 2, 7)
 within([0, 9.2, -9.9], {pitch: -14}, () => box('coat:chest', 0, 0, 0, 7, 8, 3))
 // Saddle cloth, two straps over the back and a girth. The bags hang from the straps.
 bone('saddle', 0, 14, middle)
 box('cloth', 0, 14.9, middle, 11, 1, 11)
 box('strap', 0, 10.1, middle, 10, 10, 2)
 for (const e of sides) box('strap', 0, 15.7, middle + e * 3.4, 12, 1, 2)
 for (const s of sides) {
  bone('bag_' + side(s), s * 5.5, 15.2, middle, 'saddle')
  box('bag:' + s, s * 7.8, 9.7, middle, 4, 10, 12)
  box('flap', s * 7.9, 13.7, middle, 5, 4, 10)
  for (const e of sides) {
   box('strap', s * 10.6, 12.9, middle + e * 3.4, 1, 5, 2)
   box('buckle', s * 11, 11.6, middle + e * 3.4, 1, 3, 3)
  }
  within([s * 8, 16.4, middle - 3], {roll: -5 * s, pitch: 9}, () => box('letter', 0, 0, 0, 1, 5, 5))
  within([s * 7.4, 16, middle + 1.6], {roll: 4 * s, pitch: -7}, () => box('letter', 0, 0, 0, 1, 4, 5))
 }
 bone('neck', 0, 12, -7, 'chest')
 beam('coat', [0, 11.4, -6.8], [0, 17.8, -12], 6, 6)
 within([0, 12.4, -13], {pitch: 24}, () => box('coat:dewlap', 0, 0, 0, 4, 7, 3))
 bone('head', 0, 16.5, -11, 'neck')
 box('coat', 0, 19.1, -14.6, 9, 8, 9)
 within([0, 19.6, -10], {pitch: 20}, () => box('coat', 0, 0, 0, 5, 5, 4))
 box('coat:muzzle', 0, 16.8, -22, 5, 5, 7)
 for (const s of sides) within([s * 2.6, 15.1, -21.8], {roll: 8 * s}, () => box('coat:flew', 0, 0, 0, 2, 6, 6))
 box('nose', 0, 18.9, -25.4, 3, 2, 2)
 bone('jaw', 0, 14.8, -17.8, 'head')
 box('jaw', 0, 13.8, -20.7, 3, 1, 6)
 box('tongue', 0, 14.5, -20.5, 2, 1, 5)
 bone('eyes', 0, 21, -19.2, 'head')
 for (const s of sides) box('eye', s * 3.2, 21, -18.9, 2, 3, 1)
 for (const s of sides) box('lid', s * 3.4, 19.3, -19.15, 2, 1, 1, {roll: -10 * s})
 for (const s of sides) box('coat:brow', s * 3.2, 22.5, -19, 3, 1, 2, {roll: -16 * s})
 // Postman's cap: a band, a wide soft crown, a lacquered peak and a brass badge.
 bone('cap', 0, 23, -13, 'head')
 within([0, 23.2, -14.4], {pitch: 4}, () => {
  box('navy', 0, .6, 0, 8, 2, 8)
  box('crown', 0, 2.4, .2, 10, 2, 10)
  box('ink', 0, .2, -5.1, 7, 1, 3, {pitch: -14})
  box('badge', 0, 1.6, -5, 3, 3, 1)
 })
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.6, 21, -12.8, 'head')
  box('coat:ear', s * 5.2, 18.8, -12.8, 2, 6, 3)
  bone('lap_' + side(s), s * 5.9, 16.2, -12.8, 'ear_' + side(s))
  box('coat:ear', s * 6, 13.7, -12.9, 1, 6, 4)
 }
 for (const s of sides) for (const [name, z] of ends) {
  const x = s * 4.2, rear = name === 'rear', limbName = '_' + name + '_' + side(s)
  const hip = [x, rear ? 10 : 9.5, z], knee = rear ? [x, 4.8, z + 1.8] : [x, 4.9, z - 1.2], ankle = rear ? [x, 1.7, z + .2] : [x, 1.7, z]
  bone('leg' + limbName, ...hip, rear ? 'hips' : 'chest')
  if (rear) beam('coat', [x, 10.8, z - .4], [x, 4.6, z + 1.5], 5, 6)
  else beam('coat:leg', [x, 10.6, z + .4], knee, 5, 5)
  bone('shin' + limbName, ...knee, 'leg' + limbName)
  beam('coat', [knee[0], knee[1] + .4, knee[2]], ankle, 4, 4)
  bone('foot' + limbName, ...ankle, 'shin' + limbName)
  box('sock', x + s * .3, 1, ankle[2] - 1, 5, 2, 6, {yaw: -8 * s})
 }
 bone('tail_0', 0, 13.2, 14.6, 'hips')
 within([0, 13.2, 14.6], {pitch: -34}, () => box('coat', 0, 0, 2, 4, 3, 6))
 bone('tail_1', 0, 15.9, 18.6, 'tail_0')
 within([0, 15.9, 18.6], {pitch: -56}, () => box('coat', 0, 0, 2, 3, 3, 6))
 bone('tail_2', 0, 19.8, 21.2, 'tail_1')
 within([0, 19.8, 21.2], {pitch: -76}, () => box('coat:tip', 0, 0, 1.8, 2, 2, 5))
}

const black = ramp('17121a 241b21 33272b 443437 594548 725b5c'), russet = ramp('431f12 5e2d18 7b3e1f 98522a b3683a ca8250')
const pelt = fur((x, y, z, {side}, [part]) => {
 const wide = Math.abs(x)
 if (part === 'tip') return ['cream', 4]
 if (part === 'ear') return [russet, y > 19 ? 3.6 : y < 12.4 ? 1.8 : 2.8]
 if (z > 14 && y > 12.6) return [black, 2.8]
 if (part === 'muzzle' || part === 'flew') return ['cream', y < 14 ? 3.2 : 4]
 if (part === 'dewlap') return ['cream', 3.6]
 if (part === 'brow') return ['orange', 4.4]
 if (z < -10.1 && y > 14.8) return wide < 1 + Math.max(0, 20 - y) * .5 && z < -13 ? ['cream', 4] : ['orange', y > 21 ? 3.6 : 2.8]
 if (y < 5.4 || side === 5 || z < -8.8 && wide < 4 && y < ({chest: 11, leg: 0}[part] ?? 15)) return ['cream', 3.6]
 if (z < -2.6 && y < 7.6) return ['cream', 3.6]
 if (y > 10.4 + 1.6 * Math.sin(z * .42 + 1) + (z < -5 ? 1.4 : 0)) return [black, 2.6]
 return ['orange', y > 8.6 ? 3 : 2.4]
}, {seed: 4})
const sign = bolt(7, 7, 0)
const coats = {
 coat: pelt,
 sock: paw('cream', 4, 3),
 eye: eye('6b3a1e'),
 lid: () => ramps.red[3],
 crown: face => surface(ramps.navy, face),
 bag: (face, [s]) => {
  const {side, x, y, W, H} = face, level = side === (s > 0 ? 2 : 0) ? sign(x - 3, y - 3) : 0
  if (level > 0) return ramps.bolt[clamp(1 + level * 4.2)]
  if (level < 0) return ramps.red[0]
  if (side < 4 && y === H - 2 && x % 2) return ramps.gold[2]
  return surface(ramps.red, face, side < 4 && (x === 0 || x === W - 1 || y === H - 1) ? -1 : 0)
 },
 flap: face => face.side < 4 && face.y === face.H - 1 ? ramps.gold[3] : surface(ramps.red, face, 1),
 strap: face => surface(ramps.leather, face, 1),
 buckle: face => face.x === 1 && face.y === 1 && face.W === 3 && face.H === 3 ? ramps.ink[0] : surface(ramps.gold, face),
 badge: face => surface(ramps.gold, face, face.x === 1 && face.y === 1 ? 1 : 0),
 cloth: face => surface(ramps.navy, face),
 // Airmail: a striped edge along the top and a red stamp in the corner.
 letter: face => {
  const {side, x, y, W} = face
  if (side < 4 && y === 0 || side === 4) return [ramps.red[3], ramps.cream[5], ramps.navy[3], ramps.cream[5]][(side === 4 ? y : x) % 4]
  return W > 3 && x === W - 2 && y === 2 ? ramps.red[3] : ramps.cream[(x + y) % 3 ? 5 : 4]
 },
 nose: face => surface(ramps.ink, face),
 jaw: face => surface(ramps.cream, face),
 tongue: face => surface(ramps.pink, face)
}

const ambling = quadruped({beat: 'amble'}), reach = 6, duty = .62
const tail = (p, pitch, yaw) => {
 p.turn('tail_0', pitch, yaw)
 p.turn('tail_1', pitch * .7, yaw * .8)
 p.turn('tail_2', pitch * .5, yaw * .6)
}
// Swings both bags away from the ribs.
const bags = (p, out, pitch = 0) => sides.forEach(s => p.turn('bag_' + side(s), pitch, 0, s * out))
const ears = (p, pitch, out = 0) => sides.forEach(s => p.turn('ear_' + side(s), pitch, 0, s * out))
const ear = {hz: 2.8, fade: .2, limit: [40, 40, 16], hang: true}, lap = {hz: 3.4, fade: .22, limit: [40, 40, 14], hang: true}, bag = {hz: 2.6, fade: .24, limit: [7, 7, 4]}
const motion = {
 step: .05,
 trail: {
  ear_left: ear, ear_right: ear, lap_left: lap, lap_right: lap, bag_left: bag, bag_right: bag,
  tail_1: {hz: 2.6, fade: .3, limit: 26}, tail_2: {hz: 3, fade: .26, limit: 26}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'waddle', length: .9, loop: true, travel: true, ...paced(.9, {reach, duty})},
  {key: 'sniff', length: 3.8, gesture: true}, hit(), death(1.9)
 ],
 idle(p, u) {
  // Shifts its weight, looks round once and lets out a long sigh.
  const look = glance(u, .1, .17, .36, .46), sigh = hold(u, .56, .63, .68, .84)
  p.move('heart', .5 * wave(u, .1), .14 * wave(u, 0, 2) - .2 - .7 * sigh)
  p.turn('heart', 0, 0, .9 * wave(u, .1))
  p.turn('chest', .9 * wave(u, .05, 2) + 1.5 * hold(u, .5, .56, .57, .64))
  p.turn('neck', 1.4 * wave(u, .1, 2) + 3 * look - 7 * sigh, 9 * look)
  p.turn('head', -2 * look + 4 * sigh - 2 * strike(u, .24, .02) - 2 * strike(u, .29, .02), 15 * look, -5 * look)
  bags(p, 1.5 + 1.2 * sigh)
  tail(p, 3 * wave(u, .2) - 7 * sigh, 9 * wave(u, .1))
  stand(p, ambling)
  blink(p, 4 * u, [.5, 1.7, 3.5], .7 * hold(u, .56, .63, .7, .8))
 },
 waddle(p, u) {
  // Rolls from side to side over the standing legs, head low, bags and ears a beat behind.
  p.move('heart', .7 * wave(u, .06), -.5 - .35 * Math.cos(4 * Math.PI * (u - .12)))
  p.turn('heart', 0, 0, -4.5 * wave(u, .06))
  p.turn('chest', 1.2 * wave(u, .1, 2), 3 * wave(u, .22))
  p.turn('hips', -1.2 * wave(u, .14, 2), -4 * wave(u, .22), -2 * wave(u, .06))
  p.turn('neck', -9 - 3 * wave(u, .16, 2), -2 * wave(u, .22))
  p.turn('head', 7 + 2.4 * wave(u, .24, 2), -1.5 * wave(u, .22), 3 * wave(u, .1))
  bags(p, 3)
  tail(p, 4 * wave(u, .1, 2), -12 * wave(u, .12))
  walk(p, u, ambling, {reach, duty, lift: 1.7, peel: 18, curl: 8, toe: 8})
 },
 sniff(p, u) {
  // Nose to the floor, two wide sweeps, a stop on the scent and a proud look up.
  const down = hold(u, .02, .14, .6, .71), sweep = hold(u, .13, .19, .46, .54), found = hold(u, .5, .54, .62, .67)
  const up = hold(u, .63, .73, .87, .98), proud = hold(u, .55, .66, .86, .98), side = sweep * wave(u, .14, 5) + .45 * found
  const puff = down * (.5 + .5 * wave(u, 0, 19)) * (1 - found) + strike(u, .55, .016) + strike(u, .59, .016)
  p.move('heart', -.4 * side, .3 * down + .3 * up * wave(u, 0, 11), .5 * down - .4 * up)
  p.turn('heart', -7 * down + 2.5 * up)
  p.turn('chest', 0, 2.5 * side)
  p.turn('hips', 0, 6 * proud * wave(u, .04, 11) - 1.5 * side)
  p.turn('neck', -55 * down + 9 * up, 14 * side)
  p.move('neck', 0, .9 * down, -2.4 * down)
  level(p, 'head', 2.2 * puff - 25 * down + 21 * up, 27 * side, 4 * side - 10 * up)
  p.turn('jaw', -17 * up - 2 * up * wave(u, 0, 13))
  bags(p, 2 + 2 * down)
  tail(p, 12 * down * (1 - proud), 26 * proud * wave(u, 0, 11))
  stand(p, ambling)
  blink(p, 3.8 * u, [1.9, 2.95], .45 * sweep)
 },
 hit(p, u) {
  const k = flinch(p, u, ambling, {drop: .8, nod: 10, turn: 9})
  p.turn('neck', 6 * k)
  bags(p, 2 + 9 * Math.max(0, k))
  p.turn('jaw', -12 * k)
  tail(p, 16 * k, 0)
 },
 death(p, u) {
  // The front gives way and the chin hits the floor, then the hips flop down and all four legs slide out flat.
  const shock = blow(Math.min(1, u / .2)), kneel = fall((u - .13) / .17), flop = fall((u - .27) / .17), rest = smooth((u - .46) / .2)
  const thud = strike(u, .34, .05) + .8 * strike(u, .5, .06), chin = fall((u - .16) / .2) - .1 * strike(u, .42, .05)
  p.move('heart', .5 * shock, -2.4 * kneel - 1.7 * flop, 1.2 * shock)
  p.turn('heart', 5 * shock - 13 * kneel * (1 - flop), 0, 3 * flop)
  p.turn('neck', 6 * shock - 63 * chin - 8 * flop)
  p.move('neck', 0, chin, -2.8 * chin)
  p.turn('head', -8 * shock + 60 * chin + 8 * flop, 9 * rest, 5 * rest)
  p.turn('jaw', -10 * strike(u, .38, .06))
  p.turn('cap', -9 * chin, 0, 4 * rest)
  p.move('cap', 0, .4 * chin, -1.4 * chin)
  bags(p, 2 + 5 * thud + 5 * rest)
  ears(p, 34 * chin, 12 * rest)
  tail(p, 12 * flop + 12 * rest, 12 * rest)
  p.land(smooth((u - .22) / .1), /^(heart|hips|chest|neck|head|bag)/)
  p.move('heart', 0, .7 * thud)
  for (const {chain, s, end, bend} of ambling) {
   const slide = end === 'front' ? kneel : flop
   place(p, chain, {bend, x: (end === 'front' ? 2.6 : 2) * s * slide, y: end === 'front' ? .3 * kneel : 0, z: (end === 'front' ? -4.8 : 7.5) * slide, yaw: -16 * s * slide * (end === 'front' ? 1 : -1), pitch: end === 'front' ? 5 * kneel : -34 * flop})
  }
  blink(p, 0, [], smooth((u - .52) / .1))
 }
}

export default {
 id: 'mailbag_basset',
 story: 'A basset hound carries the heavy second-class bags. It walks slowly and has never lost a letter, because it can smell every address.',
 role: 'Creature', health: 22, collision: {width: .9, height: 1.4}, yaw: .7, pitch: .2,
 egg: ['#e48a34', '#b82e2e'], build, coats, motion
}
