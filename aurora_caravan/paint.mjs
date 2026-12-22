import {PNG} from 'pngjs'
import {rotate} from './rig.mjs'
import {radians} from '../_build/sides.mjs'

const ramp = hexes => hexes.split(' ')
export const ramps = {
 fur: ramp('85766f a08f85 baa99c d0c1b2 e2d5c6 f0e6d8 faf4ea'),
 hide: ramp('2a2932 35343f 42404c 504d5a 605c69'),
 cloth: ramp('8c3210 b4460e d65c14 ea7420 f68f38 ffb064'),
 strap: ramp('171a22 21252f 2d323e 3c424f 505766'),
 brass: ramp('7c4a16 a86c1e d0942e ecb848 fcdc84'),
 wood: ramp('2c1f1b 3f2c25 553c30 6c4f3c 866650'),
 mint: ramp('4c8a82 6aaa9e 8cc6b8 b0dfd0 d2f0e4'),
 snow: ramp('9cc4cc bcd8de d8e9ec ecf5f6 fbfeff'),
 ice: ramp('3c9c9e 5ab8b6 7cd0c8 a2e4da c8f5ee ecfdfa'),
 glacier: ramp('347f86 45959a 58a9ac 70bcbc 8ccfcc'),
 glow: ramp('14b48c 2edcae 66f2cc a6ffe6 eafff9'),
 lamp: ramp('d8882a f4b44a fed97a fff0b2 fffde4'),
 lens: ramp('49b0a4 79d4c4 a9eedd dcfbf3'),
 black: ramp('11141c 191e29 232a37 313a49 424d5e'),
 pelt: ramp('2b2d38 3b3e4b 4e5260 646978 7e8493'),
 blush: ramp('b0566a d4748a ec98a8 f8bcc4'),
 antler: ramp('a2988f c0b5aa dad0c4 efe8dc fbf8f0'),
 ruff: ramp('a87a3c cfa054 eac67c f8e2a8 fff4d2'),
 walrus: ramp('6b3e3a 8c5449 aa6c5a c38870 d9a68a'),
 deer: ramp('3e3029 56443a 6e5a4c 88735f a08b74')
}
const clamp = (n, max) => Math.max(0, Math.min(max, Math.round(n)))
const tone = (name, n) => ramps[name][clamp(n, ramps[name].length - 1)]
function noise(x, y, seed = 0) {
 const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453
 return n - Math.floor(n)
}
function cluster({x, y, W, H, side}, seed = 0) {
 const row = Math.floor((y + seed) / 2)
 return noise(Math.floor((x + row % 2) / 2), row, W * .37 + H * .19 + side + seed)
}
const border = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
// Alternating 2-texel runs: thin trims keep two tones without a checkerboard.
const runs = ({x, y}, seed = 0) => Math.floor((x + y + seed) / 2) % 2
// The fissure path, one column per row, from the back edge of the top face
// down the front face. Row 16 is the first row of the front face.
const rift = Array.from({length: 48}, (_, i) => i).reduce((path, i) => {
 const last = path.at(-1) ?? 7, step = noise(i, 2, 21)
 path.push(Math.max(5, Math.min(10, last + (step > .62 ? 1 : step < .3 ? -1 : 0))))
 return path
}, [])

function solid(name, middle, {contrast = 1, rim = 1} = {}) {
 return f => {
  const {x, y, W, H, side} = f, n = cluster(f)
  let level = middle + (n > .76 ? contrast : n < .24 ? -contrast : 0)
  if (side < 4 && y === 0 && H > 1) level += rim
  if (side < 4 && y === H - 1 && H > 2) level -= rim
  if (side === 4 && W > 3 && (x === 0 || y === H - 1)) level += rim
  if (side === 5) level -= 1
  return tone(name, level)
 }
}
function strands(name, middle, seed = 0) {
 return f => {
  const {x, y, W, H, side} = f
  if (side > 3) return tone(name, middle + (side === 4 ? 1 : -2) + (cluster(f, seed) > .6 ? 1 : 0) - (noise(x, y, seed) > .76 ? 1 : 0))
  const shift = Math.floor(noise(x, side, seed + 3) * 4), streak = noise(x, Math.floor((y + shift) / 4), seed + W)
  let level = middle + (streak > .66 ? 1 : streak < .26 ? -1 : 0)
  if (y === 0) level += 1
  if (H > 5 && y >= H - 1 - shift % 2) level -= 2
  else if (H > 5 && y > H * .72) level -= 1
  if (W > 2 && W < 8 && x === W - 1) level -= 1
  return tone(name, level)
 }
}
// Locks of fur two texels wide that end in a single texel, scattered over a calm plane.
function tufts(name, middle, seed = 0) {
 return f => {
  const {x, y, W, H, side} = f
  if (side === 5) return tone(name, middle - 2 + (cluster(f, seed) > .7 ? 1 : 0))
  const long = side === 4 ? 4 : 5, pair = Math.floor((x + side) / 2), shift = Math.floor(noise(pair, side, seed + 3) * long)
  const row = Math.floor((y + shift) / long), tip = (y + shift) % long === long - 1 && (x + side) % 2
  const n = tip ? .5 : noise(pair, row, seed + W + side * 7)
  if (side === 4) return tone(name, middle + (n < .12 ? -1 : n < .3 ? 0 : 1))
  let level = middle + (n > .78 ? 1 : n < .22 ? -1 : 0)
  if (y === 0) level = middle + 1
  if (H > 3 && y >= H - 1 - (H > 6 && noise(pair, side, seed + 8) > .5 ? 1 : 0)) level = middle - 1
  return tone(name, level)
 }
}
// Smooth skin: a lit back, a calm flank and one soft step into shadow.
function skin(name, middle, seed = 0) {
 return f => {
  const {x, y, W, H, side} = f, n = cluster(f, seed + 5)
  if (side === 5) return tone(name, middle - 2 + (n > .72 ? 1 : 0))
  if (side === 4) return tone(name, middle + (n > .84 ? 2 : n < .2 ? 0 : 1))
  const turn = H * .66 + noise(Math.floor(x / 3), side, seed + 2) * 1.8
  return tone(name, middle + (y === 0 && H > 1 ? 1 : 0) - (H > 3 && y > turn ? 1 : 0) + (n > .86 && y < turn ? 1 : 0) - (H > 2 && y === H - 1 ? 1 : 0))
 }
}
const shade = coat => {
 const [, name, level, seed] = coat.match(/^([a-z]+)(\d)(\d*)$/)
 return [name, Number(level), Number(seed)]
}
const flake = `
...#.#...
....#....
.#..#..#.
#.#.#.#.#
...###...
#.#.#.#.#
.#..#..#.
....#....
...#.#...

..#..
#.#.#
.###.
#.#.#
..#..

.#.
###
.#.
`.trim().split('\n\n').map(art => art.split('\n'))
export function snowflake(W, H, margin = 1) {
 const art = flake.find(rows => rows[0].length % 2 === W % 2 && rows[0].length + 2 * margin <= W && rows.length + 2 * margin <= H) ??
  flake.find(rows => rows[0].length + 2 * margin <= W && rows.length + 2 * margin <= H)
 if (!art) return () => false
 const left = Math.floor((W - art[0].length) / 2), top = Math.floor((H - art.length) / 2)
 return (x, y) => art[y - top]?.[x - left] === '#'
}

const orange = solid('cloth', 3)
const styles = {
 fur: (f, seed) => strands('fur', 4, Number(seed) * 11)(f),
 mane(f) {
  const {x, y, H, side} = f
  if (side !== 4) return strands('fur', 3)(f)
  const tip = H - 1 - Math.floor(noise(x, 5) * 3), streak = noise(x, Math.floor(y / 4), 9)
  return tone('fur', y >= tip ? 1 : (y > H * .6 ? 3 : 4) + (streak > .66 ? 1 : streak < .3 ? -1 : 0))
 },
 plume(f) {
  if (f.side !== 5 && noise(Math.floor(f.x / 2), f.y, 8) > .87) return tone('mint', 2 + f.x % 2)
  return strands('fur', 5, 2)(f)
 },
 feather(f) {
  const n = cluster(f, 4)
  if (f.side > 3 && n > .72) return tone('mint', 2 + (f.x + f.y) % 2)
  if (f.side > 3 && (f.x === 0 || f.y === 0)) return tone('fur', 3)
  return tone('fur', (f.side > 3 ? 5 : 3) + (n < .3 ? -1 : 0) + (f.y % 4 === 3 ? -1 : 0))
 },
 down: strands('fur', 5, 4),
 fluff: f => tone('fur', (f.side === 5 ? 3 : 5) + (cluster(f, 2) > .55 ? 1 : 0) - (f.side < 4 && f.y === f.H - 1 ? 2 : 0) - (noise(f.x, f.y) > .82 ? 1 : 0)),
 white: strands('fur', 5, 7),
 hide: solid('hide', 2),
 shag: (f, seed) => strands('wood', 3, Number(seed ?? 0) * 13 + 5)(f),
 deer: strands('deer', 2, 6),
 walrus(f) {
  const {x, y, side} = f, n = cluster(f, 7)
  if (side < 4 && f.H > 4 && (y + Math.floor(noise(x, side, 2) * 3)) % 5 === 0 && noise(Math.floor(x / 3), y, side) > .5) return tone('walrus', 2)
  return tone('walrus', 3 + (n > .72 ? 1 : n < .22 ? -1 : 0) - (side === 5 ? 2 : 0) - (side < 4 && y === f.H - 1 && f.H > 2 ? 1 : 0))
 },
 walhide: solid('walrus', 2),
 tan: strands('ruff', 2, 9),
 tanear(f) {
  const {x, y, W, H, side} = f
  if (side < 5 && y < 2 + (x + side) % 2) return tone('ruff', 1 + (y === 0 ? 0 : 1))
  if (side === 1 && W > 2 && x > 0 && x < W - 1 && y > 2 && y < H - 1) return tone('blush', y < H / 2 ? 2 : 1)
  return styles.tan(f)
 },
 wolfear(f) {
  const {x, y, W, H, side} = f
  if (side === 1 && W > 2 && x > 0 && x < W - 1 && y > 1) return tone('fur', 5 - (y === H - 1 ? 1 : 0))
  return tone('pelt', 1 + (y === 0 ? 1 : 0) + (cluster(f, 3) > .6 ? 1 : 0))
 },
 // Buff fur with clustered dark spots, kept off the belly.
 lynx(f) {
  const n = cluster(f, 12)
  if (f.side !== 5 && n > .84 && noise(f.x, f.y, 3) > .3) return tone('deer', 1 + (f.side === 4 ? 1 : 0))
  return strands('deer', 4, 12)(f)
 },
 lynxear(f) {
  if (f.y < 2 || f.side === 4) return tone('black', 2 + (f.y === 0 ? 1 : 0))
  if (f.side === 1 && f.x > 0 && f.x < f.W - 1) return tone('fur', 5)
  return styles.lynx(f)
 },
 brown: f => f.side === 5 ? tone('deer', cluster(f, 14) > .5 ? 1 : 0) : strands('deer', 1, 14)(f),
 // Dark coat with the pale side band that runs from shoulder to rump.
 wolverine(f) {
  const {x, y, H, side} = f
  const band = (side === 0 || side === 2) && H > 5 && Math.abs(y - H * .45 - (noise(Math.floor(x / 2), side, 5) - .5) * 1.6) < 1
  if (band) return tone('ruff', 1 + (cluster(f, 4) > .6 ? 1 : 0))
  return styles.brown(f)
 },
 lemming(f) {
  if (f.side === 4 || f.side < 4 && f.y + noise(f.x, f.side, 2) * 1.5 < f.H * .35) return strands('deer', 2, 21)(f)
  return strands('ruff', 2, 22)(f)
 },
 marmot(f) {
  if (f.side === 4 && cluster(f, 6) > .7) return tone('fur', 3)
  return strands('deer', 3, 17)(f)
 },
 // Puffin bill: a grey base, a pale ridge and an orange tip, banded along its length.
 puffbill(f) {
  const {x, y, W, side} = f
  if (side === 0 || side === 2) {
   const along = side === 2 ? x : W - 1 - x
   if (along === 0) return tone('black', 3 + (y % 2))
   if (along === 1) return tone('lamp', 1 + (y === 0 ? 1 : 0))
   return tone('cloth', 4 + (y === 0 ? 1 : 0) - (y > 2 ? 1 : 0))
  }
  if (side === 1) return tone('cloth', 4 + (y === 0 ? 1 : 0) - (y > 2 ? 1 : 0))
  return tone('cloth', 3 + runs(f))
 },
 tin(f, part) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (part === 'lid') return tone('brass', side === 4 ? 3 + ((x + y) % 5 === 0 ? 1 : 0) : 2 + runs(f))
  if (side < 4 && W > 4 && H > 2 && edge > 0 && snowflake(W, H, 1)(x, y)) return tone('fur', 6)
  if (side < 4 && W > 4 && edge > 0) return tone('cloth', 2 + (cluster(f) > .6 ? 1 : 0))
  return styles.brass(f)
 },
 tooth: solid('fur', 5),
 antler: solid('antler', 3),
 ruff: f => tone('ruff', 3 + (cluster(f, 1) > .6 ? 1 : 0) - (f.side < 4 && f.y === f.H - 1 ? 2 : 0) - (f.side === 5 ? 2 : 0) - (noise(f.x, f.y, 4) > .84 ? 1 : 0)),
 iron: solid('strap', 1),
 pole: f => tone('strap', 1 + (noise(f.x, Math.floor(f.y / 5), f.side) > .6 ? 1 : 0) + (f.x === 0 ? 1 : 0) - (f.side === 5 ? 1 : 0) + (f.side === 4 && border(f) === 1 ? 1 : 0)),
 strap(f) {
  const {x, y, W, H} = f
  const stitched = Math.min(W, H) > 2 && (W > H ? (y === 0 || y === H - 1) && x % 3 : (x === 0 || x === W - 1) && y % 3)
  return tone('strap', (stitched ? 3 : 1) + (cluster(f) > .7 ? 1 : 0))
 },
 brass(f) {
  const n = cluster(f)
  return tone('brass', 2 + (f.side < 4 && f.y === 0 || f.side === 4 ? 1 : 0) + (n > .7 ? 1 : n < .2 ? -1 : 0) - (f.side < 4 && f.y === f.H - 1 || f.side === 5 ? 1 : 0))
 },
 buckle(f) {
  const edge = border(f), small = Math.min(f.W, f.H)
  if (small < 3) return orange(f)
  if (edge === 0) return tone('cloth', f.y === 0 || f.x === 0 ? 5 : 2)
  if (edge === 1 && small > 4) return tone('strap', 1)
  return tone('mint', f.x + f.y < small - 1 ? 4 : 2)
 },
 coat(f) {
  const n = cluster(f, 3)
  if (f.side < 4 && f.H > 6 && f.y === Math.floor(f.H / 2) && f.x % 3) return tone('cloth', 2)
  return n > .93 ? tone('cloth', 5) : orange(f)
 },
 hem: solid('cloth', 4),
 webbing(f) {
  const {x, y, W, H} = f, [across, span, along] = W > H ? [y, H, x] : [x, W, y]
  if (span > 3 && (across === 0 || across === span - 1)) return tone('cloth', 1 + (along % 4 === 0 ? 1 : 0))
  return tone('cloth', 3 + (cluster(f) > .68 ? 1 : 0) - (f.side === 5 || cluster(f, 5) < .2 ? 1 : 0))
 },
 pouch(f) {
  if (f.side < 4 && f.W > 4 && border(f) === 0) return tone('cloth', f.y === 0 ? 3 : 1)
  return solid('cloth', 2)(f)
 },
 tent(f) {
  const {x, y, W, H, side} = f
  if (side < 4 && W > 10 && (x === 1 || x === W - 2) && H > 4) return tone('cloth', y % 3 ? 4 : 2)
  if (side < 4 && y === H - 2 && H > 4 && x % 3) return tone('cloth', 1)
  return orange(f)
 },
 roof(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return orange(f)
  const chunk = noise(Math.floor(x / 3), Math.floor(y / 3), 6) * .6 + noise(Math.floor(x / 2), Math.floor(y / 2), 2) * .4
  if (border(f) < 2) return orange(f)
  return chunk > .56 ? tone(chunk > .72 ? 'snow' : 'mint', 3 + (noise(x, y) > .6 ? 1 : 0)) : tone('cloth', 3 + (chunk > .4 ? 1 : 0) - (y % 8 === 7 ? 1 : 0))
 },
 blanket(f) {
  const edge = border(f)
  if (edge === 1 && Math.min(f.W, f.H) > 5) return tone('fur', 4 + (f.x + f.y) % 2)
  return orange(f)
 },
 patch(f) {
  if (f.side < 4 && snowflake(f.W, f.H)(f.x, f.y)) return tone('fur', f.y < f.H / 2 ? 6 : 5)
  return styles.pouch(f)
 },
 scarf(f) {
  const {x, y, W, H, side} = f
  if (side < 4 && H > 3 && (y === 0 || y === H - 1)) return tone('cloth', y ? 1 : 5)
  const cx = x % 6 - 2, cy = y - Math.floor(H / 2)
  if (side < 4 && W > 6 && Math.abs(cx) + Math.abs(cy) < 2 && x - cx < W - 1) return tone('fur', cx || cy ? 5 : 6)
  return orange(f)
 },
 wood(f) {
  const n = noise(f.x, Math.floor(f.y / 4), f.side + 5)
  return tone('wood', 2 + (n > .7 ? 1 : n < .25 ? -1 : 0) + (f.side === 4 ? 1 : 0))
 },
 plank(f) {
  const {x, y, side} = f, n = noise(Math.floor(x / 4), y, side)
  return tone('wood', 2 + (n > .65 ? 1 : n < .25 ? -1 : 0) + (side === 4 || side < 4 && y === 0 ? 1 : 0) - (x % 9 === 8 ? 1 : 0))
 },
 crate(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (edge === 0) return tone('wood', side === 4 || y === 0 ? 4 : 1)
  if (edge === 1) return tone('wood', 3)
  if ((side > 3 ? x : y) % 4 === 1) return tone('wood', 0)
  const n = noise(Math.floor(x / 4), y, side + W)
  return tone('wood', 2 + (n > .6 ? 1 : n < .2 ? -1 : 0))
 },
 roll(f, axis) {
  const {x, y, W, H, side} = f, end = axis === 'z' ? side === 1 || side === 3 : side === 0 || side === 2
  if (end) {
   const ring = border(f)
   return tone('mint', ring % 2 ? 1 : 3 + (x === ring ? 1 : 0))
  }
  const n = cluster(f)
  const across = axis === 'z' && side > 3 || axis === 'x' && side < 4 ? y : x
  return tone('mint', 2 + (n > .6 ? 1 : 0) + (side === 4 ? 1 : 0) - (across % 5 === 4 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 flag: (f, index) => {
  if (f.side !== 0 && f.side !== 2) return
  const along = Number(index) * 6 + (f.side === 2 ? f.x : f.W - 1 - f.x)
  const half = 6 - along * .24 - (along % 6 === 5 ? .5 : 0)
  if (Math.abs(f.y + .5 - f.H / 2) > half) return
  return tone('cloth', 3 + (f.y < f.H / 2 - half + 1 ? 1 : 0) + (noise(Math.floor(along / 2), Math.floor(f.y / 2)) > .7 ? 1 : 0) - (f.y + .5 - f.H / 2 > half - 1.2 ? 1 : 0))
 },
 pennant(f) {
  if (f.side !== 1 && f.side !== 3) return
  // A swallowtail: a square flag with a V cut into the lower edge.
  const from = f.x + .5 - f.W / 2, notch = f.y - (f.H - 3)
  if (notch >= 0 && Math.abs(from) < notch + 1) return
  if (f.y === 0) return tone('cloth', 5)
  if (f.y === 1) return tone('fur', 6)
  const n = cluster(f, 2)
  return tone('cloth', 3 + (n > .66 ? 1 : 0) - ((f.side === 1 ? from : -from) > f.W / 2 - 1 || f.y === f.H - 1 || n < .18 ? 1 : 0))
 },
 sash(f, index) {
  const {x, y, W, H, side} = f, last = index !== '0'
  if (side !== 1 && side !== 3) return
  if (last && y >= H - 2) return x % 2 ? undefined : tone('cloth', 4)
  if (index === '2' && snowflake(W, H - 2, 0)(x, y)) return tone('fur', 6)
  if (x === 0 || x === W - 1) return tone('cloth', x ? 1 : 5)
  if (index !== '2' && (y + 1) % 4 === 0) return tone('fur', 5)
  return tone('cloth', 3 + (cluster(f) > .6 ? 1 : 0))
 },
 rope: f => tone('ruff', 1 + Math.floor((f.x + f.y) / 2) % 2 - (f.side === 5 ? 1 : 0)),
 ear(f) {
  const {x, y, W, H, side} = f
  if (side === 4 || side < 4 && y < 2 + (x + side) % 2) return tone('black', 2 + (y === 0 ? 1 : 0))
  if (side === 1 && W > 2 && x > 0 && x < W - 1 && y > 3 && y < H - 2) return tone('blush', y < H / 2 ? 2 : 1)
  return styles.white(f)
 },
 tag(f) {
  if (f.side !== 0 && f.side !== 2) return
  const along = f.side === 2 ? f.x : f.W - 1 - f.x, half = f.H / 2 * (1 - along / f.W) + .3
  if (Math.abs(f.y + .5 - f.H / 2) > half) return
  if (along === 1) return tone('fur', 6)
  return tone('cloth', 3 + (f.y + .5 < f.H / 2 ? 1 : 0) - (along > f.W - 3 ? 1 : 0))
 },
 narwhal(f) {
  const {x, y, H, side} = f
  if (side === 5) return tone('fur', 3 + (cluster(f) > .6 ? 1 : 0) - (noise(x, y, 4) > .72 ? 1 : 0))
  if (side < 4 && H > 4 && y >= H * .62 + noise(x, side, 3) * 1.5) return tone('fur', y === H - 1 ? 3 : 4 + (cluster(f, 2) > .7 ? 1 : 0))
  const n = cluster(f, 5), speck = noise(x, y, side + 11)
  if (speck > .94) return tone('mint', 1 + (x + y) % 2)
  return tone('hide', 1 + (n > .72 ? 2 : n > .45 ? 1 : 0) + (side === 4 && (speck < .15 || y === 0 && x % 3 === 1) ? 1 : 0) + (side < 4 && y === 0 ? 1 : 0))
 },
 belly: f => tone('fur', 4 + (cluster(f, 6) > .66 ? 1 : 0) - (f.side === 5 ? 1 : 0)),
 gloom: solid('black', 1),
 beak: solid('black', 2),
 down_black: solid('black', 1),
 bill: solid('cloth', 4),
 boot: solid('cloth', 4),
 blush: solid('blush', 2),
 pelt: strands('pelt', 2, 3),
 stocking: f => f.side < 4 && f.y + noise(f.x, f.side) * 2 > f.H * .4 || f.side === 5 ? styles.white({...f, y: 2}) : styles.pelt(f),
 mask(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return styles.pelt(f)
  if (side === 5) return styles.white(f)
  const X = Math.abs(x + .5 - W / 2)
  const white = side === 1 ? y > 3 && X > 1 || y > 6 || y === 3 && X > 2 && X < 5 : side !== 3 && y > H * .55 + noise(x, 1) * 2
  return white ? styles.white(f) : styles.pelt(f)
 },
 sealskin: f => tone('fur', 5 + (cluster(f) > .74 ? 1 : 0) - (f.side === 5 ? 2 : 0) - (f.side < 4 && f.y === f.H - 1 && f.H > 2 ? 2 : 0) - (f.side < 4 && f.y > f.H * .7 && f.H > 5 ? 1 : 0) - (noise(f.x, f.y, 6) > .88 ? 1 : 0)),
 seal(f) {
  const n = cluster(f, 9)
  if (f.side !== 5 && n > .84) return tone('fur', 1 + (f.x + f.y) % 2)
  return styles.sealskin(f)
 },
 shell(f) {
  const edge = border(f)
  if (f.side < 4 && edge === 0) return tone('brass', f.y === 0 ? 4 : 2)
  return orange(f)
 },
 gore(f, layer) {
  const {side, x, y, W, H, size} = f
  if (side > 3) return tone(Math.floor(x / 3) % 2 ? 'cloth' : 'fur', side === 4 ? 4 : 2)
  const reach = side % 2 ? size[2] / 2 : size[0] / 2
  const angle = Math.atan2(x + .5 - W / 2, reach) * 180 / Math.PI + side * 90 + 360 + 15
  const index = Math.floor(angle / 30) + (Number(layer) > 3 && Number(layer) < 6 ? 1 : 0)
  const n = cluster(f)
  const level = 4 + (n > .7 ? 1 : n < .2 ? -1 : 0) - (y === H - 1 ? 1 : 0) - (Number(layer) < 2 ? 1 : 0)
  if (Number(layer) === 0) return tone('fur', level)
  return index % 2 ? tone('cloth', level - 1) : n > .93 ? tone('mint', 3) : tone('fur', level + 1)
 },
 snow: f => tone('snow', (f.side === 4 ? 3.6 : 3) - (cluster(f) > .62 ? 1 : 0) - (f.side < 4 && f.y === f.H - 1 ? 1 : 0) - (f.side === 5 ? 2 : 0)),
 ice(f) {
  const {x, y, W, side} = f, band = (x * 2 + y) % 9
  return tone('ice', (side === 4 ? 4 : side === 5 ? 1 : 3) + (x === 0 && W > 2 ? 1 : 0) + (band === 0 ? 1 : band > 6 ? -1 : 0) - (x === W - 1 && W > 2 ? 1 : 0))
 },
 crystal(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return tone('ice', x + y < W ? 5 : 4)
  return tone('ice', 5 - y * 3 / H - (x === W - 1 ? 1 : 0) + (x === 0 ? .6 : 0) - (noise(x, y) > .8 ? 1 : 0))
 },
 glacier(f) {
  const {x, y, side} = f
  if (side === 4) return tone('snow', 3 + (cluster(f) > .5 ? 1 : 0) - (cluster(f, 3) > .86 ? 1 : 0))
  const drip = 3 + Math.floor(noise(Math.floor(x / 3), 0, 4) * 3)
  if (side < 4 && y < drip) return tone('snow', y === drip - 1 ? 1 : 3 + (cluster(f) > .6 ? 1 : 0))
  const n = cluster(f, 6)
  return tone('glacier', 2 + (n > .7 ? 1 : n < .3 ? -1 : 0) - (y > 12 ? 1 : 0))
 },
 polished(f) {
  const {x, y, side} = f, drift = noise(Math.floor(x / 4), Math.floor(y / 4), side + 2) * .7 + noise(Math.floor(x / 2), Math.floor(y / 2), side + 8) * .3
  if (side === 4 && drift > .72) return tone('snow', 2 + (noise(x, y) > .5 ? 1 : 0))
  const streak = (x + y * 2 + side * 5) % 13 < 2 && noise(Math.floor((x + y) / 6), side) > .4
  return tone('glacier', (side === 4 ? 3 : 2) + (streak ? 1 : 0) - (cluster(f, 5) < .3 ? 1 : 0) - (side < 4 && y > 12 ? 1 : 0))
 },
 fissure(f) {
  const {x, y, W, side} = f
  const path = side === 4 ? rift[y + 16] : side === 1 ? rift[y + 32] : side === 3 ? W - 1 - rift[15 - y] : null
  const gap = path === null ? Infinity : Math.abs(x - path)
  // Two hairline branches leave the rift on the top face.
  const branch = side === 4 && (x > path + 1 && x < path + 7 && y === 4 + Math.floor((x - path) / 3) ||
   x < path - 1 && x > path - 6 && y === 12 - Math.floor((path - x) / 3))
  if (gap === 0) return tone('glow', 3 + (y % 4 === 1 ? 1 : 0))
  if (gap === 1) return tone('glow', 1)
  if (branch) return tone('glow', 2)
  if (gap === 2) return tone('glacier', 0)
  return side === 4 ? styles.polished(f) : styles.glacier(f)
 },
 eye(f) {
  const {x, y, W, H} = f
  if (f.side > 3 || W < 3) return tone('black', 1 + (x + y) % 2)
  const rim = y === 0 || W > 3 && (x === 0 || x === W - 1) || H > 5 && y === H - 1
  if (rim) return tone('black', y === 0 ? 2 : 1)
  if (y === 1 && x === (W > 3 ? 1 : 0)) return tone('glow', 4)
  return tone('glow', y < H * .4 ? 3 : y < H * .75 ? 2 : 1)
 },
 orb(f) {
  const {x, y, side} = f
  if (side > 3) return tone('black', 1 + (x + y) % 2)
  if (y === 1 && x === 1) return tone('glow', 4)
  return y > 2 && border(f) > 0 ? tone('glow', 1) : tone('black', 1 + (y === 0 ? 1 : 0))
 },
 visage: f => face(f, 1.2, 3.2, 3, 4),
 screen: f => face(f, 1.4, 3.6, 3, 4),
 goggle(f) {
  const {x, y, side} = f, edge = border(f)
  if (side !== 1 || edge === 0) return tone('cloth', (side === 4 || side < 4 && y === 0 ? 5 : 3) - (cluster(f) < .3 || noise(x, y, 7) > .86 ? 1 : 0))
  const shine = (x + y) % 7
  return tone('lens', shine < 2 ? 3 : 2 - (y > 3 ? 1 : 0) - (edge === 1 && y === 1 ? 1 : 0))
 },
 brick(f) {
  const {x, y, side} = f, row = Math.floor(y / 4), along = (x + (row % 2) * 4) % 8, brick = Math.floor((x + (row % 2) * 4) / 8)
  if (y % 4 === 3 || along === 7) return tone('snow', side === 4 ? 1 : 0)
  const shade = noise(brick, row, side) > .6 ? 1 : 0, chip = noise(brick, row, side + 9) > .7
  if (chip && y % 4 === 0 && along > 4) return tone('snow', 1)
  return tone('snow', 2 + shade + (y % 4 === 0 ? 1 : 0) - (y % 4 === 2 && along > 2 ? 1 : 0))
 },
 sled(f) {
  const {x, y, side} = f, row = Math.floor(y / 4), across = y % 4, joint = (row * 7 + 3 + side * 5) % 16
  if (across === 3) return tone('wood', 1)
  if (x === joint) return tone('wood', 1)
  if (across > 0 && across < 3 && x === (joint + 15) % 16) return tone('strap', across === 1 ? 4 : 2)
  const grain = noise(Math.floor(x / 6), y, row + side * 4)
  return tone('wood', 3 + (across === 0 ? 1 : 0) - (grain < .3 ? 1 : 0) - (across === 2 && grain < .6 ? 1 : 0))
 },
 log(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) {
   const corner = (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
   if (corner) return tone('fur', 1)
   if (border(f) === 0) return tone('fur', y === 0 || x === 0 ? 4 : 2)
   return tone('ruff', x + y < 3 ? 4 : 3)
  }
  const [across, along] = side > 3 ? [x, y] : [y, x], span = side > 3 ? W : H
  const n = noise(Math.floor(along / 4), across, side + 6)
  if (across > 0 && across < span - 1 && noise(Math.floor(along / 3), across >> 1, side + 13) > .6 && along % 3 < 2) return tone('hide', 2 + (across === 1 ? 1 : 0))
  return tone('fur', 4 + (n > .7 ? 1 : n < .25 ? -1 : 0) + (side === 4 ? 1 : 0) - (side === 5 || side < 4 && across === H - 1 ? 2 : 0))
 },
 map(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return tone('fur', 3 + (x % 3 ? 1 : 0))
  if (border(f) === 0) return tone('fur', 3)
  const coast = Math.round(4 + Math.sin(x * .9) * 1.2 + (x > 7 ? 1 : 0))
  if (y === coast) return tone('glacier', 1)
  if (y < coast) return tone('ice', 3 + ((x + y) % 4 === 0 ? 1 : 0))
  const route = Math.round(H - 3 - (x - 2) * .55)
  if (x > 1 && x < W - 2 && y === route && x % 2 === 0) return tone('cloth', 3)
  if ((x === 2 || x === 3) && (y === H - 3 || y === H - 4) && (x + y) % 2 === 1) return tone('cloth', 1)
  return tone('fur', 5 + (noise(x, y, 3) > .7 ? 1 : 0) - (noise(x, y, 8) > .9 ? 1 : 0))
 },
 chart(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return tone('fur', border(f) ? 2 : 4)
  const across = side > 3 ? x : y
  if ((side > 3 ? y : x) % 5 === 2) return tone('cloth', 2)
  return tone('fur', 5 - (across === (side > 3 ? W : H) - 1 ? 2 : 0) + (side === 4 ? 1 : 0))
 },
 compass(f) {
  const {x, y, W, side} = f
  if (side !== 4 || border(f) === 0) return tone('brass', side === 4 || y === 0 ? 3 : 1)
  return x === 1 && y === 1 ? tone('cloth', 3) : tone('lens', 2)
 },
 grate(f) {
  if (f.side === 1 && f.x % 2 === 1 && f.y > 0) return tone('strap', 2 + (f.y === 1 ? 1 : 0))
  if (f.side === 1) return tone('lamp', f.y === 0 ? 2 : 4 - Math.floor(f.y / 2))
  return tone('strap', 2 + runs(f))
 },
 pot(f) {
  const {x, y, side} = f
  if (side === 4) return border(f) === 0 ? tone('brass', 3) : tone('snow', 3 + (noise(x, y, 2) > .6 ? 1 : 0) - (border(f) === 1 && noise(x, y, 5) > .5 ? 1 : 0))
  return styles.brass(f)
 },
 stove(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (edge === 1 && Math.min(W, H) > 6 && (x === 1 || x === W - 2 ? y : x) % 4 === 1) return tone('brass', side === 5 ? 1 : 3)
  if (edge === 0) return tone('strap', side === 4 || y === 0 ? 4 : 2)
  const n = cluster(f, 2)
  return tone('strap', 1 + (side === 4 ? 1 : 0) + (n > .75 ? 1 : n < .2 ? -1 : 0) - (side < 4 && y > H - 3 ? 1 : 0))
 },
 // Held items
 shard(f, part) {
  const {x, y, W, H, side} = f
  if (part === 'tip' || side === 4) return tone('glow', 3 + runs(f))
  if (side === 5) return tone('ice', 1)
  const rise = 1 - (y + .5) / H, band = Math.abs(y - H * .4 - noise(x, side, 2) * 2) < 1
  if (band) return tone('glow', 2 + (x === 0 ? 1 : 0))
  return rise > .55 ? tone('glow', 1 + (x === 0 ? 2 : 0) + (noise(x, y, side) > .7 ? 1 : 0)) : tone('ice', 2 + (x === 0 ? 2 : 0) + (rise > .3 ? 1 : 0) - (x === W - 1 && W > 1 ? 1 : 0))
 },
 wool(f, seed) {
  const {x, y, W, H, side} = f
  if (side < 4 && (x + Number(seed)) % 3 === 0 && y > 0 && y < H - 1) return tone('fur', 3 - (noise(x, y) > .7 ? 1 : 0))
  return strands('fur', 5, Number(seed) * 7 + 3)(f)
 },
 yarn: f => tone('fur', 4 + Math.floor((f.x + f.y) / 2) % 2),
 enamel(f, part) {
  const {x, y, W, H, side} = f
  if (part === 'arm') return tone('cloth', 3 + (side === 4 ? 1 : 0) - (side === 5 ? 1 : 0) + (noise(x, y, side) > .75 ? 1 : 0))
  if (side > 3) return tone('strap', 1 + runs(f) + (side === 4 && border(f) === 0 ? 1 : 0))
  if (y === H - 1) return tone('strap', 2)
  if (side < 3 && snowflake(W, H - 1, 0)(x, y)) return tone('fur', y < H / 2 ? 6 : 5)
  if (noise(x, y, side + 4) > .93) return tone('fur', 5)
  return tone('cloth', 3 + (x === 0 ? 1 : 0) - (x === W - 1 ? 1 : 0) + (y === 0 ? 1 : 0))
 },
 rim: f => tone('strap', 2 + (f.side === 4 ? 1 : 0) + runs(f, f.side) - (f.side === 5 ? 1 : 0)),
 cocoa(f) {
  const {x, y, side} = f
  if (side !== 4) return tone('wood', 1 + runs(f))
  const swirl = Math.abs(Math.hypot(x - 1.5, y - 2) - 2) < .6
  return tone('wood', swirl ? 4 : 2 + (noise(x, y, 3) > .6 ? 1 : 0))
 },
 mallow: f => tone('fur', 6 - (f.side === 5 ? 2 : 0) - (f.side < 4 && f.y === f.H - 1 ? 1 : 0) - (noise(f.x, f.y, f.side) > .7 ? 1 : 0)),
 case(f, part) {
  const {x, y, side} = f
  if (part === 'rib') return tone('brass', 1 + runs(f))
  if (side < 4 && x % 3 === 1) return tone('brass', 1)
  return styles.brass(f)
 },
 bezel: f => tone('brass', 3 + (f.side === 4 && (f.x + f.y) % 4 === 0 ? 1 : 0) - (f.side === 5 ? 2 : 0) - (f.side < 4 ? 1 : 0)),
 dial(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return tone('brass', 1 + runs(f))
  const cx = x + .5 - W / 2, cy = y + .5 - H / 2
  if ((Math.abs(cx) < .6 || Math.abs(cy) < .6) && Math.max(Math.abs(cx), Math.abs(cy)) > 1.6) return tone('strap', 3)
  return tone('lens', 2 - (Math.hypot(cx, cy) > 2.3 ? 1 : 0) + ((x + 2 * y) % 5 === 0 ? 1 : 0))
 },
 needle(f) {
  const {y, H, side} = f
  if (side === 4 || side === 5) return tone('cloth', y < H / 2 ? 3 + (y === 0 ? 1 : 0) : 0)
  return tone('strap', 2 + runs(f))
 },
 lid(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (side !== 3) return edge === 0 || side > 3 ? tone('brass', 3) : styles.brass(f)
  if (edge === 0) return tone('brass', y === 0 ? 4 : 2)
  const wave = Math.round(H * .45 + Math.sin(x * .9) * 1.4)
  if (y === wave || y === wave + 1 && x % 2) return tone('glow', 3 - (y - wave))
  if (y > wave + 1) return tone('ice', 3 - (y > H - 3 ? 1 : 0) + (noise(x, y, 5) > .8 ? 1 : 0))
  return tone('black', 2 + (noise(x, y, 7) > .86 ? 2 : 0))
 },
 shaft(f) {
  const {x, y, side} = f
  const n = noise(x, Math.floor(y / 3), side + 2)
  return tone('wood', 3 + (n > .7 ? 1 : n < .25 ? -1 : 0) + (x === 0 && side < 4 ? 1 : 0) - (side > 3 ? 1 : 0))
 },
 steel(f, part) {
  const {x, y, W, H, side} = f
  if (part === 'spike') return tone('strap', 3 + runs(f))
  const n = cluster(f, 3)
  return tone('snow', 2 + (side === 4 || side < 4 && y === 0 ? 1 : 0) + (n > .7 ? 1 : n < .2 ? -1 : 0) - (side === 5 || side < 4 && y === H - 1 && H > 2 ? 1 : 0) - (part === 'adze' && x === W - 1 ? 1 : 0))
 },
 // Caravan machines: a dark stove body, one aurora porthole for a face, orange
 // enamel with brass rivets, and white vanes with black stripes.
 porthole(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (side !== 1) return Math.min(W, H) < 4 ? tone('strap', 2 + runs(f) + (side === 4 ? 1 : 0) - (side === 5 ? 1 : 0)) : styles.stove(f)
  // A wide window sits in a steel collar. A smaller one starts at the brass
  // ring, and a tiny one drops the gasket too, so every machine keeps its glow.
  const collar = W > 11 && H > 8 ? 0 : 1, ring = edge + collar, small = Math.min(W, H) < 7
  if (ring === 0) return tone('strap', y === 0 || x === 0 ? 4 : 2)
  if (ring === 1) return tone('brass', (x + y) % 3 === 0 ? 4 : 2 + (y === 1 - collar ? 1 : 0))
  if (ring === 2 && !small) return tone('strap', runs(f))
  const from = (small ? 2 : 3) - collar, gx = x - from, gy = y - from
  if (gx + gy === 1) return tone('snow', 4)
  const d = Math.hypot(x + .5 - W / 2, y + .5 - H * .55)
  return tone('glow', 3.5 - d * .55 + (noise(x, y, 3) > .88 ? 1 : 0))
 },
 livery(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (Math.min(W, H) > 3 && edge === 0 && (side > 3 ? x + y : W > H ? x : y) % 3 === 1) return tone('brass', 3)
  const n = cluster(f, 7)
  return tone('cloth', 3 + (side === 4 || side < 4 && y === 0 ? 1 : 0) - (side === 5 || side < 4 && y === H - 1 && H > 2 ? 1 : 0) + (n > .82 ? 1 : n < .14 ? -1 : 0))
 },
 vane(f) {
  const {x, y, W, H, side} = f, along = W > H ? x : y
  if (W === 1 || H === 1) return tone('fur', 4 + runs(f) - (side === 5 ? 1 : 0))
  if (along % 6 === 2 || along % 6 === 3) return tone('black', 2 + along % 2)
  return tone('fur', 5 + (side === 4 ? 1 : 0) - (side === 5 ? 1 : 0) - (noise(x, y, 5) > .85 ? 1 : 0))
 },
 chevron(f) {
  const {x, y, H, side} = f
  if (side > 3 || H < 2) return styles.livery(f)
  return (x + y) % 4 < 2 ? tone('cloth', 3 + (y === 0 ? 1 : 0)) : tone('fur', 5 - (y === H - 1 ? 1 : 0))
 },
 louvre(f) {
  if (f.side > 3 || f.H < 4) return tone('strap', 1 + runs(f))
  return tone('strap', f.y % 2 ? 0 : 3 - (border(f) === 0 && f.y ? 1 : 0))
 },
 tread(f) {
  const {x, y, H, side} = f
  if (side === 1 || side === 3) return tone('strap', 1 + runs(f))
  const along = side > 3 ? y : x
  return tone('strap', along % 3 === 0 ? 0 : 2 + (side === 4 ? 1 : 0) - (side < 4 && (y === 0 || y === H - 1) ? 1 : 0) + (noise(x, y, 4) > .85 ? 1 : 0))
 },
 steam: f => tone('snow', (f.side === 4 ? 4 : f.side === 5 ? 1 : 3 - f.y / f.H) + (noise(f.x, f.y, f.W + f.side) > .6 ? 1 : 0) - (noise(f.x, f.y, 3) < .15 ? 1 : 0)),
 // Wheels: eight tread blocks of dusted rubber around an enamel disc. The disc
 // carries one white bar, so the eye can follow the turn.
 tire(f) {
  const {x, y, W, H, side} = f
  if (side === 0 || side === 2) return tone('black', y === 0 ? 3 : 1 + (noise(x, y, side) > .7 ? 1 : 0))
  if (side === 5) return tone('black', runs(f))
  const across = side === 4 ? y : x, groove = side === 4 && (x < W / 2 ? y === 0 : y === H - 1)
  if (groove) return tone('black', 0)
  if (side === 4 && noise(x, y, W + 4) > .84) return tone('snow', 1)
  return tone('black', 2 + ((x + across) % 2 ? 1 : 0))
 },
 disc(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('strap', 1 + runs(f))
  const dx = Math.abs(x + .5 - W / 2), dy = Math.abs(y + .5 - H / 2)
  if (dx < (W % 2 ? .6 : 1.1)) return tone('fur', 6 - (y % 2))
  if (Math.max(dx, dy) > W / 2 - .6 && W > 5) return tone('brass', 1 + (x + y) % 2)
  return tone('cloth', 3 + (y < H / 2 ? 1 : 0) - (noise(x, y, side) > .75 ? 1 : 0))
 },
 // Hollow compartments: the argument is the face that looks inward.
 bay: (f, inner) => f.side === Number(inner) ? styles.gloom(f) : styles.stove(f),
 cowl: (f, inner) => f.side === Number(inner) ? styles.gloom(f) : styles.livery(f),
 hold: (f, inner) => f.side === Number(inner) ? styles.gloom(f) : styles.crate(f),
 seat(f) {
  const {x, y, W, H, side} = f
  if (border(f) === 0) return tone('walrus', (side === 4 || y === 0 ? 2 : 0) + (Math.min(W, H) < 3 ? runs(f) : 0))
  const quilt = side < 4 ? (x + 1) % 3 === 0 && H > 3 : (y + 1) % 3 === 0 && W > 3
  return tone('walrus', quilt ? 0 : 2 + (noise(x, y, side + 9) > .7 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 flame: f => tone('lamp', (f.side === 3 ? 1 : 3) + (noise(f.x, f.y, f.side) > .5 ? 1 : 0)),
 nitro: f => tone('glow', (f.side === 3 ? 1 : 2) + (noise(f.x, f.y, f.side + 2) > .45 ? 2 : 1)),
 checker: f => f.side === 1 || f.side === 3 ? ((f.x + f.y) % 2 ? tone('black', 1) : tone('fur', 6)) : undefined,
 spark1: f => tone('glow', 3 + runs(f)),
 spark2: f => tone('lamp', 2 + runs(f)),
 spark3: f => tone('blush', 2 + runs(f)),
 // Coats and gear for the founding creatures. They follow the machines: broad
 // planes, a light upper edge and few connected clusters. The argument names a
 // ramp and its middle level, such as tuft:fur5 or sleek:hide2.
 tuft: (f, coat) => tufts(...shade(coat))(f),
 sleek: (f, coat) => skin(...shade(coat))(f),
 // Waxed canvas: a contact shadow under the lid, one lit edge and brass corners.
 satchel(f) {
  const {x, y, W, H, side} = f, n = cluster(f, 5)
  if (side > 3) return tone('cloth', side === 4 ? 4 + (n > .74 ? 1 : n < .26 ? -1 : 0) : 1 + (n > .6 ? 1 : 0))
  if (Math.min(W, H) > 4 && y > H - 3 && (x < 2 || x > W - 3) && (y === H - 1 || x === 0 || x === W - 1)) return tone('brass', y === H - 1 ? 2 : 3)
  if (y === 0 || y === H - 1) return tone('cloth', 1)
  const fold = y > H * .62 + noise(Math.floor(x / 2), side, 3) * 1.6
  return tone('cloth', 3 + (x === 0 ? 1 : 0) - (x === W - 1 || fold ? 1 : 0) + (n > .84 && !fold ? 1 : 0))
 },
 // Woven webbing with darker selvedges and brass eyelets along the middle.
 girth(f) {
  const {x, y, W, H, side} = f, [across, span, along] = W > H ? [y, H, x] : [x, W, y]
  if (span < 3) return tone('cloth', 3 + (across === 0 ? 1 : 0) - (side === 5 ? 1 : 0) - (along % 5 === 4 ? 1 : 0))
  if (across === 0 || across === span - 1) return tone('cloth', across && W > H || side === 5 ? 1 : 2)
  if (span % 2 && across === (span - 1) / 2 && along % 5 === 2 && along < Math.max(W, H) - 1) return tone('brass', 3)
  return tone('cloth', 3 + (cluster(f, 2) > .72 ? 1 : 0))
 },
 // Cast brass buckle around a mint stone.
 clasp(f) {
  const {x, y, W, H, side} = f, edge = border(f), small = Math.min(W, H)
  if (small < 3) return tone('brass', 2 + (side === 4 || y === 0 ? 1 : 0) - (side === 5 ? 1 : 0) + (x + y === 1 ? 1 : 0))
  if (edge === 0) return tone('brass', y === 0 || x === 0 && y < H - 1 ? 4 - (x + y > small ? 1 : 0) : 1 + (x === W - 1 ? 1 : 0))
  if (edge === 1 && small > 4) return tone('strap', y === 1 ? 0 : 1)
  return tone('mint', x + y < small ? 4 : 2)
 },
 // Preview arm, not exported
 sleeve: f => styles.coat(f),
 mitten: f => tone('black', 2 + (cluster(f) > .6 ? 1 : 0) + (f.side === 4 ? 1 : 0)),
 lamp: f => glass(f, 'lamp'),
 aurora: f => glass(f, 'glow')
}
function face({side, x, y, W, H}, near, far, top, height) {
 if (side !== 1) return tone('black', 1 + (x + y) % 2)
 const X = Math.abs(x + .5 - W / 2)
 if (X > near && X < far && y >= top && y < top + height) return tone('glow', y === top ? 3 : y === top + height - 1 ? 1 : 2)
 return tone('black', Math.min(x, y, W - 1 - x, H - 1 - y) ? (x * 3 + y * 5) % 11 === 0 ? 1 : 0 : 2)
}
function glass({side, x, y, W, H}, name) {
 if (side > 3) return tone(name, 1 + (x + y) % 2)
 const distance = Math.abs(x + .5 - W / 2) * .9 + Math.abs(y + .5 - H * .55) * .7
 return tone(name, 4.6 - distance)
}

// A machine or kart can bring paints of its own from its module.
export const addStyles = more => Object.assign(styles, more)
export {tone, noise, cluster, border, runs, solid, strands, tufts, skin, styles}
export function color(paint, f, paints) {
 const [style, argument] = paint.split(':')
 return (paints?.[style] ?? styles[style])(f, argument)
}
// The resting position of a texel, for styles that paint in model space.
function place({origin: [a, b, c], size: [w, h, d], rotation, pivot}, side, x, y) {
 const u = x + .5, v = y + .5
 const spot = [[a, b + h - v, c + d - u], [a + u, b + h - v, c], [a + w, b + h - v, c + u], [a + w - u, b + h - v, c + d], [a + u, b + h, c + d - v], [a + u, b, c + v]][side]
 if (!rotation) return spot
 return rotate(spot.map((n, i) => n - pivot[i]), radians(rotation)).map((n, i) => n + pivot[i])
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

export function paint({bones, paints}, start = 128) {
 const islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const world = (paints?.[cube.paint.split(':')[0]] ?? styles[cube.paint.split(':')[0]])?.world
  const key = cube.paint + cube.size + (world ? [cube.origin, cube.rotation, cube.pivot] : '')
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: [], ...world ? {cube} : {}})
  cube.uv = islands.get(key).uv
 }
 const tiles = [...islands.values()].sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 let width = start / 2, height = Infinity
 while (height > width) {
  width *= 2
  const widest = Math.max(...tiles.map(({size: [w, , d]}) => 2 * (w + d)))
  height = widest > width ? Infinity : pack(tiles, width)
 }
 const image = new PNG({width, height: Math.ceil(height / 16) * 16})
 for (const {paint, size, cube, uv: [u, v]} of tiles) {
  const [w, h, d] = size
  const faces = [[0, d, d, h], [d, d, w, h], [d + w, d, d, h], [2 * d + w, d, w, h], [d, 0, w, d], [d + w, 0, w, d]]
  faces.forEach(([left, top, W, H], side) => {
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hex = color(paint, {side, x, y, W, H, size, ...cube ? {at: place(cube, side, x, y)} : {}}, paints)
    if (!hex && Math.min(w, h, d)) throw Error('No color for ' + [paint, side, x, y, W, H])
    if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + top + y) * width + u + left + x))
   }
  })
 }
 return image
}

const lights = {
 glow: {alpha: 32, rest: [16, 26, 30], share: .9},
 lamp: {alpha: 48, rest: [44, 34, 32], share: .86},
 lens: {alpha: 190, rest: [28, 46, 52], share: .72},
 ice: {alpha: 214, rest: [44, 72, 84], share: .62}
}
const luminous = new Map(Object.entries(lights).flatMap(([name, light]) => ramps[name].map(hex => [hex, light])))
export const emission = new Set(Object.values(lights).map(({alpha}) => alpha))
// entity_emissive_alpha treats low nonzero alpha as stronger emission.
export function emissive(image, fade = 0) {
 const data = Buffer.from(image.data)
 for (let i = 0; i < data.length; i += 4) {
  const light = luminous.get(data.toString('hex', i, i + 3))
  if (!data[i + 3] || !light) continue
  data[i + 3] = Math.round(255 - (255 - light.alpha) * (1 - fade))
  light.rest.forEach((v, c) => { data[i + c] = Math.round(data[i + c] + (v - data[i + c]) * light.share * fade) })
 }
 return PNG.sync.write({...image, data})
}
export const dimSteps = 4, dimInterval = .2
export const dimStep = time => Math.min(dimSteps, Math.floor(time / dimInterval + 1e-6))
