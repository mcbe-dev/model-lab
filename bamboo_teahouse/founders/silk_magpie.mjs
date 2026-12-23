import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, arc, unit, hit, death} from '../beats.mjs'
import {ramps, cluster, clamp, shade, grain} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'
import {blow} from '../gait.mjs'

const {sin, cos, asin, atan2, PI, max, min} = Math
// One wing beat per unit of `u`: a short hard press from the top (1) to the bottom (-1), then a slower way back up.
const power = .4
const part = u => { const t = (u % 1 + 1) % 1; return t < power ? [t / power, 0] : [0, (t - power) / (1 - power)] }
const stroke = u => { const [down, up] = part(u); return up ? -cos(PI * up) : cos(PI * down) }
const press = u => breath(part(u)[0])
const fold = u => breath(part(u)[1])
const mix = (a, b, k) => a + (b - a) * k

// The wing presses down at full stretch and comes up folded: the wrist sweeps back under the arm and hangs, the
// fingers do the same a moment later. `glide` 1 holds both wings out on the air, `spread` opens the hand.
function wings(p, u, {high = 14, deep = 42, glide = 0, sweep = 0, spread = 0, tuck = 1, only = sides} = {}) {
 for (const s of only) {
  const wrist = u - .05, hand = u - .1
  p.turn('wing_' + side(s), mix(5 * fold(u) - 10 * press(u), 3, glide),
   s * (mix(2 * press(u) - 8 * tuck * fold(u), 2, glide) - sweep), s * mix(high + deep * stroke(u), 9, glide))
  p.turn('tip_' + side(s), mix(15 * tuck * fold(wrist), 0, glide),
   -s * (mix(20 * tuck * fold(wrist), 0, glide) + sweep - .4 * spread), s * mix(14 * press(wrist) - 34 * tuck * fold(wrist), 5, glide))
  p.turn('finger_' + side(s), mix(9 * tuck * fold(hand), 0, glide),
   -s * (mix(20 * tuck * fold(hand), 0, glide) + .6 * sweep - spread), s * mix(18 * press(hand) - 20 * tuck * fold(hand), 8, glide))
 }
}
// The body hangs from the wings: every press lifts it, every upstroke lets it sink.
const heave = u => -cos(2 * PI * (u - .1))
// Hanging on the air at one spot: an upright body, a level head and a tail that answers each press.
function hover(p, beat) {
 const push = press(beat - .1)
 p.move('heart', 0, 9 + 1.1 * heave(beat))
 p.turn('heart', 31 + 2.5 * push)
 p.move('neck', 0, -.5 * heave(beat - .05))
 p.turn('neck', -8 - 1.2 * push)
 p.turn('head', -23 - 1.2 * push)
 p.turn('tail', -9 + 5 * press(beat - .25))
 for (const s of sides) p.turn('fan_' + side(s), 0, s * (6 + 2 * press(beat - .3)))
}
// A smooth line through [time, value] points that does not stop at each of them.
function track(u, ...points) {
 const i = max(1, points.findIndex(([at], n) => n && u <= at)), at = n => points[max(0, min(points.length - 1, n))]
 const [[a, from], [b, to]] = [at(i - 1), at(i)], k = unit((u - a) / (b - a))
 const slope = n => n > 0 && n < points.length - 1 ? (at(n + 1)[1] - at(n - 1)[1]) / (at(n + 1)[0] - at(n - 1)[0]) * (b - a) : 0
 return mix(from, to, k * k * (3 - 2 * k)) + k * (1 - k) * (slope(i - 1) * (1 - k) - slope(i) * k)
}
// Legs trail behind the body with `back` 1 and hang straight down with 0.
function legs(p, back, {spread = 0, kick = [0, 0]} = {}) {
 for (const [i, s] of sides.entries()) {
  p.turn('leg_' + side(s), -66 * back + kick[i], 0, s * spread)
  p.turn('shin_' + side(s), -16 * back - .6 * kick[i])
  p.turn('foot_' + side(s), -62 * back)
 }
}
// Lets a part sink from its pose to lying on the floor. It is pitched and rolled first and then faces `yaw` in the world.
function lay(p, name, k, yaw, pitch = 0, roll = 0) {
 const from = p.pose[name]?.rotation ?? [0, 0, 0], [a, h, r] = [pitch, yaw, roll].map(v => v * PI / 180)
 const angles = [
  atan2(cos(h) * sin(a) + sin(h) * sin(r) * cos(a), cos(h) * cos(a) - sin(h) * sin(r) * sin(a)),
  asin(sin(h) * cos(r)), atan2(sin(r), cos(h) * cos(r))
 ]
 p.level(name, ...angles.map(v => v * 180 / PI))
 p.pose[name].rotation = p.pose[name].rotation.map((v, i) => mix(from[i], v, k))
}
function ribbons(p, droop, out = 7) {
 for (const s of sides) p.turn('streamer_' + side(s) + '_0', droop, s * out)
}

// Texels from the outer end of a feather, which points to the back of its box.
const tip = ({side, x, y, W, H}) => [x, H, W - 1 - x, 0, y, H - 1 - y][side]
// Barbs run from the shaft to both edges and point at the tip.
function vane(f, name, base) {
 const {x, y, W} = f, off = Math.abs(x - (W - 1) / 2), edge = x === 0 || x === W - 1
 return ramps[name][base - (edge ? 2 : off < 1 ? 1 : (tip(f) + 9 - Math.round(off)) % 4 === 0 ? 1 : 0)]
}
// Embroidered diamonds in gold thread with a jade heart, stacked along the face.
function diamonds({x, y, W, H}, size) {
 const n = Math.max(1, Math.floor(H / size)), v = (y - (H - n * size) / 2) % size
 if (v < 0 || y >= (H + n * size) / 2) return
 const d = Math.abs(x + .5 - W / 2) + Math.abs(v + .5 - size / 2)
 return d === size / 2 ? ramps.gold[3] : d < 1.6 ? ramps.jade[4] : undefined
}

export default {
 id: 'silk_magpie',
 story: 'A magpie folded from kitchen silk. It carries orders from the valley and returns with gossip.',
 role: 'Creature', health: 14, collision: {width: 1, height: 1.2}, yaw: .72, pitch: .3, floats: true, cutouts: ['ribbon:end'],
 build({bone, box, sideGaze}) {
  bone('heart', 0, 24, 0, null)
  box('fold', 0, 24.6, 2.2, 9, 9, 11, {pitch: 5})
  box('fold', 0, 23.9, -6, 10, 9, 8, {pitch: 16})
  box('fold', 0, 25.3, 10, 7, 6, 8, {pitch: -5})
  box('mantle', 0, 29.2, .4, 8, 2, 12, {pitch: 5})
  box('gold', 0, 28.4, 6.8, 10, 2, 1, {pitch: 5})
  box('jade', 0, 24.4, 4.4, 10, 10, 2, {pitch: 5})
  const knot = [0, 24.2, -10]
  for (const s of sides) box('sash', 0, 27.2, -10, 2, 6, 1, {pitch: 16, roll: -s * 27, pivot: knot})
  box('gold', 0, 24.2, -10.4, 3, 3, 1, {pitch: 16, pivot: knot})
  bone('slip', ...knot)
  box('order', 0, 20.4, -10.1, 4, 6, 1, {pitch: 16, pivot: knot})

  bone('neck', 0, 27, -6)
  box('fold', 0, 30.3, -8.2, 6, 8, 6, {pitch: -12})
  box('sash', 0, 29.9, -8, 7, 2, 7, {pitch: -12})
  bone('head', 0, 32.4, -8.6, 'neck')
  box('fold', 0, 35, -11.6, 8, 7, 8)
  box('mask', 0, 35, -13.2, 9, 5, 6)
  box('gold', 0, 38, -11.6, 10, 1, 10)
  box('scarlet', 0, 39, -11.4, 9, 2, 9)
  box('beak', 0, 35, -17.8, 4, 2, 5)
  box('beak', 0, 34.7, -20.8, 2, 2, 2)
  sideGaze('head', 4.6, 35.3, -13, {lid: 'iron'})
  bone('jaw', 0, 33.6, -15.6, 'head')
  box('beak', 0, 33.4, -17.5, 3, 1, 5)
  bone('crest', 0, 39.6, -9, 'head')
  box('tuft', 0, 41.2, -5.6, 2, 2, 9, {pitch: -34})
  for (const s of sides) box('tuft', s * 2.4, 40.2, -5.8, 2, 2, 7, {pitch: -22, yaw: s * 14})

  for (const s of sides) {
   bone('wing_' + side(s), s * 5.4, 28.6, -3)
   box('shoulder', s * 7.3, 28.6, -3.6, 6, 5, 7)
   box('sash', s * 13.6, 28.8, -5, 13, 3, 3)
   box('gold', s * 13.2, 30.1, -3.7, 12, 1, 1)
   box('patchwork', s * 12.4, 29, .7, 15, 1, 8)
   for (let i = 0; i < 3; i++) box('quill', s * (7.4 + i * 4.9), 28 - i * .3, 5.4 + i * .3, 5, 1, 16)
   bone('tip_' + side(s), s * 19.8, 28.2, -4, 'wing_' + side(s))
   box('gold', s * 19.9, 28.6, -5, 1, 4, 4)
   box('sash', s * 25, 28.1, -4.8, 10, 2, 3)
   box('covert', s * 24.4, 27.7, -.2, 9, 1, 7)
   for (let i = 0; i < 2; i++) box('quill', s * (22 + i * 4.6), 26.8 - i * .3, 4.6, 5, 1, 16, {yaw: s * (4 + i * 8), pivot: [s * (22 + i * 4.6), 26.8, -3]})
   bone('finger_' + side(s), s * 28.6, 27, -4.4, 'tip_' + side(s))
   for (let i = 0; i < 4; i++) box('quill', s * 29.4, 26.2 - i * .3, 3.4, 4, 1, 15 - i, {yaw: s * (20 + i * 19), pivot: [s * 28.8, 26.6, -4]})
  }

  bone('tail', 0, 25.8, 12)
  box('mantle', 0, 27, 14, 6, 2, 7)
  box('plume', 0, 26.2, 21, 5, 1, 14)
  bone('train', 0, 26, 27, 'tail')
  box('plume:end', 0, 26.5, 34, 4, 1, 16)
  for (const s of sides) {
   bone('fan_' + side(s), s * 1.6, 25.4, 12, 'tail')
   for (let i = 0; i < 3; i++) box('quill', s * (3.2 + i * .2), 25.1 - i * .8, 23.5 - i * 3, 4, 1, 24 - i * 6, {yaw: s * (4 + i * 9), pivot: [s * 1.6, 25, 12]})
  }

  for (const s of sides) {
   bone('leg_' + side(s), s * 2.8, 21, 4)
   box('silk', s * 2.8, 19.4, 4, 3, 5, 4)
   bone('shin_' + side(s), s * 2.8, 17.6, 4.4, 'leg_' + side(s))
   box('beak', s * 2.8, 15.3, 4.4, 1, 6, 1)
   box('gold', s * 2.8, 14.4, 4.4, 2, 1, 2)
   bone('foot_' + side(s), s * 2.8, 12.6, 4.4, 'shin_' + side(s))
   box('beak', s * 3.05, 12.4, 3, 1, 1, 6)
   for (const k of sides) box('beak', s * 2.8 + k * 1.5, 12.1, 2.8, 1, 1, 4, {yaw: -k * 30})
  }
  for (const s of sides) for (let i = 0; i < 3; i++) {
   bone('streamer_' + side(s) + '_' + i, s * 4.4, 20.6, 5.4 + i * 8, i ? 'streamer_' + side(s) + '_' + (i - 1) : 'heart')
   box('ribbon' + (i > 1 ? ':end' : ''), s * 4.4, 20.6, 9.4 + i * 8, 0, 4, 8, {roll: s * 25})
  }
 },
 coats: {
  mask: f => f.side < 4 && f.y === 0 ? ramps.iron[3] : shade('iron', 1, f),
  // Folded silk: wide facets that meet in a bright diagonal crease with the shadow of the fold below it.
  fold(f) {
   const {x, y, W, H, side} = f
   const run = side === 0 ? W - 1 - x : side === 2 ? x : Math.floor(Math.abs(x + .5 - W / 2)), n = (y - run + 45) % 9
   const tone = n === 0 ? 5 : n === 1 ? 2 : n < 4 ? 3 : 4
   return ramps.linen[clamp(tone + (side === 5 ? -1 : 0) + (tone === 4 && cluster(x, y, W, H, side, 3) > .5 ? 1 : 0), 5)]
  },
  covert: f => f.side > 3 ? vane({...f, x: f.x % 5, W: 5}, 'linen', 5) : shade('linen', 3, f),
  // Red silk with gold stitches along its length.
  sash(f) {
   const {x, y, W, H, side} = f, [along, across, wide] = W > H ? [x, y, H] : [y, x, W]
   if (side < 5 && Math.max(W, H) > 4 && along % 4 === 2 && across === wide - 1) return ramps.gold[3]
   return ramps.scarlet[clamp((across ? 2 : 4) + (cluster(x, y, W, H, side) > .72 ? 1 : 0) - (side === 5 ? 1 : 0), 5)]
  },
  shoulder(f) {
   if (f.side === 4) return diamonds(f, 6) ?? shade('scarlet', 3, f)
   return f.side < 4 && f.y === f.H - 1 ? ramps.gold[f.x % 3 ? 2 : 3] : shade('scarlet', 3, f)
  },
  mantle(f) {
   const {x, y, W, side} = f
   if (side === 4 && (x === 0 || x === W - 1)) return ramps.gold[y % 3 ? 3 : 2]
   return side === 4 && diamonds(f, 6) || shade('scarlet', 3, f)
  },
  // A flight feather with a gold thread sewn in just before its tip and a jade lining near the root.
  quill(f) {
   const {side, H} = f, end = tip(f)
   if (end === 0) return ramps.linen[5]
   if (end === 1) return ramps.gold[side === 5 ? 2 : 3]
   if (side < 4) return ramps.linen[f.x % 3 ? 3 : 4]
   if (side === 5 && end === Math.floor(H * .62)) return ramps.gold[2]
   return side === 5 ? end > H * .62 ? vane(f, 'jade', 4) : vane(f, 'linen', 4) : vane(f, 'linen', 5)
  },
  plume(f, option) {
   const {x, y, W, side} = f
   if (option && tip(f) === 1 || side > 3 && (x === 0 || x === W - 1)) return ramps.gold[(y + (x ? 1 : 0)) % 3 ? 3 : 2]
   return side > 3 ? vane({...f, x: x - 1, W: W - 2}, 'scarlet', 4) : shade('scarlet', 3, f)
  },
  tuft: f => tip(f) < 1 ? ramps.gold[f.y ? 3 : 4] : shade('scarlet', 3, f),
  // Coverts with one sewn patch each, in red, jade and gold.
  patchwork(f) {
   const {x, y, H, side} = f, X = x % 5, name = ['scarlet', 'jade', 'gold'][Math.floor(x / 5)]
   if (side !== 4) return shade('linen', 3, f)
   if (y === 0) return ramps.linen[5]
   if (y === 1) return ramps.gold[3]
   if (y > 2 && y < 6 && X > 0 && X < 4) return ramps[name][X === 2 && y === 4 ? 5 : (X + y) % 2 ? 3 : 4]
   return ramps.linen[X === 4 || y === H - 1 ? 2 : 4]
  },
  order(f) {
   const {x, y, W, H, side} = f
   if (side === 1 || side === 3) {
    if (y === 0) return ramps.scarlet[3]
    if (x === W - 1 && y > 1 && y < H - 1) return ramps.ink[3]
    if (x < 2 && y > H - 3) return ramps.scarlet[2 + (x + y) % 2]
   }
   return grain('dough', 4, f, .25)
  },
  ribbon(f, option) {
   const {x, y, W, H, side} = f, end = side === 0 ? x : W - 1 - x
   if (option && end < 2 && y > 0 && y < 3) return undefined
   if (y === H - 1) return ramps.gold[end % 3 ? 3 : 2]
   return ramps.jade[y === 0 ? 5 : cluster(x, y, W, H, 2) > .6 ? 4 : 3]
  }
 },
 motion: {
  dangles: {
   tail: {hz: 2.4, fade: .4, limit: 16}, train: {hz: 2, fade: .3, limit: 18}, crest: {hz: 4.5, fade: .3, limit: 9},
   slip: {hz: 1.7, fade: .2, limit: [34, 1, 12], death: {limit: [95, 1, 30]}}, shin_left: {hz: 2.6, fade: .3, limit: 14}, shin_right: {hz: 2.3, fade: .3, limit: 14},
   ...Object.fromEntries(sides.flatMap(s => [0, 1, 2].map(i => ['streamer_' + side(s) + '_' + i, {hz: (s > 0 ? 1.7 : 1.45) - .1 * i, fade: .22, limit: [22, 22, 12], death: {fade: .4}}])))
  },
  clips: [
   {key: 'idle', length: 3.2, loop: true}, {key: 'fly', length: 1.4, loop: true, travel: true},
   {key: 'swoop', length: 2.4, gesture: true}, hit(), {...death(2.6), settle: undefined, land: true}
  ],
  // Hovers on quick beats with an upright body, a still head and dangling feet, looks to both sides and chirps once.
  idle(p, u, t) {
   const beat = 8 * u, left = hold(u, .1, .14, .32, .37), right = hold(u, .5, .54, .8, .85)
   const chirp = bounce(u, .63, .025) + .8 * bounce(u, .7, .025)
   hover(p, beat)
   p.move('heart', .7 * wave(u, .1), .9 * wave(u, .2, 2), .5 * wave(u, .35))
   p.turn('heart', 1.5 * wave(u, .4), 4 * wave(u, .05), 2.5 * wave(u, .1))
   p.turn('neck', 0, 9 * (left - right))
   p.turn('head', 5 * chirp, 22 * (left - right) - 4 * wave(u, .05), -11 * right * smooth((u - .56) / .04))
   p.turn('jaw', -20 * chirp)
   wings(p, beat, {high: 18, deep: 33})
   p.turn('tail', 0, 5 * wave(u, .3))
   legs(p, 0, {kick: [-24 + 5 * wave(u, .1, 2), -19 + 5 * wave(u, .45, 2)], spread: 3})
   ribbons(p, 26, 8)
   p.blink(t, .5, 1.55, 2.9)
  },
  // Two deep beats and a short glide, the way a magpie crosses a field.
  fly(p, u) {
   const beat = 3 * u, glide = hold(u, .68, .77, .84, .97), rise = (1 - glide) * heave(beat)
   p.move('heart', 0, 9 + 1.9 * rise - 1.4 * glide, -.9 * (1 - glide) * press(beat - .1))
   p.turn('heart', -3 + 4 * (1 - glide) * press(beat - .08) - 3 * glide, 0, 2.5 * wave(u, .1))
   p.turn('neck', -24 - 3 * rise)
   p.turn('head', 24 - 2 * (1 - glide) * press(beat - .08) + 3 * rise, 0, -2.5 * wave(u, .1))
   wings(p, beat, {glide})
   p.turn('tail', -1 - 3 * rise, 0, -6 * wave(u, .2))
   p.turn('train', -2 * rise)
   for (const s of sides) p.turn('fan_' + side(s), 0, -s * (4 - 9 * glide))
   legs(p, 1)
   ribbons(p, 18, 9)
   p.blink(u * 1.4, 1.05)
  },
  // Climbs on two hard beats, stalls and tips over one wing, dives with folded hands, then throws the wings and the
  // tail open, reaches for its catch with both feet and beats back up to the hover.
  swoop(p, u) {
   const beat = 2 * unit((u - .04) / .27) + 2 * unit((u - .74) / .26), tuck = hold(u, .3, .42, .54, .63), flare = hold(u, .55, .64, .71, .82)
   const pitch = track(u, [0, 31], [.05, 23], [.2, 56], [.32, 30], [.48, -56], [.56, -40], [.66, 60], [.74, 54], [1, 31])
   const look = track(u, [0, 0], [.2, 16], [.34, -4], [.48, -40], [.6, -22], [.7, 4], [1, 0]) - pitch
   p.move('heart', 0,
    9 + heave(beat) * (1 - tuck) + track(u, [0, 0], [.05, -2.5], [.18, 9], [.31, 17], [.42, 11], [.56, -2], [.68, -1], [.84, 3], [1, 0]),
    track(u, [0, 0], [.06, 1], [.3, 4], [.44, -4], [.57, -17], [.66, -20], [.8, -11], [1, 0]))
   p.turn('heart', pitch, track(u, [0, 0], [.2, 0], [.33, 24], [.5, -5], [.62, 0], [1, 0]), track(u, [0, 0], [.2, 0], [.34, -72], [.44, -48], [.57, 4], [.66, 0], [.84, 7], [1, 0]))
   p.turn('neck', .3 * look)
   p.turn('head', .7 * look)
   p.turn('jaw', -24 * hold(u, .6, .65, .69, .76))
   wings(p, beat, {high: 18, deep: mix(46, 33, smooth(u))})
   for (const s of sides) {
    p.ease('wing_' + side(s), tuck, 3, -s * 3, -s * 24)
    p.ease('tip_' + side(s), tuck, 0, -s * 46, s * 10)
    p.ease('finger_' + side(s), tuck, 0, -s * 34, s * 6)
    p.ease('wing_' + side(s), flare, 12, s * 10, s * 27)
    p.ease('tip_' + side(s), flare, 0, s * 4, s * 10)
    p.ease('finger_' + side(s), flare, 0, s * 12, s * 8)
    p.turn('fan_' + side(s), 0, s * (6 - 5 * tuck + 13 * flare))
   }
   p.turn('tail', -9 + 9 * tuck - 14 * flare)
   const reach = hold(u, .56, .66, .72, .88)
   legs(p, tuck, {kick: [-24 * (1 - tuck) + 42 * reach, -19 * (1 - tuck) + 34 * reach], spread: 3 + 5 * reach})
   for (const s of sides) p.turn('foot_' + side(s), 34 * reach)
   ribbons(p, 26 - 8 * tuck, 8 + 8 * tuck)
  },
  // Thrown back and onto one side with every feather spread, then one hard beat to catch itself.
  hit(p, u) {
   const k = blow(u), beat = unit((u - .2) / .8)
   hover(p, beat)
   p.move('heart', -2.5 * k, -2.4 * k, 6.5 * k)
   p.turn('heart', 22 * k, -12 * k, 32 * k)
   p.turn('neck', 7 * k)
   p.turn('head', -20 * k, 16 * k, -12 * k)
   p.turn('jaw', -26 * hold(u, 0, .12, .3, .6))
   wings(p, beat, {high: 18, deep: 33, spread: 13 * k})
   for (const s of sides) {
    p.turn('wing_' + side(s), 10 * k, s * 9 * k, (s > 0 ? -22 : -8) * k)
    p.turn('tip_' + side(s), 0, 0, s * 10 * k)
    p.turn('fan_' + side(s), 0, s * 13 * k)
   }
   p.turn('tail', -8 * k)
   legs(p, 0, {kick: [-24 + 34 * k, -19 + 20 * k], spread: 3 + 9 * k})
   ribbons(p, 26, 8)
   p.shut(hold(u, 0, .12, .6, .95))
  },
  // One wing gives out, the other fights on: the bird spirals down over the dead wing, hits the floor breast first,
  // bounces and lies there on its belly with the neck stretched out, one cheek and both wings limp on the floor.
  death(p, u) {
   const shock = hold(u, 0, .05, .08, .2), way = unit((u - .1) / .38), fall = way * way, limp = smooth((u - .47) / .13)
   const skid = 1 - (1 - unit((u - .48) / .16)) ** 2, hop = 3.2 * arc((u - .48) / .11) + .8 * arc((u - .59) / .07)
   const tilt = hold(u, .1, .36, .42, .56), late = smooth((u - .53) / .13), drag = smooth((u - .1) / .2), heading = 336 * mix(way, fall, .6) + 14 * skid
   p.move('heart', 0, 9 + 3 * shock, 2.5 * shock)
   p.turn('heart', 22 * shock - 34 * tilt - 2 * limp, heading, 62 * tilt + 6 * limp)
   p.turn('neck', 16 * shock + 14 * tilt - 80 * limp, -6 * late, -10 * tilt)
   p.move('neck', 0, .6 * limp, -4.4 * limp)
   p.turn('head', 14 * shock + 12 * tilt)
   p.move('head', 0, 0, -2.9 * late)
   lay(p, 'head', late, heading - 14, -3, 84)
   p.turn('jaw', -24 * hold(u, .02, .08, .5, .62) - 9 * late)
   wings(p, 6 * u, {only: [1], high: 21, deep: 33 * (1 - smooth((u - .3) / .16))})
   const flutter = 7 * wave(u, 0, 9) * hold(u, .1, .2, .4, .5)
   p.turn('wing_right', 0, 0, -(34 * shock + 46 * tilt + flutter))
   p.turn('tip_right', 0, 12 * tilt, -(20 * shock + 34 * tilt - flutter))
   p.turn('finger_right', 0, 0, -(12 * shock + 22 * tilt + flutter))
   const flop = smooth((u - .47) / .07), hands = smooth((u - .5) / .09)
   lay(p, 'wing_left', flop, heading + 4, 9, -30)
   lay(p, 'wing_right', flop, heading - 3, 7, 25)
   lay(p, 'tip_left', hands, heading - 14)
   lay(p, 'tip_right', hands, heading + 24)
   p.ease('finger_left', hands, 0, -6)
   p.ease('finger_right', hands, 0, 20)
   legs(p, .3 + .76 * smooth((u - .3) / .16))
   p.turn('tail', 14 * tilt + 13 * limp, -6 * limp)
   for (const s of sides) {
    p.turn('fan_' + side(s), 0, -s * 7 * drag)
    p.turn('streamer_' + side(s) + '_0', 20, s * (8 + 18 * drag))
    lay(p, 'streamer_' + side(s) + '_0', limp, heading + s * 20, 7, s * 65)
   }
   p.shut(smooth((u - .5) / .06))
   // The clip lands on its own as well, so what that leaves of a height is divided out again.
   const left = max(.05, 1 - unit(u / .72) ** 2)
   p.land(1 - (1 - fall) / left, u < .5 ? /heart|neck|head|jaw|wing|tip|finger|leg/ : /heart/)
   p.move('heart', 0, hop / left)
  }
 }
}
