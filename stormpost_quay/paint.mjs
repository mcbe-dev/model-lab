import {PNG} from 'pngjs'
import {bolt} from './motifs.mjs'

const ramp = hexes => hexes.split(' ')
export const ramps = {
 red: ramp('5c1620 7e1c26 9e242a b82e2e c93a35 d94e42'),
 cream: ramp('8c7768 b09a86 ccb8a0 dfcfb8 ece0cb f8f0e0'),
 navy: ramp('112230 18334a 1f475e 29596f 34697f 4a8298'),
 gold: ramp('8c4e14 b8721a d99422 eeb02e f7c944 fde070'),
 leather: ramp('2e1b18 45291f 5c3927 734b31 8c6040 a67850'),
 ink: ramp('15111b 1e1826 292132 352b3f 43384d 54485e'),
 wool: ramp('807f9a 9e9db8 b9b8ce cecde0 e2e2ef f5f5fc'),
 orange: ramp('94481c b65c20 d27428 e48a34 f09e4a f9b568'),
 pink: ramp('b0566c cc6e80 e0858f ee9ca3 f7b4b8 fccccb'),
 bill: ramp('a8620e c87e14 e29a1e f2b22a fac842 ffdc66'),
 wood: ramp('3c2419 55331f 6d4428 845733 9c6c42 b48354'),
 deck: ramp('7a5c42 94734f ac8a60 c0a075 d0b48a dfc79e'),
 fur: ramp('8e8490 aca2a8 c6bec0 dad3d1 eae5e0 f8f5f0'),
 stone: ramp('4f5a6e 6a7689 8893a5 a3adbd bec6d2 d8dee6'),
 hemp: ramp('5a4128 76583a 92714a aa8a5c c2a374 d8bc90'),
 moss: ramp('24493a 2f6236 467d36 67983a 8bb245 b0cc62'),
 slate: ramp('2c3340 3e4656 555e70 6e7789 8a93a3 a8b0bd'),
 jelly: ramp('5a3a7a 74508f 8f68a6 aa84bc c4a2d0 dcc2e4'),
 cloud: ramp('b8d2f4 c8dcf8 d6e6fa e2eefc edf5fe f8fbff'),
 bolt: ramp('e8980c f4ac14 fcc01c ffd02c ffdf48 ffec74'),
 glow: ramp('ecb818 f8cc2c ffdc44 ffea68 fff598 fffcd0'),
 lens: ramp('5078b4 6c96cf 8cb4e6 acd0f6 cfe7fe f4fcff')
}
const post = {red: ramps.red[4], blue: '2f62a8'}

function cluster(x, y, W, H, seed = 0) {
 const row = Math.floor((y + seed) / 2)
 const n = Math.sin((Math.floor((x + row % 2) / 2) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed)) * 43758.5453
 return n - Math.floor(n)
}
const clamp = (n, max = 5) => Math.max(0, Math.min(max, Math.round(n)))
const edge = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
const rivet = ({x, y, W, H, side}, hex) => side < 4 && W >= 5 && H >= 5 && (x === 1 || x === W - 2) && (y === 1 || y === H - 2) ? hex : undefined

function surface(tones, f, lift = 0) {
 const {x, y, W, H, side} = f
 const n = cluster(x, y, W, H, side)
 let tone = 3 + lift + (n > .76 ? 1 : n < .24 ? -1 : 0)
 if (side < 4) {
  if (y === 0) tone = 4 + lift + (n > .55 ? 1 : 0)
  else if (y === H - 1 && H > 2) tone = 1 + lift
  else if (H > 8 && y > H * .72 && n > .4) tone -= 1
  if ((x === 0 || x === W - 1) && W > 3 && y > 0) tone -= 1
 } else if (side === 5) tone -= 1
 else if (W > 3 && (x === 0 || y === H - 1)) tone = 4 + lift
 return tones[clamp(tone)]
}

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

export function color(paint, face) {
 const [name, ...layers] = paint.split('+')
 const base = special[name]?.(face) ?? (ramps[name] && surface(ramps[name], face))
 let hex = base
 for (const layer of layers) {
  const [key, on = '0123', numbers = ''] = layer.split(':')
  if (!tiles(on).has(String(face.side))) continue
  const found = overlays[key](face, numbers ? numbers.split(',').map(Number) : [])
  if (found === 'shadow') {
   const tones = ramps[name]
   hex = tones[Math.max(0, tones.indexOf(base) - 2)]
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

export function paint({bones}) {
 const islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const key = cube.paint + cube.size
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: []})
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
 for (const {paint, size: [w, h, d], uv: [u, v]} of sorted) {
  const faces = [[0, d, d, h], [d, d, w, h], [d + w, d, d, h], [2 * d + w, d, w, h], [d, 0, w, d], [d + w, 0, w, d]]
  faces.forEach(([left, top, W, H], side) => {
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hex = color(paint, {side, x, y, W, H})
    if (!hex && !paint.startsWith('vane')) throw Error('No color for ' + [paint, side, x, y, W, H])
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
