// Small vectors and 3x3 matrices for solving and reviewing poses. A frame {m, t} takes a point of the rest
// model to the world: m times the point, plus t.
const {sin, cos, PI} = Math
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const apply = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)]
export const flip = m => [0, 1, 2].map(i => [m[0][i], m[1][i], m[2][i]])
export const times = (a, b) => {
 const columns = flip(b)
 return a.map(row => columns.map(column => dot(row, column)))
}

// Rotation matrices follow rig.mjs: pitch about X first, then yaw about Y, then roll about Z.
export function matrix(pitch, yaw = 0, roll = 0) {
 const [a, b, c] = [pitch, yaw, roll].map(v => v * PI / 180)
 const [sa, ca, sb, cb, sc, cc] = [sin(a), cos(a), sin(b), cos(b), sin(c), cos(c)]
 return [
  [cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa],
  [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa],
  [-sb, cb * sa, cb * ca]
 ]
}
// Exported rotations turn X and Z the other way.
export const exported = ([x, y, z]) => matrix(-x, y, -z)

const none = [0, 0, 0], one = [1, 1, 1]
export function place({pivot}, {position = none, rotation = none, scale = one} = {}, {m, t} = {m: matrix(0), t: none}) {
 const turn = exported(rotation).map(row => row.map((v, i) => v * scale[i]))
 return {m: times(m, turn), t: plus(t, apply(m, minus(plus(pivot, position), apply(turn, pivot))))}
}
// The world frame of every bone of a pose.
export function frames(bones, pose = {}) {
 const table = {}
 for (const bone of bones) table[bone.name] = place(bone, pose[bone.name], table[bone.parent])
 return table
}
// A box in its own axes: the middle, the half sizes and the three directions of its edges.
export function solid({origin, size, rotation, pivot}, {m, t}) {
 const middle = [0, 1, 2].map(i => origin[i] + size[i] / 2), turn = rotation && exported(rotation)
 const spot = turn ? plus(apply(turn, minus(middle, pivot)), pivot) : middle
 const axes = flip(turn ? times(m, turn) : m), half = size.map(v => v / 2)
 return {center: plus(apply(m, spot), t), axes, half}
}
export const corners = ({center, axes, half}, grow = 0) => [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => {
 const k = [x * (half[0] + grow), y * (half[1] + grow), z * (half[2] + grow)]
 return [0, 1, 2].map(i => center[i] + axes[0][i] * k[0] + axes[1][i] * k[1] + axes[2][i] * k[2])
})))
