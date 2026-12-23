// Fur, feathers and eyes for the crew. The rules paint in model space: they read the rest position of a texel, so a
// sock, a saddle or a pale belly runs on from one box to the next. A creature wraps one in its `coats`.
import {ramps, clamp} from '../tones.mjs'

const {floor, sin} = Math
export const ramp = hexes => hexes.split(' ')
export const tone = (tones, level) => (typeof tones === 'string' ? ramps[tones] : tones)[clamp(level)]
// One repeatable random number from 0 to 1.
export function hash(x, y = 0, seed = 0) {
 const n = sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
 return n - floor(n)
}
const mod = (a, n) => ((a % n) + n) % n
export const world = rule => Object.assign(rule, {world: true})

// `region(x, y, z, face, args)` answers [tones, level] for a rest position, such as ['orange', 3]. Fur lies down and
// back in locks. Some have a lit root and some a dark tip, and two regions meet in a ragged edge of the same locks.
//   wide, long  size of a lock in texels     jag    how far the edge of a region strays
//   slant       backward lean on the flanks  crisp  strength of the lit upper and shaded lower edge of a box
//   grain       size of the small steps between single texels
export const fur = (region, {seed = 0, wide = 2, long = 5, jag = 1.5, slant = .35, crisp = 1, grain = 1.15} = {}) => world((face, args) => {
 const {side, x, y, W, H, at: [px, py, pz]} = face, flat = side > 3
 const lock = floor((flat || side % 2 ? px : pz + slant * py) / wide), run = (flat ? pz : -py) + hash(lock, flat ? 7 : 3, seed) * long
 const part = floor(mod(run, long)), mood = hash(lock, floor(run / long), seed + 5), jut = (hash(lock, 11, seed) - .5) * 2 * jag
 const [tones, level] = region(px, flat ? py : py + jut, flat ? pz - jut : pz, face, args)
 let lit = level + (mood > .66 && part < 3 ? 1 : mood < .3 && part > long - 4 ? -1 : 0) + (hash(floor(px + .5 * pz), floor((flat ? pz : py) + .5 * px), seed + 9) - .5) * grain
 if (side === 5) lit -= 1
 else if (!flat && H > 2) lit += y === 0 ? crisp : y === H - 1 ? -crisp : 0
 if (!flat && W > 3 && (x === 0 || x === W - 1)) lit -= .5 * crisp
 return tone(tones, lit)
})

// Feathers in overlapping rows: a light rim on every scale and a dark gap under it.
export const plumage = (region, {seed = 0, wide = 4, tall = 3, slant = .4} = {}) => world((face, args) => {
 const {side, y, H, at: [px, py, pz]} = face, flat = side > 3
 const down = (flat ? pz : -py) + 400, row = floor(down / tall), part = floor(mod(down, tall))
 const across = (flat || side % 2 ? px : pz + slant * py) + 400 + (row % 2) * wide / 2, place = floor(mod(across, wide))
 const [tones, level] = region(px, py, pz, face, args)
 let lit = level + (hash(floor(across / wide), row, seed) > .7 ? .6 : 0)
 if (part === tall - 1) lit += place === 0 ? -1.4 : 1
 else if (place === 0) lit -= .7
 if (side === 5) lit -= 1
 else if (!flat && H > 3 && y === H - 1) lit -= 1
 return tone(tones, lit)
})

// Smooth wet skin: broad soft bands that follow the height, and a few bright flecks near the top.
export const hide = (region, {seed = 0, fleck = .08} = {}) => world((face, args) => {
 const {side, y, H, at: [px, py, pz]} = face, [tones, level] = region(px, py, pz, face, args)
 const n = hash(floor((side % 2 || side > 3 ? px : pz) / 2), floor((side > 3 ? pz : py) / 2), seed)
 let lit = level + (n > 1 - fleck ? 1 : n < .16 ? -1 : 0)
 if (side === 5) lit -= 1
 else if (side < 4 && H > 2) lit += y === 0 ? 1 : y === H - 1 ? -1 : 0
 return tone(tones, lit)
})

// An eye on the front of a head: a dark ball, a glint in the outer upper corner and a warm rim of iris below.
export const eye = (iris = '9a6230', {dark = '15111b', lit = 'ffffff'} = {}) => world(({side, x, y, W, H, at}) => {
 if (side !== 1) return dark
 const outer = at[0] < 0 ? x : W - 1 - x
 return y === 0 && outer === 0 ? lit : y === H - 1 && H > 2 ? iris : dark
})
// A paw or a foot: dark gaps part the toes on the front.
export const paw = (tones, level = 3, toes = 3) => ({side, x, y, W, H}) => {
 const gap = side === 1 && y >= H - 2 && toes > 1 && W > toes && (x + 1) % Math.round(W / toes) === 0 && x < W - 1
 return tone(tones, gap ? 0 : level + (side === 4 || y === 0 ? 1 : side === 5 ? -2 : y === H - 1 && H > 1 ? -1 : 0) - (hash(x, y, side) < .18 ? 1 : 0))
}
