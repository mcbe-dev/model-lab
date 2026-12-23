// Faces drawn by hand, one character per texel. `drawn` lays the rows over a base paint and returns a coat:
//   coats: {muzzle: drawn('cream', {front: `
//    ..kk..
//    .p..p.`}, {k: 'ink:0', p: 'pink:3'})}
// Rows run from the top of the face down and must match its size. A dot keeps the base and an underscore leaves a
// texel of a box without width clear. A row of a side runs from the front edge to the back, and the last row of a top
// is its front edge. The key names a ramp and a step from 0, the darkest, to 5.
import {ramps, surface} from './tones.mjs'

const places = {right: [0], front: [1], left: [2], back: [3], top: [4], bottom: [5], sides: [0, 2]}
export function drawn(base, faces, key) {
 const inks = {}, art = new Map(), [name, ...settings] = base.split(':')
 for (const [letter, tone] of Object.entries(key)) {
  const [ramp, step] = tone.split(':')
  if (!(inks[letter] = ramps[ramp]?.[step])) throw Error('Unknown ink ' + tone)
 }
 for (const [place, text] of Object.entries(faces)) {
  const rows = text.trim().split('\n').map(row => row.trim())
  for (const letter of rows.join('')) if (!'._'.includes(letter) && !inks[letter]) throw Error('Unknown ink ' + letter + ' on the ' + place)
  for (const side of places[place]) art.set(side, {rows, place})
 }
 return (f, more, styles) => {
  const {rows, place} = art.get(f.side) ?? {}
  if (rows) {
   if (rows.length !== f.H || rows.some(row => row.length !== f.W)) throw Error('The ' + place + ' is ' + f.W + 'x' + f.H + ' texels, but its drawing is ' + rows.map(row => row.length) + ' by ' + rows.length)
   const letter = rows[f.y][f.side === 0 ? f.W - 1 - f.x : f.x]
   if (letter === '_') return
   if (letter !== '.') return inks[letter]
  }
  return styles[name]?.(f, settings, styles) ?? surface(ramps[name], f)
 }
}
