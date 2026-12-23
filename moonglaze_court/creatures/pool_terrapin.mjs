import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, stops, wobble, drop, accent, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {abs, floor} = Math
export const id = 'pool_terrapin'

// White scutes carry a flower and blue ones a petal. The gold lines are old breaks: the bowl was
// mended with kintsugi. Everything inside the shell is dark.
export const paints = ({drawing, ramps, flow, shade, hash}) => {
 const lined = (faces, base = 'glaze') => {
  const outside = drawing({base, faces})
  return f => f.side === 3 ? ramps.maw[(f.x + f.y) % 3 ? 0 : 1] : outside(f)
 }
 // The same art for both halves of a face.
 const mirrored = art => (f, hand) => art(hand === 'r' && f.side !== 0 && f.side !== 2 ? {...f, x: f.W - 1 - f.x} : f)
 return {
  terrapin_flower: lined({front: `
   677776D
   66bdb6C
   6bdtdbC
   66bdb6D
   5cbbbcC`}, 'marble'),
  terrapin_petal: lined({front: `
   cdeeedc
   cd777dc
   bc676cD
   bbc6cCb
   abbbCba`}),
  terrapin_leaf: lined({front: `
   cdedc
   bcdcb
   bcccb
   abbba`}),
  terrapin_bud: lined({front: `
   67776
   66d66
   6cec5
   55b55`}, 'marble'),
  // The lip of the bowl: a gilt line over a broken cobalt band.
  terrapin_rim(f) {
   const {x, y, W, H, side} = f
   if (side === 3 || side === 5) return ramps.maw[(x + y) % 3 ? 1 : 2]
   if (side === 4) return y === H - 1 ? ramps.gold[x % 4 ? 4 : 5] : ramps.marble[y ? 6 : 4]
   if (y === 0) return ramps.gold[hash(x, W) > .7 ? 4 : 3]
   return x % 4 === 3 ? ramps.marble[6] : ramps.cobalt[x % 4 === 1 ? 3 : 2]
  },
  // One fold of loose skin: lit where it bulges and dark where it slips under the next. A blue
  // line runs along the back and a brighter one along each side, broken by the folds.
  terrapin_fold(f) {
   const [along, across] = flow(f), length = f.side % 2 === 0 ? f.side === 4 ? f.H : f.W : 1, last = along === length - 1
   if (f.side === 4 && abs(across + .5 - f.W / 2) < 1.6) return ramps.cobalt[last ? 1 : 3]
   if ((f.side === 0 || f.side === 2) && across === 1) return last ? ramps.cobalt[2] : ramps.petal[3]
   return shade('marble', (last ? -1 : along ? 1 : 2) - (f.side === 5 ? 1 : 0))
  },
  // Half of the face. A white rim frames the eye and a blue blush sits on the cheek, where the
  // smile ends. The dash under the eye plate is the closed lid.
  terrapin_face: mirrored(drawing({base: 'coat', faces: {
   front: `
    7777
    7777
    7bbb
    7777
    t7c7
    7777`,
   sides: `
    7c
    7c
    7c
    77
    77
    66`,
   top: `
    dccd
    7777`
  }})),
  // The brow stripe ends in a point, so that white stays between the eyes.
  terrapin_brow: drawing({base: 'coat', faces: {front: `
   cc
   cc
   67
   77`, top: `
   dd
   cc`}}),
  // The stripe behind the eye that every terrapin has.
  terrapin_skull: drawing({base: 'coat', faces: {sides: `
   dcccc
   cddcb
   tstrb
   77777
   77777
   66665`, top: `
   cbccccbc
   ccbccbcc
   cbccccbc
   ccbccbcc
   dcccccdd`}}),
  terrapin_cheek: drawing({base: 'coat', faces: {sides: `
   7777
   77ss
   6666`, front: `
   77
   77
   66`}}),
  terrapin_crown: drawing({base: 'coat:cobalt', faces: {top: `
   bc77cb
   c7DD7c
   c7DD7c
   de77ed`}}),
  // Deep glossy eyes: the glow stays with the flower.
  terrapin_eye: drawing({base: 'maw', faces: {front: `
   Lkk
   kkb
   bcr`}}),
  // A beak that smiles, with two nostrils on the bridge.
  terrapin_beak: drawing({base: 'coat', faces: {front: `
   7777
   7777
   cbbc`, sides: `
   7777
   7c77
   c766`, top: `
   7cc7
   7cc7
   7777
   b77b`}}),
  terrapin_jaw: drawing({base: 'coat', faces: {front: '676', sides: '76665'}}),
  // Blue skin with the pale stripe of a terrapin running down the middle of every side.
  terrapin_leg(f) {
   const {x, y, W, H, side} = f, m = side < 4 && !y || floor(abs(x + .5 - W / 2))
   if (side === 5) return ramps.cobalt[(x + y) % 3 ? 0 : 1]
   if (!m) return ramps.marble[y < H - 1 ? 7 : 6]
   return ramps.cobalt[side === 4 ? (x + y) % 3 ? 3 : 4 : y ? y === H - 1 ? 1 : 2 : 4]
  },
  // Skin between the toes, ribbed like a lotus leaf.
  terrapin_web: f => ramps.petal[f.side === 5 ? (f.x + f.y) % 3 ? 0 : 1 : f.side === 4 ? f.y === f.H - 1 ? 4 : f.x % 2 ? 3 : 2 : f.x % 2 ? 2 : 1]
 }
}

export function model(creature) {
 const {bone, box, ring} = creature(id, {
  story: 'A terrapin wearing an upturned rice bowl for a shell. It suns itself on the pool rim and keeps a lotus growing from the foot of the bowl.',
  role: 'Creature', health: 20, collision: {width: 1, height: .9}, yaw: .74, pitch: .3
 })
 bone('heart', 0, 6, 1, null)
 box('plates', 0, 4.9, 1.3, 11, 2, 14)

 // The bowl is hollow and hinged at the back rim, so it can close over the whole animal.
 bone('shell', 0, 6.5, 10.5)
 const plate = (paint, i, [rx, rz], y, w, h, d, tilt = 0) => {
  const angle = i * 45, a = angle * Math.PI / 180, at = [-rx * Math.sin(a), y, 1 - rz * Math.cos(a)]
  box(paint, at[0], y + h / 2, at[2], w, h, d, {pitch: tilt, yaw: angle, pivot: at})
 }
 for (let i = 0; i < 8; i++) {
  const odd = i % 2, out = odd ? 0 : .4
  plate('terrapin_rim', i, [8.4 + out, 9 + out], 6.5 - odd * .3, 8, 2, 3)
  plate(odd ? 'terrapin_petal' : 'terrapin_flower', i, [7.8 + out, 8.4 + out], 8, 7, 5, 2, 30)
  plate(odd ? 'terrapin_bud' : 'terrapin_leaf', i, [5.4 + out, 6 + out], 11.9, 5, 4, 2, 60)
 }
 box('glaze', 0, 13.2, 1, 7, 2, 7)
 box('cuff', 0, 14.7, 1, 6, 2, 6)
 bone('bloom', 0, 15.5, 1, 'shell')
 ring(0, 15.4, 1, 1.8, 6, 0, 56, 4, 5, 0)
 ring(0, 15.4, 1, 1.4, 5, 30, 24, 3, 6, 2)
 box('pearl', 0, 18, 1, 2, 5, 2, {yaw: 45})

 // Skin folds that get narrower towards the head.
 bone('neck_0', 0, 5.6, -5)
 box('terrapin_fold', 0, 5.3, -6, 8, 5, 3, {pitch: 4})
 box('terrapin_fold', 0, 5.6, -8.2, 7, 5, 2, {pitch: 10})
 bone('neck_1', 0, 6, -9, 'neck_0')
 box('terrapin_fold', 0, 6.1, -9.7, 6, 5, 2, {pitch: 12})
 box('terrapin_fold', 0, 6.7, -11.1, 5, 4, 2, {pitch: 14})
 // A chubby head: the two halves of the face turn outwards from a blue brow stripe. Below them
 // a narrow beak slopes down over a small jaw, between round cheeks.
 bone('head', 0, 7.4, -11.5, 'neck_1')
 box('terrapin_skull', 0, 8.7, -13.2, 8, 6, 5)
 box('terrapin_crown', 0, 11.8, -13.8, 6, 1, 4)
 box('terrapin_brow', 0, 9.6, -16, 2, 4, 2)
 box('terrapin_beak', 0, 7.5, -16.7, 4, 3, 4, {pitch: -10})
 box('terrapin_jaw', 0, 5.6, -15.6, 3, 1, 5, {pitch: -4})
 for (const s of sides) {
  const hand = s > 0 ? ':r' : ''
  box('terrapin_face' + hand, s * 2.3, 8.8, -15.5, 4, 6, 2, {yaw: -s * 25})
  box('terrapin_cheek', s * 3.7, 6.8, -13.8, 2, 3, 4, {yaw: -s * 12})
  const x = s * 2.65, z = -16.25
  bone('eye_' + side(s), x, 9.5, z, 'head')
  box('terrapin_eye' + hand, x, 9.5, z, 3, 3, 1, {yaw: -s * 25})
 }

 bone('tail', 0, 5.6, 7.5)
 box('coat:cobalt', 0, 5.2, 10, 3, 2, 5, {pitch: 10})
 box('coat', 0, 4.4, 12.8, 2, 1, 3, {pitch: 16})

 for (const s of sides) for (const [name, z, e] of [['front', -3.6, 1], ['rear', 6.2, -1]]) {
  const n = name + '_' + side(s)
  bone('leg_' + n, s * 5, 8, z)
  box('terrapin_leg', s * 5.4, 5, z - e * .4, 4, 3, 3)
  bone('shin_' + n, s * 6, 4.4, z - e * 1.5, 'leg_' + n)
  box('terrapin_leg', s * 6.2, 3, z - e * .75, 3, 3, 3)
  bone('paw_' + n, s * 6.9, 1.4, z, 'shin_' + n)
  // Three round toes spread over a web.
  box('coat:cobalt', s * 7, 1.5, z + .5, 4, 2, 4)
  box('terrapin_web', s * 7, .75, z - 1.7, 6, 1, 4)
  for (const t of [-1, 0, 1]) box('ivory', s * 7 + t * 2.5, 1, z - 3 + abs(t) * .9, 2, 2, 2, {yaw: -t * 22})
 }
}

const legs = sides.flatMap(s => [['rear', s < 0 ? 0 : .5, -1], ['front', s < 0 ? .75 : .25, 1]].map(([name, delay, e]) =>
 ({bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), delay, knee: e, s, e})))
const eyes = sides.map(s => 'eye_' + side(s))
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true, stride: strideLength(2.9, .66)},
  {key: 'tuck', length: 3, gesture: true}, hit(), death(2.2)
 ],
 // Turn the whole neck like one soft hose.
 neck(p, pitch, yaw, roll = 0) {
  for (const [name, share] of [['neck_0', .3], ['neck_1', .3], ['head', .4]]) p.turn(name, pitch * share, yaw * share, roll * share)
 },
 // How far a foot slides out from under a body that sank by `down`, so its leg lies flat.
 slide: down => Math.sqrt(Math.max(0, 38 - (6.6 - down) ** 2)),
 idle(p, u) {
  // Stretch out for a long look to one side, then the other, then rest.
  const look = stops(u, [[.1, 0], [.22, 1], [.42, 1], [.54, -.8], [.7, -.8], [.84, 0]])
  const out = hold(u, .08, .22, .72, .9)
  p.move('heart', 0, .3 * wave(u, .1))
  p.turn('heart', .6 * wave(u, .3), 0, -.8 * look)
  motion.neck(p, 5 * out + 2 * wave(u, .2), 34 * look, -5 * look)
  p.move('neck_0', 0, 0, -.8 * out)
  p.move('neck_1', 0, .2 * out, -.8 * out)
  p.turn('bloom', 1.6 * wave(u, .32), 0, 1.8 * wave(u, .45))
  p.turn('tail', 0, 12 * (hold(u, .56, .6, .62, .67) - hold(u, .62, .67, .69, .74)))
  blink(p, eyes, u, [.48, .93], .03)
  for (const {bones, knee} of legs) plant(p, bones, {knee})
 },
 walk(p, u) {
  // Weight goes over one side at a time and the neck pulls the bowl along.
  p.move('heart', .5 * wave(u, .12), -.5 + .3 * breath(2 * u))
  p.turn('heart', 1.2 * wave(u, .1, 2), 2.5 * wave(u, .05), -2.6 * wave(u, .12))
  p.turn('bloom', 2.4 * wave(u, .3, 2), 0, 3 * wave(u, .25))
  motion.neck(p, 4 + 4 * wave(u, .2, 2), -7 * wave(u, .1), 3 * wave(u, .12))
  p.move('neck_0', 0, 0, -.6 * breath(2 * u + .3))
  p.move('neck_1', 0, 0, -.7 * breath(2 * u + .25))
  p.turn('tail', 0, 12 * wave(u, .3))
  pace(p, u, legs, {duty: .66, reach: 2.9, raise: 1.5, roll: 12})
 },
 tuck(p, u) {
  // Startle, tip the bowl up, pull everything in and clap it shut. Peek out, then stand up.
  const fright = accent(u, .035, .035, .05), inside = stops(u, [[.05, 0], [.15, 1], [.44, 1], [.5, .78], [.71, .78], [.82, 0]])
  const low = u < .5 ? ramp(u, .08, .19) : 1 - ramp(u, .76, .9)
  const lid = u < .4 ? ramp(u, .03, .09) - drop(u, .15, .2) : stops(u, [[.43, 0], [.5, .62], [.7, .62], [.76, 1], [.84, 1], [.92, 0]])
  const rock = u < .5 ? wobble(u, .2, 9, 11) : wobble(u, .92, 14, 30), look = stops(u, [[.5, 0], [.54, 1], [.6, 1], [.64, -1], [.7, -1], [.75, 0]])
  const shut = u < .5 ? ramp(u, .15, .2) : 1 - ramp(u, .76, .88)
  p.move('heart', 0, .5 * fright - 3.7 * low)
  p.turn('heart', 4 * fright + 2.5 * rock, 0, 4 * rock)
  p.move('heart', 0, Math.abs(rock) * .6)
  p.turn('shell', 27 * lid)
  p.move('shell', 0, -.6 * shut)
  p.turn('bloom', -9 * (lid - .5 * shut) * lid + 10 * rock, 0, 9 * rock)
  // The neck slides in after the head and each piece closes up on the last.
  p.move('neck_0', 0, 1.5 * inside + .5 * low, 10.3 * inside)
  p.move('neck_1', 0, -1.2 * inside, .9 * inside)
  p.move('head', 0, -1 * inside, 1.6 * inside)
  motion.neck(p, 8 * fright, 8 * look)
  p.move('tail', 0, .8 * low, -3 * low)
  p.turn('tail', 0, 16 * hold(u, .9, .93, .95, 1) * wave(u, 0, 20))
  blink(p, eyes, u, [.2, .57, .8], .02)
  // The elbows fold up under the rim: shoulders and hips slide inwards over the feet.
  for (const {bones, knee, s, e} of legs) {
   // The hind legs also draw together; the front ones leave the middle free for the head.
   const inward = e > 0 ? -.4 : 2.1
   p.move(bones[0], -s * inward * low, 0, (e > 0 ? 3 : -2) * low)
   plant(p, bones, {knee, x: -s * inward * low, z: (e > 0 ? 2.8 : -1.6) * low})
  }
 },
 hit(p, u) {
  const k = stops(u, [[0, 0], [.25, 1], [1, 0]])
  p.move('heart', 0, -.8 * k, .8 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.move('neck_0', 0, -.2 * k, 1.4 * k)
  p.move('head', 0, 0, .6 * k)
  motion.neck(p, -12 * k, 10 * k)
  p.turn('bloom', 10 * stops(u, [[0, 0], [.4, 1], [1, 0]]))
  p.turn('tail', 0, 14 * k)
  blink(p, eyes, u, [.25], .3)
  for (const {bones, knee} of legs) plant(p, bones, {knee})
 },
 death(p, u) {
  // One leg after another slides out, the bowl settles and the chin comes down last.
  const front = drop(u, .04, .24), rear = drop(u, .16, .36), down = (front + rear) / 2
  const rock = wobble(u, .34, 4.5, 8), chin = drop(u, .3, .54), bounce = accent(u, .59, .05, .06)
  p.move('heart', 0, -3.3 * down + .3 * Math.abs(rock))
  p.turn('heart', -9 * (front - rear), 0, 5 * hold(u, .06, .2, .24, .36) + 4 * rock)
  p.turn('bloom', 8 * rock + 7 * ramp(u, .45, .7), 0, 9 * rock - 9 * ramp(u, .45, .75))
  p.move('neck_0', 0, .7 * front + .2 * chin, -1.6 * chin)
  p.move('neck_1', 0, -.4 * front, -1.4 * chin)
  p.turn('neck_0', -4 * chin)
  p.turn('neck_1', -4 * chin)
  p.turn('head', 8 * chin)
  motion.neck(p, 26 * ramp(u, .04, .26) * (1 - chin) + 5 * bounce, 16 * chin, -3 * chin)
  p.turn('tail', -6 * rear, 14 * ramp(u, .36, .6))
  for (const eye of eyes) p.grow(eye, 1, 1 - .8 * ramp(u, .5, .66), 1)
  for (const {bones, knee, s, e} of legs) {
   const k = e > 0 ? ramp(u, .02 + (s > 0 ? .05 : 0), .24) : ramp(u, .14 + (s > 0 ? .05 : 0), .36)
   p.move(bones[0], 0, -1.3 * k)
   plant(p, bones, {knee, x: s * k, z: -e * .42 * motion.slide(3.3 * down) * k, turn: s * e * -20 * k})
  }
 }
}
