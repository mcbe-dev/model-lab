import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, noise, metal, rim, pick, molten} from '../brushes.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, driftKit, booster, spring} from './parts.mjs'

const {iron, slate, steel, red, ivory, copper, wood, lava, gold} = ramps
const rad = Math.PI / 180

// Slider-crank on the left side. The crank pin sits on the rear wheel, the crosshead runs straight ahead
// of the axle. `angle` is measured from straight ahead, upward.
const drive = {x: 4, y: 6.25, z: 11, radius: 2.5, rod: 8, rest: 60}
function linkage(angle) {
 const up = drive.radius * Math.sin(angle * rad), ahead = drive.radius * Math.cos(angle * rad)
 return {z: drive.z - ahead - Math.sqrt(drive.rod ** 2 - up ** 2), pitch: -Math.asin(up / drive.rod) / rad}
}

// Closed octagonal drum along the bike: four crossed bars, the diagonal pair half a unit shorter.
function barrel(box, paint, y, z, size, depth, inner = depth) {
 const k = Math.round(size * Math.tan(Math.PI / 8))
 box(paint, 0, y, z + (inner < depth ? .25 : 0), size, k, depth)
 box(paint, 0, y, z, k, size, depth)
 for (const roll of [45, -45]) box(paint, 0, y, z, size, k, inner, {roll})
}

export function model(creature) {
 const {bone, box} = creature('piston_cycle', {
  ...vehicle,
  story: 'A racing cycle with a boiler for a tank and a piston that hammers the rear wheel round. The tail hides a thruster that the yard riders swear is not allowed.',
  health: 30, collision: {width: .9, height: 1.2}, yaw: .9,
  kart: {kind: 'bike', seat: [0, .25, .25], nitro: [2.5, 0]}
 })
 // The heart turns the bike on the ground and the lean bone tips it about its own length. The lean bone
 // is the chassis: firebox, trellis, cylinder, swing arm and exhausts.
 bone('heart', 0, 0, 0, null)
 bone('lean', 0, 0, 0)
 box('cycle_firebox', 0, 6, -1, 4, 5, 7)
 box('iron', 0, 6.25, 3.5, 4, 5, 2)
 box('iron', 0, 15, -7.5, 3, 4, 2)
 for (const s of sides) {
  box('red', s * 1.6, 11.2, -6.3, 1, 6, 1, {pitch: -22, roll: 13 * s})
  box('red', s * 2.5, 8.75, -.25, 1, 1, 10)
  box('red', s * 2.5, 3.5, -.25, 1, 1, 10)
  box('red', s * 2.25, 6.1, -3.3, 1, 6, 1, {pitch: -35})
  if (s < 0) box('red', -2.75, 6.1, .4, 1, 6, 1, {pitch: 35})
  box('red', s * 2.75, 8.45, 5.25, 1, 1, 3)
  // Exhaust: a header drops from the engine into a long low pipe with a flared tip.
  box('copper', s * 2.75, 3.5, -5, 1, 3, 1)
  box('copper', s * 3, 2, 4.25, 1, 1, 19)
  box('cycle_tip', s * 3, 2.25, 15, 2, 2, 4)
 }
 // Cylinder with riveted heads, a copper gland and two slide bars for the crosshead.
 box('cycle_cylinder', drive.x, drive.y, -4, 3, 3, 4)
 box('plate', drive.x, drive.y, -6.25, 4, 4, 1)
 box('plate', drive.x, drive.y, -2, 4, 4, 1)
 box('copper', drive.x, drive.y, -1, 2, 2, 1)
 for (const s of sides) box('slate', drive.x, drive.y + s * 2, 2, 1, 1, 8)
 box('iron', 3, 5.95, 5.2, 1, 5, 1)
 for (const s of sides) for (let i = 0; i < 3; i++) {
  bone('smoke_' + side(s) + '_' + i, s * 3, 2.25, 16.5, 'lean')
  box('smoke', s * 3, 2.25, 16, 2, 2, 2)
 }

 // Sprung body: the boiler tank, the saddle and the tail with the thruster.
 bone('body', 0, 6, 0, 'lean')
 barrel(box, 'cycle_tank', 13, -2, 7, 7, 6)
 barrel(box, 'steel', 13, -4.25, 8, 1)
 barrel(box, 'steel', 13, .25, 8, 1)
 box('iron', 0, 12.75, 1.5, 6, 4, 1)
 box('copper', 0, 17, -2, 3, 2, 3)
 box('cycle_gauge', 0, 17.2, 1.35, 3, 3, 1, {pitch: -28})
 box('iron', 0, 11, 3.5, 4, 1, 6)
 box('iron', 0, 11.75, 5.75, 6, 1, 2)
 box('cycle_saddle', 0, 12.5, 4.5, 5, 2, 6)
 box('cycle_tail', 0, 14, 11.5, 6, 3, 8)
 box('guard', 0, 16, 9.75, 5, 1, 4)
 for (const s of sides) {
  box('steel', 0, 14 + s * 1.5, 16, 6, 1, 1)
  box('steel', s * 2.75, 14, 15.75, 1, 2, 1)
 }
 box('iron', 0, 11.75, 15.7, 3, 1, 1)
 box('cycle_stop', 0, 11.5, 16.25, 2, 1, 1)
 box('copper', 3.75, 12.25, -2, 1, 2, 2)
 booster(bone, box, {y: 14, z: 12, small: true, canister: [1.5, 14, 11.5, 1, 2, 4]})
 bone('hatch', 0, 15.5, 15, 'body')
 box('stripes', 0, 16, 13.5, 3, 1, 3)
 // Flywheel on the boiler side and a flyball governor on the steam dome: both run with the engine.
 bone('flywheel', 4.9, 12.25, -2, 'body')
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('steel', 4.9, 12.25 + 2.5 * Math.cos(a), -2 + 2.5 * Math.sin(a), 1, 1, 2, {pitch: i * 45})
 }
 box('ivory', 4.9, 12.25, -2, 1, 4, 1)
 box('ivory', 5.15, 12.25, -2, 1, 1, 4)
 box('copper', 5.5, 12.25, -2, 1, 1, 1, {pitch: 45})
 bone('governor', 0, 18, -2, 'body')
 box('steel', 0, 19, -2, 1, 2, 1)
 box('steel', 0, 19.75, -2, 4, 1, 1)
 for (const s of sides) box('cycle_brass', s * 2, 18.75, -2, 1, 2, 1)
 for (const s of sides) spring(bone, box, 'rear_' + side(s), s * 3.25, 8.7, 6, 4, {parent: 'lean'})

 // Single swing arm on the right side. It hinges on the engine and carries the rear axle.
 bone('swing_arm', 0, 6.25, 4, 'lean')
 box('guard', -3.25, 6.25, 7.25, 1, 2, 8)
 box('steel', -2.75, 6.25, 11, 1, 3, 3)
 box('slate', -3, 6.25, 4, 2, 3, 2)

 // Raked fork with rubber gaiters, a round headlamp in a red nacelle and a pulled-back bar.
 bone('fork', 0, 14, -9, 'lean')
 for (const s of sides) {
  box('steel', s * 3, 12, -9.85, 1, 12, 1, {pitch: 20})
  box('cycle_gaiter', s * 3, 11, -10.25, 2, 4, 2, {pitch: 20})
  box('red', s * 3, 7.25, -11.6, 2, 4, 2, {pitch: 20})
  box('steel', s * 5.4, 18.75, -7.4, 4, 1, 1, {yaw: -20 * s})
  box('cycle_grip', s * 8.2, 18.75, -6.4, 3, 2, 2, {yaw: -20 * s})
 }
 box('iron', 0, 17.5, -8.25, 7, 1, 3)
 box('iron', 0, 13.5, -9.5, 7, 1, 2)
 box('steel', 0, 18.75, -8.1, 7, 1, 1)
 box('red', 0, 16.5, -11, 4, 4, 3)
 box('steel', 0, 16.5, -12.75, 6, 4, 1)
 box('steel', 0, 16.5, -12.75, 4, 6, 1)
 box('cycle_lens', 0, 16.5, -13.25, 4, 4, 1)
 box('red', 0, 13, -12.5, 4, 1, 5)
 box('red', 0, 12, -8, 4, 1, 3, {pitch: 45})
 // The hub caps cover the whole crossing of the tire bars, so the tires stay exactly 12 units tall.
 bone('wheel_front', 0, 6.25, -12, 'fork')
 tire(box, 0, 6.25, -12, 3, 12, 1, {hub: 2, cap: 5})
 box('hub:2', -2, 6.25, -12, 1, 5, 5)

 // The wheel carries the crank: a web with a counterweight and the pin that the rod grips.
 const angle = drive.rest * rad, arm = [Math.sin(angle), -Math.cos(angle)]
 const at = reach => [drive.y + arm[0] * reach, drive.z + arm[1] * reach]
 bone('wheel_rear', 0, 6.25, 11, 'lean')
 tire(box, 0, 6.25, 11, 3, 12, 1, {hub: 2, cap: 5})
 box('hub:2', -2, 6.25, 11, 1, 5, 5)
 box('red', 3, ...at(1), 1, 2, 5, {pitch: drive.rest})
 box('red', 2.75, ...at(-1.75), 1, 4, 2, {pitch: drive.rest})
 box('copper', 4.4, ...at(drive.radius), 2, 1, 1, {pitch: drive.rest})
 driftKit(bone, box, 0, 6.25, 11, 'lean')

 const rest = linkage(drive.rest)
 bone('crosshead', drive.x, drive.y, rest.z, 'lean')
 box('cycle_shoe', drive.x, drive.y, rest.z, 2, 3, 2)
 box('cycle_rod', drive.x, drive.y, rest.z - 4, 1, 1, 6)
 const pivot = [drive.x, drive.y, rest.z], turn = {pitch: rest.pitch, pivot}
 bone('rod', ...pivot, 'lean')
 box('cycle_rod', drive.x, drive.y, rest.z + 4, 1, 1, 8, turn)
 box('cycle_rod', drive.x, drive.y, rest.z + 8, 1, 2, 2, turn)
}

// When the rear wheel drops on its suspension, the swing arm and the rod follow the axle.
function follow(p) {
 const drop = p.pose.wheel_rear?.position?.[1] ?? 0
 p.turn('swing_arm', Math.asin(-drop / 7) / rad)
 p.turn('rod', Math.asin(-drop / drive.rod) / rad)
}

export const motion = {
 airborne: follow, land: follow, respawn: follow,
 // The rod pushes the crank pin round, so the crosshead and the rod follow the wheel angle exactly.
 wheels(p, u) {
  const rest = linkage(drive.rest), now = linkage(drive.rest - 360 * u)
  p.move('crosshead', 0, 0, now.z - rest.z)
  p.move('rod', 0, 0, now.z - rest.z)
  p.turn('rod', now.pitch - rest.pitch)
 },
 engine(p, u) {
  p.turn('flywheel', -1080 * u)
  p.turn('governor', 0, 720 * u)
 }
}

export const styles = {
 ...wheelStyles,
 // Firebox: a steel door frame on both flanks around a barred fire.
 cycle_firebox(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return metal(iron, 2, f)
  if (rim(f) === 0) return metal(slate, 2, f)
  return molten(f, 5 - .8 * Math.abs(x + .5 - W / 2) - (y === 1 ? 1.2 : 0))
 },
 // Boiler tank: red enamel on the flanks and dark iron ends.
 cycle_tank(f) {
  return f.side === 1 || f.side === 3 ? metal(iron, 2, f) : metal(red, 3, f)
 },
 cycle_stop(f) {
  return f.side === 3 ? lava[f.x ? 2 : 3] : metal(slate, 1, f)
 },
 // Tail cowl: enamel with an ivory racing stripe; on its back the dark mouth of the thruster.
 cycle_tail(f) {
  const {x, y, W, H, side} = f
  if (side === 3) return rim(f) === 0 ? iron[0] : lava[noise(x, y, f) > .5 ? 1 : 0]
  if (side === 4 && y > 4 && y < 7 && x > 1 && x < W - 2) return iron[y === 5 ? 0 : 1]
  if ((side === 0 || side === 2) && y === 1) return ivory[noise(x, y, f) > .6 ? 4 : 3]
  return metal(red, 3, f)
 },
 cycle_tip(f) {
  if (f.side === 3) return iron[0]
  return metal(steel, f.side < 4 && f.side !== 1 && f.x === 1 ? 1 : 3, f)
 },
 // Cylinder jacket: copper lagging between steel hoops, brightest along the top.
 cycle_cylinder(f) {
  const {x, y, side} = f, along = side > 3 ? y : x
  if (side === 1 || side === 3) return metal(slate, 2, f)
  return along % 3 === 0 ? metal(steel, 3, f) : pick(copper, (side === 4 ? 4 : 4 - y) - (noise(x, y, f) < .25 ? 1 : 0))
 },
 // Bright turned steel for the moving rods.
 cycle_rod(f) {
  return pick(steel, (f.side === 5 ? 2 : f.side === 4 ? 5 : 4) + (noise(f.x, f.y, f, f.side, 1) > .6 ? 1 : 0))
 },
 // Crosshead and big end: brass with a dark oil line.
 cycle_shoe(f) {
  if (f.H > 2 && f.y === 1) return iron[1]
  return metal(copper, 3, f)
 },
 cycle_brass(f) {
  return pick(copper, (f.side === 4 ? 4 : f.side === 5 ? 2 : f.y ? 3 : 4))
 },
 // Pressure gauge: ivory dial, red needle, steel ring.
 cycle_gauge(f) {
  if (f.side !== 3) return metal(slate, 3, f)
  if (rim(f) === 0) return f.x === 1 && f.y === 0 ? ivory[5] : f.x === 2 && f.y === 0 ? red[4] : ivory[4]
  return red[4]
 },
 // Leather saddle with stitched ribs.
 cycle_saddle(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return x === 0 || x === W - 1 ? wood[4] : pick(wood, y % 2 ? 3 : 1)
  return pick(wood, (y === 0 ? 3 : 1) - (noise(x, y, f) < .3 ? 1 : 0))
 },
 cycle_grip(f) {
  return pick(slate, f.side === 4 ? (f.x % 2 ? 3 : 1) : f.x % 2 ? 2 : 0)
 },
 // Rubber bellows on the fork legs.
 cycle_gaiter(f) {
  if (f.side > 3) return iron[1]
  return pick(slate, (f.y % 2 ? 0 : 3) - (noise(f.x, f.y, f, 3) < .3 ? 1 : 0))
 },
 // Headlamp: a bright reflector with a hot filament.
 cycle_lens(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(steel, 3, f)
  const corner = (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
  if (corner) return gold[2]
  return rim(f) > 0 ? gold[5] : gold[4]
 }
}
