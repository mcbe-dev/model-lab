import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, edge, rivet, surface} from '../tones.mjs'
import {wave, smooth, hold, ring} from '../curves.mjs'
import {booster, steeringWheel, seat} from './parts.mjs'

export const options = {
 story: 'A long brass roadster that carries the race results by telegraph. Its antenna whips in the wind, and its narrow nose makes it the fastest machine on a straight.',
 health: 34, collision: {width: 1.3, height: 1.1}, yaw: 1.1, pitch: .26, seat: [0, .5, .2]
}
export const spec = {
 front: {x: 8, z: -13, D: 8, W: 2, tyre: 'whitewall', wing: {paint: 'red', angles: [-34, 0, 34]}},
 rear: {x: 8.5, z: 9, D: 10, W: 3, tyre: 'whitewall', wing: {paint: 'red'}}, center: 8, hz: 2.8
}
export const coats = {
 // The lamp of the low cowl: a slimmer brass frame than the tall machines carry, so both eyes stay large.
 window(f) {
  if (f.side !== 1) return surface(ramps.navy, f)
  if (!edge(f)) return rivet({...f, x: f.x + 1, y: f.y + 1, W: f.W + 2, H: f.H + 2}, ramps.gold[1]) ?? ramps.gold[f.y ? f.y === f.H - 1 ? 2 : 3 : 5]
  const X = Math.abs(f.x + .5 - f.W / 2)
  return X > .5 && X < 3 && f.y > 1 && f.y < f.H - 1 ? ramps.glow[X < 2 && f.y === 2 ? 5 : 4] : ramps.ink[(f.x + f.y) % 2]
 }
}
export const marks = {
 // Cooling slits pressed into the flanks of the bonnet, each with a bright lip.
 louvre({x, y, W, H}) {
  if (y < 1 || y > H - 2 || x < 2 || x > W - 3) return
  return x % 2 ? ramps.cream[y === 1 ? 4 : 5] : ramps.ink[y === 1 ? 0 : 2]
 }
}

export function build({bone, box, within}) {
 // Frame, running boards with an airmail edge and the bumper on its irons.
 box('navy', 0, 3.5, -10, 6, 2, 13)
 box('navy', 0, 3.5, 2.5, 10, 2, 12)
 box('cream+airmail:0134', 0, 3.5, -20, 11, 2, 1)
 for (const s of sides) {
  box('slate', s * 2.5, 3.5, -18.25, 1, 1, 3)
  box('cream+airmail:0123', s * 7, 3, -2.5, 4, 1, 10)
 }
 // The radiator shell stands upright ahead of a bonnet that widens and rises to the cowl.
 box('grille', 0, 7.5, -18, 7, 7, 2)
 box('gold', 0, 11.25, -18, 5, 1, 2)
 box('gold', 0, 12.25, -18, 1, 1, 1)
 box('cream', 0, 6, -10.5, 6, 6, 13)
 for (const s of sides) box('cream+louvre:02', s * 3.5, 6.5, -10.5, 1, 6, 13, {yaw: s * 4.4})
 within([0, 9.6, -10.5], {pitch: -3}, () => {
  box('cream', 0, 0, 0, 6, 1, 13)
  box('red', 0, .3, 0, 2, 1, 12)
  // The bonnet strap with its buckle.
  box('leather', 0, .6, 3, 7, 1, 2)
  box('gold', 0, .9, 3, 3, 1, 1)
 })
 for (const s of sides) box('leather', s * 3.9, 6.75, -7.5, 1, 6, 2)
 // Exhaust headers leave the bonnet, join a brass pipe along the sill and end in a muffler.
 for (const s of sides) {
  for (const z of [-6.75, -5]) box('gold', s * 5.7, 6, z, 5, 1, 1, {roll: -s * 38})
  box('gold', s * 7.5, 4.5, -5, 2, 2, 5)
  box('plate', s * 7.5, 5, 0, 3, 3, 5)
  box('gold', s * 7.5, 5, -2, 4, 2, 1)
  box('gold', s * 9, 4.5, 1.5, 2, 1, 1)
 }
 // The scuttle with the lamp and a small aero screen.
 box('cream', 0, 7.5, -2.75, 11, 6, 4)
 box('cream', 0, 12.75, -3, 9, 6, 2)
 box('window', 0, 12.75, -4.5, 9, 6, 1)
 box('cream', 0, 16, -3.25, 10, 1, 4)
 within([0, 16.25, -3], {pitch: 26}, () => {
  box('lens', 0, 1.5, 0, 5, 3, 1)
  box('gold', 0, 3.5, 0, 7, 1, 1)
  for (const s of sides) box('gold', s * 3, 1.5, 0, 1, 3, 1)
 })
 // A cut-down tub with leather rolled over its edge.
 for (const s of sides) {
  box('cream', s * 5, 6, 3.5, 1, 5, 9)
  box('leather', s * 5, 8.75, 3.75, 1, 1, 9)
  box('cream', s * 5, 9, 1.25, 1, 2, 6, {pitch: 22})
 }
 seat(box, {y: 5.5, z: 2.5}, within)
 // The boat tail: the flanks draw in towards the booster bay.
 box('cream', 0, 7.25, 8.5, 10, 8, 1)
 for (const s of sides) {
  box('cream+recess:' + (s > 0 ? 0 : 2), s * 4.75, 7, 12.5, 1, 8, 9, {yaw: -s * 6})
  box('glow', s * 4.25, 9.75, 17.1, 1, 2, 1)
 }
 box('navy+recess:4', 0, 3, 12.75, 9, 1, 8)
 box('cream', 0, 11.5, 11, 10, 1, 5)
 box('red+recess:4', 0, 8.05, 15, 7, 1, 3)
 box('red+recess:3', 0, 9.75, 13, 7, 3, 1)
 box('cream+recess:1', 0, 9.8, 16.75, 8, 2, 1)
 box('cream', 0, 8.35, 16.25, 5, 1, 5, {yaw: 45})
 // The headrest runs out into a fin on the deck.
 box('red', 0, 14, 9.6, 4, 5, 2)
 box('red', 0, 16.75, 9.75, 2, 1, 2)
 box('red', 0, 13, 11.25, 2, 2, 4)
 box('red', 0, 14.5, 10.6, 2, 3, 5, {pitch: 35})
 // The insulator of the antenna and the bed of the telegraph key.
 box('cream', -3.5, 12.5, 11, 2, 2, 2)
 box('navy', 3.5, 12.25, 11, 2, 1, 4)
 box('gold', 3.5, 12.75, 10.75, 2, 1, 1)
 bone('key', 3.5, 13.5, 10.75, 'body')
 box('gold', 3.5, 13.75, 11, 1, 1, 4)
 box('ink', 3.5, 14.5, 12.5, 2, 1, 1)
 bone('antenna', -3.5, 13.5, 11, 'body')
 box('gold', -3.5, 15.5, 11, 1, 4, 1)
 bone('antenna_2', -3.5, 17.5, 11, 'antenna')
 box('gold', -3.5, 19.5, 11, 1, 4, 1)
 bone('antenna_3', -3.5, 21.5, 11, 'antenna_2')
 box('gold', -3.5, 23, 11, 1, 3, 1)
 box('red', -3.5, 25.5, 11, 2, 2, 2)
 bone('hatch', 0, 12, 13.5, 'body')
 box('cream+airmail:4', 0, 11.25, 15.5, 9, 1, 4, {pitch: 8})
 box('gold', 0, 11.75, 16.75, 3, 1, 1, {pitch: 8})
 bone('fx_parcel', 0, 9.6, 15.35, 'body')
 box('cream+airmail:0123+string', 0, 9.6, 15.35, 5, 2, 3)
 // The tip of the tail is a pair of doors that meet in a point.
 for (const s of sides) {
  bone('door_' + side(s), s * 4.25, 5.5, 17, 'body')
  within([s * 4.25, 5.5, 17], {yaw: -s * 55}, () => {
   box('red+recess:' + (s > 0 ? 0 : 2), s * .25, 0, 2.5, 1, 5, 5)
   box('gold', s * .55, .5, 2.5, 1, 1, 2)
  })
 }
 booster(bone, box, {y: 5.5, z: 17, arm: 2.6})
 steeringWheel(bone, box, within, [13, .6])
}

// Both halves of the tail swing out to the sides.
export function doors(p, open) {
 for (const s of sides) p.turn('door_' + side(s), 0, s * 115 * open)
}

export const loose = {
 antenna: {hz: 2.8, fade: .2, limit: 24, showoff: {hz: 5}},
 antenna_2: {hz: 3.4, fade: .18, limit: 20, showoff: {hz: 6}},
 antenna_3: {hz: 4.2, fade: .16, limit: 20, showoff: {hz: 7}}
}
const segments = ['antenna', 'antenna_2', 'antenna_3']

// The key taps "SP" for Stormpost: [start, end] of each dot and dash in seconds.
const taps = []
let at = .25
for (const letter of ['...', '.--.']) {
 for (const sign of letter) {
  taps.push([at, at += sign === '.' ? .1 : .25])
  at += .1
 }
 at += .15
}

export function pose(p, key, u, t) {
 // The airflow bends the antenna back, each segment a little further than the one below.
 const wind = {
  drive: 1, item: 1, land: .7, air: 1, boost: 1 + 1.2 * hold(u, .2, .32, .7, .92),
  nitro: 1 + hold(u, .1, .2, .82, .95) + .7 * hold(u, .3, .4, .78, .9), reverse: -.35
 }[key] ?? 0
 const cycles = {drive: 3, air: 2, boost: 6, nitro: 10}[key]
 segments.forEach((name, i) => {
  if (wind) p.turn(name, [7, 4, 5][i] * wind)
  if (cycles) p.turn(name, (.5 + .4 * i) * wind * wave(u, .16 * i, cycles), 0, (.4 + .3 * i) * wind * wave(u, .1 + .16 * i, cycles - 1))
 })
 // Bends swing the antenna outwards.
 const load = key === 'steer' ? t < 1 ? -smooth(t) : t < 3 ? t - 2 : 1 - smooth(t - 3) : 0
 if (key === 'steer') for (const name of segments) p.turn(name, 0, 0, -3 * load)
 if (key === 'drift_left' || key === 'drift_right') for (const name of segments) p.turn(name, 0, 0, key === 'drift_left' ? -3 : 3)
 if (key === 'showoff') {
  const down = taps.some(([from, to]) => t > from - .001 && t < to - .001)
  if (down) p.turn('key', -12)
  else p.turn('key', 0)
  for (const [from] of taps) segments.forEach((name, i) => p.turn(name, 4 * ring(t, from + .03 * i, 4, 8), 0, 2.5 * ring(t, from + .03 * i, 5, 8)))
 }
 if (key === 'death') {
  const limp = smooth((u - .5) / .3)
  segments.forEach((name, i) => p.turn(name, [14, 16, 20][i] * limp, 0, [8, 9, 10][i] * limp))
 }
}
