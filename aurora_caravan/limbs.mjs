import {transforms, cubeSpace, rotate, still} from './rig.mjs'

// Jointed legs. A motion with a `limbs` entry gets its legs solved after every
// frame: each paw stands on the spot it has in the rest pose until the clip
// moves it with `p.step`, and the leg bends to follow the body above it.
//
// A limb is a chain of bones named leg_<limb>, shin_<limb> and paw_<limb>, with
// the pivots at the hip, the knee and the ankle. A hock_<limb> bone between shin
// and paw makes the three-part hind leg of a dog or a deer: it always turns with
// the thigh, so the leg folds flat like a real one. Without a shin the leg slides
// into the body instead of bending. `limbs` maps a name prefix to the way the
// knee points: 1 bends it forward, -1 bends it back.
const {sin, cos, PI, max, min, abs, hypot, atan2, acos, asin} = Math
const degrees = 180 / PI
const clamp = (v, low, high) => max(low, min(high, v))
const smooth = t => clamp(t, 0, 1) ** 2 * (3 - 2 * clamp(t, 0, 1))
const subtract = (a, b) => a.map((v, i) => v - b[i])
const unit = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x, y, z])))

// Pitch, yaw and roll of the rotation whose columns are the turned axes.
export function angles([a, b, c]) {
 const yaw = asin(clamp(-a[2], -1, 1))
 return [atan2(b[2], c[2]), yaw, atan2(a[1], a[0])].map(v => v * degrees)
}
// The angle of a hanging vector from straight down, positive toward the front.
const hang = ([, y, z]) => atan2(-z, -y)

function chain(bones, limb) {
 const find = part => bones.find(b => b.name === part + '_' + limb)
 const leg = find('leg'), shin = find('shin'), hock = find('hock'), paw = find('paw')
 const ankle = paw?.pivot ?? [leg.pivot[0], 0, leg.pivot[2]]
 const soles = paw ? paw.cubes.flatMap(cube => {
  const local = cubeSpace(cube)
  return corners.map(c => subtract(local(c), ankle))
 }) : []
 return {leg, shin, hock, paw, ankle, soles, floor: min(...soles.map(v => v[1]))}
}
const chains = new WeakMap()
export function limbsOf(bones) {
 if (!chains.has(bones)) chains.set(bones, Object.fromEntries(bones.filter(b => b.name.startsWith('leg_')).map(b => [b.name.slice(4), chain(bones, b.name.slice(4))])))
 return chains.get(bones)
}

// Where the ankle goes when the paw is tipped on its toes or its heel: the edge
// in contact stays put.
function tiptoe({soles, floor}, toe) {
 if (!toe || !soles.length) return [0, 0]
 const a = toe / degrees, edge = soles.filter(v => v[1] < floor + .3)
 const z = toe < 0 ? min(...edge.map(v => v[2])) : max(...edge.map(v => v[2]))
 const [, y1, z1] = rotate([0, floor, z], [a, 0, 0])
 return [floor - y1, z - z1]
}

export const whole = pose => Object.fromEntries(Object.entries(pose).map(([name, channels]) => [name, {...still(), ...channels}]))
export function solveLimbs(p, bones, limbs) {
 const space = transforms(bones, whole(p.pose)), report = {}
 for (const [name, limb] of Object.entries(limbsOf(bones))) {
  const {leg, shin, hock, paw, ankle} = limb
  const bend = limbs[Object.keys(limbs).find(k => name.startsWith(k))] ?? 1
  const {at: [x, y, z], toe, turn, loose, free} = p.stance[name] ?? {at: [0, 0, 0], toe: 0, turn: 0, loose: 0}
  const [up, back] = tiptoe(limb, toe)
  const parent = point => space[leg.parent](point), frame = unit.map(axis => space[leg.parent](axis, true))
  const reach = subtract([ankle[0] + x, ankle[1] + y + up, ankle[2] + z + back], parent(leg.pivot))
  const d = frame.map(axis => axis[0] * reach[0] + axis[1] * reach[1] + axis[2] * reach[2])
  const roll = atan2(d[0], -d[1]), flat = [0, -hypot(d[0], d[1]), d[2]]
  const span = hypot(flat[1], flat[2])
  let hip, knee = 0, slide = [0, 0, 0]
  if (shin) {
   const thigh = subtract(shin.pivot, leg.pivot), calf = subtract(hock?.pivot ?? ankle, shin.pivot)
   // The hock keeps its angle to the thigh, so both count as one rigid length.
   if (hock) subtract(ankle, hock.pivot).forEach((v, i) => { thigh[i] += v })
   thigh[0] = calf[0] = 0
   const [a, b] = [hypot(...thigh), hypot(...calf)], r = clamp(span, abs(a - b) + .05, a + b - .01)
   const line = hang(flat)
   hip = line + bend * acos(clamp((a * a + r * r - b * b) / (2 * a * r), -1, 1)) - hang(thigh)
   knee = line - bend * acos(clamp((b * b + r * r - a * a) / (2 * b * r), -1, 1)) - hang(calf) - hip
   // Past full stretch the hip slides out of the body so the paw stays planted.
   const spare = span - r
   report[name] = spare
   if (abs(spare) > .02) slide = [sin(roll) * cos(line) * spare, -cos(roll) * cos(line) * spare, -sin(line) * spare]
  } else {
   const rest = subtract(ankle, leg.pivot)
   rest[0] = 0
   hip = hang(flat) - hang(rest)
   const end = rotate(rest, [hip, 0, roll])
   slide = subtract(d, end)
   report[name] = span - hypot(...rest)
  }
  let turns = [[hip * degrees, 0, roll * degrees], [knee * degrees, 0, 0]], foot
  const level = rotation => {
   const held = v => space[leg.parent](rotate(rotate(v, [hock ? 0 : turns[1][0] / degrees, 0, 0]), turns[0].map(n => n / degrees)), true)
   const now = unit.map(held), goal = unit.map(v => rotate(v, rotation.map(n => n / degrees)))
   return angles(goal.map(g => now.map(n => n[0] * g[0] + n[1] * g[1] + n[2] * g[2])))
  }
  foot = paw && level([toe, turn, 0])
  if (loose) {
   // A limp leg hangs from the hip with its own angles instead of standing.
   const mix = (a, b) => a.map((v, i) => v + (b[i] - v) * loose)
   turns = [mix(turns[0], [free[0], 0, free[3]]), mix(turns[1], [free[1], 0, 0])]
   if (foot) foot = mix(foot, [free[2], 0, 0])
   slide = slide.map(v => v * (1 - loose))
  }
  p.turn(leg.name, ...turns[0])
  if (slide.some(v => abs(v) > .001)) p.move(leg.name, ...slide)
  if (shin) p.turn(shin.name, turns[1][0])
  if (hock) p.turn(hock.name, -turns[1][0])
  if (paw) p.turn(paw.name, ...foot)
 }
 return report
}

// One step of a walking paw at phase t. In stance it rides back with the ground
// at an even speed; in swing it leaves on the toes, folds, reaches and lands heel
// first with the speed of the ground, so nothing slides or stamps.
export function stepAt(t, {stride, rise, duty = .6, peel = 26, land = 10, tuck = 18}) {
 t = (t % 1 + 1) % 1
 if (t < duty) {
  const s = t / duty
  return {z: stride * (s - .5), y: 0, toe: land * (1 - smooth(s / .16)) - peel * smooth((s - .72) / .28)}
 }
 const s = (t - duty) / (1 - duty), m = stride * (1 - duty) / duty, s2 = s * s, s3 = s2 * s
 return {
  z: stride * (.5 * (2 * s3 - 3 * s2 + 1) - .5 * (3 * s2 - 2 * s3)) + m * (s3 - 2 * s2 + s + s3 - s2),
  y: rise * max(0, sin(PI * s ** .85)) ** 1.6,
  toe: -peel * (1 - smooth(s / .75)) - tuck * sin(PI * min(1, s / .8)) + land * smooth((s - .55) / .45)
 }
}
const quad = (lf, rf, lr, rr) => ({front_left: lf, front_right: rf, rear_left: lr, rear_right: rr})
// Phases by gait. A walk sets four paws down one after another, hind before fore
// on each side; a trot pairs the diagonals; a bound throws the hind pair forward.
export const gaits = {
 walk: quad(.25, .75, 0, .5), amble: quad(.12, .62, 0, .5), trot: quad(0, .5, .5, 0),
 pace: quad(0, .5, .08, .58), bound: quad(.5, .56, 0, .05), gallop: quad(.42, .56, 0, .1), waddle: {left: 0, right: .5}
}
export function gait(p, u, {order = gaits.walk, cycles = 1, ...step}) {
 for (const [name, phase] of Object.entries(order)) {
  const {y, z, toe} = stepAt(u * cycles - phase, {...step, ...(step[name.split('_')[0]] ?? {})})
  p.step(name, 0, y, z, toe)
 }
}
