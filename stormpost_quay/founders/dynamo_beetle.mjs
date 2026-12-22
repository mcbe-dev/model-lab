import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, range, hit, death} from '../curves.mjs'

const {min} = Math

function build({bone, box, within, hull, hoop, goggle}) {
 bone('heart', 0, 13, 4, null)
 box('ink', 0, 11, 9, 24, 7, 28)
 box('leather', 0, 8, 8, 16, 3, 22)
 box('glow', 0, 17.5, 9, 13, 7, 22)
 for (const z of [0, 6, 12, 18]) box('gold', 0, 17, z, 16, 8, 2)
 hull({z: -10, d: 13, y: 15, W: 15, H: 12, sag: 9, c: 4, split: 2, upper: 'navy', lower: 'ink'})
 hoop({z: -4.5, d: 3, y: 15, W: 16, H: 13, c: 4, drop: 3}, 'gold')
 box('navy+bolt:4', 0, 27.4, -11, 10, 2, 10)

 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 22, 4)
  box('cream+airmail:45:2', s * 6, 22, 12.5, 11, 1, 19)
  bone('shell_' + side(s), s * 3, 28, -3)
  box('red+bolt:4', s * 6, 26, 10, 12, 4, 26)
  box('red', s * 12, 24.2, 11.5, 8, 3, 23, {roll: -s * 45})
  box('red+bolt:02', s * 14.6, 18.5, 11, 3, 10, 24)
  box('cream+airmail:02', s * 14.9, 13.4, 11, 3, 2, 24)
  box('red', s * 7, 22, 24.4, 12, 8, 3)
  box('cream', s * 1.4, 28, 10, 2, 1, 26)
  box('gold', s * 11, 27, -2, 6, 3, 3)
 }
 bone('key', 0, 18, 27)
 box('gold', 0, 18, 28, 3, 3, 6)
 for (const s of sides) {
  box('gold', s * 5, 18, 32.5, 3, 8, 2)
  for (const e of sides) box('gold', s * 3, 18 + e * 3.6, 32.5, 6, 2, 2)
 }
 box('gold', 0, 18, 31.5, 4, 3, 3)

 bone('head', 0, 14, -16)
 box('ink', 0, 14, -20, 17, 11, 9)
 box('navy', 0, 19, -19.5, 13, 3, 8)
 box('ink', 0, 10.5, -25, 11, 4, 3)
 for (const s of sides) {
  box('glow', s * 5.4, 14.5, -24.2, 4, 5, 1)
  goggle([s * 5.2, 22.4, -21], {pitch: 28, yaw: -s * 10}, 6, 2)
 }
 within([0, 17.5, -24], {pitch: 8}, () => {
  box('gold', 0, 0, -4, 6, 6, 11)
  within([0, 0, -8], {pitch: 26}, () => {
   box('gold', 0, 0, -4, 5, 5, 11)
   within([0, 0, -8], {pitch: 26}, () => {
    box('gold', 0, 0, -3, 4, 4, 8)
    for (const s of sides) within([0, 0, -6], {yaw: -s * 40}, () => {
     box('gold', 0, 0, -4, 3, 3, 9)
     box('gold', 0, 2, -8.5, 3, 6, 3)
    })
   })
  })
 })
 for (const s of sides) {
  bone('feeler_' + side(s), s * 7, 19, -23, 'head')
  within([s * 7, 19, -23], {yaw: -s * 46, pitch: 24}, () => {
   box('ink', 0, 0, -5, 2, 2, 10)
   box('bolt', 0, 0, -11, 3, 3, 3)
  })
  bone('jaw_' + side(s), s * 5, 9.5, -25, 'head')
  within([s * 5, 9.5, -25], {yaw: -s * 10}, () => {
   box('navy', 0, 0, -3, 3, 3, 7)
   box('navy', -s * 2, 0, -6, 4, 3, 3)
  })
  for (const [i, [z, yaw]] of [[-9, 26], [5, -4], [18, -30]].entries()) {
   bone('leg_' + i + '_' + side(s), s * 12, 9, z)
   within([s * 12, 9, z], {yaw: s * yaw}, () => {
    box('navy', s * 5, 2, 0, 12, 5, 5, {roll: s * 18})
    box('gold', s * 10.6, 3.6, 0, 4, 5, 6)
    box('navy', s * 12, -2.4, 0, 4, 9, 4, {roll: s * 14})
    box('ink', s * 13.6, -7.6, 0, 6, 2, 5)
   })
  }
 }
}

const legs = sides.flatMap(s => range(3).map(i => ({bone: 'leg_' + i + '_' + side(s), s, i, delay: (i + (s > 0)) % 2 ? .5 : 0})))
const beetle = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'scuttle', length: .8, loop: true, travel: true},
  {key: 'overcharge', length: 3, gesture: true, step: .05}, {key: 'gore', length: 1.8, trigger: true}, hit(), death(2.4)
 ],
 feelers(p, pitch, yaw = 0) {
  for (const s of sides) p.turn('feeler_' + side(s), pitch, s * yaw)
 },
 open(p, k) {
  for (const s of sides) {
   p.move('shell_' + side(s), 0, 0, 2.4 * min(1, 2 * k))
   p.turn('shell_' + side(s), -19 * k, s * 32 * k, s * 22 * k)
  }
 },
 plant(p, y) {
  p.move('heart', 0, y)
  for (const {bone} of legs) p.move(bone, 0, -y)
 },
 idle(p, u) {
  beetle.plant(p, .5 * wave(u))
  p.turn('key', 0, 0, 360 * u)
  p.turn('head', 2 * wave(u, .1), 4 * wave(u, .2))
  beetle.feelers(p, 8 * wave(u, .1, 2), 8 * wave(u))
  for (const s of sides) p.turn('jaw_' + side(s), 0, s * 6 * wave(u, .3, 2))
 },
 scuttle(p, u) {
  p.move('heart', 0, .6 + .5 * wave(u, 0, 2))
  p.turn('heart', 0, 0, 1.5 * wave(u))
  p.turn('key', 0, 0, 360 * u)
  for (const {bone, s, delay} of legs) {
   p.turn(bone, 0, s * 15 * wave(u, delay), s * 12 * lift(u, delay))
   p.move(bone, 0, -.5 + .6 * lift(u, delay))
  }
  p.turn('head', 2 * wave(u, .1, 2))
  beetle.feelers(p, 8 * wave(u, .2, 2))
 },
 overcharge(p, u) {
  const k = hold(u, .06, .26, .76, .94), buzz = hold(u, .24, .32, .7, .78)
  beetle.plant(p, 1.6 * k + .25 * buzz * wave(u, 0, 15))
  beetle.open(p, k)
  p.turn('key', 0, 0, 1440 * smooth(u))
  for (const s of sides) {
   const spread = hold(u, .14, .32, .66, .84)
   p.turn('wing_' + side(s), -9 * spread, s * 26 * spread, s * (9 * spread + 9 * buzz * wave(u, 0, 15)))
   p.turn('jaw_' + side(s), 0, -s * 14 * k)
  }
  p.turn('head', 7 * k)
  beetle.feelers(p, 12 * k + 4 * buzz * wave(u, 0, 10), -14 * k)
 },
 gore(p, u) {
  const wind = hold(u, 0, .32, .4, .52), toss = hold(u, .44, .58, .68, 1)
  p.move('heart', 0, -.6 * wind + 1.6 * toss, 4 * wind - 6 * toss)
  p.turn('heart', -2 * wind + 5 * toss)
  p.turn('head', -8 * wind + 9 * toss)
  p.turn('key', 0, 0, 720 * smooth(u))
  for (const {bone, s, i} of legs) {
   p.move(bone, s * 1.6 * toss, .6 * wind - 1.6 * toss - [.6, 0, -.8][i] * toss, -4 * wind + 6 * toss)
   p.turn(bone, 2 * wind - 4 * toss, 0, s * 4 * toss)
  }
  beetle.feelers(p, -10 * wind + 14 * toss)
  for (const s of sides) p.turn('jaw_' + side(s), 0, -s * 16 * wind)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .6 * k, 1.4 * k)
  for (const {bone} of legs) p.move(bone, 0, -.6 * k, -1.4 * k)
  p.turn('head', -6 * k, 7 * k)
  beetle.open(p, .24 * k)
  beetle.feelers(p, 18 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -3.97 * fall + .4 * strike(u, .5, .07))
  for (const {bone, s} of legs) {
   p.move(bone, s * 3.4 * fall, 3 * fall)
   p.turn(bone, 0, 0, s * 4 * fall)
  }
  beetle.open(p, .34 * rest)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, s * 12 * rest)
   p.turn('jaw_' + side(s), 0, -s * 10 * rest)
  }
  p.turn('key', 0, 0, 540 * (1 - (1 - min(1, u / .8)) ** 2))
  p.turn('head', 0, 5 * rest, 3 * rest)
  beetle.feelers(p, -16 * rest, 10 * rest)
 }
}

export default {
 id: 'dynamo_beetle',
 story: 'A beetle swallowed the quay generator and never needed lunch again. Wind the key before long flights.',
 role: 'Creature', health: 44, collision: {width: 1.9, height: 1.9}, yaw: .9, pitch: .44,
 egg: ['#b82e2e', '#352b3f'], build, motion: beetle
}
