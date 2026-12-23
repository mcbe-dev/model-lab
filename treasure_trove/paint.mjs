// Paints every face at native resolution and packs one box UV island per distinct box.
import {PNG} from 'pngjs'
import {ramps, glows, luminance, noise, pick, rim, reach, metal, polish, rivet, shine, facet, slant} from './brushes.mjs'

export const faces = ['left', 'front', 'right', 'back', 'top', 'bottom']

// Shared styles. Write options after colons: 'plate:steel:3' reads the steel ramp at base tone 3.
// A chest adds its own styles and ramps, and may replace these.
const shared = {
 metal: (f, tones, base = 2) => metal(f.tones(tones), base, f),
 polish: (f, tones, base = 3) => polish(f.tones(tones), base, f),
 gold: (f, base = 3) => polish(ramps.gold, base, f),
 brass: (f, base = 3) => polish(ramps.brass, base, f),
 iron: (f, base = 2) => metal(ramps.iron, base, f),
 steel: (f, base = 2) => metal(ramps.steel, base, f),
 silver: (f, base = 3) => polish(ramps.silver, base, f),
 stone: (f, base = 2) => metal(ramps.stone, base, f),
 // Riveted sheet with a dark seam just inside its edge.
 plate(f, tones, base = 2, stud) {
  const list = f.tones(tones)
  return rivet(f, stud ? pick(f.tones(stud), 5) : list.at(-1), list[0]) ?? metal(list, base, f)
 },
 // A raised frame around a sunken field.
 panel(f, tones, base = 2, field = tones, low = 1) {
  const edge = rim(f)
  if (f.side === 5 || f.W < 5 || f.H < 4 || edge === 0) return metal(f.tones(tones), base, f)
  if (edge === 1) return pick(f.tones(field), f.y === 1 || f.x === f.W - 2 ? 0 : low + 1)
  return metal(f.tones(field), low, {...f, x: f.x - 2, y: f.y - 2, W: f.W - 4, H: f.H - 4}, 7)
 },
 // Boards run along the longer side of the face, `wide` texels each, with broken joints and knots.
 plank(f, tones = 'oak', base = 2, wide = 3) {
  const {x, y, W, H, side} = f, list = f.tones(tones)
  const across = W >= H ? y : x, along = W >= H ? x : y, board = Math.floor(across / wide)
  const start = Math.floor(noise(board, side, f, 31, 1) * 7), n = noise(along + start, board * 2, f, side + 3, 3)
  if (across % wide === wide - 1 && across < Math.min(W, H) - 1) return pick(list, base - 2)
  if ((along + start * 3) % 11 === 10 && Math.max(W, H) > 9) return pick(list, base - 1.6)
  const light = across % wide === 0 ? 1 : 0, tint = noise(board, 3, f, side + 17, 1) > .6 ? 1 : 0
  if (noise(along, across, f, side + 41, 1) > .965) return pick(list, base - 1)
  return pick(list, base + light * (n > .35 ? 1 : 0) + tint * .6 - (n < .2 ? 1 : 0) + (side === 4 ? .6 : side === 5 ? -1 : 0))
 },
 // Loose coins seen from above, or the edges of stacked coins from the side.
 coins(f, tones = 'gold', gem) {
  const {x, y, W, H, side} = f, list = f.tones(tones)
  if (side < 4) {
   const n = noise(x, y * 2, f, side + 5, 3)
   return pick(list, (y % 2 ? 1.4 : 3.4) + (n > .62 ? 1 : n < .25 ? -1 : 0) - (y === H - 1 ? 1 : 0))
  }
  const row = Math.floor(y / 3), u = (x + (row % 2) * 2 + 40) % 4, v = y % 3, cell = Math.floor((x + (row % 2) * 2) / 4)
  const n = noise(cell, row, f, 13, 1)
  if (gem && n > .9) return pick(f.tones(gem), u + v < 2 ? 5 : u + v > 3 ? 1 : 3)
  if (u === 3 || (u === 0 || u === 2) && v === 2 && n < .5) return pick(list, n > .6 ? 1 : 2)
  if (v === 0 || u === 0) return pick(list, n > .75 ? 6 : 5)
  return pick(list, 3 + (n > .5 ? 1 : 0) - (v === 2 ? 1 : 0))
 },
 // One coin: a bright rim around a struck field.
 coin(f, tones = 'gold') {
  const list = f.tones(tones), broad = f.W > 2 && f.H > 2
  if (!broad) return pick(list, 3 + ((f.x + f.y) % 2 ? 1 : 0) + (f.y === 0 ? 1 : 0))
  const edge = rim(f)
  if (edge === 0) return pick(list, f.x === 0 || f.y === 0 ? 6 : 4)
  return pick(list, edge === 1 && (f.x === 1 || f.y === 1) ? 2 : 4)
 },
 // Quiet cloth that darkens toward the bottom of the chest.
 lining(f, tones = 'velvet', base = 2) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 9)
  const fall = side < 4 ? 1 - 1.8 * (y + .5) / H : side === 5 ? .4 : -.6
  return pick(f.tones(tones), base + fall + (n > .74 ? .7 : n < .24 ? -.7 : 0) - (rim(f) === 0 && W > 4 && H > 4 ? .8 : 0))
 },
 gem: (f, tones) => facet(f.tones(tones), f),
 // A steady light, strongest in the middle of the face.
 glow: (f, tones, heat = 4) => shine(f.tones(tones), heat - (f.side === 5 ? 1.5 : 0), f, 2 / Math.max(f.W, f.H)),
 // Colored panes behind a frame, a dark bezel and one bright core. Other faces show the frame metal.
 window(f, tones, frame = 'steel', heat = 5) {
  const metalwork = f.tones(frame), edge = rim(f)
  if (f.side !== 1 || f.W < 6 || f.H < 6) return metal(metalwork, 2, f)
  if (edge < 2) return rivet(f, metalwork.at(-1), metalwork[1], 0) ?? metal(metalwork, 3, f)
  if (edge === 2) return ramps.iron[(f.x + f.y) % 2]
  return shine(f.tones(tones), heat + .4, f, .75)
 },
 stripe(f, one, two, width = 3, a = 4, b = 1) {
  const n = noise(f.x, f.y, f, f.side)
  if (f.side > 3) return metal(f.tones(two), b + 1, f)
  return slant(f.x, f.y, width) ? pick(f.tones(one), a - (n < .25 ? 1 : 0) - (f.y >= f.H - 1 ? 1 : 0)) : pick(f.tones(two), b + (n > .7 ? 1 : 0))
 }
}

export function painter(p) {
 const styles = {...shared, ...p?.styles}, tones = {...ramps, ...glows, ...p?.glow, ...p?.tones}
 const find = name => tones[name] ?? (() => { throw Error((p?.id ?? 'scene') + ' has no color ramp ' + name) })()
 return (paint, face, size, mark = 0) => {
  const [style, ...options] = paint.split(':')
  // A ramp name on its own is plain mottled metal: 'steel:3'.
  if (!styles[style] && tones[style]) return metal(tones[style], +(options[0] ?? 2), {...face})
  if (!styles[style]) throw Error((p?.id ?? 'scene') + ' has no paint style ' + style)
  return styles[style]({...face, face: faces[face.side], size, tones: find, mark}, ...options.map(v => v !== '' && !isNaN(v) ? +v : v))
 }
}

function pack(tiles, width) {
 const sky = Array(width).fill(0)
 for (const tile of tiles) {
  const [w, h, d] = tile.size, span = 2 * (w + d)
  let best = Infinity, left = 0
  for (let x = 0; x + span <= width; x++) {
   const top = Math.max(...sky.slice(x, x + span))
   if (top < best) [best, left] = [top, x]
  }
  tile.uv.splice(0, 2, left, best)
  sky.fill(best + h + d, left, left + span)
 }
 return Math.max(...sky)
}

export function paint(p, bones = p.bones) {
 const color = painter(p), islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const key = JSON.stringify([cube.paint, cube.size])
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: []})
  cube.uv = islands.get(key).uv
 }
 const tiles = [...islands.values()].sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 const widest = Math.max(...tiles.map(({size: [w, , d]}) => 2 * (w + d)))
 let width = 32, height = Infinity
 while (height > width) {
  width *= 2
  height = widest > width ? Infinity : pack(tiles, width)
 }
 const image = new PNG({width, height: Math.ceil(height / 16) * 16})
 for (const {paint: spec, size, uv: [u, v]} of tiles) {
  const [w, h, d] = size
  const layout = [[0, d, d, h], [d, d, w, h], [d + w, d, d, h], [2 * d + w, d, w, h], [d, 0, w, d], [d + w, 0, w, d]]
  layout.forEach(([left, top, W, H], side) => {
   const style = typeof spec === 'string' ? spec : spec[faces[side]] ?? spec.base
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hex = color(style, {side, x, y, W, H}, size)
    if (!/^[0-9a-f]{6}$/.test(hex)) throw Error((p?.id ?? 'scene') + ' ' + style + ' returned ' + hex + ' at ' + [faces[side], x, y, W, H])
    image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + top + y) * width + u + left + x))
   }
  })
 }
 return image
}

// entity_emissive_alpha treats low nonzero alpha as stronger emission.
export function emissive(image, p) {
 const light = luminance({...glows, ...p?.glow}), data = Buffer.from(image.data)
 for (let i = 0; i < data.length; i += 4) if (data[i + 3]) data[i + 3] = light.get(data.toString('hex', i, i + 3)) ?? 255
 return Object.assign(new PNG({width: image.width, height: image.height}), {data})
}
