import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, fall, hold, strike, ring, hit, death} from '../curves.mjs'
import {splayed, walk, stand, perch, paced} from '../gait.mjs'
import {matrix, apply, times, flip, plus, minus, cross, dot, place} from '../matrix.mjs'
import {blow, glance, blink} from './acts.mjs'
import {ramps} from '../tones.mjs'
import {hide, eye, ramp, tone, hash, world} from './coats.mjs'
import {limb} from './parts.mjs'

const {sin, cos, acos, asin, atan2, hypot, max, min, round, PI} = Math
// The joints of an arm at rest. The claw stands up from the wrist, leans forward and tips inward.
const shoulder = s => [s * 6.6, 7.2, -4.6], elbow = s => [s * 11, 6.4, -8.4], wrist = s => [s * 11.6, 9.4, -11.6]
const poise = s => ({pitch: -20, roll: s * 10})
const crown = [0, 14.4, -2.6], lean = 42, stock = 11
const spot = [0, crown[1] + stock * cos(lean * PI / 180), crown[2] + stock * sin(lean * PI / 180)]
function build({bone, box, within, drum}) {
 const beam = limb(box)
 bone('heart', 0, 8, 0, null)
 box('shell:belly', 0, 5.4, .3, 11, 2, 7)
 box('shell', 0, 7, .5, 14, 2, 9)
 box('shell', 0, 8.8, .9, 16, 3, 11)
 box('shell', 0, 8.7, -.4, 20, 2, 6)
 box('shell', 0, 10.8, .7, 13, 2, 9)
 box('shell', 0, 12.2, 1, 9, 2, 7)
 for (const s of sides) {
  within([s * 6.2, 8.7, -4], {yaw: -s * 32}, () => {
   box('shell', 0, 0, .4, 7, 2, 3)
   for (const x of [-2.4, 0, 2.4]) box('tooth', s * x, .2, -1.7, 2, 1, 2, {yaw: 45})
  })
  box('tooth', s * 10.2, 8.8, -1.2, 2, 1, 2, {yaw: 45})
 }
 // Face: a notched brow, two small feelers and a pair of mouth plates.
 box('shell', 0, 9.1, -4.6, 7, 3, 3)
 box('tooth', 0, 10, -6, 2, 1, 2, {yaw: 45})
 for (const s of sides) {
  bone('mouth_' + side(s), s * 1.6, 8, -5.4)
  box('mouth', s * 1.1, 6.8, -5.2, 2, 3, 1)
  bone('stalk_' + side(s), s * 3, 10, -5.4)
  beam('stalk', [s * 2.8, 9.6, -5.3], [s * 3.4, 13.2, -5.9], 2, 2)
  bone('eye_' + side(s), s * 3.4, 13.8, -6, 'stalk_' + side(s))
  box('eye', s * 3.4, 13.8, -6, 3, 3, 3)
 }
 for (const s of sides) {
  const big = s < 0, at = wrist(s), inner = s < 0 ? 2 : 0, outer = 2 - inner
  bone('arm_' + side(s), ...shoulder(s))
  beam('shell:arm', shoulder(s), elbow(s), 3, 3, 1)
  bone('forearm_' + side(s), ...elbow(s), 'arm_' + side(s))
  beam('shell:arm', elbow(s), at, 3, 3, 1)
  bone('claw_' + side(s), ...at, 'forearm_' + side(s))
  within(at, poise(s), () => {
   if (big) {
    box('claw', 0, 3, 0, 6, 5, 4)
    box('claw', s * .4, 3.4, 0, 4, 4, 5)
    box('claw:' + inner, s * 1.9, 7, 0, 3, 5, 3, {roll: -s * 8})
    box('claw:' + inner + ':tip', s * 1.8, 10, 0, 2, 3, 2, {roll: s * 16})
   } else {
    box('claw', 0, 2.4, 0, 5, 4, 3)
    box('claw:' + inner, s * 1.5, 5.8, 0, 2, 4, 2, {roll: -s * 8})
    box('claw:' + inner + ':tip', s * 1.4, 8.2, 0, 1, 2, 1, {roll: s * 14})
   }
  })
  const hinge = big ? [-s * 2, 5, 0] : [-s * 1.6, 4, 0]
  bone('pincer_' + side(s), ...plus(at, apply(matrix(-20, 0, s * 10), hinge)), 'claw_' + side(s))
  within(at, poise(s), () => {
   if (big) {
    box('claw:' + outer, -s * 2.7, 6.6, 0, 2, 4, 3, {roll: s * 14})
    box('claw:' + outer + ':tip', -s * 2.6, 9.4, 0, 2, 3, 2, {roll: -s * 20})
   } else {
    box('claw:' + outer, -s * 2, 5.4, 0, 1, 4, 2, {roll: s * 14})
    box('claw:' + outer + ':tip', -s * 2, 7.6, 0, 1, 2, 1, {roll: -s * 20})
   }
  })
 }
 for (const s of sides) for (const [i, z] of [-1.8, 1.7, 5.2].entries()) {
  const out = [-2.6, 1.2, 5][i], knee = [s * 12.4, 10.6, z + out * .5], tip = [s * 15.6, .3, z + out]
  const ankle = [0, 1, 2].map(k => knee[k] + (tip[k] - knee[k]) * .56)
  bone('leg_' + i + '_' + side(s), s * 6.4, 7.6, z)
  beam('leg', [s * 6.4, 7.6, z], knee, 2, 3, 1)
  bone('shin_' + i + '_' + side(s), ...knee, 'leg_' + i + '_' + side(s))
  beam('leg:shin', knee, ankle, 2, 2, 1)
  beam('spike', ankle, tip, 1, 1, 0)
 }
 // Gear: a coil of rope strapped to the shell and the spare anchor that leans on it.
 bone('gear', 0, 13, 5)
 drum('coil', [0, 14.8, 5.2], 8, 4)
 box('leather', 0, 14.4, 5.6, 9, 5, 2)
 for (const s of sides) box('gold', s * 4.6, 14.2, 5.6, 1, 3, 3)
 bone('line', 2.4, 15, 9, 'gear')
 beam('rope', [2.4, 15.4, 9], [3, 9.8, 9.6], 1, 1)
 box('rope', 3, 9.2, 9.6, 2, 2, 2)
 bone('anchor', ...spot)
 within(crown, {pitch: lean}, () => {
  box('iron', 0, 7, 0, 2, 13, 2)
  box('gold', 0, 0, 0, 3, 3, 3)
  box('gold', 0, stock, 0, 11, 1, 1)
  box('gold', 0, stock, 0, 3, 2, 3)
  for (const s of sides) {
   box('gold', s * 5.6, stock, 0, 2, 2, 2)
   beam('iron', [s, 0, 0], [s * 4.6, 1.4, 0], 2, 2, 1)
   beam('iron', [s * 4.6, 1.2, 0], [s * 6.6, 4.6, 0], 2, 2, 1)
   within([s * 6.8, 5.4, 0], {roll: s * 20}, () => {
    box('gold', -s * .6, 0, 0, 4, 2, 1)
    box('gold', -s * .2, 1.6, 0, 2, 2, 1)
   })
   box('gold', s * 2, 16, 0, 1, 3, 1)
   box('gold', 0, 16 + s * 2, 0, 5, 1, 1)
  }
 })
}

const coral = ramp('8e2a24 ae3a2c c9503a dc6a4a ea8a64 f5b08a')
const coats = {
 // Deep red flanks under a lighter back with cream speckles that thin out toward the rim.
 shell: hide((x, y, z, {side}, [part]) => {
  if (part === 'arm') return side === 5 ? ['cream', 3] : ['red', side === 4 ? 4 : 2.6]
  if (part === 'belly' || side === 5 || y < 6.4 + hash(round(x + z), 3) * .8) return ['cream', 3.6 - (hash(round(x), round(z), 6) > .7)]
  const back = y + (hash(round(x), round(z), 2) - .5) * 1.6 > 9.6 && side !== 1, speck = hash(round(x), round(z + y), 8)
  if (back && speck > .8 - .03 * (y - 9)) return ['cream', speck > .93 ? 4.6 : 3]
  return back ? [coral, 2.8 + (y > 11.6)] : ['red', (y < 8 ? 1.6 : 2.8) + (side === 1 && speck > .7)]
 }, {seed: 4, fleck: .1}),
 tooth: ({side, x, y, W, H}) => side === 5 ? ramps.red[1] : side === 4 ? coral[x + y === 0 ? 5 : 4 - (x + y) % 2] : coral[x % 2 ? 2 : 3],
 mouth: face => tone('cream', face.y === 0 ? 5 : face.y === face.H - 1 ? 1 : 3 + (face.x + face.side) % 2),
 stalk: ({side, x, y}) => coral[side === 4 ? 4 : max(0, 3 - (y + 1) % 2 * 2 + x % 2)],
 eye: eye('b8721a'),
 // The number is the side that faces the gap: a row of teeth runs along it, and the tips are pale.
 claw: world((face, [gap, tip]) => {
  const {side, x, y, W, H, at: [px, py, pz]} = face, near = side === 1 ? (gap === '0' ? x : W - 1 - x) : side === 3 ? (gap === '0' ? W - 1 - x : x) : 9
  if (gap && side === +gap) return tone('cream', y % 2 ? 2 : 4)
  if (gap && near === 0 && (y % 2 || tip)) return tone('cream', 4)
  if (tip) return tone('cream', side === 5 ? 1 : y === 0 ? 5 : 3 + (x + y) % 2)
  if (side === 5) return tone('cream', 2 + (x + y) % 2)
  const speck = hash(round(px * 1.1), round(py + pz), 5)
  if (!gap && side < 4 && y < 3 && speck > .84) return tone(coral, 4)
  return tone('red', 2.8 + (y === 0 ? 1.4 : y === H - 1 ? -1.2 : 0) + (side === 4 ? 1 : 0) + (speck < .2 ? -1 : speck > .7 ? 1 : 0) - (x === 0 || x === W - 1 ? .5 : 0))
 }),
 leg: (face, [part]) => {
  const {side, x, y, W, H} = face
  if (part && y === 0) return coral[side === 4 ? 4 : 3]
  if (part) return tone('red', 3.4 - y * .5 + x % 2 * .5 - (side === 5))
  return y < 2 && side < 4 ? coral[3 - y] : tone('red', 3 - (y > H - 3) - (hash(x, y, side) < .25) + (side === 1))
 },
 spike: ({side, x, y, H}) => tone('ink', side > 3 ? 1 : y === 0 ? 5 : y > H - 3 ? 0 : 3 - y % 2),
 iron: face => tone('slate', (face.side === 5 ? 1 : 2.4) + (face.y === 0 ? 2 : face.x === 0 ? 1.4 : 0) + (hash(face.x >> 1, face.y >> 1, face.side) > .72 ? 1 : 0)),
 // Rings of rope seen from above, stacked strands from the side.
 coil: world(({side, y, H, at: [x, , z]}) => {
  const r = hypot(x, z - 5.2), twist = floorMod(round(atan2(z - 5.2, x) * 7 + r * 2), 3)
  if (side === 4 && r < 1.3) return ramps.leather[1]
  if (side === 4) return ramps.hemp[Math.floor(r - .3) % 2 ? 4 + (twist === 0) : 2 + (twist === 0)]
  return ramps.hemp[(side === 5 ? 2 : [5, 3, 4, 2][y]) - (twist === 1)]
 })
}
const floorMod = (a, n) => (a % n + n) % n

const unit = v => { const size = hypot(...v); return v.map(c => c / size) }
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const basis = (along, across) => { const a = unit(along), c = unit(cross(a, across)); return flip([a, cross(c, a), c]) }
const swing = (from, to) => times(basis(...to), flip(basis(...from)))
// Writes a rotation as angles. They go on from the key before, so that a joint takes the short way between two keys,
// and start over near the rest pose.
const last = {}
function turn(p, name, m) {
 const own = [atan2(m[2][1], m[2][2]), asin(max(-1, min(1, -m[2][0]))), atan2(m[1][0], m[0][0])].map(v => v * 180 / PI)
 const near = m[0][0] + m[1][1] + m[2][2] > 2.7 ? [0, 0, 0] : last[name] ?? [0, 0, 0]
 const forms = [own, [own[0] + 180, 180 - own[1], own[2] + 180]].map(form => form.map((v, i) => v - 360 * round((v - near[i]) / 360)))
 const [here, there] = forms.map(form => hypot(...minus(form, near)))
 p.turn(name, ...last[name] = forms[+(there < here)])
}
const grips = Object.fromEntries(sides.map(s => {
 const m = matrix(-20, 0, s * 10)
 return [s, {mouth: plus(wrist(s), apply(m, [-s * .4, s < 0 ? 9 : 7.2, 0])), along: apply(m, [0, 1, 0]), across: apply(m, [-s, 0, 0])}]
}))
// Bends shoulder, elbow and wrist so that the gap of a claw reaches a point. `k` blends from the rest pose to a grip
// at `at` that points along `along`, with the shoulder slipped out of the shell a little.
// `shift` and `tilt` [pitch, yaw, roll] then move and turn the claw, and `raise` lifts the elbow.
function claw(p, s, {k = 0, at, along, across, shift = [0, 0, 0], tilt = [0, 0, 0], open = 0, raise = 0}) {
 const own = grips[s], S = shoulder(s), E = elbow(s), W = wrist(s), hand = minus(W, own.mouth)
 const pose = times(matrix(...tilt), k ? swing([own.along, own.across], [mix(own.along, along, k), mix(own.across, across, k)]) : matrix(0))
 const goal = plus(plus(k ? mix(own.mouth, at, k) : own.mouth, shift), apply(pose, hand))
 const a = hypot(...minus(E, S)), b = hypot(...minus(W, E)), slip = [s * 1.6 * k, .4 * k, -1.8 * k], line = minus(goal, plus(S, slip)), reach = min(hypot(...line), a + b - .05), axis = unit(line)
 const pole = plus(minus(E, mix(S, W, .5)), [0, raise, 0]), out = unit(minus(pole, axis.map(v => v * dot(axis, pole))))
 const lean = acos(max(-1, min(1, (a * a + reach * reach - b * b) / (2 * a * reach))))
 const joint = axis.map((v, i) => a * (v * cos(lean) + out[i] * sin(lean))), fore = minus(axis.map(v => v * reach), joint)
 const upper = swing([minus(E, S), minus(W, E)], [joint, fore]), lower = swing([minus(W, E), minus(E, S)], [fore, joint])
 turn(p, 'arm_' + side(s), upper)
 p.move('arm_' + side(s), ...slip)
 turn(p, 'forearm_' + side(s), times(flip(upper), lower))
 turn(p, 'claw_' + side(s), times(flip(lower), pose))
 p.turn('pincer_' + side(s), 0, 0, -s * open)
}
const legs = splayed(3, {parts: ['leg', 'shin']})
const eyes = (p, seconds, times, shut) => { for (const s of sides) blink(p, seconds, times, shut, 'eye_' + side(s)) }
const stalk = (p, s, pitch, yaw = 0, roll = 0) => p.turn('stalk_' + side(s), pitch, yaw, s * roll)
const chew = (p, amount) => { for (const s of sides) p.turn('mouth_' + side(s), 0, 0, s * amount) }

const reach = 5
const motion = {
 step: .05,
 trail: {
  stalk_left: {hz: 4.5, fade: .3, limit: 24}, stalk_right: {hz: 4.5, fade: .3, limit: 24},
  line: {hz: 2, fade: .2, limit: [6, 40, 40], hang: true}
 },
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'scuttle', length: .6, loop: true, travel: true, ...paced(.6, {reach, duty: .55})},
  {key: 'heave', length: 3.8, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  const t = 3.6 * u, clack = strike(u, .3, .035) + strike(u, .37, .035) + .8 * strike(u, .8, .035), tap = strike(u, .62, .04)
  const left = glance(u, .1, .15, .4, .48), right = glance(u, .5, .55, .72, .8)
  p.move('heart', .3 * wave(u, .1), .25 * wave(u, 0, 2) - .25)
  p.turn('heart', .8 * wave(u, .15, 2), 0, .8 * wave(u, .1))
  stalk(p, 1, -6 * left + 16 * right, -26 * left + 14 * right, 8 * left)
  stalk(p, -1, 12 * left - 6 * right, -12 * left + 30 * right, 8 * right)
  chew(p, 5 * wave(u, .2, 6) * hold(u, .42, .46, .54, .6) - 3 * hold(u, .4, .46, .54, .6))
  claw(p, -1, {shift: [.3 * wave(u, .2), .5 * wave(u, .1) + .8 * hold(u, .22, .28, .4, .5), 0], tilt: [0, 0, 5 * hold(u, .22, .28, .4, .5)], open: 10 * hold(u, .22, .28, .4, .5) - 24 * clack})
  claw(p, 1, {shift: [-.3 * wave(u, .3), .5 * wave(u, .45), 0], tilt: [3 * wave(u, .1), 0, 0], open: 6 * wave(u, .3) - 18 * tap})
  stand(p, legs)
  eyes(p, t, [.4, 1.9, 2.1, 3.2])
 },
 scuttle(p, u) {
  p.move('heart', 0, .22 * wave(u, .1, 2) - .9)
  p.turn('heart', -2 + .8 * wave(u, .1, 2), 1.6 * wave(u, .05), 1.2 * wave(u, .3))
  for (const s of sides) {
   stalk(p, s, -14 + 3 * wave(u, .2, 2), 0, 3)
   claw(p, s, {shift: [s * .4, .8 + .5 * wave(u, s * .25), .6 * wave(u, s * .25)], tilt: [6 + 4 * wave(u, s * .25), 0, 0], open: 5 + 7 * wave(u, s * .25)})
  }
  walk(p, u, legs, {reach, duty: .55, lift: 2.4})
 },
 heave(p, u) {
  // The stock of the anchor runs around the shoulders: `turn` is its angle behind the vertical, `far` its distance and
  // `crown` how far the crown has swung from straight below it to the front. It rests on the back, rises crown first,
  // comes down in front on the floor of the world and goes home over the eyes.
  const grab = smooth((u - .04) / .13) * (1 - smooth((u - .89) / .09)), grip = hold(u, .16, .19, .87, .9)
  const strain = hold(u, .18, .22, .25, .29), rise = smooth((u - .25) / .15), wind = hold(u, .41, .49, .51, .57), slam = fall((u - .51) / .06)
  const home = smooth((u - .7) / .18), bounce = ring(3.8 * u, 3.8 * .57, 3.4, 5), high = rise * (1 - slam), low = slam * (1 - home)
  const shake = wave(u, 0, 22) * hold(u, .36, .4, .48, .5)
  p.move('heart', 0, -1.2 * strain + .9 * high - .6 * low + 1.4 * bounce, .6 * strain + .4 * wind - .8 * low)
  const nod = 2 * strain + 4 * high + 3 * wind - 5 * low + 2.4 * bounce
  p.turn('heart', nod, 0, 1.6 * shake)
  const {m, t} = place({pivot: [0, 8, 0]}, p.pose.heart), floor = apply(flip(m), minus([0, 8.8, -18.6], t)), pivot = shoulder(0)
  const path = [spot, floor].map(v => [atan2(v[2] - pivot[2], v[1] - pivot[1]) * 180 / PI, hypot(v[1] - pivot[1], v[2] - pivot[2])])
  const [turned, far] = [0, 1].map(i => mix([mix([path[0][i]], [[8, 17][i]], rise)[0]], [path[1][i]], slam)[0] + (path[0][i] - path[1][i]) * home)
  const crowned = lean + (186 - lean) * rise + 16 * wind - (133 + nod) * slam + (lean - 53 + nod) * home + 46 * hold(u, .7, .77, .78, .88)
  const at = [0, pivot[1] + far * cos(turned * PI / 180) + .3 * strain, pivot[2] + far * sin(turned * PI / 180)]
  p.move('anchor', ...minus(at, spot))
  p.turn('anchor', crowned - lean)
  for (const s of sides) {
   const a = (52 + 40 * rise + 80 * slam - 120 * home) * PI / 180, along = [-s * .55, .84 * sin(a), .84 * cos(a)]
   claw(p, s, {k: grab, at: plus(at, [s * 6.4, 0, -.6]), along, across: [-s * .3, -along[2], along[1]],
    shift: [s * 2 * sin(PI * grab), sin(PI * grab), -3 * sin(PI * grab)], open: 12 * sin(PI * grab) - 14 * grip})
   stalk(p, s, 30 * hold(u, .02, .08, .16, .22) - 30 * hold(u, .22, .27, .32, .38) + 22 * hold(u, .33, .4, .5, .54) - 26 * hold(u, .53, .57, .68, .74) + 16 * hold(u, .72, .76, .8, .84) - 24 * hold(u, .81, .84, .88, .95), 0, 10 * low)
  }
  chew(p, -6 * hold(u, .56, .59, .66, .72))
  stand(p, legs)
  eyes(p, 3.8 * u, [.3, 3.5], .8 * strain + hold(u, .54, .565, .6, .64))
 },
 hit(p, u) {
  const k = blow(u)
  p.move('heart', 0, -1.4 * max(0, k), 1.6 * k)
  p.turn('heart', 6 * k, 0, 2 * k)
  for (const s of sides) {
   stalk(p, s, 34 * k, 0, 10 * k)
   claw(p, s, {shift: [-s * 1.6 * k, .6 * k, 2.2 * k], tilt: [14 * k, 0, 0], open: 12 * k})
  }
  chew(p, -8 * k)
  stand(p, legs)
  eyes(p, 0, [], hold(u, 0, .1, .55, .9))
 },
 death(p, u) {
  const shock = blow(min(1, u / .18)), sway = sin(14 * PI * u) * hold(u, .03, .1, .16, .28), drop = fall((u - .16) / .22)
  const thud = strike(u, .45, .07), rock = ring(1.8 * u, .69, 2, 3.2), rest = smooth((u - .36) / .24)
  p.move('heart', 0, 1.2 * thud, 1.4 * shock)
  p.turn('heart', 6 * shock + 2 * rock, 0, 3 * sway + 8 * rock)
  p.land(drop, /^heart$/)
  // The anchor sags back on its crown.
  const sag = 13 * rest + 3 * rock, arm = minus(spot, crown)
  p.turn('anchor', sag)
  p.move('anchor', ...minus(apply(matrix(sag), arm), arm))
  for (const s of sides) {
   stalk(p, s, 20 * shock - 40 * rest, s * -24 * rest, 34 * rest)
   claw(p, s, {shift: [s * .5 * rest, 1.5 * shock - (s < 0 ? 9.6 : 8.9) * rest, 2 * shock - 5 * rest], tilt: [-66 * rest, s * 10 * rest, 0], open: 10 * shock + 16 * rest, raise: 5 * drop})
  }
  chew(p, -8 * rest)
  for (const [i, {chain, s}] of legs.entries()) {
   const fold = smooth((u - .14 - .012 * i) / .3)
   perch(p, chain, {x: s * fold, z: (1 - i % 3) * 1.4 * fold})
  }
  eyes(p, 0, [], smooth((u - .5) / .1))
 }
}

export default {
 id: 'anchor_crab',
 story: 'A crab guards the spare anchor of the quay. It drops it on any airship that tries to leave without signing out.',
 role: 'Creature', health: 18, collision: {width: 1.4, height: 1}, yaw: .6, pitch: .3,
 egg: ['#b82e2e', '#eeb02e'], build, coats, motion
}
