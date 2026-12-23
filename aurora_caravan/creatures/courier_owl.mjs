import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, hold, drop, hit, death} from '../moves.mjs'
import {tone, noise, cluster, border, styles} from '../paint.mjs'

const {abs, floor} = Math, quills = [84, 66, 48, 31, 15]

export function model(creature) {
 const {bone, box} = creature('courier_owl', {
  story: 'A snowy owl flies ahead of the caravan and reads the weather through two polished lenses.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 2.3}, yaw: .4, pitch: .12, floats: true, paints
 })
 // An egg that is widest at the belly.
 bone('heart', 0, 15, 0, 'root')
 box('owldown:5b1', 0, 12.8, 0, 17, 8, 11)
 box('owldown:5b2', 0, 12.8, .3, 11, 8, 16)
 box('owldown:5b3', 0, 14.4, .2, 15, 13, 13)
 box('owldown:5w1', 0, 7.2, .5, 11, 3, 10)
 bone('bib', 0, 20, -6)
 box('owldown:6w2', 0, 17.9, -6.6, 11, 6, 3, {pitch: 6})
 box('owldown:6w1', 0, 15.6, -7.1, 7, 9, 3, {pitch: 4})

 bone('collar', 0, 21, 0)
 box('scarf', 0, 21.6, -.3, 17, 4, 12)
 box('scarf', 0, 21.6, -.3, 13, 4, 17)
 box('hem', 5, 21.4, -9, 5, 5, 3, {roll: 12})
 bone('scarf_0', 5, 20, -9.8, 'collar')
 box('owlsash:0', 5, 16.5, -9.8, 5, 7, 1)
 bone('scarf_1', 5, 13.4, -9.8, 'scarf_0')
 box('owlsash:1', 5, 10, -9.8, 5, 7, 1)
 for (const [i, pitch] of [-48, -58, -66].entries()) {
  const at = [[3, 22, 7.6], [3, 17.98, 12.07], [3, 14.8, 17.15]][i]
  bone('stream_' + i, ...at, i ? 'stream_' + (i - 1) : 'collar')
  box('owlsash:' + (i > 1 ? 1 : 0), at[0], at[1] - 3.2, at[2], 5, 7, 1, {pitch, pivot: at})
 }

 // Head: a ball of four crossed boxes with the facial disc set into its front.
 bone('head', 0, 24, 0)
 box('owldown:6w4', 0, 31.5, .5, 17, 11, 11)
 box('owldown:6b5', 0, 31.5, .5, 13, 16, 11)
 box('owldown:6b6', 0, 31.5, .5, 13, 11, 16)
 box('owldown:6w7', 0, 31.5, .5, 19, 7, 9)
 for (const [w, h] of [[19, 7], [17, 11], [13, 13]]) box('owldisc', 0, 29.5, -7, w, h, 2)
 for (const s of sides) {
  box('owleye', s * 4.5, 30, -8.2, 6, 6, 1)
  box('owldown:6w8', s * 5, 34.2, -8.4, 7, 2, 2, {roll: s * 12})
 }
 box('beak', 0, 27.5, -8.6, 3, 3, 2)
 box('beak', 0, 25.6, -9.2, 2, 3, 2, {pitch: -12})
 // Closed lids wait inside the disc and step out over the eyes for a blink.
 bone('lids', 0, 30, -7, 'head')
 for (const s of sides) box('owllid', s * 4.5, 30, -7.2, 6, 6, 1)
 bone('goggles', 0, 33, 8, 'head')
 for (const s of sides) {
  box('goggle', s * 4, 37.4, -6.3, 8, 6, 3, {pitch: 30})
  box('girth', s * 9, 34.9, .8, 2, 3, 14, {pitch: 13})
 }
 box('brass', 0, 37.5, -6.9, 2, 3, 3, {pitch: 30})
 box('girth', 0, 33, 8.2, 14, 3, 2)

 for (const s of sides) {
  const at = side(s)
  bone('wing_' + at, s * 6.5, 19.5, 1.5)
  box('owldown:6b9', s * 8, 19.2, 2, 5, 4, 7)
  bone('arm_' + at, s * 9, 19.5, 1.5, 'wing_' + at)
  box('owldown:6w3', s * 13, 19.6, -1, 9, 3, 5)
  box('owlcovert', s * 13, 19.3, 3.5, 9, 2, 6)
  for (const i of [0, 1]) box('owlquill', s * (11 + 4 * i), 18.9 - i * .3, 9.5, 5, 1, 10, {yaw: s * (i * 3 - 2)})
  bone('mid_' + at, s * 17, 19.5, 1, 'arm_' + at)
  box('owldown:6w3', s * 21, 19.5, -1.2, 9, 3, 4)
  box('owlcovert', s * 21, 19.3, 3, 9, 2, 6)
  for (const i of [0, 1]) box('owlquill', s * (19.2 + 4 * i), 18.9 - i * .3, 9, 5, 1, 10, {yaw: s * (4 + i * 5)})
  bone('tip_' + at, s * 25, 19.5, .5, 'mid_' + at)
  box('owldown:6w3', s * 28, 19.4, -.9, 7, 2, 4)
  box('owlcovert', s * 26.6, 19.2, 2.4, 5, 2, 5, {yaw: s * 22})
  for (const [i, angle] of quills.entries()) {
   const x = s * (29 - i * .9), z = -.6 + i * .7
   bone('quill_' + i + '_' + at, x, 18.8, z, 'tip_' + at)
   box('owlquill', x, 18.8 - i * .35, z + 6, 3, 1, 12, {yaw: s * angle, pivot: [x, 18.8, z]})
  }
 }

 bone('fan', 0, 8.5, 5)
 box('owldown:6b2', 0, 7.6, 7, 7, 2, 6, {pitch: 44})
 box('owlquill', 0, 7.4, 11, 5, 1, 10, {pitch: 44, pivot: [0, 8.5, 5]})
 for (const s of sides) {
  bone('fan_' + side(s), s * .6, 8.5, 5, 'fan')
  for (const x of [1, 2]) box('owlquill', s * x * 1.9, 7.4 - x * .35, 11, 5, 1, 10, {pitch: 44, yaw: s * x * 13, pivot: [s * x * .6, 8.5, 5]})
 }
 for (const s of sides) {
  const at = side(s)
  bone('leg_' + at, s * 3.8, 9, -.5)
  box('owldown:6w1', s * 3.8, 6.3, -.5, 6, 5, 6)
  bone('shin_' + at, s * 3.8, 5, -.5, 'leg_' + at)
  box('owldown:6w4', s * 3.8, 3.4, -.5, 4, 4, 4)
  box('brass', s * 3.8, 2.6, -.5, 5, 1, 5)
  bone('foot_' + at, s * 3.8, 2, -.5, 'shin_' + at)
  box('owldown:6w5', s * 3.8, 1.2, -1.5, 5, 2, 5)
  for (const i of [-1, 0, 1]) box('beak', s * 3.8 + i * 1.7, .9, -4.8 + abs(i) * .5, 1, 2, 3, {pitch: -16, yaw: -i * 14})
  box('beak', s * 3.8, .8, 1.6, 1, 2, 2, {pitch: 16})
 }
}

// Facial disc, one letter per texel. Three boxes of different size share the drawing.
const disc = `
...rrrrRRRRRrrrr...
.rrrwwwcRRRcwwwrrr.
.rwwwwwwcRcwwwwwwr.
rwwwwwwwcRcwwwwwwwr
rwwwwwwwwRwwwwwwwwr
rwwwwwwwwcwwwwwwwwr
rwwwwwwwwwwwwwwwwwr
rcwwwwwwwwwwwwwwwcr
RrcwwwwwwwwwwwwwcrR
oRrccwwwwwwwwwccrRo
.oRrrcccwwwcccrrRo.
.ooRRrrrrrrrrrRRoo.
...ooRRRRRRRRRoo...
`.trim().split('\n')
const lid = `
.cccc.
cccccc
cccccc
kcccck
ckkkkc
.cccc.
`.trim().split('\n')
const iris = `
.kkkk.
kgggfk
kgpphk
kgppgk
keggek
.kkkk.
`.trim().split('\n')

// Rows of rounded feather tips. Each row covers the roots of the next one.
const down = (f, level, bars, seed) => {
 const {x, y, W, H, side} = f, run = (side === 4 ? H - 1 - y : y) + seed
 const row = floor(run / 4), step = run % 4, at = x + row % 2 * 2 + seed, k = at % 4
 if (side === 5) return tone('fur', level - 1 - (step === 3 && k ? 1 : 0))
 const edge = side < 4 && y === H - 1 && H > 2
 if (bars && step === 2 && k && (floor(at / 4) + row) % 2 && !edge) return tone('pelt', 4)
 if (step === 3 && k || step === 2 && !k) return tone('fur', level - 1 - (edge ? 1 : 0))
 return tone('fur', level - (edge ? 1 : 0))
}
const quill = (f, dark) => {
 const {x, y, W, H, side} = f
 const along = side === 4 ? y : side === 5 ? H - 1 - y : side === 0 ? x : side === 2 ? W - 1 - x : side === 3 ? 0 : 9
 const mid = side > 3 && x === floor(W / 2)
 if (along % 5 === 1 || along % 5 === 2) return tone('pelt', dark + (mid ? -1 : 0) + (side === 5 ? 1 : 0))
 return tone('fur', (side === 4 ? 6 : 5) - (mid ? 2 : 0) - (side > 3 && x === W - 1 ? 1 : 0))
}
const paints = {
 owlsash(f, link) {
  const {x, y, W, H, side} = f
  if (side > 3 || W === 1) return tone('cloth', side === 4 || side === 2 ? 4 : 2)
  if (x === 0 || x === W - 1) return tone('cloth', x ? 1 : 5)
  if ((y + 1) % 4 === 0) return tone('fur', 5)
  return tone('cloth', 3 + (cluster(f) > .6 ? 1 : 0))
 },
 owldown: (f, part) => down(f, Number(part[0]), part[1] === 'b', Number(part.slice(2))),
 owlquill: f => quill(f, 2),
 owlcovert(f) {
  const {x, y, W, H, side} = f, k = x % 3
  if (side < 4) return tone('fur', y ? 4 : 6)
  const along = side === 4 ? y : H - 1 - y
  if (along === 0) return tone('fur', k === 1 ? 6 : 3)
  if (along === 2) return tone('mint', k === 2 ? 1 : 2)
  return tone('fur', (along === H - 1 ? 4 : 6) - (k === 2 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 owldisc(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return tone('pelt', (side === 4 ? 3 : 2) + (cluster(f) > .45 ? 1 : 0))
  const key = disc[y + (13 - H) / 2][x + (19 - W) / 2]
  return key === 'r' ? tone('pelt', 4) : key === 'R' ? tone('pelt', 3) : tone('fur', {w: 6, c: 5, o: 4}[key])
 },
 owllid(f) {
  if (f.side !== 1) return tone('fur', f.side === 4 ? 5 : 3 + (cluster(f) > .5 ? 1 : 0))
  const key = lid[f.y][f.x]
  return key === 'k' ? tone('black', 1) : tone('fur', key === '.' ? 6 : f.y ? 5 : 4)
 },
 owleye(f) {
  if (f.side !== 1) return tone('black', cluster(f) > .5 ? 2 : 1)
  const key = iris[f.y][f.x]
  return {'.': tone('fur', 6), k: tone('black', 1), p: tone('black', 0), h: tone('glow', 4), f: tone('glow', 3), g: tone('glow', 2), e: tone('glow', 1)}[key]
 }
}

// Every clip blends whole-body poses. Lengths are units, everything else is degrees.
const mix = (a, b, k) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(n => [n, (a[n] ?? 0) * (1 - k) + (b[n] ?? 0) * k]))
const add = (a, b, k = 1) => ({...a, ...Object.fromEntries(Object.entries(b).map(([n, v]) => [n, (a[n] ?? 0) + v * k]))})

// One wingbeat: the spread wing is driven down in the first half, then the wrist folds
// and the hand trails the arm on the way up.
function beat(u, base, amp, tilt) {
 const shut = ((1 - wave(u, .03)) / 2) ** 2
 return {
  tilt: tilt - 12 * wave(u, .02), raise: base + amp * wave(u, -.25), lift: 2 + 14 * wave(u, .05), droop: -3 + 22 * wave(u, .09),
  sweep: 6 - 12 * shut, elbow: 22 * shut, wrist: 4 - 44 * shut, shut, splay: 1 - shut, curl: 4 + 12 * wave(u, .12)
 }
}
// Upright and riding its own wingbeat, head level, feet dangling. Clips start a little
// into the downstroke, where the wing moves evenly.
const start = .17
const hover = (at, u = at + start) => ({
 ...beat(u, 12, 35, 44),
 y: 8 - 1.7 * wave(u, -.19), lean: -12 + 3 * wave(u, .1), neck: .6 + .8 * wave(u, -.19), nod: 12 - 3 * wave(u, .1), collar: 7,
 thigh: 16 + 5 * wave(u, .3), shin: -20 + 6 * wave(u, .42), toes: -14 + 6 * wave(u, .5),
 fan: 4 + 7 * wave(u, .2), open: 7 + 5 * wave(u, .1),
 tail_0: 10 + 5 * wave(u, .3), tail_1: 9 * wave(u, .45), back_0: 14 + 7 * wave(u, .3), back_1: 11 * wave(u, .45), back_2: 14 * wave(u, .6)
})
// Stretched out behind a level head, feet drawn in under the tail.
const cruise = (at, u = at + start) => ({
 ...beat(u, 12, 36, 72),
 y: 11 - 1.5 * wave(u, -.19), lean: -64 + 3 * wave(u, .1), neck: 7 + .6 * wave(u, -.19), chin: -5.4, nod: 62 - 3 * wave(u, .1), collar: 32,
 thigh: -14 + 3 * wave(u, .3), shin: -16 + 3 * wave(u, .42), toes: -44,
 fan: 14 + 6 * wave(u, .2), open: -2 + 4 * wave(u, .1),
 tail_0: -25 + 3 * wave(u, .3), tail_1: 4 + 7 * wave(u, .45), back_0: 6 * wave(u, .3), back_1: 11 * wave(u, .45), back_2: 15 * wave(u, .6)
})
const stoop = {
 y: 12, lean: -112, neck: 10.5, chin: -4.6, nod: 82, collar: 30, tilt: 84, raise: 34, sweep: -14, lift: -6, elbow: 12, droop: -8, wrist: -72, shut: 1,
 thigh: -18, shin: -14, toes: -50, fan: 34, open: -8, tail_0: -36, back_0: 2
}
const brake = {
 y: 6, lean: 16, nod: -16, chin: -1, tilt: 58, raise: 24, sweep: 16, lift: 12, elbow: 4, droop: 12, wrist: 8, splay: 1.6, curl: 16,
 thigh: 48, shin: 16, toes: 24, fan: 26, open: 12, tail_0: 22, tail_1: 10, back_0: 26, back_1: 14, back_2: 10
}
const flat = {
 y: 8, lean: -90, neck: 8, chin: -5.8, nod: 80, cock: 18, look: 8, lids: 1, slip: 1.9, tilt: 90, raise: -24, sweep: -4, elbow: 6, droop: 20, wrist: -12, shut: .1, splay: .4,
 thigh: -8, shin: -6, toes: -56, fan: 42, open: 6, back_0: 41, back_1: 7, back_2: 10
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'scout', length: 3.2, gesture: true}, {key: 'dive', length: 2, trigger: true}, hit(), death(2)
 ],
 // Puts a pose on the bones. 'left' holds extra wing values for the left side only.
 pose(p, o, left = {}) {
  const v = n => o[n] ?? 0
  p.move('root', v('x'), v('y'), v('z'))
  p.turn('heart', v('lean'), v('spin'), v('bank'))
  p.move('head', 0, v('neck'), v('chin'))
  p.turn('head', v('nod'), v('look'), v('cock'))
  p.move('lids', 0, 0, -1.4 * v('lids'))
  p.move('collar', 0, .055 * v('collar'), v('slip'))
  p.turn('collar', v('collar'))
  p.turn('fan', v('fan'))
  for (const n of ['0', '1']) p.turn('scarf_' + n, v('tail_' + n))
  for (const n of ['0', '1', '2']) p.turn('stream_' + n, v('back_' + n))
  for (const s of sides) {
   const at = side(s), w = n => v(n) + (s > 0 ? left[n] ?? 0 : 0)
   p.turn('wing_' + at, w('tilt'))
   p.turn('arm_' + at, 0, s * w('sweep'), s * w('raise'))
   p.turn('mid_' + at, 0, s * w('elbow'), s * w('lift'))
   p.turn('tip_' + at, 0, s * w('wrist'), s * w('droop'))
   for (const [i, angle] of quills.entries()) p.turn('quill_' + i + '_' + at, 0, s * (w('splay') * (2 - i) * 3 - w('shut') * (angle - 36) * .6), s * w('curl') * (1 - i * .16))
   p.turn('leg_' + at, v('thigh'))
   p.turn('shin_' + at, v('shin'))
   p.turn('foot_' + at, v('toes'))
   p.turn('fan_' + at, 0, s * v('open'))
  }
 },
 idle(p, u) {
  const blink = hold(u, .56, .58, .6, .64)
  motion.pose(p, add(hover(u * 3), {x: .8 * wave(u), bank: 2.5 * wave(u, .1), look: 14 * wave(u, .05), cock: 5 * wave(u, .2), lids: blink}))
 },
 fly(p, u) {
  motion.pose(p, cruise(u))
 },
 scout(p, u) {
  const t = u * 3.2, near = hold(t, .1, .8, 1.1, 1.9), far = hold(t, 1.2, 2.05, 2.35, 3.1), peer = hold(t, .7, .9, 1, 1.2), tip = hold(t, 1.95, 2.15, 2.3, 2.5)
  motion.pose(p, add(hover(u * 4), {look: 78 * (near - far), cock: 6 * (near - far) + 12 * (peer - tip), neck: 1.2 * (near + far), bank: 4 * (far - near), lids: hold(t, 1.44, 1.5, 1.55, 1.62)}))
 },
 dive(p, u) {
  const t = u * 2, fold = ramp(t, .3, .56), flare = ramp(t, .82, 1.12), free = ramp(t, 1.24, 1.6)
  const fall = drop((t - .5) / .46) * (1 - ramp(t, 1.24, 1.9)), climb = hold(t, 0, .42, .5, .95)
  let o = mix(hover(t / .8), stoop, fold)
  o = mix(o, brake, flare)
  o = mix(o, hover((t - 1.2) / .8), free)
  motion.pose(p, add(o, {y: 7 * climb - 3 * fall, z: 4 * climb - 14 * fall, lean: 8 * hold(t, .05, .25, .3, .5), toes: -40 * hold(t, 1.08, 1.18, 1.22, 1.36), nod: -6 * hold(t, .05, .25, .3, .5)}))
 },
 hit(p, u) {
  const k = hold(u, 0, .26, .3, 1), rattle = k * wave(u, 0, 2.5)
  motion.pose(p, add(hover(0), {
   y: -1.4, z: 3, lean: 18, neck: 1, nod: -15, cock: 14, look: -10, raise: -16, splay: 2, curl: 14, thigh: 22, toes: -20, fan: 14, open: 10, lids: 1, tail_0: 24, back_0: -14
  }, k), {raise: -34 * k, elbow: 24 * k, wrist: -46 * k, shut: .7 * k, curl: 12 * rattle})
 },
 death(p, u) {
  const t = u * 2, limp = ramp(t, .1, .9), down = ramp(t, .3, .98), slap = ramp(t, .86, 1.12), rest = ramp(t, 1, 1.4)
  const flutter = hold(t, 0, .2, .5, 1)
  let o = mix(hover(t / .62), flat, limp)
  o = add(o, {
   bank: 16 * wave(t, 0, 1.25) * (1 - ramp(t, .7, 1)), lean: 14 * hold(t, 0, .16, .2, .5), raise: 26 * hold(t, .5, .8, .86, 1.1) + 5 * hold(t, 1.1, 1.18, 1.2, 1.36),
   lids: ramp(t, 1.2, 1.3) - limp, cock: -20 * limp + 20 * rest
  })
  motion.pose(p, o, {raise: -30 * flutter, wrist: -30 * flutter, elbow: 16 * flutter})
  return drop((t - .12) / .84)
 }
}
