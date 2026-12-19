import {PNG} from 'pngjs'
import {colors} from './paint.mjs'

// Building blocks and salvage items from the drowned port. They share the crew palette:
// copper with verdigris, wreck oak, reef stone, coral, pearl and lantern glass.
const {bronze, reef, dark, oak, pearl, pink, rose, gold, light} = colors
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
 if (n > patina) return pick(reef, 2 + (n > (1 + patina) / 2 ? 1 : 0))
 let tone = base + (n > .7 ? 1 : n < .2 ? -1 : 0)
 if (side < 4) {
  if (y === 0 && H > 1) tone = base + 2
  else if (y === H - 1 && H > 2) tone = base - 1
  if (x === W - 1 && W > 2) tone--
 } else if (side === 4) tone++
 else tone--
 return pick(ramp, tone)
}

const styles = {
 // Riveted copper sheets in an 8 px grid. Verdigris gathers along the lower seams.
 plating(f) {
  const {x, y, side} = f, px = x % 8, py = y % 8
  if (px === 7 || py === 7) return bronze[0]
  const rivet = (px === 1 || px === 5) && (py === 1 || py === 5)
  const green = blob(x, y, side % 4 === side ? side : 0) + py * .045 + (px === 6 || py === 6 ? .1 : 0)
  if (rivet) return green > .84 ? reef[4] : bronze[5]
  if ((px === 1 || px === 5) && (py === 2 || py === 6)) return green > .84 ? reef[1] : bronze[1]
  if (green > .84) return pick(reef, 2 + (green > .94 ? 1 : 0) + (hash(x, y, 9) > .75 ? 1 : 0))
  if (green > .79) return reef[2]
  if (py === 0) return bronze[4]
  if (px === 0) return bronze[3]
  if (py === 6) return bronze[1]
  const n = hash(x, y, side)
  return pick(bronze, 2.4 + (n > .78 ? 1 : n < .18 ? -1 : 0))
 },
 // Weathered hull boards four pixels deep with staggered butts and green nails.
 planks(f) {
  const {x, y, W, side} = f, r = Math.floor(y / 4), ry = y % 4
  if (ry === 3) return oak[0]
  const joint = (r * 7 + 3 + side * 5) % 16
  const along = ((x - joint) % 16 + 16) % 16
  if (along === 0 && W >= 8) return oak[1]
  if (W >= 8 && (along === 1 || along === 15) && ry === 1) return reef[3]
  if (ry === 0) return pick(oak, along % 5 === 2 ? 4 : 5)
  const grain = hash(r, Math.floor(along / 3), side) > .62 ? -1 : 0
  if (ry === 2 && hash(x, r, side + 4) > .9) return reef[1]
  return pick(oak, 3 + grain + (hash(r, side) > .5 ? 0 : -.4) + (ry === 2 && along % 6 === 4 ? -1 : 0))
 },
 // Teal seabed stone in short courses with barnacle clusters. The top is mossy.
 reefstone(f) {
  const {x, y, side} = f
  if (side >= 4) {
   const n = blob(x, y, side + 3)
   const cx = x % 5, cy = y % 5, cell = hash(Math.floor(x / 5), Math.floor(y / 5), side)
   if (cell > .72 && x < 15 && y < 15) {
    if (cx === 1 && cy === 0) return pearl[4]
    if (cy === 1 && cx < 3) return pearl[cx === 2 ? 2 : 3]
    if (cy === 2 && cx === 2) return pearl[1]
   }
   return pick(reef, 1.6 + n * 2.6 + (hash(x, y, 2) > .8 ? 1 : 0))
  }
  const r = Math.floor(y / 4), ry = y % 4
  const a = (r * 5 + side * 3) % 16, b = (a + 7) % 16
  if (ry === 3 || x === a || x === b) return dark[1]
  const cx = x % 4, cell = hash(Math.floor(x / 4), r, side)
  if (cell > .7 && ry < 3 && cx < 3) {
   if (cx === 1 && ry === 0) return pearl[4]
   if (ry === 1) return pearl[cx === 2 ? 2 : 3]
   if (ry === 2 && cx === 2) return pearl[1]
  }
  if (ry === 0) return reef[3]
  return pick(reef, 1.6 + blob(x, y, side) * 1.4 + (hash(x, y, side) > .82 ? 1 : 0))
 },
 coral(f) {
  const {x, y, H, side} = f
  if (side === 4) return pink[5]
  if (side === 5) return rose[1]
  return pick(pink, 4 - 2.4 * y / Math.max(1, H - 1) + (x === 0 ? .6 : 0) + (hash(x, y, H) > .8 ? -1 : 0))
 },
 sponge(f) {
  const {x, y, side} = f
  if (side === 4) return rim(f) === 0 ? gold[3] : gold[0]
  return pick(gold, 3 - y * .7 + (hash(x, y, side) > .7 ? -1 : 0))
 },
 bronze: f => metal(bronze, 2, f),
 patina(f) {
  const {x, y, W, H, side} = f
  if (side < 4 && y === 0 && H > 1) return bronze[4]
  if (side < 4 && y === H - 1 && H > 2) return bronze[1]
  return pick(reef, 2.3 + (hash(x, y, side + W) > .7 ? 1 : hash(x, y, side) < .2 ? -1 : 0))
 },
 glass(f) {
  const {x, y, W, H, side} = f
  if (side >= 4) return rim(f) === 0 ? light[2] : pick(light, 3.5 + (hash(x, y, side) > .6 ? 1 : 0) - (x + y > W ? 1 : 0))
  const core = 1 - Math.abs(x + .5 - W / 2) / (W / 2)
  // A wick flame stands in the middle of each pane, so the cage reads against a calmer glow.
  const cx = Math.abs(x + .5 - W / 2)
  if (cx < 1 && y >= 2 && y < H - 2) return y < H - 3 ? light[5] : bronze[1]
  if (cx < 2 && y >= 3 && y < H - 2) return light[4]
  if (x === 1 && y > 0 && y < H - 2) return light[4]
  return pick(light, 1.4 + core * 1.6 - (y === H - 1 ? 1 : 0) + (hash(x, y, side) > .75 ? 1 : 0))
 },
 rope(f) {
  const {x, y, W, H, side} = f
  const along = side >= 4 ? (W > H ? x : y) : W > H ? x : y, across = side >= 4 ? (W > H ? y : x) : W > H ? y : x
  const twist = ((along + across) % 4 + 4) % 4
  return pick(pearl, (twist < 2 ? 3 : 2) - (twist === 3 ? 1 : 0))
 },
 // Crate boards run across a darker frame of corner posts.
 crate(f) {
  const {x, y, W, H, side} = f
  const frame = x < 2 || x >= W - 2 || y < 2 || y >= H - 2
  if (frame) {
   const edge = x === 0 || y === 0
   return pick(oak, (edge ? 3 : 2) + (hash(x, y, side + 6) > .8 ? -1 : 0) - (x === W - 1 || y === H - 1 ? 1 : 0))
  }
  // A diagonal brace crosses each side panel, like a dock crate.
  const u = x - 2, v = y - 2, n = W - 4
  const d = side >= 4 ? Infinity : Math.abs(u - (side % 2 ? v : n - 1 - v))
  if (d < 2) return pick(oak, (d ? 3 : 4) + (hash(x, y, side + 12) > .8 ? -1 : 0))
  if (d === 2) return oak[1]
  const along = side >= 4 ? x : y, r = (along - 2) % 3
  if (r === 2) return oak[1]
  if (side < 4 && x === Math.floor(W / 2) && r === 0) return reef[3]
  return pick(oak, 4 - r + (hash(Math.floor((along - 2) / 3), side >= 4 ? y >> 2 : x >> 2, side) > .6 ? -1 : 0) - .2)
 }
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

block('verdigris_plating', 'Copper sheets riveted over the drowned gate. Sixty tides have turned the seams green.')('plating', 0, 8, 0, 16, 16, 16)
block('wreck_planks', 'Hull boards pried from the old wrecks. The copper nails went green long before the salvagers came.')('planks', 0, 8, 0, 16, 16, 16)
{
 const box = block('coral_ledge', 'A half block of reef stone crusted with barnacles. Rose coral, a sea fan and a yellow tube sponge grow on top.', {
  solid: {origin: [-8, 0, -8], size: [16, 8, 16]}, pick: {origin: [-8, 0, -8], size: [16, 15, 16]}
 })
 box('reefstone', 0, 4, 0, 16, 8, 16)
 // Two coral sprigs branch from the ledge.
 box('coral', -3, 10.5, -2, 2, 5, 2)
 box('coral', -5, 11.5, -2, 2, 1, 2)
 box('coral', -5.5, 13, -2, 1, 2, 1)
 box('coral', -1.5, 13.5, -2, 1, 1, 1)
 box('coral', 3, 11.5, 3, 2, 7, 2)
 box('coral', 5, 12.5, 3, 2, 1, 2)
 box('coral', 5.5, 14, 3, 1, 2, 1)
 box('coral', 1, 10.5, 3, 2, 1, 2)
 box('coral', .5, 12, 3, 1, 2, 1)
 // A sea fan rises behind the sprigs and gives the ledge a broad, flat outline from the side.
 box('coral', -4, 9, 5.5, 1, 2, 1)
 box('coral', -4, 12, 5.5, 5, 4, 1)
 box('coral', -4, 14.5, 5.5, 3, 1, 1)
 box('sponge', 4.5, 9.5, -4.5, 3, 3, 3)
 box('sponge', 6.5, 9, -2.5, 1, 2, 1)
}
{
 const box = block('diving_lantern', 'A salvager\'s lantern with a barred copper cage and a verdigris cap. It hangs from the diving lines at the gate.', {
  light: 14, solid: {origin: [-6, 0, -6], size: [12, 16, 12]}, span: 30
 })
 box('bronze', 0, 1, 0, 12, 2, 12)
 box('patina', 0, 2.5, 0, 10, 1, 10)
 box('glass', 0, 7, 0, 8, 8, 8)
 for (const x of [-1, 1]) for (const z of [-1, 1]) box('bronze', x * 5, 7, z * 5, 2, 8, 2)
 // Two cage bars on each pane frame the wick flame between them.
 for (const a of [-2.5, 2.5]) for (const s of [-1, 1]) {
  box('bronze', a, 7, s * 4.4, 1, 7, 1)
  box('bronze', s * 4.4, 7, a, 1, 7, 1)
 }
 box('patina', 0, 12, 0, 12, 2, 12)
 box('bronze', 0, 13.5, 0, 8, 1, 8)
 box('bronze', 0, 14.5, 0, 2, 1, 2)
 for (const x of [-1, 1]) box('bronze', x * 2.5, 15, 0, 1, 2, 1)
 box('bronze', 0, 16.5, 0, 6, 1, 1)
}
{
 const box = block('salvage_crate', 'A braced wreck crate lashed with hemp rope and capped in copper. Nobody has opened it since it came up.', {
  solid: {origin: [-7, 0, -7], size: [14, 14, 14]}
 })
 box('crate', 0, 6.5, 0, 14, 13, 14)
 for (const x of [-1, 1]) for (const z of [-1, 1]) for (const y of [1.5, 11.5]) box('bronze', x * 6, y, z * 6, 3, 3, 3)
 box('rope', 0, 7, 0, 2, 14, 15)
 box('rope', 0, 14.5, 0, 4, 1, 3)
}
