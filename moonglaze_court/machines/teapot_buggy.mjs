import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {breath, stops, ramp, hold, accent, wobble, drop, hit, death} from '../curves.mjs'

export const id = 'teapot_buggy'

const tan = Math.tan(Math.PI / 8)
// Letters are cobalt tones, a dot is bare porcelain.
const lotus = ['...d...', '.d.d.d.', '.dcdcd.', '..ccc..', '.b...b.']
const lappet = ['.bbbbb.', '.cdddc.', 'bcdedcb', '.bcdcb.', '...b...']
const flame = ['.232.', '12432', '34543', '45554', '.454.']

export function paints({ramps, clamp, cluster, edgeOf, stone, glaze, gilt, moonlight}) {
 const enamel = (f, lift = 0) => {
  const n = cluster(f.x, f.y, f.W, f.H, f.side + 5)
  return ramps.cobalt[clamp(2 + lift + (n > .74 ? 1 : n < .22 ? -1 : 0), 5)]
 }
 // Thrown porcelain: bright under the shoulder, a shade darker towards the foot.
 const ware = f => ramps.marble[clamp(7.2 - f.y * 1.5 / f.H - (cluster(f.x, f.y, f.W, f.H, f.side) > .8 ? .6 : 0), 7)]
 const ink = (mark, f) => mark && mark !== '.' ? ramps.cobalt['abcdef'.indexOf(mark)] : ware(f)
 return {
  // The painted belly: one cobalt lotus on each facet above a line around the foot.
  teapot_belly(f) {
   const {x, y, H, side} = f
   if (side > 3) return stone(f, 1)
   if (y === H - 1) return ramps.cobalt[x % 3 ? 2 : 3]
   return ink(lotus[y - 1]?.[x], f)
  },
  // One cobalt lappet of the shoulder. The corners towards the lid sink into shade where two lappets meet.
  teapot_lappet(f) {
   const {x, y, W, H, side} = f
   if (side === 0 || side === 2) return ramps.cobalt[(side ? x : W - 1 - x) < 2 ? 1 : x % 2 + 1]
   if (side === 5) return ramps.marble[3 + (x + y) % 2]
   if (side < 4) return stone(f, 1)
   if (y < 2 && (x === 0 || x === W - 1)) return ramps.cobalt[1]
   return ink(lappet[y][x], f)
  },
  // Foot and bowl under the belly.
  teapot_bowl(f) {
   const {y, H, side} = f
   if (side > 3) return glaze(f)
   return y === H - 1 ? ramps.cobalt[1] : enamel(f)
  },
  teapot_lid(f) {
   const {x, W, side} = f
   if (side === 4) return x === 0 || x === W - 1 ? ramps.cobalt[4] : x === 1 || x === W - 2 ? ramps.marble[7] : enamel(f, 1)
   if (side === 5) return ramps.cobalt[x === 0 || x === W - 1 ? 1 : 0]
   return enamel(f, 1)
  },
  // The sight glass is a cross of two plates; `column` and `row` place each in the 7 x 7 pane.
  teapot_glass(f, column, row) {
   const {side, x, y} = f
   if (side !== 1) return ramps.cobalt[(x + y) % 2]
   const mark = flame[y + Number(row) - 1]?.[x + Number(column) - 1]
   return mark && mark !== '.' ? ramps.glow[mark] : ramps.cobalt[y + Number(row) < 3 ? 0 : 1]
  },
  // Gilt collar with lit tea inside: it shows when the lid lifts.
  teapot_neck(f) {
   const {x, y, W, side} = f
   return side === 4 && x > 0 && x < W - 1 ? ramps.glow[(x + y) % 3 ? 2 : 4] : gilt(f, 2)
  },
  // The tea caddy on the back: a porcelain lotus on cobalt in a gilt frame.
  teapot_caddy(f) {
   const {x, y, W, H, side} = f
   if (edgeOf(f) === 0) return gilt(f, 3)
   if (side !== 3) return enamel(f, 1)
   const mark = lotus[y - 1]?.[x - (W - 7) / 2]
   return mark && mark !== '.' ? ramps.marble[mark === 'd' ? 7 : 6] : ramps.cobalt[edgeOf(f) === 1 ? 0 : 1]
  },
  // Cobalt tyre with dark grooves across the tread.
  teapot_tyre(f) {
   const {x, y, H, side} = f
   if (side > 3) return y % 4 === 3 ? ramps.cobalt[0] : ramps.cobalt[x === 0 ? 4 : (x + y) % 3 ? 3 : 2]
   if (side === 0 || side === 2) return y === 0 || y === H - 1 ? ramps.cobalt[3] : ramps.cobalt[y === 1 || y === H - 2 ? 1 : 2]
   return enamel(f, y % 2 ? 0 : -1)
  },
  // Porcelain wheel star around the gilt hub.
  teapot_star(f) {
   const {side} = f
   if (side === 0 || side === 2) return edgeOf(f) ? ramps.cobalt[4] : ramps.marble[f.y < f.H / 2 ? 7 : 6]
   return ramps.marble[side === 4 ? 7 : 5]
  },
  // Cobalt mudguard with a gilt edge on the outside.
  teapot_fender(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return ramps.cobalt[x === 0 || x === W - 1 ? 1 : 0]
   if (side < 4) return gilt(f, 3)
   return x === 0 || x === W - 1 ? gilt(f, 3) : enamel({...f, y: y + H}, 1)
  },
  // Coil spring: gilt turns with dark gaps.
  teapot_coil: f => f.side < 4 && f.y % 2 ? ramps.gold[0] : gilt(f, 4),
  // The fire box: moonfire behind gilt bars.
  teapot_grille(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return side > 3 ? gilt(f, 2) : glaze(f)
   if (edgeOf(f) === 0) return gilt(f, y ? 3 : 4)
   if (x % 2 === 0) return ramps.gold[y === 1 ? 3 : 1]
   return ramps.glow[clamp(y * 4 / (H - 2) - (x === 1 || x === W - 2 ? 1 : 0), 4)]
  },
  // Burner under the pot: embers show when it tips.
  teapot_burner(f) {
   if (f.side === 4) return edgeOf(f) ? moonlight(f, .5) : gilt(f, 3)
   return f.side === 5 ? gilt(f, 2) : gilt(f, f.x % 2 ? 1 : 3)
  },
  // White spout with a cobalt line down its spine.
  teapot_spout(f) {
   const {x, W, side} = f
   if ((side === 0 || side === 2) && x > 0 && x < W - 1) return ramps.cobalt[side ? 3 : 2]
   return stone(f, 1)
  },
  // The open mouth of the spout.
  teapot_mouth: f => f.side === 4 && edgeOf(f) ? ramps.glow[3] : gilt(f, 3),
  teapot_tea: f => ramps.glow[((f.x + f.y) % 3 ? 1 : 2) + (f.side === 4 ? 2 : 0)]
 }
}

// An eight-sided slab from four crossed boxes. A paint function gets the number of the box.
function octagon(box, paint, x, y, z, width, h) {
 for (let i = 0; i < 4; i++) box(typeof paint === 'string' ? paint : paint(i), x, y, z, width, h, Math.round(width * tan), {yaw: i * 45})
}
// Two crossed squares: an eight-pointed foot or plate where the rim is in the shade.
function star(box, paint, x, y, z, width, h) {
 for (const yaw of [0, 45]) box(paint, x, y, z, width, h, width, {yaw})
}
// Lugs of two widths keep the crossed faces on planes of their own.
function wheel(box, s, x, y, z) {
 for (let i = 0; i < 4; i++) box('teapot_tyre', x, y, z, 4 - i % 2, 9, 4, {pitch: i * 45})
 box('teapot_star', x + s * 1.5, y, z, 2, 5, 5)
 box('teapot_star', x + s * 1.75, y, z, 2, 5, 5, {pitch: 45})
 box('brass', x + s * 2.25, y, z, 2, 3, 3)
}

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A cobalt teapot on four wheels. It brings tea to anyone sitting alone on the terrace and whistles steam from its spout when the pot is ready.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.5}, yaw: .5, pitch: .24,
  vents: {ports: {spout: [[15, 21, 0]]}, clips: {
   idle: [.13, Infinity, .6], roll: [.13, Infinity, .53], pour: [.26, 2.62, .31], hit: [.11, .4, .22], death: [.13, .78, .31]
  }}
 })
 bone('heart', 0, 4.5, 0, null)
 for (const z of [-6.5, 6.5]) box('brass', 0, 4.5, z, 12, 2, 2)
 bone('body', 0, 4.5, 0)
 box('fret', 0, 4.5, 0, 9, 3, 16)
 box('teapot_grille', 0, 6.5, -9, 9, 5, 4)
 box('brass', 0, 3.5, -12, 11, 2, 1)
 for (const s of sides) box('brass', s * 6.8, 3.5, -11.2, 4, 2, 1, {yaw: s * -40})
 box('teapot_caddy', 0, 7.5, 10.5, 9, 7, 4)
 box('brass', 0, 3.5, 12, 13, 2, 1)
 box('teapot_burner', 0, 7, 0, 7, 2, 7)
 bone('springs', 0, 6, 0, 'body')
 for (const s of sides) for (const e of sides) box('teapot_coil', s * 4.2, 7, e * 4.2, 2, 2, 2)
 bone('stand', 0, 8, 0, 'body')
 star(box, 'brass', 0, 8.5, 0, 10, 1)
 box('brass', 6, 9, 0, 2, 2, 5)
 bone('tray', 13, 7, 0, 'body')
 box('brass', 6, 5, 0, 16, 1, 2)
 box('brass', 13, 6, 0, 2, 2, 2)
 box('brass', 13, 7.5, 0, 6, 1, 6)
 bone('cup', 13, 8, 0, 'tray')
 for (const s of sides) box('cuff', 13, 9.5, s * 2, 5, 3, 1)
 for (const s of sides) box('cuff', 13 + s * 2, 9.5, 0, 1, 3, 3)
 box('ivory', 13, 8.4, 0, 3, 1, 3)
 bone('tea', 13, 9, 0, 'cup')
 box('teapot_tea', 13, 9.3, 0, 3, 1, 3)
 bone('pot', 6, 9, 0, 'stand')
 star(box, 'teapot_bowl', 0, 9.5, 0, 9, 1)
 octagon(box, 'teapot_belly', 0, 13.5, 0, 17, 7)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('teapot_lappet', -6.2 * Math.sin(a), 18.1, -6.2 * Math.cos(a), 7, 1, 5, {pitch: -36.87, yaw: i * 45})
 }
 octagon(box, 'teapot_neck', 0, 19.5, 0, 8, 2)
 for (let i = 0; i < 4; i++) box('brass', 0, 13.5, -8.5, 10, 4, 3, {roll: i * 45})
 box('teapot_glass:0:1', 0, 13.5, -9.5, 7, 5, 2)
 box('teapot_glass:1:0', 0, 13.5, -9.25, 5, 7, 2)
 bone('spout', 8, 12, 0, 'pot')
 box('cuff', 9.6, 12.6, 0, 5, 5, 5, {roll: -65})
 box('teapot_spout', 12.4, 15, 0, 4, 5, 4, {roll: -32})
 box('brass', 13.5, 16.9, 0, 5, 1, 5, {roll: -24})
 box('teapot_spout', 14, 18.6, 0, 3, 4, 3, {roll: -12})
 box('teapot_mouth', 14.8, 20.8, 0, 4, 1, 4, {roll: -40})
 bone('handle', -8, 14, 0, 'pot')
 box('brass', -9.5, 18, 0, 6, 2, 2)
 box('brass', -13, 17, 0, 3, 2, 2, {roll: 45})
 box('blade', -13.6, 14.3, 0, 3, 5, 3)
 box('brass', -12.8, 11.8, 0, 3, 2, 2, {roll: -45})
 box('brass', -9.8, 11, 0, 5, 2, 2)
 bone('lid', 0, 20.5, 0, 'pot')
 octagon(box, 'brass', 0, 21, 0, 10, 1)
 octagon(box, 'teapot_lid', 0, 22, 0, 7, 1)
 box('brass', 0, 22.7, 0, 4, 1, 4)
 box('pearl', 0, 24, 0, 2, 2, 2)
 bone('stream', 0, 14, 0, 'body')
 box('teapot_tea', 0, 11.5, 0, 1, 5, 1)
 for (const s of sides) for (const [name, z] of [['front', -6.5], ['rear', 6.5]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.75, 4.5, z)
  wheel(box, s, s * 7.75, 4.5, z)
 }
}

const wheels = ['front', 'rear'].flatMap(name => sides.map(s => 'wheel_' + name + '_' + side(s)))
// One lid hop: up and down again within `span` seconds, tipping a little on the way.
const hop = (t, at, span) => t > at && t < at + span ? 4 * (t - at) / span * (1 - (t - at) / span) : 0
// The pot rides on four coils: `rise` stretches or squeezes them.
function ride(p, rise) {
 p.move('stand', 0, rise, 0)
 p.grow('springs', 1, 1 + rise / 2, 1)
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'roll', length: 1.6, loop: true, travel: true},
  {key: 'pour', length: 3.4, gesture: true}, hit(), death(2.4)
 ],
 // Pressure builds under the pot until the lid lets it out in uneven hops.
 idle(p, u) {
  const t = 3.6 * u
  p.grow('stream', 0)
  ride(p, .7 * stops(u, [[0, 0], [.4, .8], [.5, .45], [.7, 1], [.86, 0]]))
  p.move('lid', 0, .8 * hop(t, 1.45, .3) + 1.7 * hop(t, 2.45, .4) + .6 * hop(t, 2.95, .25), 0)
  p.turn('lid', 4 * hop(t, 1.45, .3) - 3 * hop(t, 2.95, .25), 0, -7 * hop(t, 2.45, .4))
 },
 roll(p, u) {
  const t = 1.6 * u
  p.grow('stream', 0)
  for (const name of wheels) p.turn(name, -720 * u)
  ride(p, .3 * breath(u))
  p.move('lid', 0, 1 * hop(t, .4, .3) + .6 * hop(t, 1.1, .25), 0)
  p.turn('lid', 5 * hop(t, .4, .3) - 3 * hop(t, 1.1, .25))
  p.turn('cup', 2 * Math.sin(2 * Math.PI * (u - .2)))
 },
 // The pot tips on its hinge and fills the cup, which slides out to meet the spout.
 pour(p, u) {
  const tip = stops(u, [[.1, 0], [.3, 1], [.62, 1], [.8, 0]])
  ride(p, -.8 * hold(u, 0, .09, .12, .24) + .5 * wobble(u, .8, 6, 14))
  p.turn('pot', 0, 0, 3 * hold(u, .02, .1, .1, .2) - 33 * tip)
  p.move('tray', 5.5 * stops(u, [[.06, 0], [.24, 1], [.66, 1], [.84, 0]]))
  p.move('tea', 0, 1.2 * stops(u, [[.34, 0], [.6, 1], [.84, 1], [1, 0]]), 0)
  p.move('stream', 19.6, 0, 0)
  p.grow('stream', hold(u, .3, .34, .58, .62), ramp(u, .3, .36), hold(u, .3, .34, .58, .62))
  p.move('lid', 0, 1.2 * hop(3.4 * u, 2.85, .35), 0)
 },
 hit(p, u) {
  const jolt = accent(u, .2, .2, .7) - .3 * hold(u, .4, .6, .7, 1)
  p.grow('stream', 0)
  p.turn('body', 5 * jolt)
  p.turn('stand', 5 * jolt)
  p.move('heart', 0, 0, 1.5 * jolt)
  p.move('lid', 0, 3 * hop(u, .1, .7), 0)
  p.turn('lid', -14 * hop(u, .1, .7))
 },
 death(p, u) {
  p.grow('stream', 0)
  const sag = drop(u, .4, .62), slump = drop(u, .3, .7), fall = ramp(u, .18, .3) - drop(u, .3, .62)
  ride(p, 1 * hold(u, 0, .15, .2, .3) - 1.2 * sag)
  p.move('body', 0, -1.2 * sag, 0)
  p.turn('body', -2 * sag)
  p.turn('pot', 0, 0, -24 * slump + 3 * wobble(u, .7, 8, 16))
  p.move('tray', 4 * slump, 0, 0)
  p.turn('tray', 0, 0, -8 * slump)
  p.move('lid', -9 * ramp(u, .18, .62), 6 * fall, 3 * ramp(u, .18, .62))
  p.turn('lid', 0, 0, 30 * ramp(u, .18, .62))
  for (const name of wheels) p.turn(name, 0, 0, (name.endsWith('left') ? 1 : -1) * 7 * sag)
  p.land()
 }
}
