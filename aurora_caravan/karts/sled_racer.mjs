import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {hollow} from '../machines/parts.mjs'
import {addStyles, tone, noise, cluster, border, runs} from '../paint.mjs'

// The fastest kart of the caravan: a low wedge on four wheels. A ski tip curls
// up in front with the porthole bolted through it, the hood runs from there over
// the windscreen to the headrest, and a louvred cover falls away to the tail.
// The striped turbine in the airbox behind the headrest feeds the stove.
const digit = ['###', '..#', '.#.', '.#.', '.#.']
const panel = [
 '.ooo...ooo.',
 'o--ro.o-r-o',
 'o-r-oro-r-o',
 'ob--omo--bo',
 '.ooo...ooo.'
]
const enamel = (f, level = 3) => tone('cloth', level + (cluster(f, 7) > .82 ? 1 : cluster(f, 7) < .14 ? -1 : 0))
addStyles({
 // The ski: white laminate between brass edges with an orange line down the
 // middle. The curl shows its underside to the front, so that stays bright.
 sled_ski(f) {
  const {x, y, W, side} = f
  if (side < 4) return side % 2 ? tone('brass', 3 - runs(f)) : tone('brass', 3 - runs(f))
  const from = Math.abs(x + .5 - W / 2)
  if (x === 0 || x === W - 1) return tone('brass', 2 + (x + y) % 2)
  if (from < 1.1) return enamel(f, side === 4 ? 4 : 3)
  return tone('snow', (side === 4 ? 4 : 3) - (cluster(f, 5) > .66 ? 1 : 0))
 },
 // Guards: white enamel with an orange rolled edge on the outside.
 sled_guard(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return enamel(f, 3 + (y === 0 && H > 1 ? 1 : 0))
  if (side === 5) return tone('strap', 1 + runs(f))
  if (x === 0 || x === W - 1) return enamel(f, 4)
  return tone('fur', 6 - (cluster(f, 3) > .7 ? 1 : 0))
 },
 // Hood and lid: enamel with one broad white stripe along the middle.
 sled_stripe(f) {
  const {x, y, W, H, side} = f, from = Math.abs(x + .5 - W / 2)
  if (side === 0 || side === 2 || side === 5) return enamel(f, side === 5 ? 2 : 3 + (y === 0 ? 1 : 0))
  if (from < 1.1) return tone('fur', 6 - (noise(x, y, side) > .75 ? 1 : 0))
  if (from < 2.1) return tone('black', 2 + y % 2)
  if (side === 4 && W > 6 && border(f) === 0 && y % 3 === 1) return tone('brass', 3)
  return enamel(f, side === 4 ? 4 : 3)
 },
 // A coil spring: brass wire over the dark gap behind it.
 sled_coil(f) {
  const {x, y, W, side} = f
  if (side > 3) return tone('brass', 2 + runs(f))
  return y % 2 ? tone('strap', x === W - 1 ? 0 : 1) : tone('brass', x === 0 ? 4 : 2)
 },
 // Air intake: a brass lip around dark slats, on the front face only.
 sled_intake(f) {
  const {x, y, side} = f
  if (side !== 1) return enamel(f, side === 4 ? 4 : side === 5 ? 2 : 3 + (y === 0 ? 1 : 0))
  if (border(f) === 0) return tone('brass', y === 0 ? 4 : 2 + (x + y) % 2)
  return tone('strap', y % 2 ? 0 : 2)
 },
 // An open pipe end: the rear face shows the bore.
 sled_pipe(f) {
  const {x, y, side} = f
  if (side !== 3) return tone('brass', (side === 4 ? 3 : side === 5 ? 1 : 2) + (y === 0 && side < 4 ? 1 : 0) + (cluster(f) > .7 ? 1 : 0))
  if (border(f) === 0) return tone('brass', y === 0 ? 4 : 3 - (x + y) % 2)
  return tone('black', (x + y) % 2)
 },
 // The dash faces the rider: two round gauges with red needles.
 sled_dash(f) {
  const {x, y, side} = f
  if (side !== 3) return tone('strap', 1 + runs(f) + (side === 4 ? 1 : 0))
  const c = panel[y]?.[x] ?? '.'
  if (c === 'o') return tone('brass', y === 0 ? 4 : 2 + (x + y) % 2)
  if (c === 'r') return tone('cloth', 2)
  if (c === 'm') return tone('mint', 2)
  if (c === '-' || c === 'b') return tone('fur', c === 'b' ? 3 : 6)
  return tone('strap', 1 + (noise(x, y, 4) > .6 ? 1 : 0))
 },
 // A frosted windscreen in a brass top rail.
 sled_glass(f) {
  const {x, y, side} = f
  if (side > 3) return tone('brass', side === 4 ? 3 : 1)
  if (y === 0) return tone('brass', 3 + (x % 3 === 0 ? 1 : 0))
  return tone('mint', 4 - ((x + y) % 5 < 2 ? 0 : 1) - (y > 2 ? 1 : 0))
 },
 // The louvred tailgate in its enamel frame.
 sled_gate(f) {
  const {x, y, W, H, side} = f
  if (side !== 3 && side !== 1) return enamel(f, side === 4 ? 4 : 3)
  if (border(f) === 0) return (W > H ? x : y) % 3 === 1 ? tone('brass', 3) : enamel(f, y === 0 ? 4 : y === H - 1 ? 2 : 3)
  if (side === 1) return tone('black', 1 + (noise(x, y) > .7 ? 1 : 0))
  return tone('strap', y % 2 ? 3 - (x === 1 || x === W - 2 ? 1 : 0) : 0)
 },
 // Wing end plates carry the start number.
 sled_plate(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('cloth', 3 + (side === 4 ? 1 : 0) - runs(f))
  if (border(f) === 0) return enamel(f, y === 0 ? 4 : y === H - 1 ? 2 : 3)
  const left = Math.floor((W - 3) / 2)
  return digit[y - 1]?.[x - left] === '#' ? tone('black', 1) : tone('fur', 6 - (noise(x, y, side) > .8 ? 1 : 0))
 },
 // Cover plates: enamel with a riveted front edge and a dark slot at the back.
 sled_slat(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return enamel(f, side === 5 ? 2 : 3 + (y === 0 && H > 1 ? 1 : 0))
  if (y === H - 1) return x === 0 || x === W - 1 ? enamel(f, 3) : tone('strap', x % 2)
  if (y === 0 && (x === 1 || x === W - 2)) return tone('brass', 4)
  return enamel(f, 4 - y % 2)
 }
})

const slope = -12, edge = [0, 11, -6.5]
export const spec = {
 health: 30, collision: {width: 1.4, height: 1.1},
 story: 'The caravan\'s fastest kart wears a ski tip for a nose and a striped wing on its tail. Its stove engine sits right behind the seat, and a booster waits behind the louvred hatch for the last straight.',
 bodyPivot: [0, 3, 0], seat: [0, 6.5, 4], steering: [0, 11, -3.5], center: 7,
 wheels: {front: {z: -10, x: 10, d: 8, w: 3}, rear: {z: 10, x: 10, d: 9, w: 4}},
 boost: {by: 7.5, bz: 13.25}, hatch: {y: 11.5, z: 17.5, build(bone, box) {
  bone('hatch', 0, 11.5, 17.5, 'body')
  box('sled_gate', 0, 8, 17.5, 11, 7, 1)
  box('brass', 0, 5.5, 18.25, 3, 1, 1)
 }},
 exhaust: [7, 11.5, 20], exhaustTravel: [0, 6, 7],
 mast: {at: [-3, 9.5, 8], pole: 7, w: 5, h: 4},
 tray: {hinge: edge, at: [0, 6.5, -11.5], size: 4, rise: 3.5, toss: [0, 7, -9], build(box) {
  box('sled_stripe', 0, 11.5, -11.5, 8, 1, 9, {pitch: slope, pivot: edge})
  box('brass', 0, 11.75, -16, 3, 1, 1, {pitch: slope, pivot: edge})
 }},
 // The ram-air turbine: three striped blades on a brass hub, in the airbox.
 trim: {at: [0, 16, 10.5], axis: 'roll', build(box) {
  const at = [0, 16, 10.5]
  for (const roll of [0, 120, 240]) box('vane', 0, 17.25, 10.5, 1, 2, 1, {roll, pivot: at})
  box('brass', 0, 16, 10.1, 1, 1, 2)
 }},
 helm(box) {
  const [x, y, z] = [0, 11, -3.5]
  box('brass', x, y, z, 2, 2, 1)
  box('rim', x, y + 2.5, z, 5, 1, 1)
  box('rim', x, y - 2.5, z, 5, 1, 1)
  for (const s of sides) {
   box('seat', x + s * 3, y, z, 1, 4, 1)
   box('iron', x + s * 1.75, y, z, 2, 1, 1)
  }
 },
 extra(bone, box, beam) {
  // The free end of the ski: a spring steel curl that narrows to its tip.
  bone('ski', 0, 2, -17.5, 'body')
  let y = 2, z = -17.5
  for (const [w, d, pitch] of [[10, 4, 6], [9, 3, 20], [8, 3, 38], [6, 2, 58]]) {
   const a = pitch * Math.PI / 180, dy = Math.sin(a) * d, dz = Math.cos(a) * d
   box('sled_ski', 0, y + dy / 2, z - dz / 2, w, 1, d, {pitch})
   y += dy
   z -= dz
  }
  // Hub, stay and cycle wing of each front wheel: they steer with it.
  for (const s of sides) {
   bone('guard_' + side(s), s * 10, 4, -10, 'lean')
   box('steel', s * 8, 4, -10, 1, 3, 3)
   box('iron', s * 7.5, 7, -10, 1, 4, 1)
   box('sled_guard', s * 10, 9, -10, 5, 1, 4)
   box('sled_guard', s * 10, 7.9, -6.9, 5, 1, 4, {pitch: 40})
  }
  // Wing on swan necks. The wing hangs from the right strut in the death.
  for (const s of sides) {
   bone('strut_' + side(s), s * 4.5, 11, 13, 'body')
   beam('iron', [s * 4.5, 11, 13], [s * 4.5, 17, 13.5], 1, 1)
   beam('iron', [s * 4.5, 17, 13.5], [s * 4.5, 19.5, 15.5], 1, 1)
  }
  bone('wing', -4.5, 18, 16, 'body')
  box('vane', 0, 17.5, 17, 22, 1, 5)
  for (const s of sides) {
   box('iron', s * 4.5, 19, 16.5, 1, 1, 3)
   box('sled_plate', s * 11.5, 17.5, 18, 1, 7, 7)
  }
  bone('flap', 0, 18.5, 19, 'wing')
  box('livery', 0, 18.5, 20.5, 21, 1, 3, {pitch: -22, pivot: [0, 18.5, 19]})
  // Snow off the ski tip, steam from the cracked stove.
  for (const s of sides) {
   bone('spray_ski_' + side(s) + '_0', s * 4, 5, -22, 'ski')
   box('snow', s * 4, 5, -22, 1, 1, 1)
  }
  bone('steam_hood_0', 3, 9, -13, 'body')
  box('steam', 3, 9, -13, 2, 2, 2)
 }
}

export function axles(box, beam) {
 for (const s of sides) {
  // Front: two wishbones that meet at the hub.
  beam('iron', [s * 4, 4.5, -13], [s * 8.5, 4, -10.5], 1, 1)
  beam('iron', [s * 4, 4.5, -7], [s * 8.5, 4, -9.5], 1, 1)
  // Rear: a half shaft, a lower arm and a wide guard.
  box('iron', s * 6.75, 4.5, 10, 3, 2, 2)
  box('iron', s * 6.75, 2.75, 10, 3, 1, 5)
  box('sled_guard', s * 10.25, 10.25, 10, 5, 1, 5)
  box('sled_guard', s * 10.25, 8.9, 14, 5, 1, 4, {pitch: 42})
 }
}
export function body(box, beam) {
 // Floor pan, and the ski that runs under the nose and curls up in front.
 box('stove', 0, 3.5, 3.5, 11, 2, 27)
 box('stove', 0, 4, -11.5, 9, 3, 11)
 box('sled_ski', 0, 2, -13, 10, 1, 10)
 box('porthole', 0, 7, -18.25, 8, 6, 3)
 box('sled_stripe', 0, 3.5, -18.25, 8, 2, 3)
 // The hood is a tilted tub with a dark well for the item tray.
 const hood = (paint, ...at) => box(paint, ...at, {pitch: slope, pivot: edge})
 for (const s of sides) hood('cowl:' + (s > 0 ? 0 : 2), s * 4, 9, -12, 2, 4, 11)
 hood('cowl:3', 0, 9, -16.5, 6, 4, 2)
 hood('cowl:1', 0, 9, -7.25, 6, 4, 2)
 hood('gloom', 0, 7.5, -12, 6, 1, 8)
 // Front wing.
 for (const s of sides) {
  box('vane', s * 8, 3, -18, 7, 1, 4)
  box('livery', s * 12, 3.5, -18, 1, 4, 5)
 }
 // Dash, windscreen and cockpit sides.
 box('livery', 0, 10, -6, 11, 3, 3)
 box('sled_dash', 0, 9.5, -4.6, 11, 5, 1)
 box('sled_glass', 0, 12.75, -6.25, 9, 4, 1, {pitch: 34})
 box('iron', 0, 11, -4.25, 1, 1, 2)
 for (const s of sides) {
  box('livery', s * 5, 7, .5, 1, 5, 12)
  // Side pod with its intake.
  box('livery', s * 7.5, 5, .5, 4, 5, 8)
  box('sled_intake', s * 7.5, 5, -4, 4, 5, 1)
  box('vane', s * 7.25, 8, .5, 3, 1, 9)
  // Springs.
  box('sled_coil', s * 6.25, 6.75, -10, 2, 5, 2, {roll: s * 28})
  box('sled_coil', s * 7, 7.5, 13, 2, 6, 2)
  // Side pipes.
  box('sled_intake', s * 6.25, 11, 7.5, 4, 5, 3)
  box('brass', s * 7, 11, 13.75, 2, 2, 10)
  box('sled_pipe', s * 7, 11, 19, 3, 3, 1)
 }
 // Seat.
 box('seat', 0, 5.5, 4, 8, 2, 5)
 box('seat', 0, 9.5, 8, 8, 8, 2)
 for (const s of sides) box('seat', s * 4, 8, 5, 1, 3, 5)
 box('seat', 0, 13.75, 8, 5, 1, 2)
 // Engine bay with the louvred cover that falls away to the tail.
 hollow(box, 'bay', [0, 7.5, 13], [12, 8, 8])
 box('gloom', 0, 12, 14, 8, 2, 7, {pitch: 18})
 for (let i = 0; i < 3; i++) box('sled_slat', 0, 13.6 - i, 12.5 + i * 2.1, 9, 1, 3, {pitch: 6})
 // Airbox: the turbine breathes over the headrest, the fairing runs aft.
 box('sled_intake', 0, 13.25, 11.5, 7, 1, 4)
 box('sled_intake', 0, 18.75, 12.75, 5, 1, 7, {pitch: 12, pivot: [0, 18.75, 9.5]})
 for (const s of sides) box('sled_intake', s * 2.9, 16, 12, 1, 5, 5, {roll: s * 12})
 box('gloom', 0, 15.75, 13.25, 5, 5, 2)
 box('lamp', 0, 12.25, 17.5, 5, 1, 1)
}

// The airbrake flap: angles are added to its rest slope.
const up = -58, flat = 15
export const clips = ({slide, stay, spring, roll, reach, squat, spinTrim, exhaust, steerWheels, smoke, smooth, about, doors, k, sides, base}) => {
 // Hub and guard follow the steering and camber of their wheel, not its roll.
 const linked = p => ({...p, turn(name, pitch = 0, yaw = 0, tip = 0) {
  p.turn(name, pitch, yaw, tip)
  if (name.startsWith('wheel_front_')) p.turn('guard_' + name.slice(12), 0, yaw, tip)
 }})
 const flap = (p, angle) => p.turn('flap', angle)
 // The ski tip is spring steel and the flap is heavy at its free edge: both
 // carry on when the body stops, and ring out before the clip ends.
 const whip = (p, t, at, size, end) => {
  const settle = 1 - slide(t, end - .3, end)
  p.turn('ski', -spring(t, at, {depth: size, rate: 2.2, fade: 5}) * settle)
  flap(p, -spring(t, at + .04, {depth: size, rate: 1.9, fade: 5}) * settle)
 }
 const snow = (p, on) => { for (const [name] of sides) p.grow('spray_ski_' + name + '_0', on) }
 // Something falls under its own weight, knocks once and lies still.
 const fall = (t, from, to, knock = .1) => {
  const v = (t - from) / (to - from), back = (t - to) / .22
  return v <= 0 ? 0 : v < 1 ? v * v : 1 - (back < 1 ? knock * 4 * back * (1 - back) : 0)
 }
 const own = {
  surge(p, u) {
   base.surge(p, u)
   flap(p, flat / 2)
  },
  brake(p, u) {
   base.brake(p, u)
   flap(p, up)
  },
  // The flap stands up and drops flat again before the last rev: ready.
  start(p, u) {
   const t = u * 3
   base.start(p, u)
   flap(p, up * stay(t, .1, .6, 1.4, 1.95) + flat * stay(t, 2.15, 2.5, 2.65, 3))
  },
  boost(p, u) {
   base.boost(p, u)
   flap(p, flat / 2 * stay(u * 1.6, .1, .42, 1.1, 1.55))
  },
  nitro(p, u) {
   base.nitro(p, u)
   flap(p, flat / 2 * stay(u * 3, .1, .45, 2.4, 2.9))
  },
  spin(p, u) {
   base.spin(p, u)
   flap(p, up * stay(u * 1.4, .05, .35, .85, 1.3))
  },
  slip(p, u) {
   base.slip(p, u)
   flap(p, .6 * up * stay(u * 1.2, .05, .35, .7, 1.15))
  },
  launch(p, u) {
   const t = u * 1.8, fly = t / .8, air = t < .8 ? 4 * fly * (1 - fly) : 0
   const back = (t - .8) / .34, hop = back > 0 && back < 1 ? 4 * back * (1 - back) : 0
   about(p, 'heart', [0, k.center, 0], -360 * smooth((t - .05) / .7))
   p.move('heart', 0, 25 * air + 2 * hop)
   p.move('body', 0, .5 * air + spring(t, .8, {depth: 1.1, rate: 2.4}) + spring(t, 1.14, {depth: .7, rate: 2.4}))
   roll(p, -360 * slide(t, 0, 1.6))
   steerWheels(p, 14 * stay(t, .05, .3, .5, .75))
   exhaust(p, u, 6, 1.3 * stay(t, 0, .1, 1.2, 1.7))
   smoke(p, u, 5, 1.1 * stay(t, .8, .86, 1.02, 1.37))
   whip(p, t, .8, 14, 1.75)
  },
  respawn(p, u) {
   const t = u * 2
   base.respawn(p, u)
   whip(p, t, .56, 14, 1.6)
  },
  // The nose hits: the ski tip takes the blow, the springs load once.
  bump(p, u) {
   const t = u * .8, push = t < .18 ? Math.sin(Math.PI / 2 * t / .18) : 1 - slide(t, .2, .66)
   p.move('heart', 0, 0, 2.6 * push)
   const dive = stay(t, 0, .1, .14, .46) - .35 * stay(t, .3, .5, .52, .8)
   p.turn('body', -2.2 * dive)
   p.move('body', 0, -.35 * dive, -.7 * dive)
   roll(p, 60 * push)
   steerWheels(p, 12 * stay(t, 0, .12, .2, .6))
   whip(p, t, 0, 18, .8)
   snow(p, stay(t, 0, .05, .2, .3))
   exhaust(p, u, 2, 1.2 * (1 - slide(t, .3, .7)))
  },
  // The flap trims the flight and lies down for the landing.
  ramp_jump(p, u) {
   const t = u * 1.4
   base.ramp_jump(p, u)
   flap(p, .6 * up * stay(t, .14, .45, .55, .92))
   whip(p, t, 1, 12, 1.4)
  },
  hit(p, u) {
   base.hit(p, u)
   whip(p, u * .5, 0, 7, .5)
  },
  // Parked: the wheels look left and right, the flap runs its full travel,
  // then the tail opens and the booster comes half out for a look.
  show_off(p, u) {
   const t = u * 2.6
   steerWheels(p, 22 * (stay(t, .05, .35, .45, .8) - stay(t, .45, .8, .9, 1.2)))
   flap(p, up * stay(t, .3, .75, 1.05, 1.5) + flat * stay(t, 1.05, 1.5, 2, 2.4))
   doors(p, stay(t, .85, 1.15, 2.2, 2.52))
   p.move('booster', 0, 0, reach * .7 * stay(t, 1.12, 1.5, 1.85, 2.2))
   const load = stay(t, 1.35, 1.6, 1.7, 2.05)
   squat(p, .9 * load, -.2 * load, .3 * load)
   spinTrim(p, 1440 * slide(t, .1, 2.5))
   exhaust(p, u, 9, .8 + .8 * load)
  },
  // Over the line: the flap stands in the wind as an air brake.
  finish(p, u) {
   const t = u * 3
   base.finish(p, u)
   flap(p, up * stay(t, .3, .8, 2.2, 2.75))
  },
  // The front wishbones fold and the ski digs in. The shock breaks the left
  // strut: the wing hangs from the right one and comes down on the guard.
  death(p, u) {
   const t = u * 2.4, nose = fall(t, .05, .4, .14), drop = fall(t, .72, 1.02, .16)
   for (const [name, s] of sides) {
    const splay = s * (s > 0 ? 24 : 17) * nose
    p.turn('wheel_front_' + name, 0, -s * 9 * nose, splay)
    for (const part of ['wheel_front_', 'guard_']) p.move(part + name, 0, .4 * nose, 0)
   }
   p.turn('body', -3.4 * nose, 0, -2 * nose)
   p.turn('steering', 0, 0, -34 * slide(t, .1, .7))
   p.turn('ski', 9 * fall(t, .36, .5, 0) - spring(t, .5, {depth: 5, rate: 2.2}))
   snow(p, stay(t, .34, .4, .7, .8))
   p.turn('strut_left', -32 * fall(t, .6, .95, .06))
   p.turn('wing', 0, 0, -12.5 * drop)
   flap(p, 20 * fall(t, 1.02, 1.25, .3))
   p.turn('lid', 16 * stay(t, .42, .56, .6, .95) + 5 * slide(t, .42, .56))
   doors(p, .3 * stay(t, .4, .62, .64, 1.02) + .1 * stay(t, 1, 1.2, 1.22, 1.5))
   spinTrim(p, 540 * (1 - (1 - Math.min(1, t / 1.9)) ** 2))
   p.grow('steam_hood_0', stay(t, .4, .5, 1.5, 2.1))
   exhaust(p, u, 3, 1.4 * (1 - slide(t, 1.1, 1.9)))
  }
 }
 return Object.fromEntries(Object.keys(base).map(key => [key, (p, u, d) => (own[key] ?? base[key])(linked(p), u, d)]))
}
