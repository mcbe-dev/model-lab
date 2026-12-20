const {sin, cos, PI} = Math

export function rotate([x, y, z], [a, b, c]) {
 [y, z] = [cos(a) * y - sin(a) * z, sin(a) * y + cos(a) * z];
 [x, z] = [cos(b) * x + sin(b) * z, cos(b) * z - sin(b) * x]
 return [x * cos(c) - y * sin(c), x * sin(c) + y * cos(c), z]
}
// Exported geometry and animation rotations share one sign rule: X and Z turn
// opposite to a right-handed rotation in exported coordinates.
// https://github.com/JannisX11/blockbench/blob/master/js/formats/bedrock/bedrock.js
const handed = ([x, y, z]) => [-x * PI / 180, y * PI / 180, -z * PI / 180]
const subtract = (a, b) => a.map((v, i) => v - b[i])
const add = (a, b) => a.map((v, i) => v + b[i])

export const still = () => ({position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1]})

export function sample(track, time, fallback = 0) {
 if (!track) return [fallback, fallback, fallback]
 const keys = Object.entries(track).map(([t, v]) => [Number(t), v]).sort((a, b) => a[0] - b[0])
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
   position: sample(tracks?.position, time),
   rotation: sample(tracks?.rotation, time),
   scale: sample(tracks?.scale, time, 1)
  }]
 }))
}

export function transforms(bones, pose) {
 const table = {}
 for (const {name, pivot, parent} of bones) {
  const {position, rotation, scale} = {...still(), ...pose?.[name]}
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
 return bones.filter(include).flatMap(bone => bone.cubes.flatMap(cube => {
  const local = cubeSpace(cube)
  return corners.map(corner => space[bone.name](local(corner)))
 }))
}
export function bounds(points) {
 const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity]
 for (const point of points) point.forEach((v, i) => {
  low[i] = Math.min(low[i], v)
  high[i] = Math.max(high[i], v)
 })
 return {low, high}
}
// Steam puffs, kart flames, tire smoke and drift sparks grow from nothing and drift away:
// they never collide or touch the ground.
export const effect = name => /^(steam|flame|smoke|spark)_/.test(name)

// Bedrock adds the rotations and positions of animations that play together and scales by their weights.
// Each part is [pose, weight]; a layer at weight 0.5 contributes half of its offsets.
export function blend(bones, parts) {
 const pose = poseAt(bones)
 for (const [part, weight] of parts) for (const {name} of bones) {
  const own = part[name], into = pose[name]
  for (let i = 0; i < 3; i++) {
   into.position[i] += weight * own.position[i]
   into.rotation[i] += weight * own.rotation[i]
   into.scale[i] += weight * (own.scale[i] - 1)
  }
 }
 return pose
}
