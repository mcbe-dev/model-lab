import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, noise, pick, rim, metal, molten} from '../brushes.mjs'
import {bounce} from '../curves.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, driftKit, spring, engine} from './parts.mjs'

const {iron, slate, steel, red, ivory, lava} = ramps

export function model(creature) {
 const {bone, box} = creature('ingot_kart', {
  ...vehicle,
  story: 'The first kart the foundry built for the yard races. A furnace sits behind the seat and a hot grille glows in the nose, and the whole thing weighs less than one of the titan\'s ingots.',
  health: 40, collision: {width: 1.4, height: 1},
  kart: {kind: 'car', seat: [0, -.15, .1], nitro: [5, 1]}
 })
 // Chassis: a plate that narrows between the front wheels, a spring beam, wishbones, a dropped
 // rear axle that passes under the engine, and two bumpers.
 bone('heart', 0, 5, 0, null)
 box('iron', 0, 2.5, 4, 14, 1, 22)
 box('iron', 0, 2.5, -11.5, 10, 1, 9)
 box('ingot_beam', 0, 2.75, -16.75, 16, 1, 2)
 box('ingot_beam', 0, 3.5, 11, 16, 1, 2)
 box('stripes', 0, 4, -19.5, 16, 3, 2)
 box('stripes', 0, 4, 18, 15, 2, 2)
 for (const s of sides) {
  box('slate', s * 4, 3.25, -17.75, 2, 1, 3)
  box('slate', s * 5, 3.25, 16, 2, 1, 4)
  box('steel', s * 7.75, 5, 11, 1, 3, 3)
  for (const e of sides) box('steel', s * 6.75, 3, -11 + e * 1.75, 5, 1, 1, {yaw: s * e * 38})
 }

 bone('body', 0, 6, 0)
 // The hood is one cast ingot: a wide foot, two leaning walls and a narrow stamped top. The
 // walls stand proud of the fire at the front, so they frame it as the mouth of the casting.
 box('ingot_foot', 0, 5.75, -11.5, 12, 1, 11)
 box('ingot_grille', 0, 8.25, -11.25, 9, 5, 10)
 for (const s of sides) box('ingot_cast', s * 4.4, 8, -11.5, 2, 5, 11, {roll: s * 20})
 box('ingot_stamp', 0, 10.75, -11.5, 9, 1, 11)
 for (const s of sides) {
  box('steel', s * 6.25, 9.75, -16.75, 5, 1, 2)
  box('ingot_head', s * 7, 9.75, -18.25, 3, 3, 2)
 }
 // Cockpit
 box('iron', 0, 4.75, 1, 12, 1, 14)
 box('ingot_dash', 0, 10.5, -5.5, 11, 3, 1)
 box('slate', 0, 11.5, -4.75, 2, 2, 1)
 box('ingot_dial', 4.25, 13, -5.25, 3, 3, 1)
 box('slate', 0, 5, 2, 8, 2, 7)
 const lean = {pitch: 12, pivot: [0, 10, 6.5]}
 box('ingot_seat', 0, 10, 6.5, 8, 8, 2, lean)
 box('red', 0, 15, 6.5, 4, 2, 2, lean)
 for (const s of sides) box('red', s * 4.5, 9, 5.75, 1, 6, 3, lean)
 // Racks: an enamel sill, a low rail and two gold bars on each side.
 for (const s of sides) {
  box('guard', s * 7.5, 5.75, 0, 5, 3, 11)
  box('steel', s * 9.75, 8.75, 0, 1, 1, 11)
  for (const e of sides) box('slate', s * 9.75, 7.75, e * 4.75, 1, 1, 1)
 }
 // Engine: one solid block with canister bays in the sides and the port painted on its back.
 box('ingot_block', 0, 10, 12.5, 12, 8, 7)
 for (const e of sides) {
  box('steel', 0, 9 + e * 3.5, 16.25, 9, 1, 1)
  box('steel', e * 4, 9, 16.25, 1, 6, 1)
 }
 for (const s of sides) box('ingot_tail', s * 5.5, 9, 16.5, 2, 4, 1)
 box('ingot_furnace', -.5, 16.25, 12.25, 7, 5, 6)
 box('ingot_door', -.5, 16.25, 15.5, 5, 4, 1)
 box('copper', 1.5, 16.25, 16, 2, 1, 1)
 box('steel', 4, 17.75, 12.5, 2, 2, 2)
 box('copper', -6.5, 8.75, 15.5, 3, 2, 2)
 box('copper', -7, 12, 15.75, 2, 6, 2)
 box('steel', -6.75, 12.75, 15.5, 3, 1, 3)
 bone('exhaust_stack', -7, 15.75, 15.75, 'body')
 box('copper', -7, 15.75, 15.75, 3, 3, 3)
 box('iron', -7, 18, 15.75, 2, 2, 2)
 box('steel', -7, 19.25, 15.75, 3, 1, 3)
 for (let i = 0; i < 3; i++) {
  bone('smoke_stack_' + i, -7, 19.9, 15.75, 'exhaust_stack')
  box('smoke', -7, 21.25, 15.75, 3 - i, 3 - i, 3 - i)
 }
 thruster(bone, box, 9, 13)
 for (const s of sides) {
  bone('nitro_' + side(s), s * 3.75, 12, 11.5, 'body')
  box('stripes', s * 3.75, 12, 11.5, 2, 2, 4)
  box('steel', s * 1.75, 12, 11.5, 4, 1, 1)
  box('lava', s * 3.75, 12, 14, 1, 1, 1)
 }
 // Flywheel: a closed octagon. The upright cross is the spokes, the diagonal one the sunken web.
 bone('flywheel', 5.5, 17.75, 12.5, 'body')
 box('ingot_fly:1', 5.5, 17.75, 12.5, 2, 7, 3)
 box('ingot_fly', 5.5, 17.75, 12.5, 2, 3, 7)
 for (const pitch of [45, -45]) box('ingot_fly:2', 5.5, 17.75, 12.5, 1, 3, 7, {pitch})
 box('copper', 6.75, 17.75, 12.5, 1, 2, 2)
 bone('hatch', -.5, 18.75, 14.5, 'body')
 box('plate', -.5, 19.25, 12.25, 5, 1, 4)
 bone('steering', 0, 11.5, -4, 'body')
 box('slate', 0, 13.5, -4, 6, 1, 1)
 box('slate', 0, 9.5, -4, 6, 1, 1)
 for (const s of sides) box('slate', s * 3, 11.5, -4, 1, 5, 1)
 box('red', 0, 11.5, -4, 2, 2, 1)
 box('steel', 0, 11.5, -4, 5, 1, 1)
 for (const s of sides) {
  bone('load_' + side(s), s * 7.25, 7.25, 0, 'body')
  for (const e of sides) {
   box('ingot_bar', s * 7.25, 8.25, e * 2.75, 4, 2, 5)
   box('ingot_bar', s * 7.25, 9.75, e * 2.75, 2, 1, 3)
  }
  spring(bone, box, 'front_' + side(s), s * 7, 3.25, -16.75, 6)
 }

 for (const s of sides) {
  bone('knuckle_front_' + side(s), s * 10, 4.75, -11)
  bone('wheel_front_' + side(s), s * 10, 4.75, -11, 'knuckle_front_' + side(s))
  tire(box, s * 10, 4.75, -11, 3, 9, s, {hub: 1})
  bone('wheel_rear_' + side(s), s * 10.5, 5.25, 11)
  tire(box, s * 10.5, 5.25, 11, 4, 10, s, {hub: 1})
 }
 driftKit(bone, box, 10.5, 5.25, 11)
}

// The shared booster plus a slide for each stage: the nozzle stays on its rail in the engine and
// the sleeve stays inside the nozzle when both are run out. The canisters ride on arms.
function thruster(bone, box, y, z) {
 bone('booster', 0, y, z, 'body')
 box('steel', 0, y, z, 6, 4, 5)
 box('iron', 0, y, z + 1.5, 5, 5, 1)
 box('slate', 0, y, z - 1, 4, 2, 5)
 bone('booster_ext', 0, y, z + 1, 'booster')
 box('guard', 0, y, z + 1, 4, 3, 2)
 box('copper', 0, y, z + .4, 3, 2, 3)
 ;[['lava', 3, 3], ['lava', 2, 3], ['gold', 2, 2], ['gold', 1, 2]].forEach(([paint, w, d], i) => {
  bone('ember_flame_' + i, 0, y, z + .5, 'booster')
  box(paint, 0, y, z + .5, w, w, d)
 })
}

// The gold bars are loose freight: a hard landing lifts them off the rack and they drop back.
const hop = (p, left, right = left) => {
 p.move('load_left', 0, left, 0)
 p.move('load_right', 0, right, 0)
}
export const motion = {
 ...engine,
 land: (p, u) => hop(p, .9 * bounce(u, .5, .2) + .3 * bounce(u, .78, .16), .7 * bounce(u, .54, .2)),
 bump: (p, u) => hop(p, .8 * bounce(u, .3, .22), .6 * bounce(u, .36, .22))
}

// Cast gold runs deeper than the polished bars, so the fire stays the brightest spot.
const cast = ['7c3a12', 'a04c14', 'c46e18', 'de8c26', 'f2ac3c', 'fed068']
const bar = ['9c5414', 'cc8020', 'eaa430', 'f4c450', 'fadc80']
const flame = ['..#..', '.##..', '.###.', '##.##', '#...#', '##.##', '.###.']
export const styles = {
 ...wheelStyles,
 ingot_cast(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return pick(cast, 4 - y * .5 + (noise(x, y, f, 2) > .7 ? 1 : 0))
  return metal(cast, y > H - 3 ? 2 : 3, f)
 },
 ingot_foot: f => f.side > 3 ? metal(cast, 2, f) : pick(cast, 2 + (noise(f.x, f.y, f, f.side) > .6 ? 1 : 0)),
 // The foundry flame, struck into the top of the ingot: shadow on one edge, light on the other.
 ingot_stamp(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return metal(cast, 3, f)
  const mark = (i, j) => flame[j - 2]?.[i - 2] === '#'
  if (rim(f) === 0) return pick(cast, x === 0 || y === H - 1 ? 5 : 4)
  if (mark(x, y)) return mark(x, y - 1) ? cast[0] : '4e2210'
  return mark(x, y - 1) ? cast[4] : cast[noise(x, y, f, 4) > .8 ? 2 : 3]
 },
 ingot_bar(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side)
  if (side === 5) return bar[n > .5 ? 1 : 0]
  if (side === 4) return pick(bar, (x === 0 || y === H - 1 ? 4 : 3) - (n > .7 ? 1 : 0))
  return pick(bar, (y === 0 ? 3 : 1) - (x === W - 1 ? 1 : 0) + (n > .7 ? 1 : 0))
 },
 ingot_beam: f => pick(slate, (f.side === 4 ? 4 : 3) - (noise(f.x, f.y, f, f.side + 2) > .55 ? 1 : 0)),
 ingot_grille(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(iron, 2, f)
  if (x % 2) return y === 0 ? steel[1] : iron[y < 3 ? 3 : 2]
  return molten(f, 5.6 - Math.abs(y - 2.4) * .8 - Math.abs(x + .5 - W / 2) * .3)
 },
 ingot_head(f) {
  const {x, y, side} = f
  if (side !== 1) return metal(slate, 3, f)
  return lava[x === 1 && y === 1 ? 6 : x !== 1 && y !== 1 ? 3 : 5]
 },
 // One end of the upright spoke is chalked, so the turning shows.
 ingot_fly(f, part = 0) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return part === 1 && side === 4 ? metal(ivory, 3, f) : metal(steel, 2, f)
  const along = H > W ? y : x, end = Math.min(along, Math.max(W, H) - 1 - along)
  if (part === 1 && y === 0) return ivory[4]
  if (end === 0) return pick(steel, part === 2 ? 2 : 3 + (noise(x, y, f, 3) > .6 ? 1 : 0))
  const across = H > W ? x : y
  return part === 2 || across !== 1 && end !== 3 ? iron[noise(x, y, f, 3) > .5 ? 1 : 0] : pick(red, 4 - (noise(x, y, f, 3) > .6 ? 1 : 0))
 },
 ingot_tail(f) {
  const {x, y, H, side} = f
  if (side !== 3) return metal(steel, 2, f)
  return y === 0 || y === H - 1 ? steel[y ? 2 : 4] : lava[y === 1 ? 3 : 1]
 },
 ingot_dash(f) {
  const {x, y, side} = f
  if (side !== 3 || y !== 1) return metal(red, 3, f)
  return x === 1 ? lava[5] : x === 9 ? ivory[4] : x === 2 || x === 8 ? iron[1] : metal(red, 3, f)
 },
 ingot_dial(f) {
  const {x, y, side} = f
  if (side !== 3) return metal(steel, 2, f)
  return x === 1 && y === 1 ? iron[0] : x === 2 && y === 0 ? red[4] : ivory[y === 2 ? 3 : 5]
 },
 ingot_seat(f) {
  const {x, y, W, H, side} = f
  if (side !== 1 || x < 1 || x > W - 2 || y < 1 || y > H - 2) return metal(red, 3, f)
  return y % 3 === 0 ? slate[0] : metal(slate, 2, {...f, y: 1})
 },
 // Engine block: a framed bay for each canister, a dark port at the back, cooling fins elsewhere.
 ingot_block(f) {
  const {x, y, W, side} = f
  if (side === 4) return rim(f) === 0 ? metal(red, 4, f) : metal(red, 3, f)
  if (side === 5) return metal(iron, 2, f)
  const across = Math.abs(x + .5 - W / 2)
  if (side === 3 && across < 4 && y > 1) return across < 2 && y > 3 && y < 6 ? lava[y === 4 ? 1 : 0] : iron[noise(x, y, f, 7) < .7 ? 0 : 1]
  if (side % 2 === 0 && y < 4) return y === 0 || y === 3 || x === 0 || x === W - 1 ? steel[y === 3 ? 3 : 2] : iron[y === 1 ? 0 : 1]
  if (y < 2) return metal(red, 3, f)
  return y % 2 ? iron[1] : metal(iron, 3, {...f, y: 1})
 },
 // Furnace shell: enamel held by two steel straps, with the charge hole glowing under the hatch.
 ingot_furnace(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return x > 1 && x < W - 2 && y > 1 && y < H - 1 ? molten(f, 4) : metal(steel, 2, f)
  if (side === 5) return metal(iron, 2, f)
  return y === 0 || y === 3 ? metal(steel, 2, {...f, y: 1}) : metal(red, y === 4 ? 2 : 3, {...f, y: 1})
 },
 ingot_door(f) {
  const {x, y, W, H, side} = f
  if (side !== 3 || rim(f) === 0) return metal(steel, 3, f)
  return molten(f, 4.6 - y - Math.abs(x + .5 - W / 2) * .5)
 }
}
