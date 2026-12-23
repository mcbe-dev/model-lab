import {car} from './parts.mjs'

export default {
 id: 'steamer_racer',
 story: 'A low racer built around a stack of bamboo steamers. The buns in the top basket arrive at the finish line hot, and the woven lid lifts a little every time the driver opens the throttle.',
 role: 'Kart', health: 30, collision: {width: 1.4, height: 1}, seat: [0, .55, .2],
 front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 6, w: 5}, wheelTurns: [3, 2],
 build({bone, box, drum}) {
  car(bone, box, {
   front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 6, w: 5}, track: 11, deck: 8.5,
   rim: 'bamboo', pan: 'steamer', shell: 'enamel', rail: 'weave', roof: 'weave', bonnet: 'weave', reverseBonnet: true,
   pipe: [-4, 20.3, 9.5], whistle: [4, 17.5, 9]
  })
  bone('trim', 0, 7, 0, 'body')
  box('rod', -4, 17.5, 9.5, 2, 5, 2)
  drum('steamer', 0, 17.5, 13.5, 7, 4)
  drum('weave', 0, 20, 13.5, 7, 1)
  box('brassplate', 0, 21, 13.5, 2, 1, 2)
  box('steamer', 0, 7, -16, 14, 2, 2)
  box('enamel', 0, 7, 18, 14, 2, 2)
 }
}
