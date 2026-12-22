import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, stack, driftKit, booster, flywheel, engine} from './parts.mjs'

export function model(creature) {
 const {bone, box} = creature('ingot_kart', {
  ...vehicle,
  story: 'The first kart the foundry built for the yard races. A furnace sits behind the seat and a hot grille glows in the nose, and the whole thing weighs less than one of the titan\'s ingots.',
  health: 40, collision: {width: 1.4, height: 1},
  kart: {kind: 'car', seat: [0, -.15, .1], nitro: [5, 1]}
 })
 bone('heart', 0, 5, 0, null)
 box('iron', 0, 2.5, 0, 14, 1, 26)
 for (const s of sides) {
  box('steel', s * 7.5, 4.5, -11, 3, 1, 1)
  box('steel', s * 7.75, 5, 11, 3, 1, 1)
 }
 box('stripes', 0, 4, -16, 16, 3, 2)
 box('plate', 0, 4, 16, 16, 2, 2)

 bone('body', 0, 6, 0)
 for (const s of sides) {
  box('guard', s * 7, 6.5, 1, 3, 5, 12)
  box('ivory', s * 7, 9.5, 1, 3, 1, 10)
 }
 box('red', 0, 6, -10, 10, 4, 8)
 box('grate', 0, 6.5, -14.5, 8, 5, 1)
 box('iron', 0, 8.5, -5.5, 8, 1, 3)
 box('steel', 0, 10, -7, 1, 2, 1)
 box('steel', 0, 11.5, -6, 1, 1, 3)
 box('slate', 0, 5, 2, 8, 2, 7)
 box('red', 0, 10, 6.5, 8, 8, 2, {pitch: 12})
 box('iron', 0, 9, 11.5, 12, 8, 7)
 box('guard', 0, 13.5, 11.5, 13, 1, 8)
 for (const s of sides) box('plate', s * 6.5, 9, 11.5, 1, 4, 4)
 stack(bone, box, 'stack', -3.5, 15.5, 12, 'body')
 booster(bone, box, {y: 9, z: 12, canister: [3.5, 11.5, 11, 2, 2, 5]})
 flywheel(bone, box, 7.75, 9.25, 11.5, 7, 1)
 bone('hatch', 2.5, 14, 14.5, 'body')
 box('plate', 2.5, 14.5, 12, 4, 1, 5)
 bone('steering', 0, 11.5, -4, 'body')
 box('slate', 0, 13.5, -4, 6, 1, 1)
 box('slate', 0, 9.5, -4, 6, 1, 1)
 for (const s of sides) box('slate', s * 3, 11.5, -4, 1, 5, 1)
 box('red', 0, 11.5, -4, 2, 2, 1)
 box('steel', 0, 11.5, -4, 5, 1, 1)

 for (const s of sides) {
  bone('knuckle_front_' + side(s), s * 10, 4.75, -11)
  bone('wheel_front_' + side(s), s * 10, 4.75, -11, 'knuckle_front_' + side(s))
  tire(box, s * 10, 4.75, -11, 3, 9, s, {hub: 1})
  bone('wheel_rear_' + side(s), s * 10.5, 5.25, 11)
  tire(box, s * 10.5, 5.25, 11, 4, 10, s, {hub: 1})
 }
 driftKit(bone, box, 10.5, 5.25, 11)
}

export const motion = {...engine}

export const styles = {...wheelStyles}
