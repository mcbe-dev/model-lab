// Rigid transforms shared by the builder, the renderer and the motion review.
import Molang from 'molangjs'

const {sin, cos, asin, atan2, PI} = Math
const rest = {position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1]}
const add = (a, b) => a.map((v, i) => v + b[i])
const subtract = (a, b) => a.map((v, i) => v - b[i])
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

export function rotate([x, y, z], [a, b, c]) {
 [y, z] = [cos(a) * y - sin(a) * z, sin(a) * y + cos(a) * z];
 [x, z] = [cos(b) * x + sin(b) * z, cos(b) * z - sin(b) * x]
 return [x * cos(c) - y * sin(c), x * sin(c) + y * cos(c), z]
}
// Exported X and Z turns run opposite to a right-handed rotation. Boxes and clips share the rule.
const handed = ([x, y, z]) => [-x * PI / 180, y * PI / 180, -z * PI / 180]
const units = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
export const spun = (point, rotation) => rotate(point, handed(rotation))
// Euler angles of `inner` followed by `outer`, both in exported degrees.
export function compose(inner, outer) {
 const [X, Y, Z] = units.map(axis => spun(spun(axis, inner), outer))
 const angles = [atan2(Y[2], Z[2]), asin(Math.max(-1, Math.min(1, -X[2]))), atan2(X[1], X[0])]
 return angles.map((v, i) => +((i === 1 ? 1 : -1) * v * 180 / PI).toFixed(4) || 0)
}

const parser = new Molang()
const numeric = (value, time) => typeof value === 'number' ? value
 : (parser.parse(value, {'query.anim_time': time, 'query.life_time': 0}) % 360 + 540) % 360 - 180
// A spinner is a MoLang track. This samples its clip offset; clock() adds the turning of the entity clock.
export function sample(track, time, fallback = 0) {
 if (!track) return [fallback, fallback, fallback]
 if (Array.isArray(track)) return track.map(value => numeric(+value === +value ? +value : value, time))
 const keys = Object.entries(track).map(([t, v]) => [+t, v]).sort((a, b) => a[0] - b[0])
 const next = keys.findIndex(([t]) => t >= time)
 if (next < 0) return [...keys.at(-1)[1]]
 const [t1, b] = keys[next]
 if (!next || t1 === time) return [...b]
 const [t0, a] = keys[next - 1]
 return a.map((v, i) => v + (b[i] - v) * (time - t0) / (t1 - t0))
}
export function poseAt(bones, clip, time) {
 return Object.fromEntries(bones.map(({name}) => {
  const tracks = clip?.bones[name]
  return [name, {
   position: sample(tracks?.position, time), rotation: sample(tracks?.rotation, time), scale: sample(tracks?.scale, time, 1)
  }]
 }))
}
export const SPIN = 112.5
export function clock(spins, pose, life) {
 for (const [name, {axis, turns}] of Object.entries(spins ?? {})) {
  const k = 'xyz'.indexOf(axis)
  pose[name] = {...pose[name], rotation: pose[name].rotation.map((v, i) => i === k ? v + (k === 1 ? 1 : -1) * SPIN * turns * life : v)}
 }
 return pose
}

export function transforms(bones, pose) {
 const table = {}
 for (const {name, pivot, parent} of bones) {
  const {position, rotation, scale} = {...rest, ...pose?.[name]}
  const turn = handed(rotation)
  table[name] = (point, direction = false) => {
   const moved = direction
    ? rotate(point, turn)
    : add(add(rotate(subtract(point, pivot).map((v, i) => v * scale[i]), turn), pivot), position)
   return parent ? table[parent](moved, direction) : moved
  }
 }
 return table
}
export function cubeSpace({origin, size, inflate = 0, rotation, pivot}) {
 const center = origin.map((v, i) => v + size[i] / 2)
 const turn = rotation && handed(rotation)
 return (point, direction = false) => {
  if (direction) return turn ? rotate(point, turn) : point
  const local = point.map((v, i) => center[i] + v * (size[i] / 2 + inflate))
  return turn ? add(rotate(subtract(local, pivot), turn), pivot) : local
 }
}
const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x, y, z])))
export function vertices(bones, pose, include = () => true) {
 const space = transforms(bones, pose)
 return bones.filter(b => include(b) && !hidden(b, bones, pose)).flatMap(bone => bone.cubes.flatMap(cube => {
  const local = cubeSpace(cube)
  return corners.map(corner => space[bone.name](local(corner)))
 }))
}
// A bone at zero scale, or under one, draws nothing.
export function hidden(bone, bones, pose) {
 for (let b = bone; b; b = b.parent && bones.find(o => o.name === b.parent)) if (pose?.[b.name]?.scale.every(v => Math.abs(v) < .02)) return true
 return false
}
export function bounds(points) {
 const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity]
 for (const point of points) point.forEach((v, i) => {
  low[i] = Math.min(low[i], v)
  high[i] = Math.max(high[i], v)
 })
 return {low, high}
}
