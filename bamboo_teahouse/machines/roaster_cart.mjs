import {sides} from '../kit.mjs'
import {wave, lift, unit, smooth, hold, arc, hit} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, grain, clamp, hash} from '../pigments.mjs'
import {drop, shutdown} from './moves.mjs'

const {min, max, hypot, abs, sin, cos, PI} = Math

// The wheels are octagons: an axle a little above the radius keeps their corners out of the floor.
const front = {z: -9, r: 5, y: 5.25}, rear = {z: 10, r: 7.5, y: 7.75}, drum = {y: 17.5, z: -1.5}
const wheels = name => sides.map(s => 'wheel_' + name + '_' + side(s))

// How far a texel lies inside the circle that fits its face. Crossed slabs share their middle, so the rings close.
const inward = ({x, y, W, H}) => W / 2 - hypot(x + .5 - W / 2, y + .5 - H / 2)

// The body rides on the springs, and the packs flex by a share of what it does.
function ride(p, {heave = 0, pitch = 0, roll = 0}, share = .5) {
 for (const [name, k] of [['springs', share], ['body', 1]]) {
  p.move(name, 0, k * heave)
  p.turn(name, k * pitch, 0, k * roll)
 }
}
// The hat hops on the chimney. Every hop is [start, seconds, height, tilt].
function rattle(p, t, hops) {
 for (const [at, span, height, tilt] of hops) {
  const k = arc((t - at) / span)
  p.move('cap', 0, height * k)
  p.turn('cap', tilt * k, 0, .7 * tilt * k)
 }
}
// Height of the hub of a front wheel that leans `angle` degrees outward and touches the floor with its rim or its hub.
function toppled(angle) {
 const s = sin(angle * PI / 180), c = abs(cos(angle * PI / 180))
 return max(front.y * c + s, 2.7 * s + 1.6 * c)
}

export default {
 id: 'roaster_cart',
 story: 'A tea roaster on four wheels. It turns fresh leaves in its bamboo drum over a charcoal fire and leaves a smell of toasted oolong wherever it rolls.',
 role: 'Creature', health: 34, collision: {width: 1.2, height: 1.8}, yaw: .74, pitch: .22, vent: [3.5, 31.5, 9.5],
 coats: {
  // Wagon wheel: an iron tire around a light bamboo felloe, with a dark well behind the spokes.
  felloe(f) {
   const {x, y, side} = f, at = inward(f)
   if (side % 2 || side > 3) return ramps.iron[(x + y) % 3 ? 2 : 4]
   if (at < 1.1) return ramps.iron[y < f.H / 2 ? 4 : 3]
   if (at < 2.6) return grain('bamboo', at < 1.9 ? 5 : 3, f, .16, 1)
   return ramps.ink[(x + y) % 3 ? 0 : 1]
  },
  spoke: f => ramps.bamboo[(f.x + f.y) % 5 ? 5 : 4],
  // Split bamboo staves along the axle, each with its own node, over dark seams.
  stave(f) {
   const {x, y, side} = f
   if (side > 3 || side % 2 === 0) return grain('bamboo', 2, f)
   const row = y % 3
   if (row === 2) return ramps.bamboo[1]
   const node = Math.floor(hash(Math.floor(y / 3), side) * 6)
   if (x === node) return ramps.bamboo[2]
   return ramps.bamboo[clamp(5 - row + (x === node + 1 ? 1 : 0) - (hash(x >> 1, y, side) < .2 ? 1 : 0), 6)]
  },
  // Brass hoop with the round drum head on its outer face: boards that meet at an iron plate.
  hoop(f) {
   const {x, y, H, side} = f, at = inward(f)
   if (side % 2 || side > 3) return ramps.gold[x === 0 ? 4 : y === H - 1 ? 2 : 3]
   if (at < 1.4) return grain('gold', y < H / 2 ? 4 : 3, f, .2, 1)
   if (at < 2.2) return ramps.bamboo[1]
   if (at > 5.2) return ramps.iron[at < 6 ? 4 : 2]
   if (y === 0 || y === H - 1) return ramps.bamboo[1]
   return grain('bamboo', abs(y + .5 - H / 2) < 1 ? 5 : 4, f, .2)
  },
  // A thin bamboo stick: nodes along it, lighter on top.
  rail(f) {
   const at = max(f.x, f.y) % 6
   return ramps.bamboo[at === 5 ? 2 : at === 0 ? 6 : f.side === 5 || f.side === 3 ? 3 : 5]
  },
  hatch(f) {
   const {x, y, W, H} = f, edge = min(x, y, W - 1 - x, H - 1 - y)
   if (edge === 0) return ramps.gold[x === 0 || y === 0 ? 5 : 3]
   return grain('scarlet', 3, f, .24)
  },
  cone(f) {
   const {x, y, H, side} = f
   if (side === 5) return grain('iron', 1, f)
   if (side < 4) return ramps.gold[side === 1 ? 4 : 2]
   return grain('gold', y > H - 2 ? 4 : x % 2 ? 3 : 2, f, .16)
  },
  leaves(f) {
   const n = hash(f.x, f.y, f.side)
   return ramps.stalk[clamp((f.side === 4 ? 4 : 3) + (n > .7 ? 1 : n < .3 ? -2 : 0), 5)]
  },
  tag(f) {
   const {x, y, W, H, side} = f
   if (side % 2 || side > 3) return ramps.dough[(x + y) % 2 ? 2 : 3]
   if (y === 0) return ramps.scarlet[3]
   if (x === W >> 1 && y > 1 && y < H - 1) return ramps.scarlet[y % 2 ? 2 : 3]
   return ramps.dough[y === H - 1 ? 3 : 5]
  }
 },
 build({bone, box}) {
  function wheel(name, x, y, z, across, bar) {
   bone(name, x, y, z)
   for (let i = 0; i < 4; i++) box('felloe', x, y, z, 2, Math.round(across * .414), across, {pitch: i * 45})
   for (let i = 0; i < 3; i++) box('spoke', x, y, z, 3, bar, across - 4, {pitch: i * 60})
   box('brassplate', x + Math.sign(x), y, z, 3, bar + 2, bar + 2)
  }
  bone('heart', 0, 0, 0, null)
  box('plank', 0, rear.y, rear.z, 17, 2, 2)
  // The front axle turns about the hub of its right wheel when the left one is lost.
  bone('axle', -9.5, front.y, front.z)
  box('plank', 0, front.y, front.z, 17, 2, 2)
  // Leaf springs: one iron pack per side, from axle to axle under the frame.
  bone('springs', 0, 7, 0)
  for (const s of sides) {
   box('iron', s * 6.5, 6.25, -4.5, 2, 1, 10, {pitch: -8})
   box('iron', s * 6.5, 6.75, 5, 2, 1, 11, {pitch: 6})
  }
  bone('body', 0, 8, 0)
  for (const s of sides) {
   box('rod', s * 6.5, 8, 1, 2, 2, 22)
   box('rod', s * 6.5, 9.7, 15.5, 2, 2, 10, {pitch: -22})
   box('brassplate', s * 6.5, 7, 0, 3, 2, 3)
   // Bearing stand: two raked legs and a brass block for the axle.
   box('plank', s * 7, 13, -4, 1, 10, 2, {pitch: -28})
   box('plank', s * 7, 13, 1, 1, 10, 2, {pitch: 28})
   box('brassplate', s * 7, drum.y, drum.z, 2, 4, 4)
  }
  box('rail', 0, 11.5, 19.5, 17, 1, 1)
  // The hearth is an open trough, so the hatch and its knob pass between its walls on every turn of the drum.
  for (const s of sides) box('arare', s * 6.75, 10.5, -1.75, 1, 7, 17)
  box('iron', 0, 7.5, -1.75, 13, 1, 17)
  box('arare', 0, 9.5, 6.25, 13, 5, 1)
  box('firebox', 0, 10.5, -11.25, 13, 9, 2)
  box('brassplate', 0, 15.5, -12.25, 15, 1, 3)
  box('iron', 3.5, 11.5, 9.25, 5, 4, 5)
  box('iron', 3.5, 20.5, 9.5, 3, 14, 3)
  box('brassplate', 3.5, 24, 9.5, 4, 1, 4)
  bone('drum', 0, drum.y, drum.z, 'body')
  for (let i = 0; i < 4; i++) box('stave', 0, drum.y, drum.z, 8, 6, 15, {pitch: i * 45})
  for (const s of sides) for (let i = 0; i < 4; i++) box('hoop', s * 5, drum.y, drum.z, 2, 7, 16, {pitch: i * 45})
  const on = {pitch: 45, pivot: [0, drum.y, drum.z]}
  box('hatch', 0, drum.y, drum.z - 7.5, 6, 5, 1, on)
  box('brassplate', 0, drum.y - 1, drum.z - 8.25, 2, 1, 1, on)
  box('iron', 0, drum.y, drum.z, 19, 2, 2)
  box('brassplate', 9.5, drum.y - 2.5, drum.z, 1, 7, 2)
  box('rod', 11.5, drum.y - 5, drum.z, 4, 2, 2)
  bone('cap', 3.5, 27, 9.5, 'body')
  for (let i = 0; i < 4; i++) {
   const a = i * Math.PI / 2
   box('cone', 3.5 - 2.4 * Math.sin(a), 28.5, 9.5 - 2.4 * Math.cos(a), 6, 1, 4, {pitch: -28, yaw: i * 90})
  }
  box('brassplate', 3.5, 29.75, 9.5, 2, 2, 2)
  bone('tray', 0, 6, -12, 'body')
  box('basket', 0, 6, -15, 11, 2, 6)
  bone('leaves', 0, 7, -15, 'tray')
  box('leaves', 0, 7, -15, 9, 2, 4)
  box('leaves', -1, 8, -15, 5, 1, 3, {yaw: 12})
  bone('scoop', -3.5, 11.5, 19.5, 'body')
  box('rod', -3.5, 8.5, 19.5, 1, 5, 1)
  box('steamer', -3.5, 5, 19.5, 4, 3, 3)
  bone('tag', 8, 15.5, -11, 'body')
  box('tag', 8, 12.5, -11, 1, 6, 3)
  for (const s of sides) {
   wheel('wheel_front_' + side(s), s * 9.5, front.y, front.z, 2 * front.r, 1)
   wheel('wheel_rear_' + side(s), s * 9.5, rear.y, rear.z, 2 * rear.r, 1)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: 2.4, loop: true, travel: true},
   {key: 'roast', length: 3, gesture: true}, hit(.5), shutdown(2.4)
  ],
  spins: {
   front: {bones: wheels('front'), axis: 'pitch', radius: front.r, rate: {roll: -450}},
   rear: {bones: wheels('rear'), axis: 'pitch', radius: rear.r, rate: {roll: -300}},
   drum: {axis: 'pitch', rate: {idle: -150, roll: -150, roast: -600, hit: -100}}
  },
  dangles: {
   tag: {hz: 1.6, fade: .12, hang: true, limit: [18, 18, 5]},
   scoop: {hz: 1.2, fade: .14, hang: true, limit: 20}
  },
  idle(p, u, t) {
   // Once per turn the leaves slump in the drum and nudge the cart. Hot air plays with the hat all the time.
   const slump = ring(t, .7, 2.5, 4)
   ride(p, {heave: -.4 * slump, pitch: 1.6 * slump, roll: .6 * wave(u)})
   p.turn('tray', 2.5 * ring(t, .75, 3, 5))
   rattle(p, t, [[.2, .2, .4, -3], [.75, .25, 1, 6], [1, .2, .5, -4], [1.7, .25, .8, -5], [1.95, .15, .4, 3]])
  },
  roll(p, u, t) {
   // A bump runs under the front axle and reaches the rear axle one wheelbase later.
   const nose = ring(t, .35, 2, 3.5), tail = ring(t, .85, 2, 3.5)
   ride(p, {heave: .6 * nose + .7 * tail + .12 * wave(u, 0, 12), pitch: 2.6 * nose - 3 * tail, roll: 1.8 * wave(u)})
   p.turn('tray', -4 * ring(t, .4, 3, 5))
   p.move('leaves', 0, 1.1 * arc((t - .45) / .25) + .5 * arc((t - .95) / .2))
   p.turn('scoop', -7)
   rattle(p, t, [[.45, .2, .6, 5], [.95, .3, 1.7, -8], [1.25, .2, .7, 5], [1.45, .15, .3, -3], [1.95, .2, .5, 4]])
  },
  roast(p, u, t) {
   const crouch = hold(t, 0, .25, .35, .7) + hold(t, 1.9, 2.08, 2.12, 2.24)
   const shake = hold(t, .15, 1.3, 1.95, 2.12), knock = hold(t, 2.1, 2.2, 2.26, 2.4), landing = ring(t, 2.35, 2.4, 4.5)
   p.move('heart', 0, 1.2 * arc((t - 2.1) / .25))
   ride(p, {
    heave: .35 * shake * wave(t, 0, 5) - .8 * crouch - 1.2 * landing,
    pitch: 1.2 * shake * wave(t, .2, 10 / 3) - 4.5 * knock + 3 * landing,
    roll: 2.4 * shake * wave(t, 0, 5)
   })
   p.turn('tray', 2.5 * shake * wave(t, .3, 5) - 22 * knock + 7 * ring(t, 2.42, 3.5, 6))
   // The knock tips the leaves toward the lip, and the tray that snaps back throws them up and catches them.
   p.move('leaves', 0, .5 * shake * lift(t, 0, 2.5) + 4.5 * arc((t - 2.24) / .5) + .7 * arc((t - 2.74) / .16), -1.8 * hold(t, 2.12, 2.24, 2.36, 2.74))
   p.turn('leaves', -12 * arc((t - 2.24) / .5), 0, 14 * arc((t - 2.24) / .5))
   rattle(p, t, [
    [.4, .2, .5, 5], [.68, .2, .9, -7], [.94, .22, 1.3, 8], [1.2, .22, 1.7, -9], [1.46, .24, 2.1, 10], [1.74, .26, 2.6, -10],
    [2.12, .5, 6, 14], [2.62, .16, 1, -6], [2.78, .12, .4, 3]
   ])
  },
  hit(p, u, t) {
   const calm = 1 - smooth((t - .36) / .14), knock = calm * ring(t, 0, 2.5, 5)
   ride(p, {heave: -1.1 * knock, pitch: 7 * knock, roll: 7 * knock})
   p.turn('tray', -9 * calm * ring(t, .05, 3, 6))
   p.move('leaves', 0, 1.8 * arc((t - .07) / .27))
   rattle(p, t, [[.05, .27, 2.6, -12], [.32, .13, .6, 5]])
  },
  death(p, u, t) {
   // The left front wheel wobbles and topples outward. Its corner drops until the bare axle strikes the floor.
   const wobble = hold(t, 0, .1, .2, .3) * wave(t, 0, 7), strike = .64
   const down = drop((t - .3) / (strike - .3)) - .2 * arc((t - strike) / .2) - .06 * arc((t - .84) / .14)
   const calm = 1 - smooth((t - 1.9) / .5), jolt = calm * ring(t, strike, 2.6, 4)
   const angle = 7 * wobble + 112 * drop((t - .24) / .6) - 14 * arc((t - .84) / .22) - 5 * arc((t - 1.06) / .16)
   p.move('wheel_front_left', 5.5 * smooth((t - .24) / .75), toppled(abs(angle)) - front.y)
   p.turn('wheel_front_left', 0, 0, -angle)
   p.turn('axle', 0, 0, -13.6 * down)
   p.turn('wheel_front_right', 0, 0, -13.6 * down)
   ride(p, {heave: -1.2 * down - .5 * jolt, pitch: 1.2 * wobble - 6.3 * down - 2.5 * jolt, roll: 1.5 * wobble - 8 * down - 3 * jolt}, .85)
   // The drum runs free, loses its swing and comes to rest with the crank hanging down.
   p.turn('drum', -360 * (1 - (1 - unit(t / 1.9)) ** 2.2) - 9 * calm * ring(t, 1.5, 1.4, 2.5))
   p.turn('tray', -8 * drop((t - strike) / .16) + 5 * arc((t - .8) / .18))
   // The leaves slide over the lip into a heap on the floor.
   const slide = smooth((t - strike) / .5), spill = drop((t - .8) / .34)
   const [x, y, z] = p.world('tray', [0, 7, -15]), heap = [1 * slide, y + (.65 - y) * spill, z + (-22 - z) * slide]
   p.move('leaves', ...p.local('tray', heap).map((v, i) => v - [0, 7, -15][i]))
   p.level('leaves', -10 * down * (1 - spill), 0, -8 * down * (1 - spill))
   p.grow('leaves', 1 + .15 * spill, 1 - .4 * spill, 1 + .2 * spill)
   // The hat is thrown off, lands flat beside the rear wheel and rocks until it lies still.
   const stack = [3.5, 27, 9.5], fly = unit((t - strike) / .62), from = p.world('body', stack), ground = [17.5, -.15, 9]
   const hop = 1.8 * arc((t - 1.26) / .22), rock = calm * ring(t, 1.48, 3, 4)
   const spot = from.map((v, i) => v + (ground[i] - v) * (i === 1 ? drop(fly) : fly) + (i === 1 ? 5 * arc(fly) + hop + 1.1 * abs(rock) : 0))
   p.move('cap', ...p.local('body', spot).map((v, i) => v - stack[i]))
   p.level('cap', -6.3 * down * (1 - fly) + 35 * arc(fly) + 8 * rock, 0, -8 * down * (1 - fly) - 50 * arc(fly) + 12 * arc((t - 1.26) / .22) + 6 * rock)
  }
 }
}
