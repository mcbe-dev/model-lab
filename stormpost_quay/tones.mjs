// The color ramps of the quay, dark to light, and the shading every paint is built from. A face is
// {side, x, y, W, H}: sides 0 and 2 are the flanks, 1 the front, 3 the back, 4 the top and 5 the bottom.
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

export function cluster(x, y, W, H, seed = 0) {
 const row = Math.floor((y + seed) / 2)
 const n = Math.sin((Math.floor((x + row % 2) / 2) * 12.9 + row * 78.2 + W * 3.7 + H * 1.9 + seed)) * 43758.5453
 return n - Math.floor(n)
}
export const clamp = (n, max = 5) => Math.max(0, Math.min(max, Math.round(n)))
export const edge = ({x, y, W, H}) => Math.min(x, y, W - 1 - x, H - 1 - y)
export const rivet = ({x, y, W, H, side}, hex) => side < 4 && W >= 5 && H >= 5 && (x === 1 || x === W - 2) && (y === 1 || y === H - 2) ? hex : undefined

export function surface(tones, f, lift = 0) {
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
