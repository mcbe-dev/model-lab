import {PNG} from 'pngjs'
import {bolt} from './motifs.mjs'
import {ramps, cluster, clamp, edge, rivet, surface} from './tones.mjs'
import {rotate} from './rig.mjs'
import {radians} from '../_build/sides.mjs'

const post = {red: ramps.red[4], blue: '2f62a8'}

const special = {
 glow: f => ramps.glow[clamp(3.4 + (f.y < 2 ? 1 : 0) - f.y * 2 / f.H + (cluster(f.x, f.y, f.W, f.H) > .6 ? 1 : 0))],
 lens(f) {
  const diagonal = (f.x + f.y) % 9
  if (f.side > 3 || f.H < 3) return ramps.lens[1 + (f.x + f.y) % 2]
  return ramps.lens[diagonal === 3 || diagonal === 4 ? 5 : diagonal === 6 ? 4 : clamp(3.4 - f.y * 2.4 / f.H)]
 },
 pleat(f) {
  const along = f.side === 0 || f.side === 2 ? f.y : f.x
  if (along % 5 === 4) return ramps.cream[1]
  return surface(ramps.cream, f, along % 5 === 0 ? 1 : 0)
 },
 knit: f => surface(ramps.red, f, f.x % 4 === 3 ? -1 : 0),
 plume(f) {
  if (f.side > 3) return surface(ramps.cream, f, 1)
  const row = f.y % 4, shift = Math.floor(f.y / 4) % 2 * 2
  return surface(ramps.cream, f, row === 3 || row === 2 && (f.x + shift) % 4 === 0 ? -1 : 1)
 },
 fleece(f) {
  const n = cluster(f.x, f.y, f.W, f.H, 2)
  return surface(ramps.wool, f, f.side === 4 ? 1 : n > .7 ? 1 : 0)
 },
 timber(f) {
  const along = f.H > f.W ? f.y : f.x, across = f.H > f.W ? f.x : f.y
  const grain = cluster(Math.floor(along / 3), across * 2, f.W, f.H, 1)
  return surface(ramps.wood, f, grain > .78 ? 1 : grain < .2 ? -1 : 0)
 },
 board(f) {
  if (f.side !== 4 && f.side !== 5) return surface(ramps.deck, f, -1)
  const row = Math.floor(f.y / 8), seam = (f.x + row * 7) % 16
  if (f.y % 8 === 7 || seam === 15) return ramps.deck[1]
  const grain = cluster(Math.floor(f.x / 3), f.y * 2, f.W, f.H, row)
  return ramps.deck[clamp(3 + row % 2 * .6 + (f.y % 8 === 0 ? 1 : 0) + (grain > .75 ? 1 : grain < .25 ? -1 : 0))]
 },
 fin(f) {
  if (f.side < 4) return surface(ramps.red, f)
  const e = edge(f)
  if (e < 2) return surface(ramps.red, f, e ? -1 : 1)
  return surface(ramps.cream, {...f, side: 0, y: Math.max(2, f.y)}, 1)
 },
 // Full-cube surfaces repeat across neighbouring blocks, so they skip the face bevel.
 pavers(f) {
  const {x, y} = f, row = y >> 3, seams = row ? [3, 12] : [9]
  if (y % 8 === 7 || seams.includes(x)) return ramps.stone[seams.includes(x) && y % 8 !== 7 && cluster(x, y >> 1, 16, 16, 5) > .5 ? 1 : 0]
  const left = seams.map(s => (x - s + 16) % 16).reduce((a, b) => Math.min(a, b)), right = seams.map(s => (s - x + 16) % 16).reduce((a, b) => Math.min(a, b))
  const n = cluster(x, y, 16, 16, row * 3 + seams.findIndex(s => (x - s + 16) % 16 === left))
  let tone = 3 + (n > .9 ? 1 : n < .08 ? -1 : 0)
  if (y % 8 === 0 || left === 1) tone = 4 + (n > .6 ? 1 : 0)
  else if (y % 8 === 6 || right === 1) tone = 2
  if ((x * 7 + y * 13) % 29 === 0 && tone === 3) tone = 1
  return ramps.stone[clamp(tone)]
 },
 plating(f) {
  const {x, y} = f, row = y >> 3, seam = row ? 7 : 15, v = y % 8, u = (x - seam + 15) % 16
  if (v === 7 || x === seam) return ramps.navy[0]
  if (v === 1 && u % 4 === 1) return ramps.gold[4]
  if (v === 1 && u % 4 === 2) return ramps.gold[1]
  const streak = cluster(x, 0, 16, 16, row + 7) > .7 && v > 2
  let tone = v === 0 ? 4 : v === 6 || u === 14 ? 2 : u === 0 ? 4 : 3
  if (streak && tone === 3) tone = 2
  else if (tone === 3 && cluster(x, y, 16, 16, 11) > .93) tone = 4
  return ramps.navy[tone]
 },
 rope(f) {
  const along = f.side === 0 || f.side === 2 ? f.y : f.x, across = f.side === 0 || f.side === 2 ? f.x : f.y
  const groove = (along + across) % 4 === 0
  let tone = groove ? 2 : 3
  if (f.side < 4) tone += f.y === 0 ? 1 : f.y === f.H - 1 ? -1 : 0
  else if (f.side === 4 && !groove && (along + across) % 4 === 2) tone = 4
  else if (f.side === 5) tone -= 1
  return ramps.hemp[clamp(tone)]
 },
 // Machine paints after Cinder Foundry's Ember Rotor: a brass-framed lamp window for
 // a face, riveted enamel and plate, and blades striped across their length.
 window(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return surface(ramps.navy, f)
  const e = edge(f)
  if (e < 2) return rivet(f, ramps.gold[5]) ?? surface(ramps.gold, f, e ? -1 : 0)
  if (e === 2) return ramps.ink[(x + y) % 2]
  if (W >= 9 && x === Math.floor(W / 2)) return ramps.ink[2]
  return ramps.glow[clamp(5.6 - Math.hypot(x + .5 - W / 2, y + .5 - H * .58) * .62)]
 },
 blade(f) {
  const along = f.W > f.H ? f.x : f.y
  if (f.W === 1 || f.H === 1) return ramps.cream[3 + f.x % 2]
  return along % 6 === 2 || along % 6 === 3 ? ramps.navy[2 - along % 2] : surface(ramps.cream, f, 1)
 },
 stripes(f) {
  if (f.side > 3) return surface(ramps.red, f)
  return ((f.x + f.y) % 6 + 6) % 6 < 3 ? ramps.cream[4 - (f.y >= f.H - 1 ? 1 : 0)] : ramps.navy[cluster(f.x, f.y, f.W, f.H) > .7 ? 2 : 1]
 },
 guard: f => rivet(f, ramps.gold[5]) ?? surface(ramps.red, f),
 plate: f => rivet(f, ramps.gold[4]) ?? surface(ramps.slate, f),
 vane(f) {
  if (f.side !== 0 && f.side !== 2) return
  const along = (f.side === 2 ? f.x : f.W - 1 - f.x) + .5
  const ragged = f.W - 1.5 - Math.abs(f.y % 6 - 2.5)
  if (along > ragged) return
  return surface(ramps.red, f, Math.floor(along / 3) % 2 ? 0 : 1)
 }
}

const tiles = text => new Set(text.split(''))
const overlays = {
 bolt(f, [margin = 1]) {
  const level = bolt(f.W, f.H, margin)(f.x, f.y)
  return level > 0 ? ramps.bolt[clamp(1 + level * 4.2)] : level < 0 ? 'shadow' : undefined
 },
 eyes({x, y, W}, [gap, w, h, top]) {
  const from = Math.abs(x + .5 - W / 2) - gap / 2
  if (from < 0 || from > w || y < top || y >= top + h) return
  return ramps.glow[y === top ? 5 : y === top + h - 1 ? 2 : 4]
 },
 slots({x, y, W}, [gap, w, h, top]) {
  const from = Math.abs(x + .5 - W / 2) - gap / 2
  return from >= 0 && from < w && y >= top && y < top + h ? ramps.leather[y === top ? 1 : 2] : undefined
 },
 airmail(f, [width = 1]) {
  if (edge(f) >= width) return
  return [post.red, ramps.cream[5], post.blue, ramps.cream[5]][Math.floor((f.x + f.y + 1) / 3) % 4]
 },
 string({x, y, W, H}) {
  return x === Math.floor(W * .4) || y === Math.floor(H * .5) ? ramps.red[x === Math.floor(W * .4) ? 4 : 3] : undefined
 },
 envelope({x, y, W, H}) {
  const X = Math.abs(x + .5 - W / 2), fold = Math.floor((W / 2 - X) * H * .55 / (W / 2))
  if (x === 0 || x === W - 1 || y === H - 1) return ramps.cream[2]
  if (X < 1.6 && Math.abs(y - H * .5) < 1.2) return ramps.red[4]
  if (y === fold) return ramps.cream[1]
  return ramps.cream[y < fold ? 5 : 4]
 },
 bars({x, W}, [width]) {
  const X = Math.abs(x + .5 - W / 2)
  return X > W / 2 - 2 * width && X < W / 2 - width ? ramps.cream[4] : undefined
 },
 blaze({x, y, W, H}) {
  const X = Math.abs(x + .5 - W / 2)
  return X < 1.6 + Math.max(0, y - H * .4) * .9 ? ramps.cream[y ? 5 : 4] : undefined
 },
 toes({x, y, W, H}) {
  return y >= H - 2 && (x === Math.floor(W / 3) || x === W - 1 - Math.floor(W / 3)) ? ramps.ink[0] : undefined
 },
 glint: ({x, y}) => x === 0 && y === 0 ? ramps.lens[5] : undefined,
 recess({x, y}) {
  if (y === 2 || y === 6 || y === 10) return ramps.ink[0]
  return ramps.ink[y === 3 || y === 7 || y === 11 ? 1 : 2]
 },
 grate: ({x, y, W, H}) => x === 0 || x === W - 1 || y === 0 || y === H - 1 ? ramps.ink[2] : undefined
}

// A paint is a base with its settings, then overlays with their faces and numbers, such as
// 'red+eyes:02:0,2,6,3'. A creature module may bring its own bases as coats and overlays as marks.
function color(paint, face, styles, layers) {
 const [base, ...more] = paint.split('+'), [name, ...settings] = base.split(':')
 const ground = styles[name]?.(face, settings, styles) ?? (ramps[name] && surface(ramps[name], face))
 let hex = ground
 for (const layer of more) {
  const [key, on = '0123', numbers = ''] = layer.split(':')
  if (!tiles(on).has(String(face.side))) continue
  const found = layers[key](face, numbers ? numbers.split(',').map(Number) : [])
  if (found === 'shadow') {
   const tones = ramps[name]
   hex = tones[Math.max(0, tones.indexOf(ground) - 2)]
  } else if (found) hex = found
 }
 return hex
}

function pack(islands, width) {
 const sky = Array(width).fill(0)
 for (const {size: [w, h, d], uv} of islands) {
  const span = 2 * (w + d)
  let best = Infinity, left = 0
  for (let x = 0; x + span <= width; x++) {
   const top = Math.max(...sky.slice(x, x + span))
   if (top < best) [best, left] = [top, x]
  }
  uv.splice(0, 2, left, best)
  sky.fill(best + h + d, left, left + span)
 }
 return Math.max(...sky)
}

// The rest position of a texel in model units.
function spot({origin: [a, b, c], size: [w, h, d], rotation, pivot}, side, x, y) {
 const u = x + .5, v = y + .5
 const point = [
  [a, b + h - v, c + d - u], [a + u, b + h - v, c], [a + w, b + h - v, c + u],
  [a + w - u, b + h - v, c + d], [a + u, b + h, c + d - v], [a + u, b, c + v]
 ][side]
 return rotation ? rotate(point.map((n, i) => n - pivot[i]), radians(rotation)).map((n, i) => n + pivot[i]) : point
}

// Boxes of one paint and size share their texels. A coat marked `world: true` paints every box on its own and reads
// the rest position of each texel as `face.at`, so its markings run on from one box to the next.
export function paint({bones, coats, marks}) {
 const styles = {...special, ...coats}, layers = {...overlays, ...marks}
 const islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const alone = styles[cube.paint.split(/[+:]/)[0]]?.world
  const key = cube.paint + cube.size + (alone ? [cube.origin, cube.rotation] : '')
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: [], cube: alone && cube})
  cube.uv = islands.get(key).uv
 }
 const sorted = [...islands.values()].sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 let width = 32, height = Infinity
 while (height > width) {
  width *= 2
  const widest = Math.max(...sorted.map(({size: [w, , d]}) => 2 * (w + d)))
  height = widest > width ? Infinity : pack(sorted, width)
 }
 const image = new PNG({width, height: Math.ceil(height / 16) * 16})
 for (const {paint, cube, size, uv: [u, v]} of sorted) {
  const [w, h, d] = size
  const faces = [[0, d, d, h], [d, d, w, h], [d + w, d, d, h], [2 * d + w, d, w, h], [d, 0, w, d], [d + w, 0, w, d]]
  faces.forEach(([left, top, W, H], side) => {
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hex = color(paint, {side, x, y, W, H, size, at: cube && spot(cube, side, x, y)}, styles, layers)
    // Only a flat box, one with no width, may leave texels clear.
    if (!hex && w) throw Error('No color for ' + [paint, side, x, y, W, H])
    if (hex && !/^[\da-f]{6}$/i.test(hex)) throw Error(paint + ' returns ' + hex + ', not six hexadecimal digits')
    if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + top + y) * width + u + left + x))
   }
  })
 }
 return image
}

const luminous = new Map([
 ...ramps.glow.map(hex => [hex, 36]),
 ...ramps.bolt.map(hex => [hex, 150]),
 ...ramps.lens.map(hex => [hex, 205])
])
const ember = [46, 36, 40]
export const emission = new Set(luminous.values())
// entity_emissive_alpha treats low nonzero alpha as stronger emission.
export function emissive(image, fade = 0) {
 const data = Buffer.from(image.data)
 for (let i = 0; i < data.length; i += 4) {
  const alpha = luminous.get(data.toString('hex', i, i + 3))
  if (!data[i + 3] || !alpha) continue
  data[i + 3] = Math.round(255 - (255 - alpha) * (1 - fade))
  ember.forEach((v, c) => { data[i + c] = Math.round(data[i + c] + (v - data[i + c]) * .94 * fade) })
 }
 return {...image, data}
}
export const dimSteps = 4, dimInterval = .2
export const dimStep = time => Math.min(dimSteps, Math.floor(time / dimInterval + 1e-6))
