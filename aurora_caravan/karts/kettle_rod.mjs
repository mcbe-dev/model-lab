import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {addStyles, tone, noise, cluster, border, runs} from '../paint.mjs'
import {rotate} from '../rig.mjs'

// A hot rod built around the camp kettle. An eight-sided boiler lies behind a
// radiator shell with a round aurora window, three headers a side sweep into side
// pipes, a turbine cowl turns on the chimney and a speckled enamel kettle with a
// brass lid and a bail rides between two huge rear wheels.
const {sin, cos, asin, PI} = Math

// Paints of its own. Side 0 looks to -X, 1 to the front, 2 to +X, 3 to the back.
const window10 = ['...####...', '.##oooo##.', '.#oooooo#.', '#oooooooo#', '#oooooooo#', '#oooooooo#', '#oooooooo#', '.#oooooo#.', '.##oooo##.', '...####...']
const firebox = ['......', '###...', 'ooo#..', 'oooo#.', 'oooo#.', 'ooo#..', '###...', '......']
const gauge = ['##########', '#.bbb.bbb#', '#.bob.bob#', '#.bbb.bbb#', '##########']
function enamel(f, level = 3) {
 const {y, H, side} = f, n = cluster(f, 7)
 return tone('cloth', level + (side === 4 || side < 4 && y === 0 ? 1 : 0) - (side === 5 || side < 4 && y === H - 1 && H > 2 ? 1 : 0) + (n > .84 ? 1 : n < .12 ? -1 : 0))
}
const rivet = ({x, y, W, H}) => Math.min(W, H) > 3 && (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
const shell = f => rivet(f) ? tone('brass', 3) : enamel(f)
const soot = f => tone('black', (cluster(f) > .7 ? 1 : 0) + (f.side === 4 ? 1 : 0))
// Cream camp enamel with dark speckles, a black lip and a chipped orange foot.
function pot(f) {
 const {x, y, W, H, side} = f
 if (side < 4 && H > 4 && y === H - 1) return tone('strap', 1 + runs(f))
 if (side < 4 && H > 6 && y > H - 4) return tone('cloth', y === H - 3 ? 4 : 3 - runs(f))
 if (noise(x, y, W + side * 3) > .87 && border(f) > 0) return tone(noise(y, x, H) > .5 ? 'cloth' : 'strap', noise(y, x, H) > .5 ? 2 : 3)
 const n = cluster(f, 5)
 return tone('fur', 5 + (side < 4 && y === 0 ? 1 : 0) - (side === 5 ? 2 : 0) - (side < 4 && W > 4 && (x === 0 || x === W - 1) ? 1 : 0) - (n < .2 ? 1 : 0))
}
addStyles({
 kettle_shell: shell,
 // Hood panels with three pressed louvres on the outer sides.
 kettle_hood(f) {
  const {x, y, W, H, side} = f
  if ((side === 0 || side === 2) && W > 4 && y > 1 && y < H - 2 && x > 0 && x < W - 1 && y % 2 === 0) return tone('strap', x === 1 ? 2 : 0)
  if ((side === 0 || side === 2) && W > 4 && y > 2 && y < H - 1 && x > 0 && x < W - 1 && y % 2) return tone('cloth', 4)
  return shell(f)
 },
 // The same enamel outside, soot inside: the argument is the face that looks in.
 kettle_bin: (f, inner) => f.side === Number(inner) ? soot(f) : shell(f),
 kettle_pot: (f, inner) => f.side === Number(inner) ? soot(f) : pot(f),
 // The face: a round aurora window with a brass ring in a dark plate.
 kettle_eye(f) {
  const {x, y, side} = f
  if (side !== 1) return tone('strap', 1 + runs(f))
  const cell = window10[y]?.[x] ?? '.'
  if (cell === '.') return (x === 0 || x === 9) && (y === 0 || y === 9) ? tone('brass', 2) : tone('strap', y < 2 ? 2 : 1)
  if (cell === '#') return tone('brass', (x + y) % 4 === 0 ? 4 : y < 3 || x < 2 ? 3 : 2)
  if (x === 3 && y === 2 || x === 2 && y === 3 || x === 2 && y === 4) return tone('snow', 4)
  const curtain = sin(x * 1.15 + y * .35) * .9
  return tone('glow', .9 + y * .34 + curtain)
 },
 // Riveted plates that run along the barrel, soot below and light on top.
 kettle_boiler(f) {
  const {x, y, W, H, side} = f, [along, across, long] = side > 3 ? [y, x, H] : [x, y, W], wide = side > 3 ? W : H
  if (side === 1 || side === 3) return tone('strap', 1 + runs(f))
  if ((along === 2 || along === long - 3) && across % 2 === 1) return tone('brass', 2)
  if (across === 0) return tone('strap', side === 5 ? 1 : 3)
  if (across === wide - 1) return tone('strap', 0)
  return tone('strap', 1 + (side === 4 ? 1 : 0) + (cluster(f, 2) > .74 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 kettle_band: f => tone('brass', 2 + (f.side === 4 ? 1 : f.side === 5 ? -1 : 0) + ((f.x + f.y) % 4 === 0 ? 1 : 0)),
 // Bent brass tube: light along the top, dark below, a weld ring at each end.
 kettle_pipe(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return tone('strap', border(f) === 0 && W < 3 ? 1 : 0)
  const [along, across, long] = side > 3 ? [y, x, H] : [x, y, W]
  if (along === 0 || along === long - 1) return tone('brass', side === 4 ? 2 : 1)
  return tone('brass', (side === 4 ? 3 : side === 5 ? 1 : 3 - across) + (along % 3 === 1 ? 1 : 0))
 },
 // Slotted heat shield over the side pipe: polished steel with fire behind it.
 kettle_shield(f) {
  const {x, y, W, H, side} = f
  if (side === 3 || side === 1) return x === 1 && y === 1 ? tone('black', 0) : tone('snow', 1 + runs(f))
  const [along, across, wide, long] = side > 3 ? [y, x, W, H] : [x, y, H, W], slot = along % 4 !== 0 && along < long - 1
  if (along === 0 || along === long - 1) return tone('brass', side === 4 ? 3 : side === 5 ? 1 : 2)
  if (side === 5) return tone('snow', runs(f))
  if (across === Math.floor(wide / 2) && slot) return tone('strap', along % 4 === 1 ? 0 : 1)
  return tone('snow', (side === 4 ? 3 : 2) - (side < 4 && across === wide - 1 ? 2 : 0) + (along % 4 === 0 ? 1 : 0))
 },
 kettle_stack(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return tone('strap', side === 4 ? 1 : 0)
  return tone('strap', (x === 0 ? 3 : x === W - 1 ? 1 : 2) - (y > H - 3 && noise(x, y, side) > .5 ? 1 : 0) + (noise(x, y, side + 4) > .86 ? 1 : 0))
 },
 // Blades of the turbine cowl: two white, then one orange, so a turn can be read.
 kettle_blade: (f, n) => tone(Number(n) % 4 === 0 ? 'cloth' : 'fur', (Number(n) % 4 === 0 ? 3 : 5) + (f.y === 0 ? 1 : 0) - (f.y === f.H - 1 ? 1 : 0) - (f.side === 0 || f.side === 2 ? 1 : 0)),
 // Headlamp: a dark gasket inside a brass bezel and a hot core.
 kettle_lamp(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return tone('brass', (side === 4 ? 3 : side === 5 ? 0 : 2) - (side < 4 && y === H - 1 ? 1 : 0))
  if ((x === 0 || x === W - 1) && (y === 0 || y === H - 1)) return tone('strap', 1)
  if (border(f) === 0) return tone('brass', y === 0 || x === 0 ? 4 : 2)
  return tone('lamp', y === 1 ? 4 : x === 1 ? 3 : 2)
 },
 kettle_dash(f) {
  const {x, y, side} = f
  if (side !== 3) return tone('strap', 1 + runs(f))
  const cell = gauge[y]?.[x] ?? '#'
  if (cell === 'b') return tone('brass', y === 1 ? 4 : 2)
  if (cell === 'o') return tone('lens', 3)
  return cell === '#' ? tone('wood', 3 + (y === 0 ? 1 : 0)) : tone('wood', 2 + runs(f))
 },
 // Tub sides: orange enamel with a brass pinstripe that ends in an arrow.
 kettle_side(f) {
  const {x, y, W, side} = f
  if (side !== 0 && side !== 2) return shell(f)
  const from = side === 0 ? W - 1 - x : x
  if (y === 2 || from === 0 && y > 0 && y < 4 || from === W - 2 && (y === 1 || y === 3)) return tone('brass', from < 2 ? 4 : 3)
  return enamel(f)
 },
 kettle_guard(f) {
  const {x, y, W, H, side} = f
  if (side === 5) return tone('black', runs(f))
  if (side === 4 && (x === 0 || x === W - 1)) return tone('brass', 2 + (y % 3 === 0 ? 1 : 0))
  if (side === 4 && x === (W - 1) / 2) return tone('fur', 5 + (noise(x, y, H) > .7 ? 1 : 0))
  return enamel(f)
 },
 // Firebox doors: a round grate split down the middle, amber behind the bars.
 kettle_door(f, s) {
  const {x, y, W, H, side} = f
  if (side !== 3) return side === 1 ? soot(f) : pot(f)
  const from = s === '1' ? W - 1 - x : x, cell = firebox[y]?.[from] ?? '.'
  if (cell === '#') return tone('brass', y < 3 ? 4 : 2)
  if (cell === 'o') return y % 2 === 0 ? tone('lamp', 3 - (from > 1 ? 1 : 0)) : tone('strap', 1)
  if (from === W - 1 && (y === 1 || y === H - 2)) return tone('brass', 3)
  if (y === H - 1) return tone('cloth', 3 - runs(f))
  return tone('fur', 5 + (y === 0 ? 1 : 0) - (from === 0 && y % 2 ? 1 : 0) - (cluster(f, 5) < .2 ? 1 : 0))
 },
 kettle_lid(f) {
  const {x, y, W, side} = f, edge = border(f)
  if (side === 5) return tone('black', 1 + runs(f))
  if (side !== 4) return tone('brass', (y === 0 ? 3 : 2) - (x === W - 1 ? 1 : 0) + ((x + side) % 4 === 0 ? 1 : 0))
  return tone('brass', edge === 0 ? 2 + ((x + y) % 5 === 0 ? 1 : 0) : x + y < W ? 4 : 3)
 },
 kettle_mouth: f => f.side === 4 && border(f) > 0 ? tone('black', runs(f)) : tone('strap', (f.side === 4 ? 3 : 2) + runs(f, 1))
})

// An eight-sided drum lying along Z: two upright slabs and two turned by 45 degrees,
// a hair further back so that no two rims share a plane.
function drum(box, paint, [x, y, z], span, facet, long) {
 for (const roll of [0, 45]) {
  box(paint, x, y, z + roll / 180, span, facet, long, {roll})
  box(paint, x, y, z + roll / 180, facet, span, long, {roll})
 }
}
const rear = {y: 6.5, z: 9}, axle = -19.5, stack = [0, 15, -6.5]
const hinge = [0, 15.5, 10.9], lidMiddle = [0, 16.5, 13.8]
const ports = [-9.4, -6.9, -4.4]

// A two-eared knock-off nut shows how fast the big wheels turn.
function knockoff(box, [x, y, z], s) {
 box('kettle_band', x + s * 3.2, y, z, 1, 6, 2)
 box('iron', x + s * 3.6, y, z, 1, 2, 2)
}

export const spec = {
 health: 34, collision: {width: 1.7, height: 1.4}, yaw: .7,
 story: 'A hot rod built around the camp kettle. The boiler up front stares through a round aurora window and breathes through a chimney with a turbine cowl, brass headers sweep into its side pipes, and the speckled kettle between the tall rear wheels hides a booster behind its firebox doors.',
 bodyPivot: [0, 4, 0], seat: [0, 7.5, 5.5], steering: [0, 13, 1.8], center: 8,
 wheels: {front: {z: axle, x: 10, d: 8, w: 3, turns: 3}, rear: {z: rear.z, x: 11, d: 13, w: 5, turns: 2, cap: 4, trim: knockoff}},
 boost: {by: 9, bz: 14.25}, hatch: {build(bone, box) {
  for (const s of sides) {
   bone('hatch_' + side(s), s * 6, 9, 18, 'body')
   box('kettle_door:' + s, s * 3, 9, 18.5, 6, 8, 1)
  }
 }},
 doors(p, open) {
  for (const s of sides) p.turn('hatch_' + side(s), 0, s * 100 * open)
 },
 exhaust: [0, 26.5, -6.5], exhaustTravel: [0, 8, 6],
 mast: {at: [-3, 11.5, 9], pole: 7, w: 5, h: 4},
 tray: {hinge: [0, 15.5, -11], at: [0, 12.6, -13.2], size: 3, rise: 3.5, open: 58, toss: [0, 8, -12], build(box) {
  box('kettle_shell', 0, 16, -14, 12, 1, 6)
  box('kettle_shell', 0, 17, -14.5, 8, 1, 5)
  box('brass', 0, 18, -15.5, 2, 1, 2)
  box('brass', 0, 17.8, -13, 1, 1, 3)
 }},
 trim: {at: [0, 19.5, -6.5], axis: 'yaw', build(box) {
  const [, , z] = stack
  for (const yaw of [0, 45]) {
   box('iron', 0, 19.5 + yaw / 180, z, 5, 1, 5, {yaw})
   box('kettle_lid', 0, 23.5 - yaw / 180, z, 6, 1, 6, {yaw})
  }
  box('gloom', 0, 21.5, z, 3, 3, 3)
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box('kettle_blade:' + i, 2.6 * sin(a), 21.5, z + 2.6 * cos(a), 2, 3, 1, {yaw: -i * 45 + 38})
  }
  box('kettle_lid', 0, 24.5, z, 4, 1, 4)
  box('brass', 0, 25.5, z, 2, 1, 2)
 }},
 helm(box) {
  const [x, y, z] = [0, 13, 1.8]
  box('brass', x, y, z + .05, 2, 2, 2)
  box('iron', x, y, z - 1.4, 1, 1, 2)
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box('rim', x + 3 * sin(a), y + 3 * cos(a), z + i % 2 / 4, 3, 1, 1, {roll: -i * 45})
  }
  for (const s of sides) box('steel', x + s * 1.7, y, z + .25, 2, 1, 1)
  box('steel', x, y - 1.7, z + .25, 1, 2, 1)
 },
 extra(bone, box, beam) {
  // Dropped front axle in two halves, joined at the spring clamp.
  for (const s of sides) {
   bone('arm_' + side(s), 0, 3, axle, 'axles')
   box('iron', s * 2.5, 3, axle, 5, 1, 1)
   beam('iron', [s * 4.6, 3, axle], [s * 8.4, 4, axle], 1, 1)
   box('brass', s * 7.9, 4.2, axle, 1, 3, 2)
   // Half of the leaf spring rides on each half of the axle.
   box('steel', s * 3.4, 4.2, axle, 6, 1, 1)
   box('steel', s * 2.4, 5.2, axle, 4, 1, 1)
  }
  bone('stack', ...stack, 'body')
  box('kettle_stack', ...[0, 17, -6.5], 4, 4, 2)
  box('kettle_stack', ...[0, 17, -6.5], 2, 4, 4)
  box('kettle_lid', 0, 15.6, -6.5, 6, 1, 5)
  // The lid is hinged at its front rim, so steam leaves over the tail.
  bone('kettle_lid', ...hinge, 'body')
  box('kettle_lid', 0, 16, 13.8, 8, 1, 6)
  box('kettle_lid', 0, 17, 13.8, 5, 1, 4)
  box('rim', 0, 18.5, 13.8, 2, 2, 2)
  bone('bail', 0, 13.5, 12.6, 'body')
  for (const s of sides) {
   box('brass', s * 6.5, 13, 12.6, 1, 2, 2)
   beam('steel', [s * 6.5, 13, 12.6], [s * 5.8, 19.2, 12.6], 1, 1)
   beam('steel', [s * 5.8, 19, 12.8], [s * 2.6, 22, 12.8], 1, 1)
  }
  box('plank', 0, 22, 12.7, 6, 2, 2)
  const vent = (name, at, parent = 'body') => {
   bone(name + '_0', ...at, parent)
   box('steam', ...at, 2, 2, 2)
  }
  vent('steam_spout', [10.6, 20, 15.5])
  vent('steam_lid', [0, 16.5, 16])
  vent('steam_blow', [1.5, 18, 13])
  vent('steam_stack', [0, 26, -6.5], 'stack')
  for (const s of sides) vent('steam_pipe_' + side(s), [s * 10.4, 5, 1.8])
 }
}

// Clips of its own. The kettle is a pressure gauge: its hinged lid lifts once for
// every push of the engine, and the bail swings back a moment after the body moves.
export function clips({base, bump, slide, stay, spinTrim}) {
 const vent = (p, name, share) => p.grow('steam_' + name + '_0', share)
 const lid = (p, angle) => p.turn('kettle_lid', -angle)
 const bail = (p, angle) => p.turn('bail', angle)
 const pipes = (p, share) => { for (const s of sides) vent(p, 'pipe_' + side(s), share) }
 const arms = [['left', 1], ['right', -1]]
 return {
  idle(p, u) {
   const t = u * 2, simmer = stay(t, .9, 1.2, 1.3, 1.65)
   base.idle(p, u)
   lid(p, 7 * simmer)
   vent(p, 'spout', simmer)
  },
  drive(p, u) {
   base.drive(p, u)
   pipes(p, stay(u, .2, .35, .5, .65))
  },
  surge(p, u) {
   base.surge(p, u)
   bail(p, 9)
  },
  brake(p, u) {
   base.brake(p, u)
   bail(p, -11)
  },
  // Three revs: each one lifts the lid a little higher and blows out of the pipes.
  start(p, u) {
   const t = u * 3, load = stay(t, 2.2, 2.55, 2.7, 3)
   base.start(p, u)
   lid(p, 7 * stay(t, .2, .42, .5, .82) + 11 * stay(t, 1, 1.22, 1.3, 1.64) + 17 * stay(t, 1.8, 2.04, 2.2, 2.7))
   bail(p, 13 * load)
   const rev = bump(t, .45, .3) + bump(t, 1.25, .3) + bump(t, 2.05, .3)
   pipes(p, rev)
   vent(p, 'lid', bump(t, 1.35, .3) + bump(t, 2.15, .4))
  },
  boost(p, u) {
   const t = u * 1.6
   base.boost(p, u)
   lid(p, 22 * stay(t, .36, .58, 1, 1.36))
   bail(p, 24 * stay(t, .34, .66, 1.02, 1.36) - 7 * stay(t, 1.16, 1.36, 1.38, 1.6))
   vent(p, 'lid', stay(t, .4, .55, .95, 1.2))
  },
  // The second stage opens the lid further and spins the cowl two turns faster.
  nitro(p, u) {
   const t = u * 3
   base.nitro(p, u)
   spinTrim(p, 720 * slide(t, .3, 2.8))
   lid(p, 14 * stay(t, .36, .6, 2.2, 2.7) + 26 * stay(t, .86, 1.14, 2.02, 2.5))
   bail(p, 18 * stay(t, .34, .66, 2.2, 2.7) + 18 * stay(t, .84, 1.2, 2.05, 2.55) - 8 * stay(t, 2.46, 2.7, 2.72, 3))
   vent(p, 'lid', stay(t, .4, .55, 2, 2.4))
   vent(p, 'spout', stay(t, .9, 1.05, 1.9, 2.2))
  },
  spin(p, u) {
   const t = u * 1.4
   base.spin(p, u)
   bail(p, 26 * stay(t, .05, .4, .75, 1.15) - 6 * stay(t, .95, 1.15, 1.17, 1.4))
   lid(p, 10 * stay(t, .1, .35, .7, 1.05))
  },
  // Upside down the lid hangs open. It slams on the first landing.
  launch(p, u) {
   const t = u * 1.8
   base.launch(p, u)
   lid(p, 58 * stay(t, .06, .36, .42, .78) + 9 * bump(t, .95, .16))
   bail(p, 34 * stay(t, .04, .34, .4, .74) - 14 * stay(t, .7, .86, .88, 1.2))
   vent(p, 'blow', stay(t, .1, .2, .4, .6))
  },
  slip(p, u) {
   const t = u * 1.2
   base.slip(p, u)
   bail(p, 12 * stay(t, .05, .3, .5, 1.05))
  },
  // The bail keeps going when the nose stops and the lid jumps once.
  bump(p, u) {
   const t = u * .8
   base.bump(p, u)
   bail(p, -30 * stay(t, .02, .2, .22, .5) + 9 * stay(t, .36, .54, .56, .8))
   lid(p, 15 * stay(t, .04, .18, .22, .48))
   vent(p, 'spout', stay(t, .04, .12, .2, .35))
  },
  ramp_jump(p, u) {
   const t = u * 1.4
   base.ramp_jump(p, u)
   lid(p, 30 * stay(t, .3, .6, .66, .99) + 7 * bump(t, 1.12, .14))
   bail(p, 14 * stay(t, .1, .35, .55, .95) - 20 * stay(t, .92, 1.08, 1.1, 1.4))
   vent(p, 'lid', stay(t, .4, .5, .7, .9))
  },
  respawn(p, u) {
   const t = u * 2
   base.respawn(p, u)
   lid(p, 26 * (1 - slide(t, .34, .58)) + 14 * stay(t, .56, .7, .72, .94))
   bail(p, 16 * (1 - slide(t, .3, .6)) - 16 * stay(t, .56, .74, .76, 1.06) + 6 * stay(t, .94, 1.14, 1.16, 1.5))
   vent(p, 'lid', stay(t, .56, .66, .8, 1.1))
  },
  // Coming to the boil: the bail lays back, the lid swings wide open in a cloud
  // while the booster looks out, then everything closes in reverse order.
  show_off(p, u) {
   const t = u * 2.6
   base.show_off(p, u)
   bail(p, 38 * stay(t, .15, .6, 1.8, 2.3) - 6 * stay(t, 2.06, 2.3, 2.32, 2.6))
   lid(p, 6 * stay(t, .3, .45, .48, .66) + 64 * stay(t, .74, 1.12, 1.55, 2))
   vent(p, 'spout', stay(t, .3, .42, 1.4, 1.7))
   vent(p, 'lid', stay(t, .8, .95, 1.5, 1.8))
   vent(p, 'blow', stay(t, .9, 1.05, 1.4, 1.7))
  },
  finish(p, u) {
   const t = u * 3
   base.finish(p, u)
   lid(p, 12 * stay(t, .9, 1.12, 1.2, 1.5) + 12 * stay(t, 1.6, 1.82, 1.9, 2.2))
   vent(p, 'spout', stay(t, .85, 1, 1.9, 2.2))
  },
  hit(p, u) {
   const t = u * .5
   base.hit(p, u)
   lid(p, 13 * stay(t, .02, .14, .16, .4))
   bail(p, -12 * stay(t, 0, .14, .16, .5))
  },
  // Too much pressure: the kettle blows its lid over the tail, the kick breaks the
  // front axle in the middle, the nose drops and the chimney buckles on impact.
  death(p, u) {
   const t = u * 2.4, blow = .44, snap = .64, down = .84
   const q = (t - snap) / (down - snap), b = (t - down) / .26
   const fall = q <= 0 ? 0 : q < 1 ? q * q : b < 1 ? 1 - .72 * b * (1 - b) : 1
   // Each half axle swings up around the broken middle and tips its wheel with it.
   const a = 15.5 * fall * PI / 180, drop = 3 + 8.5 * sin(a) - 3 * cos(a)
   const pitch = 1.4 * stay(t, blow, .53, .55, .74) - asin(drop / 19.5) * 180 / PI
   const sink = -.7 * stay(t, blow, .53, .56, .74)
   p.turn('body', pitch)
   p.move('body', 0, sink)
   for (const [name, s] of arms) {
    p.move('arm_' + name, 0, -drop)
    p.turn('arm_' + name, 0, 0, s * a * 180 / PI)
    p.move('wheel_front_' + name, s * (10 * cos(a) - sin(a) - 10), 10 * sin(a) + cos(a) - 1 - drop)
    p.turn('wheel_front_' + name, 0, s * 9 * fall, s * a * 180 / PI)
   }
   // The lid leaves its hinge, turns over once, lands flat behind the kart and rocks.
   const strain = 7 * stay(t, .08, .22, .26, .4)
   if (t <= blow) {
    p.move('kettle_lid')
    lid(p, strain)
   } else {
    const T = .96, f = Math.min(1, (t - blow) / T), h = (t - blow - T) / .2, rest = t - blow - T
    const up = 62, g = 2 * (lidMiddle[1] - 1 + up * T) / (T * T), v = f * T
    const spin = -360 * f + (rest > 0 ? 9 * stay(rest, 0, .08, .1, .2) - 4 * stay(rest, .2, .28, .3, .42) : 0)
    const middle = [-12.5 * f, lidMiddle[1] + up * v - g * v * v / 2 + (h > 0 && h < 1 ? 5 * h * (1 - h) : 0) + (h > 0 ? 3 * sin(Math.abs(spin + 360) * PI / 180) : 0), lidMiddle[2] + 8.5 * f]
    const out = rotate(lidMiddle.map((n, i) => n - hinge[i]), [spin * PI / 180, 0, 0])
    const local = rotate([middle[0] - out[0], middle[1] - out[1] - 4 - sink, middle[2] - out[2]], [-pitch * PI / 180, 0, 0])
    p.move('kettle_lid', local[0] - hinge[0], local[1] + 4 - hinge[1], local[2] - hinge[2])
    p.turn('kettle_lid', spin - pitch)
   }
   // The jet throws the bail back, then the falling nose tips it over the seat.
   bail(p, 42 * stay(t, .2, .46, .6, .98) - 66 * slide(t, .66, 1.16) + 8 * stay(t, 1.12, 1.26, 1.28, 1.5))
   // The chimney hangs over the side on its torn collar while the cowl runs down.
   const lean = -27 * slide(t, down - .04, 1.24) + 5 * stay(t, 1.22, 1.36, 1.38, 1.6), c = lean * PI / 180
   p.turn('stack', 0, 0, lean)
   p.move('stack', 0, -.6 * slide(t, down, 1.1))
   p.turn('trim', 0, 1080 * (1 - (1 - Math.min(1, t / 1.9)) ** 3), lean)
   p.move('trim', -4.5 * sin(c), 4.5 * cos(c) - 4.5 - .6 * slide(t, down, 1.1))
   p.turn('lid', 17 * stay(t, down - .02, .94, .96, 1.2))
   p.turn('steering', 0, 0, 34 * slide(t, snap, 1.1))
   p.turn('hatch_left', 0, 84 * slide(t, .5, 1) - 9 * stay(t, .96, 1.12, 1.14, 1.4))
   p.turn('hatch_right', 0, -(38 * slide(t, .48, .86) - 20 * stay(t, .84, 1.1, 1.14, 1.6)))
   vent(p, 'spout', stay(t, .05, .15, .3, .45))
   vent(p, 'lid', stay(t, .4, .48, 1, 1.3))
   vent(p, 'blow', stay(t, .4, .46, .9, 1.1))
   vent(p, 'stack', stay(t, .9, 1, 1.7, 2.2))
   pipes(p, stay(t, .42, .5, .7, .9))
  }
 }
}

// Radius rods, rear axle and the big guards stay level with the wheels.
export function axles(box, beam) {
 for (const s of sides) {
  beam('iron', [s * 5.6, 3.1, axle], [s * 5.4, 3.4, -7], 1, 1)
  for (const a of [-52, -10, 32, 74]) {
   const t = a * PI / 180
   box('kettle_guard', s * (a % 4 ? 11 : 11.25), rear.y + 7.8 * cos(t), rear.z + 7.8 * sin(t), 5, 1, 6, {pitch: a})
  }
  // Stays from the axle tube hold the guard clear of the tire.
  for (const z of [6.4, 13]) beam('iron', [s * 7.8, rear.y, rear.z], [s * 7.8, 13.2, z], 1, 1)
 }
 box('iron', 0, rear.y, rear.z, 18, 2, 2)
}

export function body(box, beam) {
 // Frame rails with the spring perch at the nose.
 for (const s of sides) box('iron', s * 4, 4, -5, 2, 2, 27)
 box('iron', 0, 4.5, -18, 10, 2, 1)
 box('brass', 0, 4.6, axle, 2, 3, 2)
 // Radiator shell: the window sits half a unit back; the crown is the tray lid.
 box('kettle_eye', 0, 10.5, -16, 10, 10, 1)
 for (const s of sides) box('kettle_hood', s * 5.5, 10, -14, 1, 11, 6)
 box('kettle_shell', 0, 5, -14, 10, 1, 6)
 box('kettle_bin:1', 0, 13, -11.5, 10, 5, 1)
 box('iron', 0, 8, -11.5, 10, 5, 1)
 box('gloom', 0, 11.5, -13.5, 10, 1, 4)
 // Boiler with two brass bands, manifolds, three headers a side and side pipes.
 drum(box, 'kettle_boiler', [0, 10, -7.2], 10, 4, 9)
 for (const z of [-10.2, -4.2]) drum(box, 'kettle_band', [0, 10, z], 11, 5, 1)
 for (const s of sides) {
  box('iron', s * 5.5, 10, -7, 1, 3, 8)
  for (const z of ports) {
   beam('kettle_pipe', [s * 5.6, 10, z], [s * 8, 9, z + .7], 2, 2)
   beam('kettle_pipe', [s * 8, 9.4, z + .5], [s * 8.6, 5.4, z + 2.8], 2, 2)
  }
  box('kettle_shield', s * 8.6, 5, -4, 3, 3, 9)
  // The outlet turns out just ahead of the rear tire.
  box('brass', s * 9.3, 5, .7, 2, 2, 3, {yaw: s * 52})
  for (const z of [-7, -1.4]) box('iron', s * 6, 4.2, z, 3, 1, 1)
  // Two small lamps on stalks beside the shell.
  beam('iron', [s * 5.8, 9.4, -13.8], [s * 8.2, 10.6, -13.8], 1, 1)
  box('kettle_lamp', s * 8.4, 12, -14.9, 4, 4, 1)
  box('kettle_lamp', s * 8.4, 12, -13.4, 3, 3, 2)
 }
 // Cowl, dashboard and a low windscreen that leans back.
 box('kettle_shell', 0, 9, -2, 12, 9, 2)
 box('kettle_shell', 0, 14.6, -2, 9, 2, 2)
 box('kettle_dash', 0, 12, -.7, 10, 5, 1)
 const screen = {pitch: -14, pivot: [0, 15.2, -2.2]}
 for (const s of sides) box('steel', s * 4, 16.7, -2.2, 1, 3, 1, screen)
 box('steel', 0, 18.6, -2.2, 10, 1, 1, screen)
 // Tub: plank floor, flamed sides, padded edge and a bench.
 box('plank', 0, 5, 3.5, 11, 1, 9)
 for (const s of sides) {
  box('kettle_side', s * 6, 7.5, 3.5, 1, 6, 9)
  box('seat', s * 6, 11, 4, 1, 1, 8)
  box('kettle_shell', s * 5.5, 11.5, 8.5, 2, 4, 2)
 }
 box('seat', 0, 6.5, 5.5, 10, 2, 5)
 box('seat', 0, 11.5, 9, 9, 8, 2)
 // Kettle: a hollow belly, stepped shoulders, a black mouth and a spout.
 const [x, y, z, w, h, d] = [0, 9, 14, 12, 9, 8]
 box('kettle_pot:5', x, y + (h - 1) / 2, z, w, 1, d)
 box('kettle_pot:4', x, y - (h - 1) / 2, z, w, 1, d)
 for (const s of sides) {
  box('kettle_pot:' + (s > 0 ? 0 : 2), s * (w - 1) / 2, y, z, 1, h - 2, d)
  box('kettle_pot', s * 6.2, 9, 14, 1, 6, 6)
 }
 box('bay:3', x, y, z - (d - 1) / 2, w - 2, h - 2, 1)
 box('kettle_pot', 0, 14, 13.8, 10, 1, 7)
 box('kettle_mouth', 0, 15, 13.8, 8, 1, 6)
 beam('kettle_pot', [5.4, 11.4, 15.5], [8.2, 15.4, 15.5], 3, 3)
 beam('kettle_pot', [7.8, 14.6, 15.5], [10.2, 19, 15.5], 2, 2)
 box('brass', 10.2, 19, 15.5, 3, 1, 3, {roll: -28})
}
