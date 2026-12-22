import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'
import {swing} from '../limbs.mjs'

export const id = 'tassel_crane'

export function model(creature) {
 const {bone, box, lotus, tassel} = creature(id, {
  story: 'A crane keeps the hours of the court. Two glass tassels hang from its crown and ring when it bows to the moon.',
  role: 'Creature', health: 24, collision: {width: 1, height: 3.2}, yaw: .86, pitch: .2
 })
 bone('heart', 0, 28, 4, null)
 box('marble', 0, 28, 4, 11, 12, 20, {pitch: 24})
 box('marble', 0, 33, -5, 8, 9, 8, {pitch: 24})
 box('glaze', 0, 34.5, 6, 9, 3, 16, {pitch: 24})
 box('glaze', 0, 23, 2, 8, 3, 14, {pitch: 24})
 box('marble', 0, 21.5, 17, 7, 4, 12, {pitch: 46})
 box('glaze', 0, 18, 20, 5, 3, 12, {pitch: 54})

 for (const s of sides) {
  bone('wing_' + side(s), s * 5.5, 35, -2)
  box('crest', s * 6.8, 30, 4, 3, 14, 17, {pitch: 24})
  box('marble', s * 6.9, 22.5, 12, 2, 6, 14, {pitch: 48})
  box('glaze', s * 6.5, 20, 14, 2, 4, 14, {pitch: 54})
  box('marble', s * 6.2, 16.5, 16, 2, 4, 14, {pitch: 60})
 }

 bone('neck', 0, 37, -7)
 box('glaze', 0, 37.5, -7.5, 7, 3, 7, {pitch: 18})
 box('marble', 0, 40, -7.2, 5, 4, 5, {pitch: 18})
 box('marble', 0, 44, -5.5, 4, 7, 4, {pitch: 26})
 bone('throat', 0, 47, -4.5, 'neck')
 box('marble', 0, 50.5, -5.2, 4, 9, 4, {pitch: -14})
 bone('head', 0, 55, -7, 'throat')
 box('marble', 0, 57, -9, 7, 7, 9)
 box('glaze', 0, 58.5, -9, 8, 3, 7)
 for (const s of sides) box('eye', s * 2.9, 57, -11, 3, 4, 4)
 box('ivory', 0, 56.6, -15.5, 5, 4, 6, {pitch: -5})
 box('ivory', 0, 55.6, -21, 3, 3, 8, {pitch: -9})
 box('ivory', 0, 54.2, -27.5, 1, 2, 8, {pitch: -12})
 box('marble', 0, 61.5, -10, 9, 2, 9)
 box('glaze', 0, 63.5, -10, 5, 2, 5)
 lotus(0, 64, -10)
 for (const s of sides) {
  box('ivory', s * 4, 63.5, -13.5, 2, 3, 2)
  box('ivory', s * 4, 63.5, -6.5, 2, 3, 2)
  box('ivory', s * 4, 60.5, -2.5, 1, 1, 9, {pitch: -16, yaw: s * 14})
  box('ivory', s * 2.5, 57.5, -2, 1, 1, 8, {pitch: 10, yaw: s * 20})
 }
 for (const s of sides) tassel('tassel_' + side(s), s * 5, 61.5, 1.5, 'head')

 for (const s of sides) {
  bone('leg_' + side(s), s * 3.5, 22, 3)
  box('marble', s * 3.5, 20, 3, 5, 8, 6)
  box('glaze', s * 3.5, 15.5, 3, 4, 2, 4)
  bone('shin_' + side(s), s * 3.5, 14, 3, 'leg_' + side(s))
  box('banded', s * 3.5, 8, 3, 2, 14, 2)
  bone('foot_' + side(s), s * 3.5, 1, 3, 'shin_' + side(s))
  box('ivory', s * 3.5, 1, 2, 3, 2, 4)
  for (const a of [-26, 0, 26]) box('ivory', s * 3.5 - Math.sin(a * Math.PI / 180) * 4, .6, 1 - Math.cos(a * Math.PI / 180) * 4, 2, 1, 6, {yaw: a})
  box('ivory', s * 3.5, .6, 6, 1, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'bow', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.turn('neck', 2 * wave(u))
  p.turn('throat', -2 * wave(u, .1), 5 * wave(u, .15))
  p.turn('head', 2 * wave(u, .2), 6 * wave(u, .2))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
  swing(p, ['tassel_right', 'tassel_left'], u, 8, 5)
 },
 walk(p, u) {
  p.move('heart', 0, .7 * breath(2 * u) - .35, 0)
  p.turn('neck', -5 * wave(u, .1, 2))
  p.turn('throat', 6 * wave(u, .1, 2))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   const thigh = 22 * wave(u, delay) + 12 * lift(u, delay), shin = -34 * lift(u, delay)
   p.turn('leg_' + side(s), thigh)
   p.turn('shin_' + side(s), shin)
   p.turn('foot_' + side(s), -thigh - shin)
   p.move('leg_' + side(s), 0, .5 + 1.2 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * 3 * breath(2 * u))
  }
  swing(p, ['tassel_right', 'tassel_left'], u, 16, 5)
 },
 bow(p, u) {
  const k = hold(u, .06, .36, .62, .95)
  p.turn('neck', -44 * k)
  p.turn('throat', -22 * k)
  p.turn('head', 26 * k)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * 44 * k)
   p.turn('tassel_' + side(s), 30 * k + 14 * k * wave(u, 0, 3))
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 14 * k)
  p.turn('head', -12 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 24 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4 * fold + 1.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + side(s), -42 * fold)
   p.turn('shin_' + side(s), 72 * fold)
   p.turn('foot_' + side(s), -30 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 16 * rest)
   p.turn('tassel_' + side(s), 30 * rest)
  }
  p.turn('neck', -52 * rest)
  p.turn('throat', -14 * rest)
  p.turn('head', 30 * rest, 12 * rest)
 }
}
