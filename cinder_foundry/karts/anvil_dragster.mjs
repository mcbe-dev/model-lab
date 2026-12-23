import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, noise, metal, rim, pick} from '../brushes.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, driftKit, booster, spring} from './parts.mjs'

const {iron, slate, steel, red, ivory, lava} = ramps

export function model(creature) {
 const {bone, box} = creature('anvil_dragster', {
  ...vehicle,
  story: 'A long kart with an anvil horn for a nose and drive wheels as tall as a coal bin. Its three stacks bark in turn and the striped wing keeps the rear tires on the plates.',
  health: 50, collision: {width: 1.6, height: 1.2},
  kart: {kind: 'car', seat: [0, -.05, .2], nitro: [4, 1]}
 })
 // The frame: two tube rails with cross members. It carries the anvil, both axles and the wheelie bar.
 bone('heart', 0, 6, 0, null)
 for (const s of sides) {
  box('steel', s * 3.5, 3.5, -1, 1, 1, 34)
  box('plate', s * 5.75, 5.75, 11, 1, 5, 3)
  box('steel', s * 7.5, 7.4, 11, 4, 1, 1)
  box('steel', s * 2.5, 3.3, 20, 1, 1, 6, {pitch: 9})
  box('slate', s * 2.5, 2.4, 23.5, 2, 3, 2)
  box('slate', s * 2.5, 2.4, 23.5, 2, 2, 3)
  box('lava', s * 5.5, 4.25, 18.25, 2, 1, 1)
 }
 box('steel', 0, 3.75, -15, 14, 1, 1)
 box('iron', 0, 3.75, -6.5, 15, 1, 1)
 box('iron', 0, 3.5, 11, 12, 2, 1)
 box('plate', 0, 4, 17, 14, 2, 2)
 // The anvil: spread foot, narrow waist, wide polished face, a step down to the cutting table and a
 // tapered horn. A white-hot billet is clamped to the face; the firebox behind lights up the waist.
 box('slate', 0, 4.5, -15, 8, 1, 10)
 box('slate', 0, 5.5, -15, 6, 1, 8)
 box('iron', 0, 7.5, -15, 4, 3, 5)
 box('dragster_face', 0, 10.5, -15, 8, 3, 10)
 box('dragster_horn', 0, 9.5, -21, 6, 3, 2)
 box('dragster_horn', 0, 9.85, -23.5, 4, 3, 3)
 box('dragster_horn', 0, 10.5, -26, 3, 2, 2)
 box('dragster_horn', 0, 11.15, -28, 2, 1, 2)
 box('lava', 0, 13, -15.5, 4, 2, 6)
 box('iron', 0, 13, -14.5, 6, 3, 1)

 // The sprung body: scuttle with the firebox, tub, engine and the blower on its deck.
 bone('body', 0, 7, 0)
 box('iron', 0, 5.5, 0, 10, 1, 13)
 box('red', 0, 9.25, -6, 10, 7, 4)
 box('grate', 0, 8.5, -8.25, 8, 5, 1)
 box('iron', 0, 12, -4, 1, 1, 2)
 for (const s of sides) {
  box('iron', s * 5.75, 9.15, -6.5, 3, 1, 3)
  box('guard', s * 6, 7.5, 2, 2, 4, 12)
  box('ivory', s * 6, 10, 2, 2, 1, 10)
  box('steel', s * 4.5, 13, 8.5, 1, 8, 1)
  box('guard', s * 5.25, 9.5, 12.5, 1, 4, 5)
  box('iron', s * 6.4, 10.9, 11, 3, 1, 3)
 }
 box('steel', 0, 17, 8.5, 8, 1, 1)
 box('slate', 0, 6, 3, 8, 2, 7)
 box('red', 0, 11, 7.5, 8, 8, 2, {pitch: 12})
 // The engine is one solid block, so the booster and the canisters can sleep in it. Four bars frame
 // the port that is painted on its back.
 box('dragster_engine', 0, 10.5, 12.5, 10, 9, 7)
 for (const s of sides) {
  box('steel', 0, 9 + s * 3.15, 16.25, 9, 1, 1)
  box('steel', s * 4, 9, 16.25, 1, 5, 1)
 }
 box('guard', 0, 15.5, 12.5, 12, 1, 8)
 box('dragster_ribs', 0, 17.5, 14.5, 8, 4, 4)
 box('lava', 0, 19.25, 14.25, 4, 1, 2)
 box('dragster_case', 0, 16, 16.25, 10, 6, 1)
 // Three stacks fan out of the deck. They stand rigid on the body.
 ;[-3.5, 0, 3.5].forEach((x, i) => {
  const out = Math.sign(x), long = out ? 3 : 4, options = {roll: -14 * out, pivot: [x, 16, 10.5]}
  const tip = [x + 1.4 * out, 18.4 + long, 10.5]
  bone('exhaust_' + i, x, 16, 10.5, 'body')
  box('copper', x, 17.5, 10.5, 3, 3, 3, options)
  box('iron', x, 19 + long / 2, 10.5, 2, long, 2, options)
  for (let k = 0; k < 3; k++) {
   bone('smoke_' + i + '_' + k, ...tip, 'exhaust_' + i)
   box('smoke', tip[0], tip[1] + 1.35, tip[2], 3 - k, 3 - k, 3 - k)
  }
 })
 bone('hatch', 0, 19.5, 16.5, 'body')
 box('guard', 0, 20, 14.5, 6, 1, 4)
 // Belt drive on the back of the blower, above the port: a large crank pulley, a small blower pulley
 // and a leather belt that runs along both tangents and wraps around the outer ends.
 bone('pulley_crank', -2.25, 16, 17.25, 'body')
 box('slate', -2.25, 16, 17.25, 5, 3, 1)
 box('slate', -2.25, 16, 17.25, 3, 5, 1)
 box('red', -2.25, 16, 17.75, 4, 1, 1)
 box('red', -2.25, 16, 17.75, 1, 4, 1)
 bone('pulley_blower', 2.9, 16, 17.25, 'body')
 box('copper', 2.9, 16, 17.25, 3, 2, 1)
 box('copper', 2.9, 16, 17.25, 2, 3, 1)
 box('steel', 2.9, 16, 17.75, 2, 1, 1)
 bone('belt', 0, 16, 17.5, 'body')
 for (const s of sides) {
  box('dragster_belt', .2, 16 + s * 2.32, 17.5, 7, 1, 1, {roll: -11 * s})
  box('dragster_belt', -4.2, 16 + s * 1.95, 17.5, 3, 1, 1, {roll: 45 * s})
  box('dragster_belt', 4.15, 16 + s * 1.25, 17.5, 2, 1, 1, {roll: -45 * s})
 }
 box('dragster_belt', -5, 16, 17.5, 1, 3, 1)
 box('dragster_belt', 4.65, 16, 17.5, 1, 2, 1)
 bone('rear_wing', 0, 16, 15, 'body')
 for (const s of sides) {
  box('steel', s * 6.25, 18, 18.25, 1, 8, 1, {pitch: 38})
  box('dragster_fin', s * 9.25, 20.75, 21, 1, 4, 6)
 }
 box('blade', 0, 21, 20.75, 18, 1, 4, {pitch: -8})
 box('red', 0, 22, 23, 18, 1, 2, {pitch: -28})
 booster(bone, box, {y: 9, z: 13, canister: [3, 12.75, 12, 2, 2, 5]})
 bone('steering', 0, 12, -3, 'body')
 box('slate', 0, 14, -3, 6, 1, 1)
 box('slate', 0, 10, -3, 6, 1, 1)
 for (const s of sides) box('slate', s * 3, 12, -3, 1, 5, 1)
 box('red', 0, 12, -3, 2, 2, 1)
 box('steel', 0, 12, -3, 5, 1, 1)

 for (const s of sides) {
  spring(bone, box, 'front_' + side(s), s * 6.5, 4.25, -6.5, 6)
  spring(bone, box, 'rear_' + side(s), s * 7.25, 7.9, 11, 4)
  bone('knuckle_front_' + side(s), s * 8, 3.75, -15)
  bone('wheel_front_' + side(s), s * 8, 3.75, -15, 'knuckle_front_' + side(s))
  tire(box, s * 8, 3.75, -15, 3, 7, s, {hub: 3})
  bone('wheel_rear_' + side(s), s * 11.5, 7.4, 11)
  tire(box, s * 11.5, 7.4, 11, 5, 14, s, {hub: 3})
 }
 driftKit(bone, box, 11.5, 7.4, 11)
}

export const motion = {
 // The crank pulley drives the smaller blower pulley through the belt, so that one turns faster.
 engine(p, u) {
  p.turn('pulley_crank', 0, 0, 720 * u)
  p.turn('pulley_blower', 0, 0, 1080 * u)
 }
}

export const styles = {
 ...wheelStyles,
 // Anvil face: polished top with a hardy hole and a pritchel hole at the heel, worn steel sides that
 // catch the light along the upper edge and darken toward the waist.
 dragster_face(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 2)
  if (side === 4) {
   if ((x === 1 || x === 2) && y === H - 2 || x === W - 2 && y === H - 2) return iron[0]
   return pick(steel, rim(f) === 0 ? 5 : n > .7 ? 5 : n < .2 ? 3 : 4)
  }
  if (side === 5) return metal(slate, 1, f)
  return pick(steel, [5, 3, 2][y] - (n < .25 && y ? 1 : 0))
 },
 // Horn and table: bright forged steel, lit from above and dark underneath.
 dragster_horn(f) {
  const {x, y, H, side} = f, n = noise(x, y, f, side + 4)
  if (side === 4) return pick(steel, n < .3 ? 4 : 5)
  if (side === 5) return pick(steel, n < .4 ? 0 : 1)
  return pick(steel, (y === 0 ? 5 : y === H - 1 ? 2 : 3) - (n < .25 && y ? 1 : 0))
 },
 // Engine block: cast iron, and on its back the round mouth of the booster with a dull glow deep inside.
 dragster_engine(f) {
  if (f.side !== 3 || f.y < 3) return metal(iron, 2, f)
  const r = Math.hypot(f.x + .5 - f.W / 2, f.y + .5 - 6)
  if (r < 1) return lava[1]
  if (r < 1.7) return lava[0]
  if (r < 2.6) return iron[0]
  return r < 3.3 ? iron[noise(f.x, f.y, f, 9, 1) > .5 ? 4 : 3] : iron[0]
 },
 // Dark back plate behind the pulleys with a thin steel edge.
 dragster_case(f) {
  if (f.side !== 3) return metal(slate, 2, f)
  return rim(f) === 0 ? metal(steel, 1, f) : iron[noise(f.x, f.y, f, 6) > .7 ? 1 : 0]
 },
 // Leather belt with a laced joint every few texels.
 dragster_belt(f) {
  const along = f.W > f.H ? f.x : f.y, n = noise(f.x, f.y, f, f.side, 1)
  return along % 3 === 1 ? ivory[4] : ivory[n > .5 ? 3 : 2]
 },
 // End plate of the wing: red enamel with one ivory racing stripe.
 dragster_fin(f) {
  if (f.side !== 0 && f.side !== 2) return metal(red, 3, f)
  return f.y === 1 ? ivory[noise(f.x, f.y, f) > .6 ? 4 : 3] : metal(red, 3, f)
 },
 // Cooling ribs of the blower case.
 dragster_ribs(f) {
  if (f.side > 3) return metal(slate, 2, f)
  if (f.y === 0 || f.y === f.H - 1) return metal(steel, 3, f)
  return pick(steel, f.x % 2 ? 0 : 4 - (noise(f.x, f.y, f, 3) > .6 ? 1 : 0))
 }
}
