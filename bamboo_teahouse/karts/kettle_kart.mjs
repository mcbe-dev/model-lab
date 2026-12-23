import {sides} from '../kit.mjs'
import {car} from './parts.mjs'

export default {
 id: 'kettle_kart',
 story: 'A tetsubin kettle bolted to a racing frame. The bamboo handle arches over the seat as a roll bar, the charcoal window lights the road and the lid knob rattles on the bonnet over every bump.',
 role: 'Kart', health: 30, collision: {width: 1.3, height: 1}, seat: [0, .55, .2],
 front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 5, w: 5}, wheelTurns: [5, 4],
 build({bone, box}) {
  car(bone, box, {
   front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 5, w: 5},
   rim: 'gold', pan: 'iron', shell: 'arare', rail: 'jadeplate', roof: 'arare', bonnet: 'arare',
   pipe: [4, 20, 13.5], whistle: [-4, 17.5, 13.5]
  })
  bone('trim', 0, 7, 0, 'body')
  box('rod', 4, 17.5, 13.5, 2, 5, 2)
  for (const s of sides) box('vane', s * 6.5, 15.5, 7.5, 1, 11, 1)
  box('vane', 0, 21.5, 7.5, 14, 1, 1)
  box('jadeplate', 0, 7, -16, 14, 2, 2)
  box('brassplate', 0, 7, 18, 14, 2, 2)
 }
}
