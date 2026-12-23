import {hold, wobble} from '../curves.mjs'
import {sides} from '../kit.mjs'
import {kartParts} from './parts.mjs'

export const id = 'crescent_cycle'

const {sin, cos, PI, abs, max, min, floor, hypot} = Math
const rad = v => v * PI / 180

const front = {y: 5, z: -17}, rear = {y: 5, z: 11}
// The fairing is a crescent moon seen from the side. It opens ahead and a little upwards and holds the
// headlamp between its horns, so its back shields the rider.
const moon = {y: 20, z: -15, r: 6.5}
// [angle, width, thickness]: 0 faces the wind and 90 the sky. The lower half is narrow, because it
// passes between the fork legs.
const phases = [
 [-45, 1, 1], [-67.5, 2, 2], [-90, 3, 3], [-112.5, 4, 3], [-135, 5, 4], [-157.5, 6, 4], [180, 7, 4],
 [157.5, 6, 4], [135, 5, 3], [112.5, 4, 2], [90, 3, 2], [67.5, 2, 1]
]

export function model(creature) {
 const kit = creature(id, {
  story: 'A racing motorcycle whose fairing is a crescent moon with the headlamp cradled between its horns. It leans on a gilt kickstand while it waits and folds the stand away the moment its rider pulls off.',
  role: 'Kart', health: 35, collision: {width: 1, height: 1.2}, yaw: .9, pitch: .26,
  kart: {radius: 5, pivot: 'cycle', bike: true, seat: [0, 13, 3]}
 })
 const {bone, box, bones} = kit, {back, roller, tyre} = kartParts(kit)
 // A slab laid against a circle around `centre`, with its front face outwards.
 const bend = (paint, {y, z}, reach, angle, w, l, t) =>
  box(paint, 0, y + reach * sin(rad(angle)), z - reach * cos(rad(angle)), w, l, t, {pitch: angle})

 bone('heart', 0, 0, 0, null)
 // Swing arm, axle and the hugger over the rear tyre.
 box('glaze', -4.25, 5.6, 7, 1, 2, 10)
 box('cycle_chain', 4.25, 5.6, 7, 1, 2, 10)
 box('brass', 0, 5, 11, 11, 1, 1)
 box('brass', 0, 6, 3.4, 8, 1, 2)
 for (const [angle, w] of [[28, 5], [58, 6]]) bend('cycle_shell', rear, 6.3, angle, w, 4, 1)

 bone('body', 0, 5, 0)
 // Engine: crankcase over a wave-painted belly pan, two finned cylinders in a V and the lit core.
 box('cycle_case', 0, 6, -2, 7, 5, 8)
 box('waves', 0, 3.2, -2.4, 5, 2, 9)
 box('lamp', 0, 10, -2, 5, 3, 3)
 for (const pitch of [-34, 30]) {
  const at = {pitch, pivot: [0, 6, -2]}
  box('cycle_fins', 0, 9.5, -2, 4, 5, 4, at)
  box('brass', 0, 9.4, -2, 6, 1, 5, at)
  box('brass', 0, 11.4, -2, 6, 1, 5, at)
  box('ivory', 0, 12.6, -2, 5, 1, 4, at)
 }
 box('louver', 0, 8.8, -7.6, 5, 5, 1, {pitch: 14})
 // Frame beams from the steering head down to the swing arm.
 for (const s of sides) box('glaze', s * 3.25, 10, -3, 1, 2, 12, {pitch: 24})
 box('glaze', 0, 12.4, -9.6, 3, 5, 3, {pitch: 27})
 // Tank: broad shoulders in front, a narrow waist for the knees.
 box('cycle_tank', 0, 14.5, -4.2, 7, 5, 7)
 box('cycle_tank', 0, 14.3, -7.4, 5, 4, 2)
 box('glaze', 0, 14, 0, 5, 4, 2)
 // Saddle, back pad and the hump that hides the booster.
 box('cycle_seat', 0, 12, 3, 5, 2, 6)
 box('brass', 0, 10.8, 2, 4, 1, 5)
 box('cycle_pad', 0, 15.5, 7, 5, 5, 2)
 box('cycle_deck', 0, 15.5, 11.5, 6, 5, 7)
 box('cycle_shell', 0, 18.6, 11.8, 5, 1, 9, {pitch: -9})
 box('lamp', 0, 18.4, 15.3, 4, 1, 1)
 for (const s of sides) {
  box('brass', s * 3.2, 13.4, 11.2, 1, 1, 9)
  box('brass', s * 4.5, 7, 3.2, 3, 1, 1)
 }
 // Exhaust: out of the front cylinder, along the crankcase and up beside the tail.
 box('brass', -3.2, 10, -7, 2, 4, 2, {pitch: 24})
 box('brass', -3.8, 7.4, -6.6, 2, 3, 2, {pitch: -30})
 box('brass', -4.6, 7, -3.6, 2, 2, 6)
 box('brass', -4.3, 8.2, 2.6, 2, 2, 7, {pitch: -20})
 box('blade', -4.9, 9.9, 10.6, 3, 3, 9, {pitch: -10})
 box('cycle_tip', -4.9, 10.8, 15.6, 2, 2, 2, {pitch: -10})
 bone('exhaust_mount_0', -4.9, 11, 16.8, 'body')

 // Hidden devices: booster and pods in the hump, launcher in the tank, telescopic mast in the pad.
 bone('booster', 0, 15.5, 11.5, 'body')
 box('cloison', 0, 15.5, 11.5, 5, 4, 6)
 for (const s of sides) box('brass', s * 1.25, 15.5, 13.5, 2, 2, 1)
 for (const s of sides) {
  bone('pod_' + (s < 0 ? 'right' : 'left'), s, 15.5, 11.5, 'booster')
  box('blade', s, 15.5, 11.5, 2, 2, 5)
 }
 bone('launcher', 0, 14.5, -3.7, 'body')
 box('brass', 0, 14.5, -3.7, 2, 2, 4)
 box('pearl', 0, 15.8, -4.7, 1, 1, 1)
 bone('hatch', 0, 17, -5.7, 'body')
 box('cloison', 0, 17.5, -3.7, 4, 1, 4)
 bone('mast_tube', 0, 13.5, 7, 'body')
 box('brass', 0, 15.5, 7, 1, 4, 1, {yaw: 45})
 bone('mast', 0, 13.5, 7, 'body')
 box('brass', 0, 15.5, 7, 1, 4, 1)
 bone('pennant', 0, 16.4, 7, 'mast')
 box('pane', 0, 16.4, 7, 3, 2, 1)
 back()

 // An eight-pointed star turns on a gilt pin above the hump.
 bone('trim', 0, 19.4, 11.5, 'body')
 box('brass', 0, 19.8, 11.5, 1, 2, 1)
 box('blade', 0, 20.6, 11.5, 7, 1, 1)
 box('blade', 0, 20.6, 11.5, 1, 1, 7)
 box('pearl', 0, 20.6, 11.5, 2, 2, 2)

 bone('stand', -3.6, 3.4, -2, 'body')
 box('brass', -3.6, 3.4, -.8, 1, 1, 3)
 box('brass', -3.6, 3.1, .6, 2, 1, 1)

 bone('moon', 0, 15, -8.4, 'body')
 for (const [angle, w, t] of phases) bend('cycle_moon', moon, moon.r - t / 2, angle, w, 3, t)
 box('brass', 0, 15.6, -8.8, 3, 3, 3)
 // The headlamp: two crossed housings make it round, and the lens stands proud of them.
 box('cycle_lens', 0, moon.y, -15.6, 6, 4, 3)
 box('cycle_lens', 0, moon.y, -15.3, 4, 6, 3)
 box('cycle_lens', 0, moon.y, -15.4, 4, 4, 5)
 box('brass', 0, moon.y, -12.4, 2, 2, 3)

 bone('flywheel', 0, 6, -2, 'body')
 // Two crossed plates make a round rim, and the emblem stands proud of them.
 box('cycle_dial', 3, 6, -2, 2, 4, 6)
 box('cycle_dial', 3.3, 6, -2, 2, 6, 4)
 box('cycle_dial', 3.7, 6, -2, 2, 4, 4)

 // Fork, clip-on bars and fender all steer about one upright axis behind the axle.
 bone('wheel_front', 0, 5, -13.5)
 for (const s of sides) {
  const x = s * 4.25, at = {pitch: 27, pivot: [x, front.y, front.z]}
  box('brass', s * 3.9, 8.5, front.z, 1, 7, 1, {...at, pivot: [s * 3.9, front.y, front.z]})
  box('glaze', x, 14, front.z, 2, 6, 2, at)
  box('brass', s * 4.5, 17.4, front.z, 2, 1, 3, at)
  box('brass', s * 3.9, 5, front.z, 2, 2, 2, {pitch: 27})
  box('brass', s * 6.6, 15.2, -10.8, 3, 1, 1, {yaw: s * 24})
  box('cycle_grip', s * 8.8, 15.2, -9.8, 3, 2, 2, {yaw: s * 24})
 }
 box('brass', 0, 11.4, front.z, 8, 1, 2, {pitch: 27, pivot: [0, front.y, front.z]})
 for (const [angle, w] of [[78, 5], [48, 4], [18, 3]]) bend('cycle_shell', front, 6.3, angle, w, 4, 1)
 bone('tire_front', 0, front.y, front.z, 'wheel_front')
 roller(0, front.y, front.z, 5, 3)
 tyre('rear', 0, 5, rear.z, 4)
 bone('charm', -9.6, 14.4, -9.3, 'wheel_front')
 box('brass', -9.6, 13.6, -9.3, 1, 2, 1)
 box('ivory', -9.6, 11.6, -9.3, 1, 3, 1)
 box('ivory', -9.6, 11.6, -9.3, 1, 1, 3)
 // The frame leans inside the heart, so a lean stays on the tyres' contact line while the heart yaws.
 bones.splice(1, 0, {name: 'frame', pivot: [0, 0, 0], cubes: bones[0].cubes.splice(0), parent: 'heart'})
 for (const b of bones.slice(2)) if (b.parent === 'heart') b.parent = 'frame'
}

export function paints({ramps, styles, clamp, cluster, edgeOf, stone, glaze, gilt}) {
 const mid = (x, W) => abs(x + .5 - W / 2)
 // Porcelain with a blue line along each long edge, like the rim of a plate.
 const lined = (f, x, W) => {
  const n = cluster(f.x, f.y, f.W, f.H, f.side)
  if (W > 2 && (x === 1 || x === W - 2)) return ramps.cobalt[n > .5 ? 3 : 2]
  return ramps.marble[x === 0 || x === W - 1 ? 7 : n > .75 ? 5 : 6]
 }
 return {
  // Porcelain with a gilt inner edge.
  cycle_moon(f) {
   const {x, y, W, side} = f, n = cluster(x, y, W, f.H, side)
   if (side === 1) return lined(f, x, W)
   if (side === 3) return x === 0 || x === W - 1 ? gilt(f, 4) : ramps.marble[n > .7 ? 5 : 6]
   if (side > 3) return ramps.marble[mid(x, W) > W / 2 - 1 ? 6 : n > .6 ? 5 : 7]
   const out = side === 0 ? W - 1 - x : x
   if (W > 1 && out === W - 1) return gilt({...f, y: 1, H: 3}, 4)
   return ramps.marble[out === 0 ? 7 : n > .72 ? 5 : 6]
  },
  cycle_shell(f) {
   if (f.side === 1 || f.side === 4) return lined(f, f.x, f.W)
   return f.side === 3 || f.side === 5 ? stone(f, -1) : ramps.marble[(f.x + f.y) % 3 ? 7 : 6]
  },
  // Moonlight behind a round gilt bezel. Every texel is placed by its distance from the middle,
  // so the crossed boxes read as one lamp.
  cycle_lens(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) {
    // Cobalt enamel barrel between a bright front rim and a gilt back plate.
    const along = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : y
    return side === 3 || along === 0 ? gilt(f, 4) : along === (side < 4 ? W : H) - 1 ? gilt(f, 2) : glaze(f)
   }
   const far = hypot(x + .5 - W / 2, y + .5 - H / 2)
   if (far > 2.3) return gilt(f, y < H / 2 ? 4 : 3)
   return ramps.glow[clamp(5.6 - far * 1.3, 5)]
  },
  cycle_dial(f) {
   const {side, x, y} = f
   if (side !== 0 && side !== 2) return gilt(f, 2)
   if (f.W > 4 || f.H > 4) return gilt(f, 3)
   const mark = ['.##.', '##.*', '##..', '.##.'][y][x]
   return mark === '#' ? ramps.marble[7] : mark === '*' ? ramps.glow[4] : ramps.cobalt[1]
  },
  // Crankcase: cobalt between gilt rails, with bolts.
  cycle_case(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return glaze(f)
   if (y === 0 || y === H - 1) return gilt(f, y ? 2 : 3)
   if (y === 2 && (x === 0 || x === W - 1)) return ramps.gold[4]
   return glaze({...f, y: min(H - 2, max(1, y))})
  },
  // Cooling fins as fine rings around the cylinder.
  cycle_fins(f) {
   if (f.side > 3) return gilt(f, 2)
   return f.y % 2 ? ramps.cobalt[1] : ramps.gold[f.x === 0 ? 2 : 3]
  },
  cycle_chain(f) {
   if (f.side > 3 || f.side % 2) return gilt(f, 2)
   if (f.y === 0) return f.x % 2 ? ramps.gold[4] : ramps.cobalt[0]
   return glaze(f)
  },
  cycle_tank(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return mid(x, W) < 1 ? ramps.marble[7] : mid(x, W) < 2 ? ramps.gold[3] : glaze(f)
   if (side === 5) return glaze(f)
   if (y === H - 1) return gilt(f, 3)
   if ((side === 0 || side === 2) && W > 5) {
    const art = ['..##...', '.##..*.', '.##....', '..##...'][y][side === 2 ? W - 1 - x : x]
    if (art === '#') return ramps.marble[7]
    if (art === '*') return ramps.gold[5]
   }
   return glaze({...f, y: max(1, y)})
  },
  // Quilted saddle with gilt piping.
  cycle_seat(f) {
   const {x, y, side} = f
   if (side === 4) return (x + y) % 3 === 0 || (x - y + 30) % 3 === 0 ? ramps.cobalt[4] : ramps.cobalt[2]
   return y === 0 ? gilt(f, 3) : glaze(f)
  },
  cycle_pad(f) {
   const {x, y, side} = f
   if (side === 1) return (x + y) % 3 === 0 || (x - y + 30) % 3 === 0 ? ramps.cobalt[4] : ramps.cobalt[2]
   return side === 4 ? gilt(f, 3) : glaze(f)
  },
  // Hump: a meander band on the flanks and a framed port the booster slides out of.
  cycle_deck(f) {
   const {x, y, W, H, side} = f
   if (side === 3) return edgeOf(f) === 0 ? gilt(f, 3) : ramps.cobalt[y % 2 ? 0 : 1]
   return side < 3 ? styles.fret(f) : stone(f, 1)
  },
  cycle_tip(f) {
   return f.side === 3 ? ramps.cobalt[0] : gilt(f, 3)
  },
  cycle_grip(f) {
   return f.side < 4 && f.side % 2 && f.x % 2 || f.side > 3 && f.x % 2 ? ramps.cobalt[1] : glaze(f)
  }
 }
}

// The charm hangs freely: it stays nearly upright while the bike leans and trails behind a push.
export const moves = {
 wheels(p, u) {
  p.turn('flywheel', -360 * u)
 },
 steer(p, u) {
  p.turn('charm', 0, 0, -20 * (2 * u - 1))
 },
 lean(p, u) {
  p.turn('charm', -12 * (2 * u - 1))
 },
 boost(p, u) {
  const k = hold(u, .08, .22, .7, .88)
  p.turn('moon', 4 * k)
  p.turn('charm', -26 * hold(u, .1, .28, .68, .8) + 9 * wobble(u, .76, 9, 9) * (1 - u) / .24)
 },
 nitro(p, u) {
  const k = hold(u, .06, .14, .8, .92)
  p.turn('moon', 5 * k)
  p.turn('charm', -34 * hold(u, .07, .18, .78, .86) + 10 * wobble(u, .84, 14, 12) * (1 - u) / .16)
 },
 // The fairing nods to the crowd while the engine is gunned.
 showoff(p, u) {
  p.turn('moon', 5 * hold(u, .1, .2, .52, .62) - 3 * hold(u, .64, .72, .82, .94))
  p.turn('charm', 14 * wobble(u, .1, 4, 3) * (1 - u))
 },
 finish(p) {
  p.move('mast_tube', 0, (p.pose.mast?.position?.[1] ?? 0) / 2)
 }
}
