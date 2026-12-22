import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {bloom, swing} from '../limbs.mjs'

export const id = 'ziggurat_maw'

export function model(creature) {
 const {bone, box, petal, ring, lotus, tassel} = creature(id, {
  story: 'A crocodile carries the court temple on its back. The great lotus opens above four lantern towers whenever the moon reaches the pool.',
  role: 'Boss', health: 400, collision: {width: 3.2, height: 3.4}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 24, 0, null)
 box('marble', 0, 20, 2, 30, 16, 46)
 box('marble', 0, 29, 3, 36, 10, 42)
 box('glaze', 0, 35, 4, 33, 4, 40)
 box('glaze', 0, 25, -23, 25, 17, 10)
 box('marble', 0, 30, -21, 29, 11, 6)
 for (const s of sides) {
  box('marble', s * 17, 21, 3, 4, 8, 8)
  box('drape', s * 19, 27, 4, 2, 20, 14)
  box('drape', s * 16.5, 37.6, 4, 7, 2, 14, {roll: -s * 12})
 }

 bone('temple', 0, 37, 4)
 box('step', 0, 39, 4, 34, 4, 34)
 box('step', 0, 43, 4, 28, 4, 28)
 box('step', 0, 47, 4, 22, 4, 22)
 box('marble', 0, 50, 4, 18, 2, 18)
 box('cuff', 0, 55, 4, 10, 9, 10)
 box('marble', 0, 60.5, 4, 19, 3, 19)
 box('glaze', 0, 62.5, 4, 15, 2, 15)
 for (const s of sides) for (const e of sides) {
  const x = s * 10, z = 4 + e * 10
  box('marble', x, 50, z, 5, 3, 5)
  box('banded', x, 55, z, 3, 8, 3)
  box('marble', x, 60.5, z, 5, 4, 5)
  box('ivory', x, 63.5, z, 3, 3, 3)
 }
 for (const s of sides) for (const e of sides) {
  const x = s * 15, z = 4 + e * 15
  box('glaze', x, 41.5, z, 8, 3, 8)
  box('marble', x, 44, z, 6, 2, 6)
  box('banded', x, 49, z, 4, 8, 4)
  box('marble', x, 54.5, z, 7, 3, 7)
  if (e < 0) lotus(x, 56, z)
  else box('ivory', x, 57, z, 4, 3, 4)
 }
 ring(0, 63, 4, 2.4, 5, 36, 16, 6, 15, 3)
 box('pearl', 0, 70, 4, 3, 14, 3, {yaw: 45})
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  bone('petal_' + i, -4.2 * Math.sin(a), 63, 4 - 4.2 * Math.cos(a), 'temple')
  petal(0, 63, 4, 5, i * 45 + 22.5, 66, 8, 11, 0)
  petal(0, 63, 4, 4.2, i * 45, 40, 7, 14, 1)
 }

 bone('head', 0, 28, -27)
 box('marble', 0, 29, -34, 24, 14, 15)
 box('glaze', 0, 35, -33, 26, 4, 12)
 box('crest', 0, 39, -34, 15, 2, 13, {pitch: -14})
 box('marble', 0, 28.5, -51, 18, 8, 22)
 box('ivory', 0, 33, -47, 11, 2, 15)
 box('glaze', 0, 34, -42, 7, 2, 4)
 for (const s of sides) {
  box('marble', s * 10, 40, -29, 5, 8, 6, {pitch: 18, roll: -s * 10})
  box('ivory', s * 10.6, 45.5, -27, 3, 6, 4, {pitch: 18, roll: -s * 10})
  box('eye', s * 10.8, 32, -40.5, 4, 5, 4)
  box('marble', s * 10, 35.5, -40, 7, 2, 7, {roll: s * 14})
  box('ivory', s * 5, 33.5, -59, 5, 3, 5)
  box('marble', s * 10.5, 25, -38, 4, 8, 8)
  for (const z of [-60, -54, -47]) box('ivory', s * 8, 23, z, 2, 5, 2)
  box('ivory', s * 3.5, 23, -61, 2, 4, 2)
 }
 bone('jaw', 0, 21, -31, 'head')
 box('marble', 0, 17, -46, 19, 5, 30)
 box('maw', 0, 20, -45, 14, 1, 26)
 for (const s of sides) {
  for (const z of [-57, -50.5, -43]) box('ivory', s * 8.3, 21, z, 2, 4, 2)
  box('glaze', s * 9, 17.5, -35, 3, 5, 8)
 }

 for (const s of sides) {
  bone('shoulder_' + side(s), s * 18, 33, -13)
  box('marble', s * 19, 33, -13, 12, 4, 12)
  box('crest', s * 25.5, 27, -13, 4, 19, 19, {roll: s * 5})

  bone('leg_front_' + side(s), s * 17, 24, -13)
  box('marble', s * 18, 17, -13, 10, 12, 12)
  box('cuff', s * 18.5, 10, -14, 12, 9, 12)
  box('marble', s * 18.5, 3.5, -15, 13, 7, 13)
  for (let i = 0; i < 4; i++) box('ivory', s * 18.5 + (i - 1.5) * 3.4, 2, -22.5, 3, 4, 5)

  bone('leg_rear_' + side(s), s * 17, 24, 19)
  box('marble', s * 18, 23, 19, 11, 15, 16)
  box('glaze', s * 18.3, 29, 19, 12, 3, 17)
  box('cuff', s * 18.5, 11, 19, 11, 9, 11)
  box('marble', s * 18.5, 3.5, 18, 13, 7, 13)
  for (let i = 0; i < 4; i++) box('ivory', s * 18.5 + (i - 1.5) * 3.4, 2, 10.5, 3, 4, 5)
  for (const [i, z] of [0, 3.6, 7.2].entries()) tassel('tassel_' + side(s) + '_' + i, s * 20.6, 20, z)
 }

 const tail = [[24, 17, 12], [20, 14, 12], [15, 11, 12], [11, 8, 12], [7, 6, 11], [4, 4, 8]]
 let z = 23, y = 24
 tail.forEach(([w, h, d], i) => {
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y, z + d / 2, w, h, d + 2, {pitch: 9})
  box('glaze', 0, y + h / 2, z + d / 2, Math.max(2, w - 6), 3, d - 2, {pitch: 9})
  if (i < 5) for (const s of sides) {
   box('ivory', s * (w / 2 - 2), y + h / 2 + 1.5, z + d / 2, 3, 4, 5, {pitch: 9})
   box('glaze', s * (w / 2), y, z + d / 2, 2, Math.max(3, h - 5), 4, {pitch: 9})
  }
  z += d
  y -= 3.2
 })
}

const mawTassels = sides.flatMap(s => [0, 1, 2].map(i => 'tassel_' + side(s) + '_' + i))
function mawRest(p, u, sway = 5) {
 for (let i = 0; i < 6; i++) p.turn('tail_' + i, 0, sway * (.3 + i * .2) * wave(u, .1 + i * .12))
 swing(p, mawTassels, u, 5, 4)
}
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'bite', length: 1.4, trigger: true}, {key: 'sweep', length: 2, trigger: true},
  {key: 'bloom', length: 3.2, gesture: true}, hit(), death(2.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .5 * wave(u))
  p.turn('head', 1.6 * wave(u, .1), 3 * wave(u, .2))
  p.turn('jaw', -3 - 3 * breath(u))
  bloom(p, 8, 5 * wave(u))
  mawRest(p, u)
 },
 walk(p, u) {
  p.move('heart', 0, .8 * breath(2 * u) + 1.2, 0)
  p.turn('heart', 0, 2 * wave(u), 1.6 * wave(u, .25))
  p.turn('head', 1.5 * wave(u, .1, 2), -4 * wave(u))
  p.turn('jaw', -3)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 12 * wave(u, delay))
   p.move('leg_' + name + '_' + side(s), 0, 2.2 * lift(u, delay))
   if (e > 0) p.move('shoulder_' + side(s), 0, 1.8 * lift(u, delay + .04))
  }
  mawRest(p, u, 6)
 },
 bite(p, u) {
  const wind = hold(u, 0, .36, .44, .56), snap = hold(u, .46, .56, .68, 1)
  p.move('heart', 0, -wind, 1.2 * wind - 4 * snap)
  for (const s of sides) for (const name of ['front', 'rear']) {
   p.move('leg_' + name + '_' + side(s), 0, wind, -1.2 * wind + 4 * snap)
  }
  p.move('head', 0, 0, -2 * snap)
  p.turn('head', 14 * wind - 5 * snap)
  p.turn('jaw', -34 * wind)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, -2 * wind, 0)
  swing(p, mawTassels, u, 8 * (wind + snap), 0)
 },
 sweep(p, u) {
  const wind = hold(u, 0, .34, .4, .56), lash = hold(u, .42, .62, .72, 1)
  p.turn('heart', 0, 9 * wind - 13 * lash)
  p.turn('head', 5 * wind, 7 * wind - 8 * lash)
  p.turn('jaw', -14 * (wind + lash))
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, 0, (5 + 2 * i) * wind - (6 + 3 * i) * lash)
  for (const s of sides) for (let i = 0; i < 3; i++) p.turn('tassel_' + side(s) + '_' + i, 0, 0, s * 14 * (wind + lash))
 },
 bloom(p, u) {
  const open = hold(u, .05, .42, .7, 1), roar = hold(u, .3, .45, .68, .85)
  p.turn('head', 12 * open + 2 * roar * wave(u, 0, 8))
  p.turn('jaw', -26 * roar)
  p.move('temple', 0, .4 * roar * (1 + wave(u, 0, 6)))
  bloom(p, 8, -10 * hold(u, 0, .16, .2, .4) + 16 * open)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, -2 * open, 4 * wave(u, i * .1))
  swing(p, mawTassels, u, 6 * open, 0)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 6 * k, 5 * k)
  p.turn('jaw', -8 * k)
  p.turn('heart', 0, 0, k)
  bloom(p, 8, -8 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .3) / .5)
  const spread = smooth(u / .25)
  p.move('heart', 0, -9 * fall + strike(u, .6, .08))
  for (const s of sides) {
   for (const [name, e] of [['front', 1], ['rear', -1]]) p.move('leg_' + name + '_' + side(s), s * 5 * spread, 9 * fall, -e * 4 * spread)
   p.move('shoulder_' + side(s), s * 6.5 * spread, 0, -4 * spread)
  }
  p.turn('head', -3 * rest, 5 * rest)
  bloom(p, 8, 15 * rest)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, [-6, 0, 1, 0, 0, 0][i] * fall, (2 + i) * rest)
 }
}
