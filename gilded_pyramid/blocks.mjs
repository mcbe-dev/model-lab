import {PNG} from 'pngjs'
import {colors} from './paint.mjs'

// Building blocks from the tomb. They share the guardians' palette: sandstone, gold leaf, lapis,
// faience turquoise and the red-orange glow of the cursed sun.
const {sand, gold, lapis, turq, dark, linen, blaze, red} = colors
export const title = id => id.split('_').map(s => s[0].toUpperCase() + s.slice(1)).join(' ')
export const pick = (ramp, t) => ramp[Math.max(0, Math.min(ramp.length - 1, Math.round(t)))]
export const hash = (x, y, s = 0) => {
 const n = Math.sin(x * 12.9898 + y * 78.233 + s * 37.719) * 43758.5453
 return n - Math.floor(n)
}
// Value noise on a 4 px lattice that repeats every 16 px, so full faces tile.
export function blob(x, y, s) {
 const fx = x / 4, fy = y / 4, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy
 const at = (i, j) => hash(((i % 4) + 4) % 4, ((j % 4) + 4) % 4, s)
 const a = at(ix, iy), b = at(ix + 1, iy), c = at(ix, iy + 1), d = at(ix + 1, iy + 1)
 const sx = u * u * (3 - 2 * u), sy = v * v * (3 - 2 * v)
 return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy
}
export const rim = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)

export function metal(ramp, base, f, patina = .96) {
 const {x, y, W, H, side} = f
 const n = hash(x, y, side + W * 3 + H)
  let tone = base + (n > .7 ? 1 : n < .2 ? -1 : 0)
 if (side < 4) {
  if (y === 0 && H > 1) tone = base + 2
  else if (y === H - 1 && H > 2) tone = base - 1
  if (x === W - 1 && W > 2) tone--
 } else if (side === 4) tone++
 else tone--
 return pick(ramp, tone)
}


// Hieroglyph columns, 16 rows of 5 px each. # is cut and painted lapis, + is turquoise and * is gold.
const glyphs = [
 ['.###.', '#...#', '.###.', '..#..', '#####', '..#..', '..#..', '.....', '.+++.', '+.+.+', '.+++.', '.....', '#.#.#', '.#.#.', '.....', '.....'],
 ['..**.', '.*..*', '*****', '..*..', '..*..', '.....', '#....', '##...', '###..', '.####', '..#..', '.#.#.', '.....', '+.+.+', '.+.+.', '.....'],
 ['.....', '#####', '#...#', '#.+.#', '#...#', '#####', '.....', '.###.', '#+++#', '.###.', '.....', '..*..', '.***.', '*****', '.....', '.....']
]
// Two glyph columns per face: x 2 to 6 and 9 to 13, with a carved rule between them.
function glyph(x, y, side) {
 const col = x >= 2 && x <= 6 ? 0 : x >= 9 && x <= 13 ? 1 : -1
 if (col < 0) return x === 7 || x === 8 ? (x === 7 ? sand[2] : sand[4]) : null
 const row = glyphs[(col + side) % 3][y], c = row[x - (col ? 9 : 2)]
 return c === '#' ? lapis[2] : c === '+' ? turq[3] : c === '*' ? gold[3] : null
}
const ashlar = f => {
 // Ashlar courses four pixels high with staggered eight-pixel blocks. Wind has rounded the upper edges.
 const {x, y, side} = f
 const r = Math.floor(y / 4), ry = y % 4, along = (x + (r % 2) * 4 + side * 5) % 8
 if (ry === 3 || along === 7) return sand[1]
 if (ry === 0) return pick(sand, 4 + (hash(x, y, side) > .7 ? 1 : 0))
 return pick(sand, 2.6 + blob(x, y, side) * 1.4 + (hash(x, y, side + 2) > .86 ? -1 : 0))
}
export const styles = {
 ashlar,
 // Ashlar with carved columns of glyphs on the sides. The top and bottom stay plain.
 hieroglyph(f) {
  const {x, y, side} = f
  if (side >= 4) return ashlar(f)
  if (x === 0 || x === 15) return sand[1]
  const g = glyph(x, y, side)
  if (g) return g
  return pick(sand, 3 + (hash(x, y, side) > .8 ? 1 : 0) - (y === 15 ? 1 : 0))
 },
 // Glazed faience in four-pixel tiles with gold grout. Lapis and turquoise alternate.
 faience(f) {
  const {x, y, side} = f, tx = x % 4, ty = y % 4
  if (tx === 3 || ty === 3) return gold[1]
  const blue = (Math.floor(x / 4) + Math.floor(y / 4) + side) % 2 === 0, ramp = blue ? lapis : turq
  if (tx === 0 && ty === 0) return ramp[5]
  return pick(ramp, 3 - (tx + ty) * .4 + (hash(x, y, side) > .85 ? 1 : 0))
 },
 // A fluted shaft: vertical grooves every three pixels, painted bands near the ends.
 shaft(f) {
  const {x, y, side} = f
  if (side >= 4) return pick(sand, 3 + ((x + y) % 3 === 0 ? 1 : 0) - (rim(f) === 0 ? 1 : 0))
  if (x % 3 === 2) return sand[1]
  return pick(sand, 3.4 + (x % 3 === 0 ? .8 : 0) + (hash(x, y, side) > .85 ? -1 : 0))
 },
 band(f) {
  const {y, H, side} = f
  if (side >= 4) return rim(f) === 0 ? gold[4] : pick(gold, 2 + (hash(f.x, f.y, side) > .6 ? 1 : 0))
  return pick([lapis[2], gold[3], turq[3], gold[3]], y % 4)
 },
 // The lotus capital: green-blue petals open over a gold ring.
 lotus(f) {
  const {x, y, H, side} = f
  if (side === 4) return pick(sand, 4 - (rim(f) === 0 ? 1 : 0) + (hash(x, y, 4) > .75 ? .8 : 0))
  if (side === 5) return pick(gold, 1 + (hash(x, y, 5) > .6 ? 1 : 0))
  const petal = (x % 4)
  if (y < H - 1 && petal !== 3) return pick(petal === 1 ? turq : lapis, 4 - y * .5)
  return gold[2 + (y === H - 1 ? 0 : 1)]
 },
 gilt: f => metal(gold, 2.6, f),
 flame(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return pick(blaze, 4 + (hash(x, y, 4) > .5 ? 1 : 0))
  const core = 1 - Math.abs(x + .5 - W / 2) / (W / 2)
  return pick(blaze, 1.4 + core * 2.6 + (1 - y / Math.max(1, H - 1)) * 1.2)
 },
 obsidian: f => metal(dark, 2.4, f)
}

function painter(p, extra = {}) {
 const boxes = p.bones.flatMap(b => b.cubes).sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 let width = 32, height
 do {
  width *= 2
  let x = 0, y = 0, line = 0
  for (const c of boxes) {
   const [w, h, d] = c.size
   if (x + 2 * (w + d) > width) {x = 0; y += line; line = 0}
   c.uv = [x, y]; x += 2 * (w + d); line = Math.max(line, h + d)
  }
  height = 2 ** Math.ceil(Math.log2(y + line))
 } while (height > width)
 const im = new PNG({width, height})
 for (const {uv: [u, v], size: [w, h, d], paint} of boxes) {
  const face = (a, b, W, H, side) => {
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
    im.data.writeUInt32BE((extra[paint] ?? styles[paint])({x, y, W, H, side}), 4 * ((v + b + y) * width + u + a + x))
  }
  face(d, 0, w, d, 4); face(d + w, 0, w, d, 5)
  face(0, d, d, h, 0); face(d, d, w, h, 1); face(d + w, d, d, h, 2); face(w + 2 * d, d, w, h, 3)
 }
 return im
}
export {painter as paintBlock}

export const blocks = []
function block(id, story, {light = 0, solid = {origin: [-8, 0, -8], size: [16, 16, 16]}, pick, span = 34, center = 8} = {}) {
 const cubes = []
 blocks.push({id, title: title(id), story, light, solid, pick, span, center, yaw: .62, pitch: .42, mob: false,
  bones: [{name: 'block', pivot: [0, 0, 0], cubes}]})
 return (paint, x, y, z, w, h, d) => cubes.push({paint, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d]})
}


block('pyramid_sandstone', 'Dressed sandstone from the outer casing of the pyramid. The courses are four pixels high and every block is offset from the one below.')('ashlar', 0, 8, 0, 16, 16, 16)
block('hieroglyph_wall', 'Sandstone carved with three columns of glyphs and painted in lapis, turquoise and gold. It tells how the colossus was raised.')('hieroglyph', 0, 8, 0, 16, 16, 16)
block('faience_tile', 'Glazed faience tiles from the burial chamber floor, lapis and turquoise in a checker set in gold grout.')('faience', 0, 8, 0, 16, 16, 16)
{
 const box = block('lotus_column', 'A column segment with a fluted shaft, painted bands and a lotus capital. Stack them to hold up the hall.', {
  solid: {origin: [-6, 0, -6], size: [12, 16, 12]}
 })
 box('ashlar', 0, 1, 0, 12, 2, 12)
 box('band', 0, 3, 0, 10, 2, 10)
 box('shaft', 0, 8, 0, 9, 8, 9)
 box('band', 0, 12.5, 0, 10, 1, 10)
 box('lotus', 0, 14.5, 0, 12, 3, 12)
}
{
 const box = block('sun_brazier', 'A gilded bowl on a sandstone pedestal that burns with the same red-orange fire as the colossus heart.', {
  light: 15, solid: {origin: [-6, 0, -6], size: [12, 14, 12]}
 })
 box('ashlar', 0, 2, 0, 10, 4, 10)
 box('obsidian', 0, 5, 0, 6, 2, 6)
 box('gilt', 0, 7, 0, 4, 2, 4)
 box('gilt', 0, 9, 0, 10, 2, 10)
 box('gilt', 0, 11, 0, 12, 2, 12)
 box('flame', 0, 12.5, 0, 8, 1, 8)
 box('flame', 0, 14, 0, 5, 2, 5)
 box('flame', 0, 15.5, 0, 2, 1, 2)
 for (const x of [-1, 1]) box('gilt', x * 5.5, 12.5, 0, 1, 1, 4)
}
