import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, unit, smooth, hold, arc} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {ramps, shade, grain, rim, clamp} from '../pigments.mjs'
import {wheel, booster} from './parts.mjs'

const front = {z: 11, r: 4, w: 4}, rear = {z: 13, r: 6, w: 6}
// The basket stack stands behind the seat over the rear axle. Its mouths and the vent are measured from its foot.
const stack = {z: 15, y: 13.5, r: 8.5}
const {sin, cos, atan2, hypot, floor, abs, min, max, sqrt, PI} = Math

export default {
 id: 'steamer_racer',
 story: 'A low racer built around a stack of bamboo steamers. The buns in the top basket arrive at the finish line hot, and the woven lid lifts a little every time the driver opens the throttle.',
 role: 'Kart', health: 30, collision: {width: 1.4, height: 1}, seat: [0, .42, .1],
 front, rear, wheelTurns: [3, 2], vent: [0, 28.6, stack.z],
 coats: {
  // Steamer wall: a lit lip, split bamboo with a seam every few texels, a cane lashing and a dark foot.
  tier(f) {
   const {x, y, H, side} = f
   if (side > 3) return platter(f)
   if (y === 0) return grain('bamboo', 6, f, .2)
   if (y === H - 1) return grain('bamboo', 2, f, .2, 1)
   if (y === H - 2) return ramps.bamboo[x % 2 ? 2 : 5]
   return x % 4 === 3 ? ramps.bamboo[3] : grain('bamboo', 5, f, .3)
  },
  // The dark recess between two tiers.
  gap: f => grain('wood', f.side === 4 ? 1 : 0, f, .3),
  // Lid rim: a red lacquer binding over a pale hoop.
  hoop(f) {
   const {x, y, side} = f
   if (side > 3) return platter(f)
   return y ? grain('bamboo', x % 3 === 2 ? 3 : 4, f, .2) : ramps.scarlet[x % 3 === 2 ? 2 : 4]
  },
  platter,
  bun(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return ramps.dough[(x + y) % 3 ? 1 : 2]
   if (side === 4) return rim(f) ? ramps.dough[5] : ramps.dough[4]
   if (y === H - 1) return ramps.dough[2]
   return ramps.dough[x === 0 || x === W - 1 ? 3 : y ? 4 : 5]
  },
  // Bonnet: over-and-under plait inside a red cane binding.
  plait(f) {
   const {x, y, side} = f
   if (side === 5) return grain('bamboo', 2, f, .3)
   if (side < 4 || rim(f) === 0) return ramps.scarlet[(x + y) % 3 ? 3 : 2]
   const across = (floor(x / 2) + floor(y / 2)) % 2
   return ramps.bamboo[across ? y % 2 ? 4 : 6 : x % 2 ? 3 : 5]
  },
  // Red lacquer with a gold pinstripe under a lit edge.
  lacquer(f) {
   const {x, y, H, side} = f
   if (side < 4 && H > 3 && y === 1) return ramps.gold[x % 5 ? 3 : 4]
   if (side < 4 && y === 0) return ramps.scarlet[H === 1 && x % 5 === 0 ? 4 : 5]
   return shade('scarlet', 3, f, {grain: .22})
  },
  // Bamboo pole across the tail: a node every seven units, one lit row.
  pole(f) {
   const {x, y, side} = f
   if (side === 0 || side === 2) return ramps.bamboo[(x + y) % 2 ? 3 : 4]
   return ramps.bamboo[x % 7 === 6 ? 2 : x % 7 === 0 && x ? 6 : side === 5 ? 3 : y ? 4 : 5]
  },
  // Split bamboo laid along the kart, with staggered nodes.
  slats(f) {
   const {x, y, side} = f, flat = side > 3, row = floor((flat ? x : y) / 2), along = (flat ? y : x) + row * 5
   if (along % 9 === 0) return ramps.bamboo[2]
   return grain('bamboo', (flat ? x : y) % 2 ? 3 : 5, f, .18)
  },
  // Nose: an iron frame, a lantern eye at each end and a row of fire slots.
  snout(f) {
   const {x, y, W, side} = f
   if (side !== 1) return shade('iron', 2, f, {lift: .4, grain: .26})
   if (rim(f) === 0) return ramps.gold[y ? 2 : 4]
   const eye = min(x - 1, W - 2 - x)
   if (eye < 2) return ramps.ember[y === 1 ? 3 : eye ? 2 : 1]
   if (eye === 2) return ramps.iron[0]
   return x % 2 ? ramps.iron[y === 1 ? 4 : 2] : ramps.lamp[y === 1 ? 2 : 4]
  },
  // Dash: two brass gauges on the driver's side.
  dash(f) {
   const {x, y, W, side} = f
   if (side !== 3) return shade('wood', 3, f)
   const d = hypot(abs(x + .5 - W / 2) - 3, y - 1.5)
   return d < 1 ? ramps.linen[5] : d < 1.8 ? ramps.gold[3] : grain('wood', 2, f, .24)
  },
  // Tailpipe: a bamboo culm along the kart with a sooty mouth.
  culm(f) {
   const {x, y, side} = f
   if (side === 3) return ramps.ink[(x + y) % 2]
   const along = side > 3 ? y : x
   return along % 5 === 4 ? ramps.bamboo[2] : grain('bamboo', side === 4 ? 5 : 4, f, .24)
  },
  // Polished brass rod of the steering wheel, lit from above.
  brass(f) {
   const {x, y, side} = f
   return ramps.gold[side === 5 ? 2 : side === 4 || y === 0 ? (x % 3 ? 4 : 5) : 3]
  },
  mortar(f) {
   if (f.side === 4) return rim(f) ? ramps.ink[0] : ramps.gold[4]
   return shade('gold', 3, f, {grain: .26})
  }
 },
 build({bone, box, drum}) {
  bone('heart', 0, 0, 0, null)
  for (const s of sides) {
   for (const e of sides) box('iron', s * 7.4, front.r, -front.z + 1.6 * e, 4, 1, 1, {yaw: s * e * 20})
   box('iron', s * 7.5, rear.r, rear.z, 4, 2, 2)
  }
  bone('axle_case', 0, 3, rear.z)
  box('iron', 0, 3, rear.z, 6, 2, 5)

  bone('body', 0, 7, 0)
  box('slats', 0, 5.5, 2, 12, 2, 36)
  // Wedge nose around the launcher: cheeks lie parallel to the bonnet they carry.
  box('snout', 0, 5.2, -16.4, 12, 5, 2)
  for (const s of sides) box('slats', s * 5.5, 9, -12.2, 1, 4, 10, {pitch: -18})
  box('dash', 0, 9.5, -6.5, 12, 6, 1)
  box('lacquer', 0, 3, -16.5, 18, 1, 4)
  // Side pods in red lacquer, tapering towards the front wheels, under a bamboo rail.
  for (const s of sides) {
   box('lacquer', s * 9, 6.5, 1.5, 4, 5, 9)
   box('lacquer', s * 8, 6.3, -4, 3, 4, 5, {yaw: s * 26})
   box('rod', s * 6.5, 10, 0, 1, 1, 13)
  }
  box('cushion', 0, 8, 1.5, 8, 2, 6)
  box('cushion', 0, 11, 5.2, 8, 7, 2)
  // Hollow tail: the booster sits inside, the hatch closes it and the basket stands on its roof.
  box('iron', 0, 9.5, 7, 12, 6, 1)
  for (const s of sides) box('lacquer', s * 5.5, 9.5, 13.5, 1, 6, 12)
  box('iron', 0, 13, 13.5, 14, 1, 13)
  for (const s of sides) box('culm', s * 7.6, 9.5, 18.5, 2, 2, 9)
  box('pole', 0, 5, 21, 16, 2, 2)
  booster(bone, box, 'body', {bx: 0, by: 9, bz: 14.5, hinge: [0, 12.5, 20]})

  // Brass steering wheel; the red grip at its top shows how far it is turned.
  bone('helm', 0, 13.5, -3.5, 'body')
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box(i ? 'brass' : 'enamel', 3 * sin(a), 13.5 + 3 * cos(a), -3.5, 3, 1, 1, {roll: -i * 45})
  }
  box('brass', 0, 13.5, -3.5, 6, 1, 1)
  box('jadeplate', 0, 13.5, -3.25, 2, 2, 1)

  bone('bonnet', 0, 12, -7, 'body')
  const lid = {pitch: -18, pivot: [0, 12, -7]}
  box('plait', 0, 11.5, -12.5, 12, 1, 11, lid)
  box('lacquer', 0, 12.25, -12.5, 2, 1, 11, lid)
  box('brassplate', 0, 12.5, -16.5, 4, 1, 2, lid)
  bone('launcher', 0, 5, -10.5, 'body')
  box('mortar', 0, 7, -10.5, 3, 4, 3)
  bone('exhaust_mount', -7.6, 9.5, 24, 'body')
  bone('whistle', 9.5, 9, 3, 'body')
  box('brassplate', 9.5, 10.5, 3, 2, 3, 2)
  box('iron', 9.5, 12.5, 3, 3, 1, 3)

  // Two tiers and a lid, each a bone of its own so that they lean, slip and hop one after another.
  bone('trim', 0, stack.y, stack.z, 'body')
  drum('gap', 0, 16.5, stack.z, 15, 6)
  drum('tier', 0, 16, stack.z, 17, 4)
  bone('tier', 0, 19, stack.z, 'trim')
  drum('tier', 0, 21, stack.z, 17, 4)
  for (const a of [40, 95, 150, 210, 265, 320]) {
   const at = a * PI / 180
   box('bun', 6.4 * sin(at), 23.5, stack.z - 6.4 * cos(at), 5, 3, 5, {yaw: -a})
  }
  bone('lid', 0, 24.5, stack.z, 'tier')
  drum('hoop', 0, 25.5, stack.z, 17, 2)
  drum('platter', 0, 27, stack.z, 12, 1)
  box('enamel', 0, 28, stack.z, 3, 2, 3)

  for (const s of sides) {
   bone('knuckle_front_' + side(s), s * 12, front.r, -front.z)
   wheel(bone, box, 'wheel_front_' + side(s), 'knuckle_front_' + side(s), s * 12, front.r, -front.z, 2 * front.r, front.w, s, 'bamboo')
   wheel(bone, box, 'wheel_rear_' + side(s), 'heart', s * 12, rear.r, rear.z, 2 * rear.r, rear.w, s, 'bamboo')
  }
 },
 moves({shared, steer, drift, deploy, pump, ease, rears, knuckles}) {
  // The stack is tall and loose: whatever the kart does reaches the lower basket first, the upper one a beat later and
  // the lid last. `lean(x)` is the [pitch, roll] it leans by; it tips over its rim, so it rises a little as it leans.
  const sway = (p, x, lean, lag = .05) => ['trim', 'tier', 'lid'].forEach((name, i) => {
   const [pitch, roll] = lean(x - lag * i).map(a => a * [1, .6, .5][i])
   p.turn(name, pitch, 0, roll)
   p.move(name, 0, 5 * sin(hypot(pitch, roll) * PI / 180), 0)
  })
  // The lid is thrown up, drops and clatters: every hop is lower and shorter and tips the other way.
  const hop = (p, t, at, height, tip = 4) => {
   for (const k of [1, .35, -.12]) {
    const span = .2 * sqrt(height * abs(k)), a = arc((t - at) / span)
    p.move('lid', 0, height * abs(k) * a, 0)
    p.turn('lid', tip * k * a, 0, tip * (abs(k) - .5) * a)
    at += span
   }
  }
  // The lid chatters on its rim under steam; `turns` counts the rounds of its wobble.
  const chatter = (p, turns, amount) => {
   p.move('lid', 0, amount * (.4 + .6 * abs(wave(turns))), 0)
   p.turn('lid', 2.6 * amount * wave(turns), 0, 2.6 * amount * wave(turns, .25))
  }
  // A knock that rings out and is silent by `end`.
  const knock = (t, end, at, hz, fade) => ring(t, at, hz, fade) * (1 - smooth((t - end) / .25 + 1))
  // In the air the wheels hang on their springs, so they leave the ground last and touch it first.
  const fly = (p, height) => {
   p.move('heart', 0, height, 0)
   for (const name of [...knuckles, ...rears]) p.move(name, 0, -min(1.2, height), 0)
  }
  const dip = (p, depth) => {
   p.move('body', 0, -depth, 0)
   p.turn('body', -.6 * depth)
  }
  // Loose baskets float off each other while the kart falls away under them.
  const float = (p, amount) => {
   p.move('trim', 0, .4 * amount, 0)
   p.move('tier', 0, .5 * amount, 0)
  }
  const curve = (p, u, s, amount, shiver, cycles) => {
   sway(p, u, x => [0, s * (amount + shiver * wave(x, 0, cycles))])
   p.move('lid', -.5 * s, 0, 0)
  }
  return {
   // Steam gathers under the lid, lifts one edge, escapes and lets it drop.
   idle(p, u) {
    const near = hold(u, .06, .3, .42, .5), far = hold(u, .56, .74, .82, .9)
    p.move('lid', 0, .5 * near + .35 * far, 0)
    p.turn('lid', 2.4 * near - .8 * far, 0, 1.4 * far + .7 * near * wave(u, 0, 10))
   },
   drive(p, u) {
    sway(p, u, x => [.5 * wave(x, .1, 2), .9 * wave(x)], .08)
    chatter(p, 3 * u, .22)
   },
   reverse(p, u) {
    sway(p, u, x => [.6 * wave(x, .1, 3), .7 * wave(x, 0, 2)], .06)
    chatter(p, 5 * u, .18)
   },
   steer_left(p, u) {
    steer(p, 1)
    curve(p, u, 1, 3.2, .5, 1)
   },
   steer_right(p, u) {
    steer(p, -1)
    curve(p, u, -1, 3.2, .5, 1)
   },
   drift_left(p, u) {
    drift(p, u, 1)
    curve(p, u, 1, 2.4, .5, 6)
   },
   drift_right(p, u) {
    drift(p, u, -1)
    curve(p, u, -1, 2.4, .5, 6)
   },
   // The charge of a drift shows on the lid: the more steam, the higher it dances.
   spark_1: (p, u) => chatter(p, 7 * u, .6),
   spark_2: (p, u) => chatter(p, 9 * u, 1.2),
   // Three throttle blips: the kart crouches under the torque, the lid dances on the steam, then the rear wheels break loose.
   rev(p, u, t) {
    const throttle = x => pump(x, .05, .17) + pump(x, .28, .17) + pump(x, .51, .27), blip = throttle(u)
    const burn = hold(u, .7, .78, .88, .98), live = hold(u, 0, .05, .9, 1)
    p.move('body', 0, -.7 * blip + (.12 * live + .15 * burn) * wave(t, 0, 5), 0)
    p.turn('body', 0, 0, 1.8 * blip + .3 * live * wave(t, .25, 5))
    sway(p, u, x => [1.6 * burn, -3 * throttle(x)], .035)
    chatter(p, 3.3 * t, .15 * live + 1.2 * throttle(u - .04) + .7 * burn)
    p.move('whistle', 0, .5 * blip, 0)
    for (const name of rears) p.turn(name, -720 * smooth((u - .72) / .26))
   },
   // The rear squats, the hatch swings up and the booster runs out; then the push throws the body forward and the stack back.
   boost(p, u, t) {
    const squat = hold(u, 0, .11, .17, .27), push = x => hold(x, .2, .3, .68, .82), fire = push(u)
    deploy(p, hold(u, 0, .15, .85, 1), hold(u, .08, .23, .74, .9))
    p.move('body', 0, -.8 * squat - .2 * fire + .1 * fire * wave(t, 0, 5), .6 * squat - .8 * fire + .7 * knock(t, 1.6, 1.16, 2.4, 6))
    p.turn('body', 1.1 * squat - .5 * fire)
    sway(p, u, x => [-1.6 * hold(x, 0, .11, .17, .27) + 5 * push(x) - 5 * knock(x * 1.6, 1.55, 1.2, 2.2, 5), 0], .04)
    chatter(p, 3.3 * t, .7 * fire)
   },
   // Two stages: a first push from the booster, a second squat while the core runs out and its fins open, then all of it.
   nitro(p, u, t) {
    const stage = hold(u, .13, .21, .76, .85), brace = hold(u, 0, .05, .09, .13) + .8 * hold(u, .15, .19, .21, .25)
    const push = x => .4 * hold(x, .1, .14, .7, .82) + .6 * hold(x, .21, .26, .73, .84), fire = push(u)
    deploy(p, hold(u, 0, .08, .9, 1), hold(u, .03, .115, .83, .93))
    p.move('nitro', 0, 0, 5 * stage)
    for (const s of sides) {
     p.move('fin_' + side(s), s * 2 * stage, 0, 0)
     p.turn('fin_' + side(s), 0, s * 60 * stage)
    }
    p.move('body', 0, -.8 * brace - .3 * fire + .14 * fire * wave(t, 0, 5), .6 * brace - 1.1 * fire + .8 * knock(t, 3.1, 2.55, 2.2, 5))
    p.turn('body', 1.1 * brace - .6 * fire, 0, .35 * fire * wave(t, .25, 2.5))
    sway(p, u, x => [-1.4 * hold(x, 0, .05, .09, .13) + 6.5 * push(x) - 5.5 * knock(x * 3.2, 3.1, 2.62, 2, 4.5), .5 * fire * wave(x, 0, 8)], .02)
    chatter(p, 3.3 * t, 1.1 * fire)
   },
   // The springs load, the kart flies off the ramp with hanging wheels, the baskets float and land one after another.
   ramp_jump(p, u, t) {
    fly(p, 12 * arc((t - .18) / .68))
    dip(p, 1 * hold(t, 0, .11, .13, .21) - .7 * hold(t, .18, .3, .6, .84) + 2.3 * knock(t, 1.4, .84, 2.2, 6))
    float(p, hold(t, .24, .5, .74, .9))
    sway(p, t, x => [-6 * knock(x, 1.4, .86, 2.4, 6), 0])
    p.move('lid', 0, 2.4 * hold(t, .26, .54, .74, .9), 0)
    p.turn('lid', 5 * hold(t, .26, .54, .7, .92))
    hop(p, t, .92, 1.8)
   },
   // Banana: two whole turns. The stack swings outward and drags behind, and its lid catches up after the kart has stopped.
   spin(p, u, t) {
    p.turn('heart', 0, 720 * ease(unit(u / .86) ** 1.25))
    p.turn('body', 0, 0, 3 * hold(u, 0, .12, .6, .88))
    sway(p, u, x => [5.5 * hold(x, 0, .16, .45, .8) - 3 * knock(x * 1.6, 1.6, 1.2, 2.4, 5), 2 * hold(x, 0, .12, .6, .88)], .04)
    p.turn('trim', 0, -5 * hold(u, 0, .1, .3, .7))
    p.turn('tier', 0, -9 * hold(u, .02, .15, .35, .78))
    p.turn('lid', 0, -80 * hold(u, .02, .22, .4, .97))
    chatter(p, 3.3 * t, .6 * hold(u, 0, .1, .4, .85))
   },
   // Oil slick: the stack swings against the tail, a beat late.
   slip(p, u, t) {
    shared.slip(p, u)
    const swing = x => sin(5 * PI * x) * (1 - unit(x)) ** 1.4
    sway(p, u, x => [0, x > 0 ? 6 * swing(x) : 0], .06)
    chatter(p, 3.3 * t, .7 * hold(u, .04, .2, .4, .9))
   },
   // Struck by an item: thrown straight up. The lid spins off higher than the kart and claps down after it.
   launch(p, u, t) {
    fly(p, 18 * arc((t - .04) / .92))
    dip(p, -.8 * hold(t, .06, .2, .7, .94) + 2.6 * knock(t, 1.8, .94, 2.2, 5))
    p.turn('body', 0, 0, 3 * knock(t, .9, 0, 2.4, 3) + 2.5 * knock(t, 1.75, .96, 3, 5))
    float(p, 1.6 * hold(t, .1, .45, .8, 1))
    sway(p, t, x => [-3 * knock(x, 1.7, .96, 2.4, 5), 5 * knock(x, .95, .03, 1.6, 3) - 5 * knock(x, 1.75, .98, 2.4, 5)])
    p.move('lid', 0, 7.5 * arc((t - .1) / 1.02), 0)
    p.turn('lid', 14 * arc((t - .1) / 1.02), 360 * smooth((t - .1) / 1.02))
    hop(p, t, 1.12, 1.6)
   },
   // Wall: stopped dead and knocked back. The stack keeps going, tips over its front rim and rocks back.
   bump(p, u, t) {
    shared.bump(p, u)
    sway(p, t, x => [-9 * knock(x, 1.2, .02, 1.7, 3.6), 1.5 * knock(x, 1.2, .1, 3, 4)])
    p.move('lid', 0, 0, -1.6 * knock(t, 1.2, .06, 1.6, 3.6))
    hop(p, t, .1, 2, -7)
   },
   respawn(p, u, t) {
    const fall = unit(t / .54)
    fly(p, 22 * (1 - fall * fall) + 2 * arc((t - .54) / .28))
    dip(p, -.7 * hold(t, .1, .3, .4, .54) + 2.5 * knock(t, 1.8, .54, 2.4, 6) + 1.4 * knock(t, 1.8, .82, 2.4, 6))
    float(p, 1.4 * hold(t, .06, .36, .46, .62))
    sway(p, t, x => [-4 * knock(x, 1.8, .56, 2.2, 4), 3 * knock(x, 1.8, .84, 2.4, 4)])
    p.move('lid', 0, 3.4 * hold(t, .06, .4, .5, .68), 0)
    hop(p, t, .7, 2.4, 6)
   },
   // The bonnet springs up, the mortar rises, aims ahead and fires; the recoil runs through springs, stack and lid.
   item(p, u, t) {
    const kick = knock(t, 1.3, .66, 2.4, 6), rise = hold(u, .13, .27, .66, .82)
    p.turn('bonnet', 72 * hold(u, 0, .16, .8, .97) + 5 * knock(t, 1.2, .24, 3, 6))
    p.move('launcher', 0, 5 * rise - 2 * max(0, kick), 0)
    p.turn('launcher', -8 * rise)
    p.move('body', 0, -.9 * kick, 1.2 * kick)
    p.turn('body', .8 * kick)
    sway(p, t, x => [-5 * knock(x, 1.55, .68, 2, 4), 0])
    hop(p, t, .74, 1.1)
   },
   // Three pumps that toss the stack higher each time, a turn of the steering wheel and a tease of the booster.
   show_off(p, u, t) {
    const pumps = [[.12, .8], [.74, .9], [1.36, 1]]
    for (const [at, k] of pumps) {
     p.move('body', 0, k * (2.4 * arc((t - at) / .44) - 1 * hold(t, at - .12, at - .02, at, at + .1) - 1.2 * arc((t - at - .42) / .18)), 0)
     p.move('tier', 0, .8 * k * arc((t - at - .16) / .36), 0)
     hop(p, t, at + .2, 2.6 * k, at === .74 ? -6 : 6)
    }
    p.turn('helm', 0, 0, 360 * smooth((u - .08) / .5))
    const tease = hold(u, .62, .73, .87, .98)
    deploy(p, tease, .4 * hold(u, .69, .76, .82, .9))
    p.turn('body', .8 * hold(u, .74, .77, .8, .86))
    sway(p, t, x => [2.5 * hold(x, 2.26, 2.36, 2.44, 2.6) - 2.5 * knock(x, 3, 2.5, 2.2, 5), 0])
   },
   // Three long blasts of steam: the springs crouch, the whistle jumps and the lid is blown up, the last time highest.
   finish(p, u, t) {
    for (const [at, height] of [[.16, 2.6], [.84, 3.2], [1.5, 5]]) {
     const blast = arc((t - at) / .5)
     p.move('body', 0, -.8 * hold(t, at - .14, at - .04, at, at + .1) + 1.1 * blast, 0)
     p.move('tier', 0, .5 * arc((t - at - .06) / .34), 0)
     p.move('whistle', 0, .9 * blast, 0)
     p.turn('whistle', 0, 0, 7 * blast * wave(t, 0, 5))
     hop(p, t, at + .06, height, at === .84 ? -7 : 7)
    }
   },
   hit(p, u, t) {
    shared.hit(p, u)
    sway(p, t, x => [0, -6 * knock(x, .5, 0, 2.6, 5)], .03)
    hop(p, t, .05, .9, 6)
   },
   // Breakdown: the engine coughs, the springs give, the hatch falls off and leans on the bumper, the baskets slip and the
   // lid comes to rest askew on the buns.
   death(p, u, t) {
    const cough = (1 - smooth(t / 1.1)) * (.5 + .5 * abs(wave(t, 0, 1.4))), start = smooth(t / .1)
    const sag = unit((t - .7) / .3) ** 2 - .35 * ring(t, 1, 2.6, 6), slide = smooth((t - 1.12) / .5)
    p.move('body', 0, .5 * start * cough * wave(t, 0, 5) - 1.1 * sag, 0)
    p.turn('body', 0, 0, 1.4 * start * cough * wave(t, .25, 5) - 2.5 * sag)
    chatter(p, 3.3 * t, .9 * start * cough)
    // The latch gives, the foot swings out over the bumper, then the plate drops and rocks against it.
    const swing = smooth((t - .75) / .25), drop = unit((t - 1) / .24) ** 2, clap = ring(t, 1.24, 3, 6)
    p.turn('hatch', -38 * swing - 9 * max(0, clap), 0, 2.5 * sag * drop)
    p.move('hatch', 0, -5.9 * drop, 2.9 * smooth((t - .9) / .3))
    sway(p, t, x => [0, -3.4 * smooth((x - .85) / .3) - 3 * ring(x, 1.05, 2, 4)], .08)
    p.move('tier', 1.4 * slide, 0, 0)
    p.move('lid', 4.6 * slide, .9 * arc((t - 1.12) / .4), -1.5 * slide)
    p.turn('lid', 0, 24 * slide, -7 * slide - 5 * ring(t, 1.6, 3, 5))
    p.turn('bonnet', 11 * smooth((t - 1) / .15) - 5 * max(0, ring(t, 1.15, 3, 6)))
    p.turn('helm', 0, 0, -50 * smooth((t - .8) / .5) - 8 * ring(t, 1.3, 2.4, 5))
    p.turn('whistle', 0, 0, -14 * smooth((t - 1) / .2))
    for (const s of sides) {
     p.turn('knuckle_front_' + side(s), 0, 9 * sag, s * 9 * sag)
     p.move('knuckle_front_' + side(s), 0, .26 * sag, 0)
    }
    p.land()
   }
  }
 }
}

// Coiled weave seen from above, drawn around the middle of the basket: the crossed slabs of a drum share one pattern.
function platter(f) {
 const {x, y, W, H, side} = f, X = x + .5 - W / 2, Y = y + .5 - H / 2, d = hypot(X, Y)
 if (side === 5) return grain('bamboo', 2, f, .3)
 const spoke = floor((atan2(Y, X) / PI + 2) * 8), ring = floor(d / 1.6)
 return ramps.bamboo[clamp((ring + spoke) % 2 ? 5 : 3, 6)]
}
