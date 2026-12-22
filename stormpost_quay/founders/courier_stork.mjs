import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'

const {cos, PI} = Math

function build({bone, box, within}) {
 bone('heart', 0, 31, 3, null)
 within([0, 32, 3], {pitch: 24}, () => {
  box('plume', 0, 0, 1, 14, 13, 18)
  box('plume', 0, 1, -9, 12, 12, 6)
  box('plume', 0, -1, -13, 9, 9, 4)
  box('plume', 0, 0, 12, 11, 9, 6)
  box('navy', 0, 0, 18, 8, 4, 11)
  box('cream', 0, 2.5, 16, 7, 2, 9)
 })
 box('leather', 3, 41.5, -5, 15, 2, 4, {roll: 20, pitch: 24})
 box('leather', 8.2, 34, -5.5, 2, 14, 4, {pitch: 6})

 for (const s of sides) {
  bone('wing_' + side(s), s * 7, 39, -2)
  within([s * 8, 33, 3], {pitch: 26}, () => {
   box('plume', 0, 1.5, 0, 2, 12, 17)
   box('plume', 0, -1, 10, 2, 9, 7)
   box('navy', 0, -5, 7, 2, 5, 16)
   box('navy', 0, -3, 16, 2, 5, 8)
  })
 }
 bone('bag', 9, 28, -7)
 box('red+bolt:2', 12, 22, -7, 6, 10, 12)
 box('red', 12.2, 26.5, -7, 7, 4, 13)
 box('gold', 15.6, 26, -7, 2, 5, 4)
 box('navy', 12, 28.8, -7, 5, 2, 11)

 bone('neck', 0, 40, -8)
 box('knit', 0, 41, -9.5, 11, 5, 11, {pitch: 14})
 box('knit', 0, 38, -14, 6, 5, 4)
 box('plume', 0, 46, -9.5, 6, 8, 6, {pitch: 14})
 box('plume', 0, 52, -8.5, 5, 8, 5, {pitch: 4})
 bone('scarf_0', 2, 41, -4, 'neck')
 box('knit', 2, 41, 1, 0, 6, 10)
 box('knit', 4, 39, 0, 0, 5, 8, {yaw: 12})
 bone('scarf_1', 2, 41, 6, 'scarf_0')
 box('vane', 2, 41, 12, 0, 6, 12)

 bone('head', 0, 56, -8.5, 'neck')
 box('plume', 0, 59, -10, 8, 8, 10)
 box('ink+eyes:13:3,2,3,1+eyes:02:0,1,3,1', 0, 59.5, -12, 9, 5, 7)
 box('red', 0, 63.5, -10, 10, 3, 11)
 box('gold', 0, 64.2, -10.2, 11, 1, 12)
 box('navy+bolt:1:0', 0, 67, -10, 11, 5, 11)
 box('navy', 0, 70.5, -9.5, 13, 3, 13, {pitch: 6})
 box('ink', 0, 62.5, -18, 9, 1, 6, {pitch: -10})
 box('bill', 0, 59.4, -18.5, 5, 3, 7, {pitch: -4})
 box('bill', 0, 58.6, -26, 3, 2, 10, {pitch: -6})
 bone('bill', 0, 57.5, -15, 'head')
 box('bill', 0, 57, -18.5, 4, 2, 7, {pitch: -3})
 box('bill', 0, 56.6, -25.5, 3, 1, 8, {pitch: -3})

 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 26, 3)
  box('plume', s * 4, 24, 3, 5, 7, 6)
  box('bill', s * 4, 18, 3, 3, 8, 3)
  bone('shin_' + side(s), s * 4, 14, 3, 'leg_' + side(s))
  box('bill', s * 4, 14, 3, 4, 3, 4)
  box('bill', s * 4, 7, 3, 2, 12, 2)
  bone('foot_' + side(s), s * 4, 1.5, 3, 'shin_' + side(s))
  box('bill', s * 4, 1.5, 2.5, 4, 3, 5)
  for (const a of [-28, 0, 28]) within([s * 4, 1, 1], {yaw: a}, () => {
   box('bill', 0, 0, -3, 2, 2, 6)
   box('ink', 0, -.3, -6.5, 2, 1, 2)
  })
  box('bill', s * 4, .8, 6.5, 2, 1, 4)
 }
}

const stork = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'clatter', length: 2.8, gesture: true, step: .05}, hit(), death(2.2)
 ],
 scarf(p, u, amount, raise = 0) {
  p.turn('scarf_0', -raise + amount * .4 * wave(u, .1), amount * wave(u))
  p.turn('scarf_1', -raise * .4, amount * 1.8 * wave(u, .2))
 },
 idle(p, u) {
  p.turn('neck', 1.5 * wave(u))
  p.turn('head', 2 * wave(u, .15), 12 * wave(u, .2))
  p.turn('bag', 2 * wave(u, .2))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
  stork.scarf(p, u, 6)
 },
 walk(p, u) {
  p.move('heart', 0, .7 * breath(2 * u) - .35)
  p.turn('neck', -4 * wave(u, .1, 2))
  p.turn('head', 5 * wave(u, .1, 2))
  p.turn('bag', 6 * wave(u, .1))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   const thigh = 22 * wave(u, delay) + 12 * lift(u, delay), shin = -34 * lift(u, delay)
   p.turn('leg_' + side(s), thigh)
   p.turn('shin_' + side(s), shin)
   p.turn('foot_' + side(s), -thigh - shin)
   p.move('leg_' + side(s), 0, .6 + 1.2 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * 3 * breath(2 * u))
  }
  stork.scarf(p, u, 9, 8)
 },
 clatter(p, u) {
  const k = hold(u, .04, .28, .72, .96), clap = hold(u, .24, .3, .68, .74)
  p.turn('neck', 16 * k)
  p.turn('head', 34 * k)
  p.turn('bill', -9 * clap * (1 - cos(2 * PI * 14 * u)))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (34 * k + 5 * clap * wave(u, 0, 7)))
  stork.scarf(p, u, 7, 24 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 10 * k)
  p.turn('head', -9 * k)
  p.turn('bill', -14 * k)
  p.turn('scarf_0', -20 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 24 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4.55 * fold + 4.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + side(s), -44 * fold)
   p.turn('shin_' + side(s), 76 * fold)
   p.turn('foot_' + side(s), -32 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 18 * rest)
  }
  p.move('neck', 0, .5 * rest, -3 * rest)
  p.turn('neck', -44 * rest)
  p.turn('head', 14 * rest, 10 * rest)
  p.turn('bill', -8 * rest)
  p.turn('scarf_0', 2 * rest)
  p.turn('scarf_1', 24 * rest)
 }
}

export default {
 id: 'courier_stork',
 story: 'A stork walks the morning route with a red satchel. It claps its bill at every door and never leaves before the answer.',
 role: 'Creature', health: 24, collision: {width: 1, height: 3.4}, yaw: .84, pitch: .16,
 egg: ['#ece0cb', '#29596f'], build, motion: stork
}
