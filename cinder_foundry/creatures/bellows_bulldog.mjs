import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, ring, hit, death, puffs} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {strap, trim, joint, lens, nose} from '../finish.mjs'
import {ramps, noise, pick, rim, metal, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, ivory, copper, wood} = ramps
const hide = ['1c1012', '34181a', '552622', '73362a', '914c36']

// Distance from the front edge on every face that runs front to back, so left and right parts mirror.
const back = ({side, x, y, W, H}) => side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : y

// Bellows board: two planks between steel end bands, with a bolt in every corner.
function bulldogBoard(f) {
 const {x, y, W, H, side} = f
 if (side === 1 || side === 3) return y === 0 ? steel[3] : pick(wood, 2 + noise(x, y, f, side) * 1.6)
 const long = side > 3 ? H : W, along = back(f)
 if (along === 0 || along === long - 1) return side > 3 && (x === 0 || x === W - 1) ? steel[5] : steel[noise(x, y, f, 3, 1) > .5 ? 3 : 2]
 if (side < 4) return pick(wood, 3 + noise(along, y, f, 1))
 if (x === Math.floor(W / 2)) return wood[1]
 return pick(wood, 3 + (noise(x < W / 2 ? 0 : 9, along, f, 7, 3) - .5) * 2.2 + (side === 4 ? .4 : -.6))
}
// Leather pleat: worn pale along the ridge and dark where it folds in.
function bulldogPleat(f) {
 const n = noise(f.x, f.y, f, f.side)
 return pick(hide, f.side === 5 ? 1 + n : f.side === 4 ? 2 + n * 1.2 : 3 + n * 1.4)
}
const bulldogFold = f => pick(hide, noise(f.x, f.y, f, f.side) * 1.3)
// Heavy cast flew: a rolled upper edge, a dark lip and three whisker bolts on the outer face.
function bulldogJowl(f) {
 const {x, y, W, H, side} = f, n = noise(x, y, f, side)
 if (side > 3) return metal(steel, side === 4 ? 3 : 1, f)
 if (y === H - 1) return slate[n > .5 ? 1 : 0]
 if (y === H - 2) return steel[n > .6 ? 1 : 0]
 if (side === 1 || side === 3) return metal(steel, 3 - (x === 0 || x === W - 1 ? 1 : 0), f)
 const at = back(f)
 if ((at === 1 || at === 3) && y === 3 || at === 2 && y === 1) return iron[1]
 return metal(steel, 2, f)
}
// Lower jaw: slate with a bright gum line.
function bulldogJaw(f) {
 return f.side < 4 && f.y === 0 ? pick(steel, 2 + noise(f.x, f.y, f, 2)) : metal(slate, 2, f)
}
// Low fire door under the brisket.
function bulldogHearth(f) {
 const {x, y, W, H, side} = f
 if (side !== 1) return metal(iron, 2, f)
 if (rim(f) === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? iron[1] : pick(steel, 2 + (y === 0 ? 1 : 0) + noise(x, y, f, 5))
 if (x % 3 === 0 && x > 0 && x < W - 1) return iron[y % 2]
 return molten(f, 2.2 + 3.4 * (y - 1) / (H - 3))
}
// Cast paw with three ivory claws.
function bulldogPaw(f) {
 const {x, y, W, H, side} = f, toe = x % 2 === 1 || W % 2 === 0 && x > W / 2 && x % 2 === 0
 if (side === 1 && y === H - 1) return x % 2 ? iron[1] : ivory[3]
 if (side === 1 && x % 2 || side === 4 && y > H - 3 && x % 2) return iron[1]
 return metal(slate, 3, f)
}

export const styles = {strap, trim, joint, lens, nose, bulldogBoard, bulldogPleat, bulldogFold, bulldogJowl, bulldogJaw, bulldogHearth, bulldogPaw}

// Center of a box that hangs from a hinge at [a, b], turned by `angle` around it. Boxes then turn about their own
// center, which is what the face separation of the exporter expects.
const hang = ([a, b], [da, db], angle) => {
 const c = Math.cos(angle * Math.PI / 180), s = Math.sin(angle * Math.PI / 180)
 return [a + da * c - db * s, b + da * s + db * c]
}
const pleats = 3, folded = 1.3
export function model(creature) {
 const {bone, box} = creature('bellows_bulldog', {
  story: 'A squat guard dog with a pair of forge bellows strapped to its ribs. When it huffs, the bellows fold and a blast of soot rolls out of its jowls.',
  role: 'Creature', health: 36, collision: {width: 1.2, height: 1.3}, yaw: .62, pitch: .2
 })
 // Barrel chest, twice as deep as the waist behind it, with a fire door under the brisket.
 bone('heart', 0, 12, -2, null)
 box('iron', 0, 12.6, -2.6, 14, 11, 12)
 box('slate', 0, 13.4, 5.2, 10, 7, 6)
 box('bulldogHearth', 0, 7.2, -4.4, 9, 5, 9)
 box('trim', 0, 18.8, -4.6, 12, 2, 7)
 box('guard', 0, 18.3, 2.2, 10, 1, 6)

 // Forge bellows. Every plate hinges on the copper throat at the front, so the stack fans open at the rear.
 for (const s of sides) {
  const x = s * 10.2, z = 1
  bone('bellows_' + side(s), x, 14, 0)
  box('strap', x, 14.5, -.1, 5, 8, 2)
  box('copper', x, 18.6, -2.8, 3, 3, 6)
  box('steel', x, 18.6, -6.2, 4, 4, 1)
  for (let i = 0; i <= pleats + 1; i++) {
   const y = 11.9 + i * folded, pitch = 10 - i / (pleats + 1) * 20.5
   bone('board_' + i + '_' + side(s), x, y, z, 'bellows_' + side(s))
   const plate = (paint, up, w, d, inset = 0) => box(paint, x + s * (w - 5) / 2 + s * inset, ...hang([y, z], [up, inset + d / 2], pitch), w, 1, d, {pitch})
   if (i % (pleats + 1) === 0) plate('bulldogBoard', 0, 6, 12)
   else plate('bulldogPleat', 0, 5, 11)
   if (i <= pleats) plate('bulldogFold', folded / 2, 4, 10, .4)
  }
  for (const [tag, out] of [['smoke_', 0], ['smoke_late_', 1]]) {
   bone(tag + side(s) + '_0', x + s * out, 18.6 + out, -9 - out, 'bellows_' + side(s))
   box('smoke', x + s * out, 18.6 + out, -9 - out, 3, 3, 3)
  }
 }

 // The waist and hips turn on their own bone.
 bone('hips', 0, 13, 7)
 box('iron', 0, 13.4, 10.4, 9, 8, 7)
 box('trim', 0, 17.7, 10.4, 8, 2, 6)
 box('guard', 0, 13.4, 14.2, 7, 5, 1)
 bone('tail', 0, 16, 14, 'hips')
 box('iron', 0, 16.8, 15.2, 3, 3, 3, {pitch: -35})
 box('steel', 0, 18.6, 17, 2, 2, 2, {pitch: -35})

 bone('neck', 0, 14.6, -8)
 box('strap', 0, 15.2, -9.1, 15, 12, 2)
 bone('head', 0, 16.2, -10, 'neck')
 box('iron', 0, 17.2, -13.8, 13, 10, 7)
 box('slate', 0, 14.8, -18.2, 8, 6, 4)
 box('steel', 0, 18.7, -18.4, 6, 1, 3)
 box('nose', 0, 17.3, -20.5, 4, 2, 1)
 for (const s of sides) {
  box('guard', s * 3.4, 22.3, -13.2, 6, 2, 7, {roll: -s * 7})
  box('red', s * 4, 21.3, -17.8, 6, 2, 2, {roll: s * 8})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 4.2, 19, -17.2, 'head')
  box('lens', s * 4.2, 19, -17.2, 2, 2, 1)
  bone('ear_' + side(s), s * 5.6, 22.4, -12, 'head')
  box('steel', s * 6.4, 22.7, -12.2, 3, 2, 3, {roll: s * 16})
  box('trim', ...hang([s * 7.4, 23.6], [s * .6, -1.8], s * 28), -12.6, 2, 4, 5, {roll: s * 28})
  bone('jowl_' + side(s), s * 4.6, 17, -18.4, 'head')
  box('bulldogJowl', ...hang([s * 4.6, 17], [s * .8, -3.4], s * 6), -18.6, 4, 7, 5, {roll: s * 6})
 }
 bone('jaw', 0, 13, -12.5, 'head')
 box('bulldogJaw', 0, 11.4, -17.3, 8, 3, 9)
 for (const s of sides) box('ivory', s * 2.6, 13.8, -20.9, 2, 3, 1)

 for (const s of sides) {
  // Forelegs stand wide and bow outward at the elbow.
  bone('leg_front_' + side(s), s * 7.5, 14.2, -6)
  box('guard', s * 9.6, 11.2, -6, 5, 8, 6, {pitch: -9, roll: s * 6})
  bone('shin_front_' + side(s), s * 10.2, 7.2, -4.4, 'leg_front_' + side(s))
  box('joint', s * 10.4, 7, -4.4, 6, 4, 4)
  box('iron', s * 10, 3.9, -5.1, 4, 4, 3, {pitch: 14, roll: -s * 10})
  bone('foot_front_' + side(s), s * 9.6, 2, -5.8, 'shin_front_' + side(s))
  box('bulldogPaw', s * 9.8, 1, -7.1, 5, 2, 6)

  bone('leg_rear_' + side(s), s * 4.6, 13.6, 10.6, 'hips')
  beam(box, 'guard', s * 5.6, [14.8, 11], [7.4, 8.4], 4, 6)
  bone('shin_rear_' + side(s), s * 5.4, 8, 8.4, 'leg_rear_' + side(s))
  beam(box, 'iron', s * 5.6, [9, 7.8], [4.6, 12.4], 3, 3, 1)
  bone('foot_rear_' + side(s), s * 5.4, 4.4, 12.4, 'shin_rear_' + side(s))
  box('joint', s * 5.8, 4.2, 12.4, 4, 3, 3)
  box('bulldogPaw', s * 5.8, 1, 10.8, 5, 2, 5)
 }
}

const legs = quadruped({beat: 'walk', knee: -1, hock: 1}).map(leg => ({...leg, ...leg.end === 'front' ? {shift: -1.3, lift: 1.7} : {shift: .4}}))
const gait = {reach: 8.5, duty: .6, lift: 1.9, peel: 18, curl: 10, toe: 6}
const long = {idle: 4, walk: .9, huff: 2.8, death: 2.6}
const resting = .6

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'huff', length: long.huff, gesture: true}, hit, death(long.death)
 ],
 // 0 is folded flat, 1 is drawn full. The model is built half open.
 bellows(p, open, name = sides.map(side)) {
  for (const s of [].concat(name)) for (let i = 0; i <= pleats + 1; i++) {
   p.turn('board_' + i + '_' + s, (open - .5) * (10 - 37 * i / (pleats + 1)))
  }
 },
 // The flews hang by their upper edge. `sway` swings both the same way, `spread` lifts them off the teeth.
 jowls(p, swing, sway = 0, spread = 0) {
  for (const s of sides) p.turn('jowl_' + side(s), swing, 0, sway + s * spread)
 },
 ears(p, swing, spread = 0) {
  for (const s of sides) p.turn('ear_' + side(s), swing, 0, s * spread)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u)
  const look = through(u, [[0, 0], [.08, 0], [.17, 1], [.38, 1], [.5, -1], [.76, -1], [.88, 0], [1, 0]])
  // Halfway through the second stare it chews on its own teeth.
  const chew = hold(t, 2.3, 2.4, 2.8, 2.95), gnaw = chew * wave(t * 5)
  const air = lag => wave(2 * u, lag)
  for (const s of sides) motion.bellows(p, resting + .36 * air(s * .03), side(s))
  p.move('heart', .5 * sway, -.5 + .3 * air(.05))
  p.turn('heart', 1 * air(.02), .8 * look, -1.4 * sway)
  p.turn('hips', -1.2 * air(.08), -2 * sway, 1.8 * sway)
  p.turn('neck', 1.2 * air(.14), 8 * look)
  p.turn('head', 1.6 * air(.2) - 3 * Math.abs(look) - 1.5 * chew, 10 * look, 4 * look)
  p.turn('jaw', -1.5 - 1.5 * air(.24) - 3 * gnaw - 2 * chew)
  motion.jowls(p, 3 * air(.32), -4 * wave(u, .1) + 3 * chew * wave(t * 5, .2), 2 + 1.5 * air(.34))
  motion.ears(p, 3 * air(.36), 3 * wave(u, .25))
  p.turn('tail', 3 * air(.25), 13 * hold(t, .7, .85, 1.3, 1.5) * wave(t * 4) + 4 * sway)
  blink(p, t, [.35, 1.85, 3.45])
  stand(p, legs)
 },
 walk(p, u) {
  // The weight rolls onto the two feet of one side, which lifts the other side for its step.
  p.move('heart', .7 * wave(u, .19), -.8 + .4 * wave(2 * u, .1))
  p.turn('heart', 1.3 * wave(2 * u, .3), 3 * wave(u, .05), -4 * wave(u, .27))
  p.turn('hips', -1 * wave(2 * u, .45), -5 * wave(u, .05), 1.5 * wave(u, .2))
  p.turn('neck', -2 + 1.5 * wave(2 * u, .4), -2 * wave(u, .12))
  level(p, 'head', -2 + 2.2 * wave(2 * u, .5), 2 * wave(u, .2), 3 * wave(u, .38))
  p.turn('jaw', -2 - 2 * wave(2 * u, .6))
  motion.jowls(p, 5 * wave(2 * u, .72), 7 * wave(u, .5), 3 + 3 * wave(2 * u, .7))
  motion.ears(p, 6 * wave(2 * u, .66), 5 * wave(2 * u, .7))
  for (const s of sides) motion.bellows(p, resting - .1 + .22 * wave(2 * u, .35 + s * .06), side(s))
  p.turn('tail', 2 * wave(2 * u, .5), 14 * wave(u, .3))
  walk(p, u, legs, gait)
 },
 huff(p, u) {
  const t = u * long.huff
  // Two gulps fill the bellows, a trembling hold, then one slam that empties them.
  const fill = .45 * smooth((t - .05) / .35) + .55 * smooth((t - .5) / .4), slam = smooth((t - 1.3) / .2)
  const full = fill * (1 - slam), tense = hold(t, .85, 1, 1.25, 1.35) * wave(t * 10)
  const thrust = hold(t, 1.3, 1.48, 1.55, 1.85), kick = hold(t, 1.42, 1.62, 1.7, 2.1), rattle = hold(t, 1.75, 1.9, 2.15, 2.6)
  const shake = lag => rattle * wave(t * 4, lag)
  const refill = smooth((t - 1.8) / .75)
  motion.bellows(p, resting + .66 * full - (resting - .02) * slam * (1 - refill) + .03 * tense)
  p.move('heart', .12 * tense, -.4 * smooth(t / .3) * (1 - smooth((t - 2.5) / .3)) + .5 * full - 1.7 * thrust - .5 * rattle, 1.6 * full - 2 * thrust + 1.6 * kick)
  p.turn('heart', 6 * full - 5 * thrust + 3 * kick, 0, 2 * shake(.2))
  p.turn('hips', -7 * full + 5 * thrust, 3 * shake(.4), -2.5 * shake(.3))
  p.turn('neck', 7 * full - 6 * thrust + 2 * kick, 0, 3 * shake(0))
  p.turn('head', 9 * full - 5 * thrust + .8 * tense, 5 * shake(.1), 13 * shake(0))
  p.turn('jaw', 2 * full - 15 * thrust - 5 * rattle)
  motion.jowls(p, -4 * full + 16 * hold(t, 1.4, 1.55, 1.65, 1.95), 13 * shake(.2), 12 * hold(t, 1.36, 1.5, 1.7, 1.95) + 9 * rattle)
  motion.ears(p, 8 * full - 26 * thrust, 8 * kick + 17 * shake(.22))
  p.turn('tail', 12 * full - 14 * thrust, 18 * shake(.5))
  lids(p, 1 - .45 * hold(t, .5, .9, 1.25, 1.35) - .85 * hold(t, 1.32, 1.42, 1.6, 1.8) - .7 * hold(t, 1.85, 1.95, 2.2, 2.4))
  for (const s of sides) {
   puffs(p, ['smoke_' + side(s) + '_0'], .3, {cycles: 1, strength: 1.4 * hold(t, 1.3, 1.4, 1.8, 2), travel: [0, 0, -4]})
   puffs(p, ['smoke_late_' + side(s) + '_0'], .3, {cycles: 1, strength: 1.4 * hold(t, 1.42, 1.52, 1.95, 2.1), travel: [0, 0, -6]})
  }
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  motion.bellows(p, resting - (resting - .05) * k)
  p.move('heart', 0, -.4 - 1.4 * k, 1.8 * k)
  p.turn('heart', 5 * k, 0, 4 * k)
  p.turn('hips', -6 * k, 2 * k)
  p.turn('neck', 5 * k, 8 * k)
  p.turn('head', 5 * k, 7 * k, 7 * k)
  p.turn('jaw', -12 * k)
  motion.jowls(p, 14 * k, 12 * ring(t, 0, 4, 6), 10 * k)
  motion.ears(p, 16 * k, 16 * k)
  p.turn('tail', -20 * k, 14 * ring(t, 0, 5, 7))
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // Every breath it loses lets it down by a third. The belly lands first, then the chin.
  const stages = [[.3, .55], [.7, .95], [1.1, 1.35]].map(([from, to]) => smooth((t - from) / (to - from)))
  const down = .22 * stages[0] + .33 * stages[1] + .45 * stages[2], gasp = hold(t, 0, .25, .3, .55)
  const gulp = hold(t, .52, .66, .7, .85) + hold(t, .92, 1.06, 1.1, 1.25)
  const chin = drop((t - 1.3) / .35), thud = t > 1.3 ? bounce(t, 1.4, .12) : 0, rest = smooth((t - 1.65) / .4)
  motion.bellows(p, Math.max(0, resting + .4 * gasp - resting * (.35 * stages[0] + .35 * stages[1] + .3 * stages[2]) + .1 * gulp + .1 * thud))
  p.move('heart', 0, 0, -.8 * gasp)
  p.turn('heart', 3 * gasp + 4 * down * (1 - chin) - 4 * chin + 1.5 * gulp + 1.5 * thud, 0, 3 * stages[0] * (1 - stages[1]) - 3 * stages[1] * (1 - stages[2]))
  p.turn('hips', -3 * gasp + 9 * down + 2 * chin)
  p.move('neck', 0, -1 * chin, -1 * chin)
  p.turn('neck', 5 * gasp + 4 * gulp - 6 * down - 3 * chin)
  p.move('head', 0, -1.35 * chin)
  p.turn('head', 5 * gasp + 5 * gulp - 4 * down + 6 * chin, 0, 4 * chin)
  p.turn('jaw', -9 * gulp - 6 * gasp - 5 * stages[2] * (1 - chin))
  motion.jowls(p, 6 * gulp, 5 * ring(t, 1.6, 3, 4), 4 * gulp + 12 * chin)
  motion.ears(p, 10 * gulp - 12 * chin, -10 * down - 10 * rest)
  p.turn('tail', -14 * gasp + 12 * down + 26 * rest, 12 * ring(t, 1.4, 3, 4))
  lids(p, 1 - .4 * down - .6 * rest)
  p.land(down, /heart|hips/)
  for (const {s, end, chain, bend} of legs) place(p, chain, end === 'front'
   ? {bend, x: 4.5 * s * down, z: -6 * down, yaw: -s * 14 * down}
   : {bend, x: .6 * s * down, z: 3.6 * down, yaw: -s * 8 * down})
 }
}
