import {rotate, transforms, cubeSpace} from './rig.mjs'

// Motion tools for creatures with jointed legs. The curves are pure functions of the clip
// phase `u`. The posing helpers read the pose written so far, so call them last.
const {sin, cos, atan2, acos, asin, hypot, sqrt, exp, PI, max, min} = Math
const rad = v => v * PI / 180, deg = v => v * 180 / PI
const wrap = v => ((v + 180) % 360 + 360) % 360 - 180
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// Ease from 0 to 1 between two moments.
export function ramp(u, from, to) {
 const v = max(0, min(1, (u - from) / (to - from)))
 return v * v * (3 - 2 * v)
}
// Pose to pose: ease between [time, value] stops and hold outside them.
export function stops(u, list) {
 const next = list.findIndex(([t]) => t > u)
 if (next < 0) return list.at(-1)[1]
 if (!next) return list[0][1]
 const [[t0, a], [t1, b]] = [list[next - 1], list[next]]
 return a + (b - a) * ramp(u, t0, t1)
}
// A sharp accent: a quick rise to 1 at `at`, then a slower fall.
export const accent = (u, at, rise, fall) => u < at ? ramp(u, at - rise, at) : 1 - ramp(u, at, at + fall)
// A damped wobble that starts from rest at `at`, for follow-through after a stop.
export const wobble = (u, at, cycles, decay) => u <= at ? 0 : exp(-decay * (u - at)) * sin(2 * PI * cycles * (u - at))
// Speed up from rest and stop dead, like a body that falls onto the floor.
export const drop = (u, from, to) => max(0, min(1, (u - from) / (to - from))) ** 2

// One foot through a step. `fore` runs from 1 (reaching ahead) to -1 at a constant speed
// while the foot is down for `duty` of the cycle, then swings back with matching speed at
// both ends, so a planted foot never slides. `up` is 0 on the ground and 1 mid-swing.
export function stride(u, delay = 0, duty = .6) {
 const t = ((u + delay) % 1 + 1) % 1
 if (t < duty) return {fore: 1 - 2 * t / duty, up: 0, swing: 0}
 const s = (t - duty) / (1 - duty), m = -2 * (1 - duty) / duty
 const fore = -(2 * s ** 3 - 3 * s ** 2 + 1) + (s ** 3 - 2 * s ** 2 + s) * m + (3 * s ** 2 - 2 * s ** 3) + (s ** 3 - s ** 2) * m
 return {fore, up: sin(PI * s) ** 2, swing: s}
}

const find = (p, name) => p.bones.find(b => b.name === name)
function assign(p, name, [a, b, c]) {
 (p.pose[name] ??= {}).rotation = [0, 0, 0]
 p.turn(name, wrap(deg(a)), wrap(deg(b)), wrap(deg(c)))
}
// Turn a bone so its world orientation becomes `wanted`, whatever its parents do.
function orient(p, name, wanted) {
 const parent = find(p, name).parent, space = transforms(p.bones, p.pose)
 const basis = axes.map(axis => parent ? space[parent](axis, true) : axis)
 const [x, , z] = axes.map(axis => { // Columns of basis' * wanted.
  const image = wanted(axis)
  return basis.map(b => dot(b, image))
 })
 const y = basis.map(b => dot(b, wanted(axes[1])))
 assign(p, name, [atan2(y[2], z[2]), asin(max(-1, min(1, -x[2]))), atan2(x[1], x[0])])
}

// Bend [hip, knee, ankle] bones so the foot lands where it is told. `x` and `z` move the
// ankle from its rest position, `y` is the height of the lowest corner of the foot above
// the floor, `toe` pitches the foot (negative rises onto the toes) and `turn` yaws it.
// `knee` is 1 for a joint that bends forward and -1 for one that bends back.
export function plant(p, [hipName, kneeName, ankleName], {x = 0, y = 0, z = 0, toe = 0, turn = 0, knee = 1} = {}) {
 const [hip, shin, foot] = [hipName, kneeName, ankleName].map(name => find(p, name))
 const wanted = point => rotate(point, [rad(toe), rad(turn), 0])
 let low = Infinity
 for (const cube of foot.cubes) {
  const local = cubeSpace(cube)
  for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) {
   low = min(low, wanted(local([i, j, k]).map((v, n) => v - foot.pivot[n]))[1])
  }
 }
 const target = [foot.pivot[0] + x, y - low, foot.pivot[2] + z]
 const space = transforms(p.bones, p.pose), shift = p.pose[hipName]?.position ?? [0, 0, 0]
 const joint = hip.pivot.map((v, i) => v + shift[i]), start = hip.parent ? space[hip.parent](joint) : joint
 const basis = axes.map(axis => hip.parent ? space[hip.parent](axis, true) : axis)
 const away = target.map((v, i) => v - start[i]), [vx, vy, vz] = basis.map(b => dot(b, away))
 const thigh = shin.pivot.map((v, i) => v - hip.pivot[i]), calf = foot.pivot.map((v, i) => v - shin.pivot[i])
 // Roll the leg into the plane of the target, then solve the two-bone chain in that plane.
 const side = thigh[0] + calf[0], down = -sqrt(max(.01, vx * vx + vy * vy - side * side))
 const roll = atan2(vy, vx) - atan2(down, side)
 const [a, b] = [hypot(thigh[1], thigh[2]), hypot(calf[1], calf[2])]
 const reach = max(Math.abs(a - b) + .05, min(a + b - .02, hypot(down, vz)))
 const aim = atan2(vz, down), bend = acos(max(-1, min(1, (a * a + reach * reach - b * b) / (2 * a * reach))))
 const first = aim + knee * bend
 const [ky, kz] = [a * cos(first), a * sin(first)]
 const second = atan2(reach * sin(aim) - kz, reach * cos(aim) - ky)
 const hipTurn = first - atan2(thigh[2], thigh[1])
 assign(p, hipName, [hipTurn, 0, roll])
 assign(p, kneeName, [second - atan2(calf[2], calf[1]) - hipTurn, 0, 0])
 orient(p, ankleName, wanted)
 return hypot(down, vz) - reach // Positive when the target is out of reach.
}

// Let a tassel, lamp or earring hang straight down, plus a swing, whatever its parent does.
export function hang(p, name, pitch = 0, roll = 0) {
 const parent = find(p, name).parent, ahead = parent ? transforms(p.bones, p.pose)[parent]([0, 0, -1], true) : [0, 0, -1]
 const heading = hypot(ahead[0], ahead[2]) > .2 ? atan2(-ahead[0], -ahead[2]) : 0
 orient(p, name, point => rotate(rotate(point, [rad(pitch), 0, rad(roll)]), [0, heading, 0]))
}

// Close the lids for a moment around each time. `eyes` are bones that hold only the eye.
export function blink(p, eyes, u, times, width = .035) {
 const shut = max(...times.map(at => max(0, 1 - Math.abs(u - at) / width)))
 for (const name of eyes) p.grow(name, 1, 1 - .9 * min(1, 1.6 * shut), 1)
}
