import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {kartParts} from './parts.mjs'

export const id = 'lotus_roadster'

export function model(creature) {
 const kit = creature(id, {
  story: 'An open-wheel racer with the court lotus glazed on its nose. It waits at the terrace gate with its seat warm and its spinner turning, ready for anyone who wants a lap of the moon pool.',
  role: 'Kart', health: 40, collision: {width: 1.4, height: 1}, yaw: .7, pitch: .3,
  kart: {radius: 4, pivot: 'roadster', seat: [0, 7, 5]}
 })
 const {bone, box} = kit, {tyre, booster, exhaust, seatBack, launcher, wheelRing, trim} = kartParts(kit)
 bone('heart', 0, 0, 0, null)
 box('brass', 0, 4, -11, 15, 2, 2)
 box('cloison', 0, 4, 13, 15, 3, 3)
 bone('body', 0, 4, 0)
 box('glaze', 0, 4, 0, 10, 2, 18)
 box('crest', 0, 7, -15, 8, 4, 6)
 box('window', 0, 7, -18.5, 6, 3, 1)
 box('brass', 0, 4.5, -18, 12, 1, 2)
 box('glaze', 0, 7, -9.5, 10, 4, 5)
 for (const s of sides) box('cloison', s * 6, 6, 1, 3, 4, 12)
 box('glaze', 0, 6, 5, 8, 2, 6)
 box('marble', 0, 8.5, 14, 12, 6, 8)
 box('blade', 0, 12, 14, 10, 1, 6)
 for (const s of sides) box('brass', s * 4, 14, 16, 1, 3, 1)
 box('blade', 0, 16, 16.5, 14, 1, 4)
 exhaust(sides.map(s => [s * 5.5, 7, 18.5]))
 seatBack(6, 9)
 booster(8.5, 13.5)
 launcher(7, -9.5, 9)
 wheelRing(14, -5, 6, {rim: 'brass', cap: 'blade', spoke: 'cloison'})
 trim(9, -15)
 for (const s of sides) for (const [name, z] of [['front', -11], ['rear', 13]]) tyre(name + '_' + side(s), s * 9, 4, z, 3)
}
