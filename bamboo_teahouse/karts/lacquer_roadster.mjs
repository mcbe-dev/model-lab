import {sides} from '../kit.mjs'
import {car} from './parts.mjs'

export default {
 id: 'lacquer_roadster',
 story: 'A long red-lacquer roadster with jade racing stripes and a bamboo spoiler. It was built for the festival race down the mountain road and still smells faintly of the incense on its dash.',
 role: 'Kart', health: 34, collision: {width: 1.4, height: 1}, seat: [0, .55, .25],
 front: {z: 12, r: 5, w: 4}, rear: {z: 10, r: 5, w: 5}, wheelTurns: [1, 1], nose: 19,
 build({bone, box}) {
  car(bone, box, {
   front: {z: 12, r: 5, w: 4}, rear: {z: 10, r: 5, w: 5}, nose: 19, track: 11,
   rim: 'scarlet', pan: 'iron', shell: 'enamel', rail: 'stripe', roof: 'enamel', bonnet: 'stripe',
   pipe: [4, 20, 9], whistle: [-4, 17.5, 9]
  })
  bone('trim', 0, 7, 0, 'body')
  box('rod', 4, 17.5, 9, 2, 5, 2)
  for (const s of sides) box('rod', s * 4, 17.5, 14, 1, 4, 1)
  box('vane', 0, 20, 14, 14, 1, 4)
  for (const s of sides) box('brassplate', s * 4.5, 15.5, -6.5, 1, 4, 1)
  box('jadeplate', 0, 17.5, -6.5, 10, 1, 1)
  box('jadeplate', 0, 7, -20, 14, 2, 2)
  box('brassplate', 0, 7, 18, 14, 2, 2)
 }
}
