const {atan2, hypot, round, max, PI} = Math
const degrees = 180 / PI
// `limb` lays a box along the line between two points, such as two joints of a leg. `over` lengthens it past them.
export const limb = box => (paint, [x0, y0, z0], [x1, y1, z1], w, d, over = 0) => {
 const up = y1 < y0 ? -1 : 1, [x, y, z] = [x1 - x0, y1 - y0, z1 - z0].map(v => v * up)
 box(paint, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, w, max(1, round(hypot(x, y, z) + over)), d, {
  pitch: atan2(z, hypot(x, y)) * degrees, roll: -atan2(x, y) * degrees
 })
}
