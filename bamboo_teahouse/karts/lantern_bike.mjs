import {sides} from '../kit.mjs'
import {wheel, booster, launcher, axleCase, exhaust} from './parts.mjs'

// The bike leans as one chassis around its ground line; the body rides on it, the fork steers the front wheel.
export default {
 id: 'lantern_bike',
 story: 'A bamboo-framed motorbike with a paper lantern for a headlamp and a charcoal stove for an engine. Night-market couriers race it down the alleys with the lantern swinging and the tail booster folded away under the seat.',
 role: 'Kart', health: 24, collision: {width: .8, height: 1.1}, seat: [0, .75, .15],
 front: {z: 13, r: 5, w: 3}, rear: {z: 10, r: 5, w: 3}, wheelTurns: [1, 1], bike: true,
 build({bone, box}) {
  bone('heart', 0, 0, 0, null)
  bone('chassis', 0, 0, 0)
  for (const s of sides) box('iron', s * 2, 5, 6.5, 1, 2, 7)
  bone('body', 0, 8, 0, 'chassis')
  box('arare', 0, 7.5, -1, 6, 7, 7)
  box('grille', 0, 7.5, -4.75, 5, 5, 1)
  for (const s of sides) box('brassplate', s * 3.5, 7.5, -1, 1, 3, 3)
  box('vane', 0, 11.5, 0, 2, 2, 14)
  for (const s of sides) box('grip', s * 4.5, 5.5, 2, 3, 1, 2)
  // Tank housing for the launcher: walls, front, back and floor, the bonnet on top.
  for (const s of sides) box('enamel', s * 2.5, 15.5, -5, 1, 6, 8)
  box('enamel', 0, 15.5, -9.5, 4, 6, 1)
  box('enamel', 0, 15.5, -.5, 4, 6, 1)
  box('iron', 0, 13, -5, 4, 1, 8)
  launcher(bone, box, 'body', {x: 0, y: 16, z: -5, hinge: [0, 18.5, -9], lid: 'enamel', width: 6, tube: 4})
  // Saddle in front of the tail housing; the booster sits in the tail above the rear wheel.
  bone('tail', 0, 11, 12, 'body')
  box('cushion', 0, 14, 3.5, 6, 3, 7)
  box('iron', 0, 11.5, 12, 6, 1, 10)
  for (const s of sides) box('arare', s * 3.5, 15, 12, 1, 7, 10)
  box('iron', 0, 15, 7.5, 6, 7, 1)
  box('enamel', 0, 18.5, 12, 8, 1, 10)
  booster(bone, box, 'body', {bx: 0, by: 15, bz: 11.5, hinge: [0, 18, 17], width: 5, opening: 6})
  bone('pipe', 4, 8, 10.5, 'body')
  box('rod', 4, 8, 10.5, 2, 2, 7)
  exhaust(bone, box, 'body', [4, 8, 14.5], [-4, 9, 8.5])
  axleCase(bone, box, 'chassis', [-3, 5, 10], [3, 4, 5])
  wheel(bone, box, 'wheel_rear', 'chassis', 0, 5, 10, 10, 3, 0, 'scarlet')
  bone('fork', 0, 14, -12, 'chassis')
  for (const s of sides) box('rod', s * 2.5, 10, -13, 1, 10, 1)
  box('rod', 0, 15.5, -12, 4, 1, 2)
  box('rod', 0, 17, -11.5, 1, 2, 1)
  box('rod', 0, 18.5, -11, 12, 1, 1)
  for (const s of sides) box('grip', s * 6.5, 18.5, -11, 3, 1, 1)
  box('headlamp', 0, 15, -15, 5, 5, 3)
  box('enamel', 0, 18, -15, 6, 1, 4)
  box('enamel', 0, 11.5, -13, 4, 1, 9)
  wheel(bone, box, 'wheel_front', 'fork', 0, 5, -13, 10, 3, 0, 'scarlet')
 }
}
