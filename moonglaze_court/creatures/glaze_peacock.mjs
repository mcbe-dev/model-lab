import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'
import {rotate} from '../rig.mjs'

const {abs, sqrt, hypot, max, sin, PI, sign, atan2, asin} = Math
export const id = 'glaze_peacock'

// Nine train feathers, from the long one in the middle out to the short ones at the edge.
const train = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const lengths = [25, 24, 22, 20, 17], root = [18, 8], droop = 22, roof = 58
const rad = v => v * PI / 180, mix = (a, b, k) => a + (b - a) * k
// At rest the train is a tent. Each side carries four feathers one above the other, and the
// short ones start deep inside the rump, so every painted eye shows in a gap of its own:
// [start along the train, start down the side, how far it fans down within the side].
const drape = [[1.5, 0, 0], [-.6, 1.6, 4], [-3, 1.8, 10], [-6.4, 2, 7], [-7.4, 2.4, 17]]
const folded = i => ({droop, fan: sign(i) * drape[abs(i)][2], roof: sign(i) * roof})
// Fan a feather in its own plane, lean that plane like the side of a roof, then let it droop.
const lay = f => v => rotate(rotate(rotate(v, [0, rad(f.fan), 0]), [0, 0, -rad(f.roof)]), [rad(f.droop), 0, 0])
const lift = f => v => rotate(rotate(rotate(v, [-rad(f.droop), 0, 0]), [0, 0, rad(f.roof)]), [0, -rad(f.fan), 0])
const angles = turn => {
 const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(turn)
 return [atan2(y[2], z[2]), asin(-x[2]), atan2(x[1], x[0])].map(v => v * 180 / PI)
}
const tilt = turn => { const [pitch, yaw, roll] = angles(turn); return {pitch, yaw, roll} }
// Where a feather is hinged: along the ridge when folded, side by side when the fan is open.
function hinge(i) {
 const [along, down] = drape[abs(i)], at = i ? [2, -1.3, along] : [0, -2.8, along], lean = rad(roof), out = .62 * (abs(i) - 1)
 if (i) { at[0] = sign(i) * (at[0] + down * Math.cos(lean) + out * sin(lean)); at[1] += out * Math.cos(lean) - down * sin(lean) }
 const [x, y, z] = rotate(at, [rad(droop), 0, 0])
 return [x, y + root[0], z + root[1]]
}
const spot = i => [i * .5, root[0] - 2.4 + abs(i) * .44 + (i > 0 ? .22 : 0), root[1]]
const feather = i => 'feather_' + (i + 4)
const leg = s => ['leg_', 'shin_', 'foot_'].map(name => name + side(s))

export const paints = ({ramps, cutouts, flow, hash, drawing}) => {
 for (const name of ['peacock_eye', 'peacock_crest', 'peacock_wing']) cutouts.add(name)
 return {
  // One train feather: a thin quill that widens into loose barbs around a glowing eye.
  peacock_eye(f) {
   const [along, across] = flow(f), c = abs(across + .5 - f.H / 2), t = (along + .5) / f.W, half = f.H / 2
   const wide = t < .22 ? 1.1 : t < .7 ? 1.1 + (half - 1.1) * smooth((t - .22) / .46) : t < .84 ? half : half * sqrt(max(0, 1 - ((t - .84) / .17) ** 2))
   if (c > wide) return
   const barb = (along + Math.floor(c)) % 3
   if (t < .72 && c > wide - 1.3 && c > 1 && barb === 2) return
   const r = hypot(along + .5 - (f.W - 4.5), c)
   if (r < 1.2) return ramps.glow[r < .8 ? 4 : 2]
   if (r < 2.1) return ramps.cobalt[0]
   if (r < 3) return r < 2.5 ? ramps.petal[6] : ramps.marble[7]
   if (r < 3.8) return ramps.gold[r < 3.4 ? 4 : 3]
   if (c < .6) return ramps.marble[t < .3 ? 5 : 6]
   // The barbs are glaze, not light, so the train still shows its shape after death.
   const tone = [4, 3, 2][barb] + (hash(along >> 1, across) > .8 ? 1 : 0)
   return c > wide - 1.2 && barb !== 2 ? ramps.petal[t < .3 ? 2 : 3] : ramps.cobalt[tone]
  },
  peacock_head: drawing({base: 'coat:cobalt', faces: {
   sides: `
    d7777c
    7bbbdc
    7bbbdc
    7bbb7c
    77777b
    cd776b`,
   front: `
    cdedc
    cdedc
    cdedc
    bcdcb
    7bcb7
    7bbb7`,
   top: `
    bcbcb
    ccdcc
    cdedc
    cdedc
    dedcd
    deeed`
  }}),
  // A folded wing: petal-blue coverts over porcelain feathers with fine cobalt bars,
  // outlined along its curved lower edge.
  peacock_wing: drawing({faces: {sides: `
   _ttssttsstt___
   tsrrtsrrtsrrs_
   77cd77cd77cd7_
   777cd77cd77cdd
   _777cd77cd77cd
   _b666cc66cc66d
   __b666cc66cc6d
   ___b666cc66ccc
   ____bb666cc6c_
   ______bbbccc__`}}),
  // A deep dark eye with one sparkle, so the white face around it does the talking.
  peacock_iris: drawing({base: 'maw', faces: {front: `
    kkk
    kLa
    kaI`}}),
  // Fine crest pins that end in small lights.
  peacock_crest: drawing({faces: {sides: `
    _____L_____
    __L__x__L__
    __x__7__x__
    L__7_7_7__L
    x__7_7_7__x
    _7__777__7_
    __7_676_7__
    ___66666___
    ____555____`}}),
  peacock_beak: ({x, y, H, side: face}) => ramps.gold[face === 4 ? 5 : face === 5 ? 1 : y === 0 ? 4 : y === H - 1 ? 2 : x % 2 ? 3 : 4],
  peacock_shin: ({x, y, side: face}) => y % 4 === 3 ? ramps.cobalt[3] : ramps.marble[face === 3 ? 4 : y % 4 === 0 ? 7 : 6 - x % 2]
 }
}

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A peacock painted in a single breath of cobalt. Its train carries the eyes of every lantern in the court, and it opens them all at once to stare down the moon.',
  role: 'Creature', health: 18, collision: {width: .8, height: 2}, yaw: .84, pitch: .22
 })
 bone('heart', 0, 15, 1, null)
 box('covert:cobalt:petal', 0, 18, -2.6, 8, 9, 8, {pitch: 16})
 box('covert:cobalt', 0, 17.6, 3.6, 9, 8, 8)
 box('covert:cobalt', 0, 17.8, 8, 7, 6, 6, {pitch: 14})
 box('covert:cobalt', 0, 13.6, 2.4, 6, 3, 8)
 box('covert:marble', 0, 13.9, 7, 5, 3, 5, {pitch: -14})

 // Folded wings: a glazed shoulder, a sheet of barred feathers and the dark flight feathers.
 for (const s of sides) {
  const n = side(s)
  bone('wing_' + n, s * 4.2, 21, -2)
  box('covert:cobalt', s * 4.9, 18, 1.6, 2, 5, 9, {pitch: 14})
  box('scale:petal', s * 5.1, 20.8, -.6, 2, 2, 6, {pitch: 14})
  box('peacock_wing', s * 6.5, 17, 3, 0, 10, 14, {pitch: 15, roll: s * 6})
  bone('tip_' + n, s * 5, 17, 8, 'wing_' + n)
  box('quill:cobalt:petal:30', s * 4.7, 16.4, 9.4, 1, 3, 8, {pitch: 18})
 }

 // The neck is an S in three pieces with a gilt ring at its foot.
 bone('neck_0', 0, 20, -5)
 box('covert:cobalt:petal', 0, 23.4, -6.6, 5, 8, 5, {pitch: -18})
 box('brass', 0, 21.4, -6.1, 6, 1, 6, {pitch: -18})
 bone('neck_1', 0, 26.4, -7.8, 'neck_0')
 box('covert:cobalt:petal', 0, 28.6, -7.3, 4, 7, 4, {pitch: 10})
 bone('neck_2', 0, 31, -6.9, 'neck_1')
 box('covert:cobalt:petal', 0, 32, -7, 3, 5, 3, {pitch: -6})
 bone('head', 0, 33.4, -7, 'neck_2')
 box('peacock_head', 0, 35, -8.4, 5, 6, 6)
 box('peacock_beak', 0, 34.6, -12.4, 2, 2, 3, {pitch: -8})
 box('peacock_beak', 0, 33.3, -11.7, 1, 1, 2)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.35, 35.5, -8.9, 'head')
  box('peacock_iris', s * 2.35, 35.5, -8.9, 3, 3, 1, {yaw: -s * 90})
 }
 bone('crest', 0, 37.6, -7, 'head')
 for (const yaw of [-16, 16]) box('peacock_crest', 0, 41.6, -7.4, 0, 9, 11, {yaw})

 // The train hangs from the rump like a tent, under a ridge of short scale feathers.
 bone('fan', 0, ...root)
 bone('saddle', 0, ...root, 'fan')
 for (const s of sides) box('scale:cobalt:petal', s * 1.7, root[0] - 2.1, root[1] + 4.4, 5, 1, 10, tilt(lay({droop: droop - 2, fan: 0, roof: s * 48})))
 box('scale:cobalt', 0, root[0] - 1.6, root[1] + 4.6, 2, 1, 11, {pitch: droop - 2})
 for (const i of [...train].sort((a, b) => abs(b) - abs(a))) {
  const long = lengths[abs(i)], [x, y, z] = hinge(i)
  bone(feather(i), x, y, z, 'fan')
  box('peacock_eye', x, y, z + long / 2, 0, 9, long, {...tilt(v => lay(folded(i))(rotate(v, [0, 0, PI / 2]))), pivot: [x, y, z]})
 }

 for (const s of sides) {
  const x = s * 2.6
  bone('leg_' + side(s), x, 14, 1)
  box('covert:cobalt:petal', x + s * .3, 12.4, 1.6, 4, 5, 5, {pitch: -12})
  box('covert:marble', x, 9.6, 2.8, 3, 3, 3, {pitch: -16})
  bone('shin_' + side(s), x, 8.6, 3.2, 'leg_' + side(s))
  box('peacock_shin', x, 5, 2.4, 1, 8, 2, {pitch: 12})
  bone('foot_' + side(s), x, 1.2, 1.6, 'shin_' + side(s))
  box('peacock_beak', x, .5, -.6, 1, 1, 5)
  for (const turn of [-32, 32]) box('peacock_beak', x, .7, -.4, 1, 1, 4, {yaw: turn, pitch: -3, pivot: [x, .7, 1.4]})
  box('peacock_beak', x, .8, 3, 1, 1, 2, {pitch: 6})
 }
}

// Move the train between the folded tent and the open wheel. For every feather `pose` tells how
// far it is raised and opened (`slide` moves its root), and adds degrees of `fan`, `roof` and `droop` of its own.
function plumes(p, pose) {
 for (const i of train) {
  const {raise = 0, open = 0, slide = open, ...add} = pose(i), rest = folded(i), from = hinge(i), to = spot(i)
  const goal = lay({
   droop: rest.droop * (1 - raise) + (add.droop ?? 0), fan: mix(rest.fan, i * 20, open) + (add.fan ?? 0),
   roof: rest.roof * (1 - open) + (add.roof ?? 0)
  })
  p.turn(feather(i), ...angles(v => goal(lift(rest)(v))))
  p.move(feather(i), ...to.map((v, k) => (v - from[k]) * slide))
 }
}
const stand = (p, ahead = 0) => { for (const s of sides) plant(p, leg(s), {knee: -1, z: ahead}) }
// Bend the neck and keep the head level, whatever the S does.
function neck(p, a, b, c, head = 0) {
 p.turn('neck_0', a)
 p.turn('neck_1', b)
 p.turn('neck_2', c)
 p.turn('head', head - a - b - c)
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(4.5, .62)},
  {key: 'display', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  // Birds look in quick jumps and hold still between them.
  const look = stops(u, [[.12, 0], [.16, 26], [.36, 26], [.4, -18], [.6, -18], [.65, 0]])
  const tip = stops(u, [[.38, 0], [.42, 10], [.58, 10], [.63, 0]]), air = breath(u)
  p.move('heart', .3 * wave(u, .1), -.5 * air)
  p.turn('heart', 1.2 * wave(u, .15), 0, 1.2 * wave(u, .1))
  neck(p, -2 * wave(u, .1), 3 * wave(u, .16), -2 * wave(u, .2), wave(u, .3))
  p.turn('neck_1', 0, look * .3)
  p.turn('head', 0, look * .7, tip)
  p.turn('crest', 14 * accent(u, .4, .03, .12) - 10 * accent(u, .68, .03, .14))
  blink(p, ['eye_right', 'eye_left'], u, [.14, .76])
  p.turn('fan', 2 * wave(u, .3), 2.4 * wave(u, .35))
  plumes(p, i => ({droop: 1.2 * wave(u, .4 + abs(i) * .05), fan: sign(i) * 1.6 * breath(u + .85 - abs(i) * .04), roof: sign(i) * 2 * wave(u, .3)}))
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (1.5 * air + 9 * accent(u, .8, .05, .14)))
   p.turn('tip_' + side(s), -8 * accent(u, .82, .05, .14))
  }
  stand(p)
 },
 walk(p, u) {
  // The head waits while the body catches up, then darts ahead with every step.
  const half = (u * 2 + .1) % 1, dart = stops(half, [[0, -1], [.24, 1.1], [.34, 1], [1, -1]])
  p.move('heart', .7 * wave(u, .05), .5 * wave(u, .1, 2) - .6)
  p.turn('heart', 1.5 * wave(u, .2, 2), 3 * wave(u, .25), 3.4 * wave(u, .05))
  neck(p, -13 * dart, -5 * dart, 4 * dart, 0)
  p.turn('neck_0', 0, -2 * wave(u, .25), -2 * wave(u, .05))
  p.turn('crest', 9 * stops(half, [[0, 1], [.2, -1], [.5, .3], [1, 1]]))
  p.turn('fan', 1.6 * wave(u, .4, 2), 5 * wave(u, .45), 2 * wave(u, .4))
  plumes(p, i => ({droop: .8 * wave(u, .5 + abs(i) * .03, 2) - 1.5, fan: 2.4 * wave(u, .55 + abs(i) * .03)}))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (2 + 2 * wave(u, .1, 2)))
  pace(p, u, sides.map(s => ({bones: leg(s), delay: s > 0 ? 0 : .5, knee: -1, x: -s * .8})), {duty: .62, reach: 4.5, raise: 3.4, roll: 9})
 },
 display(p, u) {
  const crouch = stops(u, [[0, 0], [.09, 1], [.22, -.5], [.3, 0], [.78, 0], [.86, .6], [1, 0]])
  const raise = ramp(u, .09, .27) * (1 - ramp(u, .82, .96)) + .06 * wobble(u, .26, 5, 14)
  // The wings lift out of the way before the train passes them, up and down again.
  const clear = ramp(u, .06, .18) * (1 - ramp(u, .9, 1))
  const shimmer = ramp(u, .4, .46) * (1 - ramp(u, .7, .78)), turn = stops(u, [[.34, 0], [.46, 16], [.54, 16], [.68, -16], [.74, -16], [.84, 0]])
  const open = i => ramp(u, .14 + abs(i) * .01, .29 + abs(i) * .01) * (1 - ramp(u, .84 - abs(i) * .008, .96 - abs(i) * .008)) + .1 * wobble(u, .28 + abs(i) * .012, 4.5, 12)
  p.move('heart', 0, -1.6 * crouch, 0)
  p.turn('heart', -5 * crouch + 5 * raise, turn)
  neck(p, 9 * raise - 5 * crouch, 12 * raise, -14 * raise, -3 * raise + 5 * crouch)
  p.turn('head', 0, turn * .5)
  p.turn('crest', -10 * raise + 12 * wobble(u, .26, 4, 8))
  p.turn('fan', -80 * raise)
  p.move('fan', 0, .8 * raise, 2.6 * raise)
  p.turn('saddle', -droop * raise)
  plumes(p, i => {
   const ripple = shimmer * wave(u, i * .09, 7)
   return {raise, open: open(i), droop: 2.4 * ripple, fan: 1.6 * ripple}
  })
  for (const s of sides) {
   p.turn('wing_' + side(s), 10 * raise, 0, s * (22 * clear + 2 * shimmer * wave(u, .1, 7)))
   p.turn('tip_' + side(s), 14 * raise)
  }
  stand(p)
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7), late = accent(u, .4, .3, .55)
  p.move('heart', 0, -.8 * k, 1.4 * k)
  p.turn('heart', 7 * k, 0, 4 * k)
  neck(p, 12 * k, 14 * k, -22 * k, 14 * k)
  p.turn('head', 0, 14 * k)
  p.turn('crest', 24 * late)
  p.turn('fan', -16 * late, 6 * late)
  plumes(p, i => ({open: .22 * late, droop: -4 * late}))
  for (const s of sides) {
   p.turn('wing_' + side(s), -8 * k, 0, s * 34 * k)
   p.turn('tip_' + side(s), -14 * late)
  }
  stand(p)
 },
 death(p, u) {
  // It staggers, sits down on folded legs, and lets the train slide open around it.
  const reel = stops(u, [[0, 0], [.09, 1], [.2, -.7], [.3, 0]]), sit = .35 * ramp(u, .12, .24) + .65 * drop(u, .24, .42)
  const land = accent(u, .46, .04, .1), sink = ramp(u, .34, .66), rest = ramp(u, .5, .74)
  p.move('heart', 1.6 * reel, -8.7 * sit + .8 * land, 1.2 * sit)
  p.turn('heart', 6 * reel * reel - 3 * sit, 4 * reel, 8 * reel + 4 * rest)
  neck(p, 14 * ramp(u, 0, .16) - 104 * sink, 8 * ramp(u, .05, .2) - 40 * sink, 4 * sink, 10 * rest)
  p.turn('head', 0, 10 * reel + 12 * rest, 10 * rest)
  p.turn('head', 5 * accent(u, .7, .03, .1))
  p.turn('crest', -34 * ramp(u, .6, .76))
  p.turn('fan', -18 * reel * reel, 3 * reel, -4 * rest)
  plumes(p, i => ({open: .46 * ramp(u, .3 + abs(i) * .02, .6 + abs(i) * .02), slide: .2 * sit, droop: -17 * sit}))
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (22 * accent(u, .1, .08, .2) + 22 * ramp(u, .4, .62)))
   p.turn('tip_' + side(s), -10 * ramp(u, .4, .6))
   plant(p, leg(s), {knee: -1, x: s * .8 * sit, z: -1.9 * sit})
  }
 }
}
