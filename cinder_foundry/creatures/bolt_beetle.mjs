import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, puffs, hit, death} from '../curves.mjs'
import {level, step, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {trim, lens} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, molten} from '../brushes.mjs'
import {transforms} from '../rig.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper, bill} = ramps
const {sin, cos, acos, asin, atan2, hypot, abs, round, max, min, PI} = Math
const deg = PI / 180

// Rolled thread: bright crests over dark roots.
function thread(f) {
 const {x, y, W, side} = f
 if (side > 3) return metal(steel, 3, f)
 if (y % 2) return steel[x === W - 1 ? 0 : 1]
 return pick(steel, (x === 0 ? 5 : x === W - 1 ? 3 : 4) - (noise(x, y, f, side) > .7 ? 1 : 0))
}
// Bolt head: clean facets, and a turned face with a darker chamfer around it.
function hex(f) {
 const {x, y, W, H, side} = f, n = noise(x, y, f, side + 3)
 if (side < 4) return pick(steel, (y === H - 1 ? 2 : 3) + (n > .72 ? 1 : 0) - (side % 2 === 0 && x === W - 1 ? 1 : 0))
 const r = hypot(x + .5 - W / 2, y + .5 - H / 2)
 return r > 2.8 ? pick(steel, 2 + (n > .6 ? 1 : 0)) : r < 1 ? steel[1] : pick(steel, side === 4 ? 4 + (n > .7 ? 1 : n < .25 ? -1 : 0) : 2)
}
// Engine bay: a steel frame over cross bars, with coals between them.
function bay(f) {
 const {x, y, W, H, side} = f, edge = rim(f)
 if (side === 5) return metal(iron, 1, f)
 if (side < 4) return y === 0 || x % 3 === 0 || H < 2 ? metal(steel, 2, f) : molten(f, 2.6)
 if (edge === 0) return pick(steel, ((x === 0 || x === W - 1) && y % 4 === 1 ? 5 : 3) - (noise(x, y, f, 5) > .7 ? 1 : 0))
 if (y % 3 === 1 || abs(x + .5 - W / 2) < 1) return iron[(x + y) % 3 ? 1 : 2]
 return molten(f, 4.6 - abs(x + .5 - W / 2) * .5)
}
// Tail plate: three upright exhaust slots that glow to the rear.
function tail(f) {
 const {x, y, W, H, side} = f, edge = rim(f)
 if (side !== 3) return metal(steel, 2, f)
 if (edge === 0) return pick(steel, (y === 0 ? 4 : 2) + (noise(x, y, f, 5) > .7 ? 1 : 0))
 return abs(x + .5 - W / 2) % 2 < 1 ? iron[1] : molten(f, 2.4 + 2 * y / H)
}
// Wing blade: amber mica panes in a copper frame.
function mica(f) {
 const {x, y, W, H, side} = f, n = noise(x, y, f, side)
 if (side < 4) return pick(copper, 3 - (n > .6 ? 1 : 0))
 if (x === 0 || x === W - 1 || y === 0 || y === H - 1 || y % 4 === 3) return pick(copper, 3 + (n > .7 ? 1 : n < .3 ? -1 : 0))
 return pick(bill, 2.6 + (n > .5 ? .5 : -.4) + (side === 5 ? -1 : 0))
}
// Wing case plate: enamel with a bolt in each corner and a chipped edge.
function plate(f) {
 const {x, y, W, H, side} = f, n = noise(x, y, f, side + 9, 1)
 if (side === 4 && W > 3 && H > 3 && rim(f) === 1 && min(x, W - 1 - x) === 1 && min(y, H - 1 - y) === 1) return steel[5]
 if (side === 4 && rim(f) === 0) return n > .93 ? steel[2] : pick(red, n > .6 ? 5 : 4)
 return metal(red, 3, f)
}
// Seam strip along the inner edge of a case.
function seam(f) {
 const {x, y, side} = f
 return side === 4 ? pick(steel, y % 4 === 1 ? 4 : 2 + (noise(x, y, f, 5, 1) > .6 ? 1 : 0)) : metal(steel, 1, f)
}
// Club of the feeler: a fan of thin copper leaves.
function club(f) {
 const {y, side} = f
 return side > 3 ? copper[y % 2 ? 4 : 2] : metal(copper, 3, f)
}
// Shin: dark iron with a steel ferrule at both joints.
function shin(f) {
 const {x, W, side} = f
 return side % 2 === 0 && side < 4 || x === 0 || x === W - 1 ? metal(steel, 1, f) : metal(iron, side === 4 ? 3 : 2, f)
}
// Thigh: enamel between two steel ferrules, along the long side of the box.
function thigh(f) {
 const {x, y, W, side} = f
 if (side % 2 === 0 && side < 4) return metal(steel, 2, f)
 if (x === 0 || x === W - 1) return pick(steel, 3 - (noise(x, y, f, side) > .6 ? 1 : 0) - (side === 5 ? 1 : 0))
 return metal(red, 3, f)
}
export const styles = {trim, lens, beetlePlate: plate, beetleSeam: seam, beetleClub: club, beetleShin: shin, beetleThread: thread, beetleHex: hex, beetleBay: bay, beetleTail: tail, beetleMica: mica, beetleThigh: thigh}

// Rotation matrices in the order of rig.mjs, and the box or bone angles of one.
const times = (a, b) => a.map(row => [0, 1, 2].map(k => row[0] * b[0][k] + row[1] * b[1][k] + row[2] * b[2][k]))
const about = {
 x: a => [[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]],
 y: a => [[cos(a), 0, sin(a)], [0, 1, 0], [-sin(a), 0, cos(a)]],
 z: a => [[cos(a), -sin(a), 0], [sin(a), cos(a), 0], [0, 0, 1]]
}
const angles = m => [atan2(m[2][1], m[2][2]), asin(max(-1, min(1, -m[2][0]))), atan2(m[1][0], m[0][0])].map(v => v / deg)
const lean = (...turns) => {
 const [pitch, yaw, roll] = angles(turns.reduce(times))
 return {pitch, yaw, roll}
}
// A bar between any two points, `h` tall and `d` wide. Its top stays up, whichever way it runs.
function strut(box, paint, a, b, h, d, over = 0) {
 const line = b.map((v, i) => v - a[i]), length = hypot(...line), size = max(1, round(length + over))
 const at = a.map((v, i) => v + line[i] * size / 2 / length), [x, y, z] = line.map(v => v * (line[0] < 0 ? -1 : 1) / length)
 const yaw = asin(-z), roll = atan2(y, x)
 box(paint, ...at, size, h, d, {pitch: atan2(Math.tan(roll) * sin(yaw), 1) / deg, yaw: yaw / deg, roll: roll / deg})
}

// Hip, knee and ankle of each leg: the hip point, the way the leg stands out and the reach and height of its joints.
const joints = (s, [x, y, z], out, knee, ankle) =>
 [[s * x, y, z], ...[knee, ankle].map(([r, h]) => [s * (x + r * cos(out * deg)), h, z - r * sin(out * deg)])]
// The ankles stand this high over the floor.
const sole = 1.2
const frames = [
 [[5.2, 5.4, -5.4], 40, [5.8, 8.2], [9, sole]],
 [[5.2, 5.4, 1.4], -4, [6, 8.2], [9.4, sole]],
 [[5.2, 5.4, 7.6], -42, [7, 8.3], [11, sole]]
]
const legs = sides.flatMap(s => frames.map((frame, i) => ({s, i, at: (i + (s > 0 ? 0 : 1)) % 2 / 2, rest: joints(s, ...frame)})))
const tilt = 34

export function model(creature) {
 const {bone, box} = creature('bolt_beetle', {
  story: 'A rhinoceros beetle that grew a hex bolt for a horn. It shoves stray ingots back into line and airs its glowing wing cases when the shop gets too hot.',
  role: 'Creature', health: 26, collision: {width: 1.3, height: 1.1}, yaw: .7, pitch: .3
 })
 // Low hull: thorax block, abdomen with the engine bay on top and an exhaust plate at the tail.
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7.7, -4.5, 11, 6, 6)
 box('iron', 0, 7.9, 6, 12, 6, 14)
 box('slate', 0, 4.4, 1.4, 8, 2, 17)
 box('beetleBay', 0, 11, 6.3, 9, 2, 12)
 box('beetleTail', 0, 7.7, 13.2, 8, 5, 2)

 // Wing blades lie folded over the bay like two pocket knives.
 for (const s of sides) {
  bone('wing_' + side(s), s * 5, 12.7, 1.2)
  box('beetleMica', s * 5, 12.7, 5.7, 3, 1, 10)
  bone('blade_' + side(s), s * 3.3, 12.7, 10.2, 'wing_' + side(s))
  box('beetleMica', s * 1.8, 12.7, 5.7, 3, 1, 10)
 }

 // Steam gathers over the bay and escapes between the open cases.
 for (const s of sides) for (const i of [0, 1, 2]) {
  bone('smoke_' + side(s) + '_' + i, s * 2.4, 14.6, 4 + 3 * i)
  box('steam', s * 2.4, 14.6, 4 + 3 * i, 2, 1, 2)
 }

 // Wing cases: crown, slope and striped skirt, closed at the rear. They hinge at the shoulders.
 for (const s of sides) {
  bone('case_' + side(s), s * 7, 12.6, .6)
  box('beetlePlate', s * 2.9, 14.6, 6.1, 5, 2, 11)
  box('beetleSeam', s * .65, 15.9, 5.8, 1, 1, 11)
  box('beetlePlate', s * 6.3, 13.2, 5.9, 5, 2, 12, {roll: -s * 42})
  box('stripes', s * 8.1, 10.3, 5.8, 2, 3, 11)
  box('beetlePlate', s * 3.2, 12.6, 12.6, 5, 2, 6, {pitch: 52})
  box('beetlePlate', s * 6.5, 11.4, 11.8, 5, 2, 5, lean(about.y(s * 45 * deg), about.x(58 * deg)))
 }

 // The pronotum shield rides over the thorax and carries the head.
 bone('shield', 0, 10, -1)
 box('guard', 0, 13.9, -4.4, 9, 2, 6, {pitch: -8})
 for (const s of sides) box('beetlePlate', s * 6, 12, -4.3, 6, 2, 6, {roll: -s * 44})
 box('trim', 0, 12, -7.8, 10, 4, 2, {pitch: 20})
 box('ivory', 0, 15.2, -6.4, 2, 2, 5, {pitch: 32})

 // Dark face under an enamel helmet with brows and cheek plates.
 bone('head', 0, 8.6, -7.6, 'shield')
 box('iron', 0, 8.2, -10.2, 7, 6, 5)
 box('slate', 0, 6.5, -13.8, 5, 2, 3)
 box('red', 0, 11.6, -10.6, 8, 1, 5)
 for (const s of sides) {
  box('red', s * 2.6, 10.8, -12.6, 4, 1, 2, {roll: -s * 14})
  box('red', s * 4, 8.6, -10.7, 1, 5, 4)
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.4, 8.9, -12.6, 'head')
  box('lens', s * 2.4, 8.9, -12.6, 2, 2, 1)
 }
 // The horn is a hex bolt: a nut on the brow, the threaded shank and the head.
 const up = t => [11.2 + t * cos(tilt * deg), -10.2 - t * sin(tilt * deg)]
 bone('horn', 0, ...up(0), 'head')
 box('copper', 0, ...up(.8), 4, 2, 4, {pitch: -tilt})
 box('beetleThread', 0, ...up(5), 3, 8, 3, {pitch: -tilt})
 for (const k of [-1, 0, 1]) box('beetleHex', 0, ...up(10 + .3 * k), 7, 3, 4, lean(about.x(-tilt * deg), about.y(k * 60 * deg)))
 for (const s of sides) {
  bone('jaw_' + side(s), s * 2, 5.2, -13.4, 'head')
  strut(box, 'ivory', [s * 2.3, 5.2, -13.2], [s * 1.2, 5, -16.6], 1, 2)
 }
 for (const s of sides) {
  const root = [s * 3.4, 10.6, -12], elbow = [s * 7.6, 14, -13.4]
  bone('feeler_' + side(s), ...root, 'head')
  strut(box, 'copper', root, elbow, 1, 1, .4)
  bone('club_' + side(s), ...elbow, 'feeler_' + side(s))
  strut(box, 'copper', elbow, [s * 9, 14.6, -17], 1, 1)
  box('beetleClub', s * 9.4, 15.1, -18.2, 3, 1, 4, {yaw: -s * 20, pitch: 8})
 }

 for (const {s, i, rest: [hip, knee, ankle]} of legs) {
  const name = i + '_' + side(s), out = [ankle[0] - hip[0], ankle[2] - hip[2]].map(v => v / hypot(ankle[0] - hip[0], ankle[2] - hip[2]))
  const ahead = (r, y) => [ankle[0] + out[0] * r - out[1] * .3, y, ankle[2] + out[1] * r + out[0] * .3]
  bone('leg_' + name, ...hip)
  strut(box, 'beetleThigh', hip, knee, 2, 3, 1)
  bone('shin_' + name, ...knee, 'leg_' + name)
  strut(box, 'beetleShin', knee, ankle, 2, 2)
  bone('foot_' + name, ...ankle, 'shin_' + name)
  strut(box, 'ivory', ahead(-1, .5), ahead(3, .5), 1, 2)
 }
}

// Moves one ankle by x, y and z from its rest spot and solves the leg above it: the hip swings and lifts the thigh,
// the knee folds the shin in the same upright plane. `y` is the clearance of the claw, `droop` hangs its tip and
// `turn` swings it inward.
function reach(p, {s, i, rest: [hip, knee, ankle]}, {x = 0, y = 0, z = 0, droop = 0, turn = 0} = {}) {
 const name = i + '_' + side(s), world = transforms(p.bones, p.pose).heart, minus = (a, b) => a.map((v, k) => v - b[k])
 const low = min(...[-1, 3].flatMap(r => [-sole, 1 - sole].map(h => h * cos(droop * deg) - r * sin(droop * deg))))
 const goal = minus([ankle[0] + s * x, y - low, ankle[2] + z], world(hip))
 const local = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => world(axis, true).reduce((sum, v, k) => sum + v * goal[k], 0))
 const flat = ([a, h, b]) => [hypot(a, b), h], polar = ([r, h]) => atan2(h, r), heading = ([a, , b]) => atan2(b, a)
 const thigh = flat(minus(knee, hip)), whole = flat(minus(ankle, hip)), shin = minus(whole, thigh), a = hypot(...thigh), b = hypot(...shin)
 const far = max(abs(a - b) + .01, min(a + b - .01, hypot(...local))), aim = polar(flat(local))
 const lift = aim + acos((a * a + far * far - b * b) / (2 * a * far)) - polar(thigh)
 const fold = acos((a * a + b * b - far * far) / (2 * a * b)) - PI + polar(thigh) - polar(shin)
 const from = heading(minus(ankle, hip)), to = heading(local)
 p.turn('leg_' + name, ...angles([about.y(-to), about.z(lift), about.y(from)].reduce(times)))
 p.turn('shin_' + name, ...angles([about.y(-from), about.z(fold), about.y(from)].reduce(times)))
 level(p, 'foot_' + name, ...angles([about.y(s * turn * deg - from), about.z(-droop * deg), about.y(from)].reduce(times)))
}
const long = {idle: 4.4, scuttle: .7, vent: 3.2, death: 2.4}
const gait = {reach: 8, duty: .54, lift: 2.8}
const vents = sides.map(s => [0, 1, 2].map(i => 'smoke_' + side(s) + '_' + i))
export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'scuttle', length: long.scuttle, loop: true, travel: true, extra: paced(long.scuttle, gait)},
  {key: 'vent', length: long.vent, gesture: true}, hit, death(long.death)
 ],
 // Each feeler swings at the root and its club follows late. `up`, `out` and `lag` are angles per side.
 feel(p, s, up, out, lag = up) {
  p.turn('feeler_' + side(s), up, -s * out, 0)
  p.turn('club_' + side(s), lag, -s * out * .5, 0)
 },
 // Opens one wing case about its shoulder: it rises, swings out and tips back.
 lift(p, s, k) {
  p.move('case_' + side(s), s * 1.2 * k, 2.6 * k, -1 * k)
  p.turn('case_' + side(s), -44 * k, s * 40 * k, s * 22 * k)
 },
 steam(p, u, cycles, strength) {
  vents.forEach((names, i) => puffs(p, names, u, {cycles, strength, travel: [sides[i] * 5, 15, 5], offset: i / 2}))
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u)
  const look = through(u, [[0, 0], [.08, 0], [.16, 1], [.36, 1], [.46, 0], [.68, 0], [.76, -.9], [.9, -.9], [1, 0]])
  const rub = hold(t, 1.85, 2.2, 2.95, 3.3), shrug = hold(t, 3.5, 3.6, 3.68, 3.9)
  p.move('heart', .4 * sway, -.35 - .35 * breath(2 * u) + .5 * shrug, .5 * rub)
  p.turn('heart', .8 * wave(2 * u, .1) + 3 * rub, 0, -1.2 * sway)
  p.turn('shield', -1.2 * wave(2 * u, .22) - 4 * shrug, 4 * look)
  p.turn('head', 1.5 * wave(2 * u, .3) + 3 * rub, 13 * look, 5 * look)
  for (const s of sides) {
   const own = s > 0 ? .1 : .62
   motion.feel(p, s, 9 * wave(u, own, 2) + 6 * wave(u, own * 2, 3), 7 * wave(u, own + .3) + 5 * wave(u, own, 3), 11 * wave(u, own + .12, 2))
   const pop = .13 * hold(t, s > 0 ? 3.5 : 3.55, s > 0 ? 3.6 : 3.65, 3.7, 3.95) + .012 * (1 - wave(2 * u, .55))
   motion.lift(p, s, pop)
   p.turn('jaw_' + side(s), 0, s * (3 + 3 * wave(u, .2, 4) + 6 * rub * wave(t * 2.5)))
  }
  blink(p, t, [.4, 1.7, 3.55])
  motion.steam(p, u, 2, 0)
  for (const leg of legs) {
   if (leg.i) reach(p, leg)
   else {
    const slide = rub * wave(t * 2.5, leg.s > 0 ? 0 : .5)
    reach(p, leg, {x: -7.2 * rub, y: 3 * rub * (1 - .4 * rub), z: -6.4 * rub + 1.3 * slide, turn: 92 * rub, droop: 10 * rub})
   }
  }
 },
 scuttle(p, u) {
  p.move('heart', .35 * wave(u, .05), -.5 + .3 * wave(2 * u, .1))
  p.turn('heart', 1.1 * wave(2 * u, .2), 2.4 * wave(u, .1), 1.5 * wave(u, .02))
  p.turn('shield', -2 + 1.4 * wave(2 * u, .35), -3 * wave(u, .15))
  p.turn('head', 2 * wave(2 * u, .45), -3 * wave(u, .25), -2 * wave(u, .1))
  for (const s of sides) {
   motion.feel(p, s, 5 + 7 * wave(u, s * .12, 2), 3 + 6 * wave(u, s * .2), 9 * wave(u, s * .12 + .2, 2))
   motion.lift(p, s, .02 + .02 * wave(u, s > 0 ? .3 : .55, 2))
   p.turn('jaw_' + side(s), 0, s * (3 + 3 * wave(u, .1)))
  }
  motion.steam(p, u, 1, 0)
  for (const leg of legs) {
   const {y, z} = step(u - leg.at, gait)
   // The rear legs step low and further forward, so they never stretch out straight.
   reach(p, leg, leg.i > 1 ? {y: .65 * y, z: z - 2.4, x: 1 * y, droop: 7 * y} : {y, z, x: .9 * y, droop: 7 * y})
  }
 },
 vent(p, u) {
  const t = u * long.vent, crouch = hold(t, 0, .28, .34, .6), open = hold(t, .3, .62, 2.35, 2.72), buzz = hold(t, 1.05, 1.25, 1.95, 2.2)
  const click = bounce(t, 2.76, .14), shiver = hold(t, .08, .16, .26, .34) * wave(t * 10)
  p.move('heart', .12 * buzz * wave(t * 5, .3), -.35 - 1.5 * crouch + 1.1 * open + .3 * buzz * wave(t * 5) - .9 * click)
  p.turn('heart', -3 * crouch + 5 * open + .5 * buzz * wave(t * 5, .2) - 2 * click)
  p.turn('shield', -5 * crouch - 5 * open - 3 * click)
  p.turn('head', 8 * crouch - 7 * open + 5 * hold(t, 2.72, 2.8, 2.9, 3.15), 0, 5 * hold(t, 1.2, 1.5, 1.8, 2.1))
  for (const s of sides) {
   const late = s > 0 ? 0 : .06, spring = open + .1 * ring(t, .6 + late, 2.6, 5) * (1 - smooth((t - 2) / .3))
   const wing = hold(t, .56, .92, 2.05, 2.4), blade = hold(t, .7, 1.12, 1.85, 2.25)
   motion.lift(p, s, spring + .025 * shiver + .02 * buzz * wave(t * 5, .4) + .06 * ring(t, 2.72 + late, 4, 9))
   p.move('wing_' + side(s), 0, .6 * wing)
   p.turn('wing_' + side(s), 0, s * 74 * wing, s * (5 * wing + 9 * buzz * wave(t * 5)))
   p.turn('blade_' + side(s), 0, s * 166 * blade, 0)
   motion.feel(p, s, -16 * crouch + 14 * open + 3 * buzz * wave(t * 5, .1) + 12 * ring(t, 2.74, 2.4, 6), -8 * crouch + 9 * open, 20 * ring(t, .6, 2, 4) + 14 * ring(t, 2.78, 2.2, 6))
   p.turn('jaw_' + side(s), 0, s * 12 * hold(t, .4, .6, 1.9, 2.2))
  }
  lids(p, 1 - .75 * hold(t, .9, 1.1, 1.9, 2.1) - .25 * hold(t, 2.68, 2.74, 2.8, 2.95))
  motion.steam(p, u, 4, 1.3 * hold(t, .5, .75, 1.9, 2.4))
  for (const leg of legs) reach(p, leg)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -.35 * min(1, u * 4) * (1 - u) - .8 * k, 1.8 * k)
  p.turn('heart', 5 * k, 0, 2.5 * k)
  p.turn('shield', 5 * k, 5 * k)
  p.turn('head', 9 * k, 10 * k, 8 * k)
  for (const s of sides) {
   motion.lift(p, s, .2 * k)
   motion.feel(p, s, 26 * k, 14 * k, 30 * ring(t, .02, 3, 7) * (1 - smooth((u - .7) / .3)))
   p.turn('jaw_' + side(s), 0, s * 14 * k)
  }
  lids(p, 1 - .9 * k)
  motion.steam(p, u, 1, 0)
  for (const leg of legs) reach(p, leg)
 },
 death(p, u) {
  const t = u * long.death
  // The legs give way in turn, front left first. The hull drops on its keel, the cases jump and only one shuts.
  const buckle = drop((t - .1) / .5), fall = drop((t - .5) / .4), jolt = t > .8 ? bounce(t, .96, .16) : 0
  const nod = drop((t - .95) / .35), rest = smooth((t - 1.4) / .6)
  p.move('heart', -1.2 * buckle * (1 - fall), 0, 0)
  p.turn('heart', -6 * buckle * (1 - fall) + 2.5 * jolt, 0, 7 * buckle * (1 - fall) - 1.5 * jolt)
  p.turn('shield', 5 * buckle - 11 * nod)
  p.turn('head', -8 * buckle + 3 * nod + 3 * bounce(t, 1.36, .1), 9 * nod, 5 * nod)
  for (const s of sides) {
   motion.lift(p, s, (s > 0 ? .4 : .3) * hold(t, .85, .98, 1.05, 1.4) + (s > 0 ? .25 * smooth((t - 1) / .4) + .03 * ring(t, 1.35, 2.5, 4) : .04 * ring(t, 1.38, 3, 6)))
   motion.feel(p, s, 16 * buckle - 40 * nod - (s > 0 ? 8 : 3) * rest, 10 * fall + (s > 0 ? 6 : 14) * rest, 14 * fall - 26 * smooth((t - 1.1) / .4))
   p.turn('jaw_' + side(s), 0, s * (12 * fall - 6 * rest))
  }
  lids(p, 1 - .5 * buckle - .5 * smooth((t - 1.2) / .5))
  motion.steam(p, u, 3, .9 * hold(t, .9, 1.1, 1.5, 2.2))
  const heart = p.pose.heart.position[1]
  p.land(1, /heart|shield|head|jaw/)
  const down = p.pose.heart.position[1]
  p.pose.heart.position[1] = heart + (down - heart) * max(fall, .22 * buckle)
  for (const leg of legs) {
   const late = .1 + .09 * ((leg.i * 2 + (leg.s > 0 ? 0 : 3)) % 6), k = smooth((t - late) / .45), curl = smooth((t - 1.15 - late * .8) / .5)
   reach(p, leg, {x: 2.6 * k - 1.2 * curl, z: (leg.i - 1) * (1.6 * k - 1 * curl), y: 0, droop: -34 * curl})
  }
 }
}
