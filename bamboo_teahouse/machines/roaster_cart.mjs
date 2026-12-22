import {sides} from '../kit.mjs'
import {wave, lift, smooth, hold, bounce, hit} from '../beats.mjs'
import {side} from '../../_build/sides.mjs'
import {recoil, drop, shutdown} from './moves.mjs'

const {min} = Math

const wheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))

export default {
 id: 'roaster_cart',
 story: 'A tea roaster on four wheels. It turns fresh leaves in its bamboo drum over a charcoal fire and leaves a smell of toasted oolong wherever it rolls.',
 role: 'Creature', health: 34, collision: {width: 1.1, height: 1.6}, yaw: .74, pitch: .22,
 build({bone, box}) {
  bone('heart', 0, 7, 2, null)
  box('iron', 0, 7, 3, 12, 4, 22)
  box('enamel', 0, 14, -3, 11, 10, 9)
  box('firebox', 0, 14, -8, 11, 9, 2)
  box('arare', 0, 19.5, -3, 12, 1, 10)
  box('jadeplate', 0, 7, -9.5, 8, 4, 3)
  box('iron', 3, 22, -2, 3, 4, 3)
  box('brassplate', 3, 24.5, -2, 4, 1, 4)
  for (const s of sides) box('iron', s * 7.5, 13, 9, 1, 8, 2)
  bone('drum', 0, 17, 9)
  for (let i = 0; i < 4; i++) box('roaster', 0, 17, 9, 14, 6, 14, {pitch: i * 45})
  box('iron', 0, 17, 9, 14, 2, 2)
  for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 9]]) {
   bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
   box('iron', s * 7.5, 4.5, z, 3, 9, 3)
   box('iron', s * 7.5, 4.5, z, 3, 3, 9)
   box('iron', s * 7.5, 4.5, z, 3, 6, 6, {pitch: 45})
   box('brassplate', s * 9.2, 4.5, z, 1, 3, 3)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: 2.4, loop: true, travel: true},
   {key: 'roast', length: 3, gesture: true}, hit(), shutdown(2)
  ],
  spins: {
   wheels: {bones: wheels, axis: 'pitch', radius: 4.5, rate: {roll: -450}},
   drum: {axis: 'pitch', rate: {idle: -150, roll: -150, roast: -600, hit: -100}}
  },
  idle() {},
  roll() {},
  roast(p, u) {
   const spin = hold(u, .1, .3, .75, .92), buzz = spin * wave(u, 0, 20)
   p.move('heart', .2 * buzz, .3 * spin * lift(u, 0, 10))
   p.turn('heart', 1.5 * spin, 0, .8 * buzz)
  },
  hit(p, u) {
   const k = recoil(u)
   p.turn('heart', 5 * k)
   p.move('heart', 0, 0, 2 * k)
   p.land(1, /wheel_/)
  },
  death(p, u) {
   const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
   p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
   p.turn('drum', -360 * (1 - (1 - min(1, u / .5)) ** 2))
   for (const name of wheels) p.turn(name, -40 * smooth(u / .6))
   p.land()
  }
 }
}
