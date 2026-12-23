// Shared color ramps, from shadow to highlight, and the texel helpers behind every paint style.
const ramp = hexes => hexes.split(' ')
export const ramps = {
 gold: ramp('4a210c 7c3f10 ae661a d98f28 f3b83e fcd96c fff3ae'),
 brass: ramp('35240f 5a4019 82632a ae883a d3b055 eed587 fbefc0'),
 copper: ramp('43190f 6b2c18 954624 bd6431 dc874a f3b47c'),
 iron: ramp('12131b 1b1d28 282b38 383c4b 4d5262 686f82'),
 steel: ramp('383e4b 525a69 707a8a 939eae b8c3cf dce4ea'),
 silver: ramp('454c60 697289 919cb1 b7c3d3 dbe5ee f8fcff'),
 oak: ramp('24140c 3a2112 55331a 734823 916131 b07f48'),
 ivory: ramp('6b5442 98805f c3aa84 e2cda6 f4e6c8 fffaec'),
 stone: ramp('1e1f29 2c2e3a 3f424f 555966 70757f 8f949b'),
 velvet: ramp('10080f 1c0d1a 2b1427 3e1d38 54294b 6d3a61')
}

// These colors glow. The number beside each one is its alpha in the resource pack: entity_emissive_alpha
// treats a low alpha as strong emission. No other surface may reuse them.
const alphas = [196, 160, 124, 92, 64, 40]
export const glows = {
 ember: ramp('a8300a d85a0e f4861a fcb030 fed65a fff1a8'),
 aqua: ramp('0b7a8e 12a3b2 2acbcf 60e9e3 a6f9ef e5fffa'),
 azure: ramp('1650a6 1f78d2 36a3f0 6ccbfb aeebff e9fbff'),
 violet: ramp('5817a4 7d2ad0 a34cef c57cfb e1afff f7e3ff'),
 aurora: ramp('0b7650 13a368 2dcb85 65e9a7 a7f9cb e7fff1'),
 rose: ramp('a6184a d32c64 ef5080 fb82a2 ffb3c5 ffe5ea')
}
export const luminance = (list = glows) => new Map(Object.values(list).flatMap(tones => tones.map((hex, i) => [hex, alphas[i]])))

const frac = v => v - Math.floor(v)
// Stable random value in 0..1 for a cell. Metals use two-texel cells, so mottling stays larger than a texel.
export function noise(x, y, {W, H}, seed = 0, size = 2) {
 const row = Math.floor(y / size)
 return frac(Math.sin(Math.floor((x + row % 2) / size) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed) * 43758.5453)
}
export const pick = (tones, tone) => tones[Math.max(0, Math.min(tones.length - 1, Math.round(tone)))]
// Distance to the nearest edge of the face, and distance from its center.
export const rim = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
export const reach = ({x, y, W, H}, cx = W / 2, cy = H / 2) => Math.hypot(x + .5 - cx, y + .5 - cy)

// Mottled metal, enamel or lacquer: a light upper edge, a dark lower edge and quiet ends.
export function metal(tones, base, f, seed = 0) {
 const {x, y, W, H, side} = f
 const n = noise(x, y, f, side + seed)
 let tone = base + (n > .76 ? 1 : n < .22 ? -1 : 0)
 if (side < 4) {
  if (y === 0) tone = base + (n > .5 ? 2 : 1)
  else if (y === H - 1 && H > 2) tone = base - 1
  if ((x === 0 || x === W - 1) && W > 4 && y > 0) tone = base - (n > .5 ? 1 : 0)
 } else if (side === 4) tone += x === 0 || y === H - 1 ? 2 : 1
 else tone -= 1
 return pick(tones, tone)
}
// Polished metal adds a slanted streak to metal(). Use it for gold, silver and glass-smooth enamel.
export function polish(tones, base, f, seed = 0) {
 const {x, y, W, H, side} = f
 const streak = side !== 5 && W > 3 && H > 2 && ((x + y + seed) % 9 === 3 || (x + y + seed) % 9 === 4) && noise(x, y, f, seed + 5, 3) > .3
 return metal(tones, base + (streak ? 1 : 0), f, seed)
}
// Corner studs with a light head and a shadow. Returns undefined elsewhere, so chain it with ??.
export function rivet({x, y, W, H, side}, bright, dark, inset = 1) {
 if (W < 5 || H < 4 || side === 5) return
 const dx = Math.min(x, W - 1 - x) - inset, dy = Math.min(y, H - 1 - y) - Math.min(inset, Math.floor((H - 1) / 2))
 if (dx === 0 && dy === 0) return bright
 if (dx === 0 && dy === 1 && H > 5 || dx === 1 && dy === 0 && W > 6) return dark
}
// Light pours out of the middle of a window. `heat` is the tone at the center.
export const shine = (tones, heat, f, spread = .7, cy = f.H / 2) => pick(tones, heat - reach(f, f.W / 2, cy) * spread + (noise(f.x, f.y, f, f.side * 3 + 11) - .5) * 1.8)
// A cut stone: a light table, bright upper-left facets and a dark lower-right half.
export function facet(tones, f, seed = 0) {
 const {x, y, W, H, side} = f
 const edge = rim(f), lit = (W - 1 - x) / W + (H - 1 - y) / H
 const base = side === 4 ? 4 : side === 5 ? 1 : 3
 if (W < 3 || H < 3) return pick(tones, base + (lit > 1.1 ? 1 : lit < .7 ? -1 : 0))
 if (edge === 0) return pick(tones, base + (lit > 1.15 ? 1 : lit < .85 ? -2 : -1))
 if (edge === 1 && (x === 1 && y === 1)) return pick(tones, 5)
 return pick(tones, base + (lit > 1.2 ? 1 : lit < .7 ? -1 : 0) - (noise(x, y, f, side + seed) < .18 ? 1 : 0))
}
export const slant = (x, y, width = 3) => ((x + y) % (2 * width) + 2 * width) % (2 * width) < width

// Pixel stamp. `rows` is a letter grid; a dot or a space leaves the surface alone. It is centered unless
// `at` gives its upper-left texel.
export function stamp(f, rows, key, at) {
 const grid = typeof rows === 'string' ? rows.trim().split('\n').map(row => row.trim()) : rows
 const [left, top] = at ?? [Math.floor((f.W - grid[0].length) / 2), Math.floor((f.H - grid.length) / 2)]
 const mark = grid[f.y - top]?.[f.x - left]
 if (!mark || mark === '.' || mark === ' ') return
 if (!key[mark]) throw Error('No color for ' + mark)
 return key[mark]
}
