import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, stack, driftKit, booster} from './parts.mjs'

export function model(creature) {
 const {bone, box} = creature('anvil_dragster', {
  ...vehicle,
  story: 'A long kart with an anvil horn for a nose and drive wheels as tall as a coal bin. Its three stacks bark in turn and the striped wing keeps the rear tires on the plates.',
  health: 50, collision: {width: 1.6, height: 1.2},
  kart: {kind: 'car', seat: [0, -.05, .2], nitro: [4, 1.5]}
 })
 bone('heart', 0, 6, 0, null)
 box('iron', 0, 3.5, -2, 10, 1, 30)
 box('steel', 0, 3.5, -15, 14, 1, 1)
 for (const s of sides) box('steel', s * 7.75, 7, 11, 3, 1, 1)
 box('plate', 0, 4.5, 17.5, 14, 2, 2)

 bone('body', 0, 7, 0)
 box('steel', 0, 6, -14, 6, 3, 10)
 box('steel', 0, 6, -21, 4, 2, 4)
 box('ivory', 0, 6, -24, 2, 2, 2)
 box('red', 0, 7.5, -7, 10, 4, 6)
 box('grate', 0, 7.5, -10.5, 8, 4, 1)
 for (const s of sides) {
  box('guard', s * 6, 7.5, 2, 2, 5, 12)
  box('ivory', s * 6, 10.5, 2, 2, 1, 10)
 }
 box('slate', 0, 6, 3, 8, 2, 7)
 box('red', 0, 11, 7.5, 8, 8, 2, {pitch: 12})
 box('iron', 0, 11, 12.5, 10, 10, 7)
 box('guard', 0, 16.5, 12.5, 11, 1, 8)
 ;[-3.5, 0, 3.5].forEach((x, i) => stack(bone, box, String(i), x, 18.5, 10.5, 'body'))
 bone('rear_wing', 0, 19.5, 15, 'body')
 for (const s of sides) box('steel', s * 4, 19.5, 15, 1, 5, 2)
 box('blade', 0, 22.5, 15, 16, 1, 4)
 booster(bone, box, {y: 10, z: 13, canister: [3, 13.5, 12, 2, 2, 5]})
 // Blower drive on the back of the engine: two pulleys and a belt.
 for (const s of sides) {
  bone('pulley_' + side(s), s * 3, 14.25, 16.75, 'body')
  box('steel', s * 3, 14.25, 16.75, 3, 3, 1)
  box('red', s * 3, 14.25, 17, 3, 1, 1)
 }
 bone('belt', 0, 14.25, 16.75, 'body')
 for (const s of sides) box('slate', 0, 14.25 + s * 1.75, 16.75, 7, 1, 1)
 bone('hatch', 0, 17, 16, 'body')
 box('plate', 0, 17.5, 14.5, 3, 1, 3)
 bone('steering', 0, 12, -3, 'body')
 box('slate', 0, 14, -3, 6, 1, 1)
 box('slate', 0, 10, -3, 6, 1, 1)
 for (const s of sides) box('slate', s * 3, 12, -3, 1, 5, 1)
 box('red', 0, 12, -3, 2, 2, 1)
 box('steel', 0, 12, -3, 5, 1, 1)

 for (const s of sides) {
  bone('knuckle_front_' + side(s), s * 8, 3.75, -15)
  bone('wheel_front_' + side(s), s * 8, 3.75, -15, 'knuckle_front_' + side(s))
  tire(box, s * 8, 3.75, -15, 3, 7, s, {hub: 3})
  bone('wheel_rear_' + side(s), s * 11.5, 7.4, 11)
  tire(box, s * 11.5, 7.4, 11, 5, 14, s, {hub: 3})
 }
 driftKit(bone, box, 11.5, 7.4, 11)
}

export const motion = {
 engine(p, u) {
  for (const s of sides) p.turn('pulley_' + side(s), 0, 0, 1080 * u)
 }
}

export const styles = {...wheelStyles}
