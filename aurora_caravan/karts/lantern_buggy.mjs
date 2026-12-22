import {sides} from '../kit.mjs'
import {hollow} from '../machines/parts.mjs'

// A dune buggy with a tall roll cage, knobbly tires and a turning beacon.
export const spec = {
 health: 36, collision: {width: 1.7, height: 2.1}, yaw: .64,
 story: 'The scout buggy rolls ahead over the drifts on knobbly tires. A turning aurora beacon rides on top of its roll cage, and a booster sleeps in the cargo crate behind the seat.',
 bodyPivot: [0, 4, 0], seat: [0, 8, 3], steering: [0, 12.5, -4], center: 9,
 wheels: {front: {z: -9.5, x: 11, d: 9, w: 4}, rear: {z: 9.5, x: 11, d: 9, w: 4}},
 boost: {by: 10, bz: 12.75}, hatch: {y: 14, z: 17, w: 11, h: 8},
 exhaust: [4, 18.5, 13], exhaustTravel: [0, 9, 4],
 mast: {at: [-3, 11, 6.5], pole: 7, w: 5, h: 4},
 tray: {hinge: [0, 10, -7.5], lid: [0, 9.5, -10], lidSize: [10, 1, 5], paint: 'snow', at: [0, 7, -10], size: 4, rise: 3, toss: [0, 7, -9]},
 trim: {at: [0, 32, 2.5], axis: 'yaw', build(box) {
  box('aurora', 0, 33.5, 2.5, 2, 3, 2)
  box('iron', 0, 33.5, 4, 4, 3, 1)
  box('brass', 0, 35.5, 2.5, 4, 1, 4)
 }}
}

export function axles(box) {
 for (const z of [-9.5, 9.5]) box('iron', 0, 4.5, z, 18, 2, 2)
}
export function body(box) {
 box('stove', 0, 5, 0, 14, 2, 24)
 box('steel', 0, 5, -13, 12, 2, 2)
 box('livery', 0, 7.5, -10, 12, 3, 6)
 box('chevron', 0, 7.5, -13.5, 12, 3, 1)
 for (const s of sides) {
  box('lamp', s * 4, 7.5, -14.5, 3, 2, 1)
  box('iron', s * 6.5, 7, 1, 1, 2, 14)
  box('iron', s * 6, 19, 8, 1, 22, 1)
  box('iron', s * 6, 19, -4, 1, 22, 1)
  box('iron', s * 6, 30.5, 2, 1, 1, 13)
 }
 box('iron', 0, 30.5, 8, 13, 1, 1)
 box('iron', 0, 30.5, -4, 13, 1, 1)
 box('brass', 0, 31.5, 2.5, 4, 1, 4)
 box('iron', 0, 31, 2.5, 1, 1, 13)
 box('seat', 0, 7, 3, 8, 2, 5)
 box('seat', 0, 11, 6.5, 8, 8, 2)
 hollow(box, 'hold', [0, 10, 12.5], [12, 9, 8])
 box('snow', 0, 15, 12, 13, 1, 8)
 box('iron', 4, 16.5, 13, 2, 2, 2)
 box('brass', 4, 17.5, 13, 3, 1, 3)
}
