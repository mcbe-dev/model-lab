import {rotate, transforms, cubeSpace} from './rig.mjs'
import {wave, stops, stride} from './curves.mjs'

// Posing helpers. The ones that solve for a place in the world (`plant`, `pace` and `hang`)
// read the pose written so far, so call them last.
const {sin, cos, atan2, acos, asin, hypot, sqrt, PI, max, min} = Math
const rad = v => v * PI / 180, deg = v => v * 180 / PI
const wrap = v => ((v + 180) % 360 + 360) % 360 - 180
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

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
// foot from its rest position and `y` lifts its lowest corner off the floor. `toe` pitches
// the foot about whichever edge touches the floor (negative rises onto the toes), and
// `turn` yaws it. `knee` is 1 for a joint that bends forward and -1 for one that bends back.
export function plant(p, [hipName, kneeName, ankleName], {x = 0, y = 0, z = 0, toe = 0, turn = 0, knee = 1} = {}) {
 const [hip, shin, foot] = [hipName, kneeName, ankleName].map(name => find(p, name))
 let low = Infinity, slip = 0
 for (const cube of foot.cubes) {
  const local = cubeSpace(cube)
  for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) {
   const corner = local([i, j, k]).map((v, n) => v - foot.pivot[n]), moved = rotate(corner, [rad(toe), 0, 0])
   if (moved[1] < low) [low, slip] = [moved[1], moved[2] - corner[2]]
  }
 }
 const target = [foot.pivot[0] + x, y - low, foot.pivot[2] + z - slip]
 const space = transforms(p.bones, p.pose), shift = p.pose[hipName]?.position ?? [0, 0, 0]
 const joint = hip.pivot.map((v, i) => v + shift[i]), start = hip.parent ? space[hip.parent](joint) : joint
 const basis = axes.map(axis => hip.parent ? space[hip.parent](axis, true) : axis)
 const away = target.map((v, i) => v - start[i]), [vx, vy, vz] = basis.map(b => dot(b, away))
 const thigh = shin.pivot.map((v, i) => v - hip.pivot[i]), calf = foot.pivot.map((v, i) => v - shin.pivot[i])
 // Roll the leg into the plane of the target, then solve the two-bone chain in that plane.
 const side = thigh[0] + calf[0], down = -sqrt(max(.01, vx * vx + vy * vy - side * side))
 const roll = atan2(vy, vx) - atan2(down, side)
 const [a, b] = [hypot(thigh[1], thigh[2]), hypot(calf[1], calf[2])], far = hypot(down, vz)
 const reach = max(Math.abs(a - b) + .05, min(a + b - .02, far))
 const aim = atan2(vz, down), bend = acos(max(-1, min(1, (a * a + reach * reach - b * b) / (2 * a * reach))))
 const first = aim + knee * bend, [ky, kz] = [a * cos(first), a * sin(first)]
 const second = atan2(reach * sin(aim) - kz, reach * cos(aim) - ky)
 const hipTurn = first - atan2(thigh[2], thigh[1])
 assign(p, hipName, [hipTurn, 0, roll])
 assign(p, kneeName, [second - atan2(calf[2], calf[1]) - hipTurn, 0, 0])
 orient(p, ankleName, point => rotate(point, [rad(toe), rad(turn), 0]))
 return far - reach // Positive when the target is out of reach.
}
// Step a set of legs, each {bones, delay, knee} with optional reach, raise, roll and x.
// Feet land toe up, roll flat, and leave the floor from the toes.
export function pace(p, u, legs, {duty = .6, reach = 5, raise = 1.8, roll = 16} = {}) {
 for (const {bones, delay = 0, knee = 1, x = 0, z = 0, ...own} of legs) {
  const {fore, up} = stride(u, delay, duty), t = ((u + delay) % 1 + 1) % 1, air = 1 - duty
  const toe = stops(t, [[0, .3], [duty * .14, 0], [duty * .6, 0], [duty, -1], [duty + air * .4, -1.05], [duty + air * .9, .35], [1, .3]])
  plant(p, bones, {x, z: z - (own.reach ?? reach) * fore, y: (own.raise ?? raise) * up, toe: (own.roll ?? roll) * toe, knee})
 }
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

// Open or close a ring of petals named petal_0 to petal_<total - 1>.
export function bloom({turn}, total, amount) {
 for (let i = 0; i < total; i++) {
  const a = i * 2 * PI / total
  turn('petal_' + i, -amount * cos(a), 0, amount * sin(a))
 }
}
// Swing a row of loose parts one after another.
export function swing({turn}, names, u, pitch, roll) {
 names.forEach((name, i) => turn(name, pitch * wave(u, .18 + i * .11), 0, roll * wave(u, .3 + i * .13)))
}
