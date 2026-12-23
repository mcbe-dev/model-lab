import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {addStyles, tone, border, runs} from '../paint.mjs'
import {wave, death} from '../moves.mjs'
import {puffs, ease, slide, stay, windDown} from './parts.mjs'

const {sin, cos, asin, exp, PI, max, min, abs} = Math

addStyles({
 // Cable on a drum: pale strands with a dark gap. The brass ends carry spokes,
 // so the eye can follow the turn.
 copter_drum(f) {
  const {x, y, W, H, side} = f
  if (side === 0 || side === 2) return tone('brass', 1 + (x + y) % 2)
  if (x === 0 || x === W - 1) return tone('brass', 3 + y % 2)
  return tone('ruff', (x % 2 ? 1 : 3) - (side === 5 ? 1 : 0) - (y ? 1 : 0))
 },
 // Hand reel on the flank: a brass rim around a dark drum. Four of these bars
 // cross at the axle and close to an octagon.
 copter_reel(f) {
  const {x, y, H, side} = f
  if (side !== 0 && side !== 2) return tone('brass', 2 + runs(f) + (side === 4 ? 1 : 0))
  if (y === 0 || y === H - 1) return tone('brass', x === 1 ? 4 : 3)
  return tone('strap', y === 1 || y === H - 2 ? x === 1 ? 2 : 0 : 1)
 },
 // Signal flare: a waxed orange stick with a white label and a brass foot.
 copter_flare(f) {
  const {x, y, H, side} = f
  if (side === 4) return tone('fur', 5 + (x + y) % 2)
  if (side === 5 || y > H - 2) return tone('brass', 1 + (x + side) % 2)
  if (y < 1) return tone('fur', 6)
  if (y === 3 || y === 4) return tone('fur', 5 - (x ? 1 : 0))
  return tone('cloth', (x ? 2 : 3) + (y === 1 ? 1 : 0))
 },
 // Landing ski: a pale steel blade with a dark sole edge, brass rivets and an orange tip.
 copter_ski(f, part) {
  const {x, y, W, H, side} = f, along = side === 0 || side === 2 ? x : y
  const ahead = side === 2 ? x : side === 0 ? W - 1 - x : side === 4 ? H - 1 - y : 9
  if (part === 'nose' && (side === 1 || ahead < 3)) return tone('cloth', (side === 4 ? 4 : 2) - ahead % 2)
  if (side === 5) return tone('strap', along % 4 === 0 ? 1 : 2)
  if (side !== 4) return tone('strap', 2 + (along % 5 === 2 ? 2 : 0))
  if (W > 2 && x === 1 && along % 6 === 3) return tone('brass', 3)
  return tone('snow', (x === 0 || x === W - 1 ? 2 : 3) + (along % 7 === 1 ? 1 : 0))
 },
 // Boiler gauge on the back: white dial, black ticks, a red-orange needle.
 copter_gauge(f) {
  const {x, y, W, H, side} = f
  if (side !== 3) return tone('brass', 1 + runs(f) + (side === 4 ? 1 : 0))
  const edge = border(f), corner = (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
  if (edge === 0) return tone(corner ? 'strap' : 'brass', corner ? 1 : y === 0 ? 4 : 3)
  if (x === y && x < 3) return tone('cloth', x > 1 ? 1 : 3)
  return tone('fur', y === H - 2 ? 4 : 6)
 },
 // Service hatch: enamel door with brass hinges, a latch and three slots.
 copter_hatch(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (side !== 3) return tone('cloth', 2 + runs(f) + (side === 4 ? 1 : 0))
  if (x < 2 && (y === 1 || y === H - 2)) return tone('brass', x ? 3 : 4)
  if (x === W - 1 && y === Math.floor(H / 2)) return tone('brass', 4)
  if (edge === 0) return tone('cloth', y === 0 ? 4 : 1)
  if (x > 1 && y % 2) return tone('strap', x === 2 ? 1 : 0)
  return tone('cloth', 3 + (x === 2 ? 1 : 0))
 }
})

// The chain: each link is a brass ring, hung in the ring above and turned by a quarter.
const pitch = 3
function link(box, x, y, z, across) {
 const [a, b] = across ? [1, 0] : [0, 1]
 box('brass', x, y, z, across ? 3 : 1, 1, across ? 1 : 3)
 box('brass', x, y - 4, z, across ? 3 : 1, 1, across ? 1 : 3)
 for (const s of sides) box('brass', x + s * a, y - 2, z + s * b, 1, 3, 1)
}

export function model(creature) {
 const {bone, box, beam} = creature('beacon_copter', {
  story: 'A stove with a rotor on its lid flies ahead of the caravan and carries a signal lantern on a winch chain. When the snow closes in it swings the lantern in wide circles so the sleds can find the trail.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 3.3}, yaw: .62, pitch: .26, floats: true
 })
 bone('heart', 0, 34.5, 0, 'root')
 box('stove', 0, 34.5, 0, 15, 9, 14)
 box('stove', 0, 34.5, 0, 13, 13, 12)
 box('porthole', 0, 34.5, -7, 13, 11, 3)
 box('livery', 0, 42, 0, 14, 2, 13)
 box('snow', -.5, 43.25, .5, 11, 1, 10)
 box('brass', 0, 43.5, 0, 5, 2, 5)
 box('iron', 0, 46.5, 0, 3, 6, 3)
 // Winch frame under the belly
 for (const s of sides) box('iron', s * 4.5, 26.5, 0, 2, 5, 4)
 // Flanks: a hand reel for the winch on one side, flares on the other
 for (const s of sides) {
  box('livery', s * 9, 34.5, 1, 4, 9, 9)
  box('vane', s * 9, 39.5, 1, 3, 1, 7)
 }
 box('stove', -11.25, 34, 1, 1, 7, 9)
 for (const z of [-2, 1, 4]) box('copter_flare', -12.75, 35, z, 2, 9, 2)
 box('strap', -13, 33, 1, 2, 2, 10)
 // Back: a service hatch and a gauge under the tail boom
 box('livery', 0, 34.5, 7.25, 13, 9, 2)
 box('copter_hatch', -3, 32.5, 8.5, 6, 5, 1)
 box('copter_gauge', 3.5, 32.5, 8.5, 5, 5, 1)
 box('livery', 0, 38, 9.5, 5, 4, 5)
 box('stove', 0, 38, 15, 3, 3, 8)
 box('brass', 0, 38, 12.5, 4, 4, 1)
 box('vane', 0, 38, 16.5, 11, 1, 3)
 bone('rudder', 0, 38, 19.5)
 box('iron', 0, 38, 19.5, 2, 11, 1)
 box('chevron', 0, 38.5, 22.5, 1, 10, 6)
 // Hand reel, driven with the winch
 bone('reel', 12, 34.5, 1)
 for (let i = 0; i < 4; i++) box('copter_reel', 12, 34.5, 1, 2, 7, 3, {pitch: i * 45})
 box('brass', 13, 34.5, 1, 2, 3, 3)
 box('iron', 14.25, 33, 1, 1, 5, 1)
 box('livery', 15.5, 31, 1, 3, 2, 2)
 bone('drum', 0, 25.5, 0)
 for (let i = 0; i < 4; i++) box('copter_drum', 0, 25.5, 0, 7, 5, 2, {pitch: i * 45})
 // Landing skids
 for (const s of sides) {
  bone('strut_' + side(s), s * 5.5, 28.5, 0)
  for (const z of [-5, 5]) beam('iron', [s * 5.5, 28.5, z * .7], [s * 10, 20.5, z], 2, 2)
  box('livery', s * 8, 24, 0, 1, 1, 8)
  bone('runner_' + side(s), s * 10, 20.5, 0, 'strut_' + side(s))
  box('copter_ski', s * 10, 20, 1, 3, 1, 18)
  box('copter_ski:nose', s * 10, 21.4, -10.2, 2, 1, 7, {pitch: 32})
  for (const z of [-5, 5]) box('brass', s * 10, 21, z, 2, 2, 4)
 }
 // Chain and lantern
 bone('link_0', 0, 24.5, 0)
 link(box, 0, 24.5, 0, true)
 bone('link_1', 0, 24.5 - pitch, 0, 'link_0')
 link(box, 0, 24.5 - pitch, 0, false)
 bone('link_2', 0, 24.5 - 2 * pitch, 0, 'link_1')
 link(box, 0, 24.5 - 2 * pitch, 0, true)
 bone('lantern', 0, 24.5 - 3 * pitch, 0, 'link_2')
 box('brass', 0, 15.5, 0, 1, 1, 3)
 for (const s of sides) box('brass', 0, 13.5, s, 1, 3, 1)
 box('livery', 0, 11.5, 0, 5, 2, 5)
 box('iron', 0, 10, 0, 7, 1, 7)
 box('aurora', 0, 6.5, 0, 5, 6, 5)
 for (const s of sides) for (const e of sides) box('iron', s * 2.5, 6.5, e * 2.5, 1, 6, 1)
 box('iron', 0, 3, 0, 7, 1, 7)
 box('brass', 0, 2, 0, 5, 1, 5)
 // Rotor: swash plate, hub and four pitched blades
 bone('swash', 0, 46.5, 0)
 box('brass', 0, 46.5, 0, 7, 1, 7)
 bone('rotor', 0, 50, 0)
 box('brass', 0, 50, 0, 5, 3, 5)
 box('livery', 0, 52, 0, 3, 1, 3)
 for (const s of sides) box('iron', s * 2.5, 48.25, s * .5, 1, 3, 1)
 const twist = 10, cone = 3
 ;[[1, 0], [0, -1], [-1, 0], [0, 1]].forEach(([x, z], i) => {
  bone('blade_' + i, x * 2.5, 50, z * 2.5, 'rotor')
  const turn = x ? {pitch: x * twist, roll: x * cone} : {roll: z * twist, pitch: -z * cone}
  const slab = (paint, at, length, h, wide) => box(paint, x * at, 50, z * at, x ? length : wide, h, x ? wide : length, {...turn, pivot: [x * 2.5, 50, z * 2.5]})
  slab('brass', 4, 4, 2, 3)
  slab('livery', 9.5, 7, 1, 4)
  slab('vane', 18, 10, 1, 4)
  slab('livery', 24, 2, 1, 3)
 })
 // Effects: steam from the mast, sparks at the hub, snow under lantern and skids
 puffs(bone, box, 'steam', 0, 44.5, 2, 'steam', [3, 2, 1])
 puffs(bone, box, 'spark_hub', 2, 49, -2, 'lamp', [2, 1])
 bone('spray_lamp_0', 0, 2, -3, 'lantern')
 box('snow', 0, 2, -3, 2, 2, 2)
 for (const s of sides) for (const [end, z] of [['nose', -8], ['tail', 8]]) {
  bone('spray_' + end + '_' + side(s) + '_0', s * 10, 21, z, 'runner_' + side(s))
  box('snow', s * 10, 21, z, 2, 2, 2)
 }
}

// The chain is posed in the frame of the ground: `at(i)` gives pitch and roll of
// link i and, last, of the lantern. Each bone only turns by what it adds.
const chain = ['link_0', 'link_1', 'link_2', 'lantern']
function hang(p, [pitch, roll], at) {
 chain.forEach((name, i) => {
  const [a, b] = at(i)
  p.turn(name, a - pitch, 0, b - roll)
  ;[pitch, roll] = [a, b]
 })
}
// Blades rise with the load and hang when the rotor stands still.
const cuffs = [[1, 0], [0, -1], [-1, 0], [0, 1]]
const flap = (p, i, up) => p.turn('blade_' + i, -cuffs[i][1] * up, 0, cuffs[i][0] * up)
const cone = (p, up) => cuffs.forEach((_, i) => flap(p, i, up))
// The rudder leans against a turn of the body, in step with its rate.
const steer = (p, yaw, t, gain = 1) => p.turn('rudder', 0, max(-32, min(32, -gain * (yaw(t + .12) - yaw(t - .12)))))
// One knock that swings out and dies away.
const ring = (t, rate, fade) => t < 0 ? 0 : exp(-t / fade) * sin(2 * PI * rate * t)

// Landing gear seen from the front. A leg hangs from its hip on the body and ends
// at the ankle on its runner. `leg` is its length, `slope` its angle to the floor.
const hip = [5.5, -6], reach = [4.5, -8], leg = Math.hypot(...reach), slope = asin(-reach[1] / leg), sole = 1
const deg = 180 / PI
const swing = ([x, y], roll) => [x * cos(roll / deg) - y * sin(roll / deg), x * sin(roll / deg) + y * cos(roll / deg)]
function gear(roll, dip) {
 const splay = (slope - asin((-reach[1] - dip) / leg)) * deg
 const [hx, hy] = swing([-hip[0], hip[1]], roll), [ax, ay] = swing([-reach[0], reach[1]], roll - splay)
 const far = swing(hip, roll)[1]
 return {splay, x: hx + ax, height: sole - hy - ay, fold: (slope - asin(max(0, min(1, (far - hy - ay) / leg)))) * deg - roll}
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true, spins: true}, {key: 'fly', length: 2, loop: true, travel: true, spins: true},
  {key: 'signal', length: 6.4, gesture: true}, {key: 'hit', length: 1.2}, death(4)
 ],
 idle(p, u, t) {
  const roll = 1.6 * wave(u), pitch = 1.2 * wave(u, .3), yaw = t => 4 * wave(t / 4, .12)
  p.move('heart', wave(u), .8 + .9 * wave(u, .25), -.6 * wave(u, .3))
  p.turn('heart', pitch, yaw(t), roll)
  p.turn('rotor', 0, 2160 * u)
  p.turn('swash', 3 * wave(u, .22), 0, 4 * wave(u, -.08))
  steer(p, yaw, t, 9)
  hang(p, [pitch, roll], i => [(2.4 + .5 * i) * wave(u, .36 + .035 * i), (3.2 + .7 * i) * wave(u, .07 + .035 * i)])
 },
 fly(p, u, t) {
  const roll = 2 * wave(u), pitch = -11 + .8 * wave(u, .2), yaw = t => 2.4 * wave(t / 2, .2)
  p.move('heart', .8 * wave(u, .1), 2 + .6 * wave(u, .1))
  p.turn('heart', pitch, yaw(t), roll)
  p.turn('rotor', 0, 1440 * u)
  p.turn('swash', -7, 0, 3 * wave(u, -.1))
  cone(p, 1.5)
  steer(p, yaw, t, 9)
  hang(p, [pitch, roll], i => [-19 - 3 * i + (1.6 + .5 * i) * wave(u, .3 + .06 * i), (2.4 + 1 * i) * wave(u, .12 + .06 * i)])
 },
 // The body pumps the swing up from side to side, bends it into a wide circle and
 // lets it die down. It always leans and drifts against the lantern.
 signal(p, u, t) {
  const beat = 1.15, wide = 38, turn = t => 2 * PI * (t - .35) / beat
  const across = t => slide(t, .1, 2.6) * (1 - slide(t, 4.6, 6.1)) * sin(turn(t))
  const along = t => slide(t, 1.9, 3.1) * (1 - slide(t, 4.3, 5.8)) * cos(turn(t))
  const climb = stay(t, .1, 1.5, 4.9, 6.3), pay = stay(t, .3, 1.2, 4.9, 5.9)
  const x = across(t + .1), z = along(t + .1), pitch = 7.5 * z, roll = 7.5 * x
  const yaw = t => 14 * stay(t, .6, 2.4, 4, 6)
  p.move('heart', -3.4 * x, 4.5 * climb, 3.4 * z)
  p.turn('heart', pitch, 0, roll)
  p.turn('root', 0, yaw(t))
  p.turn('rotor', 0, 3600 * u)
  p.turn('swash', 6 * along(t + .2), 0, 6 * across(t + .2))
  cone(p, 2.5 * climb)
  steer(p, yaw, t, 7)
  p.move('link_0', 0, -2 * pay)
  p.turn('drum', 45 * pay)
  p.turn('reel', 360 * pay)
  hang(p, [pitch, roll], i => {
   const past = t - .032 * i, size = wide * (1 + .04 * i)
   return [size * along(past), size * across(past)]
  })
 },
 hit(p, u, t) {
  const calm = 1 - slide(t, .75, 1.2), shove = t / .13 * exp(1 - t / .13) * calm
  const pitch = 9 * shove, roll = 10 * shove
  p.move('heart', -1.5 * shove, -1.2 * shove, 3 * shove)
  p.turn('heart', pitch, 0, roll)
  p.turn('rotor', 0, 630 * u)
  p.turn('swash', -5 * shove, 0, -5 * shove)
  cuffs.forEach((_, i) => flap(p, i, 4 * calm * ring(t - .03 * i, 2.6, .2)))
  p.turn('rudder', 0, -20 * calm * ring(t - .04, 1.9, .28))
  hang(p, [pitch, roll], i => {
   const late = t - .04 * i, whip = calm * ease(late / .2 + .2) * ring(late, 1.35, .34) * (1 + .22 * i)
   return [24 * whip, -20 * whip]
  })
  for (const i of [0, 1]) p.grow('spark_hub_' + i, t < .16 ? 1 : 0)
 },
 // The rotor fails and the machine sinks in a slow turn. The lantern meets the
 // snow first and tips over, the skids take the load, then one strut gives way.
 death(p, u, t) {
  const start = .3, touch = 1.6, give = 1.95, down = 2.4, fall = 19.5, power = 1.6, limit = -10
  const air = max(0, min(1, (t - start) / (touch - start))), after = max(0, t - touch)
  const speed = fall * power / (touch - start), rate = 2
  const dip = .5 * (1 - exp(-6 * after)) + speed / (2 * PI * rate) * exp(-5.5 * after) * sin(2 * PI * rate * after)
  const lean = t < down ? limit * max(0, (t - give) / (down - give)) ** 2.2 : limit + 2.2 * ring(t - down, 1.9, .24)
  const wobble = stay(t, .05, .4, .9, touch), roll = lean - 5 * wobble * cos(4 * (t - .4)), pitch = 5 * stay(t, .1, .6, .8, touch)
  const {splay, x, height, fold} = gear(lean, dip)
  const high = t < touch ? 34.5 - fall * air ** power : height
  const back = 6 * slide(t, .25, 1.7), yaw = t => 64 * slide(t, .15, 1.75)
  p.turn('root', 0, yaw(t))
  p.move('heart', t < touch ? 0 : -10 + (gear(0, dip).x + 10) - x, high - 34.5, back)
  p.turn('heart', pitch, 0, roll)
  // Rotor: it runs down, coasts into its stop and one blade gives in on landing.
  p.turn('rotor', 0, 765 * windDown(t, 2.7) + 5 * ring(t - 2.6, 1.1, .3) * slide(t, 2.6, 2.8))
  const slack = slide(t, .6, 2.5), snap = max(0, t - touch - .02)
  cuffs.forEach((_, i) => flap(p, i, i
   ? -6 * slack + 5 * ring(t - touch, 2.2, .2) * -1 + 2 * -ring(t - down, 2.4, .2)
   : -6 * slack - 17 * (1 - exp(-6 * snap) * cos(9 * snap)) - 3 * ring(t - down, 2.2, .25)))
  p.turn('swash', 6 * slide(t, .1, .5), 0, -7 * slide(t, 1.6, 1.8))
  steer(p, yaw, t, 1.6)
  p.turn('rudder', 0, 18 * slide(t, 1.5, 2.1) - 12 * ring(t - down, 1.4, .3))
  // Skids: the runners stay flat on the snow while the struts give.
  if (t >= touch) {
   p.turn('strut_right', 0, 0, -splay)
   p.turn('runner_right', 0, 0, splay - lean)
   p.turn('strut_left', 0, 0, fold)
   p.turn('runner_left', 0, 0, -fold - lean)
  } else for (const s of sides) p.turn('runner_' + side(s), 0, 0, -roll * slide(t, 1.3, touch))
  lay(p, t, high, pitch, roll)
  const on = (name, a, b) => p.grow(name, t >= a && t < b ? 1 : 0)
  for (const i of [0, 1, 2]) on('steam_' + i, .05, 3.2)
  for (const i of [0, 1]) on('spark_hub_' + i, .05, .55)
  on('spray_lamp_0', .6, 1.3)
  for (const s of sides) for (const end of ['nose', 'tail']) {
   const name = 'spray_' + end + '_' + side(s) + '_0'
   p.grow(name, t >= touch - .05 && t < touch + .35 || s > 0 && t >= down - .1 && t < down + .3 ? 1 : 0)
  }
  return slide(t, touch, touch + .15)
 }
}

// The lantern swings free until its foot meets the snow. From then on the winch
// sinks, the chain goes slack link by link and the lantern tips over its foot.
const ends = [62, 98]
function lay(p, t, high, pitch, roll) {
 const winch = high - 10 * cos(roll / deg) * cos(pitch / deg)
 const free = i => 17 * slide(t, .2 + .03 * i, .75 + .03 * i)
 const stand = tilt => { const a = tilt / deg; return max(14 * cos(a) + 2.5 * sin(a), 13 * cos(a) + 3.5 * sin(a), 5 * cos(a) + 3.5 * sin(a)) }
 const loose = 23.2, rest = 2.4, q = max(0, min(1, (loose - winch) / (loose - rest)))
 const angles = [0, 1].map(i => free(i) + (ends[i] - free(i)) * q)
 angles.push(free(2) + (108 - free(2)) * q)
 const handle = winch - 3 * angles.reduce((sum, a) => sum + cos(a / deg), 0)
 let tilt = free(3)
 if (q > 0 && handle < stand(tilt)) {
  let [a, b] = [10, 90]
  for (let i = 0; i < 24; i++) stand((a + b) / 2) > handle ? a = (a + b) / 2 : b = (a + b) / 2
  tilt = max(tilt, (a + b) / 2)
 }
 angles.push(tilt)
 hang(p, [pitch, roll], i => [angles[i], 0])
}
