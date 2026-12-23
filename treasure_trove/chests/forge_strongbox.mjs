import {sides, hand} from '../kit.mjs'
import {metal, noise, pick, rim, reach, rivet, shine, slant} from '../brushes.mjs'
import {ramp, back, bump, slow, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'cinder_foundry', color: '#38313c', spot: '#fa8e16',
 story: 'The foundry pays its last shift out of this safe. The wheel turns only when the fire behind it is hot.',
 loot: 'stacked ingots, a gear, a smith\'s hammer and an ember gem', top: 'a caged ember core inside a striped gyro ring',
 key: {name: 'Forge Strongbox Key', about: 'A cast gear with a live coal in its hub.'}
}
export const tones = {
 iron: list('16121a 201b24 2b252f 38313c 474049 5a525c'),
 steel: list('47444c 605d66 7b7880 96939a b0adb2 d0cdce'),
 slate: list('2a2530 3a3440 4b4450 5d5662 716a76 88818c'),
 red: list('2e0e14 4a161a 6a2022 8a2e2c a53e36 c05648'),
 cream: list('6e4e3c 9c7650 c69e6c e2c08c f2d9a8 fcecc8')
}
const {iron, steel, slate, red, cream} = tones
// Ledges are one texel deep, and metal() would paint them as one bright edge. A lower base keeps them mottled.
const forged = (tones, base, f) => metal(tones, base - (f.side === 4 && f.H === 1 ? 1 : 0), f, 3)
const hazard = f => slant(f.x, f.y) ? pick(cream, 4 - (noise(f.x, f.y, f) < .25 ? 1 : 0) - (f.y >= f.H - 1 ? 1 : 0)) : pick(iron, noise(f.x, f.y, f) > .7 ? 2 : 1)

export const styles = {
 iron: (f, base = 2) => forged(iron, base, f),
 steel: (f, base = 3) => forged(steel, base, f),
 red: (f, base = 3) => forged(red, base, f),
 bolted: f => rivet(f, steel[5], iron[0]) ?? metal(iron, 2, f),
 enamel: f => rivet(f, steel[4], red[0]) ?? forged(red, 3, f),
 // Dark corner posts set off the pale fire door. Two bolts on every side.
 post: f => f.side < 4 && f.x === 1 && f.y % 2 ? steel[f.y === 1 ? 5 : 4] : metal(slate, 2, f),
 hazard: f => f.side > 3 ? forged(steel, 3, f) : hazard(f),
 belt: hazard,
 stripe_light: f => metal(cream, 3, f),
 stripe_dark: f => metal(iron, 2, f),
 // The fire door: a riveted frame, a dark bezel and the furnace behind it.
 door(f) {
  if (f.side !== 1) return metal(steel, 2, f)
  const edge = rim(f)
  if (edge === 0) return rivet(f, steel[5], steel[1], 0) ?? metal(steel, 3, f)
  if (edge === 1) return iron[(f.x + f.y) % 2]
  return shine(f.tones('ember'), 5.4, f, .75)
 },
 // Three texels wide: a keyhole between a lit and a shaded cheek.
 hub(f) {
  if (f.side !== 1) return metal(steel, 3, f)
  return f.x === 1 && f.y > 0 ? iron[0] : pick(steel, 5 - (f.x + f.y) / 2)
 },
 bore: f => f.side > 3 && rim(f) === 1 ? iron[0] : metal(red, 3, f),
 grate(f, heat = 4) {
  if (f.side === 5 || rim(f) === 0) return metal(iron, 1, f)
  if ((f.W >= f.H ? f.x : f.y) % 3 === 0) return iron[1]
  return shine(f.tones('ember'), heat, f, .3)
 },
 // Scorched firebrick inside the safe.
 lining(f) {
  const {x, y, side} = f, course = Math.floor(y / 3), shift = x + (course % 2) * 3 + side * 2
  const deep = side < 4 ? y / f.H : side === 5 ? .1 : .8
  if (y % 3 === 2 || shift % 6 === 5) return '1a0f14'
  return pick(list('2a141a 401c1f 5a2824 74362b'), 2.4 - 1.8 * deep + (noise(Math.floor(shift / 6), course, f, 3, 1) - .5) * 1.4)
 },
 // The lid shows a cast sunburst with the fire still in it.
 vault(f) {
  if (f.side !== 5) return metal(iron, 1, f)
  const edge = rim(f), r = reach(f), a = Math.atan2(f.y + .5 - f.H / 2, f.x + .5 - f.W / 2)
  if (edge === 0) return iron[1]
  if (r < 1.8) return shine(f.tones('ember'), 5, f, .3)
  if (r < 2.7) return iron[0]
  if (Math.abs(r - 3.4) < .55) return pick(steel, 2 + (f.x + f.y < (f.W + f.H) / 2 ? 1 : 0))
  if (r > 3.6 && Math.cos(a * 8) > .45) return pick(red, 3 + (noise(f.x, f.y, f) > .6 ? 1 : 0))
  return pick(iron, 1 + (noise(f.x, f.y, f) > .7 ? 1 : 0))
 },
 ingot(f) {
  const n = noise(f.x, f.y, f, f.side), gold = f.tones('gold')
  if (f.side === 4) return pick(gold, rim(f) === 0 ? n > .7 ? 6 : 5 : n > .85 ? 5 : n > .4 ? 4 : 3)
  return pick(gold, f.side === 5 ? n > .6 ? 2 : 1 : (f.y === 0 ? 4 : 2) + (n > .6 ? 1 : 0))
 },
 flue: f => f.side === 4 ? rim(f) ? iron[noise(f.x, f.y, f, 3, 1) > .6 ? 1 : 0] : iron[3] : metal(iron, 2, f)
}

export function model({bone, box, band, tub, ring, disc, ingot, spot, spin, lid, lock, loot, topper}) {
 // Safe: iron walls between dark posts, a striped sill and a fire door that hangs over it.
 for (const s of sides) for (const z of [-4.5, 4.5]) box('slate', s * 6.5, 1, z, 4, 2, 4)
 tub('bolted', 2, 16, 8, 12, {inside: 'lining', top: 'steel:2'})
 band('hazard', 2, 18, 2, 14, 1)
 for (const s of sides) for (const z of [-5.5, 5.5]) box('post', s * 7.5, 6.5, z, 3, 5, 3)
 band('slate', 9, 18, 1, 14, 1)
 box('door', 0, 5.5, -7, 12, 9, 2)
 for (const s of sides) {
  box('enamel', s * 8, 6.5, 0, 1, 5, 8)
  for (const z of [-2.5, 2.5]) box('steel', s * 9, 8, z, 1, 1, 2)
  // Hinge barrels sit on the axis of the lid.
  box('steel', s * 5, 10, 7, 3, 2, 2)
 }
 box('grate', 0, 6.5, 6.4, 10, 4, 1)
 // The hoard steps up toward the back, where it shows over the rim, and stays when the loot flies out.
 box('coins', 0, 5, 0, 12, 4, 8)
 box('coins', -2.5, 7.5, -.5, 7, 1, 7)
 box('coins', 3.5, 8, 2.5, 5, 2, 3)
 for (const y of [7.8, 9.8]) ingot('ingot', -2.5, y, 3, 2, 6, {yaw: 90})

 // The wheel is thin, so the fire shows between its dark spokes. The knobs rest on the door frame.
 lock(0, 5.5, -8.5)
 box('slate', 0, 5.5, -8.5, 8, 1, 1)
 box('slate', 0, 5.5, -8.5, 1, 8, 1)
 for (const s of sides) {
  box('red:4', s * 4.5, 5.5, -8.6, 1, 2, 2)
  box('red:4', 0, 5.5 + s * 4.5, -8.6, 2, 1, 2)
 }
 box('hub', 0, 5.5, -8.8, 3, 3, 2)
 // Toggle clamps hold the lid until the click.
 for (const s of sides) {
  bone('clamp_' + hand(s), s * 7.5, 8, -7.5)
  box('steel:4', s * 7.5, 9.5, -7.5, 2, 4, 1)
  box('red:4', s * 7.5, 8, -7.8, 2, 2, 1)
  bone('handle_' + hand(s), s * 9.5, 8, 0)
  for (const z of [-2.5, 2.5]) box('slate:4', s * 9.5, 6.5, z, 1, 3, 1)
  box('slate:4', s * 9.5, 5, 0, 1, 1, 6)
 }

 lid(10, 7)
 band('steel', 10, 18, 2, 14, 2, {inside: 'lining'})
 band('enamel', 12, 16, 2, 12, 2, {inside: 'lining'})
 box('enamel', 0, 14.5, 0, 16, 1, 12, {skin: {bottom: 'vault'}})
 box('slate', -1.5, 15.5, 0, 7, 1, 8)
 box('grate:5', -1.5, 16.5, 0, 6, 1, 5)
 for (const s of sides) {
  box('belt', s * 6.5, 15.4, 0, 2, 1, 13)
  for (const z of [-6.4, 6.4]) box('belt', s * 6.5, 13.5, z, 2, 3, 1)
 }
 box('copper', 3.8, 16.5, 3, 3, 3, 3)
 spot('fx_chimney', 3.8, 19.5, 3)
 bone('cap', 3.8, 18, 3, 'lid')
 box('flue', 3.8, 18.5, 3, 2, 1, 2)

 // Each piece leaves from the corner below its target and the top ones go first, so no paths cross.
 // The targets frame the sunburst in the lid.
 loot('gear', -2.5, 13, 0, [-7.5, 22, -1], {delay: 0, time: .7, turns: 1, toss: 1.4, grow: 1.15, amp: .5, phase: .62, swing: 12, tilt: [-74, -12, 0]})
 disc('steel:1', -2.5, 13, 0, 5, {cut: 1})
 ring('steel:4', -2.5, 13, 0, 3, {w: 1, twist: 22.5})
 box('bore', -2.5, 13, 0, 3, 2, 3)
 // The hammer stands in the coins, head up.
 loot('hammer', 3.5, 9.5, 2.5, [7.8, 22, -.5], {delay: .14, time: .7, turns: 0, toss: .4, grow: 1.1, amp: .4, phase: .8, swing: 8, tilt: [0, 14, -38]})
 box('metal:cream:2', 3.5, 7.9, 2.5, 1, 6, 1)
 box('slate:3', 3.5, 12.4, 2.5, 3, 3, 3)
 for (const s of sides) box('steel:4', 3.5 + s * 2, 12.4, 2.5, 1, 3, 3)
 loot('bars', -2.3, 9.9, -1.5, [-5, 14.8, -2], {delay: .24, time: .7, turns: 0, toss: 1.2, grow: 1.05, amp: .4, swing: 7, tilt: [12, 20, 0]})
 for (const s of sides) ingot('ingot', -2.3 + s * 1.6, 8.5, -1.5, 3, 5)
 ingot('ingot', -2.3, 10.5, -1.5, 3, 5)
 loot('ember_gem', 3.5, 9.8, -1.5, [6, 14.4, -2.5], {delay: .36, time: .7, turns: 1, toss: 1.4, grow: 1.15, amp: .6, phase: .3, orbit: 1})
 box('glow:ember:5', 3.5, 9.8, -1.5, 3, 3, 3, {roll: 45, pitch: 35})
 box('steel:4', 3.5, 9.8, -1.5, 4, 1, 4)

 // The core burns inside a steel cage while a striped ring turns around it.
 topper(0, 23.5, 0, {to: [0, 30.5, -1], hover: .7, sway: 20, grow: 1.1})
 box('red', 0, 27, 0, 6, 1, 6)
 box('steel:4', 0, 28, 0, 4, 1, 4)
 box('red', 0, 20, 0, 6, 1, 6)
 box('steel:4', 0, 19, 0, 4, 1, 4)
 for (const s of sides) for (const z of sides) box('steel:4', s * 2.5, 23.5, z * 2.5, 1, 6, 1)
 bone('core', 0, 23.5, 0, 'topper')
 box('glow:ember:5', 0, 23.5, 0, 4, 4, 4)
 spin('y', 1)
 bone('gyro', 0, 23.5, 0, 'topper')
 ring('stripe_light', 0, 23.5, 0, 6.5, {alternate: 'stripe_dark', deep: 2, thick: 1})
 spin('y', -1)
}

export function key({box, disc, ring}) {
 ring('steel:4', 0, -4, 0, 3.2, {axis: 'z', w: 1, thick: 2, deep: 1})
 disc('red:4', 0, -4, 0, 6, {axis: 'z', deep: 2, cut: 1})
 box('steel:4', 0, -4, 0, 3, 3, 3)
 box('glow:ember:5', 0, -4, 0, 2, 2, 4)
 box('steel:4', 0, -.5, 0, 3, 1, 3)
 box('hazard', 0, 1, 0, 2, 2, 2)
 box('steel', 0, 4.5, 0, 2, 5, 1)
 box('steel:4', 2, 6, 0, 2, 2, 1)
 box('steel:4', 2, 3.5, 0, 2, 1, 1)
}
export const icon = {
 keys: {r: red[4], R: red[5], q: red[2], s: steel[4], S: steel[5], d: steel[2], o: 'fa8e16', y: 'fed84a', c: cream[4], k: iron[1]},
 rows: `
................
....SS..........
..S.rr.S........
..srRRrs........
.SrRyyRrS.......
.SrRyoRqs.......
..srRRqd........
..s.rqdSs.......
....Ss.ccd......
......dcksS.....
.......dksSd....
.........dsSd...
..........dsSSs.
...........dsdss
..........Sss.d.
...........d....`
}

const {click, slam} = beats
export const motion = {
 lid: {stop: .56, over: 2.4, rebound: 2.4},
 fx: {idle: [[.5, 'dust', 'fx_chimney'], [2.1, 'dust', 'fx_chimney']]},
 // Pressure lifts the chimney cap just before each puff.
 idle(p, t) {
  for (const at of [.5, 2.1]) p.move('cap', 0, .8 * bump(t, at - .15, at + .25))
 },
 unlock(p, t) {
  for (const s of sides) p.turn('clamp_' + hand(s), 0, 0, -s * 96 * back(ramp(t, click, click + .24), 1.5))
 },
 open(p, t) {
  for (const s of sides) p.turn('clamp_' + hand(s), 0, 0, -s * (96 + 7 * ring(t, .5, 3, 5)))
 },
 opened(p) {
  for (const s of sides) p.turn('clamp_' + hand(s), 0, 0, -s * 96)
 },
 close(p, t) {
  for (const s of sides) p.turn('clamp_' + hand(s), 0, 0, -s * (96 * (1 - slow(ramp(t, slam + .06, slam + .28), 2)) + 9 * bump(t, slam + .28, slam + .42)))
 },
 hit(p, t) {
  for (const s of sides) p.turn('clamp_' + hand(s), 0, 0, -s * 14 * Math.abs(ring(t, .02, 3, 9)))
 }
}
