import {sides} from '../kit.mjs'
import {hollow} from '../machines/parts.mjs'

// A low sled-nosed racer with a striped spoiler and a wind cup on the wing.
export const spec = {
 health: 30, collision: {width: 1.4, height: 1.1},
 story: 'The caravan\'s fastest kart wears a ski tip for a nose and a striped wing on its tail. Its stove engine sits right behind the seat, and a booster waits behind the louvred hatch for the last straight.',
 bodyPivot: [0, 3, 0], seat: [0, 6.5, 4], steering: [0, 11, -5.5], center: 7,
 wheels: {front: {z: -9, x: 10, d: 8, w: 3}, rear: {z: 9, x: 10, d: 8, w: 3}},
 boost: {by: 8.5, bz: 12.75}, hatch: {y: 12.5, z: 17, w: 11, h: 8},
 exhaust: [0, 18.5, 10], exhaustTravel: [0, 9, 5],
 mast: {at: [-3, 9.5, 7.5], pole: 7, w: 5, h: 4},
 tray: {hinge: [0, 7.5, -9.5], lid: [0, 7, -12.5], lidSize: [10, 1, 6], paint: 'snow', at: [0, 5, -12.5], size: 4, rise: 3, toss: [0, 7, -9]},
 trim: {at: [0, 19.5, 14.5], axis: 'yaw', build(box) {
  box('vane', 0, 19.5, 14.5, 7, 1, 2)
  box('livery', 0, 19.5, 14.5, 2, 1, 7)
 }}
}

export function axles(box) {
 for (const z of [-9, 9]) box('iron', 0, 4, z, 17, 2, 2)
}
export function body(box) {
 box('stove', 0, 3.5, 0, 12, 2, 26)
 box('livery', 0, 5, -12.5, 12, 3, 7)
 box('chevron', 0, 3.5, -17, 14, 2, 2)
 box('porthole', 0, 6, -16, 7, 5, 2)
 for (const s of sides) {
  box('livery', s * 4.5, 8, -8, 2, 4, 3)
  box('livery', s * 6, 6, 2, 3, 5, 12)
  box('vane', s * 6, 8.75, 2, 3, 1, 10)
  box('iron', s * 5, 15, 14, 1, 4, 1)
 }
 box('livery', 0, 10.5, -8, 11, 1, 3)
 box('seat', 0, 5.5, 4, 8, 2, 5)
 box('seat', 0, 9.5, 7.5, 8, 8, 2)
 hollow(box, 'bay', [0, 8.5, 12.5], [12, 9, 8])
 box('snow', 0, 13.5, 12, 13, 1, 8)
 box('iron', 0, 15.5, 10, 2, 3, 2)
 box('brass', 0, 17.5, 10, 3, 1, 3)
 box('vane', 0, 17.5, 14.5, 16, 1, 4)
 box('iron', 0, 18.5, 14.5, 1, 1, 1)
}
