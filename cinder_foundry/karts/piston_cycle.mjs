import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {vehicle, driftKit, booster, flywheel, engine} from './parts.mjs'

export function model(creature) {
 const {bone, box} = creature('piston_cycle', {
  ...vehicle,
  story: 'A racing cycle with a boiler for a tank and a piston that hammers under the seat. The tail hides a thruster that the yard riders swear is not allowed.',
  health: 30, collision: {width: .9, height: 1.2}, yaw: .9,
  kart: {kind: 'bike', seat: [0, .25, .25], nitro: [2.5, 0]}
 })
 // The heart turns the bike on the ground and the lean bone tips it about its own length.
 bone('heart', 0, 0, 0, null)
 bone('lean', 0, 0, 0)
 bone('body', 0, 6, 0, 'lean')
 box('iron', 0, 7.5, -.5, 4, 4, 9)
 box('iron', 0, 7.5, 1.5, 6, 6, 5)
 box('copper', 0, 4, 1.5, 3, 2, 4)
 box('red', 0, 12, -3, 6, 5, 9)
 box('stripes', 0, 14.8, -3, 4, 1, 7)
 box('slate', 0, 12.5, 4.5, 5, 2, 6)
 box('red', 0, 14, 11.5, 6, 3, 8)
 box('guard', 0, 15.7, 11, 4, 1, 5)
 for (const s of sides) box('copper', s * 3.5, 6, 7.5, 1, 1, 9)
 for (const s of sides) box('steel', s * 3, 9.5, 9, 1, 6, 1)
 for (const s of sides) for (let i = 0; i < 3; i++) {
  bone('smoke_' + side(s) + '_' + i, s * 3.5, 6, 12, 'lean')
  box('smoke', s * 3.5, 6, 12, 2, 2, 2)
 }
 flywheel(bone, box, 3.5, 8.5, -1.5, 6, 1)
 booster(bone, box, {y: 14, z: 12, small: true, canister: [1.5, 14, 11.5, 1, 2, 4]})
 bone('hatch', 0, 15.5, 15, 'body')
 box('plate', 0, 16, 13.5, 3, 1, 3)

 bone('fork', 0, 14, -9, 'lean')
 box('lamp', 0, 15.5, -12.5, 5, 5, 2)
 box('red', 0, 15.5, -10.5, 7, 6, 2)
 box('steel', 0, 18.5, -9, 12, 1, 1)
 for (const s of sides) {
  box('slate', s * 6.5, 18.5, -9, 2, 1, 1)
  box('steel', s * 3, 9, -11, 1, 9, 1)
 }
 bone('wheel_front', 0, 6.25, -12, 'fork')
 tire(box, 0, 6.25, -12, 3, 12, 1, {hub: 2})
 bone('wheel_rear', 0, 6.25, 11, 'lean')
 tire(box, 0, 6.25, 11, 3, 12, 1, {hub: 2})
 driftKit(bone, box, 0, 6.25, 11, 'lean')
}

export const motion = {...engine}

export const styles = {...wheelStyles}
