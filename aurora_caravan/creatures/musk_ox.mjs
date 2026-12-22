import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box, curve, locks} = creature('musk_ox', {
  story: 'A musk ox walks at the back of the caravan and breaks the wind for everyone in front. Its saddlebags hold the spare tent pegs.',
  role: 'Creature', health: 40, collision: {width: 1.6, height: 2}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 14, 8, 'root')
 box('shag', 0, 20, 2, 18, 16, 28)
 box('shag:1', 0, 29.5, -4, 14, 3, 16)
 for (const s of sides) locks('shag', 'z', s * 9.5, -12, 16, 22, [12, 14, 11, 13, 12, 14, 13], {flare: 4, thick: 2})
 locks('shag', 'x', 16.5, -8, 8, 24, [14, 12, 15, 13], {flare: 4, thick: 2})
 locks('shag', 'x', -13, -8, 8, 22, [8, 10, 7, 9], {flare: 3, thick: 2})
 box('blanket', 0, 28.5, 6, 16, 2, 12)
 for (const s of sides) {
  box('pouch', s * 11, 23, 6, 4, 8, 9)
  box('hem', s * 11, 27, 6, 5, 2, 10)
  box('buckle', s * 13.1, 23.5, 6, 1, 3, 3)
 }
 box('roll:x', 0, 31.5, 7, 14, 5, 5)
 for (const s of sides) box('webbing', s * 4, 31.5, 7, 2, 6, 6)

 bone('head', 0, 22, -12)
 box('shag:2', 0, 20, -18, 12, 12, 10)
 box('hide', 0, 16.5, -24.5, 8, 6, 3)
 box('beak', 0, 17.5, -26.4, 4, 2, 1)
 locks('shag', 'x', -21, -5, 5, 15, [6, 8, 6], {thick: 2, flare: 6})
 for (const s of sides) box('eye', s * 4.6, 21, -23.4, 3, 3, 1)
 box('antler', 0, 26.5, -18, 14, 3, 7)
 for (const s of sides) {
  bone('horn_' + side(s), s * 6, 26, -18, 'head')
  curve('antler', [[s * 6.5, 26.5, -18], [s * 10, 25.5, -17.5], [s * 11.5, 21, -18], [s * 11.5, 17, -20.5], [s * 13.5, 15.5, -23]], [4, 4, 3, 2])
 }

 for (const s of sides) for (const [name, at] of [['front', -7], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 5, 12, at, 'root')
  box('hide', s * 5, 6.5, at, 5, 11, 5)
  box('beak', s * 5, 1, at - .5, 6, 2, 6)
 }
}

const oxLegs = legs({height: 12, toe: 3.5, heel: 2.5, top: 0, half: 3, belly: 12})
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true},
  {key: 'snort', length: 2.8, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .4 * wave(u))
  p.turn('heart', .8 * wave(u, .1))
  p.turn('head', 2 * wave(u, .15), 5 * wave(u, .3), 2 * hold(u, .6, .66, .74, .82))
  p.turn('head', 6 * hold(u, .6, .66, .74, .82))
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .5 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.4 * wave(u, .2))
  p.turn('head', 2.5 * wave(u, .2, 2), 3 * wave(u))
  oxLegs.trot(p, u, 15, 1.2)
 },
 snort(p, u) {
  const paw = hold(u, .04, .14, .44, .52), toss = hold(u, .5, .6, .7, .86), dip = hold(u, .04, .2, .44, .5)
  const scrape = paw * wave(u, 0, 5)
  p.turn('heart', -2 * dip + 3 * toss)
  p.move('heart', 0, -.6 * dip)
  p.turn('head', -8 * dip + 16 * toss, 8 * toss * wave(u, .1, 4), -6 * toss)
  p.move('head', 0, -.8 * dip, -1.5 * dip)
  oxLegs.plant(p, 'leg_front_left', 9 * scrape)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.4 * k)
  p.turn('heart', 2 * k, 0, 2 * k)
  p.turn('head', 10 * k, 8 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .5), rear = ramp(u, .16, .56), rest = ramp(u, .5, .88)
  oxLegs.fold(p, 80 * front, 80 * rear)
  p.turn('heart', 0, 0, 3 * rest)
  p.turn('head', 6 * hold(u, 0, .14, .22, .45) - 4 * rest, 10 * rest, 6 * rest)
  p.move('head', 0, -2 * rest, -2 * rest)
  return rest
 }
}
