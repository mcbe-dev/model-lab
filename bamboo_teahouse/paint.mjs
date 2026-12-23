import {PNG} from 'pngjs'
import {blossom} from './motifs.mjs'
import {ramps, cluster, clamp, rim, grain, shade, solid, gold, scarlet, linen, cream, fur, jade, hide, bamboo, hash} from './pigments.mjs'

function slats(name, base, gap) {
 return f => {
  const along = f.side > 3 ? f.x : f.x
  return along % gap === gap - 1 ? ramps[name][clamp(base - 1 + cluster(f.x, f.y, f.W, f.H) - .5, 6)] : shade(name, base, f, {grain: .3})
 }
}
function planks(f) {
 const seam = f.side < 4 ? f.y % 5 === 4 : f.x % 5 === 4
 return seam ? ramps.wood[1 + (f.x + f.y) % 2] : shade('wood', 3, f, {grain: .3})
}

// Block planks: four-texel boards with a lit upper edge, a dark seam, long grain runs and a few 1x2 nicks.
function boards(f) {
 const {x, y, side} = f
 const row = Math.floor(y / 4), v = y % 4
 if (v === 3) return ramps.wood[(x + row * 3) % 7 === 0 ? 2 : 1]
 if (v === 0) return grain('wood', 4, f, .26, 2, row)
 if ((x * 7 + row * 5 + side) % 13 === 0) return ramps.wood[2]
 return grain('wood', 3, {...f, x: x + row * 5}, .3, 2, row)
}

const styles = {
 gold, scarlet, linen, cream, fur, jade, hide, robe: solid('jade', 2, {lift: .4}), silk: solid('linen', 4, {grain: .3}),
 iron: solid('iron', 2), paw: solid('ink', 3), toe: solid('ink', 4), nose: solid('ink', 1), bark: solid('hide', 1),
 dough: cream, bao: solid('dough', 5, {grain: .3}), ivory: solid('dough', 4, {lift: .4}), crust: solid('dough', 2), noodle: solid('gold', 4, {grain: .3}),
 carrot: solid('orange', 2, {grain: .3}), yolk: solid('orange', 3), beak: solid('orange', 2), scallion: solid('stalk', 4, {grain: .28}), 
 porcelain: solid('linen', 4), eggwhite: solid('linen', 5, {grain: .34}), tongue: solid('pink', 1), mane: solid('hide', 1),
 turtle: solid('turtle', 3, {grain: .28}), belly: solid('gold', 3, {grain: .3}), leather: solid('hide', 1), broth: solid('gold', 2),
 seam: solid('bamboo', 1), shank: solid('hide', 1), chopstick: solid('bamboo', 5), cane: solid('bamboo', 4, {grain: .3}),
 bead: f => f.x === f.W - 1 && f.y === 0 ? ramps.ink[4] : ramps.ink[(f.x + f.y) % 3 ? 0 : 1],
 ribbon(f) {
  if (f.W < 5 && f.H < 5) return shade('jade', 3, f)
  return f.H > 6 && f.y === f.H - 1 && f.x % 2 ? undefined : shade('jade', 3, f, {grain: .34})
 },
 fringe: f => f.y > f.H - 3 && f.x % 2 ? undefined : ramps.scarlet[f.x % 2 ? 2 : 4],
 steamer(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return styles.weave(f)
  if (H < 3) return shade('bamboo', 5, f)
  if (y === 0) return ramps.bamboo[6]
  if (y === 1 || y === H - 1) return ramps.bamboo[y === 1 ? 5 : 2]
  if (W > 4 && Math.abs(x + .5 - W / 2) < 2 && y === H >> 1) return ramps.bamboo[0]
  return x % 4 === 3 ? ramps.bamboo[3] : shade('bamboo', 4, {...f, H: 99}, {grain: .3})
 },
 weave(f) {
  const tile = (Math.floor(f.x / 2) + Math.floor(f.y / 2)) % 2
  return ramps.bamboo[clamp((tile ? 5 : 3) + (cluster(f.x, f.y, f.W, f.H) > .7 ? 1 : 0), 6)]
 },
 dozing: f => f.side < 4 && f.y === 1 ? ramps.hide[1 + f.x % 2] : shade('dough', 4, f),
 eye(f) {
  return ramps.glow[f.x === 0 && f.y < 2 ? 3 : f.y >= f.H - 1 ? 0 : f.y < 2 ? 2 : 1]
 },
 ember(f) {
  return ramps.ember[f.x === 0 && f.y < 2 ? 3 : f.y >= f.H - 1 ? 0 : f.y < 2 ? 2 : 1]
 },
 stalk: f => f.side < 4 && f.x % 4 === 3 ? ramps.stalk[1 + f.y % 5 % 2] : shade('stalk', 2, {...f, H: 99}, {grain: .3}),
 lantern(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || H < 5) return ramps.lamp[(x + y) % 3 ? 0 : 1]
  if (x === 0 || x === W - 1) return ramps.lamp[y % 3 ? 0 : 1]
  if (blossom(x, y, W, H)) return ramps.lamp[Math.abs(y - 4) < 2 ? 6 : 5]
  return ramps.lamp[clamp(3.4 - Math.hypot(x + .5 - W / 2, y + .5 - H / 2) * .5, 3)]
 },
 // Door curtain: a gold hem, long vertical folds, a shadow under the rod and the blossom with a drop shadow.
 banner(f) {
  const {x, y, W, H} = f
  if (y === H - 1) return ramps.gold[x % 4 === 3 ? 2 : 3]
  if (blossom(x, y, W, H, 6)) return ramps.gold[y < 6 ? 4 : 3]
  if (blossom(x - 1, y - 1, W, H, 6)) return ramps.scarlet[1]
  if (y === 0) return ramps.scarlet[1]
  const fold = x % 5
  return grain('scarlet', fold === 4 ? 2 : fold === 0 ? 4 : 3, f, .2)
 },
 collar: f => f.side < 4 && f.y === 1 && f.x % 3 === 1 ? ramps.gold[4] : scarlet(f),
 pot(f) {
  const {x, y, W, side} = f
  if (side === 4) return rim(f) === 0 ? ramps.linen[4] : ramps.linen[5]
  if (side === 5) return ramps.linen[(x + y) % 3 ? 2 : 1]
  if (y === 1 || y === 2) return Math.abs(x + .5 - W / 2) < 1 ? ramps.jade[y === 1 ? 4 : 3] : y === 2 ? ramps.jade[2] : linen(f)
  return shade('linen', 4, f, {grain: .16})
 },
 plank: boards,
 door(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return boards(f)
  const edge = rim(f)
  if (edge === 0) return grain('wood', 1, f, .2)
  if (edge === 1) return grain('wood', x === 1 || y === 1 ? 4 : 3, f, .22)
  if (blossom(x, y, W, H, 6)) return ramps.gold[y < 6 ? 4 : 3]
  if (blossom(x - 1, y - 1, W, H, 6) || edge === 2 && (x === 2 || y === 2)) return ramps.scarlet[1]
  return grain('scarlet', x + y < W ? 4 : 3, f, .2, 3)
 },
 tile(f) {
  const {x, y, side} = f
  const seam = side < 4 ? y % 8 === 7 || x === (y < 8 ? 15 : 7) : y % 8 === 7 || x === (y < 8 ? 15 : 7)
  if (seam) return ramps.slate[0]
  const left = x === (y < 8 ? 0 : 8)
  if (y % 8 === 0 || left) return grain('slate', 4, f, .24)
  return tone('slate', 3, wrapNoise(Math.floor(x / 2), Math.floor(y / 2) + (x >> 2), side), .26)
 }
}
// Seamless noise for full-cube blocks: it depends only on the texel position modulo the block.
function wrapNoise(x, y, seed = 0) {
 const n = Math.sin(((x % 16) + 16) % 16 * 12.9898 + (((y % 16) + 16) % 16) * 78.233 + seed * 37.719) * 43758.5453
 return n - Math.floor(n)
}
const tone = (name, base, n, spread = .2) => ramps[name][clamp(base + (n > 1 - spread ? 1 : n < spread ? -1 : 0), ramps[name].length - 1)]
Object.assign(styles, {
 // Upright canes, four texels each, with staggered nodes so stacked blocks read as one wall.
 slats(f) {
  const {x, y, side} = f
  if (side > 3) {
   const u = x % 4, v = y % 4, edge = u === 0 || u === 3 || v === 0 || v === 3
   const corner = (u === 0 || u === 3) && (v === 0 || v === 3)
   if (corner) return ramps.wood[1]
   if (edge) return ramps.bamboo[u === 0 || v === 0 ? 5 : 3]
   return u === 1 && v === 1 ? ramps.wood[2] : ramps.wood[1]
  }
  const column = Math.floor(x / 4) + side * 4, u = x % 4, node = (column * 7 + 3) % 16
  if (u === 3) return ramps.wood[2 + (wrapNoise(x, Math.floor(y / 3), side) > .7 ? 1 : 0)]
  if (y === node) return ramps.bamboo[2]
  if (y === (node + 1) % 16) return ramps.bamboo[u === 2 ? 5 : 6]
  if (u === 0) return ramps.bamboo[5]
  return tone('bamboo', u === 2 ? 3 : 4, wrapNoise(x, Math.floor(y / 4) + column, side), .16)
 },
 // The slats wall as a full block: its ends show the cut canes, each a pale ring around a hollow, packed in brown shadow.
 canewall(f) {
  const {x, y, side} = f
  if (side < 4) return styles.slats(f)
  const u = x % 4, v = y % 4, n = wrapNoise(x >> 2, y >> 2, 9), dim = side === 5 ? 1 : 0
  if (u === 3 || v === 3) return ramps.wood[u === v ? 1 : 2]
  if (u === 1 && v === 1) return ramps.wood[n > .7 ? 5 : 2]
  if (u !== 1 && v !== 1) return ramps.bamboo[4 - dim]
  return ramps.bamboo[(u && v || n < .35 ? 5 : 6) - dim]
 },
 // Rows of barrel tiles: each course ends in a lit lip over a dark shadow line.
 rooftile(f) {
  const {x, y, side} = f
  const column = Math.floor(x / 4), u = x % 4, v = y % 8
  const n = wrapNoise(column, Math.floor(y / 8), side)
  if (v === 7) return ramps.ink[u === 0 ? 0 : 1]
  if (v === 0) return ramps.ink[u === 0 ? 2 : u === 2 ? 5 : 4]
  if (u === 0) return ramps.ink[1]
  if (u === 2) return ramps.ink[v < 4 ? 4 : 3 + (n > .6 ? 1 : 0)]
  return ramps.ink[u === 1 ? 3 : 2 + (v > 4 && n < .3 ? -1 : 0)]
 },
 // Shoji lattice in a three by three grid with the house blossom in the middle pane.
 paper(f) {
  const {x, y, W, H, side} = f
  if (side !== 1 && side !== 3) return ramps.bamboo[(x + y) % 3 ? 3 : 2]
  const bar = x % 4 === 3 && x < W - 1, rail = y % 4 === 3 && y < H - 1
  if (bar || rail) return ramps.bamboo[bar && rail ? 4 : 3]
  if (blossom(x - 4, y - 4, 3, 3, 3) && x > 3 && x < 7 && y > 3 && y < 7) return ramps.scarlet[3]
  if (y % 4 === 0 && y > 0) return grain('linen', 3, f, .18)
  return grain('linen', x % 4 === 0 && y % 4 === 1 ? 5 : 4, f, .2)
 },
 tin(f) {
  const {y, H, side} = f
  if (side === 4) return rim(f) === 0 ? ramps.gold[3] : ramps.scarlet[(f.x + y) % 3 ? 3 : 4]
  if (side === 5) return ramps.scarlet[(f.x + y) % 3 ? 1 : 0]
  if (y === 0) return ramps.gold[4]
  if (y === H - 1) return ramps.gold[2]
  if (y === 1 && H > 3) return ramps.gold[3]
  return shade('scarlet', 3, {...f, H: 99}, {grain: .3})
 },
 // Pressed tea cakes in paper wrappers with a red maker's print.
 teacake(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return Math.abs(x + .5 - W / 2) < 1 && Math.abs(y + .5 - H / 2) < 1.5 ? ramps.scarlet[y % 2 ? 3 : 4] : ramps.dough[(x + y) % 3 ? 4 : 3]
  if (side === 5) return ramps.hide[(x + y) % 3 ? 2 : 1]
  return ramps.dough[y === 0 ? 4 : (x + side) % 3 ? 3 : 2]
 },
 brazier(f) {
  const {x, y, H, side} = f
  if (side > 3) return rim(f) === 0 ? ramps.iron[2] : grain('iron', 1, f, .24)
  if (y === 0) return ramps.iron[4]
  const vent = y >= 2 && y <= H - 3 && (x === 2 || x === 3)
  if (vent) return ramps.lamp[y === 2 ? 4 : 3]
  if (y === H - 1) return grain('iron', 0, f, .24)
  if (x === 0 && y < 3) return ramps.iron[4]
  return grain('iron', y === 1 ? 3 : 2, f, .26)
 },
 coals(f) {
  const {x, y, side} = f
  if (side === 5) return ramps.iron[(f.x + f.y) % 3 ? 0 : 1]
  const n = cluster(x, y, f.W, f.H, side + 11, 2)
  if (side < 4) return y === 0 && n > .5 ? ramps.lamp[1] : ramps.iron[1]
  return n > .86 ? ramps.lamp[4] : n > .66 ? ramps.lamp[2] : n > .5 ? ramps.lamp[0] : ramps.iron[n > .22 ? 2 : 1]
 }
})

// Block-only materials. Creatures keep their own steamer, cane and scallion paints.
// The cut end of a cane: skin, flesh and a hollow core, each given as [ramp, tone]. `off` is the slab's distance from the axis.
function cutend({x, y, W, H, side}, off, ...rings) {
 const X = Math.abs(x + .5 - W / 2) || Number(off), r = Math.hypot(X, y + .5 - H / 2)
 const [name, tone] = rings[r < 1.6 ? 2 : r < 2.9 ? 1 : 0]
 return ramps[name][Math.max(0, tone - (side === 5 ? 1 : 0) - (x + y) % 2)]
}
// End caps and undersides: a calm base with a few two-texel clusters one step away.
const cap = (name, base, step) => f => ramps[name][base + (cluster(f.x, f.y, f.W, f.H, f.side, 2) > .72 ? step : 0)]
Object.assign(styles, {
 // Bamboo basket wall: lit lip, upright splints and a woven cane binding at mid height. No face-like marks.
 basket(f) {
  const {x, y, H, side} = f
  if (side > 3) return styles.twill(f)
  if (H < 3) return grain('bamboo', 5, f, .22)
  if (y === 0) return grain('bamboo', 6, f, .2)
  if (y === H - 1) return grain('bamboo', 2, f, .2)
  if (y === 1) return grain('bamboo', 5, f, .22)
  if (H > 5 && y === H >> 1) return ramps.bamboo[x % 2 ? 3 : 5]
  return x % 4 === 3 ? grain('bamboo', 3, f, .16) : grain('bamboo', 4, {...f, H: 99}, .3)
 },
 // Lid weave in diagonal two-texel bands, light and mid only.
 twill(f) {
  const {x, y, side} = f
  if (side === 5) return cap('bamboo', 2, 1)(f)
  if (side < 4) return styles.basket(f)
  if (rim(f) === 0) return ramps.bamboo[4]
  return grain('bamboo', Math.floor((x + y) / 2) % 2 ? 5 : 4, f, .2)
 },
 // Pot stave: boards three texels wide with a dark joint, each board in its own tone, and a pale sawn rim.
 stave(f) {
  const {x, y, W, H, side} = f, long = side % 2, board = Math.floor(x / 3)
  if (side > 3) return ramps.bamboo[side === 4 ? x % 3 === 2 ? 4 : 6 : 1]
  if (y === 0) return ramps.bamboo[long && x % 3 === 2 ? 4 : 6]
  if (long && x % 3 === 2 && x < W - 1) return ramps.wood[3]
  if (y === H - 1) return ramps.bamboo[1 + x % 2]
  return ramps.bamboo[(board ? 4 : 5) - (y === 3 || hash(x, y >> 1, 2) < .22 ? 1 : 0)]
 },
 // Twisted cane hoop. The upper one carries the soil inside the pot on its top face.
 potband(f, inside) {
  const {x, y, H, side} = f
  if (side === 4 && inside && Math.min(y, H - 1 - y) > 0) return styles.soil(f)
  if (side === 5) return ramps.wood[(x + y) % 3 ? 0 : 1]
  return ramps.wood[side === 4 ? 3 + x % 2 : x % 3 ? 2 : 4]
 },
 soil(f) {
  const n = hash(f.x >> 1, f.y, f.side)
  return f.side === 4 && n > .93 ? ramps.dough[1] : ramps.hide[n > .66 ? 2 : n < .3 ? 0 : 1]
 },
 // Scallion: white foot, pale neck and a green shaft; the cut top shows the hollow.
 scallionstem(f) {
  const {x, y, H, side} = f, up = H - 1 - y
  if (side === 4) return ramps.turtle[(x + y) % 2 ? 5 : 1]
  if (side === 5 || up === 0) return ramps.linen[3 + x % 2]
  if (up === 1) return ramps.linen[5 - x % 2]
  if (up === 2) return ramps.turtle[5]
  return ramps.stalk[(x ? 4 : 5) - (y ? 0 : 1)]
 },
 scallionleaf: f => f.side === 4 ? ramps.turtle[5] : ramps.stalk[clamp((f.side % 2 ? 4 : 3) - (f.y > f.H - 3 ? 1 : 0) + (f.y === 0 ? 1 : 0), 5)],
 // Living culm: a lit column, two mid columns and a shadow column on every facet.
 culm(f) {
  const {x, side} = f
  if (side > 3) return cap('stalk', 2, 1)(f)
  const u = x % 4
  return grain('stalk', u === 0 ? 4 : u === 3 ? 1 : 3 - (x >> 2) % 2, {...f, H: 99}, .26)
 },
 // Bamboo stalk block in upright slabs: long streaks, a pale waxy band under the node and a cut end with a hollow core.
 stalkculm(f, off = 0) {
  const {x, y, side} = f
  if (side > 3) return cutend(f, off, ['stalk', 4], ['turtle', 5], ['stalk', 0])
  if (y === 11 || y === 12) return ramps.turtle[y === 11 ? 5 : 4]
  const streak = hash(x + off * 5, Math.floor((y + x * 3) / 5), side)
  return ramps.stalk[clamp((side % 2 ? 3 : 2) + (streak > .7 ? 1 : streak < .26 ? -1 : 0) + (y === 8 ? 1 : 0), 5)]
 },
 stalknode(f) {
  const {x, y, side} = f
  if (side > 3) return ramps.stalk[side === 4 ? 4 + x % 2 : 1 + (x + y) % 2]
  return y ? ramps.stalk[x % 3 ? 1 : 0] : ramps.stalk[x % 3 ? 5 : 4]
 },
 twig: f => ramps.stalk[f.side === 4 ? 4 - f.x % 2 : f.side === 5 ? 1 : 2 + f.x % 2],
 // Leaf blade with a pale midrib, seen from above and from below.
 bambooleaf(f, tip) {
  const {x, y, H, side} = f, under = side === 5 ? 1 : 0
  if (tip) return ramps.stalk[5 - under - x % 2]
  if (y === H >> 1) return ramps.turtle[5 - under]
  return ramps.stalk[(y ? 3 : 4) - under + (x % 3 === 1 ? 1 : 0)]
 },
 // Bamboo steamer: bent walls of thin upright slats in the shadow of a bright hoop, over a dark band of binding.
 steamerwall(f) {
  const {x, y, H, side} = f
  if (side > 3) return grain('bamboo', side === 4 ? 3 : 1, f, .2)
  if (y === 0) return ramps.wood[2]
  if (y === H - 1) return ramps.bamboo[x % 2 ? 1 : 0]
  return x % 2 ? ramps.bamboo[y === 1 ? 3 : 4 + (hash(x, side) > .5 ? 1 : 0)] : ramps.bamboo[2]
 },
 steamerhoop(f) {
  const {x, y, H, side} = f, edge = Math.min(y, H - 1 - y)
  if (side === 5) return grain('bamboo', 1, f, .2)
  if (side === 4) return ramps.bamboo[edge ? edge === 1 ? 4 : 5 : 6]
  return y ? grain('bamboo', 4, f, .24) : ramps.bamboo[6]
 },
 steamerbase: f => ramps.wood[(f.side === 5 ? 1 : 2) + (cluster(f.x, f.y, f.W, f.H, f.side) > .7 ? 1 : 0)],
 // The lap where a bent wall meets itself, sewn with dark cane along one edge.
 steamerlap: f => f.side === 1 ? f.x && f.y % 2 ? ramps.wood[2] : ramps.bamboo[f.x ? 3 : 5] : ramps.bamboo[2],
 // Woven lid: rings one texel wide that swap light and dark where the four ribs cross them. `at` is the position of the
 // slab across the lid.
 lidweave(f, at = 0) {
  const {x, y, W, H, side} = f
  if (side < 4) return ramps.bamboo[x % 2 ? 2 : 4]
  if (side === 5) return grain('bamboo', 1, f, .2)
  const X = Math.abs(Number(at) + x + .5 - W / 2), Y = Math.abs(y + .5 - H / 2)
  const ring = Math.floor(Math.max(X, Y, (X + Y) / 1.4)), rib = Math.min(X, Y) < 1 || Math.abs(X - Y) < .5
  return ramps.bamboo[ring > 4 ? 6 : ring % 2 ? rib ? 5 : 3 : rib ? 3 : 5]
 },
 rope: f => ramps.scarlet[(f.x + f.y + f.side) % 2 ? 2 : 4],
 // Cured cane: a light edge, a shadow edge and a node ring every seven texels.
 rod(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return side === 4 ? cap('bamboo', 5, -1)(f) : cap('bamboo', 3, -1)(f)
  const along = H > W ? y : x, across = H > W ? x : y, span = H > W ? W : H
  if (along % 7 === 6) return ramps.bamboo[3]
  if (along % 7 === 0 && along) return ramps.bamboo[6]
  return grain('bamboo', across === 0 ? 5 : across === span - 1 && span > 2 ? 3 : 4, {...f, H: 99}, .28)
 },
 // Bamboo pole block: pale streaks along the cane, a dark line under the node ring and the same cut end as the stalk.
 pole(f, off = 0) {
  const {x, y, side} = f
  if (side > 3) return cutend(f, off, ['bamboo', 4], ['bamboo', 6], ['wood', 1])
  if (y === 8) return ramps.bamboo[1]
  if (y === 6) return ramps.bamboo[6]
  const streak = hash(x + off * 5, Math.floor((y + x * 3) / 5), side)
  return ramps.bamboo[(side % 2 ? 5 : 4) + (streak > .8 ? 1 : streak < .3 ? -1 : 0)]
 },
 polenode: f => ramps.bamboo[f.side === 5 ? 1 + f.x % 2 : f.side === 4 ? 5 + f.x % 2 : f.x % 3 ? 2 : 3]
})

// Held items: tea, food, porcelain and the cleaver share the block and creature materials.
Object.assign(styles, {
 stem: solid('turtle', 1, {grain: .3}),
 // Red thread wound around the stems, with one gold strand.
 thread(f) {
  const {x, y, side} = f
  if (side > 3) return ramps.turtle[(x + y) % 2 ? 1 : 2]
  if ((x + y + side) % 3 === 0) return ramps.scarlet[1]
  return y === 1 && x % 2 ? ramps.gold[3] : ramps.scarlet[(x + side) % 2 ? 4 : 3]
 },
 // Red thread wound in level turns above and below one gold strand.
 tie(f) {
  const {x, y, side} = f
  if (side > 3) return ramps.turtle[(x + y) % 2 ? 1 : 2]
  return y ? ramps.scarlet[(x + side) % 3 ? 3 : 2] : ramps[(x + side) % 3 ? 'scarlet' : 'gold'][4]
 },
 // Leaf blade: one half lit, the other in shade, with slanted veins and a dark base. `tone` lifts the whole leaf.
 tealeaf(f, tone = 1) {
  const {x, y, W, H, side} = f, base = 1 + (tone > 1 ? 1 : 0)
  if (side > 3) return ramps.turtle[side === 4 ? base + 1 : 0]
  if (W === 1) return ramps.turtle[base - (y + side) % 2]
  if (x === 1) return ramps.turtle[side === 1 ? 1 : 4]
  const lit = side === 1 ? x < 1 : x > 1
  return ramps.turtle[clamp(base + (lit ? 1 : 0) - (y === H - 1 ? 1 : 0) + ((y + (lit ? 0 : 1)) % 3 === 1 ? 1 : 0), 5)]
 },
 // The pale rib of a leaf, from the dark stalk to the lit point.
 leafrib({y, H, side}) {
  if (side > 3) return ramps.turtle[side === 4 ? 5 : 1]
  const tone = y < 2 ? 5 : y > H - 3 ? 1 : y > H - 5 ? 3 : 4
  return ramps.turtle[tone - (side % 2 || tone < 2 ? 0 : 1)]
 },
 // Square of steamer paper with the bamboo weave pressed into it.
 liner(f) {
  const {x, y, side} = f
  if (side < 4) return ramps.dough[(x + side) % 3 ? 2 : 1]
  if (rim(f) === 0) return ramps.dough[(x + y) % 2 ? 2 : 3]
  return ramps.dough[(Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? 4 : 3]
 },
 // Round props are stepped slabs (see items.mjs). A slab marked 'o' is the outermost column,
 // so its whole top belongs to the outline; the other slabs meet the outline at their two ends.
 // Bun dough with soft folds running up the side.
 bunside(f, outer) {
  const {x, y, H, side} = f
  if (side === 5) return ramps.dough[(x + y) % 3 ? 2 : 1]
  if (side === 4) return outer || Math.min(y, H - 1 - y) === 0 ? ramps.dough[4] : ramps.dough[(x + y) % 4 ? 5 : 4]
  if (y === H - 1 && H > 1) return ramps.dough[2]
  if (y === H - 2 && H > 2) return ramps.dough[3]
  if (x % 3 === 2) return ramps.dough[3]
  return grain('dough', y === 0 || outer ? 4 : 5, {...f, H: 99}, .18)
 },
 // Pinched crown with radial pleats and the red pork dot.
 crown(f, outer) {
  const {x, y, W, H, side} = f
  if (side !== 4) return ramps.dough[side === 5 ? 2 + (x + y) % 2 : 4 + (x % 2)]
  if (outer) return ramps.dough[y % 2 ? 3 : 5]
  const X = x + .5 - W / 2, Y = y + .5 - H / 2
  if (Math.abs(X) < 1 && Math.abs(Y) < 1) return ramps.scarlet[(x + y) % 2 ? 3 : 4]
  return ramps.dough[(Math.floor((Math.atan2(Y, X) + Math.PI) / (Math.PI / 4)) % 2) ? 5 : 3]
 },
 saucer(f, outer) {
  const {x, y, H, side} = f
  if (side === 4) return outer || Math.min(y, H - 1 - y) === 0 ? ramps.linen[3] : ramps.linen[(x + y) % 3 ? 5 : 4]
  if (side === 5) return ramps.linen[(x + y) % 3 ? 2 : 1]
  return ramps.jade[x % 3 ? 3 : 4]
 },
 // Porcelain cup with a jade band; the lip holds green tea with one floating leaf.
 teacup(f, outer) {
  const {x, y, W, H, side} = f
  if (side === 4) {
   if (outer || Math.min(y, H - 1 - y) === 0) return ramps.linen[5]
   if (x === W >> 1 && y === H >> 1) return ramps.turtle[5]
   return ramps.jade[Math.min(y, H - 1 - y) === 1 ? 2 : (x + y) % 3 ? 3 : 4]
  }
  if (side === 5) return ramps.linen[(x + y) % 3 ? 2 : 1]
  if (H === 1) return ramps.linen[x % 2 ? 5 : 4]
  if (y === 1) return ramps.jade[3 + x % 2]
  if (y === 2 && x % 3 === 1) return ramps.jade[2]
  return shade('linen', y === H - 1 ? 3 : 4, {...f, H: 99}, {grain: .16})
 },
 pommel(f) {
  const {x, y, side} = f
  if (side === 5 || side === 4) return rim(f) === 0 ? ramps.gold[2] : ramps.scarlet[(x + y) % 2 ? 3 : 2]
  return ramps.scarlet[x % 2 ? 3 : 4]
 },
 // Bamboo handle with two nodes and a red cord wrap near the blade.
 handle(f) {
  const {x, y, side} = f
  if (side > 3) return ramps.bamboo[(x + y) % 2 ? 3 : 4]
  if (y === 0) return ramps.scarlet[(x + side) % 2 ? 3 : 1]
  if (y === 2) return ramps.bamboo[2]
  if (y === 3) return ramps.bamboo[6 - x % 2]
  return ramps.bamboo[x === 1 ? 5 : 4 - (y + side) % 2]
 },
 ferrule: f => f.side < 4 && f.y === 0 ? ramps.gold[4] : ramps.gold[f.side > 3 ? 2 + (f.x + f.y) % 2 : 3 - f.x % 2],
 // Forged steel: dark spine, a bright bevel above the edge, a hanging hole and the red maker's stamp.
 blade(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return ramps.iron[3 + (y % 2)]
  if (side > 3) return ramps.iron[side === 4 ? 4 : 3]
  const back = side === 0 ? W - 1 - x : x
  if (back === W - 1) return ramps.iron[y % 3 ? 4 : 3]
  if (back === W - 3 && (y === 1 || y === 2)) return ramps.iron[0]
  if (back === 2 && y === H - 3) return ramps.scarlet[3]
  if (y === 0) return ramps.linen[1]
  if (back < 2) return ramps.linen[back ? 1 : 2]
  // One short glint below the spine that stops before the edge, over a two-step field.
  if (y > 1 && y < 5 && back === W - 1 - y) return ramps.linen[3]
  // Brushed marks: short runs one step lighter or darker, so the flat of the blade keeps a forged grain.
  return grain('linen', y < H / 2 ? 1 : 0, f, .26, 2, 5)
 },
 spine: f => f.side === 4 ? grain('iron', 3, f, .3) : ramps.iron[f.side === 5 ? 1 : f.y ? 2 : 4],
 edge: f => f.side > 3 ? ramps.linen[2] : ramps.linen[f.y === 0 ? 5 : (f.y + f.x) % 3 ? 3 : 4],
 // Jade disc: lit rim, two tones of glaze and pale clouds in the stone.
 jadedisc(f) {
  const {x, y, side} = f
  if (side !== 1 && side !== 3) return ramps.jade[(x + y) % 2 ? 2 : 3]
  if (y === 0) return ramps.jade[5]
  const n = cluster(x, y, f.W, f.H, side, 2)
  return ramps.jade[n > .8 ? 5 : n < .2 ? 2 : side === 1 ? 4 : 3]
 },
 // The blossom charm: a lit rim, a carved groove inside it and clouded stone around the blossom. `at` is the position of
 // the slab across the disc.
 charmdisc(f, at = 0) {
  const {x, y, W, H, side} = f
  if (side !== 1 && side !== 3) return ramps.jade[side === 4 ? 5 : side === 5 ? 1 : 2 + y % 2]
  const X = x + .5 - W / 2 + (side === 1 ? 1 : -1) * at, Y = y + .5 - H / 2, r = Math.hypot(X, Y), dim = side === 3 ? 1 : 0
  if (r > 4.2) return ramps.jade[(X + Y > 2 ? 2 : X + Y > -3 ? 4 : 5) - dim]
  if (r > 3.4) return ramps.jade[1]
  return ramps.jade[(cluster(x + at, y, 4, 10, 1, 1) > .7 ? 4 : 3) - dim]
 },
 petal: f => ramps.gold[f.side === 4 ? 5 : f.side === 5 ? 1 : f.side % 2 ? f.x + f.y ? f.x * f.y ? 3 : 4 : 5 : 2],
 blossomheart: f => ramps.scarlet[f.side % 2 && f.side < 4 ? 4 - f.y - f.x : 2],
 // Silk tassel: a bound head and hanging strands with a ragged, darker hem.
 silktassel(f) {
  const {x, y, side} = f
  if (side > 3) return ramps.scarlet[side === 4 ? 4 - (x + y) % 2 : 1]
  return ramps.scarlet[x % 2 ? y === 2 ? 0 : 2 : 4 - (y > 1 ? 1 : 0)]
 },
 cord: f => ramps.scarlet[(f.x + f.y + f.side) % 2 ? 3 : 4],
 knot: f => f.side === 1 || f.side === 3 ? ramps.scarlet[f.x === f.y ? 5 : (f.x + f.y) % 2 ? 2 : 3] : ramps.scarlet[2],
 tassel: f => f.side > 3 ? ramps.scarlet[2] : f.y === f.H - 1 && f.x % 2 ? ramps.scarlet[1] : ramps.scarlet[(f.x + f.side) % 2 ? 3 : 4]
})

// Coats that several guests share. A coat only one of them wears sits in that creature's file under founders/ or guests/.
Object.assign(styles, {
 catnose: solid('pink', 3, {grain: 0}),
 tealeafpile: solid('stalk', 4, {grain: .4}),
 hoof: solid('ink', 3),
 blanket(f) {
  if (rim(f) === 0) return gold(f)
  if (f.side === 4 && blossom(f.x, f.y, f.W, f.H, 6)) return ramps.gold[4]
  return scarlet(f)
 },
 packframe: planks,
 lacquer: solid('scarlet', 3, {grain: .2}),
 // Teacup wall: bright lip, a jade band and plain porcelain below.
 cupside(f) {
  const {x, y, side} = f
  if (side > 3) return ramps.linen[5]
  if (y === 0) return ramps.linen[5]
  if (y === 1) return ramps.jade[3 + x % 2]
  if (y === 2) return ramps.jade[2]
  return shade('linen', 4, {...f, H: 99}, {grain: .16})
 },
 cupbase: solid('linen', 3),
 horn: f => grain('bamboo', f.y === 0 ? 4 : 3, f, .3),
 roosterbeak: f => grain('gold', f.side === 4 ? 4 : 3, f, .2)
})

// Lacquer panel: a light bamboo frame, a dark inner line, gold corner brackets and one hard diagonal sheen on a quiet field.
function frame(f, name) {
 const {x, y, W, H, side} = f
 if (side > 3) return boards(f)
 const edge = rim(f)
 if (edge === 0) return grain('bamboo', x === 0 || y === 0 ? 5 : 4, f, .22)
 if (edge === 1) return (x === 8 || y === 8) ? ramps.bamboo[2] : grain('bamboo', x === 1 || y === 1 ? 5 : 3, f, .2)
 if (edge === 2) return ramps[name][1]
 const X = Math.min(x, W - 1 - x), Y = Math.min(y, H - 1 - y)
 if (X === 3 && Y < 6 || Y === 3 && X < 6) return ramps.gold[x < W / 2 && y < H / 2 ? 4 : 3]
 if (X === 4 && Y > 3 && Y < 6 || Y === 4 && X > 3 && X < 6) return ramps[name][1]
 return grain(name, x + y < W - 1 ? 4 : 3, f, .22, 3)
}
// Teahouse machines: cast-iron stoves with one fire window, brass rivets, red lacquer and bamboo vanes.
// A rivet sits two texels in from each corner of a large face.
function rivet(f, head, shadow) {
 const {x, y, W, H} = f
 if (W < 6 || H < 5) return
 const X = Math.min(x, W - 1 - x), Y = Math.min(y, H - 1 - y)
 if (X === 1 && Y === 1) return head
 if (X === 1 && Y === 2 && y > H / 2 || X === 2 && Y === 1 && x > W / 2) return shadow
}
const castiron = (f, base = 2) => shade('iron', base, f, {lift: .4, grain: .26})
// Fire behind a window: a white-gold core that glows in the dark, then orange and red flame towards the frame.
function fire(f, cx, cy) {
 const d = Math.hypot(f.x + .5 - cx, (f.y + .5 - cy) * 1.15) + (cluster(f.x, f.y, f.W, f.H, 31, 1) - .5) * .9
 if (d < 1.6) return ramps.ember[d < .9 ? 3 : 2]
 if (d < 2.6) return ramps.ember[1]
 return ramps.lamp[clamp(6.2 - d * .9, 6)]
}
Object.assign(styles, {
 firebox(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return castiron(f)
  const edge = rim(f)
  if (edge === 0) return ramps.iron[x === 0 || y === 0 ? 4 : 1]
  if (edge === 1) return rivet(f, ramps.gold[5], ramps.iron[0]) ?? grain('gold', x === 1 || y === 1 ? 4 : 2, f, .2)
  if (edge === 2) return ramps.ink[(x + y) % 3 ? 0 : 1]
  if (y === 3 && H > 8) return ramps.lamp[x % 3 ? 1 : 0]
  return fire(f, W / 2, H * .6)
 },
 // Tetsubin skin: rows of raised hobnails with a lit top texel, on a grained iron field.
 arare(f) {
  const {x, y, side} = f
  if (side > 3) return castiron(f, side === 4 ? 2 : 1)
  if (f.y === 0) return ramps.iron[4]
  const row = Math.floor(y / 3), bump = (x + row * 2) % 4
  if (y % 3 === 1 && bump === 1) return ramps.iron[4]
  if (y % 3 === 2 && bump === 1) return ramps.iron[0]
  return castiron(f)
 },
 enamel(f) {
  const {x, y, side} = f
  if (rim(f) === 0 && side < 4 && (y === 0 || x === 0)) return ramps.gold[3]
  return rivet(f, ramps.gold[5], ramps.scarlet[0]) ?? shade('scarlet', 3, f, {grain: .24})
 },
 brassplate: f => rivet(f, ramps.gold[5], ramps.gold[0]) ?? shade('gold', 3, f, {grain: .26}),
 jadeplate: f => rivet(f, ramps.gold[5], ramps.jade[0]) ?? shade('jade', 3, f, {grain: .26}),
 // Bamboo vane: a long culm blade with dark ink node bands every six texels, like a toy bamboo dragonfly.
 vane(f) {
  const along = f.W > f.H ? f.x : f.y
  if (along % 6 === 2 || along % 6 === 3) return ramps.ink[3 - along % 2]
  return grain('bamboo', f.side === 4 ? 5 : 4, f, .26)
 },
 steam(f) {
  const n = cluster(f.x, f.y, f.W, f.H, f.side + 5, 1)
  return ramps.linen[clamp((f.side === 4 ? 5 : f.side === 5 ? 2 : 4.2 - f.y / f.H) + (n > .75 ? 1 : n < .2 ? -1 : 0), 5)]
 },
 // Roasting drum: bamboo staves along the axle with dark seams and a brass hoop at each end.
 roaster(f) {
  const {x, y, W, side} = f
  if (side === 0 || side === 2) return Math.hypot(x + .5 - W / 2, y + .5 - f.H / 2) < 1.6 ? ramps.gold[4] : castiron(f, 1)
  if (x === 0 || x === W - 1) return ramps.gold[x ? 2 : 4]
  if (y % 3 === 2) return ramps.bamboo[1]
  return grain('bamboo', y % 3 ? 4 : 5, f, .26)
 },
 // Stove grille: horizontal slots with a warm glow deep inside.
 grille(f) {
  const {y, H, side} = f
  if (side !== 1 && side !== 3 || f.W < 5 || H < 4) return castiron(f)
  if (rim(f) === 0) return ramps.iron[4]
  return y % 2 ? ramps.lamp[1 + (f.x % 4 === 1 ? 1 : 0)] : ramps.iron[1]
 }
})
// Teahouse racing karts: the same stove iron, lacquer and brass, plus rubber, cushions and the effect parts
// that stay hidden inside their housings until a clip pulls them out.
const middle = f => 1 - 2 * Math.max(Math.abs(f.x + .5 - f.W / 2) / f.W, Math.abs(f.y + .5 - f.H / 2) / f.H)
Object.assign(styles, {
 // Rubber tire: the disc faces carry a lit rim ring, the tread faces carry groove rows.
 tire(f) {
  const {x, y, W, H, side} = f
  if (side === 0 || side === 2) {
   if (rim(f) === 0) return ramps.iron[(x + y) % 4 ? 2 : 3]
   return grain('iron', 1, f, .2, 1)
  }
  const along = W >= H ? x : y
  if (along % 3 === 1) return ramps.iron[0]
  return grain('iron', 2, f, .24, 1)
 },
 // One block of a round tire, drawn with its tread on the top face: groove rows outside, and on the sidewalls a worn
 // shoulder over a hoop in the ramp named after the colon.
 tread(f, name = 'gold') {
  const {x, y, W, H, side} = f, colors = ramps[name], top = colors.length - 1
  if (side === 0 || side === 2) return y < H - 1 ? ramps.iron[(x + side) % 2 ? 3 : 4] : colors[x < W / 2 ? top - 1 : top - 2]
  if (side === 4) return x % 2 ? ramps.iron[(x + y) % 3 ? 2 : 3] : ramps.iron[y % 2 ? 0 : 1]
  return ramps.iron[(x + y) % 2 ? 1 : 0]
 },
 // Wheel rim in the ramp named after the colon: a lit hoop and four spokes over a dark well.
 spokes(f, name = 'gold') {
  const {x, y, W, H, side} = f
  if (side > 3 || side % 2) return grain('iron', 1, f, .3, 1)
  const X = Math.abs(x + .5 - W / 2), Y = Math.abs(y + .5 - H / 2), colors = ramps[name], top = colors.length - 1
  if (rim(f) === 0) return colors[x + y < W - 1 ? top - 1 : 2]
  if (Math.abs(X - Y) < .8) return colors[x + y < W - 1 ? top : 3]
  return ramps.ink[(x + y) % 3 ? 0 : 1]
 },
 // Quilted seat cushion: jade with gold stitch dots on a diamond grid.
 cushion(f) {
  const {x, y, side} = f
  if (side === 5) return grain('jade', 1, f, .3, 1)
  if (rim(f) === 0 && f.W > 2 && f.H > 2) return ramps.jade[side === 4 ? 4 : 2]
  if ((x + y) % 4 === 0 && (x - y + 64) % 4 === 0) return ramps.gold[4]
  if ((x + y) % 4 === 0 || (x - y + 64) % 4 === 0) return ramps.jade[2]
  return grain('jade', 3, f, .2, 1)
 },
 // Booster nozzle: brass flange around a dark bore on the back face.
 nozzle(f) {
  const {W, H, side} = f
  if (side !== 3) return rivet(f, ramps.gold[5], ramps.gold[0]) ?? shade('gold', 2, f, {grain: .26})
  const d = middle(f)
  if (d > .45 && W > 2 && H > 2) return ramps.ink[0]
  if (d > .2) return ramps.iron[1]
  return ramps.gold[rim(f) === 0 && (f.x === 0 || f.y === 0) ? 5 : 3]
 },
 // Booster flame: a white-gold core that glows, with orange and red tongues outside it.
 flame(f) {
  const d = middle(f) + (cluster(f.x, f.y, f.W, f.H, f.side + 11, 1) - .5) * .3
  if (d > .55) return ramps.ember[d > .8 ? 3 : 2]
  if (d > .3) return ramps.lamp[5]
  return ramps.lamp[d > .1 ? 4 : 3]
 },
 // Nitro flame: the same shape in the cold mint of a hotter burn.
 nitroflame(f) {
  const d = middle(f) + (cluster(f.x, f.y, f.W, f.H, f.side + 13, 1) - .5) * .3
  if (d > .5) return ramps.glow[d > .8 ? 3 : 2]
  return ramps.glow[d > .2 ? 1 : 0]
 },
 // Tire smoke: grey puffs, darker underneath.
 smoke(f) {
  const n = cluster(f.x, f.y, f.W, f.H, f.side + 17, 1)
  return ramps.linen[clamp((f.side === 4 ? 3 : f.side === 5 ? 0 : 2 - f.y / f.H) + (n > .7 ? 1 : n < .25 ? -1 : 0), 5)]
 },
 // Drift sparks: mint for the first stage, gold for the second.
 sparkmint: f => ramps.glow[(f.x + f.y + f.side) % 2 ? 3 : 2],
 sparkgold: f => ramps.ember[(f.x + f.y + f.side) % 2 ? 3 : 1],
 // Kart nose: an iron frame with brass rivets, a fire lamp at each end and grille slots between them.
 kartface(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return castiron(f)
  const edge = rim(f)
  if (edge === 0) return ramps.iron[x === 0 || y === 0 ? 4 : 1]
  if (edge === 1) return rivet(f, ramps.gold[5], ramps.iron[0]) ?? grain('gold', x === 1 || y === 1 ? 4 : 2, f, .2)
  const lamp = Math.min(x - 2, W - 3 - x)
  if (lamp < 2) return lamp ? ramps.ember[y === 2 ? 3 : 2] : ramps.lamp[y === 2 ? 5 : 4]
  if (lamp === 2) return ramps.iron[0]
  return x % 2 ? ramps.iron[0] : ramps.iron[y === 2 ? 4 : 3]
 },
 // Bike headlamp: a round iron bezel around a fire.
 headlamp(f) {
  if (f.side !== 1) return castiron(f)
  if (rim(f) === 0) return ramps.iron[f.x === 0 || f.y === 0 ? 4 : 1]
  return fire(f, f.W / 2, f.H / 2)
 },
 // Rubber grips and pedals.
 grip: f => ramps.ink[f.side === 4 ? 3 : (f.x + f.y) % 2 ? 1 : 2],
 // Bamboo racing stripe: lacquer field with a gold pinstripe along each long edge.
 stripe(f) {
  const {x, y, W, H, side} = f
  const across = W >= H ? y : x, span = W >= H ? H : W
  if (side < 4 && span > 2 && (across === 0 || across === span - 1)) return ramps.gold[across ? 2 : 4]
  return grain('jade', 3, f, .22)
 }
})
// A creature's own coats come first, so two creatures can use one name for different coats.
export function color(paint, face, coats = {}) {
 const [style, option] = paint.split(':')
 if (coats[style]) return coats[style](face, option)
 if (style === 'frame') return frame(face, option)
 return styles[style](face, option)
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
const cutouts = new Set(['ribbon', 'fringe'])
export function paint({bones, coats, cutouts: own = []}) {
 const islands = new Map()
 for (const cube of bones.flatMap(bone => bone.cubes)) {
  const key = cube.paint + cube.size
  if (!islands.has(key)) islands.set(key, {paint: cube.paint, size: cube.size, uv: []})
  cube.uv = islands.get(key).uv
 }
 const tiles = [...islands.values()].sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2])
 let width = 32, height = Infinity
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
    const hex = color(paint, {side, x, y, W, H}, coats)
    if (!hex && !cutouts.has(paint) && !own.includes(paint)) throw Error('No color for ' + [paint, side, x, y, W, H])
    if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + top + y) * width + u + left + x))
   }
  })
 }
 return image
}

const luminous = new Map([...ramps.glow, ...ramps.ember].map(hex => [hex, 32]))
const lit = new Map(ramps.lamp.map((hex, i) => [hex, [.1, .25, .55, .8, .95, 1, 1][i]]))
export const lampLevel = (data, k) => lit.get(data.toString('hex', k, k + 3)) ?? 0
export const emission = new Set(luminous.values())
const ash = [22, 18, 24]
// entity_emissive_alpha treats low nonzero alpha as stronger emission.
export function emissive(image, fade = 0) {
 const data = Buffer.from(image.data)
 for (let i = 0; i < data.length; i += 4) {
  const alpha = luminous.get(data.toString('hex', i, i + 3))
  if (!data[i + 3] || alpha === undefined) continue
  data[i + 3] = Math.round(255 - (255 - alpha) * (1 - fade))
  ash.forEach((v, c) => { data[i + c] = Math.round(data[i + c] + (v - data[i + c]) * .86 * fade) })
 }
 return PNG.sync.write({...image, data})
}
export const dimSteps = 4, dimInterval = .2
export const dimStep = time => Math.min(dimSteps, Math.floor(time / dimInterval + 1e-6))
