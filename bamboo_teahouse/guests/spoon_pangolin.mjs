import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, unit, arc, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, lateral} from '../gait.mjs'
import {ramps, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, asin, atan2, hypot, PI} = Math
const radians = degrees => degrees * PI / 180, degrees = angle => angle * 180 / PI

// The spine is a chain of links of one length. With an eighth of a turn at every joint it closes into a ring, the ball.
const link = 4.4, eighth = 45
const arch = {shoulders: -18, hips: 22}, sweep = [12, -4, -12, -14, 4]
const tail = ['tail_0', 'tail_1', 'tail_2', 'tail_3', 'ladle'], rows = [0, 1, 2, 3].map(i => 'row_' + i)
// A point `up` over the spine and `along` behind a joint, on a link that leans by `pitch`.
const at = ([y, z], pitch, up, along) => [y + up * cos(radians(pitch)) - along * sin(radians(pitch)), z + up * sin(radians(pitch)) + along * cos(radians(pitch))]
const front = [10.5, -1.3], rear = [10.5, 3.1], neck = at(front, arch.shoulders, 0, -link)

const skin = ['4a2a2a', '6a403a', '86564a', 'a06c5c', 'ba8674', 'd2a08c', 'e4bba6']
const porcelain = ['93aaa4', 'c3d2cb', 'e4ece6', 'f5f8f4', 'ffffff']
const celadon = ['7ea292', 'a3c4b2', 'c0dbca', 'd3e8d8', 'e9f6ea']

// A spoon lies on the body like a roof tile: `normal` points out of the skin, `toward` to the round end, which stands off by `tilt`.
function spoon(box, paint, spot, normal, toward, w, d, tilt = 14) {
 const scaled = v => v.map(c => c / hypot(...v)), c = cos(radians(tilt)), s = sin(radians(tilt))
 const n = scaled(normal), lean = n.reduce((sum, v, i) => sum + v * toward[i], 0), t = scaled(toward.map((v, i) => v - lean * n[i]))
 const Y = n.map((v, i) => v * c - t[i] * s), Z = t.map((v, i) => v * c + n[i] * s)
 const X = [0, 1, 2].map(i => Y[(i + 1) % 3] * Z[(i + 2) % 3] - Y[(i + 2) % 3] * Z[(i + 1) % 3])
 box(paint, ...spot, w, 1, d, {pitch: degrees(atan2(Y[2], Z[2])), yaw: degrees(asin(-X[2])), roll: degrees(atan2(X[1], X[0]))})
}
// The same on a link of the spine, `around` degrees down the flank. Flank spoons droop a little toward the belly.
function scale(box, paint, joint, pitch, [x, up, along], around, w, d, tilt) {
 const [a, b] = [pitch, around].map(radians), droop = .35 * Math.abs(sin(b))
 spoon(box, paint, [x, ...at(joint, pitch, up, along)], [sin(b), cos(b) * cos(a), cos(b) * sin(a)], [0, -sin(a) - droop * cos(a), cos(a) - droop * sin(a)], w, d, tilt)
}

export default {
 id: 'spoon_pangolin',
 story: 'A pangolin whose scales are porcelain soup spoons. It rolls into a ball when startled, and the spoons rattle like a drawer full of cutlery.',
 role: 'Creature', health: 18, collision: {width: .85, height: .85}, yaw: .7, pitch: .3,
 build({bone, box}) {
  // Middle of the trunk: a dark shell under the spoons and the soft belly below it.
  bone('heart', 0, 5.2, .9, null)
  box('hull', 0, 10.5, .9, 8, 4, 6)
  bone('belly', 0, 8.6, .9)
  box('belly', 0, 8.6, .9, 7, 6, 8)
  bone('shoulders', 0, ...front)
  box('hull', 0, ...at(front, arch.shoulders, 0, -2.2), 7, 4, 6, {pitch: arch.shoulders})
  bone('hips', 0, ...rear)
  box('hull', 0, ...at(rear, arch.hips, 0, 2.2), 7, 4, 6, {pitch: arch.hips})

  // Four rows of spoons on the trunk. Every second row is staggered and tinted.
  const odd = [[0, 2.6, 0], [4, 1.5, 42]], even = [[2.4, 2.4, 14], [5.1, .1, 62]]
  const trunk = [
   ['row_0', 'shoulders', front, arch.shoulders, -2.6, odd, 'white'],
   ['row_1', 'heart', front, 0, .8, even, 'tinted'],
   ['row_2', 'heart', front, 0, 4.2, [...odd, [5.4, -1.9, 82]], 'white'],
   ['row_3', 'hips', rear, arch.hips, 3, even, 'tinted']
  ]
  for (const [name, parent, joint, pitch, along, list, paint] of trunk) {
   bone(name, 0, ...at(joint, pitch, 2, along - 3), parent)
   for (const [x, up, around] of list) for (const s of x ? sides : [1]) scale(box, paint, joint, pitch, [s * x, up, along], s * around, 5, 6)
  }

  // A narrow head that tapers into a long snout, with two spoons as a cap.
  bone('head', 0, ...neck, 'shoulders')
  box('skin', 0, 9, -6.3, 5, 4, 4, {pitch: -14})
  box('face', 0, 8.7, -9, 6, 5, 5, {pitch: -6})
  box('snout', 0, 7.5, -12.3, 4, 3, 4, {pitch: -10})
  box('muzzle', 0, 6.8, -15, 3, 2, 4, {pitch: -10})
  box('nose', 0, 7.2, -17, 2, 1, 1)
  spoon(box, 'tinted', [0, 11.4, -7.6], [0, 1, -.15], [0, 0, 1], 5, 6, 10)
  spoon(box, 'white', [0, 11.2, -10.2], [0, 1, -.2], [0, 0, 1], 4, 4, 10)
  for (const s of sides) {
   box('bead', s * 2.4, 9.1, -11.4, 2, 2, 1)
   box('ear', s * 3.4, 9.2, -7, 1, 3, 2, {yaw: s * 24})
  }
  bone('lids', 0, 9.1, -11.4, 'head')
  for (const s of sides) box('face', s * 2.55, 9.25, -10.1, 2, 2, 1)
  bone('tongue', 0, 6.2, -14, 'head')
  box('tongue', 0, 6.3, -14.6, 1, 1, 4)

  // The legs stand beside the trunk: a thigh that swings, and a foreleg that stays upright over its paw.
  // A spoon guards each shoulder and two each thigh.
  for (const s of sides) {
   const right = side(s)
   bone('leg_front_' + right, s * 4.6, 8, -4.4, 'shoulders')
   box('limb', s * 4.9, 5.7, -4.4, 3, 4, 4)
   bone('guard_front_' + right, s * 6.3, 7.2, -4.2, 'leg_front_' + right)
   spoon(box, 'tinted', [s * 6.3, 7.2, -4.2], [s, .2, -.1], [0, -1, .3], 5, 6)
   bone('paw_front_' + right, s * 4.6, 3.6, -4.4, 'leg_front_' + right)
   box('skin', s * 4.6, 3, -4.3, 3, 4, 3)
   box('paw', s * 4.6, 1, -5.1, 4, 2, 4)
   box('claw', s * 4.6, 1.2, -7.4, 1, 1, 4)
   for (const c of sides) box('claw', s * 4.6 + c * 1.2, .8, -7, 1, 1, 3)
   bone('leg_rear_' + right, s * 4.8, 8, 5.4, 'hips')
   box('limb', s * 5.1, 5.7, 5.3, 3, 4, 5)
   bone('guard_rear_' + right, s * 6.6, 6.4, 5.4, 'leg_rear_' + right)
   spoon(box, 'white', [s * 6.7, 7.6, 5], [s, .2, 0], [0, -1, .3], 5, 6)
   spoon(box, 'tinted', [s * 6.4, 5, 6.2], [s, .1, 0], [0, -1, .3], 4, 5)
   bone('paw_rear_' + right, s * 4.8, 3.6, 5.6, 'leg_rear_' + right)
   box('skin', s * 4.6, 3, 5.7, 3, 4, 3)
   box('paw', s * 4.8, 1, 5, 4, 2, 5)
   box('toes', s * 4.8, .8, 2.2, 3, 1, 1)
  }

  // The tail is as broad as the back at its root, sinks to the floor and ends in the bowl of the largest spoon.
  let joint = at(rear, arch.hips, 0, link), pitch = arch.hips
  for (const [i, [w, h]] of [[7, 4], [6, 4], [5, 3], [4, 3], [5, 2]].entries()) {
   pitch += sweep[i]
   bone(tail[i], 0, ...joint, i ? tail[i - 1] : 'hips')
   if (i > 3) {
    box('bowl', 0, ...at(joint, pitch, .3, 2.4), w, h, 6, {pitch})
    break
   }
   box('hull', 0, ...at(joint, pitch, 0, link / 2), w, h, 6, {pitch})
   const [paint, other] = i % 2 ? ['tinted', 'white'] : ['white', 'tinted'], top = h / 2 + .5
   scale(box, paint, joint, pitch, [0, top, 1.2], 0, i > 2 ? 3 : 5, 5)
   for (const s of sides) scale(box, paint, joint, pitch, [s * (w / 2 + .2), top - 1.5, 1.2], s * 62, i > 2 ? 3 : 4, 5)
   if (i < 3) for (const s of sides) scale(box, other, joint, pitch, [s * (w / 4 + .3), top - .2, 3.5], s * 26, i > 1 ? 3 : 4, 5)
   joint = at(joint, pitch, 0, link)
  }
 },
 coats: {
  // Dark skin between the spoons, so that every gap reads as a shadow.
  hull: f => skin[(f.side === 5 ? 1 : 0) + (hash(f.x, f.y, f.side) > .62 || rim(f) === 0 && f.x % 3 === 1)],
  belly: f => bare(f, 5), limb: f => bare(f, 3), skin: f => bare(f, 3), paw: f => bare(f, 2),
  face(f) {
   if (f.side === 1 && center(f) > 1 && f.y > 0 && f.y < 4) return skin[3]
   return bare(f, 4)
  },
  snout: f => bare(f, f.side === 4 && center(f) < 1 ? 5 : 4), muzzle: f => bare(f, 5),
  ear: f => skin[rim(f) === 0 || f.side > 3 ? 3 : 5],
  nose: f => ramps.ink[f.side === 4 ? 2 : 0],
  bead: f => ramps.ink[f.side === 1 && f.y === 0 && f.x === 0 ? 5 : f.y ? 0 : 1],
  tongue: f => ramps.pink[f.side === 4 ? 3 : 2],
  toes: f => f.x === 1 ? skin[1] : ramps.dough[f.side === 4 ? 4 : f.side === 5 ? 0 : 2],
  claw: f => ramps.dough[f.side === 4 ? f.y === f.H - 1 ? 5 : f.y ? 3 : 1 : f.side === 5 ? 0 : 2],
  white: glazed(porcelain, ramps.scarlet[3]), tinted: glazed(celadon, ramps.gold[2]),
  // The bowl of the last spoon: a jade lip, and a hollow that is dark at the handle and lit at the far end.
  bowl(f) {
   const {x, y, W, side} = f, end = x === 0 || x === W - 1
   if (side === 5) return porcelain[rim(f) ? 1 : 0]
   if (side < 4) return y ? porcelain[side === 3 && !end ? 2 : 1] : ramps.jade[side === 3 ? 4 : 3]
   if (rim(f) === 0) return ramps.jade[y ? 4 : end ? 2 : 5]
   return y === 2 && center(f) < 1 ? ramps.scarlet[3] : porcelain[y === 1 ? 4 : y > 3 ? 1 : 2]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1, loop: true, pace: true},
   {key: 'curl', length: 5.5, gesture: true}, hit(.5), death(2.6)
  ],
  // It looks to one side, sniffs and tastes the air, looks to the other side and shakes its spoons into place.
  idle(p, u, t) {
   const shift = wave(u), sniff = hold(u, .3, .36, .56, .62), shake = hold(u, .72, .75, .79, .85)
   p.move('heart', .5 * shift, -.3 * breath(2 * u))
   p.turn('heart', 0, shift, shift + 1.6 * shake * wave(u, 0, 20))
   p.turn('shoulders', 0, -2 * shift)
   p.turn('head', wave(u, 0, 2) + 7 * sniff + sniff * wave(u, 0, 16), -16 * hold(u, .06, .16, .24, .34) + 18 * hold(u, .56, .64, .7, .8), 3 * shift - 5 * shake * wave(u, .02, 20))
   p.move('tongue', 0, 0, -2.4 * hold(u, .4, .42, .45, .48) - 2.4 * hold(u, .49, .51, .53, .56))
   tail.forEach((name, i) => p.turn(name, 0, 7 * breath(u) * wave(u, .1 * i, 2)))
   rattle(p, u, 6 * shake, 20)
   p.blink(t, .7, 2.6, 3.05)
   stand(p)
  },
  // A slow waddle: one bend runs down the spine from the head to the tip of the tail, and the claws hang as the paws swing.
  walk(p, u) {
   p.move('heart', .5 * wave(u, .25), bob(u, .3) - .3)
   p.turn('heart', 0, 2 * wave(u, .2), 2.4 * wave(u, .25))
   p.turn('shoulders', 0, 4 * wave(u, .2))
   p.turn('hips', 0, 3 * wave(u, .45))
   p.turn('head', 2 * wave(u, .1, 2) - 3, -5 * wave(u, .25), -2 * wave(u, .25))
   tail.forEach((name, i) => p.turn(name, 0, 6 * wave(u, .5 + .1 * i)))
   gait(p, u, {travel: 4.6, rise: 1, duty: .64, order: lateral, peel: 16, toe: 4})
  },
  // Startled: it flinches, hops, snaps into a ball in the air, lands, rocks and rattles. Then the last spoon opens like a hatch,
  // the head looks out to both sides, the whole spine springs open again and the spoons clap back into place.
  curl(p, u, t) {
   const shut = Math.min(unit((t - .45) / .6), 1 - unit((t - 4.2) / .6))
   const hatch = hold(t, 2.2, 2.45, 3.85, 4.1), peek = hold(t, 2.45, 2.85, 3.45, 3.85)
   const fright = hold(t, 0, .14, .24, .46), crouch = bounce(t, 4.98, .22), shake = hold(t, 4.9, 5.02, 5.1, 5.5)
   const rock = hold(t, 1, 1.1, 1.1, 2.4) * sin(2 * PI * 1.4 * (t - 1)), hop = arc((t - .4) / .7) + arc((t - 4.15) / .7)
   p.move('heart', 0, -1.1 * fright - 1.3 * crouch, 1.2 * fright)
   p.turn('heart', 4 * fright - 2 * crouch, 0, 1.6 * shake * wave(t, 0, 5))
   stand(p)
   fold(p, shut, hatch, peek)
   p.turn('head', 9 * fright - 7 * crouch, 20 * hold(t, 2.8, 2.95, 3.05, 3.2) - 20 * hold(t, 3.05, 3.2, 3.3, 3.45), -5 * shake * wave(t, .1, 5))
   tail.forEach((name, i) => p.turn(name, -3 * fright + 2 * crouch, 4 * shake * wave(t, .06 * i, 2.5)))
   p.turn('heart', 16 * rock)
   p.land(1)
   p.move('heart', 0, 6 * hop, 9 * radians(16) * rock)
   rattle(p, t, 4 * fright + 5 * hold(t, 1, 1.05, 1.4, 2.1) + 6 * shake, 6)
   p.blink(t, .2, 2.95, 3.3, 5.05)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.2, drop: .8, pitch: 3})
   tail.forEach(name => p.turn(name, -4 * k))
   rattle(p, u, 8 * k, 4)
  },
  death(p, u) {
   const {rest} = collapse(p, u, {height: 8, roll: 84, sag: .9})
   p.turn('shoulders', -10 * rest)
   p.turn('hips', 10 * rest)
   // Head and tail are thinner than the trunk, so they droop sideways to the floor.
   p.turn('head', 0, -26 * rest)
   tail.forEach((name, i) => p.turn(name, 8 * rest, [2, 6, 8, 8, 4][i] * rest))
   // The upper legs hang down over the lower ones, the hind leg a little later.
   for (const [end, slack] of [['front', rest], ['rear', smooth((u - .47) / .22)]]) {
    p.turn(`leg_${end}_right`, 0, 0, 14 * slack)
    p.turn(`paw_${end}_right`, 0, 0, 24 * slack)
   }
  }
 }
}

// The free ends of the spoons lift and clap back, one row after the other.
function rattle(p, u, amount, cycles) {
 rows.forEach((name, i) => p.turn(name, -amount * Math.max(0, wave(u, i * .3, cycles))))
}
// Closes the spine into a ring. The tail coils from its tip, so that it passes under the body with room to spare.
// Head, legs and belly draw up into the hollow, the last spoon shuts it in front and the guards of the legs on both sides.
function fold(p, shut, hatch = 0, peek = 0) {
 const part = (delay, span = .6) => smooth((shut - delay) / span), all = part(.3), tuck = part(0, .5), sink = part(.05, .45), draw = part(.25, .5)
 const out = smooth(peek * 2 - .6), rise = smooth(peek * 2.5 - 1.5), hide = draw * (1 - out)
 p.turn('shoulders', (-eighth - arch.shoulders) * part(.2))
 p.turn('hips', (eighth - arch.hips) * all)
 tail.forEach((name, i) => {
  p.turn(name, (eighth - sweep[i]) * part([.4, .25, .1, 0, 0][i]) - [0, 0, 0, 45, 60][i] * hatch)
  p.grow(name, 1 + [0, .15, .15, .15, 0][i] * all, 1, 1)
 })
 p.move('ladle', 0, .6 * all * (1 - hatch))
 p.turn('head', -100 * tuck * (1 - smooth(peek * 2)) + 20 * out)
 p.move('head', 0, -4 * sink * (1 - rise) - .6 * rise - out * (1 - out), 3.4 * hide - .6 * out - 8 * rise * (1 - rise))
 p.grow('head', 1 - .7 * hide)
 p.move('tongue', 0, -3 * hide ** 3)
 p.move('belly', 0, all, .5 * all)
 p.grow('belly', 1 - .1 * all, 1 - .7 * all, 1 - .5 * all)
 for (const leg of four) {
  const front = leg.includes('front'), size = 1 - .68 * all, inward = leg.endsWith('left') ? -1 : 1
  p.ease(leg, all, front ? -10 : 10)
  p.move(leg, 0, front ? 0 : -1.5 * all)
  p.grow(leg, size)
  p.ease(leg.replace('leg', 'paw'), all)
  p.move(leg.replace('leg', 'paw'), (front ? 2 : 2.8) * inward * all, 0, 3 * all)
  p.grow(leg.replace('leg', 'guard'), (1 + .2 * all) / size)
 }
}
// Bare skin: lit upper edge, dark hem and a few short creases.
function bare(f, base) {
 const {x, y, H, side} = f, n = hash(x, y >> 1, side * 5 + f.W)
 const edge = side > 3 ? rim(f) ? 0 : -1 : y === 0 && H > 1 ? 1 : y === H - 1 && H > 2 ? -1 : 0
 return skin[Math.max(0, Math.min(6, base + edge - (side === 5) + (n > .84 ? 1 : n < .16 ? -1 : 0)))]
}
// Glazed porcelain: white all over, a jade lip around the round end, a painted dot, and shade where the row in front covers it.
// Dark corners at the round end make the square box read as a rounded bowl.
function glazed(glaze, dot) {
 return f => {
  const {x, y, W, H, side} = f, end = x === 0 || x === W - 1
  if (side === 5) return glaze[rim(f) ? 1 : 0]
  if (H === 1) {
   if (side === 3) return end ? ramps.jade[1] : ramps.jade[3]
   if (side === 1) return glaze[0]
   const back = side === 0 ? x : W - 1 - x
   return back < 1 ? ramps.jade[1] : back < 2 ? ramps.jade[3] : glaze[1]
  }
  if (y === 0) return end ? ramps.jade[1] : ramps.jade[center(f) < 1 ? 5 : 4]
  if (end) return y < 2 ? ramps.jade[4] : glaze[y < 4 ? 2 : 0]
  if (y === 2 && center(f) < 1) return dot
  return glaze[y === 1 ? 4 : y > 3 ? 1 : 3]
 }
}
