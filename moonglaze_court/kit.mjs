export const sides = [-1, 1]
const radians = degrees => degrees * Math.PI / 180

export function product(list, id, options) {
 const title = id.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
 const bones = []
 const entry = {id, title, bones, ...options}
 list.push(entry)
 let current

 function bone(name, x, y, z, parent = 'heart') {
  current = {name, pivot: [x, y, z], cubes: [], ...(parent ? {parent} : {})}
  bones.push(current)
 }
 function box(paint, x, y, z, w, h, d, {pitch = 0, yaw = 0, roll = 0, pivot = [x, y, z]} = {}) {
  const turned = pitch || yaw || roll
  current.cubes.push({
   paint, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d],
   ...(turned ? {rotation: [-pitch, yaw, -roll], pivot} : {})
  })
 }
 function petal(x, y, z, radius, angle, tilt, w, h, tone) {
  const px = x - radius * Math.sin(radians(angle)), pz = z - radius * Math.cos(radians(angle))
  const turn = {pitch: -tilt, yaw: angle, pivot: [px, y, pz]}
  const steps = w > 5 ? [[w, .5, 2], [w - 2, .3, 2], [w - 4, .2, 1]] : [[w, .72, 2], [w - 2, .28, 1]]
  let from = 0
  steps.forEach(([width, share, depth], i) => {
   const to = i === steps.length - 1 ? h : Math.round(from + h * share)
   const range = [from, to].map(v => Math.round(v * 100 / h)).join(':')
   box('petal:' + tone + ':' + range, px, y + (from + to) / 2, pz, width, to - from, depth, turn)
   from = to
  })
 }
 function ring(x, y, z, radius, total, offset, tilt, w, h, tone) {
  for (let i = 0; i < total; i++) petal(x, y, z, radius, offset + i * 360 / total, tilt, w, h, tone)
 }
 function lotus(x, y, z) {
  ring(x, y, z, 2.4, 6, 0, 56, 5, 6, 0)
  ring(x, y, z, 1.8, 5, 30, 24, 4, 7, 2)
  box('pearl', x, y + 3.5, z, 2, 7, 2, {yaw: 45})
 }
 function tassel(name, x, y, z, parent) {
  bone(name, x, y, z, parent)
  box('ivory', x, y - 1.5, z, 1, 3, 1)
  box('glaze', x, y - 4, z, 3, 3, 3)
  box('lamp', x, y - 8, z, 3, 5, 3)
 }
 // Return to an earlier bone so later boxes join it again.
 function use(name) {
  current = bones.find(b => b.name === name)
 }
 return {bone, box, petal, ring, lotus, tassel, use, bones}
}
