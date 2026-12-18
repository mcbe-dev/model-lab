const bolts = `
......#####
.....#####.
....#####..
...#####...
..######...
.##########
##########.
....#####..
...#####...
...####....
..####.....
..###......
.###.......
.##........
.#.........

...####
..####.
.####..
.######
######.
..####.
..###..
.###...
.##....
.#.....

..###
.###.
.####
####.
..##.
.##..
.#...

.##
.#.
###
.#.
#..
`.trim().split('\n\n').map(block => block.split('\n'))

export function bolt(W, H, margin = 1) {
 const rows = bolts.find(b => b[0].length + 2 * margin <= W && b.length + 2 * margin <= H)
 if (!rows) return () => 0
 const left = Math.floor((W - rows[0].length) / 2), top = Math.floor((H - rows.length) / 2)
 const at = (x, y) => rows[y - top]?.[x - left] === '#'
 return (x, y) => at(x, y) ? 1 - (y - top) / rows.length : at(x - 1, y - 1) ? -1 : 0
}
