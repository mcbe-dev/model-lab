import {sides} from '../kit.mjs'
import {kartParts} from './parts.mjs'

export const id = 'crescent_cycle'

export function model(creature) {
 const kit = creature(id, {
  story: 'A racing motorcycle with a crescent-moon windscreen. It leans on a gilt kickstand while it waits and folds the stand away the moment its rider pulls off.',
  role: 'Kart', health: 35, collision: {width: 1, height: 1.2}, yaw: .9, pitch: .26,
  kart: {radius: 5, pivot: 'cycle', bike: true, seat: [0, 13, 3]}
 })
 const {bone, box, bones} = kit, {hoop, tyre, booster, exhaust, seatBack, launcher, trim} = kartParts(kit)
 bone('heart', 0, 0, 0, null)
 for (const s of sides) box('cloison', s * 2.5, 5, 7, 2, 3, 8)
 box('brass', 0, 5, 11, 7, 1, 1)
 bone('body', 0, 5, 0)
 box('glaze', 0, 8, -2, 4, 4, 14)
 box('cloison', 0, 11, -4, 6, 4, 8)
 box('marble', 0, 11.5, -8, 6, 6, 3)
 box('window', 0, 12, -10, 4, 4, 1)
 for (const [i, [y, z, h, pitch]] of [[15.5, -7, 2, 15], [17.5, -6.2, 2, 30], [19, -5, 2, 50]].entries()) {
  box(i === 1 ? 'blade' : 'marble', 0, y, z, 5 - i, h, 1, {pitch})
 }
 box('glaze', 0, 12, 3, 4, 2, 8)
 box('marble', 0, 12.5, 10.5, 6, 5, 7)
 box('blade', 0, 15.5, 12, 4, 1, 5)
 exhaust([[-4, 8, 10]])
 seatBack(13, 7.5, 4, 4)
 booster(12.5, 10.5, 5)
 launcher(11, -4, 13)
 trim(16, 12)
 bone('stand', -4, 6, 1, 'body')
 box('brass', -4, 6, 3.5, 1, 1, 5)
 box('brass', -4, 6, 6.5, 2, 1, 2)
 bone('wheel_front', 0, 5, -16)
 for (const s of sides) box('brass', s * 2.5, 11, -16, 1, 12, 1, {pitch: 34, pivot: [s * 2.5, 5, -16]})
 box('brass', 0, 15.5, -9.3, 10, 1, 1)
 for (const s of sides) box('glaze', s * 5, 15.5, -9.3, 2, 1, 1)
 bone('tire_front', 0, 5, -16, 'wheel_front')
 hoop('tyre', 0, 5, -16, 4, 3, 2, 5)
 box('cloison', 0, 5, -16, 1, 7, 7)
 box('ivory', 0, 5, -16, 2, 8, 1)
 box('ivory', 0, 5, -16, 2, 1, 8)
 tyre('rear', 0, 5, 11, 3)
 // The frame leans inside the heart, so a lean stays on the tyres' contact line while the heart yaws.
 bones.splice(1, 0, {name: 'frame', pivot: [0, 0, 0], cubes: bones[0].cubes.splice(0), parent: 'heart'})
 for (const b of bones.slice(2)) if (b.parent === 'heart') b.parent = 'frame'
}
