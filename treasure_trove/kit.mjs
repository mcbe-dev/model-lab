// Builds a chest from its module in chests/. Positions are box centers in model units, 16 per block, with the
// front at negative Z and positive X on the right side of a front view. Positive pitch lifts the front, positive
// yaw turns the front toward negative X and positive roll tips the top toward negative X.
import {compose, spun, vertices, bounds} from './rig.mjs'

export const sides = [-1, 1]
export const hand = s => s < 0 ? 'left' : 'right'
const {sin, cos, PI, round, max} = Math

export function builder(bones, spins = {}) {
 let current
 function bone(name, x, y, z, parent = 'body') {
  if (bones.some(b => b.name === name)) throw Error('Duplicate bone ' + name)
  if (parent && !bones.some(b => b.name === parent)) throw Error(name + ' needs its parent ' + parent + ' first')
  current = {name, pivot: [x, y, z], ...(parent ? {parent} : {}), cubes: []}
  bones.push(current)
 }
 // `skin` paints single faces: {front, back, left, right, top, bottom}. `about` turns the box around another
 // point than its center. `puff` grows it by a fraction of a unit without changing its texture.
 function box(paint, x, y, z, w, h, d, {pitch = 0, yaw = 0, roll = 0, about, skin, puff} = {}) {
  if (![w, h, d].every(n => Number.isInteger(n) && n > 0)) throw Error(current.name + ' ' + paint + ' needs whole box sizes, got ' + [w, h, d])
  const rotation = [-pitch, yaw, -roll], turned = rotation.some(v => v)
  let center = [x, y, z]
  if (turned && about) center = spun(center.map((v, i) => v - about[i]), rotation).map((v, i) => v + about[i])
  current.cubes.push({
   paint: skin ? {base: paint, ...skin} : paint,
   origin: [center[0] - w / 2, center[1] - h / 2, center[2] - d / 2].map(v => +v.toFixed(4)), size: [w, h, d],
   ...(puff ? {inflate: puff} : {}), ...(turned ? {rotation, pivot: center.map(v => +v.toFixed(4))} : {})
  })
 }
 // Four walls around an opening. `y` is the bottom. `inside` paints the inner faces and `top` the upper edge.
 function band(paint, y, w, h, d, wall, {inside, top, bottom, x = 0, z = 0, back = paint, side = paint} = {}) {
  const faces = inner => inside || top || bottom ? {skin: {...(inside ? {[inner]: inside} : {}), ...(top ? {top} : {}), ...(bottom ? {bottom} : {})}} : {}
  box(paint, x, y + h / 2, z - (d - wall) / 2, w, h, wall, faces('back'))
  box(back, x, y + h / 2, z + (d - wall) / 2, w, h, wall, faces('front'))
  for (const s of sides) box(side, x + s * (w - wall) / 2, y + h / 2, z, wall, h, d - 2 * wall, faces(s < 0 ? 'right' : 'left'))
 }
 function tub(paint, y, w, h, d, {wall = 2, floor = 1, inside = 'lining', ...options} = {}) {
  band(paint, y, w, h, d, wall, {inside, ...options})
  box(paint, options.x ?? 0, y + floor / 2, options.z ?? 0, w - 2 * wall, floor, d - 2 * wall, {skin: {top: inside}})
 }
 // Eight straight segments around an axis. `w` runs along the ring, `thick` away from its center.
 function ring(paint, x, y, z, radius, {axis = 'y', deep = 1, thick = 1, w = max(1, round((radius + thick / 2) * .83)), alternate = paint, n = 8, twist = 0} = {}) {
  for (let i = 0; i < n; i++) {
   const degrees = twist + i * 360 / n, a = degrees * PI / 180, style = i % 2 ? alternate : paint
   if (axis === 'y') box(style, x - radius * sin(a), y, z - radius * cos(a), w, deep, thick, {yaw: degrees})
   else if (axis === 'z') box(style, x + radius * sin(a), y + radius * cos(a), z, w, thick, deep, {roll: -degrees})
   else box(style, x, y + radius * cos(a), z + radius * sin(a), deep, thick, w, {pitch: degrees})
  }
 }
 // An eight-sided disc from two crossed boxes. Flat for axis 'y', standing for 'x' and 'z'.
 function disc(paint, x, y, z, size, {axis = 'y', deep = 1, cut = max(1, round(size * .29)), pitch = 0, yaw = 0, roll = 0, about = [x, y, z]} = {}) {
  for (const [a, b] of [[size, size - 2 * cut], [size - 2 * cut, size]]) {
   const dims = axis === 'y' ? [a, deep, b] : axis === 'z' ? [a, b, deep] : [deep, a, b]
   box(paint, x, y, z, ...dims, {pitch, yaw, roll, about})
  }
 }
 // A crystal column that narrows toward its tip. `lean` tilts it around its foot.
 function crystal(paint, x, y, z, w, h, {pitch = 0, yaw = 0, roll = 0} = {}) {
  const turn = {pitch, yaw, roll, about: [x, y, z]}
  box(paint, x, y + h / 2, z, w, h, w, turn)
  if (w > 1) box(paint, x, y + h + .5, z, w - 1, 1, w - 1, turn)
  if (w > 2) box(paint, x, y + h + 1.5, z, w - 2, 1, w - 2, turn)
 }
 // An ingot: a wide foot and a narrower top.
 function ingot(paint, x, y, z, w, d, options = {}) {
  const turn = {...options, about: options.about ?? [x, y, z]}
  box(paint, x, y, z, w, 1, d, turn)
  box(paint, x, y + 1, z, w - 1, 1, d - 1, turn)
 }
 // A named point for sparks, dust and snow.
 const spot = (name, x, y, z) => { (current.locators ??= {})[name] = [x, y, z] }
 // The current bone turns with the entity clock in every clip.
 const spin = (axis, turns = 1) => { spins[current.name] = {axis, turns} }
 return {bone, box, band, tub, ring, disc, crystal, ingot, spot, spin, get cubes() { return current.cubes }}
}

export function chest(id, {info, model, key: drawKey, icon, styles, tones, glow, motion}) {
 const title = id.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
 const bones = [], spins = {}, flights = []
 const p = {id, title, mob: true, yaw: .55, pitch: .3, collision: {width: 1, height: 1}, ...info, bones, spins, flights}
 const kit = builder(bones, spins)
 kit.bone('root', 0, 0, 0, null)
 kit.bone('body', 0, 0, 0, 'root')
 model({
  ...kit,
  // The hinge sits on the rear edge of the rim, so the lid swings clear of the body.
  lid(y, z) { kit.bone('lid', 0, y, z) },
  // Whatever fills the keyhole turns with the key.
  lock(x, y, z) { p.keyhole = [x, y, z]; kit.bone('lock', x, y, z) },
  // A treasure that rests inside the closed chest and hovers at `to` while it is open.
  loot(name, x, y, z, to, options = {}) {
   if (!bones.some(b => b.name === 'loot')) kit.bone('loot', 0, 0, 0)
   kit.bone(name, x, y, z, 'loot')
   flights.push({name, at: [x, y, z], to, ...options})
  },
  topper(x, y, z, options = {}) {
   p.topper = {at: [x, y, z], to: [x, y + 9, z], ...options}
   kit.bone('topper', x, y, z, 'root')
  }
 })
 if (!p.keyhole) throw Error(id + ' has no lock')
 // The key is drawn once: grip at the origin, bow below it, bit pointing up. The lock holds a turned copy.
 const held = [{name: 'grip_root', pivot: [0, 0, 0], cubes: []}]
 const forge = builder(held)
 forge.bone('key', 0, 0, 0, 'grip_root')
 drawKey(forge)
 const {depth = 4} = info.key, [x, y, z] = p.keyhole
 const tip = bounds(vertices(held)).high[1], turn = [-90, 0, 0]
 kit.bone('key', x, y, z)
 for (const {origin, size, rotation = [0, 0, 0], paint, inflate} of held[1].cubes) {
  const center = spun(origin.map((v, i) => v + size[i] / 2), turn).map((v, i) => v + [x, y, z + depth - tip][i])
  kit.cubes.push({
   paint, origin: center.map((v, i) => +(v - size[i] / 2).toFixed(4)), size: [...size], ...(inflate ? {inflate} : {}),
   rotation: compose(rotation, turn), pivot: center.map(v => +v.toFixed(4))
  })
 }
 p.key = {...info.key, id: id + '_key', bones: held}
 // Paint and motion stay out of the listed metadata.
 for (const [name, value] of Object.entries({icon, styles, tones, glow, motion})) Object.defineProperty(p, name, {value: value ?? {}})
 return p
}
