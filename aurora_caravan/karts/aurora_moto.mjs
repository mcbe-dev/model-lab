import {sides} from '../kit.mjs'
import {hollow} from '../machines/parts.mjs'

// A snow motorbike: a stove tank, a porthole headlight and a tail cowl.
export const spec = {
 bike: true, health: 26, collision: {width: .8, height: 1.3}, yaw: .9, pitch: .2,
 story: 'A narrow snow motorbike for the courier run. Its stove tank carries an aurora porthole for a headlight, and the striped tail cowl folds open for a booster when the trail runs straight.',
 bodyPivot: [0, 8, 0], seat: [0, 13.5, 4], center: 9,
 wheels: {front: {z: -11, d: 10, w: 3}, rear: {z: 10, d: 10, w: 3}},
 fork: {pivot: [0, 14, -10], build(box) {
  for (const s of sides) {
   box('iron', s * 2, 9.5, -11, 1, 9, 1)
   box('seat', s * 6, 16, -9.5, 2, 1, 1)
  }
  box('brass', 0, 14.5, -10.5, 5, 1, 3)
  box('iron', 0, 16, -9.5, 10, 1, 1)
  box('porthole', 0, 13, -12.5, 5, 4, 2)
  box('livery', 0, 10.5, -11, 3, 1, 7)
  box('aurora', 0, 16, -11.5, 4, 2, 1)
 }},
 boost: {by: 13, bz: 13.25, small: true}, hatch: {y: 15.5, z: 17.5, w: 7, h: 5},
 exhaust: [-3.75, 7.25, 13.25], exhaustTravel: [0, 7, 6],
 mast: {at: [-2, 13, 8], pole: 5, w: 3, h: 3},
 tray: {hinge: [0, 16, -.5], lid: [0, 15.5, -4], lidSize: [6, 1, 7], paint: 'livery', at: [0, 12, -4], size: 3, rise: 2.5, toss: [0, 6, -8]},
 trim: {at: [3, 21.5, 15], axis: 'roll', build(box) {
  box('vane', 3, 21.5, 15, 5, 1, 1)
  box('vane', 3, 21.5, 15, 1, 5, 1)
 }}
}

export function body(box, beam) {
 beam('iron', [0, 13, -9], [0, 9, 8], 2, 2)
 box('stove', 0, 12.5, -4, 6, 5, 8)
 for (const s of sides) box('chevron', s * 3.5, 12.5, -4, 1, 3, 6)
 box('stove', 0, 8, 1, 6, 5, 6)
 for (const s of sides) {
  box('louvre', s * 3.5, 8, 1, 1, 4, 5)
  box('brass', s * 3.5, 7, -2.5, 2, 1, 2)
  box('iron', s * 3, 6, 6.5, 1, 1, 8)
 }
 box('seat', 0, 12.5, 4.5, 6, 2, 9)
 box('livery', 0, 13, 8, 6, 6, 2)
 hollow(box, 'cowl', [0, 13, 13], [8, 6, 8])
 box('vane', 0, 16.5, 13, 6, 1, 6)
 box('iron', 3, 18, 15, 1, 2, 1)
 box('brass', -3.5, 7, 8.5, 2, 2, 8)
}
