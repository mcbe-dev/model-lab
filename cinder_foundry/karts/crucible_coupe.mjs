import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, noise, pick, rim, metal, molten} from '../brushes.mjs'
import {wave, smooth, hold, bounce} from '../curves.mjs'
import {band} from '../machines/parts.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, stack, driftKit, spring, booster} from './parts.mjs'

const {sin, PI, hypot} = Math
const {iron, slate, steel, red, ivory, lava} = ramps

export function model(creature) {
 const {bone, box} = creature('crucible_coupe', {
  ...vehicle,
  story: 'A heavy kart built around a cracked crucible. The pot still holds a puddle of melt under the hood, so it runs warm on the coldest night and leaves a glow on the track.',
  health: 46, collision: {width: 1.5, height: 1},
  kart: {kind: 'car', seat: [0, -.1, .15], nitro: [5, 1]}
 })
 bone('heart', 0, 5, 0, null)
 box('iron', 0, 2.5, 0, 15, 1, 28)
 box('iron', 0, 3, -16, 10, 1, 5)
 box('iron', 0, 3, 15, 10, 1, 3)
 box('steel', 0, 3, -3.75, 18, 1, 2)
 box('steel', 0, 4.25, -11, 19, 1, 1)
 box('steel', 0, 5.25, 12, 19, 1, 1)
 box('stripes', 0, 3.5, -19, 18, 3, 2)
 box('stripes', 0, 3.5, 17, 16, 3, 2)
 for (const s of sides) box('cc_head', s * 6.25, 6.5, -19, 3, 3, 2)

 bone('body', 0, 6, 0)
 // The hood is the crucible: a solid octagon wall, a hollow rim around the melt and a lip.
 box('cc_pot:0', 0, 8.25, -11.5, 12, 6, 5)
 box('cc_pot:1', 0, 8.25, -11.5, 5, 6, 12)
 box('cc_pot:2', 0, 8.25, -11.5, 5, 6, 12, {yaw: 45})
 box('cc_pot:3', 0, 8.25, -11.5, 5, 6, 12, {yaw: -45})
 band(box, 'cc_rim', 0, 11.5, -11.5, 14, 2, 3, 'y')
 box('cc_lip', 0, 12, -19, 4, 2, 4, {pitch: -8})
 // It hangs by its trunnions in two arms that end on the spring towers.
 for (const s of sides) {
  box('steel', s * 7.5, 12, -8, 1, 2, 9)
  box('hub:0', s * 7.75, 12, -11.5, 1, 3, 3)
  box('plate', s * 8, 10, -3.5, 3, 2, 3)
  box('guard', s * 7.25, 7, 3.5, 3, 5, 11)
  box('stripes', s * 7.25, 10, 4, 3, 1, 9)
 }
 box('guard', 0, 7, -5, 12, 5, 1)
 box('slate', 0, 12, -4.25, 2, 2, 1)
 box('cc_dial', 5.5, 13, -4, 3, 3, 1)
 box('slate', 0, 5, 3, 8, 2, 7)
 box('cc_seat', 0, 10.5, 7.5, 9, 9, 2, {pitch: 12})
 // Engine: canister bays in the sides, a framed port, tail lamps and a blower on the deck.
 box('cc_block', 0, 10, 12.5, 13, 8, 7)
 box('cc_deck', 0, 14.5, 12.5, 14, 1, 8)
 // The booster sleeps in the solid block. Four bars frame the port that is painted on its back.
 for (const e of sides) {
  box('steel', 0, 9 + e * 3.25, 16.25, 9, 1, 1)
  box('steel', e * 4, 9, 16.25, 1, 6, 1)
 }
 for (const s of sides) {
  box('cc_tail', s * 5.5, 11.5, 17, 3, 3, 2)
  box('copper', s * 7, 12.5, 15.5, 1, 6, 1)
  box('copper', s * 6.5, 15.5, 15.5, 2, 1, 1)
 }
 box('cc_duct', 0, 18, 15.5, 7, 3, 2)
 box('cc_duct', 0, 18, 15.5, 3, 7, 2)
 for (const roll of [45, -45]) box('cc_duct', 0, 18, 15.5, 7, 3, 1, {roll})

 bone('melt', 0, 11.5, -11.5, 'body')
 box('cc_melt', 0, 11.5, -11.5, 10, 1, 6)
 box('cc_melt', 0, 11.5, -11.5, 6, 1, 10)
 bone('fan', 0, 18, 17, 'body')
 box('ivory', 0, 18, 17, 5, 1, 1)
 box('ivory', 0, 18, 17, 1, 5, 1)
 box('copper', 0, 18, 17.25, 2, 2, 1)
 for (const s of sides) stack(bone, box, side(s), s * 5.5, 16.5, 14.5, 'body')
 booster(bone, box, {y: 9, z: 13, canister: [4.5, 12.5, 12, 2, 2, 5]})
 bone('hatch', 0, 15, 12.5, 'body')
 box('plate', 0, 15.5, 11, 3, 1, 3)
 bone('steering', 0, 12, -3.5, 'body')
 box('slate', 0, 14, -3.5, 6, 1, 1)
 box('slate', 0, 10, -3.5, 6, 1, 1)
 for (const s of sides) box('slate', s * 3, 12, -3.5, 1, 5, 1)
 box('red', 0, 12, -3.5, 2, 2, 1)
 box('steel', 0, 12, -3.5, 5, 1, 1)
 for (const s of sides) {
  spring(bone, box, 'front_' + side(s), s * 8, 3.5, -3.75, 6)
  spring(bone, box, 'rear_' + side(s), s * 5.75, 5, 17, 5)
 }

 for (const s of sides) {
  // The fender turns with the wheel. One stay carries it from the steering pin.
  bone('knuckle_front_' + side(s), s * 11, 4.75, -11)
  box('steel', s * 8.25, 7.75, -11, 1, 6, 1)
  for (const a of [-45, 0, 45]) {
   const t = a * PI / 180
   box('red', s * 11.5, 4.75 + 5.9 * Math.cos(t), -11 + 5.9 * sin(t), 4, 1, 5, {pitch: a})
  }
  bone('wheel_front_' + side(s), s * 11, 4.75, -11, 'knuckle_front_' + side(s))
  tire(box, s * 11, 4.75, -11, 4, 9, s)
  bone('wheel_rear_' + side(s), s * 11, 5.25, 12)
  tire(box, s * 11, 5.25, 12, 4, 10, s)
 }
 driftKit(bone, box, 11, 5.25, 12)
}

// The melt lags behind the kart: it piles up at the back under power, at the front under the
// brakes and on the outside of a turn, and it slaps back once when the push ends.
const slosh = (p, pitch, roll = 0) => p.turn('melt', pitch, 0, roll)
export const motion = {
 engine(p, u) { p.turn('fan', 0, 0, 1080 * u) },
 idle: (p, u) => slosh(p, wave(u), wave(u, .25)),
 drive: (p, u) => slosh(p, -1 + 1.2 * wave(u), .8 * wave(u, .3)),
 reverse: (p, u) => slosh(p, 1 + 1.2 * wave(u), .8 * wave(u, .3)),
 accelerate: (p, u) => slosh(p, -3.5 + .7 * wave(u)),
 brake: (p, u) => slosh(p, 3.5 + .7 * wave(u)),
 steer_left: (p, u) => slosh(p, 0, -3 + .7 * wave(u)),
 steer_right: (p, u) => slosh(p, 0, 3 - .7 * wave(u)),
 drift_left: (p, u) => slosh(p, 0, -4 + wave(u, 0, 2)),
 drift_right: (p, u) => slosh(p, 0, 4 - wave(u, 0, 2)),
 airborne: (p, u) => slosh(p, 1.5 * wave(u) * (1 - u)),
 land: (p, u) => slosh(p, 4.5 * bounce(u, .42, .24) - 2.5 * bounce(u, .74, .22)),
 start: (p, u) => slosh(p, -4.5 * hold(u, .72, .82, .9, 1), 1.5 * wave(u, 0, 4) * hold(u, .1, .2, .6, .72)),
 boost: (p, u) => slosh(p, -5 * hold(u, .18, .3, .72, .84) + 3 * bounce(u, .9, .1)),
 nitro: (p, u) => slosh(p, -5 * hold(u, .2, .28, .8, .88) + 3 * bounce(u, .93, .07)),
 item: (p, u) => slosh(p, -3.5 * bounce(u, .36, .18) + 2 * bounce(u, .64, .18)),
 showoff: (p, u) => slosh(p, 2.5 * wave(u, 0, 5) * hold(u, .1, .2, .5, .6), -3.5 * sin(2 * PI * smooth((u - .62) / .34)) * hold(u, .6, .66, .9, .97)),
 spin: (p, u) => slosh(p, 4 * sin(PI * u) * wave(u, 0, 2), 4 * sin(PI * u) * wave(u, .25, 2)),
 slip: (p, u) => slosh(p, 0, 4.5 * sin(4 * PI * (u - .06)) * (1 - u) ** 1.2 * smooth(u / .12)),
 bump: (p, u) => slosh(p, 5 * hold(u, .04, .16, .2, .42) - 3 * bounce(u, .54, .16) + 1.5 * bounce(u, .8, .14)),
 launch: (p, u) => slosh(p, 4.5 * bounce(u, .69, .07) - 3 * bounce(u, .84, .07), 3 * hold(u, .1, .2, .45, .58)),
 respawn: (p, u) => slosh(p, 4.5 * bounce(u, .49, .08) - 3 * bounce(u, .65, .08) + 1.5 * bounce(u, .8, .08)),
 finish: (p, u) => slosh(p, 0, (-4 + .8 * wave(u, 0, 3)) * hold(u, .04, .16, .84, .98)),
 hit: (p, u) => slosh(p, 0, 4 * sin(2 * PI * u) * (1 - u)),
 death(p, u) {
  const level = smooth((u - .15) / .45)
  slosh(p, 0, -3 * level)
  p.move('melt', 0, -.25 * level)
 }
}

// Glowing cracks for one 5 by 6 wall of the pot. The first map is the run below the lip.
const cracks = ['..2.. ..2.. ..1.. ..1.. ..... .....', '..1.. ..2.. .12.. .1... .21.. ..1..', '..... 1.... .2... ..21. ...1. ...2.', '.1... .2.1. ..2.. .1.1. 1.... .....', '....1 ...2. ...1. ..... .1... ..2..'].map(map => map.split(' '))
export const styles = {
 ...wheelStyles,
 cc_pot(f, bar) {
  const {x, y, W, side} = f
  if (side === 4) return pick(lava, .4 + noise(x, y, f, 3))
  if (side === 5 || W !== 5) return metal(slate, 1, f)
  const crack = cracks[side === 1 && bar === 1 ? 0 : 1 + (bar + (side > 1 ? 2 : 0)) % 4][y]?.[x]
  if (crack === '2') return lava[3]
  if (crack === '1') return lava[1]
  return y === 0 ? slate[1] : metal(slate, 3, {...f, y: y + 1})
 },
 // Rim: worn steel outside, heat colours on the inner edge.
 cc_rim(f) {
  const {x, y, side} = f
  if (side === 3) return molten(f, 1 + y)
  if (side === 4 && y === 0) return lava[noise(x, y, f, 5, 1) > .5 ? 1 : 0]
  return metal(steel, side === 1 && y === 1 ? 2 : 3, f)
 },
 cc_lip(f) {
  const {x, y, W, side} = f, middle = x > 0 && x < W - 1
  if (middle && side === 4) return molten(f, 4.2 - (f.H - 1 - y) * .3)
  if (middle && side === 1 && y === 0) return lava[2]
  return metal(steel, 2, f)
 },
 cc_melt(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return molten(f, 2)
  const r = hypot(x + .5 - W / 2, y + .5 - H / 2), n = noise(x, y, f, 9, 2)
  return n > .86 ? lava[1] : pick(lava, 5.4 - r * .55 + (n - .5) * 1.8)
 },
 cc_head(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(slate, 3, f)
  return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? steel[4] : pick(lava, x === 1 && y === 1 ? 6 : 5 - y * .5)
 },
 cc_tail(f) {
  const {x, y, side} = f
  if (side !== 3) return metal(steel, 2, f)
  return y === 0 ? steel[4] : lava[x === 1 ? 3 : 1]
 },
 cc_dial(f) {
  const {x, y, side} = f
  if (side !== 3) return metal(steel, 2, f)
  return x === 1 && y === 1 ? iron[0] : x === 2 && y === 0 ? red[4] : ivory[y === 2 ? 3 : 5]
 },
 cc_seat(f) {
  const {x, y, W, H, side} = f
  if (side !== 1 || x < 2 || x > W - 3 || y < 1 || y > H - 2) return metal(red, 3, f)
  return y % 3 === 0 ? slate[0] : metal(slate, 2, {...f, y: 1})
 },
 // Engine block: a framed bay for each canister, cooling fins everywhere else.
 cc_block(f) {
  const {x, y, W, side} = f
  if (side > 3) return metal(iron, 2, f)
  const across = Math.abs(x + .5 - W / 2)
  if (side === 3 && across < 3.6 && y > 1) return across < 1.6 && y > 3 && y < 6 ? lava[y === 4 ? 1 : 0] : iron[noise(x, y, f, 7) < .7 ? 0 : 1]
  if (side % 2 === 0 && y < 4) return y === 3 || x === 0 || x === W - 1 ? steel[y === 3 ? 3 : 2] : iron[y === 0 ? 0 : 1]
  return y % 2 ? iron[1] : metal(iron, 3, {...f, y: 1})
 },
 cc_deck(f) {
  const {x, y, W, side} = f
  if (side !== 4 || rim(f) === 0) return metal(red, 3, f)
  return Math.abs(x + .5 - W / 2) > 1.6 && y % 2 === 1 ? iron[x % 3 ? 1 : 0] : metal(red, 3, f)
 },
 cc_duct(f) {
  const {x, y, W, H, side} = f
  if (side !== 3 && side !== 1) return metal(red, 3, f)
  const edge = W > H ? Math.min(x, W - 1 - x) : Math.min(y, H - 1 - y)
  return edge === 0 ? metal(red, 4, f) : side === 1 ? metal(red, 3, f) : iron[edge === 1 ? 1 : 0]
 }
}
