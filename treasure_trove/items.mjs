// The twelve keys: 16 x 16 icons and the models a player holds.
import {PNG} from 'pngjs'
import {ramps} from './brushes.mjs'

// An icon is a 16 x 16 letter grid. A dot stays empty, and the build traces a dark one-pixel outline.
export function keyIcon({id, icon: {keys, rows, outline = ramps.iron[0]}}) {
 const grid = rows.trim().split('\n').map(row => row.trim())
 if (grid.length !== 16 || grid.some(row => row.length !== 16)) throw Error(id + ' key icon must be 16 x 16')
 const solid = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 16 && grid[y][x] !== '.'
 const image = new PNG({width: 16, height: 16})
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  let hex
  if (solid(x, y)) {
   hex = keys[grid[y][x]]
   if (!hex) throw Error(id + ' key icon has no color for ' + grid[y][x])
  } else if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) hex = outline
  if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * (y * 16 + x))
 }
 return image
}

// The fist closes around the collar at the origin. The bit points away from the player and the bow hangs behind.
const rest = {third: {rotation: [-75, 0, 0], position: [0, 0, 0]}, first: {rotation: [-50, 25, 12], position: [-1, 2, 0]}}
export const holdPose = key => ({third: {...rest.third, ...key.hold?.third}, first: {...rest.first, ...key.hold?.first}})
export function holdClip(key) {
 const {third, first} = holdPose(key)
 const either = channel => third[channel].map((v, i) => v === first[channel][i] ? v : 'c.is_first_person ? ' + first[channel][i] + ' : ' + v)
 return {loop: true, bones: {grip_root: {rotation: either('rotation'), position: either('position')}}}
}
