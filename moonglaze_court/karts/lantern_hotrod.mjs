import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {kartParts} from './parts.mjs'

export const id = 'lantern_hotrod'

export function model(creature) {
 const kit = creature(id, {
  story: 'A long-hooded hot rod with two lanterns for headlamps and a pagoda roof for a wing. Its exposed kiln engine breathes through cobalt louvres, and the big rear wheels throw sparks on every corner.',
  role: 'Kart', health: 45, collision: {width: 1.4, height: 1.1}, yaw: .7, pitch: .3,
  kart: {radius: 5, pivot: 'hotrod', seat: [0, 8, 5]}
 })
 const {bone, box} = kit, {tyre, booster, exhaust, seatBack, launcher, wheelRing, trim} = kartParts(kit)
 bone('heart', 0, 0, 0, null)
 box('brass', 0, 4, -12, 13, 2, 2)
 box('cloison', 0, 5, 11, 15, 3, 3)
 bone('body', 0, 4, 0)
 box('glaze', 0, 5, -1, 10, 2, 18)
 box('marble', 0, 7.5, -12, 10, 5, 10)
 box('louver', 0, 11, -15.5, 6, 2, 3)
 box('window', 0, 7.5, -17.5, 8, 4, 1)
 box('brass', 0, 5, -17.5, 12, 1, 2)
 for (const s of sides) {
  box('brass', s * 4, 11, -16, 1, 3, 1)
  box('lamp', s * 4, 13.5, -16, 3, 3, 3)
  box('glaze', s * 4, 15.5, -16, 4, 1, 4)
 }
 for (const s of sides) box('blade', s * 6, 7, 2, 2, 4, 12)
 box('glaze', 0, 7, 5, 8, 2, 6)
 box('marble', 0, 10, 13, 12, 7, 8)
 for (const s of sides) box('brass', s * 4, 15, 15, 1, 3, 1)
 box('step', 0, 17.5, 15, 16, 2, 6)
 box('glaze', 0, 19, 15, 8, 1, 4)
 exhaust(sides.map(s => [s * 5.5, 8, 17.5]))
 seatBack(8, 8.5, 8, 7)
 booster(10, 13)
 launcher(8, -12, 10)
 wheelRing(15.5, -5, 8, {rim: 'tyre', cap: 'brass', spoke: 'louver'})
 trim(19.5, 15)
 for (const s of sides) {
  tyre('front_' + side(s), s * 8, 4, -12, 3)
  tyre('rear_' + side(s), s * 9.5, 5, 11, 4)
 }
}
