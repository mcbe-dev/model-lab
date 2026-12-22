import {sides} from '../kit.mjs'
import {hollow} from '../machines/parts.mjs'

// A hot rod with a stove engine up front, a chimney and huge rear wheels.
export const spec = {
 health: 34, collision: {width: 1.6, height: 1.3}, yaw: .7,
 story: 'A hot rod built around the camp kettle. The stove engine up front breathes through a chimney with a turning wind cowl, the rear wheels are taller than the seat, and the tail hides a brass booster.',
 bodyPivot: [0, 4, 0], seat: [0, 7, 5.5], steering: [0, 11.5, -3], center: 8,
 wheels: {front: {z: -11, x: 9, d: 7, w: 3, turns: 3}, rear: {z: 9, x: 10.5, d: 11, w: 4, turns: 2}},
 boost: {by: 9, bz: 14.25}, hatch: {y: 13, z: 18.5, w: 11, h: 8},
 exhaust: [0, 22, -11], exhaustTravel: [0, 9, 6],
 mast: {at: [-3, 10, 9], pole: 7, w: 5, h: 4},
 tray: {hinge: [0, 7, -17], lid: [0, 6.5, -19.5], lidSize: [10, 1, 5], paint: 'snow', at: [0, 4, -19.5], size: 4, rise: 3, toss: [0, 7, -8]},
 trim: {at: [0, 20, -11], axis: 'yaw', build(box) {
  box('brass', 0, 20, -11, 4, 1, 4)
  box('vane', 0, 20.5, -9, 2, 2, 2)
  box('vane', 0, 20.5, -13, 2, 2, 2)
 }}
}

export function axles(box) {
 box('iron', 0, 3.5, -11, 15, 2, 2)
 box('iron', 0, 5.5, 9, 17, 2, 2)
}
export function body(box) {
 for (const s of sides) box('iron', s * 4, 4, -1, 2, 2, 28)
 box('stove', 0, 8, -11, 10, 7, 9)
 box('porthole', 0, 8, -16, 8, 6, 2)
 box('livery', 0, 12, -11, 11, 1, 9)
 for (const s of sides) {
  box('louvre', s * 5.5, 8, -11, 1, 5, 7)
  box('livery', s * 5.5, 7.5, 3, 2, 5, 10)
  box('brass', s * 6.75, 9.5, 3, 1, 1, 8)
 }
 box('iron', 0, 15, -11, 3, 6, 3)
 box('brass', 0, 18.5, -11, 4, 1, 4)
 box('plank', 0, 4.5, 3, 9, 1, 10)
 box('seat', 0, 6, 5.5, 8, 2, 5)
 box('seat', 0, 10, 9, 8, 8, 2)
 hollow(box, 'bay', [0, 9, 14], [12, 9, 8])
 box('livery', 0, 14, 13.5, 13, 1, 8)
 box('brass', 0, 15.5, 13.5, 6, 2, 5)
 box('brass', 0, 17, 13.5, 2, 1, 2)
 box('livery', 0, 4.5, -19.5, 10, 3, 5)
}
