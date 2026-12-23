import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death, puffs} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {stove, strap, trim, joint, nose} from '../finish.mjs'
import {ramps, metal, noise, pick} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper, brick, lava} = ramps

// Firebrick in courses of three pixels: a lit upper edge, dark mortar and a few pale bricks.
function kilnBrick(f) {
 const {x, y, side} = f
 if (side > 3) return metal(brick, 1, f)
 const course = Math.floor(y / 3), along = x + course % 2 * 3 + 60, block = Math.floor(along / 5)
 if (y % 3 === 2 || along % 5 === 4) return brick[0]
 const n = noise(block * 2, course * 2, f, side + 3)
 if (n > .8) return y % 3 ? copper[1] : ivory[0]
 return pick(brick, 1.6 + n * 2 + (y % 3 === 0 ? .8 : 0))
}
// Enamel cuff: an ivory lip along the upper edge and one bolt near each corner.
function kilnCuff(f) {
 const {x, y, W, H, side} = f
 if (side < 4 && y === 0) return pick(ivory, 3 + (noise(x, y, f, side) > .6 ? 1 : 0))
 if (side < 4 && y === 2 && (x === 1 || x === W - 2)) return steel[4]
 if (side < 4 && y === 3 && (x === 1 || x === W - 2)) return red[0]
 return metal(red, 3, {...f, y: y - 1, H: H - 1})
}
// Round copper ear with a dark cup.
function kilnEar(f) {
 const {x, y, W, side} = f
 if (side === 1 && W === 2 && y > 0) return iron[y === 1 ? 1 : 2]
 return metal(copper, side === 1 ? 3 : 2, f)
}
// Three broad toes. The hind paw paints its claws, the front paw carries real ones.
function kilnPaw(f, claws) {
 const {x, y, W, H, side} = f, toe = x === 2 || x === W - 3
 if (toe && (side === 1 && y > 0 || side === 4 && y > H - 4)) return iron[1]
 if (claws && side === 1 && y === H - 1 && (x === 1 || x === 3 || x === W - 2)) return ivory[4]
 return metal(slate, 3, f)
}
// Lower chest with the pale crescent of a moon bear, which shows when it stands up.
function kilnMoon(f) {
 const {x, y, W, side} = f, off = Math.abs(x + .5 - W / 2)
 if (side === 5 && (y === 2 && off > 2 || y === 3 && off > 1 && off < 4 || y === 4 && off < 3)) return pick(ivory, 3 + (noise(x, y, f) > .5 ? 1 : 0))
 return metal(slate, 2, f)
}
// Heavy-lidded eye: a shaded upper row over a warm lower one.
function kilnEye(f) {
 const {x, y, W, side} = f
 if (side !== 1) return iron[(x + y) % 2]
 return y === 0 ? lava[1] : lava[x === W - 1 ? 4 : 5]
}
// Tan muzzle with a small smiling mouth under the nose.
function kilnMuzzle(f) {
 const {x, y, W, H, side} = f, off = Math.abs(x + .5 - W / 2)
 if (side === 1 && H > 2 && (y === H - 2 && off < 1 || y === H - 1 && off > .6 && off < 2)) return iron[1]
 return metal(ivory, 2, f)
}
export const styles = {stove, strap, trim, joint, nose, kilnBrick, kilnCuff, kilnEar, kilnPaw, kilnMoon, kilnMuzzle, kilnEye}

export function model(creature) {
 const {bone, box, drum} = creature('kiln_bear', {
  story: 'A bear that carries a kiln on its back and keeps it lit with the fat of the winter. The night crew warms their hands on the firebox and the bear lets them.',
  role: 'Creature', health: 60, collision: {width: 1.4, height: 1.9}, yaw: .66, pitch: .2
 })
 // Deep chest under a shoulder hump. The lower chest is narrow, so the forelegs fold beside it.
 bone('heart', 0, 16, -1, null)
 box('iron', 0, 18.5, -2, 13, 7, 13)
 box('kilnMoon', 0, 11.6, -1.9, 8, 9, 12)
 box('iron', 0, 23, -3.4, 11, 3, 9)
 box('trim', 0, 25.2, -4.4, 12, 2, 8)
 box('strap', 0, 18.7, 2.9, 14, 8, 1)

 // The rump sits lower and turns on its own bone.
 bone('hips', 0, 15, 5)
 box('iron', 0, 17.2, 10, 12, 6, 12)
 box('slate', 0, 11.5, 9.4, 7, 6, 11)
 box('trim', 0, 20.7, 11.5, 13, 2, 10)
 box('guard', 0, 16.2, 16.4, 10, 5, 1)
 bone('tail', 0, 18, 16.8, 'hips')
 box('copper', 0, 17.8, 18.1, 4, 3, 3)

 // The kiln: a striped cradle, a brick drum in steel hoops and a drop door on each side.
 bone('kiln', 0, 22, 6.5)
 box('stripes', 0, 23, 6.5, 13, 2, 13)
 drum('kilnBrick', 0, 28, 6.5, 12, 9, 1)
 box('strap', 0, 31.6, 6.5, 13, 1, 11)
 box('strap', 0, 31.3, 6.5, 11, 1, 13)
 for (const s of sides) {
  bone('door_' + side(s), s * 6.9, 25, 6.5, 'kiln')
  box('stove', s * 7.4, 28, 6.5, 7, 6, 1, {yaw: -s * 90})
 }
 bone('fire', 0, 28, 6.5, 'kiln')
 box('lava', 0, 28, 6.5, 13, 5, 5)
 bone('lid', 0, 32.5, 6.5, 'kiln')
 box('guard', 0, 33.5, 6.5, 14, 2, 11)
 box('guard', 0, 33.8, 6.5, 11, 2, 14)
 box('guard', 0, 35.6, 6.5, 8, 2, 8)
 box('copper', 0, 38, 6.5, 4, 4, 4)
 box('flue', 0, 40.3, 6.5, 5, 1, 5)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 42, 6.5, 'lid')
  box('smoke', 0, 42, 6.5, 4 - i, 4 - i, 4 - i)
 }

 bone('neck', 0, 18, -8)
 box('iron', 0, 16.6, -9.3, 10, 8, 8)
 box('strap', 0, 16.7, -9.5, 11, 9, 1)
 bone('head', 0, 17.5, -12, 'neck')
 box('iron', 0, 17.6, -15, 11, 8, 9)
 box('guard', 0, 22, -15.6, 7, 1, 7)
 box('iron', 0, 17.4, -20.6, 3, 2, 4)
 box('kilnMuzzle', 0, 14.9, -22, 7, 4, 6)
 box('nose', 0, 16.4, -25.2, 3, 2, 1)
 for (const s of sides) {
  box('guard', s * 5.4, 15.7, -15.6, 3, 5, 5)
  box('guard', s * 3.5, 20.1, -19.9, 4, 1, 2, {roll: -s * 10})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.1, 18.5, -19.8, 'head')
  box('kilnEye', s * 3.1, 18.5, -19.7, 2, 2, 1)
 }
 bone('jaw', 0, 13.4, -17.6, 'head')
 box('kilnMuzzle', 0, 12.3, -21.3, 5, 2, 6)
 box('lava', 0, 13.1, -21.4, 3, 1, 4)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.8, 21.4, -14, 'head')
  box('kilnEar', s * 5.1, 21.8, -13.8, 4, 3, 2)
  box('kilnEar', s * 5.1, 22.6, -14.1, 2, 4, 2)
 }

 for (const s of sides) {
  // Foreleg: an enamel shoulder slopes back to the elbow, then a thick forearm in a gauntlet.
  bone('leg_front_' + side(s), s * 8, 20, -6)
  beam(box, 'guard', s * 8.8, [21.4, -6.6], [13.6, -3.6], 4, 8)
  bone('shin_front_' + side(s), s * 8, 11.2, -2.7, 'leg_front_' + side(s))
  box('joint', s * 8.7, 11.2, -2.7, 6, 4, 4)
  beam(box, 'iron', s * 8.3, [11, -2.7], [2.2, -5], 5, 4)
  beam(box, 'kilnCuff', s * 8.3, [8.2, -3.5], [4.4, -4.5], 7, 6)
  bone('foot_front_' + side(s), s * 8, 3, -4.9, 'shin_front_' + side(s))
  box('kilnPaw', s * 8, 1.5, -6.4, 7, 3, 8)
  for (const e of [-1, 0, 1]) box('ivory', s * 8 + e * 2.4, .8, -11, 1, 1, 3)

  // Hind leg: a broad haunch, the shin back to the heel and a flat bear foot.
  bone('leg_rear_' + side(s), s * 7.2, 16, 12.5, 'hips')
  beam(box, 'guard', s * 9.1, [18.8, 13.4], [10.6, 10.1], 4, 8)
  bone('shin_rear_' + side(s), s * 7.2, 9.2, 9.1, 'leg_rear_' + side(s))
  box('joint', s * 8.2, 9.2, 9.1, 6, 4, 4)
  beam(box, 'iron', s * 6.6, [8.8, 9.2], [2.6, 13.8], 4, 5)
  bone('foot_rear_' + side(s), s * 7.2, 3, 13.8, 'shin_rear_' + side(s))
  box('kilnPaw:1', s * 7.2, 1.5, 11.2, 7, 3, 9)
 }
}

const {sin, cos, abs, exp, max, min, PI} = Math
const legs = quadruped({beat: 'amble', knee: -1, hock: 1})
const gait = {reach: 10.5, duty: .63, lift: 3, peel: 16, curl: 12, toe: 8}
const long = {idle: 4.4, walk: 1.15, rear: 3.2, death: 2.6}
const plume = [0, 1, 2].map(i => 'smoke_' + i)
// A knock that peaks `width` seconds after `at` and dies away.
const thud = (t, at, width) => t <= at ? 0 : (t - at) / width * exp(1 - (t - at) / width)

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'rear', length: long.rear, gesture: true}, hit, death(long.death)
 ],
 ears(p, swing, spread = 0) {
  for (const s of sides) p.turn('ear_' + side(s), swing, 0, s * spread)
 },
 // The drop doors hang on their lower edge and the lid lies loose, so both answer every jolt.
 doors(p, open, sway = 0) {
  for (const s of sides) p.turn('door_' + side(s), 0, 0, -s * max(0, open + s * sway))
 },
 lid(p, hop, tilt = 0, nod = 0) {
  p.move('lid', 0, max(0, hop))
  p.turn('lid', nod, 0, tilt)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .05), air = breath(2 * u)
  // It nods off, wakes with a start as the fire crackles and looks around as if nothing had happened.
  const doze = through(u, [[0, 0], [.08, 0], [.33, 1], [.41, 1], [.46, -.25], [.54, 0], [1, 0]])
  const look = through(u, [[0, -.7], [.06, -.7], [.22, 0], [.5, 0], [.6, 1], [.76, 1], [.9, -.7], [1, -.7]])
  const start = thud(t, 1.8, .08)
  p.move('heart', .7 * sway, -.4 - 1.05 * air)
  p.turn('heart', 1.2 * wave(2 * u, .1) - 1.2 * doze, 0, -1.5 * sway)
  p.turn('hips', 0, -1.6 * sway, 1.4 * sway)
  p.turn('neck', -4 + 1.4 * wave(2 * u, .2) - 9 * doze, 7 * look)
  p.turn('head', 2 + 1.4 * wave(2 * u, .32) - 9 * doze - 2 * abs(look), 15 * look, 4 * look + 3 * doze)
  p.turn('jaw', -5 * max(0, doze) * (.4 + .6 * air))
  motion.ears(p, -7 * max(0, doze) + 9 * start + 2 * wave(2 * u, .45), 6 * max(0, doze))
  p.turn('ear_right', 0, 0, 14 * ring(t, 2.95, 5, 6))
  p.turn('tail', 3 * wave(2 * u, .4), 7 * wave(3 * u, .1))
  p.grow('fire', 1, .96 + .06 * wave(5 * u) + .05 * wave(7 * u, .3), .96 + .06 * wave(4 * u, .2))
  motion.doors(p, 1.5 + 1.5 * wave(2 * u, .3) + 16 * start, .8 * wave(5 * u))
  motion.lid(p, .25 * air + 1.1 * start, 4 * ring(t, 1.8, 4, 5))
  lids(p, min(1 - .85 * max(0, doze), 1 - max(...[2.35, 3.6].map(s => hold(t, s - .1, s, s + .05, s + .2)))))
  puffs(p, plume, u, {cycles: 2, strength: .8, travel: [2, 16, 5]})
  stand(p, legs)
 },
 walk(p, u) {
  // Both feet of one side step almost together, so the whole bear rolls over the side that stands.
  p.move('heart', 1.1 * wave(u, .1), -1.3 + .5 * wave(2 * u, -.1))
  p.turn('heart', 1.3 * wave(2 * u, .05), 2.5 * wave(u, .2), -3.2 * wave(u, .08))
  p.turn('hips', -1.2 * wave(2 * u, .2), -4 * wave(u, .15), 1.6 * wave(u, .2))
  p.turn('neck', -9 + 2 * wave(2 * u, .2), -4 * wave(u, .2), 2 * wave(u, .15))
  level(p, 'head', -9 + 2.5 * wave(2 * u, .35), -3 * wave(u, .3), -2.5 * wave(u, .2))
  p.turn('jaw', -2 + 1.5 * wave(2 * u, .5))
  motion.ears(p, 6 * wave(2 * u, .5), 2 + 4 * wave(2 * u, .4))
  p.turn('tail', 4 * wave(2 * u, .4), 9 * wave(u, .3))
  p.turn('kiln', 0, 0, -1.2 * wave(u, .22))
  p.grow('fire', 1, .97 + .07 * wave(3 * u), .97 + .05 * wave(2 * u, .2))
  motion.doors(p, 3 + 3 * wave(2 * u, .3), 2.5 * wave(u, .2))
  motion.lid(p, .3 + .3 * wave(2 * u, .35), -1.5 * wave(u, .3))
  puffs(p, plume, u, {cycles: 1, strength: .8, travel: [1, 14, 12]})
  walk(p, u, legs, gait)
 },
 rear(p, u) {
  const t = u * long.rear
  const crouch = hold(t, 0, .42, .5, .85), fall = drop((t - 2.12) / .36), up = smooth((t - .52) / .68) * (1 - fall)
  const roar = hold(t, 1.22, 1.42, 1.9, 2.12), shake = roar * wave(4.5 * t), land = thud(t, 2.48, .08), after = t > 2.48 ? 1 : 0
  const lean = 58 * up, a = lean * PI / 180, settle = -.55 * (1 - up)
  // The body swings up around the hips, which stay over the hind feet.
  p.move('heart', 0, 13.5 * sin(a) + settle - 2.2 * crouch + 1.2 * up - 3.4 * land, 13.5 * (1 - cos(a)) + 2 * crouch * (1 - up))
  p.turn('heart', lean - 3 * crouch + 4 * roar - 4 * land, 0, 1.2 * shake)
  p.turn('hips', 3 * crouch - 3 * land)
  p.turn('neck', -4 * (1 - up) - 6 * crouch - 18 * up - 9 * land + 4 * ring(t, 2.5, 2.2, 5))
  level(p, 'head', -2 - 9 * crouch + 16 * roar - 10 * fall * (1 - after) - 14 * land, 5 * shake, 4 * roar * wave(4.5 * t, .2))
  p.turn('jaw', -26 * roar - 3 * shake - 7 * land)
  motion.ears(p, -12 * roar + 14 * fall * (1 - after) - 26 * ring(t, 2.48, 2.5, 5), 8 * roar + 6 * shake)
  p.turn('tail', -14 * up + 20 * ring(t, 2.48, 3, 5), 10 * shake)
  const heat = max(roar, land)
  p.grow('fire', 1, 1 + .1 * heat, 1 + .1 * heat)
  motion.doors(p, 34 * roar + 5 * shake + 40 * land, 0)
  motion.lid(p, roar * (.9 + .7 * wave(7 * t)) + 2.2 * land + thud(t, 2.82, .06), 3 * roar * wave(5.5 * t) + 9 * ring(t, 2.5, 3, 4), 0)
  lids(p, 1 - .7 * max(roar, min(1, land)))
  puffs(p, plume, u, {cycles: 5, strength: .5 + .9 * heat, travel: [1, 20, 4]})
  // The arms leave the floor close to the chest, open wide for the roar and reach down again to land.
  const raise = smooth((t - .6) / .55) * (1 - fall), open = smooth((t - 1) / .4) * (1 - smooth((t - 2.05) / .3))
  for (const {s, end, chain, bend} of legs) {
   if (end === 'rear') place(p, chain, {bend})
   else place(p, chain, {
    bend, x: s * (7 * open + 1.2 * shake * open), y: 21 * raise + 3 * open, z: -5 * raise + 4 * open,
    pitch: 34 * raise + 26 * open, yaw: -s * 16 * open, roll: s * 18 * open
   })
  }
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.55 - 1.5 * k, 1.7 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('hips', -4 * k)
  p.turn('neck', 6 * k, 8 * k)
  p.turn('head', 8 * k, 11 * k, 8 * k)
  p.turn('jaw', -14 * k)
  motion.ears(p, -18 * k, 14 * k)
  p.turn('tail', -16 * k, 14 * ring(t, 0, 4, 7))
  motion.doors(p, 26 * k, 8 * k)
  motion.lid(p, 1.3 * k, 7 * ring(t, 0, 4, 7))
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The knees give way one end after the other, the belly thuds down and the head sinks onto the paws.
  const sway = hold(t, 0, .25, .35, .8), front = drop((t - .35) / .5), rear = drop((t - .65) / .45), down = max(front, rear)
  const slide = smooth((t - .4) / .5), tuck = smooth((t - .65) / .45), land = thud(t, 1.1, .07)
  const nod = smooth((t - 1.2) / .55), rest = smooth((t - 1.6) / .5), dim = 1 - smooth((t - .8) / 1)
  p.move('heart', 1.4 * sway, -.55)
  p.turn('heart', -9 * front * (1 - rear) + 2.5 * rear, 0, -4 * sway)
  p.turn('hips', 5 * front * (1 - rear), 0, 3 * sway)
  p.move('neck', 0, -1.6 * nod, -.5 * nod)
  p.turn('neck', 7 * sway + 5 * front * (1 - nod) - 19 * nod - 5 * land)
  level(p, 'head', 7 * sway + 6 * front * (1 - nod) - 7 * nod - 6 * land + 3 * thud(t, 1.74, .06), 0, -5 * sway + 4 * nod)
  p.turn('jaw', -9 * front * (1 - nod))
  motion.ears(p, 12 * front * (1 - nod) - 14 * rest, 14 * rest)
  p.turn('tail', 14 * front - 26 * rest)
  p.grow('fire', 1, .45 + .55 * dim, .45 + .55 * dim)
  motion.doors(p, 24 * land, 0)
  motion.lid(p, 2.6 * land, 3 * smooth((t - 1.1) / .2) + 5 * ring(t, 1.12, 3, 4))
  lids(p, 1 - .45 * sway * (1 - down) - .92 * smooth((t - 1.3) / .55))
  puffs(p, plume, u, {cycles: 3, strength: .9 * dim, travel: [2, 14, 4]})
  const slump = () => legs.forEach(({s, end, chain, bend}) => place(p, chain, end === 'front'
   ? {bend, x: s * .8 * slide, z: -8.8 * slide} : {bend, x: s * tuck, z: -1.5 * tuck}))
  p.land(down, /heart|hips/)
  slump()
  p.land(1, /heart|hips|leg|shin/)
  slump()
 }
}
