import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, ramp, stops, accent, wobble, hold, hit, death} from '../curves.mjs'
import {hang} from '../limbs.mjs'
import {transforms} from '../rig.mjs'

export const id = 'censer_rotor'

const {sin, cos, min, max, abs, round, PI, SQRT2} = Math
const feet = [['foot_left', 55], ['foot_right', -55], ['foot_back', 180]]
// The court lotus, brushed on the four cut corners of the belly.
const lotus = ['..#..', '#.#.#', '##.##', '.###.']

export function paints({ramps, stone, glaze, gilt, moonlight}) {
 const enamel = f => glaze({...f, side: 1, y: 2, H: 9})
 return {
  // Pierced gilt work with moonlight behind the slots.
  censer_mesh(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return gilt(f, 3)
   if (y === 0 || y === H - 1 || (x - (W >> 1)) % 2) return gilt(f, y === H - 1 ? 2 : 3)
   return ramps.glow[y === 1 ? 2 : 4]
  },
  // The porcelain belly: a brushed lotus over a cobalt belt with gilt studs.
  censer_belly(f) {
   const {x, y, W, H, side} = f, row = y - H + 4
   if (side > 3) return stone(f, 1)
   if (row === 3) return gilt({...f, y: 2}, 3)
   if (row >= 0) return row === 1 && abs(x + .5 - W / 2) % 4 < 1 ? ramps.gold[4] : glaze({...f, y: row, H: 3})
   if (W < 8 && lotus[y - 1]?.[x - 1] === '#') return ramps.cobalt[y < 3 ? 4 : 3]
   return stone({...f, H: H - 3}, 1)
  },
  // Enamel with one lit rim, so crossed slabs join into a calm dome.
  censer_enamel: f => glaze(f.side === 4 ? {...f, side: 1, y: 2, H: 9} : f),
  // An enamel drum lying on its side between two gilt hoops. Only its facets carry the hoops:
  // on the inner faces of the crossed slabs they would show as stray lines.
  censer_drum(f) {
   const {x, y, W, H, side} = f
   const hoop = (x === 0 || x === W - 1) && (side > 3 || side % 2 && (y === 0 || y === H - 1))
   return hoop ? gilt({...f, side: 1, y: 2}, 3) : glaze({...f, side: 1, y: 2, H: 9})
  },
  // A round lamp glass in its gilt bezel, for the outer sides of the pods.
  censer_lens(f) {
   const {x, y, W, H, side} = f
   if (side !== 0 && side !== 2) return gilt(f, 3)
   if ((x === 0 || x === W - 1) && (y === 0 || y === H - 1)) return ramps.gold[2]
   return min(x, y, W - 1 - x, H - 1 - y) === 0 ? gilt(f, 4) : moonlight(f)
  }
 }
}

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'An incense burner that learned to fly. It hovers over the night terrace on a striped rotor, drips moonlight wherever the air smells of rain and lifts its own lid to let the incense out.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.4}, yaw: .62, pitch: .26
 })
 // One course of the pot: a square with its corners cut, from two crossed slabs and two diagonal ones.
 const course = (paint, y, h, width, cut) => {
  const flat = width - 2 * cut, corner = round(cut * SQRT2), across = round((width - cut) * SQRT2)
  for (const yaw of [0, 90]) box(paint, 0, y, 0, flat, h, width, {yaw})
  for (const yaw of [45, -45]) box(paint, 0, y, 0, corner, h, across, {yaw})
 }
 // A small course from two crossed slabs.
 const step = (paint, y, h, width) => {
  box(paint, 0, y, 0, width, h, width - 4)
  box(paint, 0, y, 0, width - 4, h, width)
 }
 bone('heart', 0, 20, 0, null)
 course('censer_belly', 17, 10, 18, 5)
 course('marble', 22.5, 1, 16, 4.5)
 step('glaze', 24, 2, 12)
 course('ivory', 26, 2, 16, 4.5)
 course('ivory', 11, 2, 14, 4)
 box('brass', 0, 9.5, 0, 9, 1, 9)
 box('glaze', 0, 8.5, 0, 5, 1, 5)
 box('brass', 0, 8, 0, 3, 2, 3)
 box('window', 0, 17.5, -8.5, 10, 10, 3)
 box('cloison', 0, 17.5, 9.5, 10, 9, 2)
 box('louver', 0, 16.5, 10, 8, 5, 2)
 box('brass', 0, 20, 11, 4, 1, 1)
 box('pearl', 0, 28.5, 0, 6, 3, 6)
 box('brass', 0, 29, 0, 2, 7, 2)
 for (const s of sides) {
  const lean = {roll: -10 * s, pivot: [s * 9, 27, 0]}
  box('brass', s * 8, 29, 0, 2, 5, 2, lean)
  box('brass', s * 12, 29, 0, 2, 5, 2, lean)
  box('brass', s * 10, 32.5, 0, 6, 2, 2, lean)
  box('brass', s * 10.5, 26.5, 0, 6, 1, 2)
  box('brass', s * 9.5, 20, 0, 1, 5, 5)
  box('brass', s * 11, 20, 0, 3, 3, 2)
 }
 bone('lid', 0, 27, 0)
 course('censer_mesh', 29, 4, 13, 3.5)
 course('censer_enamel', 31.5, 1, 11, 3)
 step('censer_enamel', 32.5, 1, 8)
 bone('mast', 0, 34, 0, 'lid')
 box('brass', 0, 33.5, 0, 5, 1, 5)
 box('glaze', 0, 35, 0, 3, 2, 3)
 bone('rotor', 0, 37, 0, 'mast')
 box('brass', 0, 36.5, 0, 7, 1, 7)
 box('glaze', 0, 38, 0, 5, 3, 5)
 box('brass', 0, 39.5, 0, 3, 1, 3)
 box('pearl', 0, 41, 0, 2, 2, 2)
 for (const s of sides) {
  bone('blade_' + side(s), s * 3, 37.5, 0, 'rotor')
  box('brass', s * 4.5, 37.5, 0, 3, 2, 3)
  box('glaze', s * 9, 37.5, 0, 8, 1, 5, {pitch: s * 8})
  box('blade', s * 17.5, 37.5, 0, 9, 1, 4, {pitch: s * 8})
  box('brass', s * 23, 38, 0, 2, 1, 4, {pitch: s * 8, roll: s * 30})
  bone('blade_' + (s < 0 ? 'front' : 'back'), 0, 37.5, s * 3, 'rotor')
  box('brass', 0, 37.5, s * 4.5, 3, 2, 3)
  box('glaze', 0, 37.5, s * 9, 5, 1, 8, {roll: s * 8})
  box('blade', 0, 37.5, s * 17.5, 4, 1, 9, {roll: s * 8})
  box('brass', 0, 38, s * 23, 4, 1, 2, {pitch: -s * 30, roll: s * 8})
 }
 for (const s of sides) {
  const name = side(s), x = s * 14.5
  bone('pod_' + name, s * 11, 20, 0)
  for (const pitch of [0, 45, 90, 135]) box('censer_drum', x, 20, 0, 5, 9, 4, {pitch})
  box('censer_lens', s * 17.5, 20, 0, 1, 6, 6)
  bone('tassel_' + name, x, 15.5, 0, 'pod_' + name)
  box('ivory', x, 14.5, 0, 1, 2, 1)
  box('glaze', x, 13, 0, 3, 2, 3)
  box('lamp', x, 10, 0, 3, 4, 3)
  bone('fringe_' + name, x, 8, 0, 'tassel_' + name)
  box('brass', x, 7.5, 0, 2, 1, 2)
 }
 for (const [name, angle] of feet) {
  const at = r => [r * sin(angle * PI / 180), -r * cos(angle * PI / 180)]
  const [hx, hz] = at(6), part = (r, y, w, h, d, pitch) => box('brass', at(r)[0], y, at(r)[1], w, h, d, {yaw: -angle, pitch})
  bone(name, hx, 11.5, hz)
  part(7.6, 10.6, 4, 3, 4, 22)
  part(8.4, 8.6, 2, 3, 2, 8)
  part(9, 7.5, 3, 1, 3, 0)
 }
 for (let i = 0; i < 3; i++) {
  bone('drop_' + i, 0, 7 - 2.5 * i, 0)
  box('pearl', 0, 6 - 2.5 * i, 0, 2, 2, 2)
 }
}

const nozzle = [0, 7, 0]
const lamps = sides.map(s => 'tassel_' + side(s))
const cruise = 450 // Rotor speed at a steady hover, in degrees per second.

// Raise the blade tips. A loaded rotor cones upward and a stopped one droops.
function cone(p, angle) {
 for (const s of sides) {
  p.turn('blade_' + side(s), 0, 0, s * angle)
  p.turn('blade_' + (s < 0 ? 'front' : 'back'), -s * angle)
 }
}
// Move a bone of the body so its pivot reaches a place in the world.
function place(p, name, target) {
 const {pivot} = p.bones.find(b => b.name === name), body = transforms(p.bones, p.pose).heart, origin = body([0, 0, 0])
 const local = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => body(axis, true).reduce((sum, v, i) => sum + v * (target[i] - origin[i]), 0))
 p.move(name, ...local.map((v, i) => v - pivot[i]))
}
// Moonlight gathers on the nozzle, stretches, lets go and falls ever faster until it fades on the floor.
function drip(p, u, {cycles = 1, strength = 1, wind = 0} = {}) {
 const [x, y, z] = transforms(p.bones, p.pose).heart(nozzle)
 for (let i = 0; i < 3; i++) {
  const t = ((cycles * u + i / 3) % 1 + 1) % 1, fallen = strength && max(0, (t - .62) / .3)
  const size = strength * smooth(t / .5) * (1 - smooth((t - .86) / .1)), long = 1 + .7 * hold(t, .42, .62, .66, .8)
  place(p, 'drop_' + i, [x, y - (y - 1.5) * min(1, fallen) ** 2, z + wind * fallen])
  hang(p, 'drop_' + i)
  p.grow('drop_' + i, size / long ** .5, size * long, size / long ** .5)
 }
}
// The hover all clips share. The body leans against each drift, the pods answer later and the lamps last.
function hover(p, u, much = 1) {
 const x = wave(u, .1), z = wave(u, .3, 2)
 p.move('heart', .8 * much * x, much * wave(u), .5 * much * z)
 p.turn('heart', -1.6 * much * z, 2 * much * wave(u, .35), 2.4 * much * x)
 sides.forEach((s, i) => p.turn('pod_' + side(s), 2.5 * much * wave(u, .45 + i * .17, 2)))
}
function sway(p, u, {pitch = 0, roll = 0, much = 1, cycles = 2} = {}) {
 sides.forEach((s, i) => {
  hang(p, lamps[i], pitch + 5 * much * wave(u, .55 + i * .2, cycles), s * roll + 4 * much * wave(u, .3 + i * .24, cycles))
  p.turn('fringe_' + side(s), 7 * much * wave(u, .68 + i * .2, cycles), 0, 5 * much * wave(u, .43 + i * .24, cycles))
 })
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
  {key: 'incense', length: 3.6, gesture: true}, hit(), death(2.8)
 ],
 idle(p, u) {
  p.turn('rotor', 0, 4 * cruise * u)
  cone(p, 2)
  hover(p, u)
  sway(p, u)
  drip(p, u, {cycles: 2})
 },
 fly(p, u) {
  p.turn('rotor', 0, 1440 * u)
  cone(p, 4)
  p.move('heart', .5 * wave(u, .1), .7 * wave(u), 0)
  p.turn('heart', -14 + 1.2 * wave(u, .2), 0, 2.5 * wave(u, .1))
  sides.forEach((s, i) => p.turn('pod_' + side(s), 6 + 2 * wave(u, .3 + i * .2)))
  sway(p, u, {pitch: -24, much: .8, cycles: 2})
  drip(p, u, {cycles: 1, wind: 9})
 },
 incense(p, u) {
  const open = hold(u, .16, .34, .74, .9), rise = stops(u, [[0, 0], [.1, -1.2], [.36, 4.5], [.7, 4], [.92, -.6], [1, 0]])
  const clank = wobble(u, .89, 9, 26)
  p.turn('rotor', 0, 3.6 * cruise * u + 900 * ramp(u, .04, .94))
  cone(p, 2 + 5 * hold(u, .05, .3, .7, .95))
  hover(p, u, .6)
  p.move('heart', 0, rise - 1.2 * clank)
  p.turn('heart', -3 * hold(u, 0, .1, .14, .3), 360 * ramp(u, .24, .84), 0)
  p.move('lid', 0, 5 * open + .5 * open * wave(u, 0, 4))
  for (const s of sides) p.turn('pod_' + side(s), -16 * hold(u, .2, .42, .66, .9))
  sway(p, u, {roll: 26 * hold(u, .26, .5, .62, .88) - 6 * wobble(u, .8, 6, 9)})
  drip(p, u, {cycles: 3, strength: 1 + .3 * open})
 },
 hit(p, u) {
  const k = accent(u, .22, .22, .5), back = wobble(u, .3, 1.5, 5) * (1 - ramp(u, .7, 1))
  p.turn('rotor', 0, 360 * (.5 * u + .5 * ramp(u, .3, 1)) )
  cone(p, 2 - 7 * k + 4 * back)
  hover(p, 0)
  p.move('heart', 0, -1.2 * k, 2.6 * k)
  p.turn('heart', 9 * k - 5 * back, 0, 15 * k - 8 * back)
  sides.forEach((s, i) => p.turn('pod_' + side(s), -14 * accent(u, .34 + i * .08, .3, .5)))
  sway(p, 0, {pitch: -22 * accent(u, .3, .26, .6), roll: 10 * accent(u, .36, .3, .56)})
  drip(p, 0)
 },
 death(p, u) {
  const t = 2.8 * u, alive = 1 - ramp(t, 0, .5), tip = max(0, min(1, (t - 1.05) / .5)) ** 2
  const above = t < .72 ? 7 * (1 - max(0, (t - .22) / .5) ** 2) : t < 1.1 ? 2.4 * 4 * (t - .72) * (1.1 - t) / .38 ** 2 : 0
  p.turn('rotor', 0, 540 * (1 - (1 - min(1, t / 1.9)) ** 2.2))
  cone(p, 2 - 8 * ramp(t, .1, 1) - 5 * wobble(t, .72, 2.5, 4) - 4 * wobble(t, 1.55, 3, 5))
  hover(p, 0, alive)
  p.turn('heart', -4 * hold(t, .1, .5, .6, .8), 0, 8 * hold(t, .05, .45, .6, .9) - 46 * tip + 5 * accent(t, 1.66, .11, .16))
  sides.forEach((s, i) => p.turn('pod_' + side(s), 10 * wobble(t, .74 + i * .05, 2, 4)))
  sway(p, 0, {much: alive, pitch: 8 * ramp(t, .3, .6) + 14 * wobble(t, .74, 1.8, 3) + 74 * tip})
  drip(p, 0, {strength: 1 - ramp(t, 0, .3)})
  p.land(1, /^(?!drop)/, above)
 }
}
