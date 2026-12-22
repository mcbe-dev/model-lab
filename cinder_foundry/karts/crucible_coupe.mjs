import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, stack, driftKit, booster, flywheel, engine} from './parts.mjs'

export function model(creature) {
 const {bone, box, drum} = creature('crucible_coupe', {
  ...vehicle,
  story: 'A heavy kart built around a cracked crucible. The pot still holds a puddle of melt under the hood, so it runs warm on the coldest night and leaves a glow on the track.',
  health: 46, collision: {width: 1.5, height: 1},
  kart: {kind: 'car', seat: [0, -.1, .15], nitro: [5, 1]}
 })
 bone('heart', 0, 5, 0, null)
 box('iron', 0, 2.5, 0, 15, 1, 28)
 for (const s of sides) {
  box('steel', s * 8.25, 4.5, -11, 3, 1, 1)
  box('steel', s * 8.25, 5, 12, 3, 1, 1)
 }
 box('plate', 0, 4, -17, 18, 2, 2)
 box('stripes', 0, 3.5, 17, 16, 3, 2)

 bone('body', 0, 6, 0)
 drum('red', 0, 7, -9.5, 12, 5, 3)
 box('iron', 0, 10, -9.5, 10, 1, 10)
 box('lava', 0, 10.2, -9.5, 6, 1, 6)
 box('grate', 0, 7, -16, 8, 4, 1)
 for (const s of sides) {
  box('guard', s * 7.5, 7, 2, 3, 6, 14)
  box('stripes', s * 7.5, 10.5, 2, 3, 1, 12)
 }
 box('slate', 0, 5, 3, 8, 2, 7)
 box('red', 0, 10.5, 7.5, 9, 9, 2, {pitch: 12})
 box('iron', 0, 9.5, 12.5, 13, 9, 7)
 box('guard', 0, 14.5, 12.5, 14, 1, 8)
 for (const s of sides) box('plate', s * 7, 9.5, 12.5, 1, 5, 5)
 for (const s of sides) stack(bone, box, side(s), s * 4, 16.5, 13.5, 'body')
 booster(bone, box, {y: 9, z: 13, canister: [4.5, 12.5, 12, 2, 2, 5]})
 flywheel(bone, box, 8.25, 13, 12.5, 7, 1, {rim: 'iron', spoke: 'copper'})
 bone('hatch', 0, 15, 15.5, 'body')
 box('plate', 0, 15.5, 13.5, 3, 1, 4)
 bone('steering', 0, 12, -3.5, 'body')
 box('slate', 0, 14, -3.5, 6, 1, 1)
 box('slate', 0, 10, -3.5, 6, 1, 1)
 for (const s of sides) box('slate', s * 3, 12, -3.5, 1, 5, 1)
 box('red', 0, 12, -3.5, 2, 2, 1)
 box('steel', 0, 12, -3.5, 5, 1, 1)
 box('steel', 0, 12, -5.5, 1, 1, 3)
 box('steel', 0, 11, -6.5, 1, 1, 1)

 for (const s of sides) {
  bone('knuckle_front_' + side(s), s * 11, 4.75, -11)
  bone('wheel_front_' + side(s), s * 11, 4.75, -11, 'knuckle_front_' + side(s))
  tire(box, s * 11, 4.75, -11, 4, 9, s)
  bone('wheel_rear_' + side(s), s * 11, 5.25, 12)
  tire(box, s * 11, 5.25, 12, 4, 10, s)
 }
 driftKit(bone, box, 11, 5.25, 12)
}

export const motion = {...engine}

export const styles = {...wheelStyles}
