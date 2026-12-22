import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, hit, death, recoil} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box, drum} = creature('crucible_crab', {
  story: 'It found a cracked crucible by the pouring floor and wore it home. The metal inside never sets, and it tips a little out whenever the molds run dry.',
  role: 'Creature', health: 28, collision: {width: 1.4, height: 1.3}, yaw: .66, pitch: .3
 })
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7.5, 2, 18, 7, 14)
 box('guard', 0, 6.5, -5.5, 14, 5, 2)
 box('slate', 0, 3.5, 2, 12, 2, 10)
 for (const s of sides) {
  box('red', s * 8.5, 10.5, 2, 3, 2, 12)
  box('steel', s * 7.5, 12, -4, 2, 3, 2)
  box('eye', s * 7.5, 14.5, -4.5, 3, 3, 2)
 }
 bone('crucible', 0, 11, -3)
 drum('slate', 0, 15, 3, 12, 8, 2)
 drum('red', 0, 13, 3, 14, 2, 2)
 box('lava', 0, 18.5, 3, 8, 2, 8)
 box('steel', 0, 17.5, -4.5, 4, 2, 3)
 box('lava', 0, 18.5, -5, 2, 1, 2)
 for (const s of sides) box('plate', s * 7, 16, 3, 2, 4, 4)

 for (const s of sides) {
  bone('claw_' + side(s), s * 7, 7, -5)
  box('iron', s * 9, 7, -8, 4, 4, 7)
  bone('pincer_' + side(s), s * 10, 7.5, -11.5, 'claw_' + side(s))
  box('guard', s * 10.5, 8, -14.5, 7, 6, 7)
  box('ivory', s * 10.5, 10, -20, 5, 3, 5)
  bone('nip_' + side(s), s * 10.5, 6, -17.5, 'pincer_' + side(s))
  box('ivory', s * 10.5, 5.5, -20.5, 4, 2, 5)
 }

 for (const s of sides) [-1.5, 2.5, 6.5].forEach((z, i) => {
  bone('leg_' + i + '_' + side(s), s * 9, 6.5, z)
  box('red', s * 12, 6.5, z, 6, 2, 2)
  box('slate', s * 15.5, 3.5, z, 2, 7, 2)
  box('ivory', s * 15.5, .5, z - .5, 3, 1, 2)
 })
}

const crabLegs = sides.flatMap(s => [0, 1, 2].map(i => ({bone: 'leg_' + i + '_' + side(s), s, i})))
export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'scuttle', length: .8, loop: true, travel: true},
  {key: 'pour', length: 2.8, gesture: true}, hit, death(2)
 ],
 claws(p, raise, open, spread = 0) {
  for (const s of sides) {
   p.turn('claw_' + side(s), raise, s * spread)
   p.turn('pincer_' + side(s), raise * .4)
   p.turn('nip_' + side(s), -open)
  }
 },
 idle(p, u) {
  p.move('heart', 0, .3 * breath(u))
  motion.claws(p, 3 * wave(u, .1), 6 * lift(u, .2, 2) ** 3)
  p.turn('crucible', 0, 0, 1.5 * wave(u, .3))
  for (const {bone, s, i} of crabLegs) p.turn(bone, 0, 0, s * 2 * wave(u, i * .15))
 },
 scuttle(p, u) {
  for (const {bone, s, i} of crabLegs) {
   const delay = (i + (s > 0 ? 0 : 1)) % 2 ? .5 : 0
   p.turn(bone, 0, 10 * wave(u, delay), -s * 10 * lift(u, delay))
  }
  p.turn('heart', 0, 0, 2.5 * wave(u, .25, 2))
  p.turn('crucible', 0, 0, -1.5 * wave(u, .35, 2))
  motion.claws(p, 6 + 3 * wave(u, .1, 2), 4)
  p.land(1, /leg_/)
 },
 pour(p, u) {
  const k = hold(u, .06, .3, .7, .94), drip = k * lift(u, .1, 6)
  p.turn('crucible', -32 * k + 2 * drip)
  p.turn('heart', -5 * k)
  for (const {bone, s, i} of crabLegs) p.turn(bone, 0, 0, s * (i === 2 ? -6 : 4) * k)
  motion.claws(p, 22 * k, 18 * k * lift(u, 0, 3), 10 * k)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 8 * k, 0, 4 * k)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('crucible', 6 * k)
  motion.claws(p, 26 * k, 22 * k, -8 * k)
  for (const {bone, s} of crabLegs) p.turn(bone, 0, 0, -s * 8 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const start = hold(u, 0, .12, .2, .36), sink = smooth((u - .16) / .36), curl = smooth((u - .3) / .4)
  p.turn('heart', 6 * start - 4 * sink, 0, 8 * start - 10 * sink + 3 * bounce(u, .55, .08))
  for (const {bone, s, i} of crabLegs) p.turn(bone, 0, (i - 1) * 8 * curl, s * (20 * curl + 6 * start))
  motion.claws(p, 14 * start - 10 * curl, 20 * start, 14 * curl)
  p.turn('crucible', -14 * curl, 0, -6 * curl)
  p.land()
 }
}
