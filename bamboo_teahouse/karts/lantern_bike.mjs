import {sides} from '../kit.mjs'
import {ramps, grain, rim} from '../pigments.mjs'
import {wheel, axleCase} from './parts.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, unit, smooth, hold, arc, bounce} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {rotate} from '../rig.mjs'

const {sin, cos, tan, asin, abs, max, hypot, PI, tanh} = Math
const radians = degrees => degrees * PI / 180
// Wheels, the swing arm joint and the raked fork; `up` is a point on the fork line, counted from the axle.
const r = 6.5, nose = -14.5, stern = 11.5, rake = 18, arm = [6.5, 3.5]
const up = t => [r + t * cos(radians(rake)), nose + t * sin(radians(rake))]

// How far the fork may sink in a clip: the stops leave room for what a curve adds on top of an action.
const stop = 1.3
// The springs: the fork sinks by `travel` over the front wheel and the frame by `squat` over the rear one, while both
// wheels stay where they are. Negative values let the wheels droop.
function ride(p, travel, squat) {
 const dip = travel > 0 ? stop * tanh(travel / stop) : travel
 const tilt = (squat - dip) / (stern - nose)
 p.turn('body', asin(tilt) * 180 / PI)
 p.move('body', 0, stern * tilt - squat)
 p.move('slider', 0, dip, dip * tan(radians(rake)))
 p.turn('swingarm', -asin(squat / (stern - arm[1])) * 180 / PI)
}
// Tips the whole bike over one axle, so that wheel keeps its place on the floor. Positive lifts the front.
function tipOver(p, axle, pitch) {
 const a = radians(pitch)
 p.turn('heart', pitch)
 p.move('heart', 0, r * (1 - cos(a)) + axle * sin(a), axle * (1 - cos(a)) - r * sin(a))
}
// Swings the tail around the front wheel.
function wag(p, yaw) {
 const a = radians(yaw)
 p.turn('heart', 0, yaw)
 p.move('heart', -nose * sin(a), 0, nose * (1 - cos(a)))
}
// The engine shakes the exhaust, five beats a second.
const shiver = (p, t, amount) => p.turn('pipe', .5 * amount * wave(t, 0, 5), 0, .8 * amount * wave(t, .25, 5))

// Corners of the lantern around its middle, which hangs 6.9 under the hook. They tell how high it lies on the floor.
// `lying` is the roll at which peg and handlebar both rest on the floor, `torn` where the cord snaps.
const hook = 6.9, lying = 80, torn = [24, -21]
const shell = [[4, 1.7], [1.7, 4]].flatMap(([a, b]) => sides.flatMap(i => sides.flatMap(k => [-2.6, 2.6].map(y => [i * a, y, k * b]))))
 .concat(sides.flatMap(i => sides.flatMap(k => [-4.6, 4.6].map(y => [i * 2, y, k * 2]))), [[0, -6.6, 0], [0, 7.2, 0]])
// The torn-off lantern: its middle stands over `x`, `z`, `lift` above the floor, turned in the world.
function tumble(p, [x, z], lift, pitch, roll) {
 const turn = v => rotate(v, [radians(pitch), 0, radians(roll)]), y = lift + max(...shell.map(v => -turn(v)[1]))
 const at = p.local('fork', turn([0, hook, 0]).map((v, i) => v + [x, y, z][i]))
 p.move('lantern', at[0], at[1] - 27.4, at[2] + 21)
 p.level('lantern', pitch, 0, roll)
}

// The bike leans as one chassis around its ground line. On it rides the sprung body: frame, stove, tank and food box.
// The fork hangs on the frame and steers; its brass sliders and the swing arm keep the wheels on the floor.
export default {
 id: 'lantern_bike',
 story: 'A bamboo-framed motorbike with a paper lantern for a headlamp and a charcoal stove for an engine. Night-market couriers race it down the alleys with the lantern swinging and the tail booster folded away in the food box.',
 role: 'Kart', health: 24, collision: {width: .8, height: 1.1}, seat: [0, .75, .25],
 front: {z: -nose, r, w: 3}, rear: {z: stern, r, w: 3}, wheelTurns: [1, 1], bike: true,
 coats: {
  // A culm: lit along the top, a shadow below, and a dark node with a pale lip every six texels.
  culm(f) {
   const {x, y, W, H, side} = f, long = W > H, along = long ? x : y, across = long ? y : x, wide = long ? H : W
   if (W < 3 && H < 3) return ramps.bamboo[side === 4 ? 5 : 3]
   if (along % 6 === 3) return ramps.bamboo[0]
   if (along % 6 === 4) return ramps.bamboo[6]
   return grain('bamboo', side === 5 ? 2 : side === 4 ? 5 : across === 0 ? 5 : across === wide - 1 ? 3 : 4, f, .2)
  },
  // Red cord wound around a joint.
  lash: ({x, y, W, H, side}) => ramps.scarlet[(side > 3 ? y : W > H ? x : y) % 2 ? 1 : side === 5 ? 3 : 4 + (x + y + side) % 2],
  // Red lacquer with a gloss below the upper edge and a gold line above the lower one.
  gloss(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return grain('scarlet', 1, f)
   if (side === 4) return x === 0 || y === H - 1 ? ramps.scarlet[5] : grain('scarlet', 4, f, .2)
   if (H > 3 && y === H - 2) return ramps.gold[x % 5 === 2 ? 5 : 3]
   if (H > 3 && y === H - 1) return ramps.scarlet[1]
   if (y === 0 || y === 1 && x > 0 && x < W * .6) return ramps.scarlet[5]
   return grain('scarlet', y < H / 2 ? 3 : 2, f, .2)
  },
  // Paper over bamboo hoops: bright bands that burn white in the middle of the lantern, darker ribs between them.
  ribs(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return ramps.lamp[(x + y) % 3 ? 1 : 0]
   const far = abs(y + .5 - H / 2), rib = Math.round(far) % 2, middle = abs(x + .5 - W / 2) < 1
   if (rib) return ramps.lamp[middle && far < 2 ? 3 : 1]
   return far < 1 ? middle ? ramps.ember[2] : ramps.ember[0] : ramps.lamp[middle ? 4 : 3]
  },
  hoop: f => f.side > 3 ? rim(f) ? grain('ink', 2, f) : ramps.gold[4] : ramps.ink[f.x ? 2 : 4],
  // The stove: a brass lip, hobnails and a sooty foot.
  stove(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('iron', side === 4 ? 2 : 1, f)
   if (y === 0) return ramps.gold[x === 0 ? 5 : 4]
   if (y === 1) return ramps.iron[0]
   if (y === H - 1) return ramps.gold[2]
   if (x === W >> 1 && y % 2 === 0) return ramps.iron[4]
   return grain('iron', x === 0 ? 3 : 2, f, .2)
  },
  // Fire window on the outer face of a side plate.
  hearth(f) {
   const {x, y, W, H, side} = f
   if (side % 2 || side > 3) return grain('gold', 2, f)
   if (rim(f) === 0) return ramps.gold[y === 0 || x === 0 ? 5 : 2]
   const d = hypot(x + .5 - W / 2, y + .5 - H * .6)
   return d < .8 ? ramps.ember[3] : d < 1.6 ? ramps.ember[1] : ramps.lamp[y < H / 2 ? 2 : 4]
  },
  // Fired copper for the cooling fins and the exhaust, bright along the edges.
  copper(f) {
   const {x, y, W, H, side} = f, long = W > H ? x : y
   if (side === 5) return grain('bay', 2, f)
   if (H < 2) return ramps.bay[(x + side) % 3 ? 5 : 4]
   if (W > 5 && H < 4 && long % 4 === 3) return ramps.bay[2]
   return y === 0 ? ramps.bay[5] : grain('bay', side === 4 ? 4 : 3, f, .24)
  },
  // Eight gold spokes over a dark well, inside the scarlet hoop of the tire.
  spokes({x, y, W, H, side}) {
   if (side % 2 || side > 3) return ramps.iron[(x + y) % 3 ? 1 : 2]
   const X = abs(x + .5 - W / 2), Y = abs(y + .5 - H / 2), lit = x + y < W
   if (rim({x, y, W, H}) === 0) return ramps.scarlet[lit ? 3 : 1]
   if (X < 1 || Y < 1) return ramps.gold[lit ? 4 : 2]
   if (X === Y) return ramps.gold[lit ? 3 : 1]
   return ramps.ink[(x + y) % 3 ? 0 : 1]
  },
  // Food box: woven splints in a bamboo frame.
  hamper(f) {
   const {x, y, side} = f, edge = rim(f)
   if (side === 5) return grain('bamboo', 1, f)
   if (edge === 0) return ramps.bamboo[x === 0 || y === 0 ? 6 : 3]
   return (Math.floor(x / 2) + y) % 2 ? grain('bamboo', 4, f, .15) : ramps.bamboo[1 + (x + y) % 2]
  },
  // Its door: red lacquer in a gold frame, with a warm window as the tail lamp.
  door(f) {
   const {x, y, W, H, side} = f
   if (side !== 1 && side !== 3) return ramps.gold[side === 4 ? 4 : 2]
   if (rim(f) === 0) return ramps.gold[x === 0 || y === 0 ? 5 : 3]
   if (side === 3 && abs(x + .5 - W / 2) < 1 && abs(y + .5 - H / 2) < 1) return ramps.ember[y < H / 2 ? 2 : 0]
   return grain('scarlet', 3, f, .3, 1)
  },
  horn(f) {
   const {side} = f
   if (side === 3) return rim(f) === 0 ? ramps.gold[5] : ramps.ink[rim(f) === 1 ? 1 : 0]
   return grain('gold', side === 5 ? 2 : side === 4 ? 5 : 3 + (f.y === 0 ? 1 : 0), f, .2)
  }
 },
 build({bone, box, drum}) {
  bone('heart', 0, 0, 0, null)
  bone('chassis', 0, 0, 0)
  bone('body', 0, 8, 0, 'chassis')
  // Bamboo frame: a spine, a cradle around the stove, seat tubes and stays, lashed at the joints.
  box('iron', 0, ...up(13.2), 3, 4, 3, {pitch: rake})
  box('culm', 0, 13.6, -2.4, 2, 2, 15, {pitch: 9})
  for (const s of sides) {
   box('culm', s * 2.5, 3.7, -.5, 2, 2, 11, {pitch: -2})
   box('culm', s * 3, 8.8, 4.6, 2, 11, 2, {pitch: 4})
   box('culm', s * 3, 13, 9.7, 1, 2, 11, {pitch: -20})
   box('lash', s * 3, 4.2, 4.3, 3, 3, 3, {pitch: 4})
   box('grip', s * 6, 4.6, 3, 4, 1, 2)
  }
  box('culm', 0, 9, -5.9, 2, 13, 2, {pitch: 4})
  box('culm', 0, 3.6, -5, 7, 2, 2)
  box('lash', 0, 14, -6.2, 3, 3, 2, {pitch: 9})
  // Charcoal stove with a window on each side and a stack of brass cooling fins.
  drum('stove', 0, 7, -.5, 8, 6)
  for (const s of sides) box('hearth', s * 4, 7, -.5, 1, 4, 4)
  box('iron', 0, 11.5, -.5, 3, 4, 3)
  for (const i of [0, 1]) for (const yaw of [0, 45]) box('copper', 0, 11 + 1.9 * i, -.5, 6, 1, 6, {yaw})
  // Teardrop tank around the launcher, with the bonnet as its top.
  for (const s of sides) box('gloss', s * 2.8, 17, -5.2, 1, 5, 6, {yaw: -6 * s})
  box('gloss', 0, 17, -7.9, 5, 5, 1)
  box('gloss', 0, 17, -2.6, 5, 5, 1)
  box('iron', 0, 14.8, -5.5, 5, 1, 6)
  box('gloss', 0, 16.2, -.6, 5, 4, 6, {pitch: 34})
  bone('bonnet', 0, 19.5, -7.8, 'body')
  box('gloss', 0, 19.8, -5, 6, 1, 6, {pitch: 7})
  box('gloss', 0, 20.6, -5, 4, 1, 4, {pitch: 7})
  box('brassplate', 0, 21.5, -5, 2, 1, 2, {pitch: 7})
  bone('launcher', 0, 15.5, -5.4, 'body')
  box('brassplate', 0, 17.3, -5.4, 3, 4, 3)
  box('iron', 0, 19, -5.4, 1, 1, 1)
  box('cushion', 0, 14.5, 3.8, 5, 2, 8)
  box('cushion', 0, 15.5, 7.2, 5, 2, 3, {pitch: -20})
  // The food box on the rack hides the booster, the nitro core and two folding fins.
  bone('tail', 0, 15, 12.5, 'body')
  box('iron', 0, 15, 13, 5, 1, 7)
  for (const s of sides) box('hamper', s * 3, 17.5, 13, 1, 6, 8)
  box('hamper', 0, 17.5, 9.5, 5, 6, 1)
  box('gloss', 0, 20.8, 13, 8, 1, 9)
  for (const s of sides) box('culm', s * 2.5, 22.5, 13, 1, 3, 1)
  box('culm', 0, 24, 13, 7, 1, 2)
  bone('hatch', 0, 20, 17, 'body')
  box('door', 0, 17.7, 16.8, 5, 5, 1)
  bone('booster', 0, 17.5, 12.8, 'body')
  box('iron', 0, 17.5, 12.8, 5, 4, 5)
  bone('nitro', 0, 17.5, 12.8, 'booster')
  box('brassplate', 0, 17.5, 12.8, 3, 3, 4)
  box('nozzle', 0, 17.5, 15.8, 3, 4, 1)
  for (const s of sides) {
   bone('fin_' + side(s), s, 17.5, 12.8, 'nitro')
   box('enamel', s, 17.5, 12.8, 1, 3, 4)
  }
  // Exhaust: an iron header, a bamboo silencer and a flared brass horn.
  bone('pipe', 5.5, 7, 4, 'body')
  box('copper', 4.6, 5.8, 3.4, 2, 2, 5, {yaw: 14})
  box('copper', 5.3, 7, 10.8, 2, 2, 12, {pitch: -12})
  box('brassplate', 5.3, 8.2, 16.4, 3, 3, 1, {pitch: -12})
  box('horn', 5.3, 8.5, 17.8, 4, 4, 2, {pitch: -12})
  bone('exhaust_mount', 5.3, 8.9, 19, 'body')
  bone('whistle', -4.6, 12, 5.6, 'body')
  box('brassplate', -4.6, 12, 5.6, 2, 3, 2)
  box('iron', -4.6, 14, 5.6, 1, 1, 1)
  // Swing arm with the rear wheel and its fender.
  bone('swingarm', 0, ...arm, 'body')
  for (const s of sides) box('culm', s * 3, 6.5, 7.8, 2, 2, 10)
  for (const [a, long] of [[-58, 4], [50, 4], [76, 5]]) {
   box('gloss', 0, r + 7.8 * cos(radians(a)), stern + 7.8 * sin(radians(a)), 4, 1, long, {pitch: a})
  }
  axleCase(bone, box, 'swingarm', [0, r, stern], [9, 2, 2])
  wheel(bone, box, 'wheel_rear', 'swingarm', 0, r, stern, 2 * r, 3, 0, 'scarlet')
  // Fork: upper tubes with clamps, bars and the lantern bracket.
  bone('fork', 0, 17, -10.8, 'body')
  for (const s of sides) box('culm', s * 3.3, ...up(10.2), 2, 11, 2, {pitch: rake})
  box('gloss', 0, ...up(11.2), 9, 2, 3, {pitch: rake})
  box('brassplate', 0, ...up(16.2), 9, 1, 2, {pitch: rake})
  for (const s of sides) {
   box('brassplate', s * 4.5, 22.2, -8.8, 7, 1, 1, {yaw: -14 * s, roll: -6 * s})
   box('grip', s * 8.8, 22.6, -7.8, 4, 2, 2, {yaw: -14 * s, roll: -6 * s})
  }
  box('culm', 0, 23, -11, 2, 6, 2, {pitch: -24})
  box('culm', 0, 26.6, -13.8, 2, 5, 2, {pitch: -52})
  box('culm', 0, 28.2, -17.4, 1, 1, 6, {pitch: 2})
  box('culm', 0, 27.7, -21, 1, 1, 4, {pitch: -28})
  bone('lantern', 0, 27.4, -21, 'fork')
  box('cord', 0, 26, -21, 1, 3, 1)
  box('hoop', 0, 24.5, -21, 4, 1, 4)
  drum('ribs', 0, 20.5, -21, 8, 5)
  drum('ribs', 0, 20.5, -21, 6, 7)
  box('hoop', 0, 16.5, -21, 4, 1, 4)
  box('tassel', 0, 15, -21, 1, 2, 1)
  // Brass sliders with the front wheel and its fender.
  bone('slider', 0, r, nose, 'fork')
  for (const s of sides) {
   box('brassplate', s * 3.3, ...up(3.6), 1, 9, 1, {pitch: rake})
   box('brassplate', s * 3.7, r, nose, 1, 2, 2, {pitch: rake})
  }
  box('iron', 0, r, nose, 7, 1, 1)
  for (const [a, long] of [[-32, 5], [5, 5], [37, 4]]) {
   box('gloss', 0, r + 7.8 * cos(radians(a)), nose + 7.8 * sin(radians(a)), 4, 1, long, {pitch: a})
  }
  wheel(bone, box, 'wheel_front', 'slider', 0, r, nose, 2 * r, 3, 0, 'scarlet')
 },
 moves({shared, steer, drift, deploy, lean, rollAbout, pump, ease, rears}) {
  // One corner of the road: the bike settles into its springs and works a little against the lean.
  const curve = (p, u, s) => {
   steer(p, s * (1 + .06 * wave(u)))
   ride(p, .3 + .1 * wave(u, .2), .25 + .1 * wave(u, .3))
  }
  const slide = (p, u, s) => {
   drift(p, u, s)
   p.turn('fork', 0, 2 * wave(u, 0, 5) + 1.5 * s * wave(u, .1))
   p.turn('chassis', 0, 0, 1.2 * wave(u, .3, 2))
   ride(p, .2 + .12 * wave(u, 0, 5), .4 + .1 * wave(u, .3, 5))
  }
  const charge = (p, t, amount) => {
   shiver(p, t, amount)
   const glow = 1 + .02 * amount * (1 + wave(t, 0, amount))
   p.grow('lantern', glow)
  }
  return {
   // The lantern hangs on its cord. It has more room ahead than toward the fender behind it.
   dangles: {lantern: {hz: 1.1, fade: .17, hang: true, limit: [26, 9, 20], launch: {hz: 1.8, hang: false}, death: {hang: false, limit: .01}}},
   idle(p, u, t) {
    shiver(p, t, 1)
    p.move('whistle', 0, .5 * bounce(u, .3, .06) + .3 * bounce(u, .44, .05))
    p.turn('lantern', 2.5 * wave(u, .15), 0, 4 * wave(u))
   },
   drive(p, u, t) {
    p.turn('pipe', .6 * wave(u, 0, 3), 0, .9 * wave(u, .25, 3))
    p.turn('lantern', -4 + 2.5 * wave(u), 0, 5 * wave(u, .25))
   },
   reverse(p, u, t) {
    p.turn('pipe', .5 * wave(u, 0, 5), 0, .8 * wave(u, .25, 5))
    p.turn('lantern', 4 + 2 * wave(u), 0, 3 * wave(u, .25))
   },
   steer_left: (p, u) => curve(p, u, 1),
   steer_right: (p, u) => curve(p, u, -1),
   drift_left: (p, u) => slide(p, u, 1),
   drift_right: (p, u) => slide(p, u, -1),
   // The longer the drift, the wilder the exhaust shakes and the brighter the lantern swells.
   spark_1: (p, u, t) => charge(p, t, 2),
   spark_2: (p, u, t) => charge(p, t, 4),
   // Three throttle blips twist the bike on its springs and pop the valve. Then the front brake holds, the fork
   // sinks and the rear wheel burns loose, wagging the tail.
   rev(p, u, t) {
    const blip = pump(u, .05, .13) + pump(u, .22, .13) + pump(u, .39, .16), burn = hold(u, .56, .66, .88, .98)
    shiver(p, t, 1.5 * blip + 2 * burn)
    p.turn('chassis', 0, 0, 2.6 * blip - 1.2 * (ring(t, .43, 4, 9) + ring(t, .84, 4, 9) + ring(t, 1.32, 4, 9)))
    ride(p, -.3 * blip + 1.2 * burn, .8 * blip - .3 * burn + .7 * ring(t, 2.12, 3.4, 8) * (1 - smooth((u - .92) / .08)))
    p.move('whistle', 0, .9 * blip + .5 * burn)
    wag(p, 5 * burn * wave(u, .56, 5))
    for (const name of rears) p.turn(name, -720 * smooth((u - .6) / .38))
   },
   // The booster slides out while the rear squats, then the bike lunges. When the flame dies the fork dips.
   boost(p, u, t) {
    const load = hold(u, .04, .2, .24, .44), fire = hold(u, .22, .34, .68, .86), stop = ring(t, 1.18, 2.4, 6) * (1 - smooth((u - .9) / .1))
    deploy(p, hold(u, 0, .16, .82, 1), hold(u, .09, .22, .74, .9))
    ride(p, -.5 * load - .3 * fire + 1.5 * stop, 1.4 * load + .8 * fire + .08 * fire * wave(t, 0, 5) - .5 * stop)
    p.move('heart', 0, 0, 1.2 * load - 3 * fire)
    shiver(p, t, 2.5 * fire)
   },
   // Two stages: the booster pushes, the bike squats again, then the core slides out, spreads its fins and kicks harder.
   nitro(p, u, t) {
    const first = hold(u, .03, .1, .12, .19), second = hold(u, .15, .215, .235, .31)
    const small = hold(u, .11, .16, .7, .84), fire = hold(u, .22, .29, .72, .86), stage = hold(u, .14, .215, .77, .87)
    const stop = ring(t, 2.42, 2.2, 5) * (1 - smooth((u - .93) / .07)), buzz = fire * wave(t, 0, 5)
    deploy(p, hold(u, 0, .085, .91, 1), hold(u, .045, .11, .86, .95))
    p.move('nitro', 0, 0, 5 * stage)
    for (const s of sides) {
     p.move('fin_' + side(s), s * 2 * stage, 0, 0)
     p.turn('fin_' + side(s), 0, s * (60 * stage + 4 * buzz))
    }
    ride(p, -.4 * first - .5 * second - .2 * small - .3 * fire + 1.6 * stop, 1.1 * first + .9 * second + .4 * small + .6 * fire + .1 * buzz - .6 * stop)
    p.move('heart', 0, 0, .8 * first + second - 1.6 * small - 2.6 * fire)
    shiver(p, t, 1.5 * small + 2 * fire)
   },
   // The springs load, throw the bike off and hang loose in the air. The rear wheel touches first, then the fork slaps down.
   ramp_jump(p, u, t) {
    const load = hold(u, 0, .1, .11, .17), loose = hold(u, .14, .22, .6, .65), air = (u - .14) / .48
    const rise = hold(u, .14, .38, .5, .76), rear = ring(t, .86, 2.4, 6), front = ring(t, 1, 2.6, 7), rest = 1 - smooth((u - .88) / .12)
    ride(p, 1.6 * load - 1.5 * loose + 2.2 * front * rest, 1.4 * load - 1.4 * loose + 1.9 * rear * rest)
    p.move('heart', 0, 13 * arc(air))
    tipOver(p, stern, 9 * rise)
    p.turn('fork', 0, 5 * wave(u, .2, 3) * loose + 5 * front * rest)
   },
   // Banana: a flick, two whole turns that slow down, then the bike rocks back upright.
   spin(p, u, t) {
    const tilt = hold(u, .02, .16, .6, .84), stop = ring(t, 1.28, 2.6, 6) * (1 - smooth((u - .9) / .1))
    p.turn('heart', 0, 720 * ease(unit(u / .86) ** 1.35))
    lean(p, 3 * tilt - 5 * stop)
    p.turn('fork', 0, -20 * tilt + 10 * stop)
    ride(p, .7 * tilt + .8 * stop, .7 * tilt - .5 * stop)
   },
   // Oil: the tail steps out around the front wheel, which keeps pointing down the road, and the bike falls into each swing late.
   slip(p, u, t) {
    const fade = smooth(u / .09) * (1 - unit(u)) ** 1.2, swing = wave(u, 0, 2.5) * fade, late = wave(u, .16, 2.5) * fade
    wag(p, 24 * swing)
    p.turn('fork', 0, -25 * swing - 4 * late)
    lean(p, 11 * late)
    ride(p, .5 * abs(late), .9 * abs(late) - .4 * abs(swing))
   },
   // Struck from below: one barrel roll with loose wheels, a hard landing and a small second hop.
   launch(p, u, t) {
    const air = u / .56, loose = hold(u, .02, .12, .5, .57), rest = 1 - smooth((u - .88) / .12)
    p.move('heart', 0, 21 * arc(air) + 1.8 * arc((u - .61) / .14))
    rollAbout(p, 360 * smooth(air), 9)
    ride(p, -1.5 * loose + 2 * ring(t, 1.01, 2.4, 5) * rest, -1.4 * loose + 2 * ring(t, 1, 2.4, 5) * rest)
    p.turn('fork', 0, 9 * wave(u, 0, 3) * loose + 12 * ring(t, 1, 3, 5) * rest)
    p.turn('hatch', -9 * bounce(u, .6, .06) - 4 * bounce(u, .77, .05))
   },
   // Wall: stopped dead. The fork takes it, the tail comes up, drops back on its spring and the lids rattle.
   bump(p, u, t) {
    const lift = arc((t - .02) / .42), rest = 1 - smooth((u - .85) / .15), rattle = wave(u, 0, 8) * (1 - smooth(u / .6))
    p.move('heart', 0, 0, 3.5 * hold(u, 0, .12, .2, .78))
    tipOver(p, nose, -8 * lift)
    ride(p, 2.6 * ring(t, 0, 2, 5) * rest, -.8 * hold(u, .02, .12, .3, .37) + 1.8 * ring(t, .44, 2.6, 6) * rest)
    p.turn('fork', 0, 13 * ring(t, .03, 3, 4.5) * rest)
    p.turn('hatch', -8 * max(0, rattle))
    p.turn('bonnet', -5 * max(0, -rattle))
   },
   // Dropped back onto the track with loose wheels: three landings, each softer.
   respawn(p, u, t) {
    const fall = unit(u / .3), loose = 1 - smooth((u - .27) / .04), rest = 1 - smooth((u - .88) / .12)
    const land = 2.1 * ring(t, .54, 2.4, 7) + 1.2 * ring(t, .9, 2.6, 7) + .7 * ring(t, 1.12, 2.8, 7)
    p.move('heart', 0, 22 * (1 - fall * fall) + 3 * arc((u - .32) / .18) + .8 * arc((u - .52) / .1))
    ride(p, -1.5 * loose + land * rest, -1.4 * loose + .9 * land * rest)
    p.turn('fork', 0, 7 * ring(t, .54, 2.5, 4) * rest)
   },
   // The tank lid slides up and back before it opens, clear of the bars. The shot pushes the bike onto its rear spring.
   item(p, u, t) {
    const open = hold(u, 0, .14, .8, .96), kick = bounce(u, .43, .05), recoil = ring(t, .66, 2.4, 6)
    p.move('bonnet', 0, .8 * open, .5 * open)
    p.turn('bonnet', -66 * open - 4 * recoil * open)
    p.move('launcher', 0, 4 * hold(u, .12, .26, .64, .78) - 1.2 * kick)
    p.turn('launcher', 13 * hold(u, .2, .28, .6, .7))
    ride(p, -.5 * recoil, 1.6 * recoil)
   },
   // Dance on the springs: fork, tail, a low crouch and a hop with a flick of the bars, a toot, then a tease of the booster.
   show_off(p, u, t) {
    const one = pump(u, .03, .14), two = pump(u, .16, .14), low = hold(u, .29, .37, .385, .42), air = (u - .405) / .16
    const loose = hold(u, .41, .45, .54, .57), land = ring(t, 1.7, 2.4, 5), tease = hold(u, .67, .76, .84, .95), rest = 1 - smooth((u - .9) / .1)
    ride(p, 1.4 * one - .5 * two + 1.1 * low - 1.5 * loose + 1.5 * land - .4 * tease, 1.6 * two - .5 * one + 1.1 * low - 1.4 * loose + 1.8 * land + .9 * tease)
    p.turn('chassis', 0, 0, 3 * one - 3 * two)
    p.move('chassis', 0, 1.8 * abs(sin(radians(3 * one - 3 * two))))
    p.turn('fork', 0, 15 * one - 15 * two + 22 * wave((u - .405) / .16) * hold(u, .405, .43, .54, .565))
    p.move('heart', 0, 6.5 * arc(air))
    p.move('whistle', 0, .9 * bounce(u, .62, .05))
    deploy(p, tease, .6 * hold(u, .72, .765, .81, .88))
    shiver(p, t, 3 * hold(u, .7, .76, .8, .88) * rest)
   },
   // Three long blasts on the whistle. The bike bows left, right, left and springs up with each one.
   finish(p, u) {
    const blasts = [[.05, .22], [.33, .22], [.61, .28]].map(([at, width]) => pump(u, at, width)), [a, b, c] = blasts, all = a + b + c
    lean(p, 6 * (a - b + c))
    p.turn('fork', 0, 8 * (a - b + c))
    ride(p, 1.1 * wave(u, .02, 3.6) * all, -1 * wave(u, .02, 3.6) * all)
    p.move('whistle', 0, 1 * all)
   },
   hit(p, u, t) {
    const rest = 1 - smooth((u - .65) / .35), knock = 1.7 * ring(t, 0, 2.4, 6) * rest
    lean(p, 8 * knock)
    p.turn('heart', 0, 4 * knock)
    p.turn('fork', 0, -9 * 1.7 * ring(t, .03, 3.2, 6) * rest)
    ride(p, 1 * knock, .7 * knock)
   },
   // The engine sputters out, the bike wavers and tips onto its exhaust side. The cord snaps on impact and the
   // lantern rolls away while the wheels run down.
   death(p, u, t) {
    const sputter = 1 - smooth(u / .4), fall = unit((u - .26) / .28) ** 2.3, thud = arc((u - .54) / .13) + .25 * arc((u - .67) / .08)
    const waver = 3 * wave(u, 0, 5) * sputter + 5 * hold(u, .1, .22, .24, .36), roll = waver - lying * fall + 8 * thud
    shiver(p, t, 4 * sputter)
    p.turn('chassis', 0, 0, roll)
    p.turn('fork', 0, 6 * wave(u, .1, 5) * sputter - 18 * smooth((u - .28) / .3))
    ride(p, -.8 * fall, -.8 * fall)
    p.turn('hatch', -22 * bounce(u, .58, .07) - 10 * bounce(u, .69, .05))
    p.turn('wheel_front', -405 * ease(u))
    for (const name of rears) p.turn(name, -765 * ease(u))
    p.land(1, /^(?!lantern)/)
    // Until the bracket is low the lantern hangs plumb, a little behind the fall.
    const snap = .5, sway = .3 * roll
    if (u <= snap) return p.level('lantern', 0, 0, sway)
    const s = (u - snap) / (1 - snap), run = 1 - (1 - unit(s / .8)) ** 2.2, spun = -135 * run - 9 * ring(s, .72, 3, 9)
    tumble(p, [torn[0] + 4.2 * radians(-spun), torn[1]], .05 + 2.6 * arc((s - .1) / .22) + .8 * arc((s - .32) / .14), 90 * smooth(s / .3), spun)
   }
  }
 }
}
