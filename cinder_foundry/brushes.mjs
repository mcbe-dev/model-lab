// Color ramps from shadow to highlight, and the texel helpers that every paint style builds on.
const ramp = hexes => hexes.split(' ')
export const ramps = {
 iron: ramp('16121a 201b24 2b252f 38313c 474049 5a525c'),
 slate: ramp('2a2530 3a3440 4b4450 5d5662 716a76 88818c'),
 steel: ramp('47444c 605d66 7b7880 96939a b0adb2 d0cdce'),
 red: ramp('2e0e14 4a161a 6a2022 8a2e2c a53e36 c05648'),
 ivory: ramp('6e4e3c 9c7650 c69e6c e2c08c f2d9a8 fcecc8'),
 copper: ramp('4a2416 6e381e 94502a b86e3a d8924e'),
 wood: ramp('24140f 3a2016 54301d 704428 8c5a34'),
 brick: ramp('1e1216 4c1c1c 66281f 7e3628 964634'),
 bill: ramp('8c3c10 c05c18 e0802a f4a648'),
 water: ramp('1c5c98 2c88c8 54bcec 9ce4fa d8f8ff'),
 smoke: ramp('4a3a46 5e4c58 745f6b 8c7680'),
 steam: ramp('9fb2be b9c8d2 d2dde4 e8eef0'),
 lava: ramp('a62608 d24408 ee660c fa8e16 fdb626 fed84a fff2a0'),
 gold: ramp('b45a0c de8418 f6a828 fcc844 ffe478 fff6bc')
}
const {iron, steel, ivory, lava} = ramps

export function noise(x, y, {W, H}, seed = 0, size = 2) {
 const row = Math.floor(y / size)
 const n = Math.sin(Math.floor((x + row % 2) / size) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed) * 43758.5453
 return n - Math.floor(n)
}
export const pick = (colors, tone) => colors[Math.max(0, Math.min(colors.length - 1, Math.round(tone)))]
export const rim = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)

export function metal(colors, base, f, seed = 0) {
 const {x, y, W, H, side} = f
 if (f.still) return still(colors, base, f, seed)
 const n = noise(x, y, f, side + seed)
 let tone = base + (n > .76 ? 1 : n < .22 ? -1 : 0)
 if (side < 4) {
  if (y === 0) tone = base + (n > .5 ? 2 : 1)
  else if (y === H - 1 && H > 2) tone = base - 1
  if ((x === 0 || x === W - 1) && W > 4 && y > 0) tone = base - (n > .5 ? 1 : 0)
 } else if (side === 4) tone += x === 0 || y === H - 1 ? 2 : 1
 else tone -= 1
 return pick(colors, tone)
}
// Blocks and held items keep the same 2-texel mottling as creatures, but the top stays at the side
// tone with only a light stroke on its left and lower edge, because the game shades each face itself.
export function still(colors, base, f, seed) {
 const {x, y, W, H, side} = f
 if (side !== 4) return metal(colors, base, {...f, still: false}, seed)
 const n = noise(x, y, f, side + seed)
 return pick(colors, base + (n > .76 ? 1 : n < .22 ? -1 : 0) + (x === 0 || y === H - 1 ? 1 : 0))
}
export function rivet({x, y, W, H, side}, bright = steel[5], dark = iron[0]) {
 if (W < 6 || H < 4 || side === 5) return
 const size = W >= 14 && H >= 10 ? 2 : 1, inset = H < 6 ? Math.floor((H - size) / 2) : 1
 const dx = Math.min(x, W - 1 - x) - 1, dy = Math.min(y, H - 1 - y) - inset
 if (dx >= 0 && dx < size && dy >= 0 && dy < size) return dx === 0 || dy === 0 ? bright : steel[3]
 if (dx === size && dy >= 0 && dy < size) return dark
}
export const slant = (x, y) => ((x + y) % 6 + 6) % 6 < 3
export const stripe = (x, y, f) => slant(x, y) ? pick(ivory, 4 - (noise(x, y, f) < .25 ? 1 : 0) - (f.y >= f.H - 2 ? 1 : 0)) : pick(iron, noise(x, y, f) > .7 ? 2 : 1)
export function molten(f, heat) {
 return pick(lava, heat + (noise(f.x, f.y, f, f.side * 3 + 11) - .5) * 2.6)
}
export function bars(f, inset) {
 const {x, y, W, H} = f
 const gap = (x - inset) % 4 === 3
 if (gap) return iron[noise(x, y, f) > .5 ? 1 : 0]
 const depth = (y - inset + .5) / (H - 2 * inset)
 const center = 1 - Math.abs(x + .5 - W / 2) / W
 return molten(f, 1.2 + 3.6 * Math.sin(Math.PI * Math.min(1, depth * .85 + .12)) * center + .5)
}
