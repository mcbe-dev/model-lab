import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {step, level, paced} from '../gait.mjs'
import {blink, lids, through, trail} from '../poses.mjs'
import {trim, strap, joint, lens} from '../finish.mjs'
import {ramps, metal, noise, pick, molten} from '../brushes.mjs'
import {rotate, transforms, vertices} from '../rig.mjs'
import {side} from '../../_build/sides.mjs'

const {atan2, asin, acos, hypot, sqrt, max, min, sin, cos, PI, round} = Math
const {iron, slate, steel, ivory, copper, lava} = ramps
const deg = 180 / PI

// The runner lies in the top face between two iron banks. Slag ribs split the melt into bands.
function sprueRunner(f) {
 const {x, y, W, H, side} = f
 if (side !== 4) return metal(iron, 2, f)
 const bank = min(x, W - 1 - x), rib = (y + 1) % 3 === 0
 if (bank === 0) return iron[noise(x, y, f, 3) > .5 ? 1 : 0]
 if (rib) return iron[(x + y) % 2]
 return molten(f, bank === 1 ? 1.4 : 2.6)
}
// Bright slug that rises out of the runner.
function sprueSlug(f) {
 const {x, y, W, H, side} = f
 if (side === 4) return pick(lava, 5 + (noise(x, y, f, 5, 1) > .5 ? 1 : 0) - (x === 0 || x === W - 1 ? 1 : 0))
 return pick(lava, 3.6 + noise(x, y, f, side, 1) * 1.4)
}
// Hot joint between two castings: molten metal behind dark ribs.
function sprueSeam(f) {
 const {x, y, W, H, side} = f
 if (side === 5) return iron[noise(x, y, f, 5) > .5 ? 2 : 1]
 return (side % 2 ? x : y) % 2 && side !== 4 ? iron[0] : molten(f, 1.1)
}
// Blunt snout with two nostrils high on the front.
function sprueSnout(f) {
 const {x, y, W, side} = f
 return side === 1 && y === 0 && (x === 1 || x === W - 2) ? iron[0] : metal(slate, 2, f)
}
// Bellows skin with copper folds.
function sprueThroat(f) {
 const {x, y, W, H, side} = f
 const fold = side === 0 || side === 2 ? x : y
 return pick(ivory, (fold % 2 ? 1 : 3) + (noise(x, y, f, side) > .7 ? 1 : 0))
}

export const styles = {trim, strap, joint, lens, sprueRunner, sprueSlug, sprueSeam, sprueSnout, sprueThroat}

// A bar between two points in space. Its long side follows the line and the ends run `over` past it.
function bar(box, paint, a, b, w, t, over = 0) {
 const d = b.map((v, i) => v - a[i]), length = hypot(...d), size = max(1, round(length + over))
 const at = a.map((v, i) => v + d[i] / 2)
 if (Math.abs(d[0]) > Math.abs(d[1])) {
  const s = Math.sign(d[0])
  box(paint, ...at, size, w, t, {yaw: -s * asin(d[2] / length) * deg, roll: atan2(s * d[1], s * d[0]) * deg})
 } else box(paint, ...at, w, size, t, {pitch: asin(-d[2] / length) * deg, roll: atan2(d[0], -d[1]) * deg})
}

const slugs = [['chest', -9.6], ['chest', -6.2], ['heart', -1.6], ['heart', 1.6], ['hips', 5.6], ['hips', 8.8], ['tail_0', 13.4]]

export function model(creature) {
 const {bone, box} = creature('sprue_salamander', {
  story: 'It sleeps in the sprue channels after a pour and wakes when the metal sets. The bands on its back glow brighter the longer it basks.',
  role: 'Creature', health: 16, collision: {width: .8, height: .6}, yaw: .75, pitch: .36
 })
 // Every part of the trunk is a trough: a core with the runner between two iron banks, and enamel on the flanks.
 bone('heart', 0, 4.4, 0, null)
 box('sprueRunner', 0, 3.9, 0, 4, 4, 6)
 box('sprueSeam', 0, 3.9, 0, 6, 3, 10)
 for (const s of sides) {
  box('iron', s * 3, 4.4, 0, 2, 5, 6)
  box('guard', s * 4.9, 4.2, 0, 1, 4, 6, {roll: s * 10})
 }
 bone('chest', 0, 4.4, -3.6)
 box('sprueRunner', 0, 4.1, -7.7, 4, 4, 7)
 for (const s of sides) {
  box('iron', s * 3.5, 4.6, -7.7, 3, 5, 7)
  box('trim', s * 5.6, 5, -7.7, 1, 4, 6, {roll: s * 10})
 }
 bone('hips', 0, 4.4, 3.6)
 box('sprueRunner', 0, 3.9, 7.2, 4, 4, 6)
 for (const s of sides) {
  box('iron', s * 3, 4.4, 7.2, 2, 5, 6)
  box('trim', s * 4.9, 4.8, 7.2, 1, 4, 6, {roll: s * 10})
 }

 bone('neck', 0, 4.6, -11.2, 'chest')
 box('iron', 0, 4.4, -12.4, 6, 4, 4)
 box('copper', 0, 4.4, -12.4, 7, 5, 1)
 bone('throat', 0, 3.4, -13.4, 'neck')
 box('sprueThroat', 0, 2.5, -14.2, 5, 2, 4)
 bone('head', 0, 4.6, -13.4, 'neck')
 box('iron', 0, 5, -17, 10, 3, 6)
 box('red', 0, 7, -16.4, 6, 1, 6)
 box('iron', 0, 4.7, -21.2, 8, 3, 3)
 box('sprueSnout', 0, 4.9, -23, 6, 2, 1)
 for (const s of sides) {
  box('iron', s * 3.8, 6.9, -17.6, 3, 2, 3)
  box('red', s * 3.8, 8.5, -18, 4, 1, 4, {roll: -s * 9})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.7, 7.2, -19.2, 'head')
  box('lens', s * 3.7, 7.2, -19.2, 2, 2, 1)
 }
 bone('jaw', 0, 3.2, -14.8, 'head')
 box('ivory', 0, 2.7, -18.4, 9, 1, 7)
 bone('tongue', 0, 4.4, -18, 'head')
 box('lava', 0, 4.4, -19.6, 2, 1, 5)

 // The tail tapers over four joints.
 bone('tail_0', 0, 4.2, 10.6, 'hips')
 box('sprueRunner', 0, 3.8, 13.6, 4, 3, 6)
 for (const s of sides) box('iron', s * 2.5, 4.2, 13.6, 1, 4, 6)
 bone('tail_1', 0, 3.8, 16.8, 'tail_0')
 box('iron', 0, 3.8, 19.6, 4, 3, 6)
 box('trim', 0, 5.6, 19.6, 3, 1, 5)
 bone('tail_2', 0, 3.6, 22.6, 'tail_1')
 box('stripes', 0, 3.4, 25.2, 3, 3, 6)
 bone('tail_3', 0, 3.3, 28.2, 'tail_2')
 box('red', 0, 3.2, 30.4, 2, 2, 5)

 for (const [i, [parent, z]] of slugs.entries()) {
  const y = parent === 'chest' ? 5.2 : parent === 'tail_0' ? 4.4 : 5
  bone('band_' + i, 0, y, z, parent)
  box('sprueSlug', 0, y, z, 3, 1, 2)
 }
 for (const [end, z] of [['front', -7.9], ['rear', 7.2]]) {
  bone('steam_' + end + '_0', 0, 7.4, z, end === 'front' ? 'chest' : 'hips')
  box('steam', 0, 7.4, z, 2, 2, 2)
 }

 for (const s of sides) for (const [end, parent, dir, out] of [['front', 'chest', -1, 22], ['rear', 'hips', 1, 38]]) {
  const x = v => s * v, z = v => dir < 0 ? -8.4 + v : 7.6 + v, name = '_' + end + '_' + side(s)
  const shoulder = [x(4.4), 4.2, z(0)], elbow = [x(8.4), 5, z(-dir * 1.2)], wrist = [x(10), 1.6, z(dir * .8)]
  bone('leg' + name, ...shoulder, parent)
  bar(box, 'guard', shoulder, elbow, 3, 3, 1)
  bone('shin' + name, ...elbow, 'leg' + name)
  box('joint', x(8.6), 5, elbow[2], 3, 3, 3)
  bar(box, 'iron', elbow, wrist, 2, 2, 1)
  bone('foot' + name, ...wrist, 'shin' + name)
  const palm = [wrist[0] + x(.3), .8, wrist[2] - .6]
  box('slate', ...palm, 3, 1, 3, {yaw: -s * out})
  for (const [spread, from] of [[-36, 1.7], [0, 1.6], [36, 1.7]]) {
   const a = (out + spread) / deg, at = from + 1
   box('ivory', palm[0] + s * sin(a) * at, .5, palm[2] - cos(a) * at, 1, 1, 2, {yaw: -s * (out + spread)})
  }
 }
}

const legs = sides.flatMap(s => [['front', 'chest', 0], ['rear', 'hips', .5]].map(([end, parent, at]) =>
 ({s, end, parent, name: '_' + end + '_' + side(s), at: s > 0 ? at : .5 - at})))
const plus = (a, b) => a.map((v, i) => v + b[i])
const minus = (a, b) => a.map((v, i) => v - b[i])
const scaled = (a, k) => a.map(v => v * k)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = a => scaled(a, 1 / hypot(...a))
const across = (a, line) => minus(a, scaled(line, dot(a, line)))
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
// The axes of a limb that points along `line` and folds in the plane with the normal `n`.
const limb = (line, n) => [unit(line), n, cross(unit(line), n)]
const turned = (from, to) => axes.map((_, r) => axes.map((_, c) => dot(to.map(a => a[r]), from.map(a => a[c]))))
const within = (a, b) => axes.map((_, r) => axes.map((_, c) => dot(a.map(row => row[r]), b.map(row => row[c]))))
function aim(p, name, m) {
 p.turn(name)
 p.pose[name].rotation = [-atan2(m[2][1], m[2][2]) * deg, asin(max(-1, min(1, -m[2][0]))) * deg, -atan2(m[1][0], m[0][0]) * deg]
}
// Sets a sprawled foot on the floor. `x` counts outward from its rest spot, `z` backward, `y` is the height of its
// lowest corner. Elbow and knee stay above the line from hip to wrist; `flat` lays them down in front of it.
function sprawl(p, {name, parent, s}, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, flat = 0} = {}) {
 const [hip, joint, wrist] = ['leg', 'shin', 'foot'].map(part => p.bones.find(b => b.name === part + name).pivot)
 const sole = vertices(p.bones, undefined, b => b.name === 'foot' + name).map(v => minus(v, wrist))
 const turn = v => rotate(v, [pitch / deg, s * yaw / deg, 0]), low = min(...sole.map(v => turn(v)[1]))
 const contact = [0, -wrist[1], (pitch < 0 ? min : max)(...sole.map(v => v[2]))], shift = minus(contact, turn(contact))
 const goal = [wrist[0] + s * x + shift[0], y - low, wrist[2] + z + shift[2]]
 const to = transforms(p.bones, p.pose)[parent], origin = to([0, 0, 0])
 const wide = minus(axes.map(a => dot(to(a, true), minus(goal, origin))), hip)
 const upper = minus(joint, hip), lower = minus(wrist, joint), a = hypot(...upper), b = hypot(...lower)
 const d = min(a + b - .02, hypot(...wide)), line = unit(wide), along = (a * a - b * b + d * d) / (2 * d)
 const rest = unit(across(upper, unit(minus(wrist, hip))))
 const pole = unit(across(plus(scaled(rest, 1 - flat), [0, 0, -flat]), line))
 const elbow = plus(scaled(line, along), scaled(pole, sqrt(max(0, a * a - along * along)))), hand = scaled(line, d)
 const n = unit(cross(upper, lower)), m = unit(cross(pole, line))
 const thigh = turned(limb(upper, n), limb(elbow, m)), shin = turned(limb(lower, n), limb(minus(hand, elbow), m))
 aim(p, 'leg' + name, thigh)
 aim(p, 'shin' + name, within(thigh, shin))
 level(p, 'foot' + name, pitch, s * yaw)
}
const plant = (p, spot = () => ({})) => legs.forEach(leg => sprawl(p, leg, spot(leg)))
const tails = [0, 1, 2, 3].map(i => 'tail_' + i)
// A bright slug rises through the runner and widens to its banks.
const glow = (p, heat) => slugs.forEach((_, i) => {
 const k = heat(i)
 p.move('band_' + i, 0, .95 * k)
 p.grow('band_' + i, 1 + .28 * k, 1, 1 + .28 * k)
})
const swell = (p, k) => p.grow('throat', 1 + .1 * k, 1 + .5 * k, 1 + .06 * k)

const gait = {reach: 8, duty: .62, lift: 2, peel: 26, curl: 6, toe: 12}
const long = {idle: 4, crawl: .8, bask: 3.2, death: 2.4}
export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'crawl', length: long.crawl, loop: true, travel: true, extra: paced(long.crawl, gait)},
  {key: 'bask', length: long.bask, gesture: true}, hit, death(long.death)
 ],
 idle(p, u) {
  const t = u * long.idle
  const look = through(u, [[0, 0], [.08, 0], [.17, 1], [.36, 1], [.47, -.85], [.68, -.85], [.8, 0], [1, 0]])
  const rise = hold(u, .06, .17, .34, .46) + .55 * hold(u, .4, .5, .66, .8), flick = hold(t, 1.95, 2.1, 2.15, 2.3) + hold(t, 2.35, 2.5, 2.55, 2.7)
  p.move('heart', .7 * wave(u, .05), -.35 + .4 * breath(2 * u), .3 * wave(u, .3))
  p.turn('heart', 0, 2.5 * wave(u, .12), 1.2 * wave(u, .3))
  p.turn('chest', 1.5 * wave(2 * u, .1) + 2 * rise, 7 * wave(u))
  p.turn('hips', 1.2 * wave(2 * u, .35), -7 * wave(u, .22))
  p.turn('neck', 7 * rise, 9 * look - 4 * wave(u, .08))
  p.turn('head', 6 * rise + 1.5 * wave(2 * u, .3), 15 * look - 3 * wave(u, .1), 5 * look)
  p.turn('jaw', -7 * flick)
  p.move('tongue', 0, -1.5 * flick, -4 * flick)
  swell(p, breath(8 * u) * (1 - .7 * rise))
  trail(p, tails, i => [-1.5 * i * breath(u - .1 * i), (6 + 5 * i) * wave(u, .32 + .12 * i) + (i > 1 ? 8 * wave(2 * u, .1 * i) : 0)])
  glow(p, i => smooth(1.6 * breath(2 * u - .11 * i) - .5))
  blink(p, t, [.4, 1.7, 3.3])
  plant(p)
 },
 crawl(p, u) {
  // The girdles swing against each other, so each shoulder and hip goes forward together with its foot.
  const bend = lag => wave(u, lag - .21), swing = i => (i ? 13 + 4 * i : 13) * -bend(.03 + .15 * i)
  p.move('heart', 1.1 * bend(0), -.2 + .3 * wave(2 * u, .1))
  p.turn('heart', 0, 1.5 * bend(.25), 2 * wave(u, .05))
  p.turn('chest', 1.5 * wave(2 * u, .2), 13 * bend(0), -1.5 * wave(u, .05))
  p.turn('hips', -1.2 * wave(2 * u, .3), -13 * bend(.03), -1.5 * wave(u, .05))
  p.turn('neck', 2 + 1.5 * wave(2 * u, .35), -8 * bend(.04))
  level(p, 'head', 3 + 1.5 * wave(2 * u, .45), 3 * bend(.2), 0)
  swell(p, .5 * breath(2 * u))
  trail(p, tails, i => [1.2 * wave(2 * u, .1 * i), swing(i + 1) - swing(i)])
  glow(p, i => smooth(1.6 * breath(2 * u - .12 * i) - .5))
  plant(p, ({s, end, at}) => {
   const {y, z, pitch, planted} = step(u - at, gait), air = planted ? 0 : sin(PI * (((u - at) % 1 + 1) % 1 - gait.duty) / (1 - gait.duty))
   return {x: 1.1 * air, y, z: z + (end === 'front' ? -.4 : -1), pitch, yaw: 10 * air}
  })
 },
 bask(p, u) {
  const t = u * long.bask, lie = hold(t, 0, .4, 2.75, 3.15), arch = hold(t, .55, 1.1, 2.2, 2.7)
  const chin = hold(t, .15, .42, .5, .8) + hold(t, 2.45, 2.72, 2.8, 3.1), sway = arch * wave(t / 1.1, .2)
  p.turn('heart', 15 * arch, 0, 1.5 * sway)
  p.turn('chest', 14 * arch, 5 * sway)
  p.turn('hips', -15 * arch, -3 * sway)
  p.turn('neck', 7 * arch - 3 * chin, 4 * sway)
  p.turn('head', 8 * arch, 3 * sway, 9 * arch * wave(t / 1.1, .35))
  p.turn('jaw', -6 * hold(t, 2.15, 2.35, 2.45, 2.7))
  swell(p, .9 * arch - .4 * chin)
  // The heat runs down the back and the tail lifts when it arrives.
  const arrive = hold(t, 1.65, 2.1, 2.3, 2.95)
  trail(p, tails, i => [-(2 + 5 * i) * arrive, (3 + 3 * i) * lie * wave(t / 1.6, .15 * i) + (i > 1 ? 24 * arrive : 0)])
  glow(p, i => hold(t, .95 + .14 * i, 1.12 + .14 * i, 2.35 + .06 * i, 2.7 + .06 * i))
  p.grow('steam_front_0', hold(t, 1.1, 1.3, 2.2, 2.4))
  p.grow('steam_rear_0', hold(t, 1.6, 1.8, 2.4, 2.6))
  lids(p, 1 - hold(t, .2, .45, 2.75, 2.95))
  p.move('heart', 0, -.2 * (1 - lie))
  p.land(lie, /heart|hips|tail/)
  plant(p)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 1.2 * k, -.2 - .5 * k, 1.8 * k)
  p.turn('heart', 3 * k, 0, 3 * k)
  p.turn('chest', 7 * k, 11 * k)
  p.turn('hips', -3 * k, -12 * k)
  p.turn('neck', 6 * k, 8 * k)
  p.turn('head', 8 * k, 9 * k, 10 * k)
  p.turn('jaw', -15 * k)
  swell(p, k)
  trail(p, tails, i => [-(2 + 3 * i) * k, 24 * ring(t, .02 * i, 3.4, 8)])
  glow(p, i => recoil(u - .06 * i))
  lids(p, 1 - .95 * k)
  plant(p)
 },
 death(p, u) {
  const t = u * long.death
  // The S pulls tight, then the forelegs slide out, the belly thuds down and the tail curls in last.
  const kink = hold(t, 0, .25, .32, .75), front = drop((t - .28) / .42), rear = drop((t - .5) / .38)
  const slide = smooth((t - .3) / .5), kick = smooth((t - .48) / .5), nod = drop((t - .72) / .36), rest = smooth((t - 1.1) / .5)
  const thud = t > .6 ? bounce(t, .8, .13) : 0, down = max(front, rear)
  p.move('heart', 1.2 * kink, -.2 * (1 - down) + .5 * kink)
  p.turn('heart', 4 * kink - 5 * front * (1 - rear) + 2 * thud, 0, 3 * kink)
  p.turn('chest', 9 * kink, 14 * kink - 7 * slide)
  p.turn('hips', -2 * kink + 5 * front * (1 - rear) - 2 * thud, -14 * kink + 9 * kick)
  p.turn('neck', 10 * kink + 8 * front - 9 * nod, 7 * kink - 9 * nod)
  p.turn('head', 12 * kink + 6 * front - 5 * nod + 3 * bounce(t, 1.13, .1), 8 * kink - 9 * nod, -6 * kink + 4 * nod)
  p.turn('jaw', -12 * kink - 8 * front * (1 - nod) - 1.5 * rest)
  swell(p, .8 * kink - .55 * down)
  const curl = i => smooth((t - .85 - .13 * i) / .75)
  trail(p, tails, i => [[1.2, -.4, -1, 0][i] * kick - (4 + 3 * i) * kink, -(8 + 4 * i) * kink + (14 + 6 * i) * curl(i) + (i > 1 ? 7 * bounce(t, 1.95, .16) : 0)])
  glow(p, i => max(0, kink - .1 * i) - .5 * rest)
  lids(p, 1 - .4 * kink - (1 - .4 * kink) * smooth((t - 1) / .4))
  const slump = () => plant(p, ({end}) => end === 'front'
   ? {x: 1.8 * slide, z: 5 * slide, yaw: 40 * slide, flat: .78 * slide}
   : {x: 1.2 * kick, z: 5 * kick, yaw: 40 * kick, flat: .78 * kick})
  p.land(down, /heart|chest|hips/)
  slump()
 }
}
