import {ramps, noise, metal, rim} from './brushes.mjs'

// Round tires for the karts and the drill buggy.
// Four bars crossed at 45 degrees fill a true octagon when each bar is as thick as the
// octagon's side, so the tread stays closed on every turn. The diagonal pair sits half a
// unit inside the sidewall to keep the faces apart. Set the axle a quarter unit above half
// the tire size: the corners then clear the floor while the wheel turns.
const {iron, slate, steel, ivory, copper, gold, red} = ramps
export const octagon = size => Math.round(size * Math.tan(Math.PI / 8))

export function tire(box, x, y, z, w, size, out, {hub = 0, cap = Math.max(2, octagon(size) - (size > 12 ? 2 : 1))} = {}) {
 const k = octagon(size), paint = 'tire:' + size
 box(paint + ':1', x, y, z, w, size, k)
 box(paint, x, y, z, w, k, size)
 for (const pitch of [45, -45]) box(paint, x, y, z, w - 1, k, size, {pitch})
 box('hub:' + hub, x + out * (w / 2 + .5), y, z, 1, cap, cap)
}

export const wheelStyles = {
 // Rubber at both ends of a bar, a bright rim and a dark dish on the sidewall, and grooved tread
 // on the outside. `size` is the tire diameter. `mark` chalks one end so the spin shows.
 tire(f, size, mark = 0) {
  const {x, y, W, H, side} = f
  const n = noise(x, y, f, side + 5)
  if (side === 0 || side === 2) {
   const along = H > W ? y : x, across = H > W ? x : y, wall = size > 12 ? 3 : 2
   const edge = size / 2 - Math.abs(along + .5 - size / 2)
   if (mark && along < wall && Math.abs(across + .5 - Math.min(W, H) / 2) < 1) return ivory[n > .6 ? 4 : 3]
   if (edge < 1) return slate[n > .6 ? 2 : 1]
   if (edge < wall) return slate[n > .72 ? 3 : 2]
   if (edge < wall + 1) return steel[n > .6 ? 4 : 3]
   return iron[n > .6 ? 2 : 1]
  }
  if (y === 0 || y === H - 1) return iron[n > .5 ? 2 : 1]
  if (W > 3 && x === (y % 2 ? 1 : W - 2)) return iron[2]
  return slate[n > .7 ? 3 : n < .25 ? 1 : 2]
 },
 // A steel cap lit from above around one nut: copper, gold, red or ivory.
 hub(f, tint = 0) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return metal(steel, 2, f)
  if (rim(f) > 0) return [copper, gold, red, ivory][tint][y < H / 2 ? 4 : 2]
  const corner = (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
  return steel[corner ? 1 : y === 0 ? 5 : y === H - 1 ? 2 : 3]
 }
}
