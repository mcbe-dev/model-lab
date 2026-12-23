import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, ramp, stops, wobble, drop, hit, death} from '../curves.mjs'
import {hang} from '../limbs.mjs'
import {hoop, easeOut} from './parts.mjs'

export const id = 'paddle_sampan'

const {abs, floor, min, max, asin, sin, cos, PI} = Math
const hub = [0, 11.5, 15.5], throw_ = 2, reach = 8
// The crank pins sit a quarter turn apart, so one rod always pushes while the other passes its dead centre.
const lead = s => s < 0 ? 0 : 90
// Where a crank pin and its rod are when the wheel has turned by `angle`.
function crank(s, angle) {
 const a = (lead(s) + angle) * PI / 180, y = throw_ * cos(a), z = throw_ * sin(a)
 return {y, z, tilt: asin(y / reach) * 180 / PI}
}

export function model(creature) {
 const {bone, box, ring} = creature(id, {
  story: 'A pleasure boat that left the pool and kept going. It rides a cushion of mist across the terrace, its paddle wheel turning, a lotus on its roof.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.6}, yaw: .78, pitch: .26,
  vents: {ports: {heart: [[-6.5, 4, -3], [6.5, 4, -3], [-6.5, 4, 6], [6.5, 4, 6]]}, clips: {
   idle: [.13, Infinity, .6], glide: [.1, Infinity, .4], twirl: [.1, 2.8, .3], hit: [.05, .3, .2], death: [.05, .9, .2]
  }}
 })
 bone('heart', 0, 8, 0, null)
 // Midship: keel, recessed wave skirt, striped strakes and a gilt gunwale.
 box('glaze', 0, 4, 1.5, 8, 2, 12)
 box('sampan_wave', 0, 6.5, 1.5, 13, 5, 11)
 box('sampan_hull', 0, 10, 1.5, 16, 4, 11)
 for (const s of sides) box('brass', s * 8, 12.5, 1.5, 1, 1, 12)
 // Bow: the same layers turn in to the stem and climb.
 for (const s of sides) {
  const bow = (paint, x, y, z, out, up, w, h, d, turn = {yaw: s * 30, pitch: 9}) =>
   box(paint, s * (x + out), y + up, z - d / 2, w, h, d, {...turn, pivot: [s * x, y, z]})
  bow('sampan_wave', 6.5, 6.5, -3.5, -1.5, 0, 3, 5, 11)
  bow('sampan_bow', 8, 10, -4, -2, 0, 4, 4, 13)
  bow('brass', 8, 10, -4, 0, 2.5, 1, 1, 13)
 }
 box('sampan_hull', 0, 10.5, -6, 9, 3, 5)
 box('sampan_stem', 0, 12.1, -15, 3, 4, 4, {pitch: 24})
 box('sampan_stem', 0, 14.3, -17.6, 3, 3, 4, {pitch: 50})
 box('brass', 0, 17, -18.8, 2, 2, 4, {pitch: 82})
 // Stern: two beams run aft and carry the wheel between them.
 box('sampan_hull', 0, 10.6, 7.6, 11, 4, 3, {pitch: -12})
 for (const s of sides) {
  const at = {pitch: -6, pivot: [s * 6, 10.5, 6]}
  box('sampan_hull', s * 6, 10.5, 11.5, 2, 3, 11, at)
  box('brass', s * 6, 12.5, 11.5, 1, 1, 11, at)
  box('cloison', s * 6, 11.5, 15.5, 3, 4, 4)
  box('sampan_cylinder', s * 8.5, 10, 5, 2, 3, 5)
 }
 // Cabin: porcelain end frames around lattices, a moon window ahead and a louvred door behind.
 box('brass', 0, 12.5, 1, 12, 1, 11)
 box('sampan_lattice', 0, 15.5, 1, 10, 7, 8)
 box('ivory', 0, 15.5, -3.5, 11, 7, 1)
 box('ivory', 0, 15.5, 5.5, 11, 7, 1)
 box('sampan_moon', 0, 15.5, -4.2, 8, 7, 1)
 box('louver', 0, 15.5, 6.2, 6, 6, 1)
 // Lower roof: a porcelain eave, four tiled slopes and hip ridges that turn up at the corners.
 box('sampan_eave', 0, 19.5, 1, 15, 1, 15)
 for (const a of [0, 90, 180, 270]) box('sampan_tile', ...around(a, 5.6, 21), 10, 1, 4, {yaw: a, pitch: -31})
 for (const a of [45, 135, 225, 315]) {
  box('ivory', ...around(a, 8, 21.4), 2, 1, 6, {yaw: a, pitch: -23})
  box('sampan_horn', ...around(a, 11.4, 20.7), 2, 1, 3, {yaw: a, pitch: 28})
 }
 // Upper roof on a meander neck, with the lotus as its finial.
 box('fret', 0, 22, 1, 8, 3, 8)
 box('sampan_eave', 0, 23.5, 1, 11, 1, 11)
 box('sampan_eave', 0, 24.5, 1, 8, 1, 8)
 for (const a of [45, 135, 225, 315]) box('sampan_horn', ...around(a, 8.4, 24.5), 2, 1, 3, {yaw: a, pitch: 28})
 ring(0, 25, 1, 2.2, 6, 0, 56, 5, 5, 0)
 ring(0, 25, 1, 1.6, 5, 30, 24, 4, 6, 2)
 box('pearl', 0, 28, 1, 2, 6, 2, {yaw: 45})
 // Arms curve out of the prow and carry a lantern on each side.
 for (const s of sides) {
  box('brass', s * 2.8, 16.8, -17.5, 4, 1, 1, {roll: s * 38})
  box('brass', s * 5.4, 18, -17.5, 3, 1, 1, {roll: s * -6})
 }
 bone('rudder', 0, 8, 7)
 box('sampan_rudder', 0, 5.5, 8, 1, 5, 3)
 for (const s of sides) {
  const x = s * 6.2, z = -17.5
  bone('lantern_' + side(s), x, 17.6, z)
  box('brass', x, 16.6, z, 1, 1, 1)
  box('sampan_lantern', x, 13.5, z, 3, 5, 3)
  box('sampan_belly', x, 13.5, z, 4, 3, 4)
  box('glaze', x, 10.2, z, 1, 2, 1)
 }
 bone('wheel', ...hub)
 const [, hy, hz] = hub
 box('brass', 0, hy, hz, 15, 2, 2)
 box('glaze', 0, hy, hz, 8, 4, 4, {pitch: 45})
 for (let i = 0; i < 4; i++) box('sampan_paddle', 0, hy, hz, 7, 12, 1, {pitch: i * 45})
 for (const s of sides) {
  hoop(box, 'brass', s * 4, hy, hz, 4.5, 1, 2, 4, 'yz')
  const {y, z} = crank(s, 0)
  box('brass', s * 7.8, hy + y / 2, hz + z / 2, 1, s < 0 ? 4 : 2, s < 0 ? 2 : 4)
 }
 for (const s of sides) {
  const {y, z, tilt} = crank(s, 0), at = [s * 8.8, hy + y, hz + z]
  bone('rod_' + side(s), ...at)
  box('ivory', at[0], at[1], at[2] - 4, 1, 1, 9, {pitch: -tilt, pivot: at})
 }
}
// A point on a circle about the cabin: 0 is ahead and angles run the way a positive yaw turns.
const around = (angle, radius, y) => {
 const a = angle * PI / 180
 return [-radius * sin(a), y, 1 - radius * cos(a)]
}

export function paints({ramps, styles, clamp, cluster, edgeOf, glaze, gilt, stone, moonlight}) {
 const ahead = ({x, y, W, H, side}) => side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : side === 5 ? y : side === 1 ? 0 : 9
 const moon = ['..gggg..', '.gllllg.', 'gllllllg', 'gllllllg', 'gllllllg', '.gllllg.', '..gggg..']
 const crest = ['..####..', '.#....#.', '#..oo..#', '..o..o..']
 const shutter = ['l.lll.l', '..l.l..', 'll.l.ll', '..l.l..', 'l.lll.l']
 const plank = (n, along) => ramps.marble[along % 8 === 7 ? 3 : clamp(5 + cluster(n * 3, floor(along / 8) * 5, 9, 9) * 1.6 - .8, 6)]
 // Striped cobalt planking outside.
 const strakes = f => f.y === 0 || f.y === f.H - 1 ? stone(f, f.y ? 0 : 1) : glaze({...f, y: 2, H: 9})
 return {
  // A plank deck that runs fore and aft.
  sampan_hull(f) {
   const {x, y, W, side} = f
   if (side === 5) return glaze(f)
   if (side < 4) return strakes(f)
   const out = floor(abs(x + .5 - W / 2)), n = floor((out + 1) / 3) + (x < W / 2 ? 9 : 0)
   return out % 3 === 1 ? ramps.marble[2] : plank(n, y + n * 4)
  },
  // Bow planks run along the turning side.
  sampan_bow(f) {
   const {x, y, side} = f
   if (side === 5) return glaze(f)
   if (side < 4) return strakes(f)
   return x === 1 ? ramps.marble[2] : plank(x + 3, y + x)
  },
  sampan_stem: f => strakes(f),
  // One row of wide wave crests.
  sampan_wave(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return glaze(f)
   const mark = crest[y - 1]?.[((floor(x - W / 2) % 8) + 8) % 8]
   return mark === '#' ? ramps.marble[6] : mark === 'o' ? ramps.cobalt[5] : ramps.cobalt[y > 3 ? 1 : 2]
  },
  // Glazed tiles in rows that run down the slope.
  sampan_tile(f) {
   const {x, y, W, side} = f
   if (side === 5) return ramps.cobalt[(x + y) % 3 ? 0 : 1]
   if (side < 4) return ramps.cobalt[2]
   const row = floor(abs(x + .5 - W / 2)) % 3
   return ramps.cobalt[row === 2 ? 1 : row ? 3 : y % 2 ? 4 : 5]
  },
  // The eave: a porcelain rim over a dark soffit.
  sampan_eave(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return ramps.cobalt[(x + y) % 3 ? 0 : 1]
   if (side < 4) return ramps.marble[x % 4 === 1 ? 6 : 7]
   return ramps.cobalt[min(x, y, W - 1 - x, H - 1 - y) % 2 ? 1 : 3]
  },
  sampan_horn(f) {
   return ahead(f) < 1 ? gilt(f, 4) : stone(f, 1)
  },
  sampan_curl(f) {
   return ahead(f) < 2 ? gilt(f, 3) : strakes(f)
  },
  sampan_neck(f) {
   const {x, y, W, side} = f
   if (side > 3) return glaze(f)
   const at = floor(abs(x + .5 - W / 2))
   return at % 3 === 2 ? ramps.gold[3] : ramps.glow[y ? 0 : 1]
  },
  // A round moon window: the face of the boat.
  sampan_moon(f) {
   const {x, y, side} = f
   if (side !== 1) return gilt(f, 2)
   const mark = moon[y]?.[x]
   return mark === 'g' ? gilt(f, 3) : mark === 'l' ? moonlight(f, .5) : ramps.cobalt[1]
  },
  // Side windows in patterned shutters, dimmer than the face.
  sampan_lattice(f) {
   const {x, y, side} = f
   if (side > 3) return glaze(f)
   if (edgeOf(f) === 0) return gilt(f, 3)
   return shutter[y - 1]?.[x - 1] === 'l' ? ramps.glow[y < 3 ? 2 : 1] : ramps.cobalt[(x + y) % 2]
  },
  sampan_paddle(f) {
   const {y, H, side} = f
   if (side > 3) return stone(f, 1)
   const out = abs(y + .5 - H / 2)
   return out < 2.5 ? gilt(f, 2) : out > 3 && out < 5 ? ramps.cobalt[out < 4 ? 2 : 3] : stone(f, 1)
  },
  sampan_rudder(f) {
   return ahead(f) === 0 || f.side > 3 || f.side === 3 ? gilt(f, 3) : f.y % 2 ? stone(f, 1) : glaze({...f, y: 2, H: 9})
  },
  sampan_lantern(f) {
   const {x, y, H, side} = f
   if (side > 3 || y === 0 || y === H - 1) return gilt(f, 3)
   return ramps.glow[clamp(2 + y - (x === 1 ? 0 : 1), 5)]
  },
  // The lantern's round belly shows ribs of light.
  sampan_belly(f) {
   const {x, y, side} = f
   if (side > 3) return ramps.glow[edgeOf(f) ? 2 : 1]
   return ramps.glow[clamp((x === 0 || x === 3 ? 2 : 4) + (y === 1 ? 1 : 0), 5)]
  },
  // Gilt covers at both ends of a cobalt barrel.
  sampan_cylinder(f) {
   const from = ahead(f)
   if (f.side === 1 || f.side === 3) return gilt(f, 3)
   return from === 0 || from === 5 ? gilt(f, 3) : glaze(f)
  }
 }
}

// Turn the wheel and let both rods follow their crank pins. Negative angles drive ahead:
// the paddles push the mist astern at the bottom.
function drive(p, angle) {
 p.turn('wheel', angle)
 for (const s of sides) {
  const from = crank(s, 0), to = crank(s, angle), name = 'rod_' + side(s)
  p.move(name, 0, to.y - from.y, to.z - from.z)
  p.turn(name, from.tilt - to.tilt)
 }
}
// Both lanterns hang plumb and swing on their own. `swing` gives [ahead, outward] for each.
function lanterns(p, swing) {
 sides.forEach((s, i) => {
  const [ahead, out] = swing(i)
  hang(p, 'lantern_' + side(s), ahead, s * out)
 })
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'glide', length: 2, loop: true, travel: true},
  {key: 'twirl', length: 3, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, 2 + .7 * wave(u))
  p.turn('heart', 1.3 * wave(u, .2), 0, 1.8 * wave(u, .45))
  p.turn('rudder', 0, 7 * wave(u, .6))
  drive(p, -360 * u)
  lanterns(p, i => [4 * wave(u, .35 + .21 * i), 5 * wave(u, .6 + .17 * i)])
 },
 glide(p, u) {
  p.move('heart', 0, 2.3 + .4 * wave(u))
  p.turn('heart', 4 + .8 * wave(u, .2), 0, 1.6 * wave(u, .45))
  p.turn('rudder', 0, 5 * wave(u, .55))
  drive(p, -720 * u)
  lanterns(p, i => [-14 + 3 * wave(u, .1 + .24 * i, 2), 3 + 3 * wave(u, .6 + .19 * i)])
 },
 twirl(p, u) {
  const spin = stops(u, [[0, 0], [.1, -10], [.72, 360], [1, 360]]), bank = hold(u, .08, .3, .52, .74)
  const settle = wobble(u, .7, 4.5, 9), fling = hold(u, .12, .36, .55, .74)
  p.move('heart', 0, 2 + 1.4 * bank)
  p.turn('heart', 3 * bank, spin, 13 * bank - 4 * settle)
  p.turn('rudder', 0, -24 * hold(u, .02, .12, .55, .75))
  drive(p, -360 * (u + 2 * ramp(u, .06, .84)))
  lanterns(p, i => [16 * fling + 9 * wobble(u, .68 + .03 * i, 4, 7), 26 * fling - 12 * wobble(u, .7 + .04 * i, 4, 7)])
 },
 hit(p, u) {
  const rock = stops(u, [[0, 0], [.2, 1], [.5, -.55], [.78, .22], [1, 0]])
  p.move('heart', 0, 2 - .8 * rock, 1.6 * stops(u, [[0, 0], [.2, 1], [1, 0]]))
  p.turn('heart', 6 * rock, 0, 12 * rock)
  drive(p, 24 * rock)
  lanterns(p, i => [-14 * stops(u, [[0, 0], [.35 + .1 * i, 1], [.75, -.4], [1, 0]]), 16 * stops(u, [[0, 0], [.3 + .1 * i, 1], [.7, -.5], [1, 0]])])
 },
 death(p, u) {
  const sink = stops(u, [[0, 0], [.1, -.12], [.18, 0]]) + drop(u, .16, .42)
  const list = stops(u, [[0, 0], [.12, -4], [.42, 9], [.54, 6], [.68, 11], [.76, 10], [1, 10]])
  p.move('heart', 0, 2)
  p.turn('heart', stops(u, [[0, 0], [.12, 4], [.42, -3], [.6, 2], [1, 2]]), 14 * ramp(u, .1, .5), list)
  drive(p, -400 * easeOut(u, .8))
  lanterns(p, i => [8 * wobble(u, .16 + .04 * i, 3, 5), 14 * wobble(u, .42 + .03 * i, 4, 7)])
  p.land(sink)
 }
}
