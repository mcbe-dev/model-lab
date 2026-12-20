import {PNG} from 'pngjs'
import {blossom, spiral, stamp, bun} from './motifs.mjs'

const ramp = hexes => hexes.split(' ')
export const ramps = {
 bamboo: ramp('6e4220 8c5a2c ac7438 c68e4a daa860 eac27c f6da9c'),
 wood: ramp('3a2016 50301e 6a4126 85542e a06c3c ba864e'),
 stalk: ramp('1c4418 285a1e 367426 488e32 62a842 86c45a'),
 jade: ramp('0c3428 124638 1a5c48 24745a 34906e 58ac88'),
 slate: ramp('1a322c 223f37 2c4e43 365d50 426e5e'),
 scarlet: ramp('56101a 741722 941e26 b4282c cc3836 e2524a'),
 gold: ramp('9a5c24 be7c34 dc9e4c f0be68 fad88c ffecb4'),
 dough: ramp('b08e6a ccac86 e2c8a2 f0dcbc faecd4 fff8ea'),
 linen: ramp('9c8a88 bcaba6 d4c6be e8dcd4 f6ede6 fffaf6'),
 ink: ramp('121016 1c1921 27232e 332e3c 443e4e 5a5366'),
 iron: ramp('0e0f14 181a20 24262e 31343e 424652'),
 hide: ramp('301a1a 432524 583230 6e403c 84524a 9c685c'),
 bay: ramp('3c1c12 58291a 773a20 954f2a ae6634 c4823f'),
 pink: ramp('8e3e4c b45a66 cf7680 e4949a f4b4b4'),
 turtle: ramp('28481e 3a6428 4e8034 689c44 88b85a acd07c'),
 orange: ramp('a44a10 cc6c18 ee8e24 fcae3c ffcc66'),
 glow: ramp('58e89c 84f8b4 acffd0 d8ffe8'),
 ember: ramp('f0c43c ffdc64 fff09c fffad0'),
 lamp: ramp('a81818 cc2420 ec3c28 ff6438 ffb454 ffe890 fffbd8')
}

function cluster(x, y, W, H, seed = 0, cell = 2) {
 const row = Math.floor(y / cell)
 const n = Math.sin(Math.floor((x + row % 2) / cell) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed) * 43758.5453
 return n - Math.floor(n)
}
const clamp = (n, max) => Math.max(0, Math.min(max, Math.round(n)))
const rim = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
// Material texture: two-texel clusters one step above or below the base tone, so no face reads as one flat color.
function grain(name, base, f, spread = .22, cell = 2, seed = 0) {
 const n = cluster(f.x, f.y, f.W, f.H, f.side * 7 + seed, cell), last = ramps[name].length - 1
 return ramps[name][clamp(base + (n > 1 - spread ? 1 : n < spread ? -1 : 0), last)]
}

function shade(name, base, f, {lift = 0, grain = .22} = {}) {
 const {x, y, W, H, side} = f, colors = ramps[name]
 const n = cluster(x, y, W, H, side * 3, Math.min(W, H) > 9 ? 3 : 2)
 let tone = base + lift + (n > 1 - grain ? 1 : n < grain ? -1 : 0)
 if (side < 4) {
  if (y === 0 && H > 2) tone = base + lift + 1
  else if (y === H - 1 && H > 3) tone = base + lift - 1 - (n < .4 ? 1 : 0)
  if ((side === 0 || side === 2) && H > 2) tone -= n > .6 ? 1 : 0
 } else if (side === 5) tone -= 1
 else if (x === 0 || y === H - 1) tone = base + lift + 1
 if (W * H <= 42 && x < 2 && y >= H - 1) tone = side === 5 ? base : base - 1
 return colors[clamp(tone, colors.length - 1)]
}
const solid = (name, base, options) => f => shade(name, base, f, options)
const gold = solid('gold', 3), scarlet = solid('scarlet', 3), linen = solid('linen', 4), cream = solid('dough', 4)
const fur = solid('ink', 2), jade = solid('jade', 3), hide = solid('hide', 3), bamboo = solid('bamboo', 4)

function bordered(f, ground, border = gold, width = 1) {
 return rim(f) < width ? border(f) : ground(f)
}
// Shar pei coat: an even tone with sparse flecks so the creases read.
function coat(f, base) {
 const {x, y, H, side} = f
 if (side === 5) return ramps.bamboo[base - ((x + y) % 3 ? 1 : 2)]
 const n = cluster(x, y, f.W, H, side * 5, 2)
 if (side < 4 && y === H - 1 && H > 2) return ramps.bamboo[base - 1]
 if (side === 4 && y === 0) return ramps.bamboo[base + 1]
 return ramps.bamboo[base + (n > .92 ? 1 : n < .06 ? -1 : 0)]
}
// Shar pei skin: wavy dark creases with a lit ridge below each one.
function crease(f, period, base) {
 const {x, y, side} = f
 if (side === 5) return coat(f, base)
 const k = ((y + Math.round(Math.sin(x * .9 + side * 2))) % period + period) % period
 if (k === 0) return ramps.bamboo[base - 1 - (x % 5 === 2 ? 1 : 0)]
 if (k === 1) return ramps.bamboo[base + 1]
 return coat(f, base)
}
function slats(name, base, gap) {
 return f => {
  const along = f.side > 3 ? f.x : f.x
  return along % gap === gap - 1 ? ramps[name][clamp(base - 1 + cluster(f.x, f.y, f.W, f.H) - .5, 6)] : shade(name, base, f, {grain: .3})
 }
}
function socket(f, x0, x1, y0, y1, flare = 0) {
 const X = Math.abs(f.x + .5 - f.W / 2)
 const shift = Math.floor((f.y - y0) * flare)
 return X > x0 + shift && X < x1 + shift && f.y >= y0 && f.y <= y1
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
 carrot: solid('orange', 2, {grain: .3}), yolk: solid('orange', 3), beak: solid('orange', 2), scallion: solid('stalk', 4, {grain: .28}), leafblade: solid('stalk', 4),
 porcelain: solid('linen', 4), eggwhite: solid('linen', 5, {grain: .34}), tongue: solid('pink', 1), mane: solid('hide', 1),
 turtle: solid('turtle', 3, {grain: .28}), belly: solid('gold', 3, {grain: .3}), leather: solid('hide', 1), broth: solid('gold', 2),
 seam: solid('bamboo', 1), shank: solid('hide', 1), chopstick: solid('bamboo', 5), cane: solid('bamboo', 4, {grain: .3}),
 bead: f => f.x === f.W - 1 && f.y === 0 ? ramps.ink[4] : ramps.ink[(f.x + f.y) % 3 ? 0 : 1],
 jacket(f) {
  const {x, y, side, H} = f
  if (side === 1) {
   if (x === 9 || x === 10) return gold(f)
   if (x === 11) return ramps.ink[y % 3 ? 1 : 2]
   if (x > 11 && x < 21) {
    const button = (x === 16 || x === 17) && (y % 7 === 3 || y % 7 === 4)
    return button ? ramps.wood[y % 7 === 3 ? 4 : 2] : linen(f)
   }
   if (x === 21) return ramps.scarlet[1]
  }
  if (side === 3 && blossom(x, y - 1, f.W, H, 9)) return gold(f)
  return side === 4 && rim(f) < 2 ? gold(f) : scarlet(f)
 },
 sleeve(f) {
  const {x, y, W, H, side} = f
  if (side < 4) {
   if (y >= H - 2) return gold(f)
   const X = Math.floor(Math.abs(x + .5 - W / 2)), top = y - 3
   return top >= 0 && top < 5 && (X + top) % 4 < 1 && X < 5 ? gold(f) : scarlet(f)
  }
  return rim(f) === 0 ? gold(f) : scarlet(f)
 },
 apron(f) {
  const {x, y, W, side} = f
  if (side !== 1 && side !== 3) return gold(f)
  if (y < 2) return scarlet(f)
  if (Math.min(x, W - 1 - x, f.H - 1 - y) < 2) return gold({...f, y: y + 1})
  return side === 1 && stamp(bun, x, y, W, 4) ? shade('dough', 4, {...f, y: y + 2}) : scarlet(f)
 },
 smock(f) {
  const {x, y, W, H, side} = f
  return side === 1 && blossom(x, y - 1, W, H - 1) ? ramps.dough[4] : scarlet(f)
 },
 ribbon(f) {
  if (f.W < 5 && f.H < 5) return shade('jade', 3, f)
  return f.H > 6 && f.y === f.H - 1 && f.x % 2 ? undefined : shade('jade', 3, f, {grain: .34})
 },
 fringe: f => f.y > f.H - 3 && f.x % 2 ? undefined : ramps.scarlet[f.x % 2 ? 2 : 4],
 wok(f) {
  const {x, y, W, H, side} = f
  if (side === 1 && W > 6) {
   if (y === 0) return ramps.iron[4]
   if (y === H - 1) return x % 5 ? ramps.gold[1] : ramps.gold[2]
   const turn = Math.floor(x / 7) % 2
   if (y < 6 && x % 7 < 5 && spiral(x % 7, y - 1, 5, turn)) return ramps.scarlet[y < 3 ? 4 : 3]
  }
  return solid('iron', side === 3 ? 1 : 2)(f)
 },
 panda(f) {
  const {side, x, y, W} = f
  if (side === 1) {
   const X = Math.abs(x + .5 - W / 2)
   if (X > 3.4 + (y > 9 ? .8 : 0) && X < 10.6 + (y > 8 ? 1 : 0) && y > 3 && y < 14 && !(y === 4 && X > 8) && !(y === 13 && X < 5.5)) return fur({...f, y: y + 1})
   if (X < 5 && y > 14 && y < 18) return ramps.pink[0]
  }
  return linen(f)
 },
 ear(f) {
  return f.side === 1 && rim(f) > 1 ? ramps.ink[(f.x + f.y) % 4 ? 1 : 0] : shade('ink', 3, f)
 },
 hatband(f) {
  const {x, y, W, side} = f
  if (side > 3) return linen(f)
  if (y < 2 || y === 6) return scarlet({...f, y: y + 1})
  const X = Math.abs(x + .5 - W / 2)
  return X % 6 > 2 && X % 6 < 5 && y > 2 && y < 5 ? ramps.scarlet[3] : gold({...f, y: 2})
 },
 pleat: f => f.side < 4 && f.x % 4 === 3 ? ramps.linen[2 + f.y % 2] : linen(f),
 boar(f) {
  const {side, x, y} = f
  if (side === 1 && socket(f, 5, 9.2, 5, 10)) return ramps.hide[y === 5 ? 1 : 0]
  return hide(f)
 },
 headband(f) {
  const {x, y, W, side} = f
  if (side > 3) return scarlet(f)
  if (y === 0 || y === 4) return ramps.scarlet[y ? 1 : 4]
  if (side === 1) {
   const X = x - Math.floor(W / 2)
   if (X >= -3 && X < 3) return (y === 1 || y === 3 || X === -3 || X === 2) ? ramps.gold[3] : scarlet(f)
   if (Math.abs(x + .5 - W / 2) > 5 && Math.abs(x + .5 - W / 2) < 8 && y < 4) return ramps.gold[2]
  } else if (x % 6 > 2 && y === 2) return ramps.gold[2]
  return scarlet(f)
 },
 snout(f) {
  const {side, x, y, W} = f
  const X = Math.abs(x + .5 - W / 2)
  if (side === 1 && X > 1 && X < 3 && y > 2 && y < 7) return ramps.pink[0]
  return shade('pink', 2, f)
 },
 boarear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[f.y < 3 ? 1 : 0] : shade('hide', 2, f),
 boarleg(f) {
  const edge = f.H - 4 - Math.floor(cluster(f.x, 0, f.W, 3, f.side) * 2)
  return f.side < 4 && f.y >= edge ? shade('dough', 3, {...f, H: 99}) : hide({...f, H: f.H + 4})
 },
 satchel(f) {
  if (f.side > 3) return shade('hide', 2, f)
  return f.y === 5 || f.y === 6 && f.x % 5 === 2 ? ramps.wood[4] : f.x < 2 || f.x > f.W - 3 ? shade('wood', 3, f) : shade('hide', f.y < 5 ? 2 : 1, f)
 },
 buckle(f) {
  if (f.side !== 0 && f.side !== 2) return gold(f)
  return rim(f) > 1 ? jade(f) : gold(f)
 },
 bib(f) {
  const {x, y, W, H} = f
  if (y > 2 && y < 10 && x > 2 && x < 10 && spiral(x - 3, y - 3, 7)) return ramps.scarlet[y < 6 ? 4 : 3]
  return rim(f) ? linen(f) : ramps.linen[2]
 },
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
 stole(f) {
  const {x, y} = f
  if (rim(f) === 0) return ramps.linen[y % 4 ? 5 : 4]
  if (x > 1 && x < 7 && (spiral(x - 2, y - 2) || spiral(x - 2, y - 8, 5, true))) return ramps.scarlet[y < 8 ? 4 : 3]
  return linen(f)
 },
 wide_sleeve(f) {
  const {x, y, side} = f
  if ((side === 1 || side === 3) && y > 1 && y < 5 && x > 3 && x < 8 && (y === 2 || x === 7)) return ramps.linen[4]
  return scarlet(f)
 },
 bowl(f) {
  const {x, y, W, side} = f
  if ((side === 1 || side === 3) && W === 12 && x > 2 && x < 10 && y > 1 && y < 9 && spiral(x - 3, y - 2, 7)) return ramps.scarlet[y < 5 ? 4 : 3]
  return linen(f)
 },
 visage(f) {
  return f.side !== 1 || rim(f) === 0 ? ramps.iron[(f.x + f.y) % 3 ? 1 : 2] : ramps.iron[(f.x * 3 + f.y) % 5 ? 0 : 1]
 },
 hood: f => f.side === 5 ? shade('linen', 3, f) : shade('iron', 1, f),
 patchwork(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return ramps.linen[(x + y) % 3 ? 3 : 4]
  const a = Math.floor(x / 3), b = Math.floor(y / 3), n = cluster(a * 2, b * 2, W, H, 4)
  if (a === 2 && b === 1) return ramps.scarlet[3 + (x + y) % 2]
  if (a === 3 && b === 2) return ramps.jade[4 - (x + y) % 2]
  if (a === 0 && b === 3 && W > 9) return ramps.gold[3 + (x + y) % 2]
  return ramps.linen[clamp(3 + n * 2.2 - (rim(f) ? 0 : 1), 5)]
 },
 chick(f) {
  const {side, x, y, W} = f, X = Math.abs(x + .5 - W / 2)
  if (side === 1 && X > 6 && X < 9 && (y === 7 || y === 8)) return ramps.pink[3]
  // Steamed dough: soft two-texel dimples one step down, so the big round body is never one flat white.
  return shade('dough', 5, f, {grain: .3})
 },
 folds(f) {
  if (f.side === 4) {
   const a = Math.atan2(f.y + .5 - f.H / 2, f.x + .5 - f.W / 2)
   return ramps.dough[Math.floor((a + Math.PI) / (Math.PI / 8)) % 2 ? 5 : 3]
  }
  return f.x % 4 === 3 ? ramps.dough[2] : shade('dough', 5, f)
 },
 dozing: f => f.side < 4 && f.y === 1 ? ramps.hide[1 + f.x % 2] : shade('dough', 4, f),
 chili(f) {
  if (f.side === 4 && f.W > 8 && f.y % 6 < 2 && Math.abs(f.x + .5 - f.W / 2) < 3) return ramps.orange[2 + f.x % 2]
  if ((f.side === 0 || f.side === 2) && f.W > 14 && f.x % 6 < 2 && f.y < 3) return ramps.orange[2 + f.y % 2]
  return shade('scarlet', 4, f, {grain: .3})
 },
 pepper: f => f.side < 5 && f.y > f.H - 4 ? shade('orange', 2, f) : shade('scarlet', 4, f, {grain: .3}),
 slit(f) {
  const front = f.side === 2 ? f.x : f.W - 1 - f.x
  if (f.side !== 0 && f.side !== 2 || rim(f) === 0 || front === 1 && f.y > 1) return ramps.ink[(f.x + f.y) % 3 ? 0 : 1]
  return ramps.ember[f.y === 1 ? 3 : 1]
 },
 eye(f) {
  return ramps.glow[f.x === 0 && f.y < 2 ? 3 : f.y >= f.H - 1 ? 0 : f.y < 2 ? 2 : 1]
 },
 ember(f) {
  return ramps.ember[f.x === 0 && f.y < 2 ? 3 : f.y >= f.H - 1 ? 0 : f.y < 2 ? 2 : 1]
 },
 tortoise(f) {
  const {side, y} = f
  if (side < 4 && side !== 3 && y > 1 && y < 7) return ramps.iron[(f.x + y) % 4 ? 0 : 1]
  return shade('turtle', 3, f, {grain: .28})
 },
 shell(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return scarlet(f)
  if (x === 0 || x === W - 1) return gold({...f, H: 99})
  return blossom(x, y, W, H - 1, 6) ? ramps.gold[y < 5 ? 4 : 3] : scarlet(f)
 },
 stalk: f => f.side < 4 && f.x % 4 === 3 ? ramps.stalk[1 + f.y % 5 % 2] : shade('stalk', 2, {...f, H: 99}, {grain: .3}),
 node: solid('stalk', 4),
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
 sharpei: f => crease(f, 5, 4),
 skinfold: f => crease(f, 3, 4),
 sharhead(f) {
  const {side, y} = f
  if (side === 1 && y < 4) return crease(f, 2, 4)
  if (side === 4) return crease(f, 3, 4)
  // The brow wrinkles wrap around to the sides of the head above the cheeks.
  if ((side === 0 || side === 2) && y < 4) return crease(f, 3, 4)
  return coat(f, 4)
 },
 muzzle(f) {
  const {x, y, W, H, side} = f, X = Math.abs(x + .5 - W / 2)
  if (side === 1 && y === H - 1) return ramps.bamboo[1]
  if (side === 1 && y > 1 && y < H - 1 && X > 1.5 && x % 2 === 0 && y % 2 === 0) return ramps.bamboo[3]
  if (side === 4 && y > 1) return crease({...f, y: y + 1}, 2, 5)
  return coat(f, 5)
 },
 chin: f => coat(f, 4),
 sharear: f => f.side === 4 ? ramps.bamboo[f.y ? 3 : 4] : shade('bamboo', 2, f),
 sharleg: f => f.side < 4 && (f.y === 1 || f.y === 4) ? ramps.bamboo[3] : coat(f, 4),
 sharpaw(f) {
  const {x, side} = f
  if (side === 1 && (x === 1 || x === 3)) return ramps.bamboo[3]
  return coat(f, 5)
 },
 bluetongue: solid('ink', 4, {grain: .3}),
 collar: f => f.side < 4 && f.y === 1 && f.x % 3 === 1 ? ramps.gold[4] : scarlet(f),
 saddle(f) {
  const {side, y, H} = f
  if (side < 4) return y === H - 1 ? gold(f) : jade(f)
  return rim(f) === 0 ? gold(f) : jade(f)
 },
 tray(f) {
  const {x, y, W, H, side} = f
  if (side === 4) {
   if (rim(f) === 0) return gold(f)
   if (blossom(x - 1, y - 1, W - 2, H - 2, 6)) return ramps.gold[4]
   return rim(f) === 1 ? ramps.scarlet[2] : scarlet(f)
  }
  if (side === 5) return ramps.scarlet[(x + y) % 3 ? 1 : 0]
  return y === 0 ? ramps.gold[4] : ramps.scarlet[x % 4 === 3 ? 1 : 2]
 },
 cup(f) {
  const {side, y} = f
  if (side === 4) return rim(f) === 0 ? ramps.linen[5] : ramps.gold[1]
  if (side === 5) return ramps.linen[(f.x + f.y) % 3 ? 2 : 1]
  return y === 1 ? ramps.jade[3 + f.x % 2] : shade('linen', 4, f, {grain: .16})
 },
 pot(f) {
  const {x, y, W, side} = f
  if (side === 4) return rim(f) === 0 ? ramps.linen[4] : ramps.linen[5]
  if (side === 5) return ramps.linen[(x + y) % 3 ? 2 : 1]
  if (y === 1 || y === 2) return Math.abs(x + .5 - W / 2) < 1 ? ramps.jade[y === 1 ? 4 : 3] : y === 2 ? ramps.jade[2] : linen(f)
  return shade('linen', 4, f, {grain: .16})
 },
 frog(f) {
  if (f.side === 5) return shade('dough', 3, f)
  const n = cluster(f.x, f.y, f.W, f.H, f.side * 7 + 2, 2)
  return n > .84 ? ramps.stalk[2] : shade('stalk', 4, f, {grain: .18})
 },
 froghead(f) {
  const {x, y, W, H, side} = f, X = Math.abs(x + .5 - W / 2)
  if (side === 1 && y === H - 1 && X < 7) return ramps.stalk[0]
  if (side === 1 && y === H - 2 && X > 4.5 && X < 7) return ramps.pink[2]
  return styles.frog(f)
 },
 frogbelly: solid('dough', 4, {grain: .16}),
 leaf(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return ramps.turtle[(side === 5 ? 1 : 2) + ((x + y) % 3 ? 0 : 1)]
  const X = x + .5 - W / 2, Y = y + .5 - H / 2
  if (Math.abs(X) < 1 && Math.abs(Y) < 1) return ramps.turtle[5]
  const vein = Math.abs(X) < .6 || Math.abs(Y) < .6 || Math.abs(Math.abs(X) - Math.abs(Y)) < .6
  return vein ? ramps.turtle[4] : shade('turtle', 3, f, {grain: .3})
 },
 lotus: f => ramps.pink[f.side === 4 ? 4 : f.y === 0 ? 4 : f.y < f.H - 1 ? 3 : 1],
 parcel(f) {
  const {x, y, W, H, side} = f
  const string = side === 4 ? x === W >> 1 || y === H >> 1 : side < 4 ? x === W >> 1 || y === H >> 1 : false
  if (string) return ramps.gold[3 + (x + y) % 2]
  return x % 4 === 0 ? ramps.turtle[1] : shade('turtle', 2, f, {grain: .3})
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
 // Scallion: white bulb at the soil, pale neck, then green with a lit stripe; the cut top shows the hollow.
 chive(f) {
  const {x, y, H, side} = f
  if (side === 4) return rim(f) === 0 ? ramps.stalk[4] : ramps.stalk[1]
  if (side === 5) return ramps.linen[3]
  if (y >= H - 2) return ramps.linen[y === H - 1 ? 3 : 4]
  if (y === H - 3) return ramps.turtle[5]
  return grain('stalk', x === 0 ? 5 : x === 2 ? 3 : 4, {...f, H: 99}, .24)
 },
 // Living culm: a lit column, two mid columns and a shadow column on every facet.
 culm(f) {
  const {x, side} = f
  if (side > 3) return cap('stalk', 2, 1)(f)
  const u = x % 4
  return grain('stalk', u === 0 ? 4 : u === 3 ? 1 : 3 - (x >> 2) % 2, {...f, H: 99}, .26)
 },
 culmnode(f) {
  const {y, H, side} = f
  if (side === 4) return cap('stalk', 3, 1)(f)
  if (side === 5) return cap('stalk', 1, 1)(f)
  return grain('stalk', y === 0 ? 5 : y === H - 1 ? 2 : 4, f, .24)
 },
 // Bamboo leaf: lit upper edge, pale midrib, darker underside.
 frond(f) {
  const {y, side} = f
  if (side === 4) return ramps.stalk[f.y === 1 ? 4 : 5]
  if (side === 5) return ramps.stalk[f.y === 1 ? 3 : 2]
  return ramps.stalk[y === 0 ? 4 : y === 1 ? 5 : 3]
 },
 // Cured cane: a light edge, a shadow edge and a node ring every seven texels.
 rod(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return side === 4 ? cap('bamboo', 5, -1)(f) : cap('bamboo', 3, -1)(f)
  const along = H > W ? y : x, across = H > W ? x : y, span = H > W ? W : H
  if (along % 7 === 6) return ramps.bamboo[3]
  if (along % 7 === 0 && along) return ramps.bamboo[6]
  return grain('bamboo', across === 0 ? 5 : across === span - 1 && span > 2 ? 3 : 4, {...f, H: 99}, .28)
 }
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
 // A leaf blade with a pale midrib, a lit left half, slanted veins and darker margins near the stem.
 tealeaf(f) {
  const {x, y, W, H, side} = f
  if (side !== 1 && side !== 3) return ramps.turtle[y < 2 ? 3 : (x + y) % 3 ? 2 : 1]
  const mid = W >> 1, left = side === 1 ? x < mid : x > mid, back = side === 3 ? 1 : 0
  if (y === 0 && x !== mid) return ramps.turtle[2 - back]
  if (x === mid) return ramps.turtle[(y < 2 ? 5 : 4) - back]
  if (y >= H - 2 && (x === 0 || x === W - 1)) return ramps.turtle[1]
  const vein = (y + Math.abs(x - mid)) % 3 === 0
  return ramps.turtle[(left ? 3 : 2) + (vein ? 1 : 0) - back]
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
 boss(f) {
  const {x, y, side} = f
  if (side === 1 || side === 3) return x === 1 || y === 1 ? ramps.gold[x === 1 && y === 1 ? 5 : 4] : ramps.gold[2]
  return ramps.gold[(x + y) % 2 ? 2 : 3]
 },
 cord: f => ramps.scarlet[(f.x + f.y + f.side) % 2 ? 3 : 4],
 knot: f => f.side === 1 || f.side === 3 ? ramps.scarlet[f.x === f.y ? 5 : (f.x + f.y) % 2 ? 2 : 3] : ramps.scarlet[2],
 tassel: f => f.side > 3 ? ramps.scarlet[2] : f.y === f.H - 1 && f.x % 2 ? ramps.scarlet[1] : ramps.scarlet[(f.x + f.side) % 2 ? 3 : 4]
})

// Second wave of guests. Each coat keeps one ramp and puts its markings in two or three clusters.
const center = ({x, W}) => Math.abs(x + .5 - W / 2)
Object.assign(styles, {
 hedgebelly: solid('dough', 3, {grain: .2}),
 hedgeface(f) {
  if (f.side === 1 && f.y >= f.H - 2 && center(f) < 2) return ramps.dough[4]
  return shade('dough', 2, f, {grain: .16})
 },
 hedgeear: solid('pink', 2),
 hedgepaw: solid('hide', 2),
 // Whisk tines: light and dark strips run down every face and darken toward the tips.
 tines(f) {
  const {x, y, H, side} = f
  if (side > 3) return ramps.bamboo[3]
  if (y >= H - 2) return ramps.bamboo[x % 2 ? 2 : 3]
  return ramps.bamboo[x % 2 ? (y < 2 ? 5 : 4) : (y < 3 ? 6 : 5)]
 },
 whiskcore(f) {
  if (f.side !== 4) return ramps.bamboo[f.x % 2 ? 2 : 3]
  const r = Math.hypot(f.x + .5 - f.W / 2, f.y + .5 - f.H / 2)
  return ramps.bamboo[r < 1.5 ? 2 : Math.floor(r) % 2 ? 4 : 5]
 },
 shiba: solid('orange', 1, {grain: .18}),
 shibacream: solid('dough', 4, {grain: .15}),
 // Shiba face: cream cheeks below the eyes and the two pale brow spots.
 shibahead(f) {
  const {x, y, W, H, side} = f
  if (side === 1) {
   if (y >= H - 3 && (x < 2 || x > W - 3)) return ramps.dough[4]
   if (y === 1 && (x === 2 || x === W - 3)) return ramps.dough[5]
  }
  if ((side === 0 || side === 2) && y >= H - 2) return ramps.dough[3]
  return shade('orange', 1, f, {grain: .18})
 },
 shibaear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[3] : f.side === 1 && f.y === f.H - 1 ? ramps.dough[4] : shade('orange', 1, f),
 shibaleg: f => f.side < 4 && f.y >= f.H - 3 || f.side === 5 ? shade('dough', 4, {...f, H: 99}) : shade('orange', 1, f, {grain: .18}),
 duckflank(f) {
  return shade('gold', 2, f, {grain: .25})
 },
 duckchest: solid('scarlet', 1, {grain: .25}),
 duckback: solid('ink', 2),
 ducktail: solid('hide', 3),
 sail(f) {
  if (f.side < 4 && f.y === 0) return ramps.orange[4]
  if ((f.side === 1 || f.side === 3) && f.x === f.W - 1) return ramps.ink[2]
  return f.side === 0 || f.side === 2 ? ramps.orange[f.x % 2 ? 2 : 3] : ramps.orange[2]
 },
 // Mandarin head: jade crown, a long pale stripe from the eye backward and an orange ruff below.
 duckhead(f) {
  const {y, H, side} = f
  if (side === 4) return shade('jade', 3, f)
  if (side === 5) return ramps.orange[(f.x + y) % 3 ? 2 : 1]
  if (y < 2) return ramps.jade[y ? 3 : 4]
  if ((side === 0 || side === 2) && y === 2) return ramps.linen[5]
  if (y >= H - 2) return ramps.orange[y === H - 1 ? 2 : 3]
  return side === 1 ? ramps.linen[4] : ramps.linen[3]
 },
 duckcrest: f => f.side > 3 ? ramps.jade[(f.x + f.y) % 3 ? 4 : 3] : f.y === 0 ? ramps.jade[4] : f.y < 2 ? ramps.jade[3] : ramps.scarlet[3],
 bill: f => f.side === 4 && f.y === f.H - 1 ? ramps.linen[5] : shade('scarlet', 4, f),
 duckleg: solid('orange', 2, {grain: .1}),
 duckwing(f) {
  if (f.side === 0 || f.side === 2) {
   return (f.x + f.y) % 4 === 0 ? ramps.hide[3] : ramps.hide[f.y < 2 ? 5 : 4]
  }
  return ramps.hide[3]
 },
 // Ginger tabby: dark stripes across the back and sides, cream along the belly.
 tabby(f) {
  const {x, y, H, side} = f
  if (side === 5) return ramps.dough[(x + y) % 3 ? 4 : 3]
  if (side < 4 && y === H - 1 && H > 4) return ramps.dough[4]
  const along = side === 4 ? y : x
  if ((side === 0 || side === 2 || side === 4) && along % 4 === 1 && (side === 4 || y < H - 2)) return ramps.orange[0]
  return shade('orange', 2, f, {grain: .16})
 },
 tabbyhead(f) {
  const {x, y, W, side} = f
  if (side === 1 && y < 2 && (x === (W >> 1) || x === (W >> 1) - 2 || x === (W >> 1) + 2)) return ramps.orange[0]
  if ((side === 0 || side === 2) && y % 3 === 1 && x > 1) return ramps.orange[0]
  return shade('orange', 2, f, {grain: .16})
 },
 tabbycream: solid('dough', 4, {grain: .12}),
 tabbyear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[3] : shade('orange', 2, f),
 tabbyleg: f => f.side < 4 && f.y >= f.H - 2 || f.side === 5 ? ramps.dough[4] : shade('orange', 2, f, {grain: .16}),
 catnose: solid('pink', 3, {grain: 0}),
 // Woven straw hat: rings of light and shadow on the crown, a darker underside.
 straw(f) {
  const {x, y, side} = f
  if (side === 5) return ramps.bamboo[(x + y) % 3 ? 2 : 3]
  if (side < 4) return ramps.bamboo[x % 2 ? 4 : 5]
  return shade('bamboo', 5, f, {grain: .1})
 },
 tealeafpile: solid('stalk', 4, {grain: .4}),
 mothfur: solid('linen', 4, {grain: .35}),
 // Silk wings: scarlet margin, a pale field and a gold blossom eyespot on the upper face.
 mothwing(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return ramps.scarlet[2]
  if (rim(f) === 0) return ramps.scarlet[side === 4 ? 3 : 2]
  if (side === 4 && blossom(x, y, W, H, 5)) return ramps.gold[4]
  return shade('linen', side === 4 ? 4 : 3, f, {grain: .26})
 },
 hindwing(f) {
  if (f.side < 4 || rim(f) === 0) return ramps.scarlet[2]
  return shade('gold', f.side === 4 ? 4 : 3, f, {grain: .26})
 },
 antenna: solid('gold', 2),
 feather: f => ramps.gold[f.y % 2 ? 4 : 3],
 horse: solid('bay', 3, {grain: .2}),
 horsehead: f => f.side === 1 && center(f) < 1 || f.side === 4 && center(f) < 1 && f.y < 3 ? ramps.linen[4] : shade('bay', 3, f, {grain: .2}),
 horsenose(f) {
  if (f.side === 1 && f.y === 1 && center(f) > 1 && center(f) < 2) return ramps.ink[1]
  return shade('bay', 1, f, {grain: .2})
 },
 horseleg: f => f.side < 4 && f.y >= f.H - 3 ? ramps.linen[f.y === f.H - 1 ? 3 : 4] : shade('bay', 3, f, {grain: .2}),
 hoof: solid('ink', 3),
 horseear: f => f.side === 1 && rim(f) > 0 ? ramps.bay[1] : shade('bay', 3, f),
 blanket(f) {
  if (rim(f) === 0) return gold(f)
  if (f.side === 4 && blossom(f.x, f.y, f.W, f.H, 6)) return ramps.gold[4]
  return scarlet(f)
 },
 // Bamboo leaf wrapper around seven tea cakes, tied with red cord; the ends show the paper.
 tong(f) {
  const {x, y, side} = f
  if (side === 1 || side === 3) return rim(f) === 0 ? ramps.bamboo[3] : ramps.linen[(x + y) % 3 ? 4 : 3]
  const along = side === 4 || side === 5 ? y : x
  if (along % 5 === 2) return ramps.scarlet[3]
  return shade('bamboo', 4, f, {grain: .3})
 },
 puercake(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return ramps.linen[f.y ? 3 : 4]
  if (Math.abs(x + .5 - W / 2) < 1.5 && Math.abs(y + .5 - H / 2) < 1.5) return ramps.scarlet[3]
  return ramps.linen[rim(f) === 0 ? 3 : 5]
 },
 packframe: planks,
 mantis: f => f.side < 4 && f.x % 3 === 2 && f.W > 6 ? ramps.stalk[2] : shade('stalk', 3, f, {grain: .25}),
 mantishead: f => f.side === 1 && f.y === f.H - 1 ? ramps.stalk[2] : shade('stalk', 4, f, {grain: .2}),
 mantisleg: solid('stalk', 2, {grain: .2}),
 lacquer: solid('scarlet', 3, {grain: .2}),
 hamster(f) {
  if (f.side === 5) return ramps.dough[(f.x + f.y) % 3 ? 5 : 4]
  if (f.side < 4 && f.y >= f.H - 2) return ramps.dough[5]
  return shade('gold', 3, f, {grain: .2})
 },
 hamstercream: solid('dough', 5, {grain: .12}),
 hamsterear: solid('pink', 3, {grain: 0}),
 hamsterpaw: solid('pink', 3, {grain: 0}),
 // Fried sesame ball: golden crust with sparse white seeds.
 sesame(f) {
  const {x, y, side} = f
  if ((x * 3 + y * 5 + side) % 7 === 0) return ramps.dough[5]
  return shade('gold', side === 4 ? 2 : 1, f, {grain: .3})
 },
 piglet: solid('pink', 3, {grain: .2}),
 pigsnout: f => f.side === 1 && f.y === 1 && (f.x === 1 || f.x === f.W - 2) ? ramps.pink[0] : ramps.pink[f.side === 1 ? 2 : 3],
 pigear: solid('pink', 2),
 trotter: solid('pink', 1),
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
 peke: solid('gold', 4, {grain: .3}),
 pekeskirt: f => f.side < 4 ? ramps.gold[f.x % 2 ? 2 : 3] : ramps.gold[(f.x + f.y) % 3 ? 3 : 2],
 pekemane(f) {
  if (f.side < 4 && f.y === f.H - 1 && f.x % 2) return ramps.gold[2]
  return shade('gold', 4, f, {grain: .38})
 },
 pekehead: solid('gold', 4, {grain: .2}),
 pekemask: solid('ink', 2, {grain: .2}),
 pekeear: f => f.side < 4 && f.y >= f.H - 2 && f.x % 2 ? ramps.bamboo[3] : shade('bamboo', 4, f, {grain: .3}),
 pekeleg: solid('gold', 3, {grain: .2}),
 // Folding fan leaf: gold rib on one edge, scarlet paper that lightens toward the outer rim.
 fanleaf(f) {
  const {x, y, H, side} = f
  if (side !== 1 && side !== 3) return ramps.gold[2]
  if (x === 0) return ramps.gold[3]
  if (y === 0) return ramps.gold[4]
  if (y === 2 && x === 2) return ramps.gold[4]
  return ramps.scarlet[y < 4 ? 4 : y > H - 3 ? 2 : 3]
 }
})

// Third wave. Coats keep one ramp with soft two-texel clusters; markings sit in a few deliberate places.
// Rings run across the length of a tail segment and stay centered so they line up on every side.
function ringed(f, name, base, dark, darkTone) {
 const {x, y, W, H, side} = f, along = side === 0 || side === 2 ? x : side > 3 ? y : -1
 const length = side === 0 || side === 2 ? W : H
 if (along >= 0 && Math.abs(along + .5 - length / 2) < 1.5) return grain(dark, darkTone, f, .2)
 return shade(name, base, f, {grain: .22})
}
Object.assign(styles, {
 corgi(f) {
  if (f.side === 5) return grain('dough', 4, f, .2)
  if (f.side < 4 && f.y >= f.H - 1 && f.H > 4) return ramps.dough[4]
  return shade('orange', 2, f, {grain: .22})
 },
 corgicream: solid('dough', 4, {grain: .2}),
 // Corgi face: a cream blaze up the middle and cream cheeks under the eyes.
 corgihead(f) {
  const {x, y, W, H, side} = f
  if (side === 1 && (center(f) < 1 || y >= H - 3 && (x < 2 || x > W - 3))) return grain('dough', 4, f, .2)
  if (side === 4 && center(f) < 1 && y > H - 3) return ramps.dough[4]
  return shade('orange', 2, f, {grain: .2})
 },
 corgiear: f => f.side === 1 && f.x > 0 && f.x < f.W - 1 && f.y > 0 ? ramps.pink[f.y > 2 ? 2 : 3] : shade('orange', 2, f),
 corgileg: f => f.side < 4 && f.y >= f.H - 2 || f.side === 5 ? grain('dough', 5, f, .25) : grain('dough', 4, f, .25),
 // Gift box: red lacquer with a gold ribbon crossing the lid and running down the sides.
 giftbox(f) {
  const {y, H, side} = f
  if (side === 5) return grain('scarlet', 1, f, .25)
  if (center(f) < 1) return ramps.gold[side === 4 ? 4 : 3]
  if (side === 4 && Math.abs(y + .5 - H / 2) < 1) return ramps.gold[4]
  if (side < 4 && y === 0) return ramps.scarlet[4]
  return shade('scarlet', 3, f, {grain: .25})
 },
 // Mooncake: baked rim, a pressed blossom on the lid.
 mooncake(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return ramps.gold[(x + y + side) % 3 ? 2 : 1]
  if (side === 5) return ramps.gold[1]
  if (rim(f) === 0) return ramps.gold[2]
  return blossom(x, y, W, H) ? ramps.gold[4] : grain('gold', 3, f, .2)
 },
 dachs: solid('bay', 3, {grain: .22}),
 dachscream: solid('bay', 5, {grain: .2}),
 dachshead: f => f.side === 1 && f.y >= f.H - 2 ? grain('bay', 4, f, .2) : shade('bay', 3, f, {grain: .22}),
 dachsear: f => f.side < 4 && f.y >= f.H - 1 ? ramps.bay[1] : shade('bay', 2, f, {grain: .25}),
 dachsleg: f => f.y >= f.H - 1 || f.side === 5 ? ramps.bay[1] : grain('bay', 2, f, .25),
 // Noodles: wavy gold strands with scallion flecks.
 noodles(f) {
  const {x, y, side} = f
  if (side !== 4) return grain('linen', 4, f, .2)
  if ((x * 5 + y * 3) % 11 === 0) return ramps.stalk[4]
  return ramps.gold[(x + (y >> 1)) % 3 === 0 ? 2 : y % 2 ? 3 : 4]
 },
 pupfur: solid('dough', 3, {grain: .25}),
 pupleg: f => f.side < 4 && f.y >= f.H - 2 || f.side === 5 ? grain('dough', 5, f, .25) : shade('dough', 3, f, {grain: .25}),
 // Lion dance head: gold brow ridge above the eyes, a white fur lip and a gold crest down the crown.
 lionmask(f) {
  const {x, y, H, side} = f
  if (side === 1) {
   if (y === 0) return ramps.gold[x % 2 ? 4 : 3]
   if (y === 1 && center(f) < 4) return ramps.gold[center(f) < 1 ? 4 : 3]
   if (y >= H - 2) return grain('linen', 4, f, .3)
  }
  if (side === 4 && center(f) < 1) return ramps.gold[y % 2 ? 3 : 4]
  if (side < 4 && side !== 1 && y === 0) return ramps.gold[3]
  return shade('scarlet', 3, f, {grain: .26})
 },
 lionjaw(f) {
  if (f.side === 1 && f.y === 0) return f.x % 2 ? ramps.linen[5] : ramps.scarlet[2]
  if (f.side === 4) return grain('scarlet', 1, f, .3)
  return shade('scarlet', 2, f, {grain: .25})
 },
 lionfur(f) {
  if (f.side < 4 && f.y === f.H - 1 && f.x % 2) return ramps.linen[2]
  return shade('linen', 4, f, {grain: .4})
 },
 lionhorn: solid('gold', 4, {grain: .2}),
 lionfringe: f => f.x % 2 ? ramps.gold[f.y ? 3 : 4] : ramps.scarlet[f.y ? 2 : 3],
 // Lion dance cloth: scarlet with rows of gold scales.
 lioncloth(f) {
  const {x, y, side} = f
  if (side === 5) return grain('scarlet', 1, f, .2)
  if (y % 2 === 0 && (x + (y >> 1) % 2 * 2) % 4 === 0) return ramps.gold[3]
  return shade('scarlet', 3, f, {grain: .2})
 },
 redpanda(f) {
  if (f.side === 5) return grain('ink', 2, f, .25)
  if (f.side < 4 && f.y >= f.H - 2) return grain('ink', 2, f, .25)
  return shade('bay', 4, f, {grain: .22})
 },
 // Red panda face: white brows and cheeks, dark tear marks running down from the eyes.
 redpandahead(f) {
  const {x, y, W, H, side} = f
  if (side === 1) {
   if (y === 1 && (x === 1 || x === W - 2)) return ramps.linen[5]
   if (y >= H - 3 && (x < 2 || x > W - 3)) return grain('linen', 4, f, .2)
   if (y >= H - 3 && (x === 2 || x === W - 3)) return ramps.bay[1]
  }
  return shade('bay', 4, f, {grain: .2})
 },
 redpandamuzzle: solid('linen', 4, {grain: .2}),
 // Ears: russet backs, a white rim along the top and a dark inside.
 redpandaear: f => f.side === 1 && f.y === 0 ? ramps.linen[5] : f.side === 1 ? ramps.ink[f.x === 1 ? 1 : 2] : shade('bay', 4, f),
 redpandaleg: solid('ink', 2, {grain: .22}),
 ringtail: f => ringed(f, 'bay', 4, 'bay', 1),
 pangolinskin: solid('hide', 4, {grain: .22}),
 pangolinleg: f => f.y >= f.H - 1 ? ramps.hide[1] : shade('hide', 3, f, {grain: .22}),
 // Porcelain spoon scale: white glaze with a jade rim and a pale highlight on the bowl.
 spoonscale(f) {
  const {x, y, side} = f
  if (side === 5) return grain('linen', 2, f, .2)
  if (side === 4) {
   if (rim(f) === 0) return ramps.jade[(x + y) % 3 ? 3 : 4]
   if (rim(f) === 1 && x < f.W / 2 && y === 1) return ramps.linen[5]
   return grain('linen', 4, f, .25)
  }
  return y === 0 ? ramps.linen[4] : grain('linen', 3, f, .25)
 },
 tanuki(f) {
  if (f.side === 5) return grain('ink', 3, f, .25)
  if (f.side < 4 && f.y >= f.H - 2) return grain('ink', 3, f, .25)
  return shade('wood', 4, f, {grain: .25})
 },
 // Tanuki face: a dark mask across the eyes with a pale bridge above the nose.
 tanukihead(f) {
  const {y, side} = f
  if (side === 1 && (y === 2 || y === 3) && center(f) >= 1) return grain('ink', 2, f, .2)
  if (side === 1 && y >= 5) return grain('dough', 3, f, .2)
  return shade('wood', 4, f, {grain: .25})
 },
 tanukimuzzle: solid('dough', 3, {grain: .22}),
 tanukiear: f => f.side === 1 && f.y > 0 ? ramps.ink[1] : grain('ink', 3, f, .2),
 tanukileg: solid('ink', 2, {grain: .22}),
 tanukitail: f => ringed(f, 'wood', 4, 'ink', 2),
 // Ladle bowl: polished iron with a bright rim and a darker hollow.
 ladlebowl(f) {
  if (f.side === 4) return rim(f) === 0 ? ramps.iron[4] : grain('iron', 1, f, .3)
  return f.y === 0 ? ramps.iron[4] : grain('iron', 3, f, .3)
 },
 goat: solid('linen', 4, {grain: .26}),
 goathead: solid('linen', 4, {grain: .2}),
 goatmuzzle: f => f.side === 1 && f.y === 0 && (f.x === 0 || f.x === f.W - 1) ? ramps.pink[0] : shade('linen', 3, f, {grain: .2}),
 goatbeard: f => ramps.linen[(f.x + f.y) % 2 ? 2 : 3],
 goatear: f => f.side === 5 ? ramps.pink[3] : grain('linen', 4, f, .2),
 goatleg: f => f.y >= f.H - 2 ? grain('linen', 3, f, .3) : shade('linen', 4, f, {grain: .22}),
 horn: f => grain('bamboo', f.y === 0 ? 4 : 3, f, .3),
 rooster(f) {
  if (f.side === 5) return grain('dough', 3, f, .2)
  if (f.side < 4 && f.y < 2) return grain('gold', 3, f, .25)
  return shade('bay', 4, f, {grain: .25})
 },
 roosterchest: f => grain('bay', f.y < 2 ? 3 : 2, f, .3),
 // Hackles: gold feathers that darken toward the shoulders.
 roosterhead: f => f.side === 5 ? grain('gold', 2, f, .3) : grain('gold', f.y < 2 ? 4 : 3, f, .3),
 roosterwing(f) {
  if (f.side !== 0 && f.side !== 2) return grain('bay', 3, f, .2)
  if (f.y >= f.H - 2) return ramps.jade[(f.x % 2) + 1]
  return (f.x + f.y) % 4 === 0 ? ramps.bay[2] : grain('bay', f.y < 2 ? 5 : 4, f, .2)
 },
 // Sickle feathers: dark ink with a jade sheen every few texels.
 roostertail: f => f.y % 4 === 1 && f.side < 4 ? ramps.jade[3] : grain('ink', 2, f, .3),
 comb: solid('scarlet', 4, {grain: .25}),
 roosterbeak: f => grain('gold', f.side === 4 ? 4 : 3, f, .2),
 roosterleg: f => grain('gold', 2, f, .15),
 buffalo: solid('ink', 4, {grain: .26}),
 buffalohead: f => f.side === 1 && f.y >= f.H - 3 ? grain('ink', 5, f, .25) : shade('ink', 4, f, {grain: .24}),
 buffalonose: f => f.side === 1 && f.y === 1 && (f.x === 1 || f.x === f.W - 2) ? ramps.ink[0] : shade('ink', 2, f, {grain: .22}),
 buffaloleg: f => f.y >= f.H - 3 ? grain('ink', 2, f, .25) : shade('ink', 4, f, {grain: .24}),
 // Rice sheaf: straw stalks, a scarlet tie at the waist and heavy gold heads on top.
 ricesheaf(f) {
  const {x, y, H, side} = f
  if (side === 4) return grain('gold', 3, f, .35)
  if (side === 5) return grain('bamboo', 3, f, .2)
  if (y < 2) return ramps.gold[(x + y) % 2 ? 4 : 3]
  if (Math.abs(y + .5 - H / 2) < 1) return ramps.scarlet[3]
  return ramps.bamboo[x % 2 ? 5 : 4]
 },
 swallowback: f => f.side === 5 ? grain('linen', 4, f, .2) : shade('iron', 3, f, {grain: .25}),
 swallowhead: f => f.side === 1 && f.y >= 1 ? grain('scarlet', 3, f, .2) : f.side === 5 ? ramps.linen[4] : shade('iron', 3, f, {grain: .25}),
 // Kite wing: a bamboo spar along the middle, gold binding on the edge and red paper.
 kitewing(f) {
  const {y, H, side} = f
  if (side < 4) return grain('bamboo', 4, f, .2)
  if (side === 5) return grain('linen', 3, f, .25)
  if (rim(f) === 0) return ramps.gold[3]
  if (y === H >> 1) return ramps.bamboo[5]
  return grain('scarlet', 3, f, .25)
 },
 swallowtail: solid('iron', 2, {grain: .25}),
 tailribbon: f => ramps.scarlet[f.y % 3 ? 3 : 4 - f.x % 2]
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
function dumpling(f, i) {
 const {side, x, y, W} = f, X = Math.abs(x + .5 - W / 2)
 if (side === 1) {
  if (X > 5 && y > 5 && y < 8) return ramps.pink[3]
  if (i !== 0 && X < 2 && y === 6 || X < 1 && y === 7 && i !== 0) return ramps.scarlet[y === 6 ? 3 : 4]
  if (i === 0 && (y === 6 && X > 1 && X < 2 || y === 7 && X < 1)) return ramps.wood[1]
 }
 return cream(f)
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
export function color(paint, face) {
 const [style, option] = paint.split(':')
 if (style === 'frame') return frame(face, option)
 if (style === 'dumpling') return dumpling(face, Number(option))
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
export function paint({bones}) {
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
    const hex = color(paint, {side, x, y, W, H})
    if (!hex && !cutouts.has(paint)) throw Error('No color for ' + [paint, side, x, y, W, H])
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
