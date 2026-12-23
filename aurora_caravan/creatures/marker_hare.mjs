import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {limbs} from '../gait.mjs'
import {rotate} from '../rig.mjs'
import {wave, breath, ramp, hold, bump, drop, hit, death, plume, quiet} from '../moves.mjs'
import {tone, noise, cluster, styles} from '../paint.mjs'

const {sin, cos, PI, max, min, hypot} = Math

const paints = {
 // A round eye on the flank of a socket: dark rim, aurora iris, black pupil and one glint near the nose.
 hareeye(f) {
  const {side, x, y, W} = f, back = side === 2 ? x : W - 1 - x
  if (side % 2 || side === 4) return tone('fur', side === 5 ? 3 : 5)
  if ((back === 0 || back === 4) && (y === 0 || y === 4)) return tone('fur', 5)
  if (back === 0 || back === 4 || y === 0 || y === 4) return tone('black', y === 0 ? 2 : 1)
  if (back === 1 && y === 1) return tone('glow', 4)
  return back === 2 && y === 2 ? tone('black', 0) : tone('glow', y === 1 ? 2 : y === 2 ? 1 : 2)
 },
 // Half of a folded ear leaf: a pale rim outside, pink skin towards the fold, black hair at the tip.
 hareear(f, part) {
  const {side, x, y, W, H} = f, black = Number(part[1]), rim = part[0] === 'a' ? x === W - 1 : x === 0
  if (side === 4 && black) return tone('black', 2)
  if (side < 4 && y < black + (black ? (x + side) % 2 : 0)) return tone('black', y === 0 ? 2 : 1)
  if (side === 1 && !rim) return tone('blush', black ? y < black + 2 ? 0 : 1 : y < H - 2 ? 2 : 1)
  return styles.tuft(f, rim && side === 1 ? 'fur6' : 'fur5')
 },
 harenose(f) {
  const {side, x, y, W} = f
  if (side === 1 && y && x === (W - 1) / 2) return tone('blush', 0)
  return tone('blush', side === 4 ? 3 : side === 5 ? 0 : y ? 1 : 2)
 },
 // The muzzle: white fur, a split lip under the nose and a few whisker roots.
 haremuzzle(f) {
  const {side, x, y, W, H} = f, middle = Math.abs(x - (W - 1) / 2)
  if (side === 1 && (y === H - 2 && middle < .6 || y === H - 1 && middle > .6 && middle < 1.6)) return tone('fur', 1)
  if ((side === 0 || side === 2) && y > 1 && y < H - 1 && (side === 2 ? x : W - 1 - x) === y - 1) return tone('fur', 3)
  return styles.tuft(f, 'fur57')
 }
}

// Snow thrown up around the right hind foot: name, x, z.
const puffs = [['a', -8, -2], ['b', -5, -4], ['c', -8, 3], ['d', -3, 0]]

export function model(creature) {
 const {bone, box, beam} = creature('marker_hare', {
  story: 'An arctic hare runs ahead with the trail markers in its saddle pack. It thumps the ice twice where the crust is thin.',
  role: 'Creature', health: 12, collision: {width: .8, height: 1.4}, yaw: .7, pitch: .22, paints
 })
 bone('heart', 0, 12, 2, 'root')
 box('tuft:fur5', 0, 12, .5, 8, 9, 11, {pitch: -8})
 box('blanket', 0, 17, .2, 10, 2, 8, {pitch: -8})
 for (const s of sides) box('blanket', s * 5, 14.2, .2, 1, 5, 8, {pitch: -8, roll: s * 6})
 box('girth', 0, 12, -2.4, 9, 10, 3, {pitch: -8})
 for (const s of sides) {
  bone('bag_' + side(s), s * 5.2, 16, .4)
  box('satchel', s * 6.6, 12.6, .4, 3, 5, 6)
  box('livery', s * 6.5, 15.4, .4, 4, 2, 7)
  box('clasp', s * 8.3, 13.4, .4, 1, 3, 3)
 }
 bone('pack', 0, 18, 2)
 box('roll:x', 0, 20.2, 1.8, 10, 4, 4)
 for (const s of sides) box('girth', s * 3, 20.2, 1.8, 2, 5, 5)
 box('satchel', 3.2, 19.6, 6, 3, 6, 3, {pitch: 8})
 box('girth', 3.2, 19.6, 6, 4, 2, 4, {pitch: 8})
 box('brass', 3.2, 22.6, 6.4, 4, 1, 4, {pitch: 8})
 box('chevron', 4, 24.5, 7.4, 1, 6, 1, {pitch: 12, roll: -6})
 box('chevron', 3.9, 24, 6, 1, 5, 1, {pitch: 6, roll: -10})
 bone('pole', 2.6, 21, 6, 'pack')
 box('pole', 2.6, 27, 6.4, 1, 13, 1, {pitch: 3})
 box('brass', 2.6, 34, 6.8, 2, 2, 2, {pitch: 3})
 bone('pennant', 2.6, 32, 7, 'pole')
 box('tag', 2.6, 30.5, 10.8, 0, 5, 7)

 bone('rump', 0, 12, 5)
 box('tuft:fur51', 0, 13, 7.4, 8, 9, 8, {pitch: 10})
 box('tuft:fur52', 0, 17.7, 6.4, 6, 2, 7, {pitch: 10})
 box('tuft:fur53', 0, 12.4, 11.6, 6, 7, 2, {pitch: 10})
 bone('tail', 0, 15.4, 11.6, 'rump')
 box('tuft:fur57', 0, 17, 13.6, 4, 5, 5, {pitch: -12})
 box('tuft:fur52', 0, 17, 13.6, 5, 4, 4, {pitch: -57})
 box('tuft:fur53', 0, 18, 14.2, 3, 5, 3, {pitch: -35})

 bone('chest', 0, 12.5, -3)
 box('tuft:fur53', 0, 11.2, -5, 7, 8, 7)
 box('tuft:fur54', 0, 11.9, -8.2, 5, 7, 3, {pitch: 12})
 bone('neck', 0, 13, -6.5, 'chest')
 box('tuft:fur57', 0, 15.6, -7.4, 5, 7, 5, {pitch: -20})
 bone('head', 0, 17.8, -7.6, 'neck')
 box('tuft:fur5', 0, 20.6, -8, 8, 7, 5)
 box('tuft:fur51', 0, 24.2, -8, 6, 1, 4)
 for (const s of sides) {
  box('tuft:fur52', s * 1.2, 19.9, -11.2, 4, 5, 7, {pitch: -18, yaw: s * 26})
  box('tuft:fur53', s * 2.9, 17.2, -9.8, 3, 3, 5, {yaw: s * 24})
 }
 box('tuft:fur51', 0, 21.5, -12, 3, 2, 6, {pitch: -30})
 box('haremuzzle', 0, 18.2, -14, 5, 3, 3, {pitch: -6})
 box('tuft:fur51', 0, 16.6, -12.8, 3, 1, 4)
 bone('nose', 0, 19.2, -15, 'head')
 box('harenose', 0, 19.4, -15.4, 3, 2, 1, {pitch: -6})
 bone('eyes', 0, 21.2, -10.6, 'head')
 for (const s of sides) box('hareeye', s * 3.1, 21.2, -10.4, 2, 5, 5, {yaw: s * 28})
 // Each ear is a leaf of folded slabs: the lower pair leans back, the upper pair bends forward again.
 const leaf = (s, x, y, z, height, black, pitch, out) => {
  for (const h of sides) {
   const turn = -s * 18 * PI / 180, across = h * .87
   box('hareear:' + (h > 0 ? 'a' : 'b') + black, x + across * cos(turn) - .5 * sin(turn), y, z - .5 * cos(turn) - across * sin(turn), 2, height, 1, {
    pitch, yaw: -s * 18 + h * 30, roll: -s * out
   })
  }
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 1.7, 22.6, -8, 'head')
  leaf(s, s * 2.2, 25.4, -7.3, 6, 0, 14, 10)
  bone('eartip_' + side(s), s * 2.7, 28, -6.6, 'ear_' + side(s))
  leaf(s, s * 3, 31, -6.7, 7, 3, -3, 5)
 }

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 3, 11.5, -6.5, 'root')
  box('tuft:fur56', s * 3.1, 9.8, -5.4, 3, 7, 5, {pitch: -20})
  bone('shin_front_' + side(s), s * 3, 7.6, -3.8, 'leg_front_' + side(s))
  beam('tuft:fur52', [s * 3, 8, -3.7], [s * 3, 1.4, -6.5], 2, 3)
  bone('paw_front_' + side(s), s * 3, 2.2, -6.2, 'shin_front_' + side(s))
  box('tuft:fur53', s * 3, 1, -7, 3, 2, 4)
  bone('leg_rear_' + side(s), s * 5, 11.5, 6, 'root')
  box('tuft:fur54', s * 5, 10.6, 5.6, 4, 10, 8, {pitch: -20})
  box('tuft:fur55', s * 5, 10.6, 5.6, 4, 8, 10, {pitch: -20})
  bone('shin_rear_' + side(s), s * 5, 7.2, 2.2, 'leg_rear_' + side(s))
  beam('tuft:fur51', [s * 5, 7.2, 2.2], [s * 5, 2.2, 8], 3, 3, 1)
  bone('paw_rear_' + side(s), s * 5, 2.2, 8, 'shin_rear_' + side(s))
  box('tuft:fur52', s * 5, 1, 5.5, 3, 2, 8)
  box('tuft:fur53', s * 5, 1, 0, 4, 2, 5)
 }
 puffs.forEach(([name, x, z]) => [0, 1, 2].forEach(i => {
  bone('spray_' + name + '_' + i, x, 1, z, 'root')
  box('snow', x, 1, z, 1, 1, 1)
 }))
}

const heart = ['heart', [0, 12, 2]], joints = {
 front: {x: 3, hip: [11.5, -6.5], knee: [7.6, -3.8], ankle: [2.2, -6.2], bend: -1, chain: [heart, ['chest', [0, 12.5, -3]]]},
 rear: {x: 5, hip: [11.5, 6], knee: [7.2, 2.2], ankle: [2.2, 8], bend: 1, chain: [heart, ['rump', [0, 12, 5]]]}
}
const place = limbs([heart], joints)
// Eases a leg into full stretch and full fold, where the joint would snap otherwise.
const put = (p, name, s, {x = 0, y = 0, z = 0, tilt = 0, flex = .9}) => {
 const {x: out, hip, knee, ankle, chain} = joints[name]
 const [, up, along] = chain.toReversed().reduce((at, [bone, pivot]) => {
  const {position = [0, 0, 0], rotation: [a, b, c] = [0, 0, 0]} = p.pose[bone] ?? {}
  return rotate(at.map((v, i) => v - pivot[i]), [-a, b, -c].map(v => v * PI / 180)).map((v, i) => v + pivot[i] + position[i])
 }, [s * out, ...hip])
 const full = hypot(hip[0] - knee[0], hip[1] - knee[1]) + hypot(knee[0] - ankle[0], knee[1] - ankle[1])
 const dy = ankle[0] + y - up, dz = ankle[1] + z - along, far = hypot(dy, dz)
 const ease = (over, room) => room * (1 - Math.exp(-over / room))
 const near = far > flex * full ? flex * full + ease(far - flex * full, (.985 - flex) * full) : far < .4 * full ? .4 * full - ease(.4 * full - far, .14 * full) : far
 place(p, name, s, {x, y: up + dy * near / far - ankle[0], z: along + dz * near / far - ankle[1], tilt})
}
// A curve through [time, value] keys that eases at every peak and, in a loop, closes on itself.
const track = (t, keys, loop) => {
 const n = keys.length, key = i => loop
  ? [keys[(i % n + n) % n][0] + Math.floor(i / n) * loop, keys[(i % n + n) % n][1]]
  : keys[max(0, min(n - 1, i))]
 if (loop) t = (t % loop + loop) % loop
 let i = keys.findIndex(([at]) => at > t)
 if (i < 0) i = n
 if (!loop && (i === 0 || i === n)) return keys[i && n - 1][1]
 const [a, b, c, d] = [-2, -1, 0, 1].map(k => key(i + k)), w = c[0] - b[0], v = (t - b[0]) / w
 const slope = (e, f, g) => (f[1] - e[1]) * (g[1] - f[1]) > 0 ? (g[1] - e[1]) / (g[0] - e[0]) * w : 0
 return join(v, b[1], slope(a, b, c), c[1], slope(b, c, d))
}
const join = (v, a, from, b, to) => a + from * v + (3 * (b - a) - 2 * from - to) * v ** 2 + (2 * (a - b) + from + to) * v ** 3

// Heel up, a foot rolls over its toes and the toes stay where they stood. Toes up, it rolls over the heel.
const foot = (p, name, s, {x = 0, y = 0, z = 0, heel = 0, load = 1, flex} = {}) => {
 const a = heel * PI / 180, reach = heel < 0 ? -1.4 : name === 'rear' ? 10.3 : 2.8
 put(p, name, s, {
  x, y: y + load * (2.2 * (cos(a) - 1) + reach * sin(a)), z: z + load * (reach * (cos(a) - 1) - 2.2 * sin(a)), tilt: -heel, flex
 })
}
const stand = p => {
 for (const s of sides) for (const name of ['front', 'rear']) foot(p, name, s)
}
const calm = p => {
 for (const [name] of puffs) quiet(p, 'spray_' + name)
}
// In a bound the planted paw runs back with the ground and the swing joins both ends at that same speed.
const speed = 42
const bound = (u, down, duty, from, rise, late = 1) => {
 const t = ((u - down) % 1 + 1) % 1
 if (t < duty) return {t, y: 0, z: from + speed * t, load: 1}
 const v = (t - duty) / (1 - duty), pull = speed * (1 - duty)
 return {t, y: rise * sin(PI * v ** late) ** 1.3, z: join(v, from + speed * duty, pull, from, pull), load: 1 - ramp(v, .1, .62)}
}
const rattle = (t, at, rate = 4, fade = 7) => t < at ? 0 : Math.exp(-fade * (t - at)) * sin(2 * PI * rate * (t - at))

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'thump', length: 2.4, gesture: true}, hit(), death(2)
 ],
 ears(p, back, out = 0, turn = 0, tip = back * .5) {
  for (const s of sides) {
   p.turn('ear_' + side(s), back, s * turn, -s * out)
   p.turn('eartip_' + side(s), tip, 0, -s * out * .4)
  }
 },
 idle(p, u) {
  const t = u * 3.2, puff = wave(u, 0, 6)
  const alert = track(t, [[1.72, 0], [1.9, 1.08], [2.05, 1], [2.5, 1], [2.95, 0]])
  p.move('heart', 0, .14 * puff + .7 * alert, .2 * wave(u, .1))
  p.turn('heart', 5 * alert, 0, .7 * wave(u, .2))
  p.turn('chest', .8 * puff + 3 * alert)
  p.turn('rump', -.7 * wave(u, .08, 6) - 2 * alert)
  p.turn('neck', 12 * alert - 2 * wave(u, .1))
  p.turn('head', -13 * alert + 2 * wave(u, .15, 2) * (1 - alert), 9 * wave(u, .02) * (1 - alert) - 10 * track(t, [[1.72, 0], [1.9, 1], [2.3, 1], [2.42, -.6], [2.6, -.6], [2.95, 0]]), 3 * wave(u, .3) * (1 - alert))
  const sniff = max(hold(t, .1, .2, .7, .85), hold(t, 1.2, 1.3, 1.6, 1.7), hold(t, 2.75, 2.85, 3, 3.12))
  p.move('nose', 0, .22 * sniff * wave(t, 0, 5), .1 * sniff)
  p.turn('nose', 9 * sniff * wave(t, 0, 5))
  const shut = max(bump(t, .95, .09), bump(t, 2.65, .09))
  p.grow('eyes', 1, 1 - .88 * shut, 1)
  p.turn('ear_left', 5 * wave(u, .1) - 9 * alert, -34 * hold(t, .3, .48, .95, 1.2), -5 * hold(t, .3, .48, .95, 1.2) + 3 * alert)
  p.turn('ear_right', 5 * wave(u, .35) - 9 * alert, 40 * hold(t, .95, 1.1, 1.45, 1.7), 7 * hold(t, .95, 1.1, 1.45, 1.7) - 3 * alert)
  p.turn('eartip_left', 7 * wave(u, .22) + 10 * rattle(t, .48) - 5 * alert)
  p.turn('eartip_right', 7 * wave(u, .47) + 10 * rattle(t, 1.1) - 5 * alert)
  p.turn('tail', -7 * alert, 0, 9 * hold(t, .5, .6, 1, 1.1) * wave(t, 0, 4))
  p.turn('pack', .8 * wave(u, .1, 6) - 2 * alert)
  p.turn('pole', 1.2 * wave(u, .3, 2) + 3 * rattle(t, 1.9, 3, 4), 0, 1.5 * wave(u, .15))
  p.turn('pennant', 0, 13 * wave(u, .2, 2) + 5 * wave(u, .4, 3))
  for (const s of sides) p.turn('bag_' + side(s), 0, 0, s * (1.2 + 1.2 * wave(u, .12, 6)))
  stand(p)
  calm(p)
 },
 hop(p, u) {
  const beat = keys => track(u, keys, 1), late = (by, keys) => track(u - by, keys, 1)
  const pitch = [[.02, 2], [.14, 6], [.31, 16], [.46, 4], [.62, -10], [.76, -11], [.9, -3]]
  const arch = [[.02, 1], [.14, .75], [.4, -1], [.58, -.6], [.78, .5], [.92, 1]]
  p.move('heart', 0, beat([[.02, -.8], [.12, -1.8], [.34, 2.4], [.45, 3.6], [.62, .4], [.7, -.8], [.88, 1.6]]), beat([[.1, 1], [.44, -1.6], [.74, .8]]))
  p.turn('heart', beat(pitch))
  p.turn('chest', -11 * beat(arch))
  p.turn('rump', 15 * beat(arch))
  p.move('rump', 0, 0, -1.3 * beat(arch))
  const nod = late(.03, pitch) - 11 * late(.03, arch)
  p.turn('neck', -.5 * nod - 8 * beat([[.12, -.2], [.42, 1], [.72, -1]]))
  p.turn('head', -.45 * nod + 3 * wave(u, .1))
  for (const s of sides) {
   const rear = bound(u, s > 0 ? 0 : .03, .33, -7.5, 3.6), front = bound(u, s > 0 ? .64 : .56, .2, -4.6, 5, 1.6)
   foot(p, 'rear', s, {...rear, x: -.5 * s * max(0, beat(arch)), flex: .84, heel: track(rear.t, [[0, 0], [.12, 4], [.33, 46], [.4, 52], [.66, 22], [.88, -14]], 1)})
   foot(p, 'front', s, {...front, flex: .8, heel: track(front.t, [[0, 0], [.1, 6], [.2, 40], [.36, 70], [.62, 44], [.88, -14]], 1)})
  }
  const wind = [[.02, 16], [.18, 26], [.44, 62], [.58, 44], [.74, -14], [.88, 12]]
  for (const s of sides) {
   p.turn('ear_' + side(s), late(s > 0 ? .02 : .05, wind), 0, -s * 4)
   p.turn('eartip_' + side(s), .5 * late(s > 0 ? .1 : .13, wind) - 6)
  }
  p.turn('tail', beat([[.05, 12], [.4, -22], [.75, 14]]))
  p.move('pack', 0, .5 * beat([[.1, -.6], [.5, 1], [.72, -.6], [.9, .4]]))
  p.turn('pack', beat([[.12, 3], [.44, -4], [.7, 4]]))
  p.turn('pole', late(.06, [[.12, 6], [.42, -5], [.7, 7]]), 0, 2 * wave(u, .2))
  p.turn('pennant', 0, 16 * wave(u, .3) + 7 * wave(u, .15, 2))
  for (const s of sides) p.turn('bag_' + side(s), beat([[.02, 20], [.3, 0], [.5, -5], [.76, 24]]), 0, s * beat([[.02, 27], [.3, 4], [.5, 13], [.6, 13], [.78, 32]]))
  calm(p)
 },
 thump(p, u) {
  const t = u * 2.4, sit = track(t, [[.02, 0], [.14, -.14], [.42, 1.07], [.58, 1], [1.92, 1], [2.24, -.06], [2.4, 0]])
  const crouch = hold(t, 0, .14, .2, .34) + .8 * hold(t, 2.12, 2.24, 2.26, 2.4)
  const beats = [1.2, 1.5], jolt = beats.reduce((sum, at) => sum + rattle(t, at - .02), 0)
  const kick = beats.reduce((sum, at) => sum + track(t, [[at - .18, 0], [at - .08, 1], [at, 0]]), 0)
  p.move('heart', 0, -.9 * sit - 1.1 * crouch + 1.7 * kick - .7 * jolt, 1.4 * sit)
  p.turn('heart', 33 * sit - 2 * kick + 1.6 * jolt, 0, -6 * kick)
  p.turn('rump', 5 * sit)
  p.turn('chest', 6 * sit)
  p.turn('neck', -8 * sit + 3 * jolt)
  const look = track(t, [[.5, 0], [.66, 1], [.86, 1], [1, 0], [1.68, 0], [1.76, -1], [1.94, -1], [2.1, 0]])
  p.turn('head', -26 * sit - 5 * jolt + 3 * kick, 15 * look, 4 * look)
  for (const s of sides) {
   foot(p, 'front', s, {y: 6.6 * max(0, sit), z: -2.6 * max(0, sit) + .5 * jolt, heel: 56 * max(0, sit)})
   foot(p, 'rear', s, s < 0 ? {y: 3.2 * kick, z: -3.4 * kick, heel: -22 * kick} : {})
  }
  for (const s of sides) {
   const swivel = track(t, s > 0 ? [[.5, 0], [.64, -1], [.9, -1], [1.02, 0], [1.7, 0], [1.8, -.8], [2, 0]] : [[.62, 0], [.76, 1], [.96, 1], [1.06, 0], [1.6, 0], [1.72, .8], [2, 0]])
   p.turn('ear_' + side(s), -10 * sit + 20 * crouch + 9 * jolt, 30 * swivel, -s * 4 * sit)
   p.turn('eartip_' + side(s), -5 * sit + 12 * crouch + 14 * rattle(t, 1.23) + 14 * rattle(t, 1.53))
   p.turn('bag_' + side(s), -8 * sit, 0, s * (2 * max(0, sit) + 9 * Math.abs(jolt)))
  }
  p.turn('tail', 12 * sit, 0, 8 * jolt)
  p.move('pack', 0, .5 * max(0, -jolt))
  p.turn('pack', -3 * sit + 2 * jolt)
  p.turn('pole', -4 * sit + 5 * rattle(t, 1.24) + 5 * rattle(t, 1.54) + 5 * rattle(t, .42, 2.5, 5))
  p.turn('pennant', 0, 12 * wave(u, .1, 3) * breath(u) + 18 * rattle(t, 1.24, 3, 4) + 18 * rattle(t, 1.54, 3, 4))
  const sniff = hold(t, .55, .65, 1, 1.05)
  p.move('nose', 0, .22 * sniff * wave(t, 0, 5))
  puffs.forEach(([name], i) => plume(p, 'spray_' + name, u + i * .04, {
   cycles: 6, strength: hold(t, 1.17, 1.2, 1.78, 1.95), travel: [[-7, 6, -3], [-1, 7, -7], [-7, 6, 4], [5, 6, -3]][i]
  }))
 },
 hit(p, u) {
  const k = track(u, [[0, 0], [.25, 1], [.5, .72], [.8, -.12], [1, 0]]), air = track(u, [[0, 0], [.25, 1], [.42, .9], [.72, -.35], [1, 0]])
  p.move('heart', 0, 2.8 * air, 1.6 * k)
  p.turn('heart', 7 * k, 0, 5 * k)
  p.turn('chest', -7 * k)
  p.turn('rump', 9 * k)
  p.turn('neck', 9 * k)
  p.turn('head', -14 * k, 14 * k, -6 * k)
  p.grow('eyes', 1, 1 - .6 * max(0, k), 1)
  motion.ears(p, 58 * k, 6 * k, 0, 18 * k)
  for (const s of sides) {
   foot(p, 'front', s, {y: 2.6 * max(0, air), z: 1.4 * k - s * .8 * k, heel: 30 * max(0, air)})
   foot(p, 'rear', s, {y: 1.8 * max(0, air), z: -1.6 * k, heel: 14 * max(0, air)})
   p.turn('bag_' + side(s), 0, 0, s * 14 * max(0, track(u, [[0, 0], [.35, 1], [.7, -.1], [1, 0]])))
  }
  p.turn('tail', -14 * k)
  p.turn('pack', -4 * k)
  p.turn('pole', 9 * track(u, [[0, 0], [.2, -1], [.5, .9], [.75, -.4], [1, 0]]))
  p.turn('pennant', 0, 26 * track(u, [[0, 0], [.3, 1], [.65, -.5], [1, 0]]))
  calm(p)
 },
 death(p, u) {
  const t = u * 2, sag = ramp(t, 0, .32), tip = drop((t - .22) / .42), rest = ramp(t, .5, .95)
  const flop = track(t, [[.45, 0], [.78, 1.08], [.9, .94], [1.05, 1]]), last = track(t, [[.8, 0], [1.18, 1.06], [1.3, .95], [1.45, 1]])
  p.move('root', 9 * tip)
  p.turn('root', 0, 0, 88 * tip - 6 * bump(t, .74, .1))
  p.move('heart', 0, -2.6 * sag * (1 - rest))
  p.turn('heart', -7 * sag * (1 - rest), 0, 5 * sag * (1 - tip))
  p.turn('chest', -4 * sag, 7 * flop)
  p.turn('rump', 5 * sag * (1 - rest))
  p.turn('neck', -10 * sag + 14 * rest, 10 * flop)
  p.turn('head', -8 * sag, 12 * flop, 8 * sag * (1 - rest))
  p.grow('eyes', 1, 1 - .88 * ramp(t, .75, .95), 1)
  put(p, 'front', -1, {y: .5 * rest, z: -5.4 * rest, tilt: -50 * rest})
  put(p, 'front', 1, {y: 1.4 * rest, z: -2.6 * rest + 1.5 * sag * (1 - rest), tilt: -62 * rest})
  put(p, 'rear', -1, {y: .2 * rest, z: 6 * rest, tilt: -44 * rest})
  put(p, 'rear', 1, {y: 1 * rest, z: 3.6 * rest, tilt: -36 * rest})
  p.turn('leg_front_right', 0, 0, -16 * flop)
  p.turn('leg_front_left', 0, 0, -16 * flop)
  p.turn('leg_rear_right', 0, 0, -4 * flop)
  p.turn('leg_rear_left', 0, 0, -12 * flop)
  p.turn('ear_right', 12 * sag + 14 * last, 0, 18 * last)
  p.turn('ear_left', 12 * sag + 24 * last, 0, 40 * track(t, [[.85, 0], [1.3, 1.05], [1.42, .96], [1.6, 1]]))
  p.turn('eartip_right', 10 * last, 0, 4 * last)
  p.turn('eartip_left', 14 * last, 0, 6 * last)
  p.turn('tail', 10 * rest, 0, 14 * flop)
  p.grow('bag_right', 1 - .5 * ramp(t, .5, .66), 1, 1)
  p.turn('bag_left', 0, 0, -10 * flop)
  p.turn('pack', 0, 0, 5 * flop)
  p.turn('pole', 0, 0, 20 * flop - 7 * hold(t, .2, .5, .55, .78))
  p.turn('pennant', 0, 12 * wave(t, 0, 2) * (1 - rest) - 74 * track(t, [[.6, 0], [1.05, 1.08], [1.2, .94], [1.35, 1]]))
  calm(p)
  return ramp(u, 0, .08)
 }
}
