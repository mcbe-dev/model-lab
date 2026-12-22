import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'

const {min} = Math

function build({bone, box, within, hull, hoop}) {
 bone('heart', 0, 26, 0, null)
 hull({z: 0, d: 14, y: 26, W: 8, H: 8, c: 3, sag: 7, upper: 'bill'})
 hull({z: -9, d: 4, y: 26, W: 6, H: 6, c: 2, sag: 5, upper: 'bill'})
 hull({z: 9, d: 4, y: 26, W: 6, H: 6, c: 2, sag: 5, upper: 'bill'})
 hoop({z: 0, d: 2, y: 26, W: 9, H: 9, c: 3, sag: 8}, 'navy')
 for (const s of sides) box('ink+glint:1', s * 2.6, 28, -11.2, 2, 2, 1)
 box('red', 0, 24.5, -11.2, 2, 1, 1)
 for (const [name, at, turn] of [['top', [0, 34, 0], 0], ['left', [-8, 28, 0], 90], ['right', [8, 28, 0], -90]]) {
  bone('spikes_' + name, ...at)
  within(at, {roll: turn}, () => {
   for (const z of [-5, 5]) box('cream', 0, .8, z, 1, 2, 1)
   box('cream', 0, .8, -9, 1, 2, 1)
  })
 }
 for (const s of sides) {
  bone('fin_' + side(s), s * 8, 24, -4)
  box('red', s * 9.5, 24, -4, 3, 1, 4, {roll: -s * 20})
 }
 bone('tail', 0, 26, 11)
 box('red', 0, 26, 13, 1, 6, 4)
 bone('prop', 0, 26, 15.5, 'tail')
 box('gold', 0, 26, 15.5, 2, 2, 1)
 for (const r of [0, 180]) within([0, 26, 15.8], {roll: r}, () => box('cream', 0, 3, 0, 2, 4, 1, {yaw: 18}))
 bone('basket', 0, 18, 0)
 for (const s of sides) box('ink', s * 3, 16, 0, 1, 4, 1)
 box('leather', 0, 12, 0, 7, 4, 5)
 box('gold', 0, 14.2, 0, 8, 1, 6)
 box('cream+envelope:13', -1, 14.5, 0, 3, 3, 1)
 box('cream+airmail', 1.6, 15, .5, 2, 3, 2)
}

const puffer = {
 step: .05,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'cruise', length: 1.2, loop: true, travel: true},
  {key: 'puff', length: 2.4, gesture: true}, hit(), death(2)
 ],
 spikes(p, out) {
  p.move('spikes_top', 0, out)
  p.move('spikes_left', -out)
  p.move('spikes_right', out)
 },
 fins(p, u, cycles, amount) {
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * amount * wave(u, s > 0 ? 0 : .25, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, 1 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 0, 1.5 * wave(u, .4))
  p.turn('basket', -1.5 * wave(u, .3), 0, 2 * wave(u, .45))
  p.turn('tail', 0, 8 * wave(u, .1, 2))
  p.turn('prop', 0, 0, 360 * 2 * u)
  puffer.fins(p, u, 4, 18)
 },
 cruise(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -5)
  p.turn('basket', 5 - 2 * wave(u, .3, 2))
  p.turn('tail', 0, 12 * wave(u, .1, 2))
  p.turn('prop', 0, 0, 360 * 4 * u)
  puffer.fins(p, u, 6, 24)
 },
 puff(p, u) {
  const k = hold(u, .15, .26, .62, .8), shake = strike(u, .2, .06)
  p.move('heart', 0, 1.5 * k)
  p.turn('heart', 0, 0, 4 * shake * wave(u, 0, 10))
  puffer.spikes(p, 2 * k)
  p.turn('basket', 0, 0, 8 * k * wave(u, .1, 4))
  p.turn('tail', 0, 20 * k * wave(u, 0, 8))
  p.turn('prop', 0, 0, 360 * 3 * u)
  puffer.fins(p, u, 12, 10 + 20 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1 * k, 1.4 * k)
  p.turn('heart', 10 * k, 0, 12 * k)
  puffer.spikes(p, 1.2 * k)
  p.turn('basket', -10 * k)
  p.turn('prop', 0, 0, 360 * u)
  puffer.fins(p, u, 4, 14)
 },
 death(p, u) {
  const fall = smooth(u / .7), rest = smooth((u - .55) / .4)
  p.move('heart', 0, -9.9 * fall + .4 * strike(u, .76, .06))
  p.turn('heart', 0, 30 * fall, 8 * rest)
  p.turn('basket', 0, 0, -8 * rest)
  p.move('basket', 0, 0, 0)
  p.turn('tail', 0, 10 * rest)
  p.turn('prop', 0, 0, 540 * (1 - (1 - min(1, u / .8)) ** 2))
  puffer.fins(p, u, 6, 16 * (1 - fall))
 }
}

export default {
 id: 'blimp_puffer',
 story: 'A pufferfish swallowed enough warm air to float and now tows the small parcels between the islands. When it is startled, the parcels get startled too.',
 role: 'Creature', health: 12, collision: {width: 1, height: 1.6}, yaw: .64, pitch: .2, floats: true,
 egg: ['#f2b22a', '#1f475e'], build, motion: puffer
}
