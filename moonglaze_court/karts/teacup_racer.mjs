import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {kartParts} from './parts.mjs'

export const id = 'teacup_racer'

export function model(creature) {
 const kit = creature(id, {
  story: 'A racing teacup on a gilt saucer. The driver sits inside the cup, the saucer rim keeps the mud off the little wheels, and the lid knob on the tail spins whenever the kettle engine is warm.',
  role: 'Kart', health: 40, collision: {width: 1.3, height: 1}, yaw: .72, pitch: .32,
  kart: {radius: 3.5, pivot: 'teacup', seat: [0, 10, 5]}
 })
 const {bone, box} = kit, {tyre, booster, exhaust, seatBack, launcher, wheelRing, trim} = kartParts(kit)
 bone('heart', 0, 0, 0, null)
 box('brass', 0, 3.5, -10, 13, 2, 2)
 box('cloison', 0, 3.5, 10, 13, 3, 3)
 bone('body', 0, 3.5, 0)
 box('glaze', 0, 5.5, -1, 12, 2, 16)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(i % 2 ? 'brass' : 'cloison', 9 * Math.sin(a), 7.5, 1 + 10.5 * Math.cos(a), 8, 1, 4, {yaw: i * 45})
 }
 box('marble', 0, 7, 1, 14, 2, 18)
 for (let i = 0; i < 8; i++) {
  if (i % 4 === 0) continue
  const a = i * Math.PI / 4, low = i === 3 || i === 5
  box(i % 2 ? 'banded' : 'marble', 6.5 * Math.sin(a), low ? 9 : 11, 2 + 6.5 * Math.cos(a), 6, low ? 2 : 6, 2, {yaw: i * 45})
 }
 box('brass', -8.5, 11, 2, 1, 5, 1)
 box('brass', -8.5, 13, 2, 3, 1, 1)
 box('brass', -8.5, 9, 2, 3, 1, 1)
 box('glaze', 0, 9, 5, 7, 2, 5)
 box('window', 0, 8, -12, 6, 3, 1)
 box('marble', 0, 8, -9, 8, 3, 6)
 box('marble', 0, 10, 15, 11, 5, 8)
 box('step', 0, 13, 15, 9, 1, 7)
 exhaust(sides.map(s => [s * 5.5, 9, 18.5]))
 seatBack(9, 8.5, 6, 6)
 booster(10, 15)
 launcher(8, -9, 9.5)
 wheelRing(17, -5, 8, {rim: 'ivory', cap: 'glaze', spoke: 'brass'})
 trim(13.5, 15)
 for (const s of sides) for (const [name, z] of [['front', -10], ['rear', 10]]) tyre(name + '_' + side(s), s * 8, 3.5, z, 3)
}
