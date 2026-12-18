export const sides = [-1, 1]
const degrees = radians => radians * 180 / Math.PI

export function product(list, id, options) {
 const title = id.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
 const bones = []
 const entry = {id, title, bones, ...options}
 list.push(entry)
 let current, count = 0

 function bone(name, x, y, z, parent = 'heart') {
  current = {name, pivot: [x, y, z], cubes: [], ...(parent ? {parent} : {})}
  bones.push(current)
 }
 function box(paint, x, y, z, w, h, d, {pitch = 0, yaw = 0, roll = 0, pivot = [x, y, z]} = {}) {
  const turned = pitch || yaw || roll
  const inflate = Math.min(w, h, d) ? +(.0015 * (count++ % 48)).toFixed(4) : 0
  current.cubes.push({
   paint, inflate, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d],
   ...(turned ? {rotation: [-pitch, yaw, -roll], pivot} : {})
  })
 }
 function beam(paint, from, to, w, h, extra = 0) {
  const [x, y, z] = to.map((v, i) => v - from[i]), length = Math.hypot(x, y, z)
  box(paint, ...from.map((v, i) => (v + to[i]) / 2), w, h, Math.max(1, Math.round(length + extra)), {
   pitch: degrees(Math.asin(y / length)), yaw: Math.hypot(x, z) < 1e-6 ? 0 : degrees(Math.atan2(-x, -z))
  })
 }
 function curve(paint, points, widths, extra = 1) {
  points.slice(1).forEach((to, i) => beam(paint, points[i], to, widths[i], widths[i], extra))
 }
 function locks(paint, axis, at, from, to, top, lengths, {width = 4, thick = 3, flare = 0} = {}) {
  const total = Math.round((to - from) / width), step = (to - from) / total
  for (let i = 0; i < total; i++) {
   const length = lengths[i % lengths.length], along = from + step * (i + .5), y = top - length / 2
   const style = paint + ':' + i % 3
   if (axis === 'z') box(style, at, y, along, thick, length, width, {roll: Math.sign(at) * flare, pivot: [at, top, along]})
   else box(style, along, y, at, width, length, thick, {pitch: -Math.sign(at) * flare, pivot: [along, top, at]})
  }
 }
 function lantern(name, x, y, z, parent, size = 6, glass = 'lamp') {
  bone(name, x, y, z, parent)
  box('iron', x, y - 1.5, z, 2, 3, 2)
  box('iron', x, y - 4, z, size, 2, size)
  box('iron', x, y - 5.5, z, size + 2, 1, size + 2)
  box(glass, x, y - 6 - size / 2 - .5, z, size, size + 1, size)
  for (const s of sides) for (const e of sides) box('iron', x + s * size / 2, y - 6.5 - size / 2, z + e * size / 2, 1, size + 1, 1)
  box('iron', x, y - 8 - size, z, size + 2, 2, size + 2)
 }
 return {bone, box, beam, curve, locks, lantern}
}
