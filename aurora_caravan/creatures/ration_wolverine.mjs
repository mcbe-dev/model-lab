import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp} from '../coat.mjs'
import {gait} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, arc, settle, hit, death, blink, look} from '../moves.mjs'

const {max, min, abs, sin, cos, PI} = Math
const cocoa = ramp('181013 261a1b 36251f 49322a 5e4335 765743 8f6d53 a98867')
const gold = ramp('6e4a2c 94693d bb8d4f d8b06c eccb8f f7e1b4 fdf2d4')
const cream = ramp('8d7c6c b1a18e d1c3ae e8dcc8 f6eee0 fefbf4')
const crust = ramp('5a2f18 87501f b17632 d29b4e e8bd76 f6dba4')
const enamel = ramp('7e2c10 a8420f cf5a14 e87222 f68c3a ffb26a')
const brass = ramp('6b3f16 966021 c48a2c e6b045 f7d678')

// A pale band starts at the shoulder, sags along the flank and climbs over the
// hip until both sides meet above the tail.
const band = z => z < 4 ? 10.4 - .13 * (z + 8) : 8.8 + ((z - 4) / 10) ** 2 * 3.4
const pelt = coat((x, y, z, {side}) => {
 if (side === 5) return [cocoa, 2.2]
 if (side === 4) return z > 11.4 ? [gold, 3.4] : [cocoa, abs(x) < 2 ? 2 : 3]
 if (side === 3) return y > 9.4 && z > 10 ? [gold, 3.4] : [cocoa, y > 12 ? 3 : 2]
 const off = y - band(z)
 if (side !== 1 && z > -2.4 && abs(off) < 1.7) return [gold, off > .4 ? 3.8 : 3, .8]
 return [cocoa, off > 0 ? off > 3 ? 3.6 : 3 : 2.2, .8]
}, {length: 7, share: .6, jag: 1.4})
const bib = coat((x, y) => [cream, y > 8 ? 3.4 : 2.6], {length: 4, share: .7})
const limb = coat((x, y) => [cocoa, y > 7 ? 2.8 : 1.8], {rim: 1, length: 5, share: .6})
const paw = toes(cocoa, 3.2)
const claw = f => cream[f.side === 4 ? 5 : f.side === 5 ? 1 : f.side === 1 ? 4 : 3]
const brush = coat((x, y, z) => y - z * .8 > -4.4 ? [gold, 3.2] : [cocoa, 3], {length: 6, share: .8})
const tip = coat(() => [cocoa, 1.4], {length: 4, share: .8})
const skull = coat((x, y, z, {side}) => side !== 4 && y > 9.4 && y < 11.8 ? [gold, 3.8] : [cocoa, y > 11.6 ? 3 : 2], {length: 5, jag: 1.4})
const face = drawn(skull, {1: `
 dddsdddsddd
 wwgddsddgww
 wgkkkdkkkgw
 gkkkkkkkkkg
 gdkkkkkkkdg
 ddkkkkkkkdd`}, {s: [cocoa, 4], d: [cocoa, 2.6], k: [cocoa, 1], g: [gold, 3], w: [gold, 4.4]})
const snout = drawn(coat((x, y) => [cocoa, y > 8.6 ? 4 : 3], {length: 4, share: .3}), {
 0: `
  .....
  .....
  dkkkk`,
 1: `
  .....
  .....
  wkkkw`,
 2: `
  .....
  .....
  kkkkd`
}, {k: [cocoa, 0], d: [cocoa, 2], w: [cream, 5]})
const bridge = coat(() => [cocoa, 4.6], {length: 3, share: .5})
const chin = drawn(coat(() => [cocoa, 3]), {1: `
 cccc`}, {c: [cream, 3]})
const brow = coat(() => [gold, 4.2], {length: 3, share: .5})
const cheek = coat((x, y) => y > 8.2 ? [gold, y > 10 ? 4 : 3.2] : [cocoa, 2.6], {length: 4, share: .7})
const ear = drawn(coat((x, y) => y > 14 ? [gold, 3.4] : [cocoa, 2.8]), {1: `
 gwwg
 wkkw
 gkkg`}, {w: [gold, 4.6], g: [gold, 3.2], k: [cocoa, .8]})
const tongue = f => ['b8606c', 'd47f88', 'e89aa0'][f.side === 4 ? 2 : f.side === 5 ? 0 : 1]

// The tin: orange enamel with a printed biscuit on every side, brass edges, a
// dark inside and a hinged lid.
const print = `
 oooooooo
 olcbbclo
 olbkbblo
 olbbkblo
 orrrrrro`
const enamelled = f => enamel[f.side === 5 ? f.x % 2 : 3 + (f.y === 0 ? 1 : 0) - (f.x === f.W - 1 ? 1 : 0)]
const tin = drawn(enamelled, {0: print, 1: print, 2: print, 3: print, 4: `
 rrrrrrrr
 riiiiiir
 rijiijir
 riijiijr
 rijiijir
 riiijiir
 riiiiiir
 rrrrrrrr`}, {
 o: [enamel, 3], l: [cream, 3], c: [cream, 4], b: [crust, 3], k: [crust, 0], r: [brass, 2], i: [crust, 0], j: [crust, 1]
})
const metal = f => {
 const {x, y, W, H, side} = f
 if (side === 5) return min(x, y, W - 1 - x, H - 1 - y) ? enamel[(x + y >> 1) % 3 ? 2 : 3] : brass[1 + (x + y >> 1) % 2]
 if (side === 4) return brass[x === 0 || y === H - 1 ? 4 : 3]
 // Rivets sit in every third texel of a rim.
 return brass[x % 3 === 1 && W > 4 ? 4 : y === H - 1 && H > 1 ? 1 : 2]
}
const buckle = drawn(metal, Object.fromEntries([0, 2].map(s => [s, `
 hhhhh
 hoooh
 bbbbh
 hdddb
 hbbbb`])), {h: [brass, 4], b: [brass, 2], o: [enamel, 4], d: [enamel, 1]})
const belt = f => {
 const {x, y, W, H, side} = f, across = W > H ? y : x, span = min(W, H), along = max(x, y)
 if (side === 5) return enamel[1 + (along >> 1) % 2]
 if (across === 0 || across === span - 1) return enamel[along % 3 ? 2 : 4]
 return enamel[3]
}
const biscuit = f => crust[f.side === 5 ? 1 + f.x % 2 : f.side < 4 ? 2 + f.x % 2 : (f.x * 2 + f.y * 3) % 7 === 3 ? 0 : 4 + (f.x + f.y) % 2]

export function model(creature) {
 const {bone, box, beam} = creature('ration_wolverine', {
  story: 'A wolverine stole the biscuit tin on the first night and has carried it ever since. It shares, eventually, one biscuit at a time.',
  role: 'Creature', health: 24, collision: {width: .9, height: .9}, yaw: .72, pitch: .24,
  paints: {pelt, bib, limb, paw, claw, brush, tip, face, snout, bridge, chin, brow, cheek, ear, tongue, tin, metal, buckle, belt, biscuit}
 })
 bone('heart', 0, 8.5, 5, 'root')
 box('pelt', 0, 9, 7, 12, 8, 11)
 box('pelt', 0, 12.8, 6, 9, 3, 12, {pitch: 4})
 box('pelt', 0, 9.5, 12.8, 10, 7, 4)
 box('belt', 0, 8.9, 4.6, 13, 9, 3)
 box('belt', 0, 12.8, 4.6, 10, 4, 3)
 box('buckle', 6.6, 8.8, 4.6, 1, 5, 5)
 box('buckle', -6.6, 8.8, 4.6, 1, 5, 5)

 bone('tin', 0, 14.2, 4.6)
 box('metal', 0, 14.8, 4.6, 9, 1, 9)
 box('tin', 0, 17.4, 4.6, 8, 5, 8)
 box('biscuit', -1.5, 19.7, 3.2, 4, 1, 4, {roll: 6})
 box('biscuit', 1.6, 19.7, 6.2, 4, 1, 3, {roll: -6})
 bone('treat', 0, 17.4, 4.6, 'tin')
 box('biscuit', 0, 17.4, 4.6, 4, 1, 4)
 bone('lid', 0, 19.9, 9, 'tin')
 box('metal', 0, 20.4, 4.6, 9, 1, 9)
 box('snow', 0, 21.3, 4.6, 7, 1, 7)

 bone('chest', 0, 9, 1)
 box('pelt', 0, 8.6, -3.2, 11, 8, 12)
 box('pelt', 0, 12.2, -3.4, 8, 3, 11, {pitch: -7})
 box('bib', 0, 7.8, -9.4, 7, 5, 2)

 bone('neck', 0, 10, -7.5, 'chest')
 box('pelt', 0, 9.8, -9.2, 10, 7, 6, {pitch: -8})

 bone('head', 0, 10, -11, 'neck')
 box('face', 0, 9.6, -13.6, 11, 6, 7)
 box('snout', 0, 7.8, -18.8, 5, 3, 5)
 box('bridge', 0, 9.4, -18.2, 3, 1, 5, {pitch: -10})
 box('beak', 0, 8.9, -21.3, 3, 2, 1)
 for (const s of sides) {
  box('brow', s * 3, 11.8, -17.2, 5, 1, 1, {roll: s * 12})
  box('cheek', s * 5.8, 9, -13.2, 2, 6, 5, {roll: s * 12})
 }
 bone('eyes', 0, 10.2, -17, 'head')
 for (const s of sides) box('eye', s * 3.2, 10.3, -16.9, 3, 2, 1, {roll: s * 8})
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 12.2, -12.6, 'head')
  box('ear', s * 4.4, 13.4, -12.6, 4, 3, 2, {roll: -s * 16})
 }
 bone('jaw', 0, 6.8, -15.8, 'head')
 box('chin', 0, 6, -18, 4, 1, 5)
 bone('tongue', 0, 6.9, -17, 'head')
 box('tongue', 0, 6.9, -18.6, 2, 1, 4)
 for (const i of [0, 1, 2]) {
  bone('crumb_' + i, 0, 7.6, -18, 'head')
  box('biscuit', i - 1, 7.6, -18, 1, 1, 1)
 }

 bone('tail_0', 0, 11, 13)
 box('brush', 0, 10.8, 15.2, 5, 5, 4, {pitch: 16})
 bone('tail_1', 0, 10.2, 16.4, 'tail_0')
 box('brush', 0, 9.2, 18, 6, 6, 5, {pitch: 36})
 bone('tail_2', 0, 7.8, 19.4, 'tail_1')
 box('brush', 0, 6.6, 20.2, 6, 6, 4, {pitch: 58})
 bone('tail_3', 0, 5, 21, 'tail_2')
 box('tip', 0, 4, 21.4, 4, 4, 3, {pitch: 66})

 for (const s of sides) {
  const x = s * 4.6
  bone('leg_front_' + side(s), x, 9.4, -5.2, 'chest')
  box('limb', x + s * .5, 8, -4.6, 4, 6, 6)
  bone('shin_front_' + side(s), x, 5.6, -3.2, 'leg_front_' + side(s))
  beam('limb', [x + s * .5, 6.4, -3.6], [x, 1.8, -5.8], 4, 3, 0)
  bone('paw_front_' + side(s), x, 1.8, -5.6, 'shin_front_' + side(s))
  box('paw', x, 1, -7.2, 5, 2, 6)
  for (const c of [-1.7, 0, 1.7]) box('claw', x + c, .6, -10.6, 1, 1, 2)

  bone('leg_rear_' + side(s), x, 9.4, 9.4, 'heart')
  box('pelt', x + s * .6, 8.5, 9.4, 4, 6, 7)
  bone('shin_rear_' + side(s), x, 5.4, 7, 'leg_rear_' + side(s))
  beam('limb', [x + s * .4, 6, 7.4], [x, 1.8, 10.4], 4, 3, 0)
  bone('paw_rear_' + side(s), x, 1.8, 10.4, 'shin_rear_' + side(s))
  box('paw', x, 1, 8.6, 5, 2, 6)
  for (const c of [-1.7, 0, 1.7]) box('claw', x + c, .6, 5.2, 1, 1, 2)
 }
}

const crumbs = [0, 1, 2], radian = PI / 180
// Where the mouth is after the neck and the head have pitched, as height and depth.
function mouth(neck, head) {
 const swing = ([y, z], [py, pz], angle) => {
  const c = cos(angle * radian), s = sin(angle * radian)
  return [py + (y - py) * c - (z - pz) * s, pz + (z - pz) * c + (y - py) * s]
 }
 return swing(swing([6.6, -20.5], [10, -11], head), [10, -7.5], neck)
}
export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'lope', length: .8, loop: true, travel: true, rate: 1.4},
  {key: 'snack', length: 5.2, gesture: true}, hit(), death(2.3)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 7, damp: .4, limit: 14, slack: .1}, ear_right: {freq: 7, damp: .4, limit: 14, slack: .1},
  tail_0: {freq: 2.8, damp: .5, hang: .4, limit: 22, thick: 2.5, slack: .2}, tail_1: {freq: 2.5, damp: .42, limit: 28, thick: 3, slack: .3},
  tail_2: {freq: 2.4, damp: .38, limit: 32, thick: 3, slack: .4}, tail_3: {freq: 2.6, damp: .36, limit: 34, thick: 2, slack: .5}
 },
 // Crumbs only show while it chews.
 hide(p) {
  for (const i of crumbs) p.grow('crumb_' + i, 0)
 },
 // It sniffs the snow, checks over its shoulder that the tin is still there and
 // taps a claw while it thinks about that.
 idle(p, u, t) {
  const sniff = hold(u, .04, .1, .26, .34), check = look(u, .46, .54, .76, .88)
  motion.hide(p)
  p.move('heart', .4 * wave(u, .15))
  p.turn('heart', 0, -1.2 * check, .8 * wave(u, .15))
  p.turn('chest', .9 * breath(2 * u), -5 * check, -.5 * wave(u, .15))
  p.turn('neck', -5 * sniff + 5 * check, -15 * check)
  p.move('head', 0, 0, -.8 * check)
  p.turn('head', -4 * sniff + 3 * sniff * wave(t, 0, 2.5) + 4 * check, -24 * check, 5 * check)
  p.turn('jaw', -3 * sniff * breath(t * 2.5))
  p.turn('ear_right', 12 * check, 0, 8 * bump(u, .5, .03))
  p.turn('ear_left', 0, 0, -9 * bump(u, .3, .03) - 8 * bump(u, .92, .025))
  p.turn('tail_0', 0, 5 * wave(u, .2) - 6 * check)
  for (const at of [.6, .68]) p.step('front_right', 0, .5 * bump(u, at, .035), 0, 14 * bump(u, at, .035))
  blink(p, t, [.3, 1.9, 4], .35 * hold(u, .56, .6, .72, .78))
 },
 // Three prints to a stride: the hind end swings in under an arched back, then
 // the forepaws reach out one after the other.
 lope(p, u) {
  const swell = delay => cos(2 * PI * (u - delay)), arch = swell(.06)
  motion.hide(p)
  gait(p, u, {order: {rear_left: 0, rear_right: .14, front_left: .46, front_right: .62}, stride: 9, rise: 2.2, duty: .5, front: {tuck: 22, rise: 1.7}, rear: {tuck: 16}})
  p.move('heart', .3 * wave(u, .1), .3 + .5 * arch)
  p.turn('heart', 4.5 * arch, 2 * wave(u, .3), 1.6 * wave(u, .1))
  p.turn('chest', -7.5 * arch, -3 * wave(u, .3), -1.2 * wave(u, .1))
  p.turn('neck', -4 + 3 * swell(.12))
  p.turn('head', 2 + 2 * swell(.2))
  p.move('tin', 0, .5 * max(0, wave(u, .12)))
  p.turn('tin', -2.4 * wave(u, .2), 0, 1.5 * wave(u, .2))
  p.turn('lid', 5 * max(0, wave(u, .2)))
  p.turn('tail_0', -10 + 8 * arch, 4 * wave(u, .3))
  p.turn('tail_1', -6 + 6 * swell(.2))
 },
 // The tin rattles, it looks round and sits down, the lid pops, a biscuit sails
 // over its head and it snaps it out of the air. It chews with half-closed eyes,
 // licks its nose and the lid claps shut.
 snack(p, u, t) {
  const seat = hold(u, .12, .24, .86, .98), turned = look(u, .08, .15, .29, .37), up = hold(u, .32, .4, .455, .52)
  const chew = hold(u, .47, .5, .68, .72), bite = chew * breath((u - .47) * 15.6), lick = hold(u, .72, .745, .765, .8)
  const start = hold(u, .79, .805, .82, .88), flight = u > .9 ? 0 : max(0, min(1, (u - .315) / .135)), gone = u > .47 && u < .97
  const rattle = settle(u, .03, {swings: 16, fade: .035}) + .7 * settle(u, .8, {swings: 16, fade: .02})
  const neck = 5 * turned + 13 * up - 2 * chew, head = 5 * turned + 17 * up + 2 * chew
  p.move('heart', 0, -2.2 * seat, .8 * seat)
  p.turn('heart', 17 * seat, 0, 1.2 * rattle)
  p.turn('chest', -2 * seat, -5 * turned)
  p.turn('neck', neck, -15 * turned)
  p.move('head', 0, 0, -.8 * turned)
  p.turn('head', head - 2.5 * bite - 5 * start + 6 * lick, -24 * turned, 6 * turned + 6 * chew)
  p.turn('jaw', -26 * hold(u, .38, .42, .447, .462) - 13 * bite - 9 * lick)
  p.move('tongue', 0, .4 * lick, -2.6 * lick)
  p.turn('tongue', 34 * lick)
  for (const s of sides) {
   p.turn('ear_' + side(s), -8 * up + 14 * chew + 20 * start, 0, s * (6 * chew - 8 * bump(u, .06, .03)))
   p.step('front_' + side(s), s * .5 * seat, 0, .8 * seat)
   p.step('rear_' + side(s), s * 1.4 * seat, 0, -2.4 * seat, 0, -s * 14 * seat)
  }
  p.turn('tin', 0, 0, 3 * rattle)
  p.turn('lid', 9 * max(0, rattle) + 86 * hold(u, .3, .322, .765, .8) + 14 * settle(u, .322, {swings: 12, fade: .03}) * (u < .7))
  // The biscuit waits inside the tin, flies in an arc and vanishes behind the teeth.
  const [y, z] = mouth(neck, head), forward = flight * (.75 + .25 * flight)
  p.move('treat', 0, (y - 17.4) * flight + 13 * arc(flight, 0, 1), (z - 4.6) * forward)
  p.turn('treat', 360 * flight)
  p.grow('treat', gone ? 0 : 1)
  for (const i of crumbs) {
   const fall = (u - .5 - i * .06) / .09
   p.grow('crumb_' + i, fall > 0 && fall < 1 ? min(1, 4 * (1 - fall)) : 0)
   if (fall > 0 && fall < 1) p.move('crumb_' + i, (i - 1) * 1.6 * fall, -1.4 - 6 * fall * fall, -1.5 - 1.5 * fall)
  }
  p.turn('tail_0', -8 * seat, 10 * seat * wave(u, .1, 3))
  p.turn('tail_1', -10 * seat, 8 * seat * wave(u, .15, 3))
  blink(p, t, [.7, 4.25], .62 * chew + .5 * lick)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1), late = hold(u, .12, .4, .45, 1)
  motion.hide(p)
  p.move('heart', 0, -.8 * k, 1.6 * k)
  p.turn('heart', 3 * k, -3 * k, 2 * k)
  p.turn('neck', 5 * k, 5 * k)
  p.turn('head', -8 * k, 14 * k, 7 * k)
  p.turn('jaw', -16 * k)
  p.turn('tin', 0, 0, -4 * late)
  p.turn('lid', 22 * late)
  for (const s of sides) p.turn('ear_' + side(s), 26 * k, 0, s * 10 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const buckle = ease(u, .04, .26), sink = ease(u, .16, .46), roll = ease(u, .4, .66), rest = ease(u, .5, .8)
  motion.hide(p)
  p.limp(ease(u, .3, .7))
  p.move('heart', .4 * roll, -4.5 * sink)
  p.turn('heart', -5 * buckle * (1 - sink), 3 * roll, 2 * roll)
  p.turn('chest', -4 * buckle * (1 - sink), 4 * roll, -1 * roll)
  p.turn('neck', 7 * buckle * (1 - rest) - 5 * rest, 6 * rest)
  p.turn('head', 5 * buckle * (1 - rest) + 2 * rest, 8 * rest, 6 * rest)
  p.turn('jaw', -14 * hold(u, .06, .18, .3, .5))
  p.turn('tin', 0, 0, 4 * hold(u, .3, .42, .46, .6) - 3 * roll)
  p.turn('lid', 42 * hold(u, .44, .54, .58, .7))
  for (const s of sides) {
   p.step('front_' + side(s), s * (.8 * buckle + 2.4 * sink), 0, -1.4 * sink, 0, -s * 24 * sink)
   p.step('rear_' + side(s), s * (.6 * buckle + 2.6 * sink), 0, .7 * sink, 0, -s * 26 * sink)
   p.turn('ear_' + side(s), 18 * rest, 0, s * 12 * rest)
  }
  p.turn('tail_0', 0, -8 * rest)
  p.turn('tail_1', 0, -12 * rest)
  blink(p, 0, [], ease(u, .56, .74))
 }
}
