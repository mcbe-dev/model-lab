import {ramps} from './paint.mjs'

// Fur, feathers and hand-drawn faces for creature modules. A creature passes its
// own styles as `paints` in its options and names them in its boxes.
//
// A coat is painted in model space: it gets the resting position of each texel,
// so a saddle, a blaze or a pale belly runs on from one box to the next. Shading
// comes in tufts two or three texels wide with a lit root and a dark tip, laid
// along the lie of the fur. Color fields meet in a ragged edge of the same tufts.
const {floor, max, min, sin} = Math
export const ramp = hexes => hexes.split(' ')
export const shade = (tones, level) => {
 const list = typeof tones === 'string' ? ramps[tones] : tones
 return list[max(0, min(list.length - 1, Math.round(level)))]
}
export function hash(x, y = 0, seed = 0) {
 const n = sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
 return n - floor(n)
}
const jags = [0, .9, .3, 1, .5, .8, .1]

// Position of a texel along the surface: `across` the lie of the fur and `down` it.
// Fur falls down and back on the flanks and straight back on the top and belly.
function lie({side, at: [x, y, z]}, slant) {
 if (side > 3) return [x, z]
 return side % 2 ? [x, -y] : [z + slant * y, -y]
}
// region(x, y, z, f) names the tones and the base level at a resting position:
// ['fur', 4] or [ramp('...'), 3]. A third value scales the tufts there.
export function coat(region, {seed = 0, jag = 2, slant = .5, length = 6, share = .62, edge = true, rim = 0} = {}) {
 const paint = f => {
  const {side, x, y, W, H} = f, [across, down] = lie(f, slant)
  const column = floor(across / 2), jut = jags[((column + seed) % 7 + 7) % 7] * jag
  const [px, py, pz] = f.at
  const [tones, base, strength = 1] = side < 4 ? region(px, py + jut - jag / 2, pz, f) : region(px, py, pz - jut + jag / 2, f)
  const phase = floor(hash(column, side > 3 ? 1 : 0, seed) * length), along = floor(down + 400 + phase), row = floor(along / length), part = along % length
  const kind = hash(column, row, seed + 3)
  let level = base
  if (kind < share / 2) level += part < 3 ? strength : 0
  else if (kind < share) level -= part > length - 4 ? strength : 0
  if (edge && side < 4 && H > 3 && y === 0) level += .6
  if (edge && side < 4 && H > 3 && y === H - 1) level -= .8
  // A limb gets a lit leading edge and a shaded trailing one, so it stands off the body.
  if (rim && side % 2 === 0 && side < 4 && W > 2) level += (side ? x : W - 1 - x) === 0 ? rim : (side ? W - 1 - x : x) === 0 ? -rim : 0
  if (side === 5) level -= 1
  return shade(tones, level)
 }
 return Object.assign(paint, {world: true})
}

// Feathers in overlapping rows: a light edge on every scale and a dark gap under it.
export function plumage(region, {seed = 0, width = 3, height = 3, slant = 0} = {}) {
 const paint = f => {
  const {side} = f, [px, py, pz] = f.at, [across, down] = lie(f, slant)
  const [tones, base, strength = 1] = region(px, py, pz, f)
  const depth = floor(down + 400), row = floor(depth / height), part = depth % height
  const shifted = floor(across + 400 + (row % 2) * width / 2), place = shifted % width, scale = floor(shifted / width)
  let level = base + (hash(scale, row, seed) > .72 ? strength * .7 : 0)
  if (part === height - 1) level += place === floor(width / 2) ? strength : -strength
  else if (part === height - 2 && place !== floor(width / 2)) level += strength * .8
  return shade(tones, level - (side === 5 ? 1 : 0))
 }
 return Object.assign(paint, {world: true})
}

// Draws over single faces of a box. `faces` holds rows of characters by side, 0
// right, 1 front, 2 left, 3 back, 4 top, 5 bottom; `key` gives each character its
// [tones, level]. A dot keeps the coat below. Rows start at the top of a side, and
// at the back edge of the top face.
export function drawn(base, faces, key) {
 const art = Object.fromEntries(Object.entries(faces).map(([side, rows]) => [side, rows.trim().split('\n').map(row => row.trim())]))
 const paint = (f, argument) => {
  const mark = art[f.side]?.[f.y]?.[f.x]
  if (!mark || mark === '.') return base(f, argument)
  if (!key[mark]) throw Error('No tone for ' + mark)
  return shade(...key[mark])
 }
 return Object.assign(paint, {world: base.world})
}

// A paw or a foot: toes parted by dark gaps on the front and over the top edge.
export function toes(tones, level, {gap = 3, count = 3} = {}) {
 return Object.assign(f => {
  const {side, x, y, W, H} = f, parted = x % Math.max(2, Math.round((W + 1) / count)) === Math.max(1, Math.round((W + 1) / count) - 1)
  if (side === 1 && parted && y > 0) return shade(tones, level - gap)
  if (side === 4) return shade(tones, level + (y < H - 2 && hash(x, y >> 1, 5) > .6 ? -1 : 0) - (y >= H - 2 && parted ? 1 : 0) + (y === H - 1 && !parted ? 1 : 0))
  if (side === 5) return shade(tones, level - 2 - (hash(x >> 1, y >> 1, 2) > .5 ? 1 : 0))
  return shade(tones, level - (y === H - 1 && H > 1 ? 1 : 0) + (y === 0 && x % 3 === 1 ? 1 : 0))
 }, {world: false})
}
