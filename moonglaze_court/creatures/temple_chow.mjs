import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, stops, accent, wobble, drop, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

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
 box('chow_cloud', 0, 15, 12.2, 14, 11, 7)

 // The ruff stands on the neck, so it can puff up without stretching the head.
 bone('neck', 0, 17, -4)
 box('coat', 0, 20.6, -7.6, 13, 13, 7)
 bone('ruff', 0, 21, -7, 'neck')
 for (let i = 0; i < 10; i++) {
  const a = i * 36, r = a * Math.PI / 180
  box('locks:marble:cobalt:34', 8 * Math.sin(r), 21.4 - 8 * Math.cos(r), -6.6 - i % 2 * .6, 7, 7, 4, {roll: a})
 }
 // Shorter locks behind the ring let the ruff run out over the shoulders.
 for (const [i, a] of [60, 100, 140, 180, 220, 260, 300].entries()) {
  const r = a * Math.PI / 180
  box('locks:cobalt:cobalt:0', 6.6 * Math.sin(r), 20.6 - 6.6 * Math.cos(r), -3.3 + i % 2 * .5, 6, 6, 4, {roll: a})
 }
 for (let i = 0; i < 8; i++) {
  const a = 22.5 + i * 45, r = a * Math.PI / 180
  box('locks:marble:marble:0', 7 * Math.sin(r), 21.6 - 7 * Math.cos(r), -10.4 - i % 2 * .5, 6, 6, 4, {roll: a})
 }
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

 // A tight curl that lies on the back.
 bone('tail_0', 0, 18.5, 14.6)
 box('locks:marble:cobalt:0', 0, 22.4, 15.4, 6, 8, 5, {pitch: 10})
 bone('tail_1', 0, 25.4, 15, 'tail_0')
 box('curl:marble:cobalt', 0, 26.6, 11.6, 7, 6, 8)
 bone('tail_2', 0, 26, 8.4, 'tail_1')
 box('locks:marble:cobalt:45', 0, 23.6, 7.2, 6, 7, 4, {pitch: -14})

 for (const s of sides) {
  const n = side(s), x = s * 4.7
  bone('leg_front_' + n, x, 12, -3.4)
  box('chow_arm', x, 10, -3.4, 5, 7, 6)
  bone('shin_front_' + n, x, 6.2, -4.8, 'leg_front_' + n)
  box('coat:cobalt', x, 4.6, -4.2, 4, 5, 4)
  bone('paw_front_' + n, x, 2.4, -3.4, 'shin_front_' + n)
  box('paw', x, 1.5, -4.6, 6, 3, 6)
  box('collar', x, 3.4, -3.8, 5, 2, 5)
  bone('leg_rear_' + n, x, 13, 10.4)
  box('locks:marble:cobalt:0', x + s * .4, 10.2, 11, 6, 9, 8)
  // Breeches: long hair behind the thigh.
  box('locks:marble:cobalt:26', x - s * .8, 11.2, 16.2, 6, 9, 3, {pitch: -8, yaw: -s * 10})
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
  p.move('heart', .5 * wave(u, .02), -.8 - .35 * wave(u, .02, 2))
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
  pace(p, u, legs, {duty, reach, raise: 1.6, roll: 8})
 },
 growl(p, u) {
  // Feet apart, head down, the ruff swells, one snapping bark, and it was nothing after all.
  const wide = stops(u, [[.05, 0], [.2, 1], [.78, 1], [.92, 0]]), low = stops(u, [[.02, 0], [.1, -.35], [.28, 1], [.46, 1.1], [.52, .2], [.6, .7], [.74, .5], [.9, 0]])
  const puff = stops(u, [[.12, 0], [.32, .75], [.46, .85], [.51, 1.25], [.6, .9], [.72, .8], [.9, -.12], [1, 0]])
  const bark = accent(u, .51, .04, .12), growl = hold(u, .28, .34, .43, .47) * wave(u, 0, 5)
  p.move('heart', 0, -1.6 * wide - .5 * low, 1.6 * low - 3.4 * bark)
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
   return {x: s * 1.8 * out, z: -1.2 * out, y: 1.4 * (accent(u, at + .05, .05, .05) + accent(u, back + .05, .05, .05))}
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
  p.turn('tail_2', 14 * late)
  stand(p)
 },
 death(p, u) {
  // The front gives way, the whole weight tips over, and the ruff and tongue arrive last.
  const buckle = ramp(u, .02, .2), tip = drop(u, .16, .42), land = accent(u, .42, .01, .14), rest = ramp(u, .4, .6)
  const settle = wobble(u, .42, 5, 14)
  p.turn('heart', -12 * buckle * (1 - tip), 6 * tip, 84 * tip - 7 * land)
  p.move('heart', 6 * tip, 0, 0)
  p.turn('neck', -8 * buckle + 6 * tip, 0, 6 * tip)
  p.move('neck', 2.2 * tip, 0, 0)
  p.turn('head', 10 * buckle - 6 * rest, -8 * rest, -10 * tip + 8 * rest + 8 * settle)
  p.grow('ruff', 1 - .2 * tip + .06 * land, 1 + .06 * tip + .1 * land, 1)
  p.turn('jaw', -6 * buckle - 12 * rest)
  p.turn('tongue_tip', 20 * settle, 0, 0)
  p.turn('tongue', 0, 0, -14 * rest)
  p.turn('tag', 0, 0, 24 * tip - 20 * settle)
  for (const s of sides) {
   const n = side(s)
   p.turn('leg_front_' + n, 32 * buckle - 16 * tip, 0, -s * 4 * tip - (s > 0 ? 9 : 0) * rest)
   p.turn('shin_front_' + n, -76 * buckle + 52 * tip)
   p.turn('paw_front_' + n, 34 * buckle - 6 * tip)
   p.turn('leg_rear_' + n, 14 * tip - 8 * rest, 0, -s * 4 * tip - (s > 0 ? 9 : 0) * rest)
   p.turn('shin_rear_' + n, 24 * rest)
   p.turn('paw_rear_' + n, -22 * rest)
   p.turn('ear_' + n, -16 * rest, 0, -s * 8 * settle)
  }
  p.turn('tail_0', -8 * rest, 0, 12 * tip - 10 * settle)
  p.turn('tail_2', -12 * rest - 12 * settle)
  p.land(1)
 }
}
