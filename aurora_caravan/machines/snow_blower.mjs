import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {addStyles, tone, noise, cluster, border, runs} from '../paint.mjs'
import {hit, death} from '../moves.mjs'
import {wheel, slide, stay} from './parts.mjs'

const {sin, cos, PI, max, min, exp} = Math
// The snow takes one road: auger, paddle wheel, chute, flap. Orange and white
// stripes mark every part of it that moves.
const enamel = {white: ['fur', 5], orange: ['cloth', 3]}
const coat = (name, f, lift = 0) => {
 const n = cluster(f, 3), {side, y, H} = f
 return tone(enamel[name][0], enamel[name][1] + lift + (side === 4 || side < 4 && y === 0 ? 1 : 0) - (side === 5 || side < 4 && y === H - 1 && H > 2 ? 1 : 0) + (n > .8 ? 1 : n < .16 ? -1 : 0))
}
addStyles({
 // A flight of the double screw: one start is orange, the other white, so the
 // two ribbons wind around the shaft like a barber pole.
 blower_flight(f) {
  const {y, H, side} = f, up = side === 4 || side < 4 && y < H / 2
  const rim = side > 3 ? 0 : min(y, H - 1 - y)
  if (rim > 3) return tone('strap', 1 + runs(f))
  return up ? tone('cloth', (rim ? 3 : 4) - (rim > 2 ? 1 : 0) + (side > 3 ? runs(f) : 0)) : tone('fur', (rim ? 5 : 6) - (rim > 2 ? 1 : 0) - (side > 3 ? runs(f) : 0))
 },
 // The dark eave of the roof with a brass drip edge.
 blower_eave(f) {
  if (f.side < 4) return tone('strap', 3 + runs(f))
  return tone('strap', (border(f) ? 2 : 3) + (cluster(f) > .7 ? 1 : 0))
 },
 // The chain guard of the auger: riveted black steel with a slot.
 blower_guard(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('strap', 2 + runs(f))
  if (H > 3 && y === 2 && x > 1 && x < W - 2) return tone('black', x % 2)
  return tone('strap', (y === 0 ? 4 : y === H - 1 ? 1 : 3) - (noise(x, y, 8) > .78 ? 1 : 0))
 },
 // The elbow of the chute wears a white hoop, which shows how far it bends.
 blower_hoop(f) {
  const {x, y, side} = f
  if (side > 3 || y < 2 || y > 3) return coat('orange', f)
  return tone('fur', (y === 2 ? 6 : 4) - (noise(x, y, side) > .8 ? 1 : 0))
 },
 // The end of the chute: a dark throat in a brass lip.
 blower_mouth(f) {
  if (f.side !== 4) return coat('orange', f)
  if (border(f) === 0) return tone('brass', 3 + (f.x + f.y) % 2)
  return tone('black', border(f) === 1 ? 1 : 0)
 },
 blower_coal(f) {
  const n = noise(f.x, f.y, f.side + 3)
  return tone('black', (f.side === 4 ? 2 : 1) + (n > .74 ? 2 : n < .3 ? -1 : 0))
 },
 // The fuel door of the stove: a brass frame and three slots.
 blower_door(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (side !== 0 && side !== 2) return tone('brass', 2 + runs(f))
  if (edge === 0) return tone('brass', (y === 0 || x === 0 ? 3 : 1) + (x + y) % 2)
  if (x > 1 && x < W - 2 && y > 1 && y < H - 2 && y % 2 === 0) return tone('black', 0)
  return tone('strap', 3 - (y > H / 2 ? 1 : 0) + (noise(x, y, 6) > .8 ? 1 : 0))
 }
})

export function model(creature) {
 const {bone, box, beam} = creature('snow_blower', {
  story: 'A stove on four wheels with a striped auger across its nose. It chews through the drifts ahead of the sleds and throws the snow high over its shoulder.',
  role: 'Creature', health: 34, collision: {width: 1.4, height: 1.8}, yaw: .74, pitch: .22
 })
 // The body pitches about its rear axle.
 bone('heart', 0, 6, 9, 'root')
 box('stove', 0, 7, 4.5, 10, 4, 21)
 box('stove', 0, 10.5, 5, 12, 3, 14)
 box('livery', 0, 18, 5, 14, 12, 15)
 box('porthole', 0, 18, -3.5, 14, 12, 2)
 box('blower_eave', 0, 24.5, 4.5, 16, 1, 18)
 box('livery', 0, 24.2, -6.4, 14, 1, 4, {pitch: -14})
 box('snow', 0, 26, 4.5, 14, 2, 16)
 box('snow', -2, 27.5, 3.5, 8, 1, 10)
 box('brass', 4, 27.4, 8.5, 5, 1, 5)
 box('pole', 4, 30.5, 8.5, 3, 7, 3)
 box('louvre', 0, 18.5, 13, 10, 8, 1)
 box('crate', 0, 10.5, 15, 12, 5, 5)
 box('blower_coal', 0, 13.3, 15, 10, 1, 3)
 box('blower_coal', -1.5, 14.2, 15, 5, 1, 2)
 box('gloom', 6.8, 18.5, 1, 1, 7, 6)
 for (const s of sides) {
  box('livery', s * 9.5, 13.2, 9, 5, 1, 8)
  box('livery', s * 9.5, 11.4, 3.5, 5, 1, 5, {pitch: -45})
  box('livery', s * 9.5, 11.8, 14.5, 5, 1, 4, {pitch: 45})
 }
 beam('shaft', [-7.8, 14.6, 10.5], [-7.8, 21.5, -1], 1, 1)
 box('steel', -7.8, 21.6, -1.4, 1, 5, 5, {pitch: 31})
 box('webbing', -7.6, 17.4, 6, 2, 3, 2)

 for (const s of sides) {
  bone('step_' + side(s), s * 9.5, 9.3, 1.5)
  box('tread', s * 9.5, 9.3, -2, 5, 1, 7)
 }
 bone('door', 7.5, 18.5, -2.5)
 box('blower_door', 7.7, 18.5, 1, 1, 8, 7)
 box('brass', 8.6, 18.5, 3.4, 1, 3, 1)
 bone('wiper', 4.5, 13.4, -4.8)
 box('iron', 1.5, 13.4, -5.1, 7, 1, 1)
 bone('cap', 4, 34, 8.5)
 for (const s of sides) box('iron', 4 + s, 34.5, 8.5 + s, 1, 4, 1)
 box('stove', 4, 36.5, 8.5, 6, 1, 6)
 box('iron', 4, 37.5, 8.5, 3, 1, 3)
 bone('steam_0', 4, 39, 8.5)
 box('steam', 4, 39, 8.5, 3, 3, 3)

 // The housing hangs from the front of the frame.
 bone('scoop', 0, 7, -6)
 box('cowl:1', 0, 6, -7.5, 22, 8, 1)
 box('cowl:5', 0, 11, -9.5, 22, 1, 5, {pitch: 45})
 box('cowl:5', 0, 12.9, -14.2, 22, 1, 6)
 box('cowl:5', 0, 12, -17.2, 22, 1, 4, {pitch: -30})
 box('chevron', 0, 11, -19.5, 26, 2, 1)
 box('brass', 0, 1.5, -18.5, 22, 1, 3)
 for (let i = -2; i < 3; i++) box('steel', i * 4.4, 1.5, -20, 2, 1, 2, {yaw: 45})
 for (const s of sides) {
  box('cowl:' + (s > 0 ? 0 : 2), s * 12, 6, -14, 2, 9, 12)
  box('livery', s * 12, 12, -14, 2, 3, 9)
  box('iron', s * 12, 1, -14, 3, 1, 11)
  box('iron', s * 5, 7, -5.5, 2, 3, 3)
 }
 box('snow', 6, 13.9, -13.5, 10, 1, 5)
 box('snow', 7, 14.6, -13, 6, 1, 3)
 // The chain from the engine to the auger runs in a guard on the left side.
 beam('blower_guard', [13.5, 6.5, -14.5], [13.5, 8.8, -7], 1, 5, 3)
 box('iron', 9, 8.9, -6.2, 8, 2, 2)
 for (const s of sides) {
  bone('spray_jaw_' + side(s) + '_0', s * 6, 8, -20, 'scoop')
  box('snow', s * 6, 8, -20, 3, 3, 3)
 }

 // A double screw, left-handed on one side and right-handed on the other: when
 // it turns with the wheels, both halves carry their stripes to the paddles.
 bone('auger', 0, 6.5, -14, 'scoop')
 box('iron', 0, 6.5, -14, 22, 3, 3)
 for (const s of sides) for (let i = 0; i < 4; i++) box('blower_flight', s * (3.5 + 2 * i), 6.5, -14, 2, 10, 3, {pitch: 45 - 45 * i})
 box('brass', 14.3, 6.5, -14, 1, 3, 3)
 box('brass', -13.3, 6.5, -14, 1, 4, 4)
 box('brass', 0, 6.5, -14, 4, 5, 5)
 for (const pitch of [45, -45]) box('brass', 0, 6.5, -14, 3, 10, 1, {pitch})
 bone('spark_0', 0, 8, -19.5, 'scoop')
 box('lamp', 0, 8, -19.5, 1, 1, 1)

 // The chute faces the right side of the road and swivels on its ring.
 bone('chute', -9.5, 14, -13.5, 'scoop')
 box('brass', -9.5, 14.2, -13.5, 7, 2, 7)
 box('livery', -9.5, 19, -13.5, 5, 9, 5)
 box('chevron', -9.5, 17, -13.5, 6, 2, 6)
 box('brass', -9.5, 23.3, -13.5, 6, 1, 6)
 bone('spout', -9.5, 24, -13.5, 'chute')
 box('livery', -10.3, 25.9, -13.5, 5, 7, 5, {roll: 18})
 box('blower_hoop', -12.9, 29.9, -13.5, 6, 6, 6, {roll: 48})
 box('blower_mouth', -16.7, 32, -13.5, 6, 5, 7, {roll: 78})
 bone('flap', -18.4, 35.3, -13.5, 'spout')
 box('brass', -20.7, 34.3, -13.5, 1, 5, 8, {roll: 113})
 arc.forEach(([x, y], i) => {
  const name = 'spray_' + 'abcdefg'[i] + '_0'
  bone(name, x, y, -13.5, 'chute')
  box('snow', x, y, -13.5, 3, 3, 3)
 })

 bone('axle_rear', 0, 6, 9, 'root')
 box('iron', 0, 6, 9, 15, 2, 2)
 for (const s of sides) {
  wheel(bone, box, 'wheel_rear_' + side(s), [s * 9.5, 6, 9], {d: 12, w: 4, parent: 'axle_rear', hub: [s]})
  // Each front wheel carries its own half of the axle, which breaks in the middle.
  bone('arm_front_' + side(s), s * 9, 4, -2, 'root')
  box('iron', s * 4.5, 4, -2, 6, 2, 2)
  wheel(bone, box, 'wheel_front_' + side(s), [s * 9, 4, -2], {d: 8, w: 3, parent: 'arm_front_' + side(s), hub: [s]})
 }
}
// The throw: seven points from the flap up over the top and down again.
const arc = [[-23, 34], [-26, 36.5], [-29.5, 38], [-33, 38], [-36, 36.5], [-39, 34], [-41, 30]]

const radius = {front: 4, rear: 6}
const degrees = a => a * 180 / PI
const turnWheels = (p, travel) => {
 for (const s of sides) for (const [name, r] of Object.entries(radius)) p.turn('wheel_' + name + '_' + side(s), degrees(travel / r))
}
// The whole machine rolls along the road: the wheels agree with the distance.
const roll = (p, travel) => {
 p.move('root', 0, 0, travel)
 turnWheels(p, travel)
}
const puff = (p, name, on) => p.grow(name + '_0', on ? 1 : 0)
// A shaft that spins up from a to b, keeps its speed and runs down from c to d.
const spin = (t, a, b) => {
 const x = max(0, min(1, (t - a) / (b - a)))
 return (b - a) * (x ** 3 - x ** 4 / 2) + max(0, t - b)
}
const spun = (t, a, b, c, d) => (spin(t, a, b) - spin(t, c, d)) * 2 / (c + d - a - b)
// A loose part swings after a knock, or lets go and sags to its new rest.
const sway = (t, at, rate, fade) => t < at ? 0 : exp(-fade * (t - at)) * sin(2 * PI * rate * (t - at))
const sag = (t, at, rate, fade) => {
 if (t < at) return 0
 const w = 2 * PI * rate, s = t - at
 return 1 - exp(-fade * s) * (cos(w * s) + fade / w * sin(w * s))
}
const fall = (t, from, to) => max(0, min(1, (t - from) / (to - from))) ** 2

export const motion = {
 clips: [
  {key: 'idle', length: 7, loop: true, spins: true}, {key: 'roll', length: 2.2, loop: true, travel: true, spins: true},
  {key: 'blow', length: 4.2, gesture: true}, hit(.6), death(2.8)
 ],
 // The chute looks around like a periscope. The engine only breathes steam.
 idle(p, u, t) {
  p.turn('chute', 0, -40 * slide(t, .4, 1.7) + 64 * slide(t, 2.6, 4.4) - 24 * slide(t, 5.4, 6.5))
  p.turn('spout', 0, 0, -8 * stay(t, 1.4, 1.95, 2.25, 2.9) - 5 * stay(t, 4.1, 4.6, 4.9, 5.5))
  p.turn('flap', 0, 0, -16 * stay(t, 1.6, 2.1, 2.45, 3.05) - 12 * stay(t, 4.3, 4.8, 5.05, 5.7))
  p.turn('wiper', 0, 0, -84 * stay(t, 4.7, 5.2, 5.25, 5.75))
  const beat = (t % 1.75) / 1.75
  p.move('cap', 0, .7 * stay(beat, .05, .25, .35, .8))
  puff(p, 'steam', beat > .1 && beat < .16)
 },
 roll(p, u, t) {
  turnWheels(p, -6 * PI * 8 / 2 * u)
  p.turn('auger', -1080 * u)
  p.move('cap', 0, .7)
  puff(p, 'steam', true)
  puff(p, 'spray_jaw_right', t < .3 || t > 1 && t < 1.3)
  puff(p, 'spray_jaw_left', t > .5 && t < .8 || t > 1.6 && t < 1.9)
 },
 blow(p, u, t) {
  const push = stay(t, .55, 1.2, 3.1, 3.85), lean = stay(t, .75, 1.35, 2.9, 3.5), throwing = t > .95 && t < 3.05
  roll(p, -3 * push)
  p.turn('heart', -1.8 * lean)
  p.turn('auger', -1800 * spun(t, .2, 1.1, 3, 3.9))
  p.turn('chute', 0, 32 * slide(t, 0, .55) - 72 * slide(t, 1.1, 3) + 40 * slide(t, 3.25, 4))
  p.turn('spout', 0, 0, -8 * stay(t, .4, .95, 3, 3.6))
  p.turn('flap', 0, 0, -30 * stay(t, .5, 1, 3.1, 3.6) - 6 * sway(t, 3.6, 3, 7))
  p.turn('wiper', 0, 0, -84 * (stay(t, 1.3, 1.65, 1.7, 2.05) + stay(t, 2.2, 2.55, 2.6, 2.95)))
  p.move('cap', 0, 1.4 * stay(t, .5, 1.1, 3, 3.9))
  puff(p, 'steam', t > .2 && t < 3.8)
  arc.forEach((_, i) => puff(p, 'spray_' + 'abcdefg'[i], throwing && t > .95 + .05 * i))
  puff(p, 'spray_jaw_right', t > .9 && t < 3)
  puff(p, 'spray_jaw_left', t > 1.05 && t < 3)
 },
 hit(p, u, t) {
  const shove = slide(t, -.05, .12) * (1 - slide(t, .18, .58))
  roll(p, 2.4 * shove)
  p.turn('heart', 4 * slide(t, -.04, .1) * (1 - slide(t, .1, .3)) - 1.2 * stay(t, .24, .36, .38, .56))
  p.turn('chute', 0, 14 * stay(t, 0, .14, .16, .36) - 5 * stay(t, .28, .4, .42, .58))
  p.turn('flap', 0, 0, -26 * stay(t, .02, .16, .18, .4))
  p.move('cap', 0, 1.6 * stay(t, .02, .14, .16, .34))
  puff(p, 'steam', t > .05 && t < .2)
 },
 death(p, u, t) {
  const drop = fall(t, .5, .95), P = 15 * drop - 1.6 * stay(t, .95, 1.05, 1.07, 1.2)
  const kick = stay(t, .16, .26, .3, .55)
  p.turn('heart', -P + 2.4 * kick)
  p.move('root', 0, 0, 1.2 * kick)
  p.turn('auger', -140 * fall(t, 0, .18) ** .5 + 32 * slide(t, .18, .3) - 10 * slide(t, .3, .5))
  for (const s of sides) {
   p.turn('arm_front_' + side(s), 0, 0, s * 24 * drop)
   p.move('arm_front_' + side(s), 0, .3 * drop)
   // The folding wheel pushes its step up against the fender.
   const push = max(0, drop - .2) / .8
   p.move('step_' + side(s), 0, 1.6 * push)
   p.turn('step_' + side(s), 25 * push)
  }
  scoopOnFloor(p, P, -.5 * drop, -2 * slide(t, .7, 1.15), 0)
  p.turn('chute', 0, 0, 9 * sag(t, .95, 1.1, 5))
  p.turn('spout', 0, 0, 40 * sag(t, 1, .9, 4))
  p.turn('flap', 0, 0, 24 * sag(t, 1.1, 1.4, 4))
  p.turn('wiper', 0, 0, 32 * sag(t, 1, 1.3, 4))
  p.turn('door', 0, 105 * sag(t, .85, .8, 4.5))
  p.move('cap', 2.6 * slide(t, .3, .85), 5 * stay(t, .28, .5, .5, .85) - 1.2 * slide(t, .6, .9))
  p.turn('cap', 0, 0, -26 * slide(t, .4, .9))
  puff(p, 'steam', t > .25 && t < 1.1 || t > 1.9 && t < 2)
  puff(p, 'spark', t > .16 && t < .5)
  puff(p, 'spray_jaw_right', t > .9 && t < 1.1)
  puff(p, 'spray_jaw_left', t > .9 && t < 1.1)
 }
}
// The housing breaks off its brackets: it lies on the floor while the body
// sinks behind it. Undoes the pitch of the body, which turns about [6, 9].
const turned = (a, y, z) => [y * cos(a) - z * sin(a), z * cos(a) + y * sin(a)]
function scoopOnFloor(p, pitch, down, forward, tip) {
 const a = pitch * PI / 180, [y, z] = turned(-a, 1, -15)
 const [dy, dz] = turned(a, 1 + down - y, -15 + forward - z)
 p.move('scoop', 0, dy, dz)
 p.turn('scoop', pitch + tip)
}
