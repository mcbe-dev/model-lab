export const sides = [-1, 1]
const radians = degrees => degrees * Math.PI / 180
const facet = Math.SQRT2 - 1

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
 function drum(paint, x, y, z, across, h) {
  for (let i = 0; i < 4; i++) box(paint, x, y, z, Math.round(across * facet), h, across, {yaw: i * 45})
 }
 function wall(paint, x, y, z, radius, h, d, tilt = 0) {
  const w = Math.round(2 * facet * (radius + h * Math.sin(radians(tilt))))
  for (let i = 0; i < 8; i++) {
   const angle = i * 45, px = x - radius * Math.sin(radians(angle)), pz = z - radius * Math.cos(radians(angle))
   box(paint, px, y + h / 2, pz, w, h, d, {pitch: -tilt, yaw: angle, pivot: [px, y, pz]})
  }
 }
 function gaze(parent, x, y, face, {eye = 'eye', lid, w = 3, h = 4, at = 0, name = 'lids', wink}) {
  for (const s of sides) box(wink === s ? lid : eye, at + s * x, y, face, w, h, 1)
  bone(name, at, y, face, parent)
  for (const s of sides) box(lid, at + s * x, y, face + 1.3, w, h, 1)
 }
 function sideGaze(parent, face, y, z, {eye = 'eye', lid, h = 4, d = 3}) {
  for (const s of sides) box(eye, s * face, y, z, 1, h, d)
  for (const s of sides) {
   bone('lid_' + s, s * face, y, z, parent)
   box(lid, s * (face - 1.3), y, z, 1, h, d)
  }
 }
 return {bone, box, drum, wall, gaze, sideGaze}
}
