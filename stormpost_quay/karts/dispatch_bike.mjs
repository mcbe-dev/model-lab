import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, surface, edge, clamp} from '../tones.mjs'
import {smooth, wave, ring} from '../curves.mjs'
import {about, booster, wheel, wing} from './parts.mjs'

export const options = {
 story: 'A dispatch rider\'s motorbike with a mailbag on each side. It leans hard into the bends, parks on a side stand, and its tail opens on a booster when the rider needs the road clear.',
 health: 32, collision: {width: 1, height: 1.3}, yaw: 1.2, pitch: .24, seat: [0, .75, -.3]
}
const rake = 18, head = [0, 18, -8.2], axle = [0, 5, -14], hub = [0, 5, 12]
export const spec = {
 kind: 'bike', center: 9, hz: 2.6, rake, head: head[2],
 front: {z: axle[2], D: 10, W: 2}, rear: {z: hub[2], D: 10, W: 3}
}
export const marks = {
 // A cream flash that narrows toward the saddle. Both flanks point the same way.
 flash({side, x, y, W, H}) {
  const along = side === 0 ? W - 1 - x : x, top = 1 + Math.floor(along / 4)
  return y >= top && y < H - 1 ? ramps.cream[y === top ? 5 : 4] : undefined
 },
 // A letter sealed in red wax, for the walls of the tail box.
 letter({x, y, W}) {
  const from = Math.abs(x + .5 - W / 2)
  if (from > 3 || y < 1 || y > 3) return
  if (from < 1 && y === 2) return ramps.red[5]
  return ramps.cream[from < 2 ? y === 3 ? 3 : 5 : y === 1 ? 1 : 4]
 },
 mirror: ({x, y}) => ramps.lens[(x + y) % 3 ? 3 : 5]
}

// The headlamp has the brass frame and dark ring of the lamp windows, drawn thinner around a wide lens.
export const coats = {
 headlamp(f) {
  if (f.side !== 1) return surface(ramps.navy, f)
  const e = edge(f)
  if (!e) return surface(ramps.gold, f)
  if (e === 1) return ramps.ink[(f.x + f.y) % 2]
  return ramps.glow[clamp(5.4 - Math.hypot(f.x + .5 - f.W / 2, f.y + .5 - f.H / 2) * .7)]
 }
}

export function build({bone, box, within}) {
 // --- Frame -------------------------------------------------------------------
 within(head, {pitch: rake}, () => box('navy', 0, -.5, .2, 2, 4, 2))
 box('navy', 0, 16, -7, 3, 3, 3)
 box('navy', 0, 13.5, -1, 3, 1, 12)
 within([0, 10.2, -6.6], {pitch: -11}, () => box('navy', 0, 0, 0, 2, 12, 1))
 for (const s of sides) {
  box('navy', s * 3.7, 7.5, 4, 1, 4, 3)
  within([s * 2.85, 10.6, 5.6], {pitch: 32}, () => box('navy', 0, 0, 0, 1, 7, 1))
  box('navy', s * 3.2, 13.4, 11, 1, 1, 14)
 }
 // --- V-twin: finned cylinders under brass rocker covers on a riveted crankcase ----
 box('plate', 0, 5.7, -1.5, 7, 5, 7)
 box('slate', 0, 6.4, 3, 5, 4, 3)
 for (const s of sides) within([0, 5.5, -1.5], {pitch: s * 24}, () => {
  box('ink', 0, 4.5, 0, 4, 5, 3)
  for (const y of [3, 4.75, 6.5]) box('slate', 0, y, 0, 6, 1, 5)
  box('gold', 0, 8, 0, 5, 2, 4)
 })
 // The front cylinder breathes out on both sides, and its left pipe crosses under the engine to the
 // right silencer. The rear cylinder has the left silencer to itself.
 for (const s of sides) {
  box('navy', s * 3.7, 6.9, -1.7, 1, 4, 4)
  box('gold', s * 3.95, 6.9, -1.7, 1, 2, 2, {pitch: 45})
  box('gold', s * 3.4, 10, -4, 2, 2, 2, {pitch: -24})
  box('gold', s * 3.7, 8, -5, 2, 5, 2, {pitch: -8})
  box('gold', s * 3.7, 5.3, -4.2, 2, 3, 2, {pitch: -50})
  box('plate', s * 5.5, 6.1, 10, 2, 3, 7)
  box('gold+recess:3', s * 5.5, 6.1, 14, 2, 3, 1)
  box('gold', s * 4.7, 5.7, 5.6, 2, 2, 3)
  // Foot pegs, bolted to the crankcase.
  box('slate', s * 4.6, 6.4, .9, 4, 1, 1)
  box('leather', s * 6.7, 6.7, .9, 2, 1, 3)
 }
 box('gold', -3.7, 4.6, .9, 2, 2, 9)
 box('gold', 3.4, 10, 1, 2, 2, 2, {pitch: 24})
 box('gold', 3.7, 7.6, 3.1, 2, 6, 2, {pitch: -34})
 box('navy', 3.7, 4.6, -1.6, 1, 2, 2)
 // --- Tank and saddle -----------------------------------------------------------
 box('red+flash:02', 0, 16.5, -2.8, 8, 4, 7)
 box('red', 0, 19, -2.9, 6, 1, 6)
 box('red', 0, 16.6, -6.6, 6, 3, 1)
 within([0, 16.2, 1.6], {pitch: 14}, () => box('red', 0, 0, 0, 6, 3, 4))
 box('gold', 0, 19.8, -4, 2, 1, 2)
 box('leather', 0, 13.6, 5, 8, 2, 5)
 box('leather', 0, 13.7, 2.2, 4, 2, 3)
 box('leather', 0, 15.2, 6.3, 6, 1, 2)
 for (const s of sides) box('coil', s * 2.8, 11.2, 5, 2, 3, 2)
 box('navy', 0, 9.6, 4.4, 7, 1, 2)
 // Damper rods; their tubes ride on the swingarm.
 for (const s of sides) {
  box('slate', s * 3.2, 9.7, 8.8, 1, 7, 1)
  box('coil', s * 3.2, 11.7, 8.8, 2, 3, 2)
 }
 // --- Tail box: the mail hold in front, the booster bay behind it ------------------
 box('red+recess:4', 0, 14.5, 13.5, 9, 1, 11)
 box('guard+recess:3', 0, 17.5, 8.5, 9, 5, 1)
 for (const s of sides) box(s > 0 ? 'guard+letter:2+recess:0' : 'guard+letter:0+recess:2', s * 4, 17.5, 14, 1, 5, 10)
 box('red+recess:5', 0, 20.5, 16.5, 9, 1, 5)
 box('leather', 0, 17.6, 7.7, 7, 4, 1)
 for (const s of sides) box('glow', s * 4, 18.5, 19.2, 1, 2, 1)
 bone('hatch', 0, 20.4, 8, 'body')
 box('cream+airmail:4', 0, 20.6, 11, 9, 1, 6)
 box('gold', 0, 21.1, 13, 3, 1, 1)
 bone('fx_parcel', 0, 17.2, 10.1, 'body')
 box('cream+airmail:0123+string', 0, 17.2, 10.1, 5, 4, 2)
 bone('shutter', 0, 20, 18.9, 'body')
 box('plate', 0, 17.5, 18.5, 7, 5, 1)
 box('gold', 0, 17.2, 19.1, 3, 1, 1)
 booster(bone, box, {y: 17.4, z: 18.7})
 // --- Mailbags, buckled to the tail rails -------------------------------------------
 for (const s of sides) {
  bone('bag_' + side(s), s * 4.7, 14, 13.5, 'body')
  box('leather', s * 6.7, 11, 14, 4, 6, 7)
  box('cream+airmail:4', s * 6.95, 14.2, 14, 4, 1, 8)
  box('cream+airmail:02', s * 8.95, 12.9, 14, 1, 3, 8)
  for (const z of [11.8, 16.2]) box('gold', s * 9.3, 11.3, z, 1, 2, 1)
 }
 // The side stand lies folded along the frame; the idle clip swings it down.
 const stand = [4, 5, -1.6]
 bone('kickstand', ...stand, 'body')
 within(stand, {pitch: -84}, () => {
  box('slate', .4, -2, 0, 1, 4, 1, {roll: 12})
  box('gold', .9, -4.05, 0, 2, 1, 1)
 })
 // --- Rear end: swingarm, mudguard and wheel stay on the road ---------------------------
 bone('swingarm', 0, 6.2, 4, 'lean')
 for (const s of sides) {
  within([s * 2.6, 5.6, 8.2], {pitch: 8}, () => box('slate', 0, 0, 0, 1, 2, 9))
  box('slate', s * 3.2, 6.3, 8.8, 2, 3, 2)
  box('gold', s * 3.1, 5, 12, 1, 2, 2)
 }
 wing(box, hub, spec.rear, {paint: 'red', angles: [-40, 0, 40, 78], gap: .6})
 bone('wheel_rear', ...hub, 'lean')
 wheel(box, hub, spec.rear)
 // --- Fork: everything on the raked steering axis --------------------------------------
 const reach = -14.156, lane = -1.5
 bone('fork', ...head, 'lean')
 within(head, {pitch: rake}, () => {
  box('navy', 0, -2.5, lane, 8, 1, 3)
  box('gold', 0, 1.5, lane, 8, 1, 3)
  for (const s of sides) box('gold', s * 3, -4, lane, 1, 10, 1)
  box('slate', 0, 3.2, -.6, 3, 3, 2)
  box('slate', 0, 5, -.3, 9, 1, 1)
  for (const s of sides) {
   within([s * 5.6, 5, .1], {yaw: -s * 20}, () => {
    box('leather', s * .6, 0, 0, 4, 2, 2)
    box('gold', s * 2.8, 0, 0, 1, 1, 1)
    box('slate', s * .3, 0, -1.8, 4, 1, 1)
   })
   box('gold', s * 4, 6.4, -.6, 1, 2, 1, {roll: -s * 14})
   box('gold+mirror:3', s * 5, 8.1, -.7, 3, 2, 1, {yaw: s * 8})
  }
  box('gold', -2, 6.2, -.4, 2, 2, 2)
 })
 box('guard', 0, 18.8, -11.8, 8, 7, 3)
 box('headlamp', 0, 18.8, -13.6, 8, 7, 1)
 box('red', 0, 22.6, -12.2, 6, 1, 4)
 bone('legs', ...axle, 'fork')
 within(head, {pitch: rake}, () => {
  for (const s of sides) {
   box('slate', s * 3, reach + 3.6, lane, 2, 8, 2)
   box('gold', s * 4, reach, lane, 1, 2, 2)
  }
 })
 wing(box, axle, spec.front, {paint: 'red', angles: [-50, -10, 30, 66], gap: .6, overhang: 2})
 bone('wheel_front', ...axle, 'fork')
 wheel(box, axle, spec.front)
}

// The mailbags hang from their rails and swing a little.
export const loose = {
 bag_left: {hz: 2.2, fade: .28, limit: [9, 9, 7]}, bag_right: {hz: 2.2, fade: .28, limit: [9, 9, 7]}
}

// The bars answer every jolt, and the burnout swings the tail around the braked front wheel.
export function pose(p, key, u, t) {
 const fade = 1 - smooth((u - .82) / .16), bars = angle => p.turn('fork', ...about(rake, {yaw: angle}))
 const shake = (at, size) => bars(size * ring(t, at, 3.2, 5) * fade)
 if (key === 'bump') shake(.02, 20)
 if (key === 'launch') shake(1.12, 16)
 if (key === 'respawn') shake(.58, 10)
 if (key === 'spin') bars(-16 * smooth(u / .12) * (1 - smooth((u - .5) / .36)))
 if (key === 'showoff') {
  const k = smooth((u - .1) / .14) * (1 - smooth((u - .74) / .18)), slide = 9 * wave(u, .1, 3) * k
  const a = slide * Math.PI / 180, z = axle[2]
  p.turn('heart', 0, slide)
  p.move('heart', -z * Math.sin(a), 0, z - z * Math.cos(a))
  bars(-slide)
  p.turn('lean', 0, 0, .7 * slide)
 }
}
