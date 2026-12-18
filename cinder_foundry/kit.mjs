export const sides = [-1, 1]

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
  current.cubes.push({
   paint, inflate: +(.0015 * (count++ % 48)).toFixed(4),
   origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d],
   ...(pitch || yaw || roll ? {rotation: [-pitch, yaw, -roll], pivot} : {})
  })
 }
 function drum(paint, x, y, z, w, h, cut) {
  box(paint, x, y, z, w, h, w - 2 * cut)
  box(paint, x, y, z, w - 2 * cut, h, w)
 }
 function hoop(paint, x, y, z, radius, w, h, d) {
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4
   box(paint, x - radius * Math.sin(a), y, z - radius * Math.cos(a), w, h, d, {yaw: i * 45})
  }
 }
 function ingot(x, y, z, w, d, options) {
  box('gold', x, y, z, w, 2, d, options)
  box('gold', x, y + 1.5, z, w - 2, 1, d - 2, options && {...options, pivot: [x, y, z]})
 }
 return {bone, box, drum, hoop, ingot}
}
