import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, fall, hold, strike, knots, ring, range, spun, hit, death} from '../curves.mjs'
import {level} from '../gait.mjs'
import {matrix, apply, times, flip, minus, place} from '../matrix.mjs'
import {blow, glance} from './acts.mjs'
import {ramps} from '../tones.mjs'
import {ramp, tone, hash, world} from './coats.mjs'
import {limb} from './parts.mjs'

const {sin, cos, asin, atan2, abs, max, min, floor, round, hypot, PI} = Math
const eyeAt = [3.5, 23.6, -5.8], hub = [0, 20.4, -10.3], roll = [0, 15.6, 0]
// Each wing: where it is hinged, how far it is swept forward, its length and its chord.
const wing = {front: {at: [2.6, 26.1, -1.2], sweep: 5, long: 17, wide: 5}, rear: {at: [2.6, 25.2, 2.4], sweep: -16, long: 16, wide: 6}}
// The abdomen: width, length and slope of every segment. It sags behind the thorax and lifts its tip.
const abdomen = [[4, 3, 8], [3, 4, 5], [3, 4, 0], [2, 4, -8], [3, 3, -17]]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 22, 0, null)
 within([0, 22.6, 0], {pitch: -8}, () => {
  box('enamel', 0, 0, 0, 5, 8, 6)
  box('enamel', 0, .2, 0, 7, 5, 5)
  for (const z of [-1.9, 1.9]) {
   box('brass', 0, 0, z, 6, 9, 1)
   box('brass', 0, .2, z, 8, 6, 1)
  }
  box('guard', 0, 4.4, 0, 3, 2, 3)
  box('brass', 0, -.4, -3.3, 4, 5, 1)
 })
 box('ink', 0, 22, -4, 3, 3, 2)
 // Six thin legs fold around the telegram.
 for (const s of sides) for (const [i, [z, tip]] of [[-2, [3.4, 15.2, -1.9]], [0, [2, 16.9, 0]], [2, [3.2, 15.4, 1.9]]].entries()) {
  const hip = [s * 1.6, 19.8, z], knee = [s * (4.8 - i * .3), 18.4, z * 1.5]
  bone('leg_' + i + '_' + side(s), ...hip)
  beam('leg', hip, knee, 1, 1, 1)
  beam('leg', knee, [s * tip[0], tip[1], tip[2]], 1, 1, 1)
 }
 bone('mail', ...roll)
 box('paper', ...roll, 9, 3, 2)
 box('paper', ...roll, 9, 2, 3)
 box('ribbon', ...roll, 1, 4, 4)
 box('seal', 0, 15.6, -2.2, 3, 3, 1)
 // The head is mostly eyes: two glass balls of facets in brass rims, each with a lid that folds down over it.
 bone('head', 0, 22.4, -4.2)
 box('enamel', 0, 23.2, -4.6, 5, 5, 2)
 box('enamel:face', 0, 21.4, -6.4, 4, 4, 5)
 for (const s of sides) {
  const [x, y, z] = [s * eyeAt[0], eyeAt[1], eyeAt[2]]
  box('brass', x, y, z + 1.6, 7, 5, 1, {yaw: -s * 9})
  box('brass', x, y, z + 1.9, 5, 7, 1, {yaw: -s * 9})
  for (const [ahead, ...size] of [[0, 6, 4, 4], [.2, 4, 6, 4], [.1, 4, 4, 6]]) box('facets', x, y, z - ahead, ...size)
 }
 for (const s of sides) {
  const [x, y, z] = [s * eyeAt[0], eyeAt[1], eyeAt[2]]
  bone('lid_' + side(s), x, y, z, 'head')
  box('lid', x, y + 3.7, z - .8, 4, 1, 4)
  bone('feeler_' + side(s), s * .5, 25, -6, 'head')
  beam('ink', [s * .5, 25, -6], [s * 1.6, 28.6, -8.6], 1, 1)
 }
 bone('prop', ...hub, 'head')
 box('red', 0, hub[1], hub[2] + .4, 3, 3, 3)
 box('red', 0, hub[1], hub[2] - 1.3, 2, 2, 1)
 box('brass', 0, hub[1], hub[2] - 2, 1, 1, 1)
 for (const s of sides) box('vane:' + s, s * 3.1, hub[1], hub[2], 4, 2, 1, {pitch: s * 24})
 for (const s of sides) for (const [name, {at: [x, y, z], sweep, long, wide}] of Object.entries(wing)) {
  bone('wing_' + name + '_' + side(s), s * x, y, z)
  within([s * x, y, z], {yaw: s * sweep, roll: s * 5}, () => {
   box('brass', s * .6, 0, -.6, 2, 2, 2)
   box('ink', s * 5.2, 0, -1.6, 8, 1, 1)
   box('wing:' + name + ':' + s, s * (1 + long / 2), .1, wide / 2 - 2, 0, long, wide, {roll: 90})
  })
 }
 let [y, z] = [22.8, 2.8]
 for (const [i, [w, long, pitch]] of abdomen.entries()) {
  const tip = i === abdomen.length - 1, a = pitch * PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  within([0, y, z], {pitch}, () => {
   box(tip ? 'sting' : 'enamel:tail', 0, 0, long / 2, w, w, long)
   if (tip) for (const s of sides) box('ink', s * .9, .2, long, 1, 1, 2, {yaw: -s * 14})
   else box('brass', 0, 0, long, w + (w < 4), w + (w < 4), 1)
  })
  y -= long * sin(a)
  z += long * cos(a)
 }
}

const enamel = ramp('10202f 17364e 1f4f70 2f6d8d 5497b3 a9dbe8'), glass = ramp('15132c 20275a 32498c 4c7cc4 82b8ee eefaff')
const coats = {
 // Glossy enamel: a long highlight under the back, dark towards the belly, and pale dashes along the abdomen.
 enamel: world(({side, x, y, W, H, at: [px, py, pz]}, [part]) => {
  if (part === 'tail') {
   if (side % 2 === 0 && side < 4 && H > 1 && y === floor(H / 2) && x > 0 && x < W - 1) return ramps.lens[4]
   if (side === 4) return enamel[x === floor(W / 2) ? 5 : 3 + (hash(px, floor(pz), 2) > .7)]
   return enamel[side === 5 ? +(hash(x, y, 1) > .6) : y === 0 ? 4 : y === H - 1 ? 1 : 2 + (hash(floor(pz), y, side) > .7)]
  }
  if (part === 'face') return side === 4 ? enamel[3 + (x === 1 || x === W - 2)] : py < 20.6 ? ramps.cream[side === 5 ? 1 + (y % 2) : 4 - (x % 2)] : enamel[y === 0 ? 4 : 3 - (hash(x, y, side) > .7)]
  // Two slanting racing stripes run over the flanks.
  if (side % 2 === 0 && side < 4 && py > 20 && abs(pz - (py - 22.6) * .5) < .6) return ramps.cream[y === 0 ? 5 : 4 - (y % 3 === 2)]
  const glint = side < 4 && abs(py - 24.4 + pz * .15) < .5
  if (side === 5) return enamel[1 - (hash(floor(px), floor(pz), 4) > .7)]
  if (side === 4) return enamel[4 - (hash(floor(px), floor(pz), 5) > .7)]
  return enamel[glint ? 5 : max(0, min(4, floor(1 + (py - 18.4) * .42 + (hash(floor(px + pz), floor(py), 3) > .75))))]
 }),
 // Brass with rivets along its upper edge.
 brass: ({side, x, y, W, H}) => tone('gold', side === 5 ? 1 : side === 4 ? 5 - (x + y) % 3 % 2 : y === 0 ? 5 : y === H - 1 && H > 1 ? 1 : W > 4 && y === 2 && x % 3 === 1 ? 5 : 3 - (hash(x, y, side) < .35)),
 // Facets sit in offset rows. The dome is dark above and catches the sky below, with a glint on the outer upper side.
 facets: world(({side, x, at: [px, py, pz]}) => {
  const out = abs(px) - eyeAt[0], up = py - eyeAt[1], ahead = eyeAt[2] - pz
  if (ahead > 1.4 && out > 0 && out < 2 && up > 0 && up < 2 && out + up > 1.2) return glass[5]
  const across = side === 1 || side === 3 || side > 3 ? px : pz, row = floor(side > 3 ? pz : py), dot = (floor(across) + row & 1) === 0
  return glass[max(0, min(4, floor(2 - up * .7 + (dot ? .8 : 0) + (side === 4 ? 1 : side === 5 ? -1.2 : 0) - (side === 3 && x === 0))))]
 }),
 lid: ({side, x, y, H}) => side === 1 || side === 4 && y === H - 1 ? ramps.gold[3 + x % 2] : enamel[side === 4 ? 2 + y % 2 * 2 : 2 + x % 2],
 leg: ({side, y, H}) => ramps.ink[side === 4 || y === 0 ? 5 : y > H - 2 ? 1 : 3],
 // Printed strips on rolled paper. The ends show the turns of the roll.
 paper: ({side, x, y, W, H}) => {
  if (side === 0 || side === 2) return x === floor(W / 2) && y === floor(H / 2) ? ramps.leather[3] : ramps.cream[(x + y) % 2 ? 5 : 2]
  if (side === 5) return ramps.cream[2 - x % 2]
  return y === H - 1 ? ramps.cream[2 + (x % 3 === 0)] : y % 2 && x % 4 !== 1 ? ramps.cream[3] : ramps.cream[5 - (x % 5 === 0)]
 },
 ribbon: ({side, y}) => ramps.red[side === 5 ? 1 : 3 + y % 2],
 seal: ({side, x, y}) => side !== 1 ? ramps.red[1 + (x + y) % 2] : ramps.red[x === 1 && y === 1 ? 5 : x === 1 || y === 1 ? 4 : 1],
 // Red and cream bands from hub to tip, the same on both blades.
 vane: ({side, x, W}, [s]) => {
  if (side === 0 || side === 2) return ramps.red[2]
  const along = (side === 3) === (s > 0) ? W - 1 - x : x
  return along % 2 ? ramps.red[side === 5 ? 2 : 4] : ramps.cream[side === 5 ? 3 : 5]
 },
 sting: ({side, x, y, W, H}) => tone('red', side === 5 ? 1 : side === 4 ? 4 + (x === 1) : 4 - y - (x === W - 1) + (hash(x, y, side) > .7)),
 // A membrane with a dark leading edge, long veins, staggered cross veins, a red mark by the tip and a navy hem.
 wing: world(({side, at: [px, , pz]}, [name, s]) => {
  if (side % 2 || side > 3) return
  const {at: [x, , z], sweep, long, wide} = wing[name], a = sweep * PI / 180, lx = px * s - x, lz = pz - z
  const along = lx * cos(a) - lz * sin(a) - 1, chord = lx * sin(a) + lz * cos(a) + 2, left = long - along
  const front = left < 1.2 ? 1.6 : left < 2.4 ? .6 : 0, back = min(wide - (left < 1.2 ? 1.6 : left < 3.4 ? .8 : 0), 1.8 + along * (name === 'rear' ? .9 : .5))
  if (chord < front || chord > back) return
  const row = floor(chord), column = floor(along)
  if (left < 1.4 || left < 3.4 && chord > back - 1) return ramps.navy[left < 1.4 ? 1 : 2]
  if (row < 2 && left > 3 && left < 6.2) return ramps.red[row ? 4 : 2]
  if (row === 0) return ramps.navy[column % 6 === 5 ? 3 : 0]
  if (chord > back - .9) return ramps.lens[1]
  if (row === 2 && column < long * .7) return ramps.lens[2]
  return ramps.lens[(column + (row > 2) * 2) % 4 === 0 ? 1 : row === 1 ? 5 : 4]
 })
}

const wings = sides.flatMap(s => Object.keys(wing).map(name => ({name: 'wing_' + name + '_' + side(s), s, rear: name === 'rear'})))
// Fore and hind wings beat against each other. One beat lasts four keys, so its top and bottom always show.
function flap(p, u, beats, {amount = 24, rest = 2, twist = 10, bias = 0} = {}) {
 for (const {name, s, rear} of wings) {
  const beat = wave(u, rear ? .5 : 0, beats), turn = wave(u, rear ? .25 : -.25, beats)
  p.turn(name, twist * turn, 0, s * (rest + bias * s + amount * beat))
 }
}
const spin = (p, turns) => p.turn('prop', 0, 0, 360 * turns)
// The abdomen bends as one curve while a ripple runs down it.
const tail = (p, u, {pitch = 0, yaw = 0, ripple = 0, sway = 0, cycles = 1} = {}) => {
 for (const i of range(abdomen.length)) p.turn('tail_' + i, pitch / 3 + ripple * wave(u, .09 * i, cycles), yaw / 3 + sway * wave(u, .1 * i + .2, cycles))
}
const lids = (p, t, times = [], shut = 0) => {
 const down = max(shut, 0, ...times.map(at => 1 - abs(t - at) / .11))
 for (const s of sides) p.turn('lid_' + side(s), -72 * down)
}
const legs = (p, turn) => { for (const s of sides) for (const i of range(3)) p.turn('leg_' + i + '_' + side(s), ...turn(i, s)) }
// A rotation as angles, in the form and the turn nearest to a guess, so that a spinning part never flips.
const near = (m, guess) => {
 const own = [atan2(m[2][1], m[2][2]), asin(max(-1, min(1, -m[2][0]))), atan2(m[1][0], m[0][0])].map(v => v * 180 / PI)
 const forms = [own, [own[0] + 180, 180 - own[1], own[2] + 180]].map(form => form.map((v, i) => v - 360 * round((v - guess[i]) / 360)))
 const [here, there] = forms.map(form => hypot(...minus(form, guess)))
 return forms[+(there < here)]
}
const dash = (u, from, to) => 1 - (1 - max(0, min(1, (u - from) / (to - from)))) ** 2

const spring = (hz, limit) => ({hz, fade: .26, limit, death: {limit: limit * .5}})
const motion = {
 step: .05,
 trail: {
  tail_1: spring(1.8, 16), tail_2: spring(2.1, 18), tail_3: spring(2.4, 20), tail_4: spring(2.8, 24),
  feeler_left: {hz: 5, fade: .3, limit: 10}, feeler_right: {hz: 5, fade: .3, limit: 10}
 },
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'cruise', length: .8, loop: true, travel: true},
  {key: 'dart', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // It hangs in the air, slips aside and corrects itself while the head stays level.
  const slip = knots(u, [[.1, 0], [.18, 1.8], [.4, 1.8], [.48, -1], [.72, -1], [.8, 0]]), left = glance(u, .2, .25, .36, .44), right = glance(u, .52, .57, .68, .76)
  const bank = -7 * hold(u, .09, .13, .15, .2) + 9 * hold(u, .39, .43, .45, .5) - 5 * hold(u, .71, .75, .77, .82)
  p.move('heart', slip, .7 * wave(u, .05, 2) + .5 * wave(u, .3), .6 * wave(u, .2))
  p.turn('heart', 1.6 * wave(u, .2, 2), 3 * right - 3 * left, bank)
  level(p, 'head', 2 * wave(u, .4) - 5 * left, -22 * left + 24 * right, -6 * left + 7 * right)
  tail(p, u, {pitch: -4 * wave(u, .1), ripple: 1.6, sway: 1.4})
  legs(p, (i, s) => [0, 0, s * 9 * strike(u, .3 + .3 * (i % 2) + (s > 0 ? .06 : 0), .03)])
  spin(p, 8 * u)
  flap(p, u, 16)
  lids(p, 3.2 * u, [.55, 1.55, 1.8, 2.75])
 },
 cruise(p, u) {
  p.move('heart', .5 * wave(u, .1), .6 * wave(u, 0) + .3 * wave(u, .2, 2))
  p.turn('heart', -13 + 1.6 * wave(u, .2), 1.4 * wave(u, .3), 3 * wave(u, .35))
  level(p, 'head', -4 + 1.2 * wave(u, .3), 0, .8 * wave(u, .35))
  tail(p, u, {pitch: -3, ripple: 2.6, sway: 1.6})
  legs(p, (i, s) => [-8, 0, 0])
  p.turn('mail', -4)
  spin(p, 2 * u)
  flap(p, u, 4, {amount: 28, twist: 16, rest: 4})
 },
 dart(p, u) {
  // Freeze, zip left, freeze, zip back past the start, settle. The bank leads each dash and brakes it.
  const still = hold(u, .02, .06, .12, .15) + hold(u, .26, .3, .46, .49), away = dash(u, .15, .23), back = dash(u, .49, .58), settle = smooth((u - .62) / .14)
  const ready = hold(u, .06, .12, .14, .17), again = hold(u, .4, .46, .48, .51), rush = strike(u, .18, .05) + strike(u, .53, .055)
  p.move('heart', -1.4 * ready + 11 * away + 1.4 * again - 14.5 * back + 3.5 * settle, -1.2 * ready - 1 * again + 2 * away - 2 * settle + .5 * wave(u, 0, 2) * smooth((u - .7) / .2), .8 * (ready + again))
  const bank = -34 * hold(u, .13, .165, .185, .22) + 22 * hold(u, .2, .235, .25, .33) + 40 * hold(u, .47, .505, .525, .56) - 24 * hold(u, .54, .58, .6, .68) + 7 * hold(u, .64, .7, .72, .82)
  p.turn('heart', -5 * rush + 4 * hold(u, .2, .24, .26, .32) + 5 * hold(u, .55, .59, .61, .68), -12 * hold(u, .1, .17, .3, .42) + 15 * hold(u, .44, .51, .6, .74), bank)
  level(p, 'head', -4 * rush, -20 * hold(u, .04, .08, .2, .28) + 23 * hold(u, .36, .4, .56, .66), .75 * bank)
  tail(p, u, {pitch: 6 * rush - 6 * still, ripple: 1.4 * smooth((u - .7) / .15) * (1 - smooth((u - .9) / .1))})
  legs(p, () => [-10 * rush, 0, 0])
  spin(p, 8 * u + smooth((u - .12) / .14) + smooth((u - .46) / .14))
  flap(p, u, 16, {amount: 24 - 12 * still + 8 * rush, bias: bank * .1})
  lids(p, 3.2 * u, [.3, 1.3, 2.5])
 },
 hit(p, u) {
  const k = blow(u)
  p.move('heart', .8 * k, 1.4 * k, 3 * k)
  p.turn('heart', 16 * k, 8 * k, 14 * k)
  p.turn('head', -10 * k, -14 * k)
  tail(p, u, {pitch: 26 * k})
  legs(p, (i, s) => [0, 0, s * 12 * k])
  spin(p, u)
  flap(p, u, 2, {amount: 24 - 10 * k, rest: 2 + 24 * k})
  lids(p, 0, [], hold(u, 0, .12, .5, .9))
 },
 death(p, u) {
  // The engine coughs and dies, the body spirals down and skids to rest. The telegram drops out and rolls away.
  const shock = blow(min(1, u / .2)), t = max(0, min(1, (u - .12) / .42)), down = t ** 1.7, rest = smooth((u - .53) / .14), hop = max(0, sin(PI * (u - .54) / .12)) * (u > .54 && u < .66)
  const turned = 400 * (.5 * t + .5 * t * t) - 20 * (1 - smooth((u - .54) / .2)) * (t === 1) - 20 * t * (t < 1), swirl = 5 * sin(PI * t), cough = strike(u, .2, .03) - strike(u, .32, .03)
  p.move('heart', swirl * sin(2 * PI * t), 2 * shock, 2.4 * shock + swirl * cos(2 * PI * t))
  p.turn('heart', 12 * shock - 24 * hold(t, .1, .5, .8, 1) + 3 * hop, turned, 22 * hold(t, 0, .4, .8, 1) + 6 * rest + 5 * ring(2 * u, 1.08, 3, 6))
  p.turn('head', -12 * shock - 8 * rest, 0, -10 * rest)
  tail(p, u, {pitch: 22 * shock - 20 * hold(t, .1, .5, .8, 1)})
  for (const [i, v] of [10, 4, -4, -8, 12].entries()) p.turn('tail_' + i, v * rest)
  legs(p, (i, s) => [(1 - i) * 24 * rest, 0, s * (20 * shock + 62 * smooth((u - .4) / .14))])
  spin(p, spun(u, 4, .74) + .06 * cough + .03 * rest)
  for (const {name, s, rear} of wings) {
   const weak = 1 - smooth((t - .3) / .7), limp = s > 0 ? .7 : 1
   p.turn(name, 10 * weak * wave(u, rear ? .25 : -.25, 10), s * (rear ? -6 : 8) * rest, s * ((rear ? -22 : 22) * limp * weak * sin(20 * PI * u) + 26 * t * (1 - rest) - (rear ? 23 : 24) * rest + 6 * hop))
  }
  p.land(down, /^(heart|head|prop|leg|tail)/)
  p.move('heart', 0, 1.6 * hop)
  // Just above the floor the telegram slips out of the legs. It keeps the turn of the body and rolls on ahead of it.
  const free = smooth((u - .4) / .04), run = 1 - (1 - max(0, min(1, (u - .4) / .36))) ** 2.4, far = 3 + 15 * run, way = 6 * PI / 180, rolled = -360 * run
  const {m, t: at} = place({pivot: [0, 22, 0]}, p.pose.heart), bounce = max(0, sin(PI * (u - .49) / .09)) * (u < .58)
  const spot = [-far * sin(way), 2 + 6 * (1 - fall((u - .4) / .09)) + 1.6 * bounce + .8 * abs(sin(rolled * PI / 90)), -far * cos(way)]
  p.turn('mail', ...near(times(flip(m), matrix(rolled, turned)), [rolled, 0, 0]).map(v => v * free))
  p.move('mail', ...minus(apply(flip(m), minus(spot, at)), roll).map(v => v * free))
  lids(p, 0, [], .7 * hold(u, 0, .03, .1, .16) + smooth((u - .6) / .1))
 }
}

export default {
 id: 'rotor_dragonfly',
 story: 'A dragonfly fitted itself with a nose propeller and now outruns the express. It carries urgent telegrams only.',
 role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .7, pitch: .4, floats: true,
 egg: ['#1f475e', '#acd0f6'], build, coats, motion
}
