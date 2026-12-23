import {transforms, cubeSpace, effect} from './rig.mjs'

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const units = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]

function solids(bones, pose) {
 const space = transforms(bones, pose)
 return bones.flatMap(({name, cubes}) => cubes.map(cube => {
  const local = cubeSpace(cube), center = space[name](local([0, 0, 0]))
  // A squashed bone shrinks its cubes. Growth stays out of the test: only glow and bellows swell.
  const reach = units.map(axis => Math.hypot(...space[name](local(axis)).map((v, i) => v - center[i])))
  return {
   bone: name, paint: cube.paint, center,
   axes: units.map(axis => space[name](local(axis, true), true)),
   half: reach.map((v, i) => Math.min(1, v / (cube.size[i] / 2 + (cube.inflate ?? 0))) * cube.size[i] / 2)
  }
 }))
}
const radius = ({axes, half}, axis) => axes.reduce((sum, a, i) => sum + Math.abs(dot(a, axis)) * half[i], 0)
function depth(a, b) {
 const gap = b.center.map((v, i) => v - a.center[i])
 const reach = Math.hypot(...a.half) + Math.hypot(...b.half)
 if (dot(gap, gap) >= reach * reach) return 0
 let least = Infinity
 const axes = [...a.axes, ...b.axes, ...a.axes.flatMap(u => b.axes.map(v => cross(u, v)))]
 for (const raw of axes) {
  const length = Math.hypot(...raw)
  if (length < 1e-4) continue
  const axis = raw.map(v => v / length)
  least = Math.min(least, radius(a, axis) + radius(b, axis) - Math.abs(dot(gap, axis)))
  if (least <= 0) return 0
 }
 return least
}
export function clashes(rig, poses) {
 const bones = rig.filter(({name}) => !effect(name))
 const rest = solids(bones), worst = {}
 const pairs = rest.flatMap((a, i) => rest.slice(i + 1).flatMap((b, k) =>
  a.bone === b.bone ? [] : [[i, i + 1 + k, depth(a, b)]]))
 poses.forEach((pose, frame) => {
  const parts = solids(bones, pose)
  for (const [i, j, base] of pairs) {
   const growth = depth(parts[i], parts[j]) - base
   const key = [parts[i].bone, parts[j].bone].join(' / ')
   if (growth > (worst[key]?.growth ?? 0)) worst[key] = {growth, frame, base, cubes: [i, j]}
  }
 })
 return worst
}
