import {PNG} from 'pngjs'
import * as creatures from './creatures/index.mjs'
import * as machines from './machines/index.mjs'
import * as karts from './karts/index.mjs'
import {ramps, noise, pick, rim, metal, rivet, slant, stripe, molten, bars} from './brushes.mjs'

export {ramps}
const {iron, slate, steel, red, ivory, copper, wood, brick, water, smoke, steam, lava, gold} = ramps

const styles = {
 iron: f => metal(iron, 2, f),
 slate: f => metal(slate, 2, f),
 steel: f => metal(steel, 3, f),
 rib: f => f.side < 4 && f.y === f.H - 2 ? steel[1] : metal(steel, 3, f),
 red: f => metal(red, 3, f),
 ivory: f => metal(ivory, 3, f),
 copper: f => metal(copper, 2, f),
 bill: f => metal(ramps.bill, 2, f),
 plate: f => rivet(f, steel[5], steel[0]) ?? metal(steel, 2, f),
 guard: f => rivet(f, steel[4], red[0]) ?? metal(red, 3, f),
 stripes: f => f.side > 3 ? metal(red, 2, f) : stripe(f.x, f.y, f),
 hazard(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 6) return metal(red, 3, f)
  const top = Math.max(1, Math.round(H * .28)), bottom = H - (H > 9 ? 2 : 1)
  return y < top || y >= bottom || x === 0 || x === W - 1 ? metal(red, 3, f) : stripe(x, y, f)
 },
 blade(f) {
  const along = f.W > f.H ? f.x : f.y
  if (f.W === 1 || f.H === 1) return pick(ivory, 2 + f.x % 2)
  return along % 6 === 2 || along % 6 === 3 ? iron[3 - along % 2] : metal(ivory, 3, f)
 },
 grate(f) {
  if (f.side !== 1 && f.side !== 3 && f.side !== 5 || f.W < 5 || f.H < 4) return metal(iron, 1, f)
  return rim(f) === 0 ? metal(iron, 1, f) : bars(f, 1)
 },
 mask(f) {
  if (f.side !== 1) return metal(steel, 2, f)
  return rim(f) < 2 ? rivet(f, steel[5], steel[1]) ?? metal(steel, 3, f) : bars(f, 2)
 },
 window(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(steel, 2, f)
  const edge = rim(f)
  if (edge < 2) return rivet(f, steel[5], steel[1]) ?? metal(steel, 3, f)
  if (edge === 2) return iron[(x + y) % 2]
  return molten(f, 5.6 - Math.hypot(x + .5 - W / 2, y + .5 - H * .6) * .75)
 },
 vent(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return metal(red, 2, f)
  const column = Math.abs(x + .5 - W / 2), reach = W >= 12 ? 4.5 : 1.5
  const slot = column < reach && (W < 12 || column > 1) && y >= Math.max(1, H * .2 | 0) && y < H - 1
  if (slot) return molten(f, 3 + 2.4 * y / H)
  if (column < reach + 1 && y >= 1) return iron[y % 2]
  return metal(red, 3, f)
 },
 lava: f => molten(f, f.side === 4 ? 4.2 : f.side === 5 ? 1.5 : 4.4 - 2 * f.y / f.H),
 lamp: f => rim(f) === 0 ? molten(f, 3) : pick(lava, 5 + (f.x + f.y) % 2),
 pour: f => pick(lava, 4.6 + Math.sin(f.x * 2.1) * 1.3 - 1.6 * f.y / f.H + (noise(f.x, f.y, f, 5, 3) - .5) * 1.4),
 slag(f) {
  const {x, y, H, side} = f
  const melt = side === 5 ? .3 + noise(x, y, f, side) * .5 : side === 4 ? -1 : (y + .5) / H * 1.7 - .84 + (noise(x, y, f, side) - .5) * .5
  return melt > 0 ? pick(lava, 1 + melt * 4.4) : metal(red, 3, f)
 },
 tusk(f, step) {
  const heat = 1.6 + step * 1.25 + (f.side < 4 ? 1 - f.y / f.H : .6)
  return molten(f, heat)
 },
 gold(f) {
  const {x, y, W, H, side} = f
  const n = noise(x, y, f, side)
  if (side === 4) return pick(gold, rim(f) === 0 ? (n > .7 ? 5 : 4) : n > .85 ? 5 : n > .4 ? 3 : 2)
  if (side === 5) return pick(gold, n > .5 ? 1 : 0)
  return pick(gold, (y === 0 ? 3 : y === H - 1 ? 0 : 1) + (n > .6 ? 1 : 0))
 },
 eye(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return iron[(x + y) % 2]
  if (x === 0 && y === 0) return lava[6]
  return pick(lava, y >= H - 1 ? 3 : y === 0 ? 5 : x === W - 1 ? 4 : 5)
 },
 muzzle(f) {
  const column = Math.abs(f.x + .5 - f.W / 2), wide = f.W > 8
  const hole = wide ? column > 1 && column < 4 && f.y > 1 && f.y < 5 : column > .6 && column < 2 && f.y === 1
  return f.side === 1 && hole ? iron[0] : metal(slate, 3, f)
 },
 snout(f) {
  const column = Math.abs(f.x + .5 - f.W / 2)
  return f.side === 1 && column > 1 && column < 4 && f.y > 1 && f.y < 6 ? iron[f.y === 2 ? 0 : 1] : metal(red, 4, f)
 },
 bib(f) {
  const {x, y, W, side} = f
  const column = Math.abs(x + .5 - W / 2)
  const mark = side === 1 && y >= 2 && y <= 6 && column <= 4.6 - Math.max(0, y - 3) * 1.2 && !(y === 2 && column < 3)
  return mark ? metal(ivory, 3, {...f, y: 2}) : metal(iron, 2, f)
 },
 apron(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 5) return metal(red, 2, f)
  if (x === 0 || x === W - 1 || y === H - 1) return pick(red, 2)
  if (y >= H - 7 && y < H - 2) return stripe(x, y, {...f, y: 1})
  if (y === 5 && (x === 2 || x === W - 3)) return ivory[4]
  return metal(red, 3, f)
 },
 web(f, left, top, banded) {
  const {x, y, W, H, side} = f
  const gx = side === 3 ? left + W - 1 - x : left + x, gy = y - top
  const fall = side > 3 ? (side === 5 ? 1 : 0) : (y + .5) / H
  if (side < 4 && W > 1 && banded && Math.abs(gy + 26) < 3.1 && slant(gx, gy)) return pick(ivory, noise(x, y, f) < .3 ? 2 : 3)
  if (W > 1 && side < 4 && (gx % 3 + 3) % 3 === 0 && fall < .8) return red[fall < .5 ? 0 : 1]
  if (fall > .74) return pick(lava, (fall - .74) * 11 + noise(x, y, f) * .9)
  return pick(red, 1.2 + fall * 3.6 + (noise(x, y, f) - .5))
 },
 plank(f) {
  const {x, y, W, side} = f
  if (side > 3) return pick(wood, 2 + noise(x * 2, y, f))
  const n = noise(x * 2, Math.floor(y / 3), f, side)
  return pick(wood, (x === 0 ? 0 : x === W - 1 ? 1 : 2) + (n > .6 ? 1 : 0) + (y === 0 ? 1 : 0))
 },
 brick(f) {
  const {x, y, side} = f
  const course = Math.floor(y / 4), shift = x + course % 2 * 4 + side * 8
  if (y % 4 === 3 || shift % 8 === 7) return brick[0]
  const n = noise(Math.floor(shift / 8) * 2, course * 2, f)
  return pick(brick, 1 + n * 2.4 + (y % 4 === 0 ? 1 : 0))
 },
 water: f => pick(water, (f.side === 4 ? 2 : 1) + noise(f.x, f.y, f, f.side) * 2.2 + (f.y === 0 ? .6 : 0)),
 smoke: f => pick(smoke, (f.side === 4 ? 2 : f.side === 5 ? .2 : 1.6 - f.y / f.H) + noise(f.x, f.y, f, f.side + 2) * 1.4),
 // Block faces: a light outer frame, a dark inner line and a quiet riveted field around one symbol.
 frame(f) {
  const {x, y, W, H} = f, edge = rim(f)
  if (W !== 16 || H !== 16) return metal(iron, 2, f)
  const n = noise(x, y, f, 41, 2)
  if (edge === 0) return iron[(x === 0 || y === 0 ? 4 : 3) + (n > .6 ? 1 : 0) - (n < .2 ? 1 : 0)]
  if (edge === 1) return iron[n > .7 ? 1 : 0]
  const dx = Math.min(x, W - 1 - x), dy = Math.min(y, H - 1 - y)
  if (dx === 2 && dy === 2) return steel[4]
  if ((x === 3 || x === W - 2) && dy === 2 && x > 2 || (y === 3 || y === H - 2) && dx === 2 && y > 2) return iron[0]
  return metal(iron, 2, f)
 },
 warning(f) {
  const {x, y} = f
  if (f.side > 3) return styles.frame(f)
  // A 10 by 8 striped sign framed in red with a drop shadow one texel right and down.
  if (x >= 3 && x <= 12 && y >= 4 && y <= 11) {
   const n = noise(x, y, f, 43, 2)
   if (x === 3 || y === 4) return red[n > .65 ? 5 : 4]
   if (x === 12 || y === 11) return red[n > .65 ? 3 : 2]
   return slant(x, y) ? ivory[y > 8 ? 3 : 4] : iron[1]
  }
  if (x >= 4 && x <= 13 && y >= 5 && y <= 12) return iron[0]
  return styles.frame(f)
 },
 hearth(f) {
  const {x, y} = f
  if (f.side > 3) return styles.frame(f)
  // A slotted fire window with a steel lintel, a dark sill and a shadow under the right edge.
  if (x >= 3 && x <= 12 && y >= 4 && y <= 11) {
   if (y === 4) return steel[x === 3 ? 5 : noise(x, y, f, 47, 2) > .55 ? 4 : 2]
   if (x === 3 || x === 12 || y === 11) return red[1]
   if ((x - 4) % 3 === 2) return iron[0]
   return molten(f, 5.2 - Math.abs(y - 8) * .8 - (y === 5 ? 1.4 : 0))
  }
  if (x >= 4 && x <= 13 && y >= 5 && y <= 12) return iron[0]
  return styles.frame(f)
 },
 tile: f => f.side === 4 && rim(f) === 0 ? iron[f.y === 15 || f.x === 0 ? 4 : 1] : metal(iron, 2, f),
 bolted: f => rivet(f) ?? metal(iron, 2, f),
 // Checker plate: one riveted plate per face, raised lozenges on a 4 px lattice so faces tile.
 tread(f) {
  const {x, y, side} = f
  if (x === 0 || y === 0) return iron[0]
  if (x === 15 || y === 15) return iron[3]
  if ((x === 2 || x === 13) && (y === 2 || y === 13)) return steel[4]
  if ((x === 3 || x === 14) && (y === 2 || y === 13) || (x === 2 || x === 13) && (y === 3 || y === 14)) return iron[0]
  const cell = (Math.floor(x / 4) + Math.floor(y / 4)) % 2, u = x % 4, v = y % 4
  const lozenge = cell ? u === v || u === v + 1 : u + v === 3 || u + v === 4
  const n = noise(x, y, f, side + 3)
  if (lozenge) return u === 0 || v === 0 ? steel[1] : iron[5]
  return iron[n > .8 ? 3 : n < .2 ? 1 : 2]
 },
 // Rough ashlar in two 8 px courses; every stone carries its own soot stain and ash flecks.
 ashlar(f) {
  const {x, y, side} = f
  const course = y >> 3, xs = (x + course * 5) % 16, cut = course ? 9 : 6
  const start = xs >= cut ? cut : 0, width = start ? 16 - cut : cut
  const ly = y & 7, lx = xs - start
  if (ly === 7 || lx === width - 1) return iron[1]
  const stone = noise(course * 5 + start, side, f, 7, 1)
  const soot = noise(x, y, f, side * 5 + course, 2) * .9 + stone * 1.4 - ly * .14
  let tone = 3 - soot
  if (ly === 0 || lx === 0) tone += 1
  if (ly === 6 || lx === width - 2) tone -= .6
  const fleck = noise(x, y, f, 9 + side, 2)
  if (fleck > .88 && ly > 0 && lx > 0 && ly < 6 && lx < width - 2) return smoke[2]
  return pick(slate, Math.max(0, tone))
 },
 // Moth wing: enamel plate with a hot eye spot and an ember edge on the top and bottom faces.
 moth(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return pick(red, 1 + (x + y) % 2)
  const edge = rim(f)
  if (edge === 0) return molten(f, 1.2 + noise(x, y, f, side + 4) * 1.4)
  if (W < 8 || H < 6) return metal(red, 3, f)
  const r = Math.hypot(x + .5 - W / 2, y + .5 - H / 2)
  if (r < 1.3) return lava[5]
  if (r < 2.4) return lava[2]
  if (r < 3.2) return iron[1]
  if (r < 4.1) return ivory[4]
  return metal(red, 3, f)
 },
 // Held items. Each one keeps to the creature and block ramps.
 stamp(f) {
  const {x, y, W, H, side} = f
  if (side !== 4 || W < 5 || H < 8) return metal(steel, 3, f)
  const cx = Math.floor(W / 2), top = Math.floor(H / 2) - 2
  if (y === top && Math.abs(x - cx) <= 1 || x === cx && y > top && y <= top + 3) return steel[1]
  if (y === top + 1 && Math.abs(x - cx) === 1 || x === cx + 1 && y > top + 1 && y <= top + 4) return steel[5]
  return metal(steel, 3, f)
 },
 ember(f) {
  const {x, y, side} = f
  const n = noise(x, y, f, side + 31, 2), m = noise(x, y, f, side + 7, 1)
  if (n > .84) return pick(lava, 2.5 + m * 3.5)
  if (n > .76) return lava[m > .5 ? 1 : 0]
  return iron[Math.round(m * 2.2 + (side === 4 ? 1 : 0))]
 },
 enamel(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return rim(f) === 0 ? ivory[3] : pick(wood, 2 + noise(x, y, f, 4, 1) * 1.4 + ((x + y) % 4 === 0 ? 1 : 0))
  const chip = noise(x, y, f, side + 13, 1)
  if (side < 4 && chip > .95) return iron[1]
  if (side < 4 && chip > .9) return ivory[4]
  if (side === 1 && x === 1 && y === 1 && W > 4 && H > 4) return red[5]
  return metal(red, 3, f)
 },
 // Pale ash with a grain line every other column and darker end grain.
 ash(f) {
  const {x, y, side} = f
  if (side > 3) return pick(ivory, 1 + noise(x, y, f, 9, 1))
  return pick(ivory, 2 + (x % 2 ? -1 : 0) + (noise(x, y, f, side + 9, 1) > .7 ? 1 : 0))
 },
 wrap: f => f.side < 4 && (f.x + f.y) % 3 === 0 ? red[1] : metal(red, 3, f),
 token(f) {
  const {x, y, W, H, side} = f
  if ((side !== 1 && side !== 3) || W < 7 || H < 7) return styles.gold(f)
  const cx = Math.floor(W / 2)
  if (x === cx && y === 0) return iron[0]
  if (side === 3) return rim(f) === 0 ? gold[1] : pick(gold, 1.6 + noise(x, y, f, 3, 1) * 1.2)
  const digit = ['111', '1.1', '111', '..1', '111'], gx = x - cx + 1, gy = y - 1
  if (gx >= 0 && gx < 3 && gy >= 0 && gy < 5 && digit[gy][gx] === '1') return gold[5]
  if (gx >= 1 && gx < 4 && gy >= 1 && gy < 6 && digit[gy - 1][gx - 1] === '1') return gold[0]
  return rim(f) === 0 ? gold[1] : pick(gold, 1.6 + noise(x, y, f, 3, 1) * 1.2)
 },
 // The chimney flue: a dark sooty opening inside a one-texel lip.
 flue(f) {
  if (f.side !== 4) return metal(iron, 2, f)
  const edge = rim(f)
  if (edge === 0) return iron[3]
  if (edge === 1) return iron[1]
  return iron[noise(f.x, f.y, f, 17, 2) > .7 ? 1 : 0]
 },
 // Anvil face: polished steel with a square hardy hole near the heel.
 face(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return metal(slate, 2, f)
  if (rim(f) === 0) return slate[x === 0 || y === 0 ? 5 : 3]
  if (x >= W - 5 && x <= W - 4 && y >= Math.floor(H / 2) - 1 && y <= Math.floor(H / 2)) return iron[0]
  const glint = x + y === 5 || x + y === 6, n = noise(x, y, f, 23, 2)
  return glint && x > 1 && y > 1 ? steel[5] : pick(steel, 3 + (n > .74 ? 1 : n < .24 ? -1 : 0))
 },
 steam: f => pick(steam, (f.side === 4 ? 3 : f.side === 5 ? 1 : 2) + (noise(f.x, f.y, f, 27, 1) > .7 ? -1 : 0)),
 coal(f) {
  const {x, y, side} = f
  const n = noise(x, y, f, side + 21, 1), m = noise(x, y, f, side + 5, 2)
  if (side === 4 && n > .95) return lava[m > .5 ? 3 : 2]
  if (side === 4 && n > .9) return lava[0]
  return iron[Math.round(m * 2.4 + (n > .7 ? 1 : 0))]
 },
 // Soot-dark planks in level courses, quiet enough to carry the tools in front of them.
 board(f) {
  const {x, y, side} = f
  if (side > 3) return pick(wood, noise(x, y, f, 3))
  if (y % 4 === 3) return iron[0]
  const course = y >> 2, n = noise(x + course * 5, course * 2, f, 19, 4)
  return pick(wood, (n > .5 ? 1 : 0) + (y % 4 === 0 ? 1 : 0))
 },
 hook: f => metal(steel, 1, f),
 // Rolled copper lip around a sooty bowl.
 dipper: f => f.side === 4 && rim(f) > 0 ? iron[noise(f.x, f.y, f, 5, 1) > .5 ? 1 : 0] : metal(copper, 3, f),
 // One chain link: the broad faces show the dark eye of the ring.
 link: f => rim(f) > 0 ? iron[0] : metal(slate, 3, f),
 // Broad facets of cold coal: a pale break along the upper edge and a few glints.
 lump(f) {
  const {x, y, side} = f
  const facet = noise(x + y, y, f, side + 22, 3), glint = noise(x, y, f, side + 5, 1)
  return pick(iron, (facet > .5 ? 2 : 1) - (side === 5 ? 1 : 0) + (side < 4 && y === 0 ? 2 : side === 4 ? 1 : 0) + (glint > .95 ? 1 : 0))
 },
 // The burning heart of a lump: white hot in the middle, red at the rim.
 heart: f => pick(lava, 5.6 - Math.hypot(f.x + .5 - f.W / 2, f.y + .5 - f.H / 2) * 1.5 + noise(f.x, f.y, f, f.side, 1)),
 // Furnace mouth: soot at the frame, then red, then a white heart just above the melt.
 mouth(f) {
  if (f.side !== 1) return molten(f, 2)
  const reach = Math.hypot((f.x + .5 - f.W / 2) * .8, f.y + .5 - f.H * .7)
  return pick(lava, 6.2 - reach * .95 + (noise(f.x, f.y, f, 3) - .5) * 1.4)
 },
 scorch: f => pick(iron, noise(f.x, f.y, f, f.side + 2) > .6 ? 1 : 0),
 // A falling stream: bright down the middle and darker along both edges, so stacked pieces run on.
 stream: f => pick(lava, 5.4 - Math.abs(f.x + .5 - f.W / 2) * .8 + (noise(f.x, f.y, f, f.side, 1) - .5) * 1.2)
}

// A creature, machine or kart module may export the styles that only it uses.
for (const [id, creature] of Object.entries({...creatures, ...machines, ...karts})) for (const [name, style] of Object.entries(creature.styles ?? {})) {
 if ((styles[name] ?? style) !== style) throw Error(id + ' redefines the paint style ' + name)
 styles[name] = style
}

export function color(paint, face) {
 const [style, ...options] = paint.split(':')
 return styles[style](face, ...options.map(Number))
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

export function paint({bones, mob}) {
 const islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const key = cube.paint + cube.size
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: []})
  cube.uv = islands.get(key).uv
 }
 const tiles = [...islands.values()].sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 const widest = Math.max(...tiles.map(({size: [w, , d]}) => 2 * (w + d)))
 let width = 64, height = Infinity
 while (height > width) {
  width *= 2
  height = widest > width ? Infinity : pack(tiles, width)
 }
 const image = new PNG({width, height: Math.ceil(height / 16) * 16})
 for (const {paint, size: [w, h, d], uv: [u, v]} of tiles) {
  const faces = [[0, d, d, h], [d, d, w, h], [d + w, d, d, h], [2 * d + w, d, w, h], [d, 0, w, d], [d + w, 0, w, d]]
  faces.forEach(([left, top, W, H], side) => {
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hex = color(paint, {side, x, y, W, H, ...(mob ? {} : {still: true})})
    if (!hex) throw Error('No color for ' + [paint, side, x, y, W, H])
    image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + top + y) * width + u + left + x))
   }
  })
 }
 return image
}

export const luminous = new Map([
 ...lava.map((hex, i) => [hex, [196, 160, 124, 92, 66, 46, 32][i]]),
 ...gold.map((hex, i) => [hex, [214, 196, 176, 158, 140, 116][i]])
])
export const emission = new Set(luminous.values())
const cinder = [38, 20, 24], cooling = [1, 1.7, 1.7]
// entity_emissive_alpha treats low nonzero alpha as stronger emission.
export function emissive(image, fade = 0) {
 const data = Buffer.from(image.data)
 for (let i = 0; i < data.length; i += 4) {
  const alpha = luminous.get(data.toString('hex', i, i + 3))
  if (!data[i + 3] || !alpha) continue
  data[i + 3] = Math.round(255 - (255 - alpha) * (1 - fade))
  cinder.forEach((v, c) => { data[i + c] = Math.round(data[i + c] + (v - data[i + c]) * .84 * Math.min(1, fade * cooling[c])) })
 }
 return PNG.sync.write({...image, data})
}
export const dimSteps = 6, dimInterval = .2
export const dimStep = time => Math.min(dimSteps, Math.floor(time / dimInterval + 1e-6))
