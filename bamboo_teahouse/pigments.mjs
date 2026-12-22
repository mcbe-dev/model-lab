// The palette and the texel helpers every coat is written with.
// A face is {side, x, y, W, H}: sides 0-3 run right, front, left, back; 4 is the top and 5 the bottom.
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

export function cluster(x, y, W, H, seed = 0, cell = 2) {
 const row = Math.floor(y / cell)
 const n = Math.sin(Math.floor((x + row % 2) / cell) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed) * 43758.5453
 return n - Math.floor(n)
}
export const clamp = (n, max) => Math.max(0, Math.min(max, Math.round(n)))
export const rim = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
// Material texture: two-texel clusters one step above or below the base tone, so no face reads as one flat color.
export function grain(name, base, f, spread = .22, cell = 2, seed = 0) {
 const n = cluster(f.x, f.y, f.W, f.H, f.side * 7 + seed, cell), last = ramps[name].length - 1
 return ramps[name][clamp(base + (n > 1 - spread ? 1 : n < spread ? -1 : 0), last)]
}

export function shade(name, base, f, {lift = 0, grain = .22} = {}) {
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
export const solid = (name, base, options) => f => shade(name, base, f, options)
export const gold = solid('gold', 3), scarlet = solid('scarlet', 3), linen = solid('linen', 4), cream = solid('dough', 4)
export const fur = solid('ink', 2), jade = solid('jade', 3), hide = solid('hide', 3), bamboo = solid('bamboo', 4)

export function bordered(f, ground, border = gold, width = 1) {
 return rim(f) < width ? border(f) : ground(f)
}
// Distance of a texel from the middle column of its face.
export const center = ({x, W}) => Math.abs(x + .5 - W / 2)
// Rings run across the length of a tail segment and stay centered so they line up on every side.
export function ringed(f, name, base, dark, darkTone) {
 const {x, y, W, H, side} = f, along = side === 0 || side === 2 ? x : side > 3 ? y : -1
 const length = side === 0 || side === 2 ? W : H
 if (along >= 0 && Math.abs(along + .5 - length / 2) < 1.5) return grain(dark, darkTone, f, .2)
 return shade(name, base, f, {grain: .22})
}

// One repeatable random number per texel, column or cell.
export function hash(x, y = 0, seed = 0) {
 const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
 return n - Math.floor(n)
}
// Fur: a quiet field with a few short strokes that lie along the coat, a lit upper edge and a soft shadow at the hem.
// Large coats read as hair instead of camouflage because no stroke is wider than one texel.
export function pelt(name, base, f, {strokes = .13, long = 3, seed = 0, edges = true} = {}) {
 const {x, y, W, H, side} = f, last = ramps[name].length - 1, key = side * 17 + W + seed
 const cell = Math.floor((y + Math.floor(hash(x, 1, key) * long)) / long), n = hash(x, cell, key)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (edges && side < 4) {
  if (y === 0 && H > 2) tone = base + 1
  else if (y === H - 1 && H > 3) tone = base - (n < .7 ? 1 : 0)
 }
 return ramps[name][clamp(side === 5 ? tone - 1 : tone, last)]
}
// The uneven border where one coat color runs into the next: adds 0 to `deep` texels, column by column.
export const jag = (at, deep = 1, seed = 0) => Math.floor(hash(at, 5, seed) * (deep + 1))
