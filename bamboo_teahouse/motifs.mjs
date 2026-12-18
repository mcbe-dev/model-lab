const grid = art => art.trim().split('\n').map(row => row.trim())
const draw = (art, x, y) => art[y]?.[x] === '#'

const blossoms = {
 3: grid(`
  .#.
  #.#
  .#.`),
 5: grid(`
  ..#..
  .###.
  ##.##
  .###.
  ..#..`),
 6: grid(`
  ..##..
  ..##..
  ##..##
  ##..##
  ..##..
  ..##..`),
 9: grid(`
  ...###...
  ...###...
  ...###...
  ###...###
  ###...###
  ###...###
  ...###...
  ...###...
  ...###...`)
}
const spirals = {
 5: grid(`
  #####
  #...#
  #.#.#
  #.###
  #....`),
 7: grid(`
  #######
  #.....#
  #.###.#
  #.#.#.#
  #.#...#
  #.#####
  #......`)
}
export const bun = grid(`
 ....####....
 ...######...
 ..##.##.##..
 .###.##.###.
 .##.####.##.
 ####.##.####
 ############
 .##########.`)

export function blossom(x, y, W, H, size) {
 const limit = size ?? Math.min(W, H)
 const fit = Object.keys(blossoms).map(Number).filter(n => n <= limit && n % 2 === W % 2).at(-1)
 return fit ? draw(blossoms[fit], x - (W - fit) / 2, y - Math.floor((H - fit) / 2)) : false
}
export function spiral(x, y, size = 5, flip = false) {
 return draw(spirals[size], flip ? size - 1 - x : x, y)
}
export const stamp = (art, x, y, W, top) => draw(art, x - Math.floor((W - art[0].length) / 2), y - top)
