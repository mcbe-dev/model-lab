import {PNG} from 'pngjs'
import {flower, emblem} from './motifs.mjs'
import {creatures} from './creatures/index.mjs'
import {machines} from './machines/index.mjs'
import {karts} from './karts/index.mjs'
import {ware} from './ware.mjs'
import {pelts, drawings} from './pelts.mjs'

const ramp = hexes => hexes.split(' ')
export const ramps = {
 marble: ramp('6c5f74 8d7f8c a99a9f c2b3b3 d6c8c2 e6d8cc f3e7da fffaf0'),
 cobalt: ramp('101a54 18246c 222e84 2a3a9c 3649b6 4a62d8'),
 petal: ramp('14225e 1c3688 2c4cc0 4468ee 6c90fc 94b4fe b4d4fe d0ecff ecfcff'),
 glow: ramp('1aa4e8 3cccf8 74ecfe a8f8ff dcfeff ffffff'),
 leaf: ramp('1c3a2e 2a5436 3f7040 5c8e4a 80ac58 a4c870'),
 vine: ramp('12306c 1d4892 2c66bc 4a8ce0'),
 flame: ramp('c8805c eeb684 fcdca8 fff2cc ffffff'),
 pool: ramp('163a78 1e4c90 2c66a8 5a9cd0'),
 maw: ramp('0a1038 121a4c 1c2660'),
 gold: ramp('5c3a1a 8a5a22 b88232 dcaa48 f2d070 fff0b0'),
 crust: ramp('7a3e1c a05a26 c27a34 dc9c48 f0c068 fce0a0')
}

const motif = (x, y, W, H, margin) => flower(W, H, margin)(x, y)
const porcelain = height => ramps.marble[height > .6 ? 7 : height > .3 ? 6 : 5]

function cluster(x, y, W, H, seed = 0) {
 const row = Math.floor((y + seed) / 2)
 const n = Math.sin((Math.floor((x + row % 2) / 2) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed)) * 43758.5453
 return n - Math.floor(n)
}
const clamp = (n, max) => Math.max(0, Math.min(max, Math.round(n)))

function stone(f, lift = 0) {
 const {x, y, W, H, side} = f
 const n = cluster(x, y, W, H, side)
 let tone = 5 + lift + (n > .78 ? 1 : n < .22 ? -1 : 0)
 if (side < 4) {
  if (y === 0) tone = 6 + lift + (n > .5 ? 1 : 0)
  else if (y === H - 1 && H > 2) tone = 3 + lift
  else if (H > 8 && y > H * .7) tone -= n > .45 ? 1 : 0
  if ((x === 0 || x === W - 1) && W > 3 && y > 0) tone -= 1
 }
 if (side === 5) tone -= 2
 if (side === 4 && (x === 0 || y === H - 1) && W > 3) tone = 7
 return ramps.marble[clamp(tone, 7)]
}
function glaze(f) {
 const {x, y, W, H, side} = f
 const n = cluster(x, y, W, H, side + 5)
 let tone = 2 + (n > .72 ? 1 : n < .25 ? -1 : 0)
 if (side < 4 && y === 0 || side === 4 && (y === H - 1 || x === 0)) tone = n > .4 ? 5 : 4
 else if (side < 4 && y === H - 1 && H > 2) tone = 0
 if (side === 5) tone = n > .5 ? 1 : 0
 return ramps.cobalt[clamp(tone, 5)]
}
const broad = ({W, H}) => W >= 7 && H >= 6
function panel(f, border) {
 const {x, y, W, H} = f
 const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
 if (edge < border) return stone(f, 1)
 const height = motif(x, y, W, H, border + 1)
 if (height) return porcelain(height)
 if (edge === border) return ramps.cobalt[0]
 return glaze({...f, side: 1, y: Math.max(1, Math.min(H - 2, y))})
}

// Court machines: gilt frames, cobalt enamel, striped porcelain blades and one moonlit window.
const edgeOf = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
function gilt(f, base = 3) {
 const {x, y, W, H, side} = f
 const n = cluster(x, y, W, H, side + 9)
 let tone = base + (n > .74 ? 1 : n < .24 ? -1 : 0)
 if (side < 4 && y === 0) tone += 1
 else if (side < 4 && y === H - 1 && H > 2) tone -= 1
 if (side === 4) tone += 1
 if (side === 5) tone -= 1
 return ramps.gold[clamp(tone, 5)]
}
const studded = f => f.W >= 4 && f.H >= 4 && (f.x === 1 || f.x === f.W - 2) && (f.y === 1 || f.y === f.H - 2)
function moonlight(f, centre = .45) {
 const {x, y, W, H} = f
 const far = Math.hypot((x + .5 - W / 2) / W * 2, (y + .5 - H * centre) / H * 2)
 const n = cluster(x, y, W, H, 4)
 return ramps.glow[clamp(5.3 - far * 4.2 + (n > .8 ? .6 : 0), 5)]
}

const styles = {
 marble: f => stone(f),
 ivory: f => stone(f, 1),
 glaze,
 maw: f => ramps.maw[clamp(cluster(f.x, f.y, f.W, f.H) * 2, 2)],
 vine: f => ramps.vine[clamp((f.side === 4 || f.y === 0 ? 3 : 1) + cluster(f.x, f.y, f.W, f.H) * 1.4 - .4, 3)],
 crest: f => broad(f) ? panel(f, f.W >= 17 && f.H >= 17 ? 2 : 1) : stone(f, 1),
 cuff(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return glaze(f)
  if (H < 5) return y === 0 ? stone(f, 1) : glaze(f)
  if (y === 1 || y === H - 1) return ramps.marble[x % 5 === 2 ? 5 : 6]
  const height = motif(x, y - 1, W, H - 1, 1)
  return height ? porcelain(height) : glaze(f)
 },
 stamp(f) {
  const {x, y, W, H, side} = f
  if (side < 4 && motif(x, y, W, H, 1)) return ramps.cobalt[y < H / 2 ? 3 : 2]
  return stone(f)
 },
 drape(f) {
  const {x, y, W, H, side} = f
  if (W < 5 || H < 5) return side < 4 ? stone(f, 1) : glaze(f)
  if (side > 3) return x % 6 === 2 || y % 6 === 2 ? ramps.marble[6] : glaze(f)
  const edge = Math.min(x, W - 1 - x)
  if (edge === 1 || y === 1 || y === H - 2 || y === 4) return ramps.marble[edge === 1 && y % 4 === 0 ? 5 : 6]
  const height = y > 5 && motif(x, y - 6, W, H - 9, 2)
  if (height) return porcelain(height)
  if (y === 2 || y === 3) return (x + y) % 4 < 2 ? ramps.cobalt[4] : ramps.cobalt[1]
  return glaze(f)
 },
 stole(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return glaze(f)
  const edge = Math.min(x, W - 1 - x)
  if (edge === 0) return ramps.marble[y % 5 === 4 ? 5 : 6]
  if (y === H - 1 || y === H - 3) return ramps.marble[6]
  for (const top of [3, 10, 16]) if (emblem[y - top]?.[x - 1] === '#') return ramps.marble[y - top < 2 ? 7 : 6]
  if (edge === 3 && [1, 8, 14].includes(y)) return ramps.cobalt[5]
  return glaze(f)
 },
 step(f) {
  const {x, y, W, side} = f
  if (side > 3) return stone(f, side === 4 ? 0 : -1)
  if (y === 0) return stone(f, 1)
  const key = (Math.abs(x + .5 - W / 2) + 2) % 8
  if (y < 3 && key < 2) return ramps.marble[y === 1 ? 7 : 5]
  return glaze(f)
 },
 banded: f => f.side > 3 || f.y % 6 < 3 ? stone(f, 1) : glaze({...f, y: f.y % 6 - 2}),
 fin(f) {
  const {x, y, W, H, side} = f
  if (W < 4 || H < 4) return stone(f, 1)
  if (Math.min(x, y, W - 1 - x, H - 1 - y) === 0) return stone(f, 1)
  return (x + y + side) % 4 === 0 ? ramps.petal[4] : glaze(f)
 },
 pane(f) {
  const {x, y, W, H} = f
  if (W === 1 || H === 1) return ramps.petal[5 + (x + y) % 2]
  if (Math.min(x, y, W - 1 - x, H - 1 - y) === 0) return ramps.petal[(x + y) % 3 ? 7 : 6]
  if (Math.floor(H / 2) === y) return ramps.petal[3]
  return ramps.petal[(Math.floor(x / 2) + y) % 2 ? 4 : cluster(x, y, W, H) > .5 ? 8 : 6]
 },
 helm(f) {
  if (f.side > 3) return stone(f)
  return Math.abs(f.x + .5 - f.W / 2) % 5 < 2 ? glaze(f) : stone(f)
 },
 visage(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return ramps.maw[(x + y) % 2]
  const eye = Math.abs(x + .5 - W / 2)
  if (eye > 1 && eye < 3 && y >= 3 && y <= 6) return ramps.glow[y === 3 ? 2 : y === 6 ? 1 : eye < 2 ? 4 : 3]
  return ramps.maw[y === 0 || y === H - 1 || x === 0 || x === W - 1 ? 2 : (x * 3 + y) % 5 === 0 ? 1 : 0]
 },
 eye(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 3 || H < 3) return glaze(f)
  const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
  if (edge === 0) return ramps.cobalt[y === 0 ? 2 : 0]
  if (x + y <= 3 && (W < 5 || x + y <= 2)) return ramps.glow[5]
  return ramps.glow[y >= H - 2 ? 1 : 3]
 },
 lamp(f) {
  if (f.side > 3) return ramps.glow[f.side === 4 ? 1 : 3 + (f.x + f.y) % 2]
  const tone = 1 + Math.floor(f.y * 4 / f.H)
  return ramps.glow[tone + (f.x === 1 ? 1 : 0)]
 },
 pearl: f => ramps.glow[f.side > 3 ? 4 + (f.x + f.y) % 2 : clamp(5 - f.y * 4 / f.H - (f.x === 0 ? 1 : 0), 5)],
 flame(f) {
  if (f.side > 3) return ramps.flame[3 + (f.x + f.y) % 2]
  const distance = Math.abs(f.x + .5 - f.W / 2) + Math.abs(f.y + .5 - f.H * .6) * .8
  return ramps.flame[clamp(4.6 - distance, 4)]
 },
 leaf(f) {
  const {x, y, W, H, side} = f
  const n = cluster(x, y, W, H)
  if (side < 4) return ramps.leaf[y === 0 && n > .3 ? 3 : 1]
  const vein = Math.abs(x + .5 - W / 2) < 1 || (x + y) % 5 === 0
  const rim = y === 0 || x === 0 || x === W - 1
  return ramps.leaf[clamp((side === 4 ? 3 : 1) + (vein ? 1 : 0) + (n > .75 ? 1 : 0) - (rim ? 1 : 0), 5)]
 },
 flute(f) {
  if (f.side > 3) return stone(f)
  const groove = f.x % 4
  const n = cluster(f.x, f.y, f.W, f.H, 3)
  const tone = [6, 5, 3, 2][groove] + (n > .8 ? 1 : n < .12 ? -1 : 0)
  return ramps.marble[clamp(tone, 7)]
 },
 muzzle(f) {
  const {x, y, W, side} = f
  if (side !== 1) return stone(f)
  const X = Math.abs(x + .5 - W / 2)
  if (X < 4 && y > 0 && !(X < 2 && y > 2)) return glaze({...f, y: 2})
  return stone(f)
 },
 paver: f => f.y === 0 || f.side === 4 && f.x === 0 ? ramps.marble[3] : stone({...f, x: f.x + 20, W: f.W + 40}, -1),
 pool(f) {
  const n = cluster(f.x + Math.floor(f.y / 3) * 3, f.y * 2, f.W, f.H)
  return f.side === 4 ? ramps.pool[n > .9 ? 3 : n > .6 ? 2 : n > .25 ? 1 : 0] : ramps.pool[f.side === 5 && n > .5 ? 1 : 0]
 },
 scroll(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return stone(f, 1)
  const X = side === 0 ? W - 1 - x : x
  return spiral.has(X + ',' + y) ? stone({...f, y: 2}, 1) : glaze({...f, y: 2, side: 1})
 },
 brass: f => gilt(f),
 cloison(f) {
  if (f.W < 4 || f.H < 4) return gilt(f, 2)
  if (edgeOf(f) === 0) return studded(f) ? ramps.gold[5] : gilt(f, 3)
  if (studded(f)) return ramps.gold[4]
  return glaze({...f, side: 1, y: Math.max(1, Math.min(f.H - 2, f.y))})
 },
 blade(f) {
  const along = f.W >= f.H ? f.x : f.y
  if (f.W === 1 || f.H === 1) return ramps.marble[6 + (f.x + f.y) % 2]
  if (along % 6 === 2 || along % 6 === 3) return ramps.cobalt[along % 2 ? 1 : 3]
  return stone(f, 1)
 },
 window(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return gilt(f, 2)
  const edge = edgeOf(f)
  if (edge === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? ramps.gold[5] : gilt(f, 3)
  if (edge === 1) return ramps.cobalt[(x + y) % 2]
  return moonlight(f)
 },
 louver(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 4 || H < 4) return gilt(f, 2)
  if (edgeOf(f) === 0) return gilt(f, 3)
  return y % 2 ? ramps.glow[y > H / 2 ? 1 : 2] : ramps.cobalt[1 + x % 2]
 },
 mist: f => ramps.petal[clamp(6 + cluster(f.x, f.y, f.W, f.H, f.side) * 3, 8)]
}

// Seamless building surfaces: every pattern repeats within one 16 px face.
const tiles = [`
...2...
..242..
.1.4.1.
224.422
.1.4.1.
..242..
...2...`, `
1.....1
...2...
..2.2..
.2.4.2.
..2.2..
...2...
1.....1`].map(t => t.trim().split('\n'))
function tile({x, y, W, H, side}) {
 const tx = x % 8, ty = y % 8
 if (tx === 7 || ty === 7) return ramps.marble[tx === 7 && ty === 7 ? 2 : 3]
 const mark = tiles[(Math.floor(x / 8) + Math.floor(y / 8)) % 2][ty][tx]
 if (mark !== '.') return ramps.cobalt[Number(mark)]
 const n = cluster(x, y, W, H, side + 9)
 return ramps.marble[n > .8 ? 6 : tx + ty < 2 ? 7 : n < .2 ? 5 : 7]
}
// Two staggered courses of 7 px flagstones with 1 px joints.
function paving({x, y, W, H, side}) {
 const course = y < 8 ? 0 : 1, top = course * 8, row = y - top
 const joint = course ? 1 : 5
 const along = (x - joint - 1 + 16) % 8
 if (row === 7 || along === 7) return ramps.marble[row === 7 && along === 7 ? 1 : 2]
 const stone = course * 2 + Math.floor(((x - joint - 1 + 16) % 16) / 8)
 const n = cluster(x, y, W, H, side * 3 + stone)
 let tone = [5, 6, 6, 5][stone] + (n > .82 ? 1 : n < .16 ? -1 : 0)
 if (row === 0 || along === 0) tone += 1
 if (row === 6 || along === 6) tone -= 1
 return ramps.marble[clamp(tone, 7)]
}
function barrel({x, y, W, H, side}) {
 const n = cluster(x, y, W, H, side + 2)
 if (side === 4) return ramps.cobalt[y % 4 === 3 ? 1 : x === 1 ? (n > .3 ? 5 : 4) : x === 0 ? 3 : 2]
 if (side === 0 || side === 2) {
  const seam = (side === 2 ? x : W - 1 - x) % 4 === 3
  return ramps.cobalt[seam ? 0 : [4, 2, 1][Math.min(y, 2)] - (n > .85 ? 1 : 0)]
 }
 return ramps.cobalt[side === 5 ? (n > .5 ? 1 : 0) : 2]
}
function trough(f) {
 const {x, y, W, H, side} = f
 if (side === 5) return stone(f, -1)
 if (side === 4) return ramps.cobalt[y % 4 === 3 ? 0 : x % 4 === 3 ? 2 : 1]
 if (y < 2) return ramps.cobalt[y === 0 ? 3 : 1]
 return x % 4 === 3 ? ramps.marble[3] : stone({...f, side: 4, y: y - 2, H: H - 2, W: 2}, 0)
}
function cap({x, y, W, H, side}) {
 if ((side === 1 || side === 3) && x === 1 && y === 1) return ramps.cobalt[4]
 if (side === 1 || side === 3) return ramps.marble[(x + y) % 2 ? 7 : 6]
 return ramps.marble[side === 5 ? 4 : 6]
}
Object.assign(styles, {tile, paving, barrel, trough, cap})

// Block faces after STYLE.md: a light frame, a dark inner line and an emblem with a
// one-texel drop shadow to the lower right. The glaze field keeps its clustered texture
// and only leans one step lighter above a diagonal.
function frieze(f) {
 const {x, y, W, H} = f
 const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
 if (edge === 0) return stone(f, 1)
 if (edge === 1) return ramps.cobalt[0]
 const height = motif(x, y, W, H, 2)
 if (height) return porcelain(height)
 if (motif(x - 1, y - 1, W, H, 2)) return ramps.cobalt[0]
 const n = cluster(x, y, W, H, 6)
 return ramps.cobalt[clamp((x + y < W - 1 ? 3 : 2) + (n > .72 ? 1 : n < .25 ? -1 : 0), 4)]
}
Object.assign(styles, {frieze})

// Held items: gold fittings, baked crust, tea and a glaze-loaded brush.
Object.assign(styles, {
 gold(f) {
  const {x, y, W, H, side} = f
  const n = cluster(x, y, W, H, side + 11)
  if (side === 4) return ramps.gold[x === 0 || y === H - 1 ? 5 : n > .6 ? 4 : 3]
  if (side === 5) return ramps.gold[n > .5 ? 1 : 0]
  let tone = 2 + (n > .75 ? 1 : n < .2 ? -1 : 0)
  if (y === 0 && H > 1) tone = 4
  else if (y === H - 1 && H > 2) tone = 1
  if (x === 0 && W > 2 && y > 0) tone += 1
  return ramps.gold[clamp(tone, 5)]
 },
 crust(f) {
  const {x, y, W, H, side} = f
  const n = cluster(x, y, W, H, side + 13)
  if (side === 5) return ramps.crust[n > .5 ? 1 : 0]
  if (side === 4) {
   const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
   if (W < 7 || H < 7) return ramps.crust[edge === 0 ? 4 : n > .6 ? 3 : 2]
   if (edge === 0) return ramps.crust[x === 0 || y === H - 1 ? 5 : 4]
   if (edge === 1) return ramps.crust[1]
   const height = motif(x, y, W, H, 1)
   if (height) return ramps.crust[height > .55 ? 5 : 4]
   return ramps.crust[n > .7 ? 3 : 2]
  }
  if (y === 0) return ramps.crust[n > .4 ? 5 : 4]
  if (y === H - 1 && H > 2) return ramps.crust[1]
  return ramps.crust[(x + (side % 2)) % 3 === 2 ? 2 : n > .8 ? 4 : 3]
 },
 tea(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return ramps.pool[side === 5 ? (x + y) % 3 ? 0 : 1 : 1 + (x + y) % 2]
  const r = Math.hypot(x + .5 - W / 2, y + .5 - H / 2)
  if (r < 1.2) return ramps.glow[4]
  if (Math.abs(r - 2.2) < .5) return ramps.glow[3]
  return ramps.glow[cluster(x, y, W, H, 17) > .6 ? 2 : 1]
 },
 nacre(f) {
  const {x, y, W, H, side} = f
  const n = cluster(x, y, W, H, side + 19)
  if (side === 4) return x + y < 3 ? ramps.marble[7] : ramps.petal[n > .5 ? 8 : 7]
  if (side === 5) return ramps.petal[4 + (n > .5 ? 1 : 0)]
  const lit = 1 - (y + .5) / H - (side === 0 || side === 3 ? .25 : 0)
  if (lit > .7 && x === 1 && W > 3) return ramps.marble[7]
  return ramps.petal[clamp(4.4 + lit * 4.2 + (n > .8 ? .6 : 0), 8)]
 },
 bristle(f, tier) {
  const {x, y, H, side} = f
  const t = Number(tier)
  const check = (f.x + y) % 2
  if (side === 5) return t ? ramps.cobalt[1 + check] : ramps.marble[5 + check]
  if (side === 4) return t === 2 ? ramps.cobalt[4 + check] : ramps.marble[6 + check]
  const streak = (x + side) % 2
  if (t === 0) return ramps.marble[y === H - 1 ? 4 : streak ? 6 : 7]
  if (t === 1) return y < H / 2 ? ramps.cobalt[streak ? 3 : 4] : ramps.marble[streak ? 5 : 6]
  return ramps.cobalt[y === 0 ? 5 : streak ? 2 : 3]
 }
})

// Feather and wing planes: petal ramp from a dark root to a pale rim around one glowing eye.
Object.assign(styles, {
 plume(f) {
  const {x, y, W, H, side} = f
  const n = cluster(x, y, W, H, side + 23)
  if (W < 4 || H < 4) return ramps.petal[clamp(4 + (x + y) % 2 + (n > .7 ? 1 : 0), 8)]
  const under = side === 5 || side === 3
  const [cx, cy] = side < 4 ? [W / 2, H * .28] : [W * .58, H * .5]
  const r = Math.hypot((x + .5 - cx) / Math.max(1, W / 6), (y + .5 - cy) / Math.max(1, H / 8))
  if (!under && r < 1) return ramps.glow[r < .5 ? 4 : 2]
  if (!under && r < 1.7) return ramps.cobalt[r < 1.35 ? 1 : 3]
  const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
  if (edge === 0) return ramps.petal[under ? 5 : 7]
  const reach = side < 4 ? 1 - y / H : 1 - Math.abs(y + .5 - H / 2) / H
  return ramps.petal[clamp((under ? 2 : 3) + reach * 3 + (n > .75 ? 1 : n < .2 ? -1 : 0), 8)]
 }
})

// Creature materials to match the machines: gilt-framed enamel, poured glaze, scales,
// feathers, curls and cut cloth. `flow` measures a texel from the front edge of the box,
// so scales and feathers always overlap towards the tail.
const flow = ({x, y, W, H, side}) => side === 0 ? [W - 1 - x, y] : side === 2 ? [x, y] : side === 4 ? [H - 1 - y, x] : [y, x]
const hash = (a, b = 0, c = 0) => {
 const n = Math.sin(a * 12.9 + b * 78.2 + c * 37.7) * 43758.5453
 return n - Math.floor(n)
}
const shades = {marble: [ramps.marble, 4, 7], cobalt: [ramps.cobalt, 1, 5], petal: [ramps.petal, 2, 7]}
function shade(name, step, dark = 0) {
 const [ramp, base, top] = shades[name] ?? shades.marble
 return ramp[Math.max(0, Math.min(top, base + step - dark))]
}
const spirals = [`
.####.
#....#
#.##.#
#.#..#
#..##.
.#....`, `
.###.
#...#
#.#.#
#.##.
.#...`, `
.##.
#..#
#.#.
.#..`].map(art => art.trim().split('\n'))
Object.assign(styles, {
 // An enamel panel in a gilt frame, with a raised porcelain emblem on broad faces.
 inlay(f) {
  if (!broad(f)) return styles.cloison(f)
  const {x, y, W, H} = f, edge = edgeOf(f)
  if (edge === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? ramps.gold[5] : gilt(f, 3)
  if (edge === 1) return ramps.cobalt[0]
  const height = motif(x, y, W, H, 2)
  if (height) return porcelain(height)
  if (motif(x - 1, y - 1, W, H, 2)) return ramps.cobalt[0]
  const n = cluster(x, y, W, H, 6)
  return ramps.cobalt[clamp((x + y < (W + H) / 2 - 1 ? 3 : 2) + (n > .72 ? 1 : n < .25 ? -1 : 0), 4)]
 },
 // An enamel band between two gilt rims, studded every four texels.
 collar(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return gilt(f, 3)
  if (y === 0 || y === H - 1 && H > 2) return gilt(f, y ? 2 : 3)
  if (H > 2 && y === Math.floor(H / 2) && (x + 2) % 4 === 0 && x < W - 1) return ramps.gold[4]
  return glaze({...f, y: Math.max(1, Math.min(H - 2, y)), side: 1})
 },
 // Cobalt glaze poured over marble: it covers the top and runs down the sides in drips.
 drip(f, amount = 45) {
  const {x, y, W, H, side} = f
  if (side === 4) return glaze(f)
  if (side === 5) return stone(f)
  const run = Math.floor(x / 2), long = hash(run, side, W + H)
  const end = Math.max(1, Math.round(H * amount / 100 + (long - .5) * Math.min(6, H * .55)))
  if (y >= end) return stone(y === end ? {...f, x: 1, y: H - 1, H: 9} : f)
  if (y === 0) return ramps.cobalt[hash(x, side) > .5 ? 5 : 4]
  if (y === end - 1) return ramps.cobalt[x % 2 ? 1 : 4]
  return glaze({...f, H: H + 9})
 },
 // Rounded scales, four texels wide and long: a lit root and a dark edge towards the tail.
 scale(f, tone = 'marble', line = tone) {
  const [along, across] = flow(f), row = Math.floor(along / 4), r = along % 4
  const at = across + row % 2 * 2, c = at % 4, under = f.side === 5 ? 1 : 0
  const rim = r === 3 ? c === 1 || c === 2 : r === 2 && (c === 0 || c === 3)
  if (rim) return shade(line, line === tone ? -1 : 1, under)
  const n = hash(row, Math.floor(at / 4), f.side)
  return shade(tone, (r === 0 || r === 3 ? 1 : 2) + (n > .82 ? 1 : n < .14 ? -1 : 0), under)
 },
 // Body feathers in staggered rows, each with a rounded rim painted in the `tip` ramp.
 covert(f, tone = 'marble', tip = tone) {
  const [along, across] = flow(f), row = Math.floor(along / 4), r = along % 4
  const at = across + row % 2 * 2 + 20, c = at % 5, n = hash(row, Math.floor(at / 5), f.side), under = f.side === 5 ? 1 : 0
  if (r === 3 && (c === 0 || c === 4)) return shade(tone, -1, under)
  if (r === 3 || r === 2 && (c === 0 || c === 4)) return tip === tone ? shade(tone, 3, under) : shade(tip, c === 2 ? 2 : 1, under)
  return shade(tone, (r === 0 ? 0 : c === 2 ? 1 : 2) + (n > .8 ? 1 : 0), under)
 },
 // Long flight feathers laid side by side, three texels each, dipped in glaze at the tips.
 quill(f, tone = 'marble', tip = 'cobalt', dip = 35) {
  const [along, across] = flow(f), length = f.side === 0 || f.side === 2 ? f.W : f.H
  const c = across % 3, feather = Math.floor(across / 3), n = hash(along >> 1, feather, f.side)
  const edge = length * (1 - dip / 100) + feather % 2 * 2 - 1
  return shade(along > edge ? tip : tone, [2, 1, -1][c] + (n > .8 && c < 2 ? 1 : 0), f.side === 5 ? 1 : 0)
 },
 // Plates across the underside of a throat, belly or snail foot.
 plates(f, tone = 'marble') {
  const [along] = flow(f)
  const n = cluster(f.x, f.y, f.W, f.H, f.side)
  return shade(tone, [2, 1, -1][along % 3] + (n > .8 ? 1 : 0))
 },
 // One carved curl per face, for manes and brows.
 curl(f, tone = 'cobalt', line = 'marble') {
  const {x, y, W, H, side} = f, art = spirals.find(a => a.length <= Math.min(W, H))
  if (!art) return shade(tone, y === 0 ? 3 : 1)
  const X = side % 2 ? x : W - 1 - x, left = Math.floor((W - art[0].length) / 2), top = Math.floor((H - art.length) / 2)
  const cell = (a, b) => art[b - top]?.[a - left] === '#'
  if (cell(X, y)) return shade(line, y - top < art.length / 2 ? 3 : 2)
  return shade(tone, cell(X, y - 1) ? -1 : y === 0 ? 2 : 1)
 }
})
// Cut cloth, fur and feather planes. Only zero-width boxes may leave texels clear.
export const cutouts = new Set(['sash', 'tuft', 'pinion'])
Object.assign(styles, {
 // Fur that hangs from the top edge in uneven points.
 tuft({side, x, y, W, H}, tone = 'marble') {
  if (side !== 0 && side !== 2) return
  const at = side === 2 ? x : W - 1 - x, lock = Math.floor(at / 3), c = at % 3
  const end = H - Math.round(hash(lock, W, H) * H * .35) - (c === 1 ? 0 : 1 + (hash(lock, 7) > .5 ? 1 : 0))
  if (y >= end) return
  return shade(tone, [1, 2, 0][c] + (y < 1 ? 1 : y > end - 3 ? -1 : 0))
 },
 // A fan of flight feathers from the front edge back, each a little shorter than the last.
 pinion({side, x, y, W, H}, tone = 'marble', tip = 'cobalt') {
  if (side !== 0 && side !== 2) return
  const along = side === 2 ? x : W - 1 - x, feather = Math.floor(y / 3), c = y % 3
  const end = W - feather * Math.max(1, Math.round(W * .3 / Math.max(1, H / 3))) - (c === 1 ? 0 : 1)
  if (along >= end) return
  return shade(along > end - Math.max(3, W * .35) ? tip : tone, [2, 1, -1][c])
 }
})

function traceSpiral() {
 const corners = [[0, 0], [16, 0], [16, 16], [0, 16], [0, 4], [12, 4], [12, 12], [4, 12], [4, 8], [8, 8]]
 const cells = new Set()
 corners.slice(1).forEach(([x1, y1], i) => {
  const [x0, y0] = corners[i]
  for (let x = Math.min(x0, x1); x <= Math.max(x0, x1) + 1; x++)
   for (let y = Math.min(y0, y1); y <= Math.max(y0, y1) + 1; y++) cells.add(x + ',' + y)
 })
 return cells
}
const spiral = traceSpiral()

function petalColor(f, tone, from, to) {
 const {x, y, W, H, side} = f
 const along = side > 3 ? (side === 4 ? 1 : 0) : 1 - (y + .5) / H
 const reach = from + along * (to - from)
 const rim = W > 2 && (x === 0 || x === W - 1) ? .9 : 0
 return ramps.petal[clamp(tone + reach * 4.6 - rim + (cluster(x, y, W, H) > .8 ? .7 : 0), 8)]
}
const sashes = {
 1: [[0, 4], [14, 14], [30, 9], [44, 15], [55, 21]],
 '-1': [[0, 16], [14, 8], [30, 4], [43, 10], [55, 7]]
}
function sashHeight(curve, at) {
 const next = Math.max(1, curve.findIndex(([x]) => x >= at))
 const [[x0, y0], [x1, y1]] = [curve[next - 1], curve[next]]
 return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * (at - x0) / (x1 - x0))) / 2
}
function sashColor({side, x, y, W, H}, curve, segment) {
 if (side !== 0 && side !== 2) return
 const along = segment * W + (side === 2 ? x : W - 1 - x) + .5
 const slope = sashHeight(curve, Math.min(55, along + .5)) - sashHeight(curve, along - .5)
 const half = (3 - along / 40) * Math.hypot(1, slope)
 const level = (H - y - .5 - sashHeight(curve, along)) / half
 if (Math.abs(level) > 1) return
 if (along > 51) return ramps.marble[level > 0 ? 7 : 5]
 if (level > .5) return ramps.petal[6]
 if (level < -.5) return ramps.cobalt[1]
 return Math.floor(along / 4) % 2 ? ramps.petal[4] : ramps.cobalt[4]
}

export function color(paint, face) {
 const [style, a, b, c] = paint.split(':')
 if (style === 'petal') return petalColor(face, Number(a), Number(b) / 100, Number(c) / 100)
 if (style === 'sash') return sashColor(face, sashes[a], Number(b))
 return styles[style](face, a, b, c)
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

export function paint({bones}) {
 const islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const key = cube.paint + cube.size
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: []})
  cube.uv = islands.get(key).uv
 }
 const tiles = [...islands.values()].sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 let width = 64, height = Infinity
 while (height > width) {
  width *= 2
  const widest = Math.max(...tiles.map(({size: [w, , d]}) => 2 * (w + d)))
  height = widest > width ? Infinity : pack(tiles, width)
 }
 const image = new PNG({width, height: Math.ceil(height / 16) * 16})
 for (const {paint, size: [w, h, d], uv: [u, v]} of tiles) {
  const faces = [[0, d, d, h], [d, d, w, h], [d + w, d, d, h], [2 * d + w, d, w, h], [d, 0, w, d], [d + w, 0, w, d]]
  faces.forEach(([left, top, W, H], side) => {
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hex = color(paint, {side, x, y, W, H})
    if (!hex && !cutouts.has(paint.split(':')[0])) throw Error('No color for ' + [paint, side, x, y, W, H])
    if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + top + y) * width + u + left + x))
   }
  })
 }
 return image
}

const luminous = new Map([
 ...ramps.glow.map(hex => [hex, 32]),
 ...ramps.petal.slice(5).map((hex, i) => [hex, 150 - i * 30])
])
const accents = new Set([...ramps.glow, ...ramps.petal]), ember = [18, 24, 54]
export const emission = new Set(luminous.values())
// entity_emissive_alpha treats low nonzero alpha as stronger emission.
export function emissive(image, fade = 0) {
 const data = Buffer.from(image.data)
 for (let i = 0; i < data.length; i += 4) {
  const hex = data.toString('hex', i, i + 3), alpha = luminous.get(hex) ?? 255
  if (!data[i + 3] || !accents.has(hex)) continue
  data[i + 3] = Math.round(255 - (255 - alpha) * (1 - fade))
  ember.forEach((v, c) => { data[i + c] = Math.round(data[i + c] + (v - data[i + c]) * .86 * fade) })
 }
 return PNG.sync.write({...image, data})
}
export const dimSteps = 4, dimInterval = .2
export const dimStep = time => Math.min(dimSteps, Math.floor(time / dimInterval + 1e-6))

// Kart racers: inked tyres with a cobalt tread and moonfire jets that burn from a white core.
Object.assign(styles, {
 tyre(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return ramps.maw[(x + 2 * y) % 5 ? 1 : 2]
  const along = W >= H ? x : y
  if (along % 3 === 1) return ramps.cobalt[y === 0 || x === 0 ? 2 : 1]
  return ramps.maw[cluster(x, y, W, H, side) > .7 ? 2 : 0]
 },
 // One petal pair of a wheel rosette: porcelain with a cobalt vein towards the hub.
 rim(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return stone(f, 1)
  const reach = Math.abs(y + .5 - H / 2) / H
  return W > 2 && x === (W - 1) / 2 && reach < .3 ? ramps.cobalt[3] : ramps.marble[reach > .36 ? 7 : x ? 6 : 5]
 },
 jet(f) {
  const {x, y, W, H, side} = f
  const core = Math.abs(x + .5 - W / 2) / Math.max(1, W / 2)
  const n = cluster(x, y, W, H, side + 7)
  if (side > 3) return ramps.glow[clamp(5 - core * 3 - n, 5)]
  return ramps.glow[clamp(5.4 - core * 2.6 - y * 2.4 / Math.max(1, H) - (n > .7 ? 1 : 0), 5)]
 }
})

// A creature, machine or kart module can bring its own materials. Its `paints` export takes these
// tools and returns painters by name; start each name with the member's own word, such as `koi_`.
const tools = {ramps, styles, cutouts, clamp, cluster, hash, flow, shade, edgeOf, broad, motif, porcelain, stone, glaze, gilt, moonlight}
Object.assign(styles, pelts(tools), ware(tools))
tools.drawing = drawings(tools)
for (const {paints} of [...creatures, ...machines, ...karts]) if (paints) Object.assign(styles, paints(tools))
