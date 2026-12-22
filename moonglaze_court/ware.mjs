// Blue-and-white ware and lamps for the machines and karts, so a broad face is never bare porcelain.
// Like the `paints` of a member's module, this takes the painting tools of paint.mjs.
const middle = ({x, y, W, H}) => [Math.floor(Math.abs(x + .5 - W / 2)), Math.floor(Math.abs(y + .5 - H / 2))]
const brushwork = [`
.###...###.
#...#.#...#
#.#..#..#.#
#.##.#.##.#
.#...#...#.
..###.###..`, `
.##.##.
#..#..#
#.#.#.#
.#...#.
..###..`].map(art => art.trim().split('\n'))
const seigaiha = ['..####..', '.#....#.', '#..##..#', '#.#..#.#']
const corner = ({x, y, W, H}) => (x === 0 || x === W - 1) && (y === 0 || y === H - 1)

export function ware({ramps, clamp, edgeOf, stone, glaze, gilt, moonlight}) {
 return {
  // A lit window behind a cobalt grid in a gilt frame, for cabins and lantern sides.
  lattice(f) {
   const {W, H, side} = f, edge = edgeOf(f)
   if (side > 3 || W < 4 || H < 4) return gilt(f, 2)
   if (edge === 0) return corner(f) ? ramps.gold[5] : gilt(f, 3)
   const [column, row] = middle(f)
   if (column % 3 === 1 || row % 3 === 1) return ramps.cobalt[row % 3 === 1 ? 1 : 2]
   return moonlight(f, .5)
  },
  // A headlamp: moonlight in a gilt bezel with its corners cut. Every other side is gilt.
  lens(f) {
   const {x, y, W, H, side} = f, edge = edgeOf(f)
   if (side !== 1 || W < 3 || H < 3) return side === 1 ? ramps.glow[4 + (x + y) % 2] : gilt(f, 2)
   if (corner(f)) return ramps.gold[1]
   if (edge === 0 && Math.min(W, H) > 4) return gilt(f, y === H - 1 ? 2 : 4)
   const far = Math.hypot((x + .5 - W / 2) / W * 2, (y + .5 - H * .45) / H * 2)
   return ramps.glow[clamp(5.4 - far * 2.6, 5)]
  },
  // A meander band painted in cobalt between two porcelain rims.
  fret(f) {
   const {x, y, W, H, side} = f
   if (side > 3 || H < 3) return stone(f, 1)
   const top = Math.floor((H - 3) / 2), at = (Math.floor(x - W / 2) % 4 + 4) % 4
   const mark = ['###.', '#.#.', '#.##'][y - top]?.[at]
   if (mark === '#') return ramps.cobalt[y === top ? 3 : 2]
   if (y === top - 2 || y === top + 4) return ramps.cobalt[2]
   return stone(f, 1)
  },
  // Rows of arched waves in porcelain on cobalt, for hulls and skirts.
  waves(f) {
   const {x, y, W, H, side} = f
   if (side > 3 || H < 3) return glaze(f)
   if (y === 0) return ramps.marble[7]
   const row = Math.floor((y - 1) / 4), at = (Math.floor(x - W / 2) + row % 2 * 4 + 64) % 8
   if (seigaiha[(y - 1) % 4][at] === '#') return ramps.marble[y > H * .6 ? 5 : 6]
   return glaze({...f, y: Math.max(1, Math.min(H - 2, y)), side: 1})
  },
  // Paired scrolls brushed in cobalt on porcelain. Small faces stay plain.
  brush(f) {
   const {x, y, W, H, side} = f
   const art = brushwork.find(a => a[0].length + (W - a[0].length) % 2 + 1 <= W && a.length + 2 <= H)
   if (side === 5 || !art) return stone(f, 1)
   const wide = art[0].length, pitch = wide + 3, count = Math.max(1, Math.floor((W - 1) / pitch) - (Math.floor((W - 1) / pitch) + W + 1) % 2)
   const left = Math.floor((W - (count * pitch - 3)) / 2), top = Math.floor((H - art.length) / 2)
   const cell = x - left, index = Math.floor(cell / pitch)
   if (index >= 0 && index < count && art[y - top]?.[cell - index * pitch] === '#') return ramps.cobalt[y - top < art.length / 2 ? 3 : 2]
   if (side < 4 && y === H - 2 && y > top + art.length) return ramps.cobalt[x % 2 ? 3 : 2]
   return stone(f, 1)
  }
 }
}
