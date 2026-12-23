import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink, bloom} from '../limbs.mjs'

export const id = 'lotus_swan'

const petals = 6, primaries = [0, 1, 2, 3, 4], vanes = [0, 1, 2]
const leg = s => ['leg_', 'shin_', 'foot_'].map(name => name + side(s))
// The neck from the breast up: width, length and depth of each piece and how far it leans forward.
const throat = [[5, 5, 5, 48], [4, 5, 5, 28], [4, 5, 4, 6], [3, 5, 4, -13], [3, 5, 4, -21], [3, 4, 3, -4]]
const joint = 3.1

export const paints = ({ramps, flow, drawing, hash, shade, cutouts}) => {
 cutouts.add('swan_hem')
 return {
  // The breast carries a cobalt lotus painted between white feathers.
  swan_breast: drawing({base: 'coat', faces: {front: `
   ..f..
   .eee.
   d.e.d
   ddedd
   .dcd.
   .....
   .....`}}),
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
  // The coverts: rows of porcelain feathers outlined with a fine brush, cut to scallops at the hem.
  // The outlines get darker towards the hem and the wing tip.
  swan_hem({side: face, x, y, W, H}, wash = 0) {
   if (face !== 0 && face !== 2) return
   const along = face === 2 ? x : W - 1 - x, up = H - 1 - y, row = up >> 2, c = (along + row % 2 * 2) % 4, r = up % 4
   if (!up && !c) return
   if (c ? r === 0 : r === 1 || r === 2) return row > Number(wash) ? ramps.marble[row > 1 ? 4 : 3] : ramps.cobalt[row === Number(wash) ? 5 - (r ? 0 : 1) : 3 - (r ? 0 : 1)]
   return shade('marble', c === 2 ? 3 : r === 3 ? 1 : 2)
  },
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
 }
}

export function model(creature) {
 const {bone, box, petal, ring} = creature(id, {
  story: 'A swan that nests in the largest lotus of the pool and carries a bloom between its wings wherever it walks. It bows its long neck to the moon before it sleeps.',
  role: 'Creature', health: 18, collision: {width: .9, height: 1.6}, yaw: .74, pitch: .24
 })
 bone('heart', 0, 9, 2, null)
 // The hull is a boat: a full breast in front, a narrow keel below and a stern that lifts.
 box('covert:marble', 0, 10.2, 2.2, 9, 6, 10)
 box('covert:marble', 0, 10.4, -3.3, 8, 7, 6, {pitch: 6})
 box('swan_breast', 0, 10.4, -6.5, 5, 7, 3, {pitch: 7})
 for (const s of sides) box('coat', s * 2.45, 10.2, -6, 3, 7, 3, {pitch: 5, yaw: -s * 45})
 box('coat', 0, 7.7, -3.5, 5, 5, 6, {pitch: -38})
 box('coat', 0, 13.2, -4.4, 6, 4, 5, {pitch: 26})
 box('coat', 0, 6.8, 2, 7, 3, 9, {pitch: -4})
 box('covert:marble', 0, 11, 8.2, 7, 5, 6, {pitch: -20})
 box('coat', 0, 8.6, 7.4, 5, 3, 6, {pitch: -30})
 box('cuff', 0, 13.1, 2.5, 6, 1, 6)
 bone('tail', 0, 11.6, 11)
 box('quill:marble:cobalt:40', 0, 13.2, 13.2, 3, 1, 6, {pitch: -36})
 for (const s of sides) box('quill:marble:cobalt:40', s * 1.9, 12.6, 12.9, 3, 1, 5, {pitch: -28, yaw: s * 16})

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

 // Folded wings, from the outside in: coverts with a painted, scalloped hem, the long feathers
 // below them, and five glazed primaries that rise behind the bloom.
 for (const s of sides) {
  const n = side(s), lean = a => ({roll: -s * a})
  bone('wing_' + n, s * 4.6, 13.4, -4.4)
  box('covert:marble', s * 5.3, 12.4, -.6, 2, 5, 8, {pitch: -12, ...lean(6)})
  box('coat', s * 4.7, 11.9, -4.6, 2, 5, 3, {yaw: s * 26, pitch: -12, ...lean(6)})
  box('swan_hem', s * 6.5, 11, -.1, 0, 8, 9, {pitch: -13, ...lean(8)})
  bone('mid_' + n, s * 5.6, 13.6, 2.6, 'wing_' + n)
  box('covert:marble', s * 5.6, 13.9, 5.5, 1, 5, 7, {pitch: -21, ...lean(5)})
  box('swan_hem:1', s * 6.3, 12.5, 6.4, 0, 8, 8, {pitch: -22, ...lean(7)})
  vanes.forEach(i => {
   const x = s * (5.35 - i * .35), y = 10.6 + i * .9, z = -2 + i * 3.2, up = 12 + i * 4
   bone('vane_' + i + '_' + n, x, y, z, (i < 2 ? 'wing_' : 'mid_') + n)
   box('quill:marble:cobalt:' + (24 + i * 6), x, y - .6, z + 4.4, 1, 4, 10, {pitch: -up, pivot: [x, y, z], ...lean(12 - i * 1.5)})
  })
  bone('tip_' + n, s * 5.2, 14.2, 7, 'mid_' + n)
  for (const i of primaries) {
   const x = s * (5.3 - i * .32), y = 13.6 + i * .5, long = [10, 11, 11, 10, 9][i]
   bone('plume_' + i + '_' + n, x, y, 7, 'tip_' + n)
   box(i % 2 ? 'quill:cobalt:petal:30' : 'quill:marble:cobalt:36', x, y, 7 + long / 2 - 1, 1, 3, long, {pitch: -16 - i * 9, pivot: [x, y, 7]})
  }
 }

 // A long slim S that tapers from the breast to the head.
 let y = 12.4, z = -4.4
 throat.forEach(([w, h, d, a], i) => {
  const turn = a * Math.PI / 180, [up, ahead] = [Math.cos(turn), Math.sin(turn)]
  bone('neck_' + i, 0, y, z, i ? 'neck_' + (i - 1) : 'heart')
  box(i < 2 ? 'covert:marble' : 'coat', 0, y + up * joint / 2, z - ahead * joint / 2, w, h, d, {pitch: -a})
  if (i === 2) box('collar', 0, y + up * .6, z - ahead * .6, 5, 1, 5, {pitch: -a - 6})
  y += up * joint
  z -= ahead * joint
 })
 bone('head', 0, y, z, 'neck_5')
 box('swan_head', 0, y + .6, z - 1.7, 4, 4, 5)
 box('coat', 0, y + 2.4, z - 1.3, 3, 1, 4, {pitch: -4})
 box('swan_bill', 0, y - .1, z - 5.9, 2, 2, 5, {pitch: -10})
 box('glaze', 0, y + 1.4, z - 4.6, 2, 2, 1, {pitch: -20})
 for (const s of sides) {
  bone('eye_' + side(s), s * 1.85, y + .6, z - 1.9, 'head')
  box('swan_iris', s * 1.85, y + .6, z - 2.2, 2, 2, 1, {yaw: -s * 90})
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
// Bend the neck at its root, middle and top. Each bend is shared by two joints, so the S stays
// smooth. The head is kept at `level` to the floor.
function neck(p, bends, level = 0, yaws = [0, 0, 0]) {
 throat.forEach((_, i) => p.turn('neck_' + i, bends[i >> 1] / 2, yaws[i >> 1] / 2))
 p.turn('head', level - bends.reduce((a, b) => a + b, 0))
}
// Swing a wing out from the side: the shoulder first, then the middle, then the hand. The long
// feathers drop to fill the arm, and the primaries slide out and fan as it opens.
function unfold(p, out, up, flex = up) {
 wings(p, (n, s) => {
  p.turn('wing_' + n, -up(0), s * 66 * out(0), -s * 8 * out(0))
  p.turn('mid_' + n, -flex(1), s * 12 * out(1))
  p.turn('tip_' + n, -flex(2), s * 12 * out(2))
  for (const i of vanes) p.turn(`vane_${i}_${n}`, (46 - i * 11) * out(1))
  for (const i of primaries) {
   p.turn(`plume_${i}_${n}`, (60 - i * 11) * out(2))
   p.move(`plume_${i}_${n}`, 0, 0, 2 * out(2))
  }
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
  neck(p, [2 * wave(u) - 12 * preen, 2 * wave(u, .12) - 40 * preen, -2 * wave(u, .2) - 34 * preen], 2 * wave(u, .25) - 58 * preen - 5 * nibble, [-60 * preen, -44 * preen, -18 * preen])
  p.turn('head', 0, 10 * stops(u, [[.1, 0], [.14, 1], [.26, 1], [.31, 0]]))
  blink(p, ['eye_right', 'eye_left'], u, [.2, .55], .03)
  p.turn('tail', -3 * air, 11 * ramp(u, .85, .88) * (1 - ramp(u, .94, .98)) * wave(u, .84, 10))
  wings(p, (n, s) => {
   p.turn('wing_' + n, -air, s * (1.5 * air + (s < 0 ? 5 * preen : 0)))
   p.turn('mid_' + n, -1.5 * breath(u - .08))
   for (const i of primaries) p.turn(`plume_${i}_${n}`, -1.2 * (i - 1) * breath(u - .16))
  })
  bloom(p, petals, 4 * wave(u, .3))
  stand(p)
 },
 walk(p, u) {
  // A waddle: the body leans over the foot that carries it, the tail wags, the neck balances.
  const lean = wave(u, .06)
  p.move('heart', 1.3 * lean, .5 * wave(u, .1, 2) - .5)
  p.turn('heart', 1.4 * wave(u, .2, 2), 4 * wave(u, .3), -6 * lean)
  neck(p, [-4 * wave(u, .22, 2), 3 * wave(u, .28, 2), 3 * wave(u, .32, 2)], 0)
  p.turn('neck_0', 0, -3 * wave(u, .3), 5 * lean)
  p.turn('neck_3', 0, 0, 3 * wave(u, .1))
  p.turn('head', 0, -1.5 * wave(u, .32), -2 * lean)
  p.turn('tail', 2 * wave(u, .3, 2), 13 * wave(u, .4))
  p.turn('bloom', 1.5 * wave(u, .3, 2), 0, 3 * wave(u, .16))
  bloom(p, petals, 3 * wave(u, .35, 2))
  wings(p, (n, s) => {
   p.turn('wing_' + n, 1.5 * wave(u, .25, 2), s * (3 + 2 * wave(u, .2, 2)))
   p.turn('mid_' + n, 2 * wave(u, .32, 2))
   for (const i of primaries) p.turn(`plume_${i}_${n}`, (1 + .5 * i) * wave(u, .4, 2))
  })
  pace(p, u, sides.map(s => ({bones: leg(s), delay: s > 0 ? 0 : .5, knee: -1, x: -s * .7})), {duty: .64, reach: 2.8, raise: 2.2, roll: 12})
 },
 spread(p, u) {
  // Gather, throw the wings open and hold them like a crest, one heavy beat, then fold in order.
  const gather = stops(u, [[0, 0], [.09, 1], [.2, 0], [.8, 0], [.9, .5], [1, 0]]), rise = ramp(u, .1, .26) * (1 - ramp(u, .78, .93))
  const out = i => ramp(u, .1 + i * .035, .27 + i * .04) * (1 - ramp(u, .78 - i * .02, .95 - i * .02)) + (i ? .06 : .03) * wobble(u, .28 + i * .04, 4, 10)
  const beat = t => stops(t, [[.08, 0], [.29, 42], [.36, 38], [.54, 41], [.6, 44], [.69, -6], [.77, 24], [.93, 0]])
  const up = i => beat(u - i * .025), flex = i => i ? .5 * (beat(u - i * .03) - beat(u)) + 5 * rise : 0
  const push = (beat(u - .02) - beat(u + .02)) / 26
  p.move('heart', 0, -1.2 * gather - .5 * rise + .7 * rise * push)
  p.turn('heart', -4 * gather + 10 * rise - 2 * push * rise)
  neck(p, [6 * rise - 10 * gather, 2 * rise + 4 * gather, -8 * rise], 6 * rise - 4 * gather + 3 * push * rise)
  p.turn('tail', -14 * rise, 10 * ramp(u, .88, .9) * (1 - ramp(u, .97, 1)) * wave(u, .88, 13))
  unfold(p, out, up, flex)
  p.turn('bloom', -4 * rise)
  p.move('bloom', 0, 0, .9 * rise)
  bloom(p, petals, 19 * ramp(u, .2, .4) * (1 - ramp(u, .76, .94)))
  p.grow('pearl', 1 + .35 * ramp(u, .22, .4) * (1 - ramp(u, .76, .92)))
  stand(p)
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7), late = accent(u, .4, .35, .55)
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 5 * k, 0, 4 * k)
  neck(p, [22 * k, 4 * k, -24 * late], 12 * k)
  p.turn('head', 0, 12 * k)
  p.turn('tail', -14 * late)
  wings(p, (n, s) => {
   p.turn('wing_' + n, -10 * k, s * 30 * k)
   p.turn('mid_' + n, -8 * late, s * 8 * late)
   p.turn('tip_' + n, -8 * late, s * 8 * late)
   for (const i of primaries) p.turn(`plume_${i}_${n}`, -4 * i * late)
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
  neck(p, [14 * song - 78 * sink, 2 * song - 50 * sink, -22 * song + 40 * sink], 24 * song - 4 * rest + 5 * accent(u, .72, .04, .12))
  p.turn('neck_0', 0, 14 * sink)
  p.turn('neck_1', 0, 0, 16 * sink)
  p.turn('neck_3', 0, 0, 18 * sink)
  p.turn('tail', -10 * song + 26 * sink)
  wings(p, (n, s) => {
   p.turn('wing_' + n, -14 * song + 12 * slide(0), s * (26 * song + 34 * slide(0)), -s * 8 * song)
   p.turn('mid_' + n, -8 * song + 6 * slide(1), s * (6 * song + 12 * slide(1)))
   p.turn('tip_' + n, -10 * song + 6 * slide(2), s * (6 * song + 12 * slide(2)))
   for (const i of primaries) p.turn(`plume_${i}_${n}`, (10 + 5 * i) * slide(2))
  })
  bloom(p, petals, 8 * song - 12 * sink)
  p.turn('bloom', 0, 0, -8 * rest)
  p.grow('pearl', 1 + .2 * song - .3 * smooth(sink))
  for (const s of sides) plant(p, leg(s), {knee: -1, x: s * .9 * sit, z: -.6 * sit})
 }
}
