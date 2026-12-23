// Paints only the race karts use. Each takes a face of a box and returns a tone.
import {ramps} from '../tones.mjs'

const {abs, hypot, max, min, round, sin} = Math
const pick = (tones, n) => tones[max(0, min(5, round(n)))]
const grain = (x, y, seed = 0) => {
 const n = sin(x * 12.9 + y * 78.2 + seed * 37.7) * 43758.5453
 return n - Math.floor(n)
}
const flank = side => side === 0 || side === 2

export const kartPaints = {
 // One block of a tread ring: lugs across the tread, a worn shoulder and a dark bead.
 tyre(f) {
  if (f.side === 4) return pick(ramps.ink, (f.y % 3 === 0 ? 4 : 2) + (grain(f.x, f.y, f.W) > .7 ? 1 : 0))
  if (f.side === 5) return ramps.ink[grain(f.x, f.y, 3) > .6 ? 1 : 0]
  return flank(f.side) ? ramps.ink[f.y ? 1 : f.x % 3 === 1 ? 4 : 3] : ramps.ink[f.y ? 1 : 2]
 },
 // The same block with a cream wall around the bead.
 whitewall(f) {
  if (flank(f.side) && f.y) return ramps.cream[f.x % 2 ? 4 : 3]
  return kartPaints.tyre(f)
 },
 // Enamel wheel disc with four cream spokes, so the spin reads at a distance.
 hub(f) {
  if (!flank(f.side)) return ramps.ink[grain(f.x, f.y, 5) > .6 ? 2 : 1]
  const x = f.x + .5 - f.W / 2, y = f.y + .5 - f.H / 2
  if (hypot(x, y) > f.W / 2 - .4) return ramps.ink[1]
  if (min(abs(x), abs(y)) < 1) return ramps.cream[y < 0 ? 5 : 3]
  return ramps.red[y < 0 ? 4 : 2]
 },
 // A radiator: upright brass slats over a dark core.
 grille(f) {
  if (f.side !== 1) return pick(ramps.gold, (f.side === 4 ? 4 : 2) + (grain(f.x, f.y, 1) > .65 ? 1 : 0))
  if (f.x === 0 || f.x === f.W - 1 || f.y === 0 || f.y === f.H - 1) return ramps.gold[f.y ? 3 : 5]
  return f.x % 2 ? ramps.ink[1] : ramps.gold[f.y % 3 ? 2 : 3]
 },
 // Coil spring wound around a damper.
 coil: f => f.side > 3 ? ramps.slate[2] : f.y % 2 ? ramps.ink[1] : ramps.gold[f.x ? 3 : 4]
}

// The inside of a bay, darker toward the back and streaked with soot.
export const kartMarks = {
 recess: ({x, y, H}) => ramps.ink[(y > H / 2 ? 0 : 1) + (grain(x, y >> 1, 9) > .62 ? 1 : 0)]
}
