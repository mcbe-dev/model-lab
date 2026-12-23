import {ramps, metal, noise, pick, rim, rivet, molten} from './brushes.mjs'

// Finishes shared by the later creatures. They follow the machines: framed fire windows,
// riveted straps, hinged joints and enamel with an ivory edge.
const {iron, slate, steel, red, ivory, lava} = ramps

// Upright bars sit in mirrored columns, so a window of any width reads straight.
export function barred(x, width) {
 const count = Math.round((width + 1) / 3) - 1
 for (let i = 0; i < count; i++) {
  const at = (i + 1) * (width + 1) / (count + 1) - 1
  if (x === Math.floor(at) || x === Math.ceil(at)) return true
 }
 return false
}
// Firebox door: steel frame with corner bolts, a shaded lintel and coals that burn hottest at the sill.
export function stove(f) {
 const {x, y, W, H, side} = f
 if (side !== 1) return metal(steel, 2, f)
 if (rim(f) === 0) {
  if ((x === 0 || x === W - 1) && (y === 0 || y === H - 1)) return iron[1]
  return pick(steel, (y === 0 || x === 0 ? 4 : y === H - 1 || x === W - 1 ? 2 : 3) + (noise(x, y, f, 5) > .7 ? 1 : 0))
 }
 if (y === 1) return iron[(x + 1) % 2]
 if (barred(x - 1, W - 2)) return iron[y % 3 ? 1 : 2]
 const depth = (y - 1) / (H - 3), off = Math.abs(x + .5 - W / 2) / W
 return molten(f, 1.6 + 3.9 * depth - 2.4 * off)
}
// Riveted strap: bolts every fourth pixel on a dark-edged steel band.
export function strap(f) {
 const {x, y, W, H, side} = f
 if (side === 5) return metal(steel, 1, f)
 const along = W >= H ? x : y, across = W >= H ? y : x, span = W >= H ? W : H, wide = Math.min(W, H)
 const start = Math.floor((span - 1) % 4 / 2)
 if (across === Math.floor((wide - 1) / 2) && (along - start) % 4 === 0) return steel[5]
 if (across === Math.floor((wide - 1) / 2) && (along - start) % 4 === 1) return steel[0]
 return metal(steel, across === wide - 1 && wide > 1 ? 1 : 2, f)
}
// Enamel plate with a bright ivory lip along its lower edge.
export function trim(f) {
 const {x, y, W, H, side} = f
 if (side < 4 && y === H - 1) return pick(ivory, 2 + (noise(x, y, f, side) > .6 ? 1 : 0))
 return rivet({...f, H: H - 1}, steel[4], red[0]) ?? metal(red, 3, {...f, H: H - 1})
}
// Hinge pin: a dark ring around a bright bolt on the outer faces.
export function joint(f) {
 const {x, y, W, H, side} = f
 if (side !== 0 && side !== 2) return metal(steel, 1, f)
 const edge = rim(f), corner = (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
 if (corner) return iron[2]
 if (edge === 0) return steel[y === 0 ? 4 : 2]
 if (edge === 1 && W > 4 && H > 4) return iron[1]
 return steel[x <= W / 2 && y <= H / 2 ? 5 : 3]
}
// Dark socket with one hot iris; the pupil column faces the nose.
export function lens(f, inner) {
 const {x, y, W, side} = f
 if (side !== 1) return iron[(x + y) % 2]
 const near = inner > 0 ? x : W - 1 - x
 return near === 0 && W > 2 ? iron[0] : y === 0 ? lava[5] : lava[4]
}
export function nose(f) {
 const {x, y, side} = f
 if (side === 4 && x === 1 && y === 0) return slate[4]
 return iron[noise(x, y, f, side) > .6 ? 1 : 0]
}
// Cast paw: two dark grooves split three toes.
export function paw(f) {
 const {x, y, W, H, side} = f
 if (W > 3 && (side === 1 && y > 0 || side === 4 && y > H - 3) && (W % 2 ? x % 2 === 1 : x === Math.floor(W / 3) || x === W - 1 - Math.floor(W / 3))) return iron[1]
 return metal(slate, 3, f)
}
