import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink, bloom} from '../limbs.mjs'

export const id = 'lotus_swan'

const petals = 6
const leg = s => ['leg_', 'shin_', 'foot_'].map(name => name + side(s))

export const paints = ({ramps, flow, drawing}) => ({
 // The breast carries a cobalt lotus, painted between white feathers.
 swan_breast: drawing({base: 'covert:marble', faces: {front: `
  ...ee...
  ..eddf..
  e.edde.f
  dedccded
  .decced.
  ..dbbd..
  ...cc...`}}),
 swan_head: drawing({base: 'coat', faces: {
  sides: `
   77776
   b7777
   bb776
   7bb65`,
  front: `
   7667
   bccb
   abba
   7aa7`
 }}),
 swan_iris: drawing({base: 'maw', faces: {front: `
  kL
  kc`}}),
 // A lotus over a ripple, brushed on the shoulder of each wing.
 swan_wing: drawing({base: 'covert:marble', faces: {sides: `
  ...e....
  .e.d.e..
  .dedcd..
  ..dcd...
  d..c..d.
  .cc.cc..`}}),
 swan_bill(f) {
  const [along] = flow(f)
  if (along < 1) return ramps.cobalt[f.side === 4 ? 3 : 2]
  return ramps.gold[f.side === 4 ? 5 - along % 2 : f.side === 5 ? 2 : f.y === 0 ? 4 : 3]
 },
 // Webbed feet: three cobalt toes with a petal-blue skin between them.
 swan_web: drawing({base: 'glaze', faces: {top: `
  dcccd
  tdddt
  dtdtd
  dtdtd
  etete`, front: 'etete'}})
})

export function model(creature) {
 const {bone, box, petal, ring} = creature(id, {
  story: 'A swan that nests in the largest lotus of the pool and carries a bloom between its wings wherever it walks. It bows its long neck to the moon before it sleeps.',
  role: 'Creature', health: 18, collision: {width: .9, height: 1.6}, yaw: .74, pitch: .24
 })
 bone('heart', 0, 9, 2, null)
 // A low hull: the breast rises like a prow and the stern tips up under the tail.
 box('swan_breast', 0, 10.2, -4.2, 7, 8, 6, {pitch: 24})
 box('covert:marble', 0, 9.4, 2.4, 9, 7, 11)
 box('covert:marble', 0, 10.7, 8.8, 7, 5, 6, {pitch: -18})
 box('coat', 0, 5.8, 1.2, 7, 2, 11)
 box('cuff', 0, 13.1, 2.5, 6, 1, 6)
 bone('tail', 0, 11.6, 11)
 box('quill:marble:cobalt:30', 0, 12.8, 13, 5, 1, 5, {pitch: -30})
 box('quill:marble:cobalt:45', 0, 14.2, 12.6, 3, 1, 5, {pitch: -54})

 // The bloom rides in the cradle of the wings. Each outer petal has its own hinge.
 bone('bloom', 0, 13, 2.5)
 ring(0, 13.2, 2.5, 1.6, 5, 36, 22, 4, 7, 2)
 bone('pearl', 0, 16, 2.5, 'bloom')
 box('pearl', 0, 17, 2.5, 2, 6, 2, {yaw: 45})
 for (let i = 0; i < petals; i++) {
  const a = i * 360 / petals, turn = a * Math.PI / 180
  bone('petal_' + i, -2.2 * Math.sin(turn), 13.4, 2.5 - 2.2 * Math.cos(turn), 'bloom')
  petal(0, 13, 2.5, 2.2, a, 42, 5, 7, i % 2 ? 0 : 1)
 }

 // Folded wings: white coverts outside, the long feathers tucked beneath, cobalt tips behind.
 // Every layer leans a little differently, so no two of them share a plane.
 for (const s of sides) {
  const n = side(s), lean = a => ({roll: -s * a})
  bone('wing_' + n, s * 4.6, 13, -4)
  box('swan_wing', s * 5.8, 12, -.4, 2, 6, 8, {pitch: -8})
  bone('fan_' + n, s * 5.2, 11, -2.6, 'wing_' + n)
  box('quill:marble:petal:22', s * 5.3, 9.4, 2.2, 1, 4, 10, {pitch: -8, ...lean(-5)})
  bone('mid_' + n, s * 5.6, 12.8, 2.6, 'wing_' + n)
  box('covert:marble', s * 5.8, 12.9, 5.8, 1, 5, 7, {pitch: -14, ...lean(4)})
  box('quill:marble:petal:30', s * 5.1, 10.8, 7.2, 1, 4, 9, {pitch: -14, ...lean(-3)})
  bone('tip_' + n, s * 5.3, 13.6, 8.4, 'mid_' + n)
  box('quill:cobalt:petal:30', s * 5.2, 14.6, 11.6, 1, 4, 8, {pitch: -22, ...lean(7)})
  bone('plume_' + n, s * 5, 12.8, 9, 'tip_' + n)
  box('quill:cobalt:petal:30', s * 4.7, 12.6, 12.4, 1, 3, 8, {pitch: -16, ...lean(2)})
 }

 // A long slim S: out from the breast, up, back, and over to the head.
 bone('neck_0', 0, 13, -4.8)
 box('covert:marble', 0, 15, -6.3, 4, 7, 5, {pitch: -34})
 bone('neck_1', 0, 17.2, -7.8, 'neck_0')
 box('coat', 0, 20.3, -8.2, 3, 8, 4, {pitch: -5})
 box('collar', 0, 18.2, -8, 4, 1, 5, {pitch: -8})
 bone('neck_2', 0, 23.2, -8.4, 'neck_1')
 box('coat', 0, 25.5, -7.4, 3, 7, 3, {pitch: 25})
 bone('neck_3', 0, 27.7, -6.3, 'neck_2')
 box('coat', 0, 29.2, -7.4, 3, 5, 3, {pitch: -38})
 bone('head', 0, 30.4, -8.2, 'neck_3')
 box('swan_head', 0, 31, -9.9, 4, 4, 5)
 box('swan_bill', 0, 30.3, -14.1, 2, 2, 5, {pitch: -10})
 box('glaze', 0, 31.8, -12.8, 2, 2, 1, {pitch: -20})
 for (const s of sides) {
  bone('eye_' + side(s), s * 1.85, 31, -10.1, 'head')
  box('swan_iris', s * 1.85, 31, -10.4, 2, 2, 1, {yaw: -s * 90})
 }

 for (const s of sides) {
  const x = s * 3
  bone('leg_' + side(s), x, 8, 2.4)
  box('covert:marble', x + s * .3, 6.7, 2.8, 4, 4, 5, {pitch: -10})
  bone('shin_' + side(s), x, 4.9, 4, 'leg_' + side(s))
  box('glaze', x, 3, 3.6, 2, 4, 2, {pitch: 10})
  bone('foot_' + side(s), x, 1.1, 3.2, 'shin_' + side(s))
  box('swan_web', x + s * .4, .5, 1, 5, 1, 5, {yaw: -s * 8})
 }
}

const wings = (p, turn) => { for (const s of sides) turn(side(s), s) }
// Bend the four neck pieces and keep the head at `level` to the floor.
function neck(p, bends, level = 0, yaws = [0, 0, 0, 0]) {
 bends.forEach((a, i) => p.turn('neck_' + i, a, yaws[i]))
 p.turn('head', level - bends.reduce((a, b) => a + b, 0))
}
// Swing a wing out from the side: the shoulder first, then the middle, then the tip. The flight
// feathers drop and spread as it opens.
function unfold(p, out, up, flex = up) {
 wings(p, (n, s) => {
  p.turn('wing_' + n, -up(0), s * 78 * out(0), -s * 12 * out(0))
  p.turn('fan_' + n, 22 * out(1))
  p.turn('mid_' + n, 8 * out(1) - flex(1), s * 12 * out(1))
  p.turn('tip_' + n, 10 * out(2) - flex(2), s * 10 * out(2))
  p.turn('plume_' + n, 24 * out(2))
 })
}
const stand = p => { for (const s of sides) plant(p, leg(s), {knee: -1}) }

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(2.8, .64)},
  {key: 'spread', length: 3, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  // Most of the time it only breathes; once a cycle it turns to preen a wing feather.
  const air = breath(u), preen = stops(u, [[.33, 0], [.51, 1], [.67, 1], [.84, 0]]), nibble = preen * lift(u, 0, 12)
  p.move('heart', .3 * wave(u, .2), -.4 * air)
  p.turn('heart', .8 * wave(u, .1), 0, wave(u, .2))
  neck(p, [2 * wave(u) - 4 * preen, -2 * wave(u, .08) - 12 * preen, 3 * wave(u, .14) - 44 * preen, -2 * wave(u, .2) - 24 * preen], 2 * wave(u, .25) - 58 * preen - 5 * nibble, [40, 46, 26, 10].map(a => -a * preen))
  p.turn('head', 0, 10 * stops(u, [[.1, 0], [.14, 1], [.26, 1], [.31, 0]]))
  blink(p, ['eye_right', 'eye_left'], u, [.2, .55], .03)
  p.turn('tail', -3 * air, 11 * ramp(u, .85, .88) * (1 - ramp(u, .94, .98)) * wave(u, .84, 10))
  wings(p, (n, s) => {
   p.turn('wing_' + n, -air, s * (1.5 * air + (s < 0 ? 5 * preen : 0)))
   p.turn('mid_' + n, -1.5 * breath(u - .08))
   p.turn('tip_' + n, -2.5 * breath(u - .16))
  })
  bloom(p, petals, 4 * wave(u, .3))
  stand(p)
 },
 walk(p, u) {
  // A waddle: the body leans over the foot that carries it, the tail wags, the neck balances.
  const lean = wave(u, .06)
  p.move('heart', 1.3 * lean, .5 * wave(u, .1, 2) - .5)
  p.turn('heart', 1.4 * wave(u, .2, 2), 4 * wave(u, .3), -6 * lean)
  neck(p, [-4 * wave(u, .22, 2), 2 * wave(u, .28, 2), 4 * wave(u, .32, 2), 0], 0)
  p.turn('neck_0', 0, -3 * wave(u, .3), 5 * lean)
  p.turn('neck_2', 0, 0, 3 * wave(u, .1))
  p.turn('head', 0, -1.5 * wave(u, .32), -2 * lean)
  p.turn('tail', 2 * wave(u, .3, 2), 13 * wave(u, .4))
  p.turn('bloom', 1.5 * wave(u, .3, 2), 0, 3 * wave(u, .16))
  bloom(p, petals, 3 * wave(u, .35, 2))
  wings(p, (n, s) => {
   p.turn('wing_' + n, 1.5 * wave(u, .25, 2), s * (3 + 2 * wave(u, .2, 2)))
   p.turn('mid_' + n, 2 * wave(u, .32, 2))
   p.turn('tip_' + n, 3 * wave(u, .4, 2))
  })
  pace(p, u, sides.map(s => ({bones: leg(s), delay: s > 0 ? 0 : .5, knee: -1, x: -s * .7})), {duty: .64, reach: 2.8, raise: 2.2, roll: 12})
 },
 spread(p, u) {
  // Gather, throw the wings open, two slow heavy beats, then fold them away in order.
  const gather = stops(u, [[0, 0], [.09, 1], [.2, 0], [.8, 0], [.9, .5], [1, 0]]), rise = ramp(u, .1, .24) * (1 - ramp(u, .76, .92))
  const out = i => ramp(u, .1 + i * .035, .27 + i * .035) * (1 - ramp(u, .76 - i * .02, .94 - i * .02)) + (i ? .1 : .05) * wobble(u, .28 + i * .035, 4, 12)
  const beat = t => stops(t, [[.1, 0], [.3, 30], [.38, 32], [.47, -16], [.57, 32], [.61, 32], [.7, -14], [.8, 6], [.92, 0]])
  const up = i => beat(u - i * .025), flex = i => i ? .55 * (beat(u - i * .03) - beat(u)) + 4 * rise : 0
  const push = (beat(u - .02) - beat(u + .02)) / 26
  p.move('heart', 0, -1.2 * gather + 1.1 * rise * push)
  p.turn('heart', -4 * gather + 10 * rise - 2 * push * rise)
  neck(p, [3 * rise - 10 * gather, 8 * rise, -5 * rise + 6 * gather, -6 * rise], 7 * rise - 4 * gather + 3 * push * rise)
  p.turn('tail', -14 * rise, 10 * ramp(u, .88, .9) * (1 - ramp(u, .97, 1)) * wave(u, .88, 13))
  unfold(p, out, up, flex)
  p.turn('bloom', -4 * rise)
  bloom(p, petals, 19 * ramp(u, .2, .4) * (1 - ramp(u, .76, .94)))
  p.grow('pearl', 1 + .35 * ramp(u, .22, .4) * (1 - ramp(u, .76, .92)))
  stand(p)
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7), late = accent(u, .4, .35, .55)
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 5 * k, 0, 4 * k)
  neck(p, [16 * k, 12 * k, -10 * late, -16 * late], 12 * k)
  p.turn('head', 0, 12 * k)
  p.turn('tail', -14 * late)
  wings(p, (n, s) => {
   p.turn('wing_' + n, -10 * k, s * 30 * k)
   p.turn('mid_' + n, -8 * late, s * 8 * late)
   p.turn('tip_' + n, -12 * late, s * 8 * late)
  })
  bloom(p, petals, -10 * late)
  stand(p)
 },
 death(p, u) {
  // The swan song: one last high arc of the neck, then everything slides down to the water.
  const song = ramp(u, .03, .2) * (1 - ramp(u, .32, .5)), sit = drop(u, .24, .42), land = accent(u, .46, .04, .12)
  const sink = ramp(u, .36, .68), rest = ramp(u, .58, .74), slide = i => ramp(u, .34 + i * .04, .6 + i * .05)
  p.move('heart', 0, .4 * song - 3.6 * sit + .5 * land)
  p.turn('heart', 7 * song - 1.5 * sit)
  neck(p, [8 * song - 78 * sink, 12 * song - 34 * sink, -6 * song - 6 * sink, -22 * song + 52 * sink], 24 * song - 4 * rest + 5 * accent(u, .72, .04, .12))
  p.turn('neck_0', 0, 14 * sink)
  p.turn('neck_1', 0, 0, 16 * sink)
  p.turn('neck_2', 0, 0, 18 * sink)
  p.turn('tail', -10 * song + 26 * sink)
  wings(p, (n, s) => {
   p.turn('wing_' + n, -14 * song + 12 * slide(0), s * (26 * song + 34 * slide(0)), -s * 8 * song)
   p.turn('fan_' + n, 8 * slide(1))
   p.turn('mid_' + n, -8 * song + 6 * slide(1), s * (6 * song + 12 * slide(1)))
   p.turn('tip_' + n, -10 * song + 6 * slide(2), s * (6 * song + 12 * slide(2)))
   p.turn('plume_' + n, 10 * slide(2))
  })
  bloom(p, petals, 8 * song - 12 * sink)
  p.turn('bloom', 0, 0, -8 * rest)
  p.grow('pearl', 1 + .2 * song - .3 * smooth(sink))
  for (const s of sides) plant(p, leg(s), {knee: -1, x: s * .9 * sit, z: -.6 * sit})
 }
}
