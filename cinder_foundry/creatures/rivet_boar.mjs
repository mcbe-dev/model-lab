import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, hit, death, ring} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {ramps, noise, pick, rim, metal, rivet, stripe} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, lava} = ramps
const {abs, asin, atan2, hypot, sin, cos, PI} = Math

export const styles = {
 // Scrap armor: a bright upper lip, a dark lower one, corner rivets, a few dents and, with a weld, a darker offcut.
 boarPlate(f, weld = 0, dark = 0) {
  const {x, y, W, H, side} = f, tone = dark ? slate : steel
  if (W < 5 || H < 5) return metal(tone, 2, f, 3)
  const bolt = rivet(f, steel[dark ? 3 : 5], tone[0])
  if (bolt) return bolt
  const n = noise(x, y, f, side + 3), seam = weld && Math.round(W * weld / 10)
  if (seam && x === seam) return y % 2 ? steel[4] : steel[1]
  const metals = seam && x > seam ? slate : tone
  if (y === 0) return metals[n > .6 ? 5 : 4]
  if (y === H - 1) return metals[n > .6 ? 1 : 0]
  if (x === W - 1) return metals[1]
  return pick(metals, (x === 0 || side === 4 ? 3 : 2) + (n > .8 ? 1 : n < .22 ? -1 : 0))
 },
 boarScrap(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 6) return metal(steel, 1, f)
  if (rim(f) === 0) return metal(steel, 2, f)
  return rivet(f, steel[5], iron[0]) ?? (noise(x, y, f, 5, 1) > .93 ? steel[1] : stripe(x, y, f))
 },
 boarFin(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side)
  if (side === 4) return red[n > .5 ? 5 : 4]
  return pick(red, 4 - 2.4 * y / H + (side === 1 ? .8 : 0) + (n > .7 ? 1 : n < .25 ? -1 : 0) * .8)
 },
 // Dark sockets around the eyes and one bolted seam behind them.
 boarSkull(f) {
  const {x, y, W, H, side} = f
  if (side === 1 && abs(x + .5 - W / 2) > 2 && y > 1 && y < 9) return iron[noise(x, y, f) > .7 ? 1 : 0]
  const back = side === 0 ? W - 1 - x : x
  if (side % 2 || side > 3) return metal(iron, 2, f)
  if (back < 5 && y < 8) return iron[noise(x, y, f) > .6 ? 1 : 0]
  if (back === 6) return iron[0]
  return back === 8 && (y === 4 || y === H - 3) ? steel[3] : metal(iron, 2, f)
 },
 // The inner upper corner is cut away for an angry slant.
 boarEye({x, y, W, H, side}, s) {
  if (side > 2) return iron[(x + y) % 2]
  const near = s > 0 ? x : W - 1 - x
  if (side === 1 && y === 0 && near < 2) return iron[0]
  return pick(lava, y === 0 ? 5 : y === H - 1 ? (near % 2 ? 3 : 2) : side === 1 && near === 1 ? 6 : 4)
 },
 boarSnout(f) {
  const {x, y, W, H, side} = f, out = abs(x + .5 - W / 2)
  if (side === 1 && out > 1 && out < 5 && y > 1 && y < 6 && !(out > 3 && y === 5) && !(out < 3 && y === 2)) return iron[y < 4 ? 0 : 1]
  return side === 1 && out > 1 && out < 4 && y === 6 ? red[5] : metal(red, 4, f)
 },
 // Heat climbs from the root to the tip through all segments of a tusk.
 boarTusk(f, step) {
  const {x, y, H, side} = f
  const along = side < 4 ? 1 - (y + .5) / H : side === 4 ? 1 : 0, n = noise(x, y, f, side + 5) - .5
  const heat = 8 * ((step + along) / 4) ** 1.4 - 2.4 + n * .9
  return heat < -.6 ? metal(iron, 3, f) : heat < 0 ? pick(red, 2 + n * 2) : pick(lava, heat)
 },
 boarHoof: f => f.side < 4 && f.y === 0 ? iron[4] : metal(iron, 1, f)
}

export function model(creature) {
 const {bone, box} = creature('rivet_boar', {
  story: 'Scrap plates are its winter coat. The tusks never cool, so the smiths light their pipes on them.',
  role: 'Creature', health: 80, collision: {width: 1.9, height: 2.4}, yaw: .72, pitch: .24
 })
 // A box along the line from a to b, with its top at b.
 const spike = (paint, a, b, w) => {
  const [x, y, z] = b.map((v, i) => v - a[i]), h = hypot(x, y, z)
  box(paint, ...a.map((v, i) => (v + b[i]) / 2), w, Math.round(h) + 1, w, {pitch: asin(z / h) * 180 / PI, roll: atan2(-x, y) * 180 / PI})
 }
 // A side plate hangs from its upper edge, so it can flare and rattle.
 const shield = (name, s, parent, paint, x, y, z, h, d, pitch) => {
  bone(name + '_' + side(s), s * (x - 1), y + h / 2, z, parent)
  box(paint, s * x, y, z, 2, h, d, {pitch, roll: s * 7})
 }
 bone('heart', 0, 19, 6, null)
 box('iron', 0, 21, 10, 17, 14, 14)

 bone('chest', 0, 21, 2)
 box('iron', 0, 23, -3, 20, 16, 16)
 box('iron', 0, 25, -3, 15, 19, 14)
 box('slate', 0, 14.5, -2.5, 5, 5, 14)
 box('boarPlate', 0, 34.2, -3.6, 20, 2, 14, {pitch: 6})
 box('boarPlate', 0, 35.8, -3.4, 14, 2, 10, {pitch: 6})
 box('boarPlate:0:1', 0, 31.4, -12.2, 14, 2, 7, {pitch: -42})

 bone('ribs', 0, 21, 8)
 box('guard', 0, 30.6, 7.5, 18, 2, 12, {pitch: 18})

 bone('rump', 0, 20, 13)
 box('iron', 0, 21, 17.5, 15, 11, 11)
 box('iron', 0, 22, 18, 11, 12, 13)
 box('boarPlate', 0, 27.6, 18, 15, 2, 12, {pitch: 11})
 box('boarPlate', 0, 20.8, 24.8, 9, 7, 1)

 for (const s of sides) {
  shield('shoulder', s, 'chest', 'boarPlate:7', 11.5, 25, -3.8, 15, 13, 5)
  shield('flank', s, 'ribs', 'guard', 10, 22.5, 8.5, 11, 11, -5)
  shield('haunch', s, 'rump', s > 0 ? 'boarScrap' : 'boarPlate:4', 8.6, 21.5, 19.6, 10, 10, 9)
 }

 const fins = [[35.6, -7.5, 5, 4], [35.4, -1, 6, 6], [33, 5.6, 6, 5], [30.6, 11.4, 5, 4], [28.2, 17, 4, 3], [27, 22, 3, 2]]
 for (const [i, [y, z, low, high]] of fins.entries()) {
  bone('fin_' + i, 0, y, z, i < 2 ? 'chest' : i < 4 ? 'ribs' : 'rump')
  const lean = {pitch: 26, pivot: [0, y, z]}
  box('boarFin', 0, y + low / 2 - 1, z, 3, low, 5, lean)
  box('boarFin', 0, y + low + high / 2 - 1, z + 1, 2, high, 3, lean)
 }

 bone('tail', 0, 25, 23.5, 'rump')
 box('slate', 0, 24.2, 26.4, 2, 2, 7, {pitch: 24})
 bone('tail_tip', 0, 22.8, 29, 'tail')
 box('slate', 0, 19.8, 29.6, 2, 7, 2, {pitch: -8})
 box('steel', 0, 16, 29.2, 4, 3, 4, {pitch: -8})

 bone('head', 0, 23, -11, 'chest')
 box('slate', 0, 24.5, -11, 13, 10, 8)
 box('boarSkull', 0, 21, -18, 17, 13, 12)
 box('iron', 0, 18, -17.5, 19, 7, 7)
 box('iron', 0, 16.2, -28, 11, 9, 10)
 box('boarSnout', 0, 16, -34.5, 13, 9, 3)
 box('red', 0, 16, -34, 11, 11, 2)
 box('boarPlate', 0, 21, -28.2, 7, 2, 11, {pitch: -7})
 box('red', 0, 27, -21.8, 4, 4, 10, {pitch: -10})
 for (const s of sides) {
  box('boarEye:' + s, s * 7.1, 22.4, -23.4, 4, 4, 3)
  box('boarPlate', s * 4.8, 26.6, -22, 11, 3, 8, {pitch: -10, roll: s * 13})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 7, 28, -17, 'head')
  const slant = {yaw: -s * 16, roll: -s * 32, pivot: [s * 7, 28, -17]}
  box('red', s * 7.4, 30.6, -17, 5, 6, 2, slant)
  if (s > 0) box('red', 8.4, 35, -16.7, 3, 4, 1, slant)
  else box('red', -6.4, 34.4, -16.7, 2, 3, 1, slant)
  box('coal', s * 7.5, 31, -17.9, 3, 4, 1, slant)
 }
 bone('jaw', 0, 15, -17, 'head')
 box('slate', 0, 10.8, -25, 10, 3, 14)
 for (const s of sides) {
  const curve = [[5, 11.5, -24.5], [10.6, 11, -28.3], [14.8, 12.8, -30.6], [17, 16.8, -30.6], [16.4, 21, -28.8]].map(([x, y, z]) => [s * x, y, z])
  for (let i = 0; i < 4; i++) spike('boarTusk:' + i, curve[i], curve[i + 1], 5 - i)
  spike('boarPlate', ...[.42, .6].map(k => curve[0].map((v, i) => v + (curve[1][i] - v) * k)), 6)
 }

 for (const s of sides) for (const [end, x, z, bend, root] of [['front', 7, -3, -1, 'chest'], ['rear', 6, 17, 1.5, 'rump']]) {
  const at = end + '_' + side(s)
  bone('leg_' + at, s * x, 17, z, root)
  box('slate', s * x, 14, z, 7, 9, 7)
  bone('shin_' + at, s * x, 10, z + bend, 'leg_' + at)
  box('iron', s * x, 7.6, z + bend / 2, 4, 9, 4)
  bone('foot_' + at, s * x, 3.5, z, 'shin_' + at)
  box('red', s * x, 4.2, z + bend / 3, 6, 3, 5)
  for (const e of sides) box('boarHoof', s * x + e * 2.5, 1.5, z - 1, 3, 3, 7)
 }
 for (let i = 0; i < 2; i++) for (const s of sides) {
  bone('smoke_' + side(s) + '_' + i, s * 3.5, 14.5, -39, 'head')
  box('steam', s * 3.5, 14.5, -39, 3, 3, 3)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 7, 1, -8)
  box('lava', 7, 1, -8, 1, 1, 1)
 }
}

const legs = quadruped({beat: 'walk'})
const gait = {reach: 12, duty: .65, lift: 2.1, peel: 16, curl: 0, toe: 8}
const plates = ['shoulder', 'flank', 'haunch']
const beat = (u, at, cycles = 1) => cos(2 * PI * cycles * (u - at))
const flare = (p, name, angle) => sides.forEach(s => p.turn(name + '_' + side(s), 0, 0, s * angle))
const still = p => {
 for (const s of sides) for (let i = 0; i < 2; i++) p.grow('smoke_' + side(s) + '_' + i, 0)
 for (let i = 0; i < 3; i++) p.grow('ember_' + i, 0)
}
// Two short puffs from each nostril. `t` and `at` are seconds.
const jets = (p, t, at, strength = 1) => {
 for (const s of sides) for (let i = 0; i < 2; i++) {
  const k = (t - at - i * .14) / .5, name = 'smoke_' + side(s) + '_' + i
  if (k <= 0 || k >= 1) continue
  p.move(name, s * 5 * k, -3 * k, -12 * k)
  p.grow(name, strength * hold(k, 0, .22, .5, 1))
 }
}
// One scrape of a hoof: reach forward through the air, then rake back over the floor. `k` runs from 0 to 1.
const scrape = k => k <= 0 || k >= 1 ? {} : k < .4 ? {y: 3 * sin(PI * k / .4) ** .8, z: -4 * smooth(k / .4), pitch: -14 * sin(PI * k / .4)}
 : {y: .3 * hold(k, .4, .5, .8, 1) + 1.6 * hold(k, .72, .86, .86, 1), z: -4 + 7.5 * smooth((k - .4) / .32) - 3.5 * smooth((k - .74) / .26), pitch: -20 * hold(k, .42, .6, .7, 1)}
const spark = (p, i, t, at) => {
 const k = (t - at) / .3
 if (k <= 0 || k >= 1) return
 p.move('ember_' + i, 0, 9 * k * (1 - k), 7 * k)
 p.grow('ember_' + i, 1.4 * hold(k, 0, .2, .5, 1))
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1, loop: true, extra: paced(1, gait)},
  {key: 'charge', length: 2.2, trigger: true}, {key: 'snort', length: 2.4, gesture: true}, hit, death(2.2)
 ],
 idle(p, u) {
  still(p)
  const air = breath(2 * u), look = hold(u, .06, .18, .34, .46), away = hold(u, .52, .62, .7, .8), huff = hold(u, .74, .8, .82, .92)
  p.move('heart', 1.1 * wave(u, .05), -1.5 + .5 * air)
  p.turn('heart', 0, 0, -1.4 * wave(u, .05))
  p.turn('chest', 1.2 * air)
  p.turn('rump', -.8 * air, 1.2 * wave(u, .05))
  flare(p, 'flank', 3.5 * breath(2 * u - .06))
  flare(p, 'shoulder', 2 * breath(2 * u - .03))
  flare(p, 'haunch', 1.2 * breath(2 * u - .1))
  for (let i = 0; i < 6; i++) p.turn('fin_' + i, -3 * breath(2 * u - .04 * i))
  p.turn('head', -2 - 2.2 * breath(2 * u - .08) + 5 * hold(u, .66, .74, .75, .8) - 6 * huff, 15 * look - 11 * away, 1.2 * wave(u, .05) + 4 * look - 2 * away)
  p.turn('jaw', -2 * air - 6 * huff)
  p.turn('ear_left', -16 * bounce(u, .27, .05) - 10 * bounce(u, .34, .04), 0, -12 * bounce(u, .27, .05))
  p.turn('ear_right', -14 * bounce(u, .82, .05), 0, 12 * bounce(u, .82, .05))
  p.turn('tail', 3 * wave(u, .1, 2), 9 * wave(u, .12, 2) + 5 * wave(u))
  p.turn('tail_tip', 5 * wave(u, .25, 2), 6 * wave(u, .22, 2), -7 * wave(u, .22, 2))
  jets(p, 3.2 * u, 2.48, .75)
  stand(p, legs)
 },
 walk(p, u) {
  still(p)
  const dip = beat(u, .06, 4), nod = beat(u, .32, 2), sway = beat(u, .45), front = beat(u, .25), rear = beat(u, 0)
  p.move('heart', .9 * sway, -1.9 - .35 * dip)
  p.turn('heart', -1.1 * nod, 0, -1.8 * sway)
  p.turn('chest', -.8 * nod, 2.6 * front, .8 * sway)
  p.turn('rump', 0, 2.6 * rear, -.8 * sway)
  p.turn('head', -5 + 2.6 * beat(u, .4, 2), -2.4 * front - 2 * sway, .8 * sway)
  p.turn('jaw', -1.5 - 1.5 * beat(u, .42, 2))
  for (const s of sides) {
   const own = s > 0 ? 0 : .5
   p.turn('shoulder_' + side(s), 1.5 * beat(u, .3 + own), 0, s * (2 + 2 * beat(u, .38 + own)))
   p.turn('flank_' + side(s), 0, 0, s * (1.5 + 1.8 * beat(u, .2 + own)))
   p.turn('haunch_' + side(s), 1.5 * beat(u, .05 + own), 0, s * (1.5 + 1.8 * beat(u, .12 + own)))
   p.turn('ear_' + side(s), -4 - 5 * beat(u, .45, 2), 0, -s * 3 * beat(u, .47, 2))
  }
  for (let i = 0; i < 6; i++) p.turn('fin_' + i, -2.5 * beat(u, .36 + .04 * i, 2), 0, 1.6 * beat(u, .5 + .05 * i))
  p.turn('tail', 5 * beat(u, .12, 2), 9 * beat(u, .15))
  p.turn('tail_tip', 6 * beat(u, .24, 2), 7 * beat(u, .28), -5 * beat(u, .28))
  walk(p, u, legs, gait)
 },
 // Two scrapes, a crouch, one bound that ends in a toss of the tusks, then two diagonal steps back.
 charge(p, u) {
  still(p)
  const t = 2.2 * u, low = hold(t, 0, .24, .98, 1.16), wind = hold(t, .7, .92, .96, 1.2), air = hold(t, .94, 1.06, 1.08, 1.22)
  const far = smooth((t - .95) / .27) * (1 - smooth((t - 1.52) / .54)), land = hold(t, 1.14, 1.24, 1.26, 1.44)
  const toss = hold(t, 1.2, 1.32, 1.38, 1.66), rake = hold(t, .1, .22, .6, .76), settle = ring(t, 1.24, 3, 6) * (1 - smooth((t - 1.8) / .4))
  const work = hold(t, 0, .2, 1.9, 2.2)
  const claw = scrape((t - .16) / .3).z ?? scrape((t - .44) / .3).z ?? 0
  p.move('heart', -1.5 * rake, -1.5 * work + 1.1 * rake - 1.6 * wind - 1.4 * land + 3.2 * air, 4.5 * wind - 11.6 * far + .22 * claw * rake)
  p.turn('heart', 1.5 * wind + 6 * air - 5 * land + 2 * settle, 0, 3.6 * rake)
  p.turn('chest', -.5 * low + 4 * toss, .5 * claw * rake)
  p.turn('rump', 2 * wind - 2 * land)
  p.turn('head', -9 * low - 2 * wind + 26 * toss - 5 * land - 6 * hold(t, 1.6, 1.74, 1.8, 2.1), -1.4 * claw * rake, 5 * toss * sin(26 * (t - 1.25)) - 2 * rake)
  p.turn('jaw', -4 * low - 9 * toss)
  for (const [i, name] of plates.entries()) flare(p, name, 2 * low + 7 * hold(t, 1 + .03 * i, 1.12 + .03 * i, 1.16, 1.5) + 7 * settle * (1 - .2 * i))
  for (let i = 0; i < 6; i++) p.turn('fin_' + i, -12 * hold(t, .1 + .05 * i, .4 + .05 * i, .95, 1.15) + 12 * hold(t, .98, 1.12, 1.16, 1.36) + 6 * settle)
  for (const s of sides) p.turn('ear_' + side(s), 14 * low + 10 * air - 34 * toss - 6 * settle, 0, s * 8 * low)
  p.turn('tail', -12 * low - 14 * air + 8 * settle, 9 * rake * sin(9 * t))
  p.turn('tail_tip', -8 * low - 18 * hold(t, 1, 1.14, 1.2, 1.4) + 10 * settle, 8 * rake * sin(9 * t - .8))
  for (const {s, end, chain, bend} of legs) {
   const fore = end === 'front', [up, down] = fore ? [.94, 1.2] : [1.02, 1.26], back = fore === s > 0 ? 1.52 : 1.79
   const go = (t - up) / (down - up), home = (t - back) / .27, fly = go > 0 && go < 1 ? sin(PI * go) : 0, step = home > 0 && home < 1 ? sin(PI * home) : 0
   const spot = {y: (fore ? 4 : 2.6) * fly + 1.4 * step, z: -11.6 * (smooth(go) - smooth(home)), pitch: (fore ? -20 : -26) * fly * (1 - go) + 10 * fly * go - 14 * step}
   if (fore && s > 0 && t < .9) Object.assign(spot, scrape((t - .16) / .3).z ? scrape((t - .16) / .3) : scrape((t - .44) / .3))
   place(p, chain, {bend, ...spot})
  }
  spark(p, 0, t, .3)
  spark(p, 1, t, .58)
  spark(p, 2, t, .66)
 },
 // Digs, shakes the scrap plates loose from head to tail and blows two jets of steam.
 snort(p, u) {
  still(p)
  const t = 2.4 * u, dig = hold(t, 0, .22, .8, 1), low = hold(t, 0, .25, .9, 1.1), work = hold(t, 0, .25, 2.1, 2.4)
  const draw = hold(t, 1.42, 1.66, 1.7, 1.8), blow = hold(t, 1.7, 1.82, 1.92, 2.3)
  const claw = scrape((t - .16) / .34).z ?? scrape((t - .5) / .34).z ?? 0
  const shake = (delay, hz = 5) => sin(2 * PI * hz * (t - .9 - delay)) * hold(t, .9 + delay, 1.04 + delay, 1.12 + delay, 1.52 + delay)
  p.move('heart', 1.3 * dig + .5 * shake(.1), -1.6 * work + 1.2 * dig - .8 * hold(t, .86, 1, 1.3, 1.6) + .7 * draw - .6 * blow, .8 * draw - 1.2 * blow + .15 * claw * dig)
  p.turn('heart', 1.5 * draw - 1.5 * blow, 0, -3.4 * dig + 2.4 * shake(.1))
  p.turn('chest', -.3 * low + 2 * draw - 2 * blow, .4 * claw * dig, 3 * shake(.06))
  p.turn('ribs', 0, 0, 2.4 * shake(.13))
  p.turn('rump', 0, 0, 4 * shake(.2))
  p.turn('head', -8 * low + 9 * draw - 5 * blow, .9 * claw * dig, 3 * dig + 13 * shake(0))
  p.turn('jaw', -3 * low - 12 * blow)
  for (const [i, name] of plates.entries()) for (const s of sides) {
   const own = .08 + .07 * i
   p.turn(name + '_' + side(s), 0, 0, s * (6 * hold(t, .9 + own, 1.02 + own, 1.2 + own, 1.6 + own) + 3 * blow) + 7 * shake(own))
  }
  for (let i = 0; i < 6; i++) p.turn('fin_' + i, -8 * draw + 5 * blow, 0, 7 * shake(.08 + .04 * i))
  for (const s of sides) p.turn('ear_' + side(s), 10 * low - 10 * draw - 6 * blow, 0, 12 * shake(.05))
  p.turn('tail', -6 * low, 8 * dig * sin(7 * t) + 14 * shake(.28), 0)
  p.turn('tail_tip', -6 * low, 8 * dig * sin(7 * t - .8) + 12 * shake(.34), 8 * shake(.34))
  for (const {s, end, chain, bend} of legs) {
   const spot = end === 'front' && s < 0 ? scrape((t - .16) / .34).z ? scrape((t - .16) / .34) : scrape((t - .5) / .34) : {}
   place(p, chain, {bend, ...spot})
  }
  jets(p, t, 1.7)
 },
 hit(p, u) {
  still(p)
  const t = .4 * u, k = hold(u, 0, .3, .34, .92), out = 1 - smooth((u - .7) / .3), rattle = i => sin(2 * PI * 7 * (t - .02 * i)) * k
  p.move('heart', -4.2 * k, -1.8 * k, 1.2 * k)
  p.turn('heart', 0, -3 * k, 8 * k)
  p.turn('chest', -2 * k, 3 * k, 1.5 * k)
  p.turn('rump', 0, -3 * k)
  p.turn('head', -5 * k, 12 * sin(2 * PI * 5 * t) * out * smooth(u / .2), -6 * k)
  p.move('head', 0, 0, -k)
  p.turn('jaw', -6 * k)
  for (const [i, name] of plates.entries()) for (const s of sides) p.turn(name + '_' + side(s), 0, 0, s * 8 * k + 4 * rattle(i))
  for (let i = 0; i < 6; i++) p.turn('fin_' + i, 0, 0, -5 * k + 4 * rattle(i))
  for (const s of sides) p.turn('ear_' + side(s), 14 * k, 0, 6 * rattle(1))
  p.turn('tail', -10 * k, -12 * k)
  p.turn('tail_tip', -8 * k, -10 * rattle(2))
  stand(p, legs)
 },
 // The front knees give way, the boar drops on its chest and rolls onto its right side.
 death(p, u) {
  still(p)
  const t = 2.2 * u, reel = hold(t, 0, .12, .2, .42), kneel = drop((t - .34) / .28), dive = kneel * (1 - smooth((t - .98) / .34))
  const roll = drop((t - .8) / .54), rock = bounce(t, 1.46, .12), loose = smooth((t - .92) / .28), tip = hold(t, .9, 1.12, 1.2, 1.42), rest = smooth((t - 1.28) / .5)
  p.move('heart', 2.4 * reel - 10 * roll, -1.6 * smooth(t / .2) - .9 * hold(t, .82, 1.1, 1.2, 1.34) - 2.4 * dive - .8 * bounce(t, .7, .1), 1.5 * reel - 3.5 * kneel)
  p.turn('heart', 2 * reel - 11 * dive, -6 * roll, -5 * reel + 90 * roll - 7 * rock)
  p.turn('head', -7 * reel + 16 * dive - 3 * bounce(t, .68, .12) * kneel, -8 * roll - 5 * bounce(t, 1.5, .14) - 6 * tip, 4 * reel - 14 * tip)
  p.turn('jaw', -6 * reel - 5 * kneel - 5 * rest)
  p.turn('rump', 0, 0, -5 * dive)
  for (const [i, name] of plates.entries()) {
   p.turn(name + '_left', 0, 0, 4 * dive + 9 * bounce(t, 1.48 + .04 * i, .14))
   p.turn(name + '_right', 0, 0, -4 * dive * (1 - roll) + 7 * roll)
  }
  for (let i = 0; i < 6; i++) p.turn('fin_' + i, 5 * dive, 0, 8 * ring(t, 1.34 + .03 * i, 3, 5))
  for (const s of sides) p.turn('ear_' + side(s), 10 * reel - 8 * kneel, 0, 8 * ring(t, 1.36, 3, 5))
  p.turn('tail', -12 * roll, -10 * reel - 14 * roll)
  p.turn('tail_tip', -10 * roll, -10 * roll)
  for (const {s, end, chain, bend} of legs) {
   const fore = end === 'front', fold = fore ? kneel : 0
   place(p, chain, {bend, y: 0, z: 6 * fold, pitch: -16 * fold})
   for (const name of chain) {
    const own = p.pose[name]
    own.rotation = own.rotation?.map(v => v * (1 - loose))
    own.position = own.position?.map(v => v * (1 - loose))
   }
   const late = smooth((t - (s > 0 ? 1.3 : 1.14)) / .4), kick = ring(t, s > 0 ? 1.34 : 1.26, 2.2, 5)
   p.turn(chain[0], loose * (fore ? 8 : -7) + late * (fore ? 5 : -7) + 7 * kick, 0, -(s > 0 ? 12 : 0) * late + (s > 0 ? 5 : 13) * tip + (s > 0 ? 4 * kick : 0))
   p.turn(chain[1], bend * (-22 * loose + 8 * late) - 6 * kick)
   p.turn(chain[2], loose * -18 + late * 6)
  }
  p.land()
 }
}
