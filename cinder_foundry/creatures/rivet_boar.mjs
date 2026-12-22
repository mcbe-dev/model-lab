import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, hit, death, recoil, pairs, trot} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

export function model(creature) {
 const {bone, box} = creature('rivet_boar', {
  story: 'Scrap plates are its winter coat. The tusks never cool, so the smiths light their pipes on them.',
  role: 'Creature', health: 80, collision: {width: 1.9, height: 2.4}, yaw: .72, pitch: .24
 })
 bone('heart', 0, 20, 6, null)
 box('iron', 0, 21, 6, 20, 17, 32)
 box('iron', 0, 31, -1, 18, 6, 18)
 box('plate', 0, 34.5, -3, 21, 4, 15)
 for (let i = 0; i < 3; i++) box('red', 0, 30.2 - i * .9, 8 + i * 5, 21, 6, 4, {pitch: -12})
 for (const s of sides) {
  box('plate', s * 10.4, 29.5, -3, 3, 8, 13)
  box('plate', s * 10.6, 24.5, 13, 3, 8, 16)
  box('hazard', s * 10.4, 16.5, 12, 2, 8, 14)
  box('red', s * 10.2, 20, -3, 2, 11, 8)
  box('ivory', s * 5.5, 38.5, -5, 4, 7, 4, {pitch: -16})
  box('ivory', s * 5.5, 37.5, 1.5, 3, 5, 3, {pitch: -20})
  for (let i = 0; i < 3; i++) box('ivory', s * 5.5, 34.2 - i, 9 + i * 5, 3, 5, 3, {pitch: -26})
 }
 bone('tail', 0, 25, 21.5)
 box('iron', 0, 25, 24.5, 4, 4, 6)
 box('ivory', 0, 25, 28.5, 5, 5, 4)

 bone('head', 0, 23, -9.5)
 box('iron', 0, 24.5, -10, 11, 7, 7)
 box('iron', 0, 22, -18.5, 17, 16, 14)
 box('plate', 0, 30.5, -19.5, 18, 3, 11)
 box('red', 0, 31.5, -19.5, 8, 4, 13)
 box('iron', 0, 25, -26.5, 10, 4, 5)
 box('snout', 0, 19.5, -29, 12, 8, 9)
 for (const s of sides) {
  box('eye', s * 6.4, 25.5, -25.7, 4, 4, 1)
  box('plate', s * 8, 34.5, -15.5, 4, 7, 3, {roll: -s * 16})
  box('plate', s * 8.8, 22, -17.5, 2, 7, 7, {pitch: 45})
  box('tusk:0', s * 8.5, 16.5, -26, 5, 5, 7)
  box('tusk:1', s * 11, 18, -30.5, 5, 5, 5)
  box('tusk:2', s * 12, 23, -31.5, 4, 6, 4)
  box('tusk:3', s * 11.5, 28, -31, 3, 5, 3)
 }
 bone('jaw', 0, 15, -15, 'head')
 box('slate', 0, 13.5, -23.5, 10, 3, 14)

 for (const s of sides) for (const [name, z] of [['front', -2.5], ['rear', 17]]) {
  bone('leg_' + name + '_' + side(s), s * 7.5, 17, z)
  box('iron', s * 8, 12.5, z, 8, 11, 10)
  box('plate', s * 12.4, 12.5, z, 2, 7, 7, {pitch: 45})
  box('red', s * 8, 6, z, 7, 5, 8)
  box('slate', s * 8, 2.5, z, 8, 5, 9)
  for (const e of sides) box('ivory', s * 8 + e * 2.2, 1.5, z - 5.5, 4, 3, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'charge', length: 1.8, trigger: true}, {key: 'snort', length: 2.4, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.turn('head', 2 * wave(u, .1), 5 * wave(u))
  p.turn('jaw', -3 * breath(2 * u))
  p.turn('tail', 5 * wave(u, 0, 2), 12 * wave(u, .1, 2))
 },
 walk(p, u) {
  trot(p, u, 14, 1.8)
  p.turn('heart', 1.2 * wave(u, .2, 2))
  p.turn('head', 3 * wave(u, .1, 2), -2 * wave(u))
  p.turn('tail', 6 * wave(u, .1, 2), 8 * wave(u, .2))
  p.land(1, /leg_/)
 },
 charge(p, u) {
  const wind = hold(u, 0, .3, .36, .46), rush = hold(u, .38, .52, .6, .95), toss = hold(u, .5, .6, .68, .9)
  p.move('heart', 0, 0, 5 * wind - 14 * rush)
  p.turn('heart', -4 * wind + 3 * toss)
  p.turn('head', -7 * wind + 12 * toss, 0, 6 * toss * wave(u, 0, 3))
  p.turn('jaw', -10 * toss)
  p.turn('tail', 16 * (wind + rush))
  for (const {bone, e, s} of pairs) {
   const scrape = e > 0 && s > 0 ? hold(u, .04, .1, .26, .34) * wave(u, 0, 8) : 0
   p.turn(bone, 10 * wind * (e > 0 ? 1 : .4) + 4 * wind - 3 * toss + 10 * scrape + 20 * rush * wave(u, e > 0 ? 0 : .3, 5) * (1 - toss))
   p.move(bone, 0, max(0, scrape) * 1.4)
  }
  p.land(1, /leg_/)
 },
 snort(p, u) {
  const k = hold(u, .05, .2, .8, .98), puff = k * lift(u, .1, 3)
  p.turn('head', -5 * k + 7 * puff, 4 * k * wave(u, 0, 2))
  p.turn('jaw', -9 * puff)
  p.turn('leg_front_left', k * (14 * wave(u, 0, 3) - 5))
  p.move('leg_front_left', 0, k * (2.4 + 1.2 * lift(u, 0, 3)))
  p.turn('tail', 8 * k, 18 * k * wave(u, 0, 5))
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 5 * k, 5 * k)
  p.turn('jaw', -12 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('tail', 18 * k)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -5 * sag, 0, 8 * sag - 84 * fall + 5 * bounce(u, .59, .07))
  p.move('heart', -8 * fall)
  p.turn('head', -6 * sag + 3 * rest, 7 * rest)
  p.turn('jaw', -14 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s > 0 ? 1 : .5))
  p.turn('tail', -14 * rest)
  p.land()
 }
}
