import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, bounce, recoil, ring, puffs, embers, hit, death} from '../curves.mjs'
import {paced, place, level} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {strap, trim, joint, lens} from '../finish.mjs'
import {ramps, metal, noise, pick, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, copper, lava} = ramps
const {PI, sin, cos, hypot, atan2, max, min} = Math

// Spoked wheel out of four crossed bars: a bright tire at both ends, the spoke down the middle and dark gaps beside it.
function cartWheel(f) {
 const {x, y, W, H, side} = f
 if (side !== 0 && side !== 2) return metal(steel, side > 3 ? 1 : 2, f)
 const end = min(y, H - 1 - y), grain = noise(x, y, f, side) > .6 ? 1 : 0
 if (end === 0) return steel[4 - grain]
 if (end === 1) return steel[2 - grain]
 if (end > 2) return slate[4 - grain]
 return x === 0 || x === W - 1 ? iron[grain] : slate[3 + grain]
}
// Axle: an oily shaft whose capped ends show a copper bolt.
function cartAxle(f) {
 const {x, y, side} = f
 if (side !== 0 && side !== 2) return metal(iron, 2, f)
 return x === 1 && y === 1 ? copper[4] : copper[1 + (x + y) % 2]
}
// Coil spring: bright turns with a shadow under each of them.
function cartCoil(f) {
 const {x, y, side} = f
 if (side > 3) return metal(steel, 1, f)
 return (y + (x > 1 ? 1 : 0)) % 2 ? iron[x % 2] : steel[4 - x % 2]
}
// Sprung buffer head: a bright plate with a dark ring and a polished middle.
function cartBuffer(f) {
 const {x, y, W, H, side} = f
 if (side !== 1 && side !== 3) return metal(steel, 1, f)
 return x === (W - 1) / 2 && y === (H - 1) / 2 ? steel[5] : metal(steel, 3, f)
}
// Heaped coal: broken facets with embers down in the cracks.
function cartCoal(f) {
 const {x, y, side} = f
 const lump = noise(x, y, f, side + 21, 3), fleck = noise(x, y, f, side + 5, 1)
 if (side !== 5 && lump > .62 && fleck > .72) return lava[fleck > .9 ? 3 : fleck > .8 ? 1 : 0]
 return iron[Math.round(lump * 2.6 + (fleck > .8 ? 2 : fleck > .55 ? 1 : 0))]
}
// A live coal: glowing through a black crust that holds on to the corners.
function cartEmber(f) {
 const {x, y, W, H, side} = f
 const crust = noise(x, y, f, side * 7 + 3, 1) + ((x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? .4 : 0)
 return crust > .62 ? iron[crust > .85 ? 1 : 2] : molten(f, side === 4 ? 3.8 : 3.2 - 2 * y / H)
}

export const styles = {strap, trim, joint, lens, cartWheel, cartAxle, cartCoil, cartBuffer, cartCoal, cartEmber}

// The rolling radius lies between the flats and the corners of the tire. The strut runs from its foot on
// the rear axle block to a lug under the nose of the tub, which swings on the hinge.
const radius = 5.2, axles = {front: -6.5, rear: 6.5}
const hinge = [12.8, 11.4], foot = [6.4, 3.4], lug = [12.6, -7]
const lumps = [[-3, 26.4, 1.2, 4, 3, 4, -24], [3.4, 26.3, 3.6, 3, 3, 3, 20], [-1.6, 26.2, 6.4, 3, 2, 4, 40], [2.6, 26.2, -4.4, 4, 3, 4, 28]]
const wheels = sides.flatMap(s => ['front', 'rear'].map(end => 'wheel_' + end + '_' + side(s)))

export function model(creature) {
 const {bone, box} = creature('tipper_cart', {
  story: 'A coal tub that ran off its rails and kept going. It rolls to the furnace on its own, tips its load into the hearth and rolls back for more.',
  role: 'Creature', health: 34, collision: {width: 1.1, height: 1.6}, yaw: .62, pitch: .22
 })
 // Underframe: two riveted sole bars between striped headstocks, hung over the axle blocks.
 bone('heart', 0, radius, 0, null)
 for (const s of sides) box('strap', s * 6.7, 12, 0, 3, 2, 24)
 box('stripes', 0, 11.3, -13, 16, 3, 2)
 box('stripes', 0, 11.3, 13, 16, 3, 2)
 for (const end of ['front', 'rear']) box('iron', 0, 7, axles[end], 10, 5, 5)
 for (const s of sides) {
  box('cartBuffer', s * 5, 11.6, -14.8, 3, 3, 2)
  box('joint', s * 5.6, 13.3, 11.4, 2, 4, 3)
 }
 box('red', -5.2, 13, 14.6, 4, 1, 3)
 box('lamp', -5.2, 10.9, 14.9, 3, 3, 2)

 for (const end of ['front', 'rear']) {
  bone('axle_' + end, 0, radius, axles[end])
  box('cartAxle', 0, radius, axles[end], 19, 3, 3)
  for (const s of sides) {
   bone('wheel_' + end + '_' + side(s), s * 7.6, radius, axles[end])
   for (const [i, pitch] of [45, 135, 90, 0].entries()) box('cartWheel', s * (7.15 + .3 * i), radius, axles[end], 2, 10, 4, {pitch})
  }
 }
 for (const s of sides) for (const [end, z] of [['front', -7], ['rear', 7]]) {
  bone('spring_' + end + '_' + side(s), s * 7.2, 13, z)
  box('cartCoil', s * 7.2, 14.5, z, 2, 3, 3)
 }
 bone('hook', 0, 11.3, 14)
 box('slate', 0, 11.3, 15.4, 2, 2, 3)
 box('slate', 0, 12.2, 17.1, 2, 3, 1)
 bone('lever', 9.4, 11.5, .5)
 beam(box, 'steel', 9.4, [10.6, .2], [20.4, 3.4], 1, 1)
 box('ivory', 9.4, 21, 3.6, 2, 3, 2, {pitch: 18})

 // Telescopic strut in three sleeves.
 const reach = hypot(lug[0] - foot[0], lug[1] - foot[1]), at = d => foot.map((v, i) => v + (lug[i] - v) * d / reach)
 bone('strut_0', 0, ...foot)
 beam(box, 'plate', 0, at(-1), at(7), 3, 3)
 bone('strut_1', 0, ...foot, 'strut_0')
 beam(box, 'steel', 0, at(2.4), at(10.4), 2, 2)
 bone('strut_2', 0, ...foot, 'strut_1')
 beam(box, 'ivory', 0, at(4), at(12), 1, 1)

 // The tub: sloped walls, enamel plates between steel ribs, and a rolled rim.
 bone('tub', 0, ...hinge)
 box('iron', 0, 14, 0, 7, 2, 21)
 for (const s of sides) {
  const wall = (paint, out, z, w, h, d, up = 0) => {
   const a = 24.4 * PI / 180, [n, m] = [Math.cos(a), Math.sin(a)]
   box(paint, s * (6 + out * n + up * m), 18.6 - out * m + up * n, z, w, h, d, {roll: -s * 24.4})
  }
  wall('iron', 0, 0, 2, 12, 22)
  wall('guard', 1.3, 0, 1, 8, 12)
  for (const z of [-7, 7]) wall('steel', 1.4, z, 2, 12, 2, .3)
  box('steel', s * 8.6, 24.7, 0, 2, 2, 25)
 }
 for (const z of [-7, 7]) box('steel', 0, 16.5, z, 17, 1, 3)
 box('iron', 0, 21, -9.1, 13, 7, 3)
 box('iron', 0, 15.2, -9.3, 9, 5, 2)
 box('guard', 0, 21, 9.1, 13, 7, 3)
 box('hazard', 0, 15.2, 9.9, 9, 5, 2)
 box('steel', 0, 24.4, -11.8, 17, 2, 2)
 box('steel', 0, 24.4, 11.8, 17, 2, 2)

 // The face: eyes in the shade of two enamel brows over a riveted muzzle and a drop-front jaw.
 box('guard', 0, 17.4, -11, 10, 2, 2)
 for (const s of sides) {
  bone('eye_' + side(s), s * 3, 20.2, -10.9, 'tub')
  box('lens', s * 3, 20.2, -10.8, 2, 2, 1)
  bone('brow_' + side(s), s * 3.4, 22.4, -11, 'tub')
  box('trim', s * 3.4, 22.3, -11.6, 6, 2, 3, {roll: s * 2})
 }
 bone('jaw', 0, 13.4, -10.4, 'tub')
 box('steel', 0, 14.6, -11.3, 8, 3, 2)

 bone('coal', 0, 23, 0, 'tub')
 box('cartCoal', 0, 23.3, 0, 14, 3, 20)
 box('cartCoal', .4, 25.4, -.5, 10, 2, 14, {yaw: 4})
 for (const [i, [x, y, z, w, h, d, yaw]] of lumps.entries()) {
  bone('lump_' + i, x, y, z, 'tub')
  box(i === 1 ? 'cartCoal' : 'cartEmber', x, y, z, w, h, d, {yaw})
 }
 for (const [i, name] of embers.entries()) {
  bone(name, 3 * i - 3, 23, 2 * i - 2)
  box('lava', 3 * i - 3, 23, 2 * i - 2, 1, 1, 1)
 }
}

const long = {idle: 4, roll: 1.6, tip: 3.2, death: 2.6}
const rad = PI / 180, lap = 2 * PI * radius
// Where the hinge carries a point of the tub, given as [y, z] from the hinge, at a tilt in degrees.
const swing = ([y, z], tilt) => [y * cos(tilt * rad) - z * sin(tilt * rad), z * cos(tilt * rad) + y * sin(tilt * rad)]
// The idle creep along the track: a nudge forward, a wait, a longer way back and home again.
const creep = u => through((u % 1 + 1) % 1, [[0, 0], [.06, 0], [.24, -2.8], [.46, -2.8], [.7, 1.8], [.84, 1.8], [1, 0]])
const dash = (u, delay) => (creep(u - delay) - creep(u - delay - .03)) / .6

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true},
  {key: 'roll', length: long.roll, loop: true, travel: true, extra: paced(long.roll, {reach: lap, duty: 1})},
  {key: 'tip', length: long.tip, gesture: true}, hit, death(long.death)
 ],
 // Wheels and body share one number, so a wheel can never slip.
 travel(p, z) {
  p.move('heart', 0, 0, z)
  for (const name of [...wheels, 'axle_front', 'axle_rear']) p.turn(name, z / radius / rad)
 },
 // The tub on its hinge. The springs fill the gap below it and the strut follows the lug under its nose.
 tub(p, tilt, y = 0, yaw = 0, roll = 0) {
  p.move('tub', 0, y)
  p.turn('tub', tilt, yaw, roll)
  for (const s of sides) for (const [end, z] of [['front', -7], ['rear', 7]]) {
   const gap = y + (hinge[1] - z) * sin(tilt * rad) + s * 7.2 * sin(roll * rad)
   p.grow('spring_' + end + '_' + side(s), 1, max(.5, min(1.2, 1 + gap / 3)), 1)
  }
  const arm = [lug[0] - hinge[0], lug[1] - hinge[1]], tip = swing(arm, tilt).map((v, i) => v + hinge[i] - foot[i] + (i ? 0 : y))
  const rest = [lug[0] - foot[0], lug[1] - foot[1]], span = hypot(...rest), more = hypot(...tip) - span
  p.turn('strut_0', (atan2(tip[0], -tip[1]) - atan2(rest[0], -rest[1])) / rad)
  for (const [name, share] of [['strut_1', .48], ['strut_2', .52]]) p.move(name, 0, ...rest.map(v => v / span * more * share))
 },
 face(p, look, lift, gape = 0) {
  for (const s of sides) {
   p.move('eye_' + side(s), .6 * look, 0)
   p.move('brow_' + side(s), 0, .5 * lift)
   p.turn('brow_' + side(s), 0, 0, -s * 5 * lift)
  }
  p.move('jaw', 0, -.7 * gape)
  p.turn('jaw', -9 * gape)
 },
 idle(p, u) {
  const t = u * long.idle, look = through(u, [[0, 0], [.27, 0], [.33, 1], [.42, 1], [.5, -1], [.66, -1], [.76, 0], [1, 0]])
  const lag = dash(u, .015), late = dash(u, .06), last = dash(u, .1)
  motion.travel(p, creep(u))
  motion.tub(p, -2.6 * lag + 2.2 * late + .5 * wave(2 * u, .1), .2 * wave(2 * u) - .15, -3 * look, 1.8 * look + .5 * wave(u, .2))
  motion.face(p, 1.4 * look, .5 * Math.abs(look) + .3 * wave(2 * u, .2), .35 + .35 * wave(2 * u, .3))
  p.move('coal', 0, .2 * wave(2 * u, .15), .5 * last)
  for (const [i] of lumps.entries()) {
   p.move('lump_' + i, 0, .25 * wave(2 * u, .2 + .1 * i), .7 * last)
   p.turn('lump_' + i, 5 * last, 0, 3 * wave(u, .25 * i))
  }
  p.turn('lever', 5 * late - 4 * last)
  p.turn('hook', 9 * late - 6 * last, 6 * look)
  blink(p, t, [.7, 1.75, 1.95, 3.2])
  puffs(p, embers, u, {cycles: 2, strength: .8, travel: [1.5, 9, 2]})
  for (const name of embers) p.move(name, 0, 4)
 },
 // Two rail joints a turn. Each one knocks the front axle first and the rear axle .4 of a turn later.
 roll(p, u) {
  const t = u * long.roll, knock = (at, hz, fade) => [0, .5, 1, 1.5, 2].reduce((sum, beat) => sum + ring(t, (at + beat - 1.5) * long.roll, hz, fade), 0)
  const front = lag => knock(.1 + lag, 4, 7), rear = lag => knock(.5 + lag, 4, 7)
  motion.travel(p, 0)
  for (const name of [...wheels, 'axle_front', 'axle_rear']) p.turn(name, -360 * u)
  p.turn('heart', .5 * front(0) - .4 * rear(0), 0, .5 * wave(u))
  motion.tub(p, .6 + 2.4 * front(.02) - 1.2 * rear(.02), .1 + .5 * rear(.02) + .25 * front(.02), 0, 1.3 * wave(u, .12))
  motion.face(p, .4 * wave(u, .1), .3 + .5 * front(.05), .4 + .6 * front(.06))
  p.move('coal', 0, .3 + .5 * rear(.05))
  for (const [i] of lumps.entries()) {
   p.move('lump_' + i, .3 * wave(u, .3 * i), .5 + .9 * (i % 2 ? rear(.05 + .02 * i) : front(.06 + .02 * i)))
   p.turn('lump_' + i, 9 * front(.07 + .02 * i), 0, 6 * wave(u, .2 + .3 * i))
  }
  p.turn('lever', -4 + 7 * front(.05) + 5 * rear(.07))
  p.turn('hook', 8 + 14 * rear(.04), 5 * wave(u, .2))
  blink(p, t, [.85])
  puffs(p, embers, u, {cycles: 2, strength: .9, travel: [0, 4, 15]})
  for (const name of embers) p.move(name, 0, 4)
 },
 tip(p, u) {
  const t = u * long.tip, peak = 38
  const squat = hold(t, 0, .25, .32, .5), tilt = through(t, [[0, 0], [.32, 0], [.7, .52], [.8, .5], [1.15, 1], [1.95, 1], [2, 1]]) * (1 - drop((t - 1.95) / .4))
  const shake = hold(t, 1.4, 1.5, 1.75, 1.9) * wave(6 * (t - 1.4)), clank = ring(t, 2.35, 3, 5), pour = hold(t, 1.05, 1.3, 1.9, 2.3)
  const a = max(0, peak * tilt + 1.6 * shake + 2 * ring(t, 1.15, 4, 7) * (t < 1.95)) - 1.2 * squat + 5 * max(0, clank)
  const y = -.5 * squat + .5 * clank
  p.turn('heart', -.8 * squat)
  motion.travel(p, through(t, [[0, 0], [.3, -1.2], [.75, 1.6], [2.3, 1.6], [2.5, -.7], [2.9, 0], [3.2, 0]]))
  motion.tub(p, a, y, 0, .8 * shake)
  motion.face(p, 0, -.6 * squat + pour - .8 * bounce(t, 2.38, .2), .3 * squat + pour)
  p.move('coal', 0, 1.2 * pour + max(0, 1.4 * clank), 1.6 * pour)
  const loose = [1.32, 1.2, 1.05, 9]
  for (const [i, [x, ly, lz, , h]] of lumps.entries()) {
   const name = 'lump_' + i, after = t - loose[i], slide = smooth(after / .3), fly = max(0, after - .28)
   const jump = max(0, 2.6 * ring(t, 2.35 + .02 * i, 2.6, 4)), rim = [27.4 - hinge[0], 11.6 - hinge[1]]
   if (after <= 0 || t > 2.42) {
    p.move(name, 0, jump + (i === 3 ? 1.2 * pour : 0), i === 3 ? 4 * pour : 0)
    if (i === 3) p.turn(name, 20 * pour)
    else if (t > 2.42) p.grow(name, smooth((t - 2.42) / .3))
    continue
   }
   const own = [ly - hinge[0] + 1.5 * wave(min(.5, slide / 2)), lz - hinge[1]].map((v, k) => v + (rim[k] - v) * slide)
   let spot = own
   if (fly) {
    const [ry, rz] = swing(rim, peak), fall = Math.sqrt((ry + hinge[0] - h / 2) / 88), hop = max(0, fly - fall)
    const spin = (180 - a) * smooth(fly / (fall + .2)), low = h / 2 - hinge[0] + 2.4 * Math.abs(sin((spin + a) * rad))
    const arc = hop < .26 ? 44 * hop * (.26 - hop) * 1.4 : 0
    spot = swing([max(low + arc, ry - 88 * fly * fly), rz + (11 + 3 * i)  * min(fly, fall) + 9 * min(hop, .26)], -a)
    p.turn(name, spin)
   }
   p.move(name, [-5, 6, 1][i] * min(fly, .7), spot[0] + hinge[0] - ly, spot[1] + hinge[1] - lz)
   p.grow(name, 1 - smooth((t - 2.15) / .25))
  }
  p.turn('lever', -26 * hold(t, .2, .42, 1.9, 2.1) + 12 * ring(t, 2.05, 3, 4))
  p.turn('hook', 14 * ring(t, .4, 2, 3) + 22 * ring(t, 2.36, 2.4, 4))
  lids(p, 1 - max(.45 * squat, .5 * hold(t, .4, .6, .95, 1.15), hold(t, 2.25, 2.35, 2.45, 2.65)))
  puffs(p, embers, u, {cycles: 6, strength: 1.5 * hold(t, 1.2, 1.35, 1.9, 2.15), travel: [1, -17, 7]})
  for (const name of embers) p.move(name, 0, 0, 20)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u), late = recoil(max(0, u - .1))
  motion.travel(p, 2.4 * k)
  p.turn('heart', 1.5 * k)
  motion.tub(p, 7 * k, .4 * k, 0, 3 * k)
  motion.face(p, 0, -.8 * k, k)
  p.move('coal', 0, 1.2 * late, 0)
  for (const [i] of lumps.entries()) {
   p.move('lump_' + i, (i - 1.5) * .8 * late, (3 + i % 2) * late, 1.5 * late)
   p.turn('lump_' + i, 24 * late, 0, (i % 2 ? 1 : -1) * 18 * late)
  }
  p.turn('lever', -24 * k + 8 * late)
  p.turn('hook', 26 * late)
  lids(p, 1 - k)
  for (const name of embers) p.grow(name, 0)
 },
 // The front left wheel works loose and falls flat; the frame drops on the bare axle and the fire goes out.
 death(p, u) {
  const t = u * long.death, shudder = hold(t, 0, .12, .4, .62) * wave(5 * t), out = smooth((t - .3) / .42)
  const fall = drop((t - .74) / .24), thud = ring(t, .98, 3, 6), k = fall - .14 * max(0, thud)
  const sag = smooth((t - 1.05) / .5), cold = smooth((t - 1.1) / .8)
  p.move('heart', 0, -.82 * k)
  p.turn('heart', -7.2 * k, 0, -7 * k + .6 * shudder)
  level(p, 'axle_rear')
  level(p, 'axle_front', 0, 0, -12.5 * k)
  for (const name of wheels.slice(0, 4)) if (name !== 'wheel_front_left') place(p, [name], {roll: name === 'wheel_front_right' ? -12.5 * k : 0})
  const lean = drop((t - .78) / .46), coin = t > 1.24 ? Math.abs(ring(t, 1.24, 3.2, 5)) : 0
  place(p, ['wheel_front_left'], {x: 5.2 * out, roll: 7 * shudder - 8 * hold(t, .4, .62, .66, .8) - 90 * lean + 11 * coin})
  motion.tub(p, 1.2 * shudder + 4 * max(0, thud) - .8 * sag, -.4 * sag + .4 * max(0, thud), 0, 1.4 * shudder - 2 * thud - 1.6 * sag)
  motion.face(p, .5 * hold(t, .15, .3, .8, 1), hold(t, .15, .35, .8, 1.1) - 1.1 * sag, hold(t, .5, .75, .9, 1.2) + .9 * sag)
  p.move('coal', 0, max(0, 1.4 * thud) - .5 * sag, -.6 * sag)
  for (const [i] of lumps.entries()) {
   p.move('lump_' + i, .9 * sag, max(0, 3 * ring(t, 1 + .03 * i, 2.4, 5)) - (i === 1 ? .3 : .9) * cold, -1.2 * sag)
   p.turn('lump_' + i, -14 * sag, 0, -10 * sag)
   if (i !== 1) p.grow('lump_' + i, 1 - .62 * cold)
  }
  p.turn('lever', 6 * shudder - 38 * smooth((t - 1) / .35) + 9 * ring(t, 1.35, 3, 5))
  p.turn('hook', 8 * shudder + 18 * ring(t, .98, 2.2, 4))
  lids(p, 1 - .45 * hold(t, .05, .15, .3, .45) - smooth((t - 1.35) / .5))
  puffs(p, embers, u, {cycles: 3, strength: 1.2 * hold(t, .9, 1, 1.4, 1.8), travel: [2, 10, -3]})
  for (const name of embers) p.move(name, 0, 4)
 }
}
