import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, stops, accent, wobble, drop, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {min} = Math
export const id = 'temple_chow'

export const paints = ({drawing, styles, ramps, glaze, gilt, flow}) => ({
 // A glazed cloud saddle: cobalt over the back, a scalloped hem with a gilt line, soft fur below.
 chow_cloud(f) {
  const {x, y, H, side} = f, [along, across] = flow(f), run = side % 2 ? x : along
  if (side === 5) return styles.coat(f)
  if (side === 4) {
   const c = clouds[along % 7]?.[(across + 1) % 7]
   return c === 'o' ? ramps.gold[4] : c === '#' ? ramps.petal[3] : glaze(f)
  }
  const end = Math.round(H * .4) + [0, 1, 2, 2, 2, 1][run % 6]
  if (y === end) return gilt(f, 3)
  if (y > end) return y === end + 1 ? ramps.marble[3] : styles.coat(f)
  return y === end - 1 ? ramps.cobalt[1] : glaze(f)
 },
 chow_skull: drawing({base: 'coat', faces: {
  front: `
   bccdddddddccb
   .bccdddddccb.
   ..abcdddcba..
   3..abcccba..3
   43..abcba..34
   .4...aba...4.
   ......b......
   .............`,
  top: `
   .............
   ...ccdddcc...
   ..cdedddedc..
   .cddeeeeeddc.
   .cdddeeedddc.
   bccddddddddcb
   bccdddddddccb`
 }}),
 chow_pad: drawing({base: 'coat', faces: {front: `
   .....
   .3.3.
   .....
   nkkkn`}}),
 // The carved curl of a guardian lion on each shoulder.
 chow_arm: drawing({base: 'coat', faces: {sides: `
   .cddc.
   c....d
   c.cd.d
   c.c..c
   .c.cb.
   ......`}}),
 // The same curl, grown large, on each haunch.
 chow_thigh: drawing({base: 'coat', faces: {sides: `
   ..cddc..
   .c....d.
   c..cd..d
   c.c..d.d
   c.c.dc.c
   .c.....c
   ........`}}),
 // Hair that runs around the tail curl. The glaze starts as a line inside and takes over at the tip.
 chow_curl(f, dip = 0) {
  const {x, y, W, side} = f, glazed = Number(dip)
  if (side % 2 === 0 && side < 4) {
   const [along, across] = flow(f), row = across + (along === 1 && across ? 1 : 0)
   if (row > 2 - glazed) return ramps.cobalt[row > 2 ? 2 : across ? 3 : 4]
   return ramps.marble[[6, 5, 4][across % 3]]
  }
  const strand = (x + (y >> 1) % 2) % 3
  if (glazed > 2 || glazed && !strand && x > 0 && x < W - 1 && (glazed > 1 || y % 4 < 2)) return ramps.cobalt[[2, 4, 3][strand]]
  return ramps.marble[[4, 6, 5][strand] - (side === 5 ? 1 : 0)]
 },
 chow_tag: drawing({base: 'brass', faces: {front: `
   .ECE.
   EbebC
   CedeB
   DbebB
   .CBB.`}}),
 chow_tongue(f) {
  const mid = f.side % 2 || f.side === 4 ? f.x === f.W >> 1 : false
  return ramps.petal[mid ? 1 : f.side === 5 ? 1 : f.y === f.H - 1 ? 3 : 2]
 }
})
const clouds = ['.......', '..##...', '.#.o#..', '..##.#.', '.....#.', '...##..', '.......']

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A chow from the temple kitchens with a cobalt tongue, as if it once drank the glaze. It walks the terrace on stiff legs and growls at nothing.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 13, 3, null)
 box('chow_cloud', 0, 14, -1.5, 14, 12, 10)
 box('chow_cloud', 0, 14.7, 6, 13, 10, 10)
 box('chow_cloud', 0, 15.5, 12.2, 14, 10, 7)

 // The ruff stands on the neck, so it can puff up without stretching the head.
 bone('neck', 0, 17, -4)
 box('coat', 0, 20.6, -7.6, 13, 13, 7)
 bone('ruff', 0, 21, -7, 'neck')
 // Three rings of locks swept back like a mane, long and short in turn, every third one dipped.
 const mane = (total, from, radius, z, [w, d], pitch, look) => {
  for (let i = 0; i < total; i++) {
   const a = from + i * 360 / total, turn = a * Math.PI / 180, [paint, long, back = 0] = look(i), out = radius + long / 2
   box(paint, out * Math.sin(turn), 21.4 - out * Math.cos(turn), z + back, w, long, d, {roll: a, pitch: pitch - back * 4})
  }
 }
 mane(10, 0, 4.6, -6.8, [7, 4], -18, i => {
  const [long, back, dip] = [[7, 0, 34], [8, .7, 0], [7, -.4, 24], [8, .8, 16], [7, -.2, 30], [6, .6, 0]][min(i, 10 - i)]
  return ['locks:marble:cobalt:' + dip, long, back]
 })
 mane(9, 20, 3.8, -3.6, [6, 4], -30, i => ['locks:cobalt:cobalt:0', 6 + i % 2, i % 2 * .5])
 mane(8, 22.5, 4, -10.4, [6, 4], -10, i => ['locks:marble:cobalt:' + (i % 4 === 1 ? 26 : 0), 6, -(i % 2) * .5])
 bone('tag', 0, 14.6, -13, 'ruff')
 box('chow_tag', 0, 12.2, -13.5, 5, 5, 1)
 box('pearl', 0, 9.3, -13.2, 1, 2, 1)

 bone('head', 0, 20, -10, 'neck')
 box('chow_skull', 0, 23.5, -14.6, 13, 9, 7)
 box('coat', 0, 20.6, -19, 7, 4, 4)
 box('nose', 0, 22.2, -20.6, 4, 2, 2)
 for (const s of sides) {
  box('chow_pad', s * 2.5, 19.6, -19.4, 5, 4, 4, {yaw: s * 8})
  box('coat', s * 5.4, 20.4, -16.4, 4, 5, 5, {yaw: s * 12})
  // The scowl: heavy brows that drop towards the nose.
  box('coat', s * 3.5, 26.4, -18, 5, 2, 2, {roll: s * 14})
  bone('ear_' + side(s), s * 5.2, 27.5, -14, 'head')
  box('coat:cobalt', s * 5.4, 29.2, -13.6, 4, 4, 2, {roll: -s * 14})
  box('blush', s * 5.3, 28.9, -14.4, 2, 2, 1, {roll: -s * 14})
  use('head')
 }
 bone('eyes', 0, 24, -18, 'head')
 for (const s of sides) box('gaze:round' + (s < 0 ? ':r' : ''), s * 3.5, 24, -17.95, 3, 3, 1)
 bone('jaw', 0, 18.6, -16.6, 'head')
 box('coat', 0, 17.2, -18.4, 6, 2, 4)
 bone('tongue', 0, 18.4, -18.6, 'jaw')
 box('chow_tongue', 0, 18.3, -19.6, 3, 1, 4)
 bone('tongue_tip', 0, 18.3, -21.3, 'tongue')
 box('chow_tongue', 0, 17, -21.6, 3, 3, 1)

 // The tail rolls up into one thick curl that rests on the back: eight pieces around a glazed middle.
 const coil = (degrees, dip, w) => {
  const a = degrees * Math.PI / 180
  box('chow_curl:' + dip, 0, 25.1 + 4 * Math.sin(a), 8.6 + 4 * Math.cos(a), w, 3, 5, {pitch: 90 - degrees})
 }
 // Loose hair breaks the round edge.
 const wisp = (x, degrees, h) => {
  const a = degrees * Math.PI / 180
  box('tuft:marble', x, 25.1 + (4.4 + h / 2) * Math.sin(a), 8.6 + (4.4 + h / 2) * Math.cos(a), 0, h, 5, {pitch: 250 - degrees})
 }
 bone('tail_0', 0, 19.5, 13.6)
 box('locks:marble:cobalt:0', 0, 20.6, 13.2, 5, 5, 4, {pitch: -34})
 coil(-45, 0, 6)
 coil(0, 0, 7)
 bone('tail_1', 0, 27, 12, 'tail_0')
 coil(45, 0, 6)
 coil(90, 1, 7)
 for (const s of sides) {
  wisp(s * 1.8, 22, 4)
  wisp(s * 2.4, 66, 3)
  wisp(s * 1.5, 108, 4)
 }
 bone('tail_2', 0, 28, 6.6, 'tail_1')
 coil(135, 1, 6)
 coil(180, 2, 7)
 coil(225, 2, 6)
 coil(270, 3, 5)
 box('curl:cobalt:marble', 0, 25.1, 8.6, 5, 5, 5)

 for (const s of sides) {
  const n = side(s), x = s * 4.7
  bone('leg_front_' + n, x, 12, -3.4)
  box('chow_arm', x, 10.5, -3.4, 5, 6, 6)
  bone('shin_front_' + n, x, 6.2, -4.8, 'leg_front_' + n)
  box('coat:cobalt', x, 5.1, -4.2, 4, 6, 4)
  bone('paw_front_' + n, x, 2.4, -3.4, 'shin_front_' + n)
  box('paw', x, 1.5, -4.6, 6, 3, 6)
  box('collar', x, 3.4, -3.8, 5, 2, 5)
  bone('leg_rear_' + n, x, 13, 10.4)
  box('chow_thigh', x + s * .8, 11.3, 10.5, 6, 7, 8)
  // Breeches: hair in steps below and behind the thigh.
  box('locks:marble:cobalt:26', x, 7.2, 11.2, 5, 5, 5, {pitch: -6})
  box('locks:marble:cobalt:0', x + s * .1, 12.4, 15.2, 6, 7, 3, {pitch: -14})
  box('locks:marble:cobalt:34', x - s * .2, 7.9, 15.7, 5, 6, 3, {pitch: -22})
  bone('shin_rear_' + n, x, 6, 11.6, 'leg_rear_' + n)
  box('coat:cobalt', x, 4.4, 11.5, 4, 5, 4)
  bone('paw_rear_' + n, x, 2.4, 11, 'shin_rear_' + n)
  box('paw', x, 1.5, 9.9, 6, 3, 6)
 }
}

const legs = sides.flatMap(s => [['front', 1, s < 0 ? .75 : .25], ['rear', -1, s < 0 ? 0 : .5]].map(([name, knee, delay]) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), name, s, knee, delay
})))
const stand = (p, step = () => ({})) => legs.forEach(leg => plant(p, leg.bones, {knee: leg.knee, ...step(leg)}))
const reach = 4.4, duty = .66
// Turns for the leg, shin and paw at rest: the lower (right) legs stretch, the upper ones fold and sag over them.
const limbo = {
 front_right: [[26], [-22], [-46]], front_left: [[4, 0, -16], [-36], [-26]],
 rear_right: [[-22], [16], [-44]], rear_left: [[20, 0, -14], [-42], [-26]]
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(reach, duty)},
  {key: 'growl', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  // Aloof: slow breath, one long look to the side, a lick of the blue tongue.
  const look = stops(u, [[.12, 0], [.22, 1], [.46, 1], [.58, -.25], [.68, 0]]), lick = hold(u, .72, .77, .81, .87)
  p.move('heart', .5 * wave(u, .1), .3 * wave(u, 0, 2) - .2)
  p.turn('heart', .6 * wave(u, .05, 2), 0, .8 * wave(u, .1))
  p.turn('head', 1.5 * wave(u, .12, 2) + 3 * look, -12 * look, 3 * look)
  p.turn('ruff', 1.2 * wave(u, .16, 2), -5 * look, 0)
  p.grow('ruff', 1 + .015 * wave(u, .08, 2))
  p.turn('jaw', -10 * lick - 3)
  p.turn('tongue_tip', 60 * lick)
  p.move('tongue', 0, .4 * lick, -.6 * lick)
  for (const s of sides) p.turn('ear_' + side(s), -14 * accent(u, s > 0 ? .3 : .52, .02, .06), 0, -s * 10 * accent(u, s > 0 ? .3 : .52, .02, .06))
  p.turn('tail_0', 1.5 * wave(u, .2, 2), 3 * wave(u, .25))
  p.turn('tail_2', 3 * wave(u, .3, 2))
  p.turn('tag', 1.5 * wave(u, .22, 2))
  blink(p, ['eyes'], u, [.2, .6, .64], .02)
  stand(p)
 },
 walk(p, u) {
  // Stilted: short, straight steps under a level head; only the hair moves.
  p.move('heart', .5 * wave(u, .02), -.6 - .35 * wave(u, .02, 2))
  p.turn('heart', .8 * wave(u, .1, 2), 2.4 * wave(u, .1), 2 * wave(u, .02))
  p.turn('neck', -.6 * wave(u, .1, 2), -1.6 * wave(u, .12), -1.2 * wave(u, .02))
  p.turn('head', 1.2 * wave(u, .2, 2), -.8 * wave(u, .1), -.8 * wave(u, .02))
  p.turn('ruff', 2.4 * wave(u, .3, 2), 0, 2.4 * wave(u, .18))
  p.turn('tag', 7 * wave(u, .35, 2))
  p.turn('jaw', -5 - 2 * wave(u, .2, 2))
  p.turn('tongue_tip', 8 * wave(u, .4, 2))
  p.turn('tail_0', 2 * wave(u, .25, 2), 0, 5 * wave(u, .15))
  p.turn('tail_1', 2 * wave(u, .32, 2), 0, 3 * wave(u, .22))
  p.turn('tail_2', 4 * wave(u, .38, 2), 0, 3 * wave(u, .28))
  for (const s of sides) p.turn('ear_' + side(s), 3 * wave(u, .3, 2))
  pace(p, u, legs, {duty, reach, raise: 1.4, roll: 8})
 },
 growl(p, u) {
  // Feet apart, head down, the ruff swells, one snapping bark, and it was nothing after all.
  const wide = stops(u, [[.05, 0], [.2, 1], [.78, 1], [.92, 0]]), low = stops(u, [[.02, 0], [.1, -.35], [.28, 1], [.46, 1.1], [.52, .2], [.6, .7], [.74, .5], [.9, 0]])
  const puff = stops(u, [[.12, 0], [.32, .75], [.46, .85], [.51, 1.25], [.6, .9], [.72, .8], [.9, -.12], [1, 0]])
  const bark = accent(u, .51, .04, .12), growl = hold(u, .28, .34, .43, .47) * wave(u, 0, 5)
  p.move('heart', 0, -1.6 * wide - .5 * low, 1.6 * low - 2.9 * bark)
  p.turn('heart', -5 * low + 7 * bark, 0, 1.2 * growl)
  p.turn('neck', -10 * low + 14 * bark)
  p.move('neck', 0, 1.4 * low, -1.8 * low - 1.4 * bark)
  p.turn('head', -3 * low + 6 * bark, 2 * growl, 7 * hold(u, .66, .72, .8, .88))
  p.grow('ruff', 1 + .19 * puff, 1 + .19 * puff, 1 + .12 * puff)
  p.turn('jaw', -5 * hold(u, .26, .32, .44, .48) - 30 * bark)
  p.turn('tongue', 12 * bark)
  p.turn('tongue_tip', 34 * bark + 8 * wobble(u, .55, 5, 7))
  p.turn('tag', 16 * bark + 14 * wobble(u, .52, 5, 6))
  for (const s of sides) p.turn('ear_' + side(s), -22 * hold(u, .1, .24, .6, .8), 0, -s * 12 * hold(u, .1, .24, .6, .8))
  p.turn('tail_0', 8 * low + 8 * wobble(u, .52, 4, 6))
  p.turn('tail_2', -10 * low + 14 * wobble(u, .54, 4, 6))
  stand(p, ({name, s}) => {
   // The front feet step out one after the other, and back in the same way.
   const at = s > 0 ? .05 : .14, back = s > 0 ? .77 : .86
   if (name !== 'front') return {}
   const out = ramp(u, at, at + .1) - ramp(u, back, back + .1)
   return {x: s * 1.8 * out, z: -1.2 * out, y: 1.4 * (accent(u, at + .05, .065, .065) + accent(u, back + .05, .065, .065))}
  })
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .4, .35, .6)
  p.move('heart', 0, -.7 * k, 1.8 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('neck', 8 * k)
  p.turn('head', 4 * k, 8 * k, 3 * k)
  p.turn('jaw', -14 * k)
  p.turn('tongue_tip', 24 * late)
  p.turn('ruff', 3 * k - 4 * late)
  p.grow('ruff', 1 + .08 * k)
  p.turn('tag', 26 * late)
  for (const s of sides) p.turn('ear_' + side(s), -20 * k)
  p.turn('tail_0', -10 * late)
  p.turn('tail_2', 8 * late)
  stand(p)
 },
 death(p, u) {
  // The front gives way, the whole weight tips over, and the ruff and tongue arrive last.
  const buckle = ramp(u, .02, .2), tip = drop(u, .16, .42), land = accent(u, .42, .01, .14), rest = ramp(u, .4, .6)
  const settle = wobble(u, .42, 5, 14)
  p.turn('heart', -12 * buckle * (1 - tip), 6 * tip, 84 * tip - 7 * land)
  p.move('heart', 6 * tip, -1.4 * buckle * (1 - tip), 0)
  p.turn('neck', -8 * buckle + 6 * tip, 0, 6 * tip)
  p.move('neck', 2.2 * tip, 0, 0)
  p.turn('head', 10 * buckle - 6 * rest, -8 * rest, -10 * tip + 8 * rest + 8 * settle)
  p.grow('ruff', 1 - .2 * tip + .06 * land, 1 + .06 * tip + .1 * land, 1)
  p.turn('jaw', -6 * buckle - 12 * rest)
  p.turn('tongue_tip', 20 * settle, 0, 0)
  p.turn('tongue', 0, 0, -14 * rest)
  p.turn('tag', 0, 0, 24 * tip - 20 * settle)
  for (const s of sides) p.turn('ear_' + side(s), -16 * rest, 0, -s * 8 * settle)
  // The feet hold the floor while the front sinks and let go one after the other as it tips.
  stand(p)
  const held = 1 - ramp(u, .2, .36)
  for (const {bones, name, s} of legs) bones.forEach((bone, i) => {
   const [pitch, yaw = 0, roll = 0] = limbo[name + '_' + side(s)][i], late = ramp(u, .22 + .05 * i, .5 + .05 * i)
   p.pose[bone].rotation = p.pose[bone].rotation.map(v => v * held)
   p.turn(bone, pitch * late + (i ? 0 : 6 * settle), yaw * late, roll * late)
  })
  p.turn('tail_0', -8 * rest, 0, 12 * tip - 10 * settle)
  p.turn('tail_2', 5 * rest - 6 * settle)
  p.land(1)
 }
}
