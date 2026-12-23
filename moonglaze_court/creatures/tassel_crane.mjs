import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, stops, accent, wobble, drop, hold, stride, strideLength, hit, death} from '../curves.mjs'
import {plant, hang, blink} from '../limbs.mjs'

export const id = 'tassel_crane'

const {sin, cos, PI} = Math, rad = v => v * PI / 180
// The body leans nose up. `at` turns a height and depth along its own axis into the world.
const lean = 18, at = (y, z) => [30.5 + y * cos(rad(lean)) - z * sin(rad(lean)), 2 + z * cos(rad(lean)) + y * sin(rad(lean))]
const primaries = [0, 1, 2, 3]

export function model(creature) {
 const {bone, box, petal, ring, use} = creature(id, {
  story: 'A crane keeps the hours of the court. Two glass tassels hang from its crown and ring when it bows to the moon.',
  role: 'Creature', health: 24, collision: {width: 1, height: 3.2}, yaw: .86, pitch: .2
 })
 const slab = (paint, x, y, z, w, h, d, {pitch = 0, ...rest} = {}) => {
  const [Y, Z] = at(y, z)
  box(paint, x, Y, Z, w, h, d, {pitch: lean + pitch, ...rest})
 }
 // A slab rolled about the body's own long axis: the round facets of breast and wing.
 const facet = (paint, x, y, z, w, h, d, {pitch = 0, roll}) => {
  const [Y, Z] = at(y, z), a = rad(lean + pitch), b = rad(roll), deg = v => v * 180 / PI
  box(paint, x, Y, Z, w, h, d, {
   pitch: deg(Math.atan2(sin(a) * cos(b), cos(a))), yaw: -deg(Math.asin(sin(a) * sin(b))), roll: deg(Math.atan2(cos(a) * sin(b), cos(b)))
  })
 }
 // A long feather in jointed pieces, each [length, width, height, pitch, paint], from a root backwards.
 const feather = ([x, y, z], yaw, pieces) => {
  for (const [length, w, h, pitch, paint] of pieces) {
   const step = l => [l * cos(rad(pitch)) * sin(rad(yaw)), -l * sin(rad(pitch)), l * cos(rad(pitch)) * cos(rad(yaw))]
   const mid = step(length / 2), end = step(length - .8)
   box(paint, x + mid[0], y + mid[1], z + mid[2], w, h, length, {pitch, yaw})
   ;[x, y, z] = [x + end[0], y + end[1], z + end[2]]
  }
  return [x, y, z]
 }

 // Body: a teardrop from the deep chest to the narrow rump.
 bone('heart', 0, 28, 3, null)
 slab('covert:marble', 0, 0, 0, 10, 8, 11)
 slab('coat', 0, 5.6, -1, 7, 3, 13)
 slab('coat', 0, -5.2, -.6, 5, 3, 10)
 slab('covert:marble', 0, 1, 7.5, 9, 9, 7, {pitch: 6})
 slab('coat', 0, 1.8, 12.4, 7, 6, 5, {pitch: 10})
 // The breast is a barrel: a prow, two cheeks turned aside, and facets that roll under to the keel.
 slab('covert:marble', 0, 1.2, -8, 6, 8, 7, {pitch: 5})
 slab('covert:marble', 0, 3.6, -9.6, 6, 5, 6, {pitch: 14})
 slab('covert:marble', 0, -2.4, -5.4, 6, 5, 8, {pitch: 32})
 for (const s of sides) {
  slab('covert:marble', s * 2.9, 1.4, -6.5, 4, 7, 6, {pitch: 5, yaw: s * -38})
  slab('covert:marble', s * 2.7, -1.6, -4.6, 4, 5, 7, {pitch: 26, yaw: s * -26})
  facet('covert:marble', s * 2.5, -2.6, .2, 3, 5, 11, {roll: s * 43})
  facet('coat', s * 4.6, 3.8, -.6, 3, 3, 9, {pitch: 3, roll: s * 38})
 }
 // The short white tail under the plumes.
 slab('quill:marble:marble:0', 0, 1.4, 17.5, 6, 2, 8, {pitch: 14})
 for (const s of sides) slab('quill:marble:cobalt:20', s * 2.6, .4, 17, 3, 1, 9, {pitch: 20, yaw: s * 10})

 // Bustle: long glazed plumes arch over the rump and droop, the mark of a crane.
 const [by, bz] = at(5.4, 5), falls = []
 bone('bustle', 0, by, bz)
 slab('collar', 0, 5.6, 5.4, 6, 3, 3, {pitch: 8})
 for (const [x, yaw, a, b, w] of [[0, 0, 8, 7, 4], [-2.2, -13, 7, 6, 3], [2.2, 13, 7, 6, 3], [-3.6, -25, 6, 5, 3], [3.6, 25, 6, 5, 3]]) {
  const end = feather([x, by + 1.2 - Math.abs(x) * .3, bz + .5], yaw, [[a, w, 2, -2 + Math.abs(x) * 3, 'quill:cobalt:cobalt'], [b, w, 2, 26 + Math.abs(x) * 3, 'quill:cobalt:petal:30']])
  falls.push([end, yaw, x])
 }
 bone('fall', 0, by - 2, bz + 13, 'bustle')
 for (const [end, yaw, x] of falls) {
  const c = x === 0
  feather(end, yaw, [[c ? 8 : 7, c ? 4 : 3, 1, 54 + Math.abs(x) * 2, 'quill:cobalt:petal:25'], [c ? 6 : 5, 2, 1, 74, 'crane_tip'], [3, 1, 1, 44, 'crane_tip:1']])
 }

 // Wings fold in two along the flank: the arm hangs from the shoulder, and the hand turns up
 // over it with long flight feathers whose dark tips reach the rump.
 for (const s of sides) {
  const name = side(s), [wy, wz] = at(5, -4), [hy, hz] = at(-4.8, -3)
  bone('wing_' + name, s * 6, wy, wz)
  slab('covert:marble:petal', s * 6.3, .4, -4.4, 2, 8, 5, {pitch: 4, yaw: s * 27})
  slab('covert:marble:cobalt', s * 6.4, .4, .9, 2, 9, 9, {pitch: 4})
  slab('quill:marble:cobalt:35', s * 6.3, 1.6, 8.6, 2, 7, 9, {pitch: 6})
  slab('quill:marble:cobalt:55', s * 6, 2.4, 14.4, 1, 5, 7, {pitch: 10})
  bone('hand_' + name, s * 7.9, hy, hz, 'wing_' + name)
  slab('covert:marble:cobalt', s * 7.8, -1, -.4, 1, 8, 5, {pitch: 4})
  for (const i of primaries) {
   // The flight feathers lie in a curve over the flank, so the closed wing reads round.
   const y = -3.7 + i * 2.2, [fy, fz] = at(y, -2)
   bone('primary_' + name + '_' + i, s * 8, fy, fz, 'hand_' + name)
   facet('quill:marble:cobalt:' + (i < 2 ? 45 : 60), s * [7.8, 8.3, 8.4, 8][i], y, 6.8 + i * .7, 1, 3, i < 2 ? 18 : 19, {pitch: 3 + i, roll: s * [-9, -2, 5, 13][i]})
  }
 }

 // Neck: four slim lengths in an S, white down the nape and glazed down the throat.
 let [y, z] = at(3, -11)
 const links = [['neck', 8, -50, 5], ['throat', 8, -12, 4], ['nape', 7.5, 24, 4], ['crook', 5, -14, 3]]
 links.forEach(([name, length, pitch, thick], i) => {
  const up = [length * cos(rad(pitch)), length * sin(rad(pitch))], from = [0, 25, 55, 80][i], to = [25, 55, 80, 100][i]
  bone(name, 0, y, z, i ? links[i - 1][0] : 'heart')
  if (i === 1 || i === 2) box('crane_neck:' + (from - 8) + ':' + (from + 4), 0, y, z, thick, 4, thick, {pitch: (pitch + links[i - 1][2]) / 2})
  box(`crane_neck:${from}:${to}`, 0, y + up[0] / 2, z + up[1] / 2, i === 2 ? 3 : thick, Math.ceil(length + 1), thick, {pitch})
  if (!i) {
   // A gilt collar with a moon drop rides at the root of the neck.
   box('covert:marble', 0, y + .6, z - .4, 6, 5, 7, {pitch: -40})
   box('collar', 0, y + 2.6, z - 3, 7, 2, 7, {pitch})
   box('brass', 0, y - 1.4, z - 5.6, 3, 2, 1, {pitch: -20})
   box('pearl', 0, y - 2.6, z - 5.6, 1, 2, 1, {pitch: -8})
  }
  ;[y, z] = [y + up[0], z + up[1]]
 })

 const hy = y - .4, hz = z
 bone('head', 0, hy, hz, 'crook')
 box('crane_head', 0, hy + 1.6, hz - 1.4, 5, 5, 6)
 box('coat', 0, hy + 1.8, hz + 2, 4, 4, 2)
 box('crane_lore', 0, hy + 1.2, hz - 5, 4, 4, 2)
 // The bill is one straight dagger: ridge and jaw step in towards a point on the same line.
 box('crane_bill', 0, hy + 1.8, hz - 9, 2, 2, 7, {pitch: -3})
 box('crane_bill:1', 0, hy + 1.65, hz - 14.2, 2, 1, 6, {pitch: -4})
 box('crane_bill:2', 0, hy + 1.2, hz - 18.4, 1, 1, 5, {pitch: -1})
 bone('jaw', 0, hy + .8, hz - 5.6, 'head')
 box('crane_bill:3', 0, hy + .4, hz - 8.8, 2, 1, 7, {pitch: 3})
 box('crane_bill:3', 0, hy + .8, hz - 14, 1, 1, 6, {pitch: 2})
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.4, hy + 2.6, hz - 2.4, 'head')
  box('crane_eye', s * 2.4, hy + 2.6, hz - 2.4, 1, 2, 3)
 }
 // Diadem: a gilt circlet with a small lotus in a cup and two arms for the tassels.
 bone('diadem', 0, hy + 4, hz - 1, 'head')
 box('brass', 0, hy + 4.4, hz - 1.2, 6, 1, 7)
 box('cloison', 0, hy + 5.2, hz - 1.2, 4, 1, 5)
 box('brass', 0, hy + 5.2, hz - 4.6, 2, 3, 1, {pitch: 8})
 box('pearl', 0, hy + 5.2, hz - 5, 1, 1, 1, {roll: 45})
 box('glaze', 0, hy + 6.2, hz - .8, 3, 1, 3)
 ring(0, hy + 6.2, hz - .8, 1.6, 6, 0, 60, 3, 4, 0)
 ring(0, hy + 6.4, hz - .8, .8, 4, 45, 24, 2, 4, 3)
 box('pearl', 0, hy + 8.2, hz - .8, 1, 4, 1, {yaw: 45})
 for (const s of sides) {
  box('brass', s * 4, hy + 5, hz + .4, 3, 1, 1, {roll: s * -22})
  box('brass', s * 5.6, hy + 5.2, hz + .4, 1, 2, 1)
 }
 for (const s of sides) {
  const x = s * 5.6, y = hy + 4.4, z = hz + .4
  bone('tassel_' + side(s), x, y, z, 'diadem')
  box('brass', x, y - 1, z, 1, 3, 1)
  box('glaze', x, y - 3, z, 3, 2, 3)
  box('lamp', x, y - 6, z, 2, 4, 2)
  box('brass', x, y - 8.4, z, 1, 1, 1)
  box('crane_tip', x, y - 9.6, z, 1, 2, 1, {yaw: 45})
 }

 // Legs: a feathered drumstick, a thin shank that bends back at the hock, and long toes.
 for (const s of sides) {
  const x = s * 3.3, name = side(s)
  bone('leg_' + name, x, 26.5, 3.5)
  box('covert:marble', x, 23, 4.2, 5, 7, 6, {pitch: -11})
  box('crane_garter', x, 18.6, 5.1, 4, 3, 4, {pitch: -11})
  box('crane_shank', x, 15.6, 5.7, 2, 4, 2, {pitch: -11})
  bone('shin_' + name, x, 14, 6, 'leg_' + name)
  box('glaze', x, 14, 6, 3, 2, 3, {pitch: 6})
  box('crane_shank', x, 8, 4.8, 2, 11, 2, {pitch: 11})
  box('collar', x, 4.5, 4.1, 3, 3, 3, {pitch: 11})
  bone('foot_' + name, x, 2, 3.6, 'shin_' + name)
  box('crane_shank', x, 1.6, 3.4, 2, 2, 2)
  box('crane_toe', x, .5, -.4, 1, 1, 7)
  box('crane_toe', x, .6, 6, 1, 1, 4)
  for (const [part, turn] of [['out', -s * 27], ['in', s * 23]]) {
   bone('toe_' + part + '_' + name, x, .5, 3, 'foot_' + name)
   box('crane_toe', x, .5, .2, 1, 1, 6, {yaw: turn, pivot: [x, .5, 3]})
  }
 }
}

export const paints = ({ramps, styles, drawing, hash, clamp, flow, stone, glaze, gilt}) => {
 const feathers = f => styles.covert(f)
 return {
  // Glaze runs down the throat and leaves the nape white. It narrows to a point at the breast.
  crane_neck(f, from, to) {
   const {x, y, W, H, side} = f
   const up = (Number(to) - (y + .5) / H * (to - from)) / 100
   const ahead = side === 1 ? 0 : side === 3 ? 1 : (side === 2 ? x + .5 : W - x - .5) / W
   const reach = side === 1 ? 1 : -.12 + up * .84 + (hash(x, y >> 1, side) - .5) * .16
   const middle = Math.abs(x + .5 - W / 2) / (W / 2)
   const glazed = side === 1 ? middle < .35 + up * 1.4 + (hash(x, y >> 1, 4) - .5) * .3 : side < 4 && ahead < reach
   if (side === 4) return y > H * .4 ? ramps.cobalt[hash(x, y) > .5 ? 3 : 2] : ramps.marble[hash(x, y) > .5 ? 6 : 5]
   if (side > 3 || !glazed) return side === 3 && up > .9 ? styles.coat(f, 'marble', 0) : styles.covert(f)
   const n = hash(x, y >> 1, side + 3)
   return ramps.cobalt[clamp((side === 1 ? 2.4 : 2.1) + (y % 4 === 3 ? -1 : 0) + (n > .74 ? 1.6 : n < .22 ? -1 : 0), 5)]
  },
  crane_head: drawing({base: 'coat', faces: {
   sides: `
    tu7766
    cd7766
    bakkb6
    cdbbc5
    bcbab4`,
   front: `
    7uvu7
    cdtdc
    dcdcd
    cbcbc
    bcbcb`,
   top: `
    67776
    76776
    7tut7
    tuvut
    uvuvu
    tuvut`
  }}),
  crane_lore: drawing({base: 'glaze', faces: {
   sides: `
    tu
    cd
    bc
    ab`,
   front: `
    tuut
    cddc
    bccb
    abba`,
   top: `
    tuut
    uvvu`
  }}),
  crane_eye: drawing({base: 'maw', faces: {
   sides: `
    kLk
    nIJ`,
   top: `
    b
    c
    b`
  }}),
  // Porcelain bill: a bright ridge, a dark line where it closes and a glazed point.
  crane_bill(f, part = 0) {
   const {x, y, W, H, side} = f, [along, across] = flow(f), length = side === 0 || side === 2 ? W : H
   const far = side === 1 ? 0 : side === 3 ? 1 : along / length, n = hash(along >> 1, across, side)
   if (Number(part) === 2 && far < .5) return ramps.petal[clamp(4.6 + far * 4 + (side === 4 ? .8 : 0), 7)]
   if (Number(part) === 0 && far > .7) return ramps.gold[clamp(3.4 + (side === 4 ? 1 : 0) + (n > .6 ? 1 : 0), 5)]
   if (Number(part) === 3) return ramps.marble[clamp((side === 5 ? 3 : 4) + (n > .6 ? 1 : 0), 7)]
   if (side < 4 && y === H - 1 && H > 1) return ramps.marble[n > .5 ? 3 : 4]
   return ramps.marble[clamp((side === 4 ? 6.6 : 5.6) + (n > .7 ? 1 : n < .2 ? -1 : 0), 7)]
  },
  // Scutes on the shank: pale plates with a glazed joint between them.
  crane_shank(f) {
   const {x, y, W, H, side} = f, n = hash(x, y, side), front = side === 1 || side === 2 && x === 0 || side === 0 && x === W - 1
   if (side > 3) return ramps.cobalt[n > .5 ? 3 : 2]
   if (front && y % 3 === 2) return ramps.cobalt[n > .5 ? 4 : 3]
   return ramps.marble[clamp((front ? y % 3 ? 5 : 7 : 5) - (side === 3 ? 1 : 0) + (n > .7 ? 1 : n < .2 ? -1 : 0), 7)]
  },
  crane_toe(f) {
   const {side, W, H} = f, [along] = flow(f), length = side === 0 || side === 2 ? W : H
   if (side === 1) return ramps.cobalt[1]
   if (side === 3) return ramps.marble[4]
   if (along < 2) return ramps.cobalt[along ? 3 : 2]
   return along % 2 ? ramps.marble[side === 4 ? 6 : 4] : ramps.marble[side === 4 ? 7 : 5]
  },
  // Drooping plume ends that pale towards the point.
  crane_tip(f, end = 0) {
   const [along, across] = flow(f), length = f.side === 0 || f.side === 2 ? f.W : f.H
   const far = f.side === 1 ? 0 : f.side === 3 ? 1 : along / Math.max(1, length - 1)
   return ramps.petal[clamp(2 + Number(end) * 2 + far * 2.4 - (across % 3 === 2 ? 1 : 0) + (hash(along, across, f.side) > .75 ? 1 : 0), 7)]
  },
  // The lower rim of the folded wing.
  crane_edge(f) {
   const [along] = flow(f)
   if (along % 4 === 3) return ramps.cobalt[1]
   return ramps.cobalt[clamp((f.side === 4 ? 4 : 3) + (along % 4 === 0 ? 1 : 0) - (hash(along, f.x, f.y) > .7 ? 1 : 0), 5)]
  },
  // Feathers that end in glazed points above the bare shank.
  crane_garter(f) {
   const {x, y, H, side} = f
   if (side > 3) return glaze(f)
   return y === 0 ? stone(f, 1) : y === 1 && x % 2 === 0 ? ramps.marble[5] : ramps.cobalt[clamp(3 - y + (hash(x, y, side) > .5 ? 1 : 0) + 1, 4)]
  }
 }
}

const legs = [1, -1].map(s => ({side: side(s), s, bones: ['leg_', 'shin_', 'foot_'].map(part => part + side(s)), knee: -1, delay: s > 0 ? 0 : .5}))
const each = act => sides.forEach(s => act(side(s), s))
const neckBones = ['neck', 'throat', 'nape', 'crook', 'head']
const curve = (p, angles, k = 1) => neckBones.forEach((name, i) => p.turn(name, angles[i] * k))
const mix = (u, list) => neckBones.map((_, i) => stops(u, list.map(([t, pose]) => [t, pose[i]])))
const stand = (p, options = {}) => legs.forEach(({bones, side: name}) => plant(p, bones, {knee: -1, ...options[name]}))
// A roll about the body's own leaning axis, so the hand turns along the rim of the arm.
function hinge(turn) {
 const [sl, cl, st, ct] = [sin(rad(lean)), cos(rad(lean)), sin(rad(turn)), cos(rad(turn))]
 return [Math.atan2(sl * cl * (ct - 1), sl * sl * ct + cl * cl), -Math.asin(sl * st), Math.atan2(cl * st, ct)].map(v => v * 180 / PI)
}
// Open one wing: 0 folded, 1 flat and fully fanned. The arm lifts first, then the hand unrolls.
function spread(p, name, s, open, raise = 0, sweep = 0) {
 const arm = ramp(open, 0, .85), hand = Math.max(0, open - .06) / .94, fan = ramp(open, .3, 1)
 p.turn('wing_' + name, 0, s * sweep, s * (84 * arm + raise * arm))
 p.turn('hand_' + name, ...hinge(-s * 178 * hand))
 for (const i of primaries) p.turn(`primary_${name}_${i}`, -(8 + i * 18) * fan)
}
// Move the head by z and y units and keep it level, by bending the two halves of the neck.
function glide(p, z, y = 0, nod = 0) {
 const find = name => p.bones.find(b => b.name === name).pivot
 const [a, b, c] = [find('neck'), find('nape'), find('head')]
 const [l1, l2] = [[b[1] - a[1], b[2] - a[2]], [c[1] - b[1], c[2] - b[2]]]
 const place = ([h, d], t) => [h * cos(rad(t)) - d * sin(rad(t)), d * cos(rad(t)) + h * sin(rad(t))]
 let t1 = 0, t2 = 0
 const miss = (i, j) => {
  const [m, n] = [place(l1, i), place(l2, i + j)]
  return [m[0] + n[0] - l1[0] - l2[0] - y, m[1] + n[1] - l1[1] - l2[1] - z]
 }
 for (let i = 0; i < 6; i++) {
  const e = miss(t1, t2), ea = miss(t1 + .1, t2), eb = miss(t1, t2 + .1)
  const [j11, j21, j12, j22] = [(ea[0] - e[0]) / .1, (ea[1] - e[1]) / .1, (eb[0] - e[0]) / .1, (eb[1] - e[1]) / .1]
  const det = j11 * j22 - j12 * j21
  if (Math.abs(det) < 1e-6) break
  t1 -= (e[0] * j22 - e[1] * j12) / det
  t2 -= (e[1] * j11 - e[0] * j21) / det
 }
 p.turn('neck', t1)
 p.turn('nape', t2)
 p.turn('head', nod - t1 - t2)
}

// A wading step: the foot peels off, folds up high under the belly with the toes hanging shut,
// then reaches out level and settles.
function wade(p, u) {
 for (const {bones, side: name, s, delay} of legs) {
  const {fore, up, swing} = stride(u, delay, duty), t = (u + delay) % 1, shut = stops(swing, [[0, 0], [.3, 1], [.66, 1], [.96, 0]])
  const toe = up || swing ? stops(swing, [[0, -26], [.32, -52], [.46, -48], [.97, 4], [1, 4]]) : stops(t / duty, [[0, 4], [.12, 0], [.62, 0], [1, -26]])
  plant(p, bones, {knee: -1, z: -reach * fore, y: 8.4 * stops(swing, [[0, 0], [.42, 1], [1, 0]]), toe})
  p.turn('toe_out_' + name, 0, s * 24 * shut)
  p.turn('toe_in_' + name, 0, -s * 20 * shut)
 }
}

const reach = 8.3, duty = .6
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4.2, loop: true}, {key: 'walk', length: 1.4, loop: true, stride: strideLength(reach, duty)},
  {key: 'bow', length: 3.4, gesture: true}, hit(), death(2.6)
 ],
 idle(p, u) {
  // Breathe, glance aside, then fold one leg up for a while and set it down again.
  const air = breath(2 * u), look = stops(u, [[.04, 0], [.11, 1], [.27, 1], [.35, 0]]), tuck = stops(u, [[.42, 0], [.56, 1], [.78, 1], [.93, 0]])
  const shift = stops(u, [[.36, 0], [.46, 1], [.86, 1], [.97, 0]])
  p.move('heart', 2.1 * shift, -.5 + .25 * air, 0)
  p.turn('heart', .8 * air, 0, 2 * shift)
  glide(p, .4 * air - 1.2 * tuck, -.2 * air - .8 * tuck)
  p.turn('throat', 0, 14 * look, 0)
  p.turn('head', -5 * look + 3 * tuck, 24 * look - 12 * hold(u, .56, .62, .72, .78), 9 * look - 2 * shift)
  p.turn('bustle', 1.5 * wave(2 * u, .12), 0, -1.5 * shift)
  p.turn('fall', 2.5 * wave(2 * u, .22), 0, 1.5 * wave(u, .1))
  each((name, s) => {
   p.turn('wing_' + name, 0, 0, s * (1 + 1.6 * air))
   const late = u - .035
   hang(p, 'tassel_' + name, 3 * wave(u, .1, 2) + 9 * wobble(late, .1, 6, 9), s * 1.5 + 12 * wobble(late, .04, 7, 8) - 9 * wobble(late, .3, 7, 8))
  })
  blink(p, ['eye_right', 'eye_left'], u, [.09, .5, .8], .022)
  stand(p, {right: {y: 11 * tuck, z: 1.5 * tuck, x: 1.2 * tuck, toe: -52 * tuck}})
  p.turn('toe_out_right', 0, -20 * tuck)
  p.turn('toe_in_right', 0, 17 * tuck)
 },
 walk(p, u) {
  // High slow steps under a level body. The head waits over the ground, then thrusts ahead.
  p.move('heart', 1.3 * wave(u, .05), -1.6 + .4 * Math.cos(4 * PI * (u - .3)), 0)
  p.turn('heart', -1 + .8 * wave(u, .1, 2), 0, 1.6 * wave(u, .05))
  glide(p, -.6 - 3.6 * stride(2 * u, .25, .56).fore, -1.2 - .4 * Math.cos(4 * PI * (u - .3)), 1)
  p.turn('neck', 0, 0, -1.6 * wave(u, .05))
  p.turn('bustle', 2 * wave(u, .18, 2), 0, -1.6 * wave(u, .15))
  p.turn('fall', 4 * wave(u, .3, 2), 0, -2.5 * wave(u, .25))
  each((name, s) => {
   p.turn('wing_' + name, 0, 0, s * (2 + 1.4 * wave(u, .2, 2)))
   hang(p, 'tassel_' + name, 13 * wave(u, .32 + (s > 0 ? .03 : 0), 2), 5 * wave(u, .2))
  })
  wade(p, u)
 },
 bow(p, u) {
  // The crane dance: crouch, open, sweep the bill to the floor, rise and call to the moon, fold.
  const open = stops(u, [[.05, 0], [.24, .92], [.42, .8], [.56, 1], [.7, .95], [.94, 0]])
  const crouch = stops(u, [[0, 0], [.08, 1.6], [.16, .8], [.32, 5], [.42, 5], [.55, -.2], [.72, -.2], [.84, 1.2], [1, 0]])
  const pitch = stops(u, [[.02, 0], [.09, 4], [.32, -22], [.42, -22], [.55, 13], [.72, 13], [.9, 0]])
  p.move('heart', 0, -.5 - crouch, stops(u, [[.08, 0], [.32, 2.5], [.42, 2.5], [.55, 0]]))
  p.turn('heart', pitch)
  const still = [0, 0, 0, 0, 0]
  curve(p, mix(u, [[0, still], [.09, [12, 8, -4, -6, -8]], [.32, [-8, -62, -57, 26, 70]], [.42, [-8, -64, -58, 26, 72]], [.55, [36, -12, -38, 16, 48]], [.72, [36, -12, -38, 16, 48]], [.94, still]]))
  p.turn('jaw', -15 * hold(u, .54, .59, .68, .72))
  p.turn('bustle', stops(u, [[.05, 0], [.32, -10], [.42, -10], [.6, 9], [.74, 5], [.95, 0]]))
  p.turn('fall', stops(u, [[.1, 0], [.36, -8], [.46, -8], [.63, 12], [.78, 4], [1, 0]]))
  each((name, s) => {
   const beat = stops(u, [[.1, 0], [.26, 22], [.4, -14], [.56, 34], [.72, 24], [.86, 0]])
   spread(p, name, s, open, beat, 0)
   hang(p, 'tassel_' + name, 22 * wobble(u, .1, 4, 5) - 34 * wobble(u, .42, 4.5, 6), s * 6 * wobble(u, .55, 5, 6))
  })
  stand(p)
 },
 hit(p, u) {
  // Knocked back from the front right: the neck whips, the wings flick, then it gathers itself.
  const k = accent(u, .2, .2, .8), late = accent(u, .32, .3, .68)
  p.move('heart', .8 * k, -.5 - .8 * k, 2 * k)
  p.turn('heart', 7 * k, -5 * k, -4 * k)
  curve(p, [14, 6, 10, -8, -16], k)
  p.turn('head', 0, -14 * k, 8 * k)
  p.turn('jaw', -16 * k)
  p.turn('bustle', -7 * late)
  p.turn('fall', -9 * late)
  each((name, s) => {
   p.turn('wing_' + name, 0, 0, s * (s < 0 ? 34 : 22) * k)
   hang(p, 'tassel_' + name, 26 * late, 8 * late)
  })
  stand(p)
 },
 death(p, u) {
  // The right leg gives way, it sinks onto its breast, a wing slides open and the neck lies down.
  const slip = ramp(u, .06, .2), sink = drop(u, .18, .46), rest = ramp(u, .5, .82)
  const bump = accent(u, .5, .04, .1)
  p.move('heart', stops(u, [[.05, 0], [.2, -2.4], [.46, -1]]), -.5 - 3 * slip - 18.6 * sink + .8 * bump, 1.5 * sink)
  p.turn('heart', stops(u, [[.02, 0], [.1, 5], [.24, 2], [.46, -13]]), 0, stops(u, [[.05, 0], [.2, 9], [.46, 5], [.7, 3]]))
  const still = [0, 0, 0, 0, 0]
  curve(p, mix(u, [[0, still], [.1, [10, 6, 8, -6, -14]], [.24, [-4, -4, 4, 4, 4]], [.46, [14, 8, -6, -6, -4]], [.84, [-34, -62, -8, 26, 82]], [1, [-34, -62, -8, 26, 82]]]))
  p.turn('neck', 0, 14 * rest)
  p.turn('throat', 0, 16 * rest)
  p.turn('nape', 0, -14 * rest)
  p.turn('jaw', -9 * hold(u, .06, .12, .3, .42))
  p.turn('bustle', stops(u, [[.18, 0], [.44, -12], [.6, 6], [.78, 4]]))
  p.turn('fall', stops(u, [[.18, 0], [.46, -14], [.64, -18], [.8, -20]]))
  const flick = hold(u, .06, .16, .24, .42)
  spread(p, 'right', -1, Math.max(.3 * flick, .8 * ramp(u, .46, .76)), -4)
  spread(p, 'left', 1, .28 * flick)
  const lie = ramp(u, .6, .84)
  each((name, s) => hang(p, 'tassel_' + name, 20 * wobble(u, .08, 5, 5) + 82 * lie, s * 8 * lie))
  stand(p, {right: {z: 2.2 * slip, x: -2 * slip - 1.4 * sink}, left: {z: 2.2 * sink, x: sink}})
  p.land(ramp(u, .86, 1))
 }
}
