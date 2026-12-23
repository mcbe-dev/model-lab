import {sides} from '../kit.mjs'
import {wave, breath, smooth, unit, hold, bounce, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, lateral} from '../gait.mjs'
import {ramps, grain, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {atan2, hypot, abs, max, min, PI} = Math
const ramp = hexes => hexes.split(' ')
// Fresh shoots for the body, pale sap for the belly, green gold for the compound eyes.
const sprout = ramp('2f6a26 46892f 61a83c 7cbf4e a0d870 c6ec9c')
const sap = ramp('7c9f46 9cbb5c bcd27c d6e6a2 eef6cc')
const facet = ramp('46561a 6c7f26 94a434 b9c246 dde07a fbfcd8')

// Distance along a slim box from its rear end, the same on all four long faces, and the row across it.
const run = ({x, y, W, H, side}) => side === 0 ? x : side === 2 ? W - 1 - x : side === 4 ? y : side === 5 ? H - 1 - y : 0
// Shell: a quiet field with a lit upper edge, a darker hem and a few short flecks that lie along the body.
function shell(colors, base, f, flecks = .13) {
 const {x, y, W, H, side} = f, across = side === 0 || side === 2 ? y : x
 const n = hash(across, run(f) >> 1, side * 17 + W + H)
 let tone = base + (n > 1 - flecks ? 1 : n < flecks ? -1 : 0)
 if (side < 4 && H > 2 && y === 0) tone = base + 1
 if (side < 4 && y === H - 1) tone = base - 1
 if (side === 4 && x === 0) tone = base + 1
 if (side === 5) tone = base - 1 - (n > .7 ? 1 : 0)
 return colors[max(0, min(colors.length - 1, tone))]
}

export default {
 id: 'chopstick_mantis',
 story: 'A mantis that took up chopsticks and never put them down. It will hand a dumpling to anyone who waits patiently, and to no one who reaches for it.',
 role: 'Creature', health: 10, collision: {width: .9, height: 1.6}, yaw: .75, pitch: .2, cutouts: ['comb'],
 build({bone, box, drum}) {
  // A slim box that runs from one point to another; its front end is the second point.
  const rod = (paint, a, b, w, h, d, roll = 0) => box(paint, ...a.map((v, i) => (v + b[i]) / 2), w, h, d, {
   pitch: atan2(b[1] - a[1], hypot(b[0] - a[0], b[2] - a[2])) * 180 / PI, yaw: atan2(a[0] - b[0], a[2] - b[2]) * 180 / PI, roll
  })
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
  // A point on the leaning forebody: so far up along it from the waist, and so far out toward its back.
  const trunk = (up, out = 0, x = 0) => [x, 9.6 + .819 * up + .574 * out, -.4 - .574 * up + .819 * out]

  bone('heart', 0, 9.5, 2, null)
  box('shell', 0, 9.5, 1.2, 5, 5, 7)

  // The long forebody leans forward and up and widens into a shield where the arms are set in.
  bone('chest', 0, 10, -1)
  rod('shell', trunk(-1), trunk(13), 4, 4, 14)
  rod('shield', trunk(7, .9), trunk(12, .9), 6, 4, 5)
  rod('belly', trunk(1, -2.1), trunk(12, -2.1), 3, 1, 11)
  rod('keel', trunk(1, 2.4), trunk(7, 2.4), 2, 1, 6)
  rod('scarf', trunk(11.4, .2), trunk(13.4, .2), 5, 5, 2)
  box('knot', ...trunk(12.4, 3.1), 2, 2, 2, {pitch: 55})
  for (const s of sides) {
   bone('scarf_' + side(s), ...trunk(12.2, 3.2, s * .8), 'chest')
   rod('tail', trunk(12.4, 3.6, s * .9), trunk(s > 0 ? 5.4 : 7.4, 5.4, s * 2), 2, 1, s > 0 ? 7 : 5)
  }

  // A triangle of a head: wide crown, cheeks that run down to a small chin, an eye on each upper corner.
  bone('head', ...trunk(13.2), 'chest')
  box('face', 0, 24.4, -9.8, 7, 3, 5)
  for (const s of sides) box('cheek', s * 1.5, 21.7, -10.3, 3, 6, 3, {roll: -s * 24})
  box('frons', 0, 22.4, -12, 3, 2, 1)
  box('snout', 0, 19.8, -11.2, 3, 2, 3)
  for (const s of sides) box('eye_' + side(s), s * 4.7, 24, -10.3, 3, 5, 4, {roll: -s * 18})
  bone('lids', 0, 24, -10.5, 'head')
  for (const s of sides) box('lid', s * 4.7, 24, -10.5, 2, 4, 1, {roll: -s * 18})
  bone('jaw', 0, 19.2, -10.8, 'head')
  box('jaw', 0, 18.4, -11.6, 2, 1, 2)
  for (const s of sides) {
   const root = [s * 1.4, 25.2, -11.4], bend = [s * 3, 29.4, -14.6], tip = [s * 6, 32, -19]
   bone('feeler_' + side(s), ...root, 'head')
   rod('feeler', root, bend, 1, 1, 6)
   bone('whip_' + side(s), ...bend, 'feeler_' + side(s))
   rod('whip', mix(bend, tip, -.08), tip, 1, 1, 6)
  }

  // Grasping arms folded in prayer: upper arm down, spined forearm up, a hooked claw that closes around a chopstick.
  for (const s of sides) {
   const name = side(s), shoulder = [s * 3, 17, -6.2], elbow = [s * 4.8, 10.2, -8.8], wrist = [s * 5.3, 15.4, -13.4]
   const butt = [s * 7.8, 19.4, -7], tip = [s * 2.7, 11.6, -21.6]
   const spines = v => mix(elbow, wrist, v).map((c, i) => c - [0, 1.8, 1.9][i])
   bone('arm_' + name, ...shoulder, 'chest')
   rod('arm', shoulder, elbow, 2, 3, 8)
   bone('fore_' + name, ...elbow, 'arm_' + name)
   rod('fore', elbow, wrist, 2, 3, 8)
   rod('bulge', mix(elbow, wrist, -.06), mix(elbow, wrist, .6), 3, 4, 5)
   rod('comb', spines(.05), spines(.85), 0, 2, 6)
   bone('claw_' + name, ...wrist, 'fore_' + name)
   box('joint', ...wrist, 2, 3, 3, {pitch: 44})
   rod('hook', [s * 5.3, 15.8, -13.4], [s * 5, 12.8, -16.8], 1, 2, 5)
   rod('thorn', [s * 5, 13.6, -16.6], [s * 4.6, 10.4, -16], 1, 1, 4)
   // A tapered chopstick: a thick lacquered handle with a gold cap, then slim bare bamboo down to the tip.
   bone('stick_' + name, ...wrist, 'fore_' + name)
   rod('stick', mix(butt, tip, .28), tip, 1, 1, 12)
   rod('handle', butt, mix(butt, tip, .34), 2, 2, 6)
  }
  // A soup dumpling: round body, pleats that gather at the top and one twisted knot.
  bone('dumpling', 0, 11.6, -21, 'stick_right')
  drum('dough', 0, 11, -21, 5, 3)
  box('pleat', 0, 12.9, -21, 4, 1, 4)
  box('twist', 0, 13.8, -21, 2, 2, 2, {yaw: 45})

  // Slender leaf of an abdomen under two folded wings that meet in a ridge. Each wing is half a bamboo leaf.
  bone('tail_0', 0, 9, 4.2)
  box('abdomen', 0, 8.5, 5.9, 4, 4, 5)
  bone('tail_1', 0, 8.6, 8.2, 'tail_0')
  box('abdomen', 0, 8.4, 9.9, 5, 4, 4)
  bone('tail_2', 0, 8.6, 12, 'tail_1')
  box('abdomen', 0, 8.7, 13.4, 4, 3, 4, {pitch: -8})
  box('abdomen', 0, 9.3, 16.1, 3, 2, 3, {pitch: -16})
  for (const s of sides) {
   const pivot = [0, 12.6, 1]
   bone('wing_' + side(s), s * .8, 12, 1.6, 'tail_0')
   for (const [i, [w, z, d]] of [[3, 2.6, 4], [4, 7.4, 7], [3, 11.8, 4], [2, 14.6, 3]].entries())
    box('leaf_' + side(s), s * (w / 2 + i % 2 * .3), 12.6 - i * .3, z, w, 1, d, {roll: -s * 30, pitch: -3, pivot})
  }

  // Walking legs like thin green culms. Their knees stand higher than the back.
  for (const s of sides) for (const [name, hip, knee, ankle] of [
   ['front_' + side(s), [s * 2.3, 9.4, -.4], [s * 6.6, 14.2, -4], [s * 7.6, 1, -5]],
   ['rear_' + side(s), [s * 2.3, 9.4, 3.2], [s * 6.6, 14.6, 8], [s * 7.6, 1, 11]]
  ]) {
   bone('leg_' + name, ...hip)
   rod('thigh', hip, knee, 2, 2, 8)
   box('joint', ...knee, 2, 2, 2)
   bone('shin_' + name, ...knee, 'leg_' + name)
   rod('shin', knee, ankle, 1, 1, 14)
   bone('paw_' + name, ...ankle, 'shin_' + name)
   box('paw', ankle[0], .5, ankle[2] - .6, 2, 1, 3)
  }
 },
 coats: {
  shell: f => shell(sprout, 3, f),
  shield(f) {
   const {x, W, side} = f
   if (side === 4 && (x === 0 || x === W - 1)) return sprout[4]
   return shell(sprout, side === 4 ? 2 : 3, f, .24)
  },
  keel: f => shell(sprout, 1, f),
  belly: f => f.side === 5 && f.y % 3 === 2 ? sap[1] : shell(sap, 3, f),
  // Rings with a darker rear edge, green above and paler toward the belly.
  abdomen(f) {
   const {x, y, side} = f, seam = run(f) === 0
   if (side === 3) return rim(f) ? sprout[2] : sap[1]
   if (side === 4) return sprout[seam ? 1 : 2]
   if (side === 5) return sap[seam ? 1 : hash(x, y >> 1) > .7 ? 2 : 3]
   return y === 0 ? sprout[seam ? 1 : 2] : sap[(seam ? 0 : min(y + 1, 3)) + (hash(x, y, side) > .8 ? 1 : 0)]
  },
  face(f) {
   const {y, side} = f
   if (side === 1 && y === 0 && center(f) < 2) return facet[center(f) < 1 ? 5 : 4]
   return shell(sprout, side === 3 ? 2 : 3, f)
  },
  cheek: f => shell(sprout, f.side === 1 ? 3 : 2, f),
  frons: f => sprout[f.side === 1 && f.y === 0 && f.x === 1 ? 5 : f.side < 4 && f.y ? 3 : 4],
  // A small dark mouth in a pale lip.
  snout: f => f.side !== 1 ? shell(sprout, 2, f) : f.y && f.x === 1 ? ramps.stalk[1] : sap[f.y ? 1 : f.x === 1 ? 3 : 2],
  jaw: f => sap[f.side === 1 ? 2 + f.x : f.side === 5 ? 0 : 1],
  lid: f => sprout[f.y % 2 ? 2 : 3],
  feeler: f => ramps.stalk[run(f) < 2 ? 2 : 4],
  whip: f => run(f) > 4 ? sap[2] : run(f) % 2 ? ramps.stalk[4] : ramps.stalk[5],
  arm: f => shell(sprout, f.side === 4 ? 4 : 3, f),
  fore: f => shell(sprout, 3, f),
  bulge: f => f.side === 5 ? sap[f.y % 2 ? 2 : 1] : shell(sprout, 3, f),
  comb: f => f.y > 0 && run(f) % 2 ? undefined : sap[f.y ? 4 : 3],
  hook: f => ramps.stalk[f.side === 4 ? 3 : 2],
  thorn: f => run(f) > 2 ? sap[3] : ramps.stalk[2],
  thigh: f => shell(ramps.stalk, 3, f),
  joint: f => ramps.stalk[f.side === 4 ? 2 : hash(f.x, f.y, f.side) > .7 ? 2 : 1],
  // A culm: every fifth texel a dark node with a lit ring under it.
  shin(f) {
   if (f.side === 1 || f.side === 3) return ramps.stalk[1]
   const k = run(f) % 5
   return ramps.stalk[k === 4 ? 1 : k === 0 ? 5 : f.side === 5 ? 2 : 3]
  },
  paw: f => ramps.stalk[f.side === 4 ? 2 : 1],
  scarf: f => grain('scarlet', f.side < 4 && f.y === 0 ? 4 : 3, f, .22),
  knot: f => ramps.scarlet[f.side === 4 ? 5 : 3 + (f.x + f.y) % 2],
  tail(f) {
   const k = run(f)
   return k > 5 ? ramps.gold[f.side === 4 ? 4 : 3] : ramps.scarlet[f.side > 3 ? f.x % 2 ? 3 : 4 : 2]
  },
  stick: f => ramps.bamboo[f.side === 5 ? 4 : run(f) % 4 === 3 ? 5 : 6],
  handle(f) {
   const k = run(f)
   if (f.side === 3 || k === 0) return ramps.gold[f.side === 5 ? 3 : 4]
   if (f.side === 1 || k === 5) return ramps.gold[3]
   return ramps.scarlet[(f.side === 4 ? 5 : f.side === 5 ? 2 : 3) - (hash(k, f.side) > .7 ? 1 : 0)]
  },
  dough: f => ramps.dough[f.side === 5 ? 1 : f.side === 4 ? 4 : f.y === 2 ? 2 : f.y === 0 ? 4 : f.x % 2 ? 3 : 4],
  pleat: f => ramps.dough[f.side < 4 ? f.x % 2 ? 2 : 4 : rim(f) ? 3 : (f.x + f.y) % 2 ? 5 : 3],
  twist: f => ramps.dough[f.side === 4 ? 5 : f.y ? 2 : 4],
  ...Object.fromEntries(sides.flatMap(s => [
   ['eye_' + side(s), f => {
    const {x, y, W, H, side} = f, inner = s < 0 ? W - 1 - x : x
    if (side === 1 && inner < 2 && y > 1 && y < 4) return inner === 1 && y === 2 ? facet[5] : ramps.ink[0]
    // The false pupil of a compound eye looks back from the side as well.
    if ((side === 0 || side === 2) && y > 1 && y < 4 && run(f) > 0 && run(f) < 3) return facet[run(f) === 2 && y === 2 ? 1 : 0]
    if (side === 4) return facet[rim(f) ? 5 : 4]
    if (side === 5) return facet[0]
    return facet[y === 0 ? 4 : y === H - 1 ? 1 : (x + y) % 2 ? 2 : 3]
   }],
   // Half a leaf: the light midrib lies on the inner edge and side veins run outward and back from it.
   ['leaf_' + side(s), f => {
    const {x, y, W, side} = f, inner = s < 0 ? W - 1 - x : x
    if (side === 5) return ramps.stalk[(y + inner) % 4 ? 1 : 2]
    if (side !== 4) return ramps.stalk[2]
    if (inner === 0) return ramps.stalk[5]
    if ((y + inner) % 4 === 0) return ramps.stalk[4]
    return ramps.stalk[inner === W - 1 ? 2 : 3]
   }]
  ]))
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.8, loop: true}, {key: 'walk', length: 1.4, loop: true, pace: true},
   {key: 'offer', length: 3.6, gesture: true}, hit(.5), death(2.4)
  ],
  dangles: {
   feeler_right: {hz: 4, fade: .22, limit: 24}, feeler_left: {hz: 4, fade: .22, limit: 24},
   whip_right: {hz: 3, fade: .18, limit: 30}, whip_left: {hz: 3, fade: .18, limit: 30},
   tail_1: {hz: 2.6, fade: .3, limit: 14}, tail_2: {hz: 2.8, fade: .3, limit: 18},
   scarf_right: {hz: 2.2, fade: .2, limit: [30, 6, 24]}, scarf_left: {hz: 2.4, fade: .2, limit: [30, 6, 24]}
  },
  // The sway of a leaf in the wind, while the head snaps from one thing to the next and stays there. The claws carry
  // the dumpling almost still through the sway, and once it is lifted for a closer look.
  idle(p, u, t) {
   const gust = .65 + .35 * wave(u, .1), sway = gust * wave(u, 0, 3), late = gust * wave(u, .08, 3)
   const left = hold(u, .14, .155, .36, .375), up = hold(u, .22, .235, .34, .36), right = hold(u, .44, .455, .56, .575)
   const gaze = hold(u, .61, .625, .84, .86), lift = hold(u, .6, .66, .82, .9)
   p.move('heart', 1.5 * sway, -.4 - .3 * breath(3 * u), .4 * wave(u, .1))
   p.turn('heart', 1.2 * wave(u, .2), 1.2 * wave(u, .1), 3.5 * sway)
   p.turn('chest', 1.5 * wave(u, .15, 2) - 2 * up, 0, 2.5 * late)
   p.turn('head', 9 * up - 13 * gaze, 30 * left - 26 * right, -5 * late - 14 * gaze)
   p.turn('tail_0', 1.5 * wave(u, .3, 2), -3 * late)
   for (const s of sides) p.turn('feeler_' + side(s), 14 * bounce(u, s > 0 ? .44 : .3, .02) - 12 * bounce(u, s > 0 ? .9 : .7, .02), 0, s * 8 * bounce(u, s > 0 ? .58 : .08, .03))
   arms(p, [.5 * late, .3 * wave(u, .2, 2) + 1.4 * lift, .5 * wave(u, .15) - .4 * lift], 1.5 * wave(u, .3, 2) + 5 * lift)
   p.blink(t, .72, 2.1, 3.5, 4.2)
   stand(p)
  },
  // Every step is tried twice: the body rocks forward, hesitates half way back and then commits.
  walk(p, u) {
   const rock = wave(u, 0, 2) + .45 * wave(u, .1, 4)
   p.move('heart', .7 * wave(u, .25), -.5 - .35 * wave(u, .1, 2), 1.1 * rock)
   p.turn('heart', 1.6 * wave(u, .1, 2), 2 * wave(u, .1), 2.5 * wave(u, .25))
   p.turn('chest', -3 + 2.4 * rock, 0, 1.5 * wave(u, .3))
   p.turn('head', 3 - 3.4 * rock, -2 * wave(u, .1), -4 * wave(u, .27))
   p.turn('tail_0', 0, 3 * wave(u, .35))
   arms(p, [.3 * wave(u, .3), -.4 + .3 * wave(u, .2, 2), .55 * rock], 2 * wave(u, .15, 2))
   gait(p, u, {order: lateral, travel: 8, rise: 3, duty: .68, peel: 0, toe: 0})
  },
  // Out goes the dumpling at arm's length. The guest waits, a moment too long, and it is gone within two frames.
  offer(p, u, t) {
   const wind = hold(u, .02, .09, .11, .2), out = hold(u, .11, .24, .6, .614), wait = hold(u, .3, .32, .57, .6), hug = hold(u, .6, .614, .84, .97)
   const squeeze = hug * wave(u, 0, 9), sway = wait * wave(u, 0, 5)
   p.move('heart', .7 * sway, -1.4 * out - .8 * hug + .3 * squeeze, .9 * wind - 3.4 * out + 1.6 * hug)
   p.turn('heart', 2 * wind - 2 * out + 3 * hug, 0, 1.5 * sway)
   p.turn('chest', 3 * wind - 7 * out + 5 * hug)
   p.turn('head', 12 * out - 14 * hug, -12 * hold(u, .7, .715, .8, .82), 16 * wait)
   for (const s of sides) p.turn('feeler_' + side(s), 14 * bounce(u, s > 0 ? .42 : .5, .025))
   arms(p, [.4 * sway, 1.6 * wind + .3 * wait * wave(u, .1, 4) - 1.6 * out + 2.4 * hug, 1.6 * wind - 11.5 * out + 6 * hug], 9 * out - 28 * hug)
   p.blink(t, 1.35, 1.75, 2.75)
   stand(p)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.4, drop: 1})
   for (const s of sides) p.turn('wing_' + side(s), -9 * k, s * 15 * k)
   arms(p, [0, 1.1 * k, .3 * k], 12 * k)
  },
  // The feet slip outward one after the other until the belly lies on the floor. The last thing the mantis does is set
  // the dumpling down unharmed, then the head sinks over it.
  death(p, u) {
   const shock = hold(u, 0, .03, .05, .2), slip = smooth((u - .1) / .12), fall = unit((u - .2) / .2) ** 2
   const slump = unit((u - .32) / .16) ** 2, nod = unit((u - .46) / .12) ** 2
   p.move('heart', 1.2 * slip * (1 - fall), -1.8 * slip - 4.6 * fall + 1.1 * bounce(u, .45, .05), 1.6 * shock)
   p.turn('heart', 5 * shock + 2 * bounce(u, .45, .05), 3 * fall, -7 * slip + 4 * fall)
   p.turn('chest', 5 * shock - 26 * slump + 4 * bounce(u, .53, .05), 0, 4 * slump)
   p.turn('head', -12 * shock + 10 * slump * (1 - nod) - 12 * nod + 4 * bounce(u, .63, .05), 14 * nod, 10 * slip * (1 - nod) - 10 * nod)
   for (const s of sides) p.turn('wing_' + side(s), -6 * shock, s * (10 * shock + 7 * fall))
   arms(p, [0, -1.8 * slip - 8.4 * slump, 1.6 * shock - 6 * slump], -4 * slump)
   stand(p, four, Object.fromEntries(four.map((leg, i) => {
    const out = smooth((u - .08 - .015 * i) / .28) * (leg.endsWith('left') ? 1 : -1)
    return [leg, {x: (7 + i % 3) * out, z: (leg.includes('front') ? -5 : 4) * abs(out)}]
   })))
   p.shut(smooth((u - .56) / .1))
  }
 }
}

// Both wrists go to the same spot, an offset from where they rest, and the chopsticks keep one facing, so the
// dumpling stays between the tips.
function arms(p, [x, y, z], pitch) {
 for (const s of sides) {
  const wrist = [s * 5.3, 15.4, -13.4]
  p.reach('arm_' + side(s), 'fore_' + side(s), wrist, [wrist[0] + x, wrist[1] + y, wrist[2] + z], {bend: -1, yaw: true})
  p.level('stick_' + side(s), pitch)
 }
}
