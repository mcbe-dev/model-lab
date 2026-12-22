import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, recoil, hit, death, puffs} from '../curves.mjs'

export function model(creature) {
 const {bone, box} = creature('pipe_serpent', {
  story: 'A length of steam pipe that learned to crawl. The valve on its head hisses when it rears, and the flanges along its back stay warm for hours.',
  role: 'Creature', health: 24, collision: {width: .7, height: .5}, yaw: .7, pitch: .36
 })
 bone('heart', 0, 3, 0, null)
 box('iron', 0, 3, 1, 5, 5, 6)
 bone('head', 0, 3.5, -2)
 box('iron', 0, 3.5, -5, 6, 4, 6)
 box('copper', 0, 3.5, -2, 6, 6, 1)
 box('slate', 0, 2.5, -8.5, 4, 2, 1)
 box('red', 0, 6, -4.5, 3, 1, 3)
 box('steel', 0, 7, -4.5, 1, 1, 1)
 for (const s of sides) box('eye', s * 1.8, 5, -8.2, 2, 1, 1)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 8, -4.5, 'head')
  box('steam', 0, 8, -4.5, 3 - i, 3 - i, 3 - i)
 }
 const segments = [[5, 5], [4, 5], [4, 5], [3, 5], [2, 4]]
 let z = 4, parent = 'heart'
 segments.forEach(([w, d], i) => {
  bone('seg_' + i, 0, 3, z, parent)
  box('iron', 0, w / 2 + .5, z + d / 2, w, w, d)
  if (w > 2) box('copper', 0, w / 2 + .5, z, w + 1, w + 1, 1)
  else box('lamp', 0, 1.5, z + d, 2, 2, 1)
  if (w > 3) box('lava', 0, w + 1, z + d / 2, 2, 1, 2)
  parent = 'seg_' + i
  z += d
 })
}

const segs = [0, 1, 2, 3, 4].map(i => 'seg_' + i)
const serpentSteam = [0, 1, 2].map(i => 'smoke_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'slither', length: 1.2, loop: true, travel: true},
  {key: 'hiss', length: 2.6, gesture: true}, hit, death(2)
 ],
 // A travelling wave: each joint turns against the one before it.
 wave(p, u, amount, cycles = 1) {
  p.turn('head', 0, -amount * .6 * wave(u, 0, cycles))
  segs.forEach((name, i) => p.turn(name, 0, amount * (wave(u, (i + 1) * .16, cycles) - wave(u, i * .16, cycles))))
 },
 idle(p, u) {
  p.move('heart', 0, .1 * breath(u))
  motion.wave(p, u, 6)
  p.turn('head', 4 * hold(u, .2, .26, .4, .46), 10 * hold(u, .55, .62, .78, .85))
  puffs(p, serpentSteam, u, {cycles: 1, strength: .6 * hold(u, .2, .28, .4, .5), travel: [0, 6, 2]})
 },
 slither(p, u) {
  motion.wave(p, u, 16)
  p.turn('heart', 0, 8 * wave(u, .9))
  p.move('heart', -.6 * wave(u, .9))
 },
 hiss(p, u) {
  const k = hold(u, .06, .24, .76, .94)
  p.turn('heart', 22 * k)
  p.turn('head', -14 * k, 0, 5 * k * wave(u, 0, 7))
  p.turn('seg_0', -14 * k)
  p.turn('seg_1', -8 * k)
  puffs(p, serpentSteam, u, {cycles: 4, strength: 1.2 * hold(u, .28, .36, .66, .74), travel: [0, 10, 3]})
  p.land(1, /seg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 0, 12 * k)
  p.turn('head', 10 * k, -14 * k)
  p.turn('seg_0', 0, -10 * k)
  p.turn('seg_1', 0, 10 * k)
  puffs(p, serpentSteam, u, {cycles: 1, strength: k, travel: [0, 6, 2]})
 },
 death(p, u) {
  const rise = hold(u, 0, .14, .2, .34), roll = smooth((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', 10 * rise, 0, 170 * roll - 5 * bounce(u, .6, .07))
  p.turn('head', -10 * rise, 10 * rest)
  segs.forEach((name, i) => p.turn(name, 0, (i % 2 ? -1 : 1) * 10 * rest))
  p.land()
 }
}
