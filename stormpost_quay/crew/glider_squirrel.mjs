import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, fall, hold, strike, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {blink, glance, flinch, topple, slacken} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, paw, ramp, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

// The flat tail climbs in an S: [width, length, pitch] of each segment.
const brush = [[4, 4, 12], [6, 5, -48], [6, 5, -112], [5, 4, -62]]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 8, 2, null)
 box('coat', 0, 8.4, 1.8, 6, 6, 6)
 bone('hips', 0, 8, 4.4)
 within([0, 8.2, 6.4], {pitch: 14}, () => box('coat', 0, 0, 0, 7, 7, 5))
 within([0, 7.4, 9], {pitch: 26}, () => box('coat', 0, 0, 0, 5, 5, 2))
 bone('chest', 0, 8, -.6)
 within([0, 7.6, -2.8], {pitch: -10}, () => box('coat', 0, 0, 0, 6, 5, 5))
 // A brass letter tube hangs under the red neckerchief.
 box('tube', 0, 6.2, -6, 5, 2, 2)
 for (const s of sides) box('gold', s * 3, 6.2, -6, 1, 3, 3)
 bone('neck', 0, 9, -3.6, 'chest')
 within([0, 8.8, -4.4], {pitch: -34}, () => box('kerchief', 0, 0, 0, 7, 6, 2))
 box('kerchief', 0, 11, -2.6, 2, 2, 2)
 for (const s of sides) {
  bone('scarf_' + side(s), s * .6, 11.4, -1.8, 'neck')
  within([s * .6, 11.4, -1.8], {pitch: -16, yaw: s * 20}, () => box('kerchief:end', s * .4, 0, 1.6, 2, 1, 4))
 }

 bone('head', 0, 9.6, -4.4, 'neck')
 box('face', 0, 10, -7.5, 9, 6, 6)
 for (const s of sides) within([s * 4, 8.4, -8.4], {yaw: s * 18, roll: s * -14}, () => box('face:cheek', 0, 0, 0, 2, 3, 4))
 box('face:muzzle', 0, 8.3, -11, 4, 2, 2)
 box('nose', 0, 9.3, -12, 2, 1, 1)
 // Goggles: a leather band round the head and two brass rims with thick glass.
 box('leather', 0, 12.1, -7.6, 10, 1, 7)
 within([0, 13.4, -9.8], {pitch: 46}, () => sides.forEach(s => box('goggle', s * 2.1, 0, 0, 4, 4, 1)))
 bone('jaw', 0, 7.4, -10, 'head')
 box('jaw', 0, 7.05, -10.7, 2, 1, 2)
 bone('eyes', 0, 9.9, -10.4, 'head')
 for (const s of sides) box('eye', s * 2.7, 9.9, -10.4, 3, 3, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.4, 12.8, -5.4, 'head')
  within([s * 3.4, 12.8, -5.4], {roll: -16 * s, yaw: s * 12}, () => {
   box('ear', 0, 1, 0, 3, 3, 1)
   box('ear', s * .3, 3, .1, 1, 1, 1)
  })
 }

 for (const s of sides) {
  // The gliding skin lies folded on the flank: the inner half climbs from the belly, the outer half hangs down over it.
  bone('skin_' + side(s), s * 2.8, 6.2, .8)
  box('skin:in', s * 3.6, 7.4, .8, 1, 4, 7)
  bone('hem_' + side(s), s * 4.1, 9.4, .8, 'skin_' + side(s))
  box('skin:out', s * 4.6, 6.9, .8, 1, 5, 8)
  // The skin runs on along the back of the arm and the front of the thigh.
  const shoulder = [s * 2.4, 6.6, -3], elbow = [s * 2.6, 3.8, -1.8], wrist = [s * 2.5, 1.2, -3]
  bone('leg_front_' + side(s), ...shoulder, 'chest')
  beam('coat', [s * 2.3, 7.4, -3.2], elbow, 2, 3)
  box('skin:fin', s * 2.7, 4.8, -.6, 1, 3, 3)
  bone('shin_front_' + side(s), ...elbow, 'leg_front_' + side(s))
  beam('coat', [s * 2.6, 4.2, -1.8], wrist, 2, 2)
  box('skin:fin', s * 2.7, 3, -.6, 1, 2, 3)
  bone('foot_front_' + side(s), ...wrist, 'shin_front_' + side(s))
  box('paw', s * 2.5, .5, -4, 3, 1, 3)
  const hip = [s * 2.4, 7, 6.6], knee = [s * 2.7, 4.2, 4.8], ankle = [s * 2.6, 1.2, 7.2]
  bone('leg_rear_' + side(s), ...hip, 'hips')
  beam('coat', [s * 2.5, 8.6, 7.2], [s * 2.7, 3.8, 5.4], 3, 5)
  bone('shin_rear_' + side(s), ...knee, 'leg_rear_' + side(s))
  beam('coat', [s * 2.7, 4.2, 5], ankle, 2, 2)
  box('skin:fin', s * 2.8, 2.9, 4, 1, 2, 3)
  bone('foot_rear_' + side(s), ...ankle, 'shin_rear_' + side(s))
  box('paw', s * 2.6, .5, 5.6, 3, 1, 5)
 }
 let [y, z] = [8.2, 9.4]
 for (const [i, [w, long, pitch]] of brush.entries()) {
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'hips')
  within([0, y, z], {pitch}, () => box(i === 3 ? 'brush:tip' : 'brush', 0, 0, long / 2 - .4, w, 2, long + 1))
  y -= Math.sin(pitch * Math.PI / 180) * (long - .6)
  z += Math.cos(pitch * Math.PI / 180) * (long - .6)
 }
}

// Silver fur with a dark line down the back, and cream below.
const silver = ramp('3a4560 526079 6d7d95 8c9bb0 afbccc d8e1ea')
const coats = {
 coat: fur((x, y, z, {side}) => {
  if (side === 5 || y < (z > 3.6 ? 3 : 5.6)) return [ramps.cream, z > -5 && y < 3.6 ? 4 : 3.4]
  if (y > 9 && Math.abs(x) < 1.1) return [silver, .6]
  return [silver, y > 10 ? 2.2 : y > 7 ? 2.9 : 2]
 }, {seed: 12, long: 4, grain: .8}),
 face: fur((x, y, z, {side}, [part]) => {
  if (part) return [ramps.cream, 4.4]
  if (side === 1) return y < 8.6 || (Math.abs(x) < 1 && y < 10.4) ? [ramps.cream, 4] : [silver, y > 11.6 ? 4 : 1.2]
  return y < 8.6 && z < -6 ? [ramps.cream, 3.6] : [silver, side === 4 || Math.abs(x) < 1 ? 1.6 : 3]
 }, {seed: 14, long: 3, jag: .5, grain: .7, crisp: .7}),
 brush: fur((x, y, z, {side, x: column, W}, [tip]) => {
  const edge = Math.min(column, W - 1 - column)
  if (side < 4 && side % 2 === 0) return [silver, tip ? 5 : 4]
  return tip ? [silver, edge ? 1 : 4.6] : [silver, edge === 0 ? 4.6 : edge === 1 ? 3 : side === 5 ? 4 : 1.2]
 }, {seed: 16, long: 4, jag: 0, grain: .9, crisp: .5}),
 // Silver outside, cream inside, with a red and white hem. The inner half lies turned over, so its sides swap.
 skin: world(({side, x, y, W, H, at}, [part]) => {
  const stripe = ramps[(x >> 1) % 2 ? 'cream' : 'red'], outer = (side === 0) === at[0] < 0
  if (part === 'out' && side < 4 && y >= H - 2) return stripe[y === H - 1 ? 3 : 4]
  if (side === 5) return part !== 'out' ? silver[1] : y >> 1 & 1 ? ramps.cream[3] : ramps.red[2]
  if (side === 4 || side % 2) return silver[side === 4 ? 4 : 2]
  if (outer === (part === 'in')) return ramps.cream[(x + 2 * y) % 5 === 0 ? 3 : y === 0 ? 5 : 4]
  return silver[(y === 0 ? 4 : 3) - ((x + y * 3) % 7 === 0 ? 1 : 0) - (x % 4 === 3 ? 1 : 0)]
 }),
 paw: paw('cream', 3, 3),
 eye: world(({side, x, y, W, at}) => side === 1 ? {w: 'ffffff', d: '120e1a', i: '9a6238'}['wdd ddd did'.split(' ')[y][at[0] < 0 ? x : W - 1 - x]] : '120e1a'),
 nose: ({side, y}) => ramps.pink[side === 4 || !y ? 2 : 1],
 jaw: ({side, x}) => side === 4 ? ramps.pink[1 + x % 2] : tone('cream', side === 5 ? 2 : 4),
 ear: ({side, x, y, W}) => side === 1 && W > 1 && x === 1 && y ? ramps.pink[y > 1 ? 1 : 2] : silver[W === 1 ? 0 : side === 3 ? 1 + (x + y) % 2 : side === 4 || !y ? 4 : 3],
 goggle: ({side, x, y, W, H}) => {
  if (side === 1 && x > 0 && x < W - 1 && y > 0 && y < H - 1) return ramps.lens[x + y === 2 ? 5 : x + y === 3 ? 3 : 1]
  return ramps.gold[side === 4 || (side === 1 && y === 0) ? 5 : side === 5 || y === H - 1 ? 1 : 3]
 },
 tube: ({side, x, y, W}) => side === 5 ? ramps.gold[x % 2] : x === W >> 1 ? ramps.red[side === 4 || !y ? 4 : 2] : ramps.gold[side === 4 ? 5 - x % 2 : y ? 2 : 4],
 kerchief: (face, [end]) => {
  const {side, x, y, W, H} = face
  if (end && (side > 3 ? y === (side === 4 ? 0 : H - 1) : side === 3)) return ramps.cream[4]
  if (side < 4 && H > 3 && (x + y * 2) % 5 === 1) return ramps.cream[4]
  return surface(ramps.red, face)
 }
}

const paws = quadruped({knee: -1, hock: 1})
// A bound: the hands land one after the other, then both hind feet pass them and push.
const bound = paws.map(leg => ({...leg, at: (leg.end === 'front' ? 0 : .44) + (leg.s > 0 ? .07 : 0)}))
const flat = [0, 56, 60, -46]
// Straightens the tail by a share and steers with it.
const tail = (p, share, yaw = 0, pitch = 0) => {
 for (const i of [0, 1, 2, 3]) p.turn('tail_' + i, flat[i] * share + pitch * (i ? .5 : 1), yaw * (i ? .6 : 1))
}
// Opens the skin from the folded flank, 0, to a level wing, 1.
const wings = (p, left, right = left) => {
 for (const [s, share] of [[1, left], [-1, right]]) {
  p.turn('skin_' + side(s), 0, 0, -90 * s * share)
  p.turn('hem_' + side(s), 0, 0, 180 * s * share)
 }
}
const ears = (p, pitch, roll = 0) => {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}
const [reach, duty] = [7, .36]
const loose = {hz: 3, fade: .2, limit: 26}
const motion = {
 step: .05,
 trail: {
  ear_left: {hz: 6, fade: .35, limit: 18, death: {limit: 30}}, ear_right: {hz: 6, fade: .35, limit: 18, death: {limit: 30}},
  tail_1: {hz: 2.6, fade: .3, limit: 22}, tail_2: {hz: 2.8, fade: .28, limit: 24}, tail_3: {hz: 3.2, fade: .26, limit: 26},
  scarf_left: loose, scarf_right: loose
 },
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'scamper', length: .5, loop: true, travel: true, ...paced(.5, {reach, duty})},
  {key: 'glide', length: 3.6, gesture: true}, hit(), death(1.7)
 ],
 idle(p, u) {
  // Never quite still: the head snaps from one sound to the next and the tail flicks.
  const t = 3.6 * u, one = glance(u, .1, .13, .24, .29), two = glance(u, .29, .32, .44, .5), flick = strike(u, .56, .05) + strike(u, .64, .05), sniff = hold(u, .68, .72, .86, .92)
  p.move('heart', .2 * wave(u, .1), .14 * wave(u, 0, 3) - .14 - .3 * flick)
  p.turn('chest', 1.2 * wave(u, .05, 3) + 4 * sniff, 2 * one - 2 * two)
  p.turn('neck', 4 * sniff, 6 * one - 6 * two)
  p.turn('head', 5 * sniff + 3 * sniff * wave(u, 0, 12), 20 * one - 22 * two, -5 * one + 9 * two)
  p.turn('jaw', -5 * sniff * (1 + wave(u, .2, 12)))
  p.turn('ear_left', 0, -20 * strike(u, .2, .03), 6 * two)
  p.turn('ear_right', 0, 20 * strike(u, .8, .03), -6 * one)
  tail(p, 0, 5 * wave(u, .15), -16 * flick + 2 * wave(u, .2, 2))
  wings(p, .02 + .012 * wave(u, .1, 3))
  stand(p, paws)
  blink(p, t, [.4, 1.62, 3, 3.2])
 },
 scamper(p, u) {
  const gather = wave(u, .16), hop = Math.sin(4 * Math.PI * (u - .02))
  p.move('heart', 0, .3 + .5 * hop + .7 * hold(u, .74, .86, .9, 1))
  p.turn('heart', -6 * wave(u, -.06))
  p.turn('chest', -5 * gather)
  p.turn('hips', 8 * gather)
  p.turn('neck', 2 * gather)
  p.turn('head', 4 * wave(u, -.02))
  ears(p, -20, 4)
  tail(p, .5, 0, 8 * wave(u, .2))
  wings(p, .06 + .04 * wave(u, .3))
  walk(p, u, bound, {reach, duty, lift: 1.8, peel: 26, curl: 20})
 },
 glide(p, u) {
  // Gathers, leaps, opens into an X, banks both ways, flares and bounces on all fours.
  const crouch = hold(u, .02, .09, .115, .15), leap = Math.max(0, Math.min(1, (u - .13) / .13)), drop = fall((u - .71) / .085)
  const height = 10 * (1 - (1 - leap) ** 2) * (1 - drop) + .6 * wave(u, .1, 4) * hold(u, .26, .32, .62, .7)
  const open = smooth((u - .165) / .06) * (1 - smooth((u - .735) / .055)), float = hold(u, .26, .33, .62, .69)
  const bank = 24 * Math.sin(5 * Math.PI * (u - .27)) * float, nose = 26 * hold(u, .12, .16, .18, .27) + 30 * hold(u, .63, .7, .735, .79)
  const squash = hold(u, .785, .81, .82, .87), again = strike(u, .9, .035)
  p.move('heart', .22 * bank, height - 1.1 * crouch - 1.1 * squash + .7 * again)
  p.turn('heart', nose - 7 * float - 3 * crouch - 5 * squash, -.4 * bank, -bank)
  p.turn('chest', -4 * crouch, -.2 * bank)
  p.turn('hips', 8 * crouch + 5 * squash - 6 * open)
  p.turn('neck', 6 * crouch + .2 * nose, -.2 * bank)
  p.turn('head', 8 * float - .7 * nose + 6 * squash, -.4 * bank, .7 * bank)
  ears(p, -26 * open - 8 * squash, 4 * open)
  tail(p, open, .7 * bank, -14 * crouch + 5 * float * wave(u, 0, 5) - 16 * hold(u, .64, .7, .74, .79))
  p.turn('tail_0', 0, 0, .5 * bank)
  const tremble = .02 * open * wave(u, 0, 26)
  wings(p, open + tremble, open - tremble)
  p.turn('jaw', -14 * hold(u, .18, .22, .3, .36))
  for (const {chain, bend, s, end} of paws) {
   const front = end === 'front'
   place(p, chain, {bend, y: Math.max(0, height - (front ? .6 : 1.6)), z: front ? 0 : 1.4 * leap * (1 - drop)})
   slacken(p, chain, open, front ? [36, -46, -14] : [-46, 70, -74], 84 * s)
  }
  blink(p, 3.6 * u, [.3], .5 * squash)
 },
 hit(p, u) {
  const k = flinch(p, u, paws, {back: 1, drop: .9})
  ears(p, -26 * k, 6 * k)
  tail(p, 0, 8 * k, -18 * k)
  wings(p, .1 * Math.max(0, k))
  p.turn('jaw', -14 * k)
 },
 death(p, u) {
  const {rest, shock} = topple(p, u, paws, {to: 1, height: 7, sag: .9, solid: /^(?!ear|tail|scarf)/})
  ears(p, -20 * shock - 10 * rest)
  p.turn('jaw', -10 * rest)
  tail(p, .5 * rest, -14 * rest)
  wings(p, .1 * rest, 0)
 }
}

export default {
 id: 'glider_squirrel',
 story: 'A flying squirrel glides the urgent notes from the mooring masts to the counter. It wears goggles for the landings, which are frequent and sudden.',
 role: 'Creature', health: 8, collision: {width: .6, height: .9}, yaw: .68, pitch: .24,
 egg: ['#6e7789', '#ece0cb'], build, coats, motion
}
