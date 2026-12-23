import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, bounce, hit, death, two} from '../beats.mjs'
import {stride, ring} from '../limbs.mjs'
import {gait, stand, pair, blow} from '../gait.mjs'
import {ramps, cluster, clamp, rim, shade, scarlet, linen, gold, jade} from '../pigments.mjs'
import {spiral} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {abs, max, round, hypot, sqrt, sin, cos, atan2, asin, PI} = Math
const degrees = angle => angle * 180 / PI

// Boxes laid from one point to another: `dangle` turns the height of a box along the line, `point` its depth.
const middle = (a, b) => a.map((v, i) => (v + b[i]) / 2)
const span = (a, b) => hypot(...a.map((v, i) => v - b[i]))
const dangle = (a, b) => ({pitch: degrees(asin((a[2] - b[2]) / span(a, b))), roll: degrees(atan2(b[0] - a[0], a[1] - b[1]))})
const point = (a, b) => ({pitch: degrees(asin((b[1] - a[1]) / span(a, b))), yaw: degrees(atan2(a[0] - b[0], a[2] - b[2]))})
const orbit = (yaw, x, y, z) => [x * cos(yaw * PI / 180) + z * sin(yaw * PI / 180), y, z * cos(yaw * PI / 180) - x * sin(yaw * PI / 180)]
const toward = (a, b, far) => a.map((v, i) => v + (b[i] - v) * far / span(a, b))

// Porcelain lit in courses from the rim down, with a few cooler patches so that no course is one flat tone.
const glaze = (f, courses) => {
 if (f.side > 3) return ramps.linen[3 + (cluster(f.x, f.y, f.W, f.H, f.side, 3) > .5 ? 1 : 0)]
 return ramps.linen[courses[f.y] - (cluster(f.x, f.y, f.W, f.H, f.side, 3) > .78 ? 1 : 0)]
}

const grip = [19.2, 25, -8], palm = [-6.7, 28.4, -8.2]
const arms = {
 left: {shoulder: [7, 32, .5], elbow: [12.6, 23.6, 2.5], wrist: [17, 24.8, -4.6]},
 right: {shoulder: [-7, 32, .5], elbow: [-12.4, 24.4, 1.5], wrist: [-7.8, 27.6, -6.4]}
}

// The left arm puts its fist on the world point `hand`, and the staff in it turns like any part. `slide` pushes the shaft
// that far up through the fist. Call it after posing the body.
function wield(p, hand, {pitch = 0, yaw = 0, roll = 0, slide = 0} = {}) {
 p.reach('arm_left', 'forearm_left', grip, hand, {bend: -1, yaw: true})
 p.level('staff', pitch, yaw, roll)
 if (slide) p.move('staff', ...p.local('forearm_left', toward(hand, p.world('staff', [grip[0], 62, grip[2]]), slide)).map((v, i) => v - grip[i]))
}
// The same for a staff that stands on the world point `foot`: it leans toward the fist, which holds it at its usual height.
function plant(p, foot, x = 0, z = 0) {
 const across = grip[0] + x - foot[0], along = grip[2] + z - foot[2], tilt = hypot(across, along) / grip[1]
 const hand = [grip[0] + x, foot[1] + 2 * tilt + grip[1] * sqrt(1 - tilt * tilt), grip[2] + z]
 wield(p, hand, dangle(hand, [foot[0], foot[1] + 2 * tilt, foot[2]]))
}
// Where a part that has left its bone lies in the world: `at` is the place of its pivot.
function lay(p, name, parent, pivot, at, pitch = 0, yaw = 0, roll = 0) {
 p.level(name, pitch, yaw, roll)
 p.move(name, ...p.local(parent, at).map((v, i) => v - pivot[i]))
}
const mix = (a, b, amount) => a.map((v, i) => v + (b[i] - v) * amount)
// The stance every clip starts from: a slight stoop, the bowl level, both feet and the staff on the floor.
function stoop(p, more = 0) {
 p.turn('chest', -4 - more)
 p.turn('head', 4 + more)
}
// Key poses: every row is a moment followed by its values, and each value eases from row to row.
function score(u, ...rows) {
 const next = max(1, rows.findIndex(([at]) => at >= u)), [from, ...a] = rows[next - 1], [to, ...b] = rows[next]
 return a.map((v, i) => v + (b[i] - v) * smooth((u - from) / (to - from)))
}
// Leads the right fist from its place before the belly toward a world point, around the outside of the beard.
function stroke(p, goal, amount) {
 const from = p.world('forearm_right', palm), out = 4 * amount * (1 - amount)
 p.reach('arm_right', 'forearm_right', palm, from.map((v, i) => v + (goal[i] - v) * amount - [4, 4, 4][i] * out), {bend: -1, yaw: true})
 const {elbow, wrist} = arms.right
 p.move('sleeve_right', ...toward(elbow, wrist, -2 * amount).map((v, i) => v - elbow[i]))
}
// Cloth that lies on other cloth: the stole rides on both front panels, the tails of the sash on the rear one.
function cloth(p, left, right, rear) {
 p.turn('hem_left', left)
 p.turn('hem_right', right)
 p.turn('stole', max(left, right) + .5)
 p.turn('hem_rear', -rear)
 p.turn('sash', -rear - .5)
}

export default {
 id: 'noodle_sage',
 story: 'A hermit who answers every question with lunch. The broth in the bowl is older than the mountain road.',
 role: 'Creature', health: 60, collision: {width: 1.2, height: 3.6}, yaw: .36, pitch: .2,
 build({bone, box, drum, wall, gaze}) {
  const hang = (paint, from, to, w, d, more = 0) => box(paint, ...middle(from, to), w, round(span(from, to) + more), d, dangle(from, to))
  const beam = (paint, from, to, w, h, more = 0) => box(paint, ...middle(from, to), w, h, round(span(from, to) + more), point(from, to))

  bone('heart', 0, 19, 0, null)
  box('obi', 0, 20.5, 0, 17, 5, 15)
  box('cord', 0, 20.8, 0, 18, 1, 16)
  bone('chest', 0, 21, 0)
  box('robe', 0, 28, .5, 14, 12, 11)
  box('robe', 0, 25, -1, 15, 5, 12)
  box('yoke', 0, 32.6, .5, 17, 4, 12)
  box('cream', 0, 35, 0, 10, 3, 10)
  for (const s of sides) box('cream', s * 2.6, 28.5, -5.6, 3, 13, 1, {roll: s * 20})

  bone('skirt', 0, 19, 0)
  box('robe', 0, 14, 0, 14, 11, 12)
  for (const s of sides) {
   box('robe', s * 7.6, 13, 0, 2, 13, 13, {roll: s * 13})
   box('hem', s * 9, 7.5, 0, 3, 3, 14, {roll: s * 13})
  }
  bone('hem_rear', 0, 19, 6.5, 'skirt')
  box('robe', 0, 13, 7.6, 15, 13, 2, {pitch: -13})
  box('hem', 0, 7.5, 9, 16, 3, 3, {pitch: -13})
  for (const s of sides) {
   bone('hem_' + side(s), s * 4, 19, -6.5, 'skirt')
   box('robe', s * 4, 13, -7.6, 8, 13, 2, {pitch: 13})
   box('hem', s * 4.3, 7.5, -9, 8, 3, 3, {pitch: 13})
  }
  bone('stole', 0, 20, -7.4, 'skirt')
  box('stole', 0, 13.2, -9.8, 9, 14, 1, {pitch: 13})
  bone('sash', 0, 21, 7)
  box('silkred', 0, 20.3, 8.4, 5, 5, 3)
  for (const s of sides) {
   box('silkred', s * 4.6, 21.2, 8.6, 6, 4, 2, {roll: s * 22})
   hang('sashtail', [s * 1.6, 20, 8.6], [s * 4, 8, 11.6], 4, 1)
  }
  bone('gourd', 1, 34, 6, 'chest')
  box('gourd', 1.4, 25.4, 9.6, 10, 8, 7, {roll: 16})
  box('gourd', 1.4, 25.4, 9.8, 8, 9, 8, {roll: 16})
  box('gourd', -.7, 32.1, 9.4, 6, 5, 6, {roll: 16})
  box('cord', .1, 29.4, 9.4, 5, 2, 5, {roll: 16})
  box('silkred', -1.6, 35.2, 9.4, 3, 3, 3, {roll: 16})

  for (const s of sides) {
   bone('leg_' + side(s), s * 3.6, 15, 0)
   box('bark', s * 3.6, 12, 0, 5, 7, 6)
   bone('shin_' + side(s), s * 3.6, 8.5, -.6, 'leg_' + side(s))
   box('bark', s * 3.6, 7.6, 0, 4, 12, 5)
   bone('paw_' + side(s), s * 3.6, 3.5, .4, 'shin_' + side(s))
   box('cream', s * 3.6, 2.95, -1, 5, 3, 8)
   box('silkred', s * 3.6, 3.25, -2.4, 6, 3, 2)
   box('geta', s * 3.6, 1.5, -1.2, 6, 1, 10)
   for (const z of [-3.4, 1.6]) box('geta', s * 3.6, .5, z, 5, 1, 2)
  }

  for (const s of sides) {
   const name = side(s), {shoulder, elbow, wrist} = arms[name]
   bone('arm_' + name, ...shoulder, 'chest')
   hang('wide_sleeve', shoulder, elbow, 7, 7, 3)
   bone('forearm_' + name, ...elbow, 'arm_' + name)
   beam('wide_sleeve', elbow, wrist, 6, 7, 2)
   if (s > 0) box('paw', ...grip, 5, 5, 5)
   else beam('paw', toward(elbow, wrist, 8), toward(elbow, wrist, 13), 5, 5)
   bone('sleeve_' + name, ...toward(elbow, wrist, 5), 'forearm_' + name)
   const [x, y, z] = toward(elbow, wrist, 4), {yaw} = point(elbow, wrist)
   box('bell', x, y - 4.1, z, 5, 8, 9, {yaw})
   const [X, Y, Z] = toward(elbow, wrist, 7.8)
   box('cuff', X, Y - 3, Z, 7, 13, 2, {yaw})
  }

  bone('staff', ...grip, 'forearm_left')
  const [gx, , gz] = grip
  box('shaft', gx, 33, gz, 3, 62, 3)
  box('gold', gx, 1.5, gz, 4, 3, 4)
  box('lacquer', gx, 63, gz, 4, 8, 4)
  box('shaft', gx + 3.4, 54, gz + .4, 3, 20, 3, {roll: -16})
  box('lacquer', gx + 6.6, 64.5, gz + .4, 4, 7, 4, {roll: -16})
  box('binding', gx + .8, 44, gz, 7, 3, 5, {roll: 7})
  box('binding', gx + 1.2, 47.4, gz + .3, 8, 3, 5, {roll: -5})
  box('wrap', gx, 25, gz, 4, 13, 4)
  bone('tassel', gx + 4.8, 43, gz, 'staff')
  box('silkred', gx + 4.8, 41.5, gz, 1, 4, 1)
  box('jadedisc', gx + 4.8, 38.5, gz, 4, 3, 2)
  box('thread', gx + 4.8, 33.5, gz, 3, 8, 3)

  bone('head', 0, 36, 0, 'chest')
  drum('bowlfoot', 0, 37.5, 0, 14, 3)
  drum('bowlbase', 0, 41, 0, 22, 4)
  drum('bowl', 0, 48.5, 0, 30, 11)
  wall('brim', 0, 54, 0, 15.2, 3, 2)
  drum('broth', 0, 55, 0, 28, 2)
  box('visage', 0, 48, -15.3, 14, 8, 1)
  for (const [y, w] of [[52.4, 15], [43.8, 15]]) box('gold', 0, y, -15.4, w, 1, 2)
  gaze('head', 4, 48, -16, {lid: 'iron'})
  bone('noodles', 0, 56, 0, 'head')
  for (let i = 0; i < 8; i++) box('noodle', ...orbit(i * 45 + 12, 0, 57 + i % 2 * .6, -9.4), 9, 3, 3, {yaw: i * 45 + 12, pitch: 8})
  for (let i = 0; i < 4; i++) box('noodle', ...orbit(i * 90 - 20, 0, 59.4 + i % 2 * .5, -4.6), 9, 3, 4, {yaw: i * 90 - 20})
  for (const [yaw, drop] of [[113, 10], [-111, 8], [159, 6]]) {
   for (const s of sides) {
    box('noodle', ...orbit(yaw, s * 2.6, 57.6, -14.4), 3, 2, 7, {yaw})
    box('noodle', ...orbit(yaw, s * 2.6, 57.3 - drop / 2, -18.2), 3, drop, 2, {yaw})
   }
   box('noodle', ...orbit(yaw, 0, 57 - drop, -18.5), 4, 3, 2, {yaw})
  }
  box('nori', 8, 63.5, 1.6, 11, 12, 1, {roll: -10, pitch: -8, yaw: -8})
  bone('egg', 6, 60, -5, 'noodles')
  for (const [w, y, d] of [[12, 61.5, 8], [8, 61.9, 12]]) box('eggwhite', 7, y, -6, w, 2, d, {pitch: -38, yaw: -10})
  box('yolk', 7, 62.6, -7, 6, 2, 6, {pitch: -38, yaw: -10})
  bone('scallion', -4, 60, 3, 'noodles')
  for (const [x, y, z, roll, pitch] of [[-9, 62, 2, 18, 4], [-5, 64, 4, 6, -4], [-1, 63, 2, -8, 6], [-5.5, 61.5, -1.4, 8, 14]]) box('scallion', x, y, z, 4, 9, 4, {roll, pitch})
  for (const s of sides) {
   bone('brow_' + side(s), s * 2, 54, -16.6, 'head')
   box('noodle', s * 5.4, 53, -17, 8, 3, 3, {roll: -s * 16})
   hang('noodle', [s * 9.4, 52.6, -16.4], [s * 11.2, 46.4, -14.8], 3, 3)
   bone('whisker_' + side(s), s * 1.6, 43.6, -16.6, 'head')
   beam('noodle', [s * 1.4, 43.4, -17], [s * 8, 41, -17], 3, 3, 1)
   beam('noodle', [s * 8, 41.2, -17], [s * 13, 36.6, -15.4], 3, 3, 1)
   bone('whisker_tip_' + side(s), s * 13, 36.8, -15.4, 'whisker_' + side(s))
   beam('noodle', [s * 12.6, 37, -15.4], [s * 16.4, 35.6, -14], 3, 3, 1)
   hang('noodle', [s * 16.4, 35, -14], [s * 17.6, 40, -14], 3, 3, 1)
   bone('beard_' + side(s), s * 2.4, 43, -15.6, 'head')
   hang('noodle', [s * 1.8, 43, -16], [s * 1.8, 34, -12.9], 3, 2, 1)
   hang('noodle', [s * 5, 42.6, -15], [s * 5.4, 35, -12], 3, 2, 1)
   bone('beard_tip_' + side(s), s * 3, 34, -12.2, 'beard_' + side(s))
   hang('noodle', [s * 2.1, 34, -12.7], [s * 2.1, s > 0 ? 17 : 20, -11], 3, 2, 1)
   hang('noodle', [s * 5.4, 35, -12], [s * 4.9, s > 0 ? 27 : 24, -10.6], 3, 2, 1)
  }
 },
 coats: {
  noodle(f) {
   const {x, y, W, H} = f, [far, across, wide] = H >= W ? [y, x, W] : [x, y, H]
   if (W < 4 && H < 4) return ramps.gold[rim(f) ? 5 : 3]
   if (across === wide - 1) return ramps.gold[(far + W) % 9 < 2 ? 2 : 3]
   return ramps.gold[across === 0 === ((far + H + f.side * 3) % 11 > 2) ? 5 : 4]
  },
  robe(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return shade('jade', 1, f)
   const fold = [3, 2, 2, 1, 2, 3, 2, 2, 1][(x + side * 4 + W) % 9], worn = cluster(x, y, W, H, side, 3) > .74
   return ramps.jade[max(0, fold + (worn ? 1 : 0) - (y > H - 4 ? 1 : 0) + (y === 0 ? 1 : 0))]
  },
  yoke: f => f.side < 4 && f.y === f.H - 1 ? gold(f) : jade(f),
  hem: f => f.side < 4 && f.y === 0 ? gold(f) : ramps.linen[f.y === f.H - 1 ? 3 : cluster(f.x, f.y, f.W, f.H, f.side) > .7 ? 4 : 5],
  obi: ({x, y, H, side}) => ramps.ink[side > 3 ? 1 + (x + y) % 2 : y === 0 ? 4 : y === H - 1 ? 1 : (x + y) % 4 ? 2 : 3],
  cord: ({x, y}) => ramps.gold[[2, 4, 3][(x + y) % 3]],
  silkred: f => shade('scarlet', 3, f, {grain: .3}),
  sashtail(f) {
   const {x, y, H} = f
   if (y > H - 3) return ramps.gold[y === H - 1 ? 2 : 4]
   return ramps.scarlet[[4, 3, 2, 3][x % 4] - (y < 2 ? 1 : 0)]
  },
  wide_sleeve(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return scarlet(f)
   return ramps.scarlet[[3, 4, 3, 3, 2, 3, 2][(x + side) % 7] + (y === 0 || cluster(x, y, W, H, side, 3) > .8 ? 1 : 0)]
  },
  bell(f) {
   const {x, y, W, H, side} = f
   if (side % 2 === 0 && side < 4 && x > 1 && x < 7 && y > 1 && y < 7 && spiral(x - 2, y - 2)) return ramps.linen[4]
   return ramps.scarlet[y === H - 1 ? 1 : cluster(x, y, W, H, side) > .74 ? 3 : 2]
  },
  cuff(f) {
   const {x, y, side} = f
   if (side === 1 && rim(f) > 0) return ramps.scarlet[y > 8 ? 0 : 1]
   return ramps.linen[side > 3 ? 4 : (x + y) % 5 === 0 ? 4 : 5]
  },
  stole(f) {
   const {x, y, H} = f
   if (y === H - 1) return gold(f)
   if (rim(f) === 0) return ramps.linen[y % 4 ? 5 : 4]
   if (x > 1 && x < 7 && (spiral(x - 2, y - 2) || spiral(x - 2, y - 8, 5, true))) return ramps.scarlet[y < 8 ? 4 : 3]
   return linen(f)
  },
  gourd(f) {
   const {x, y, W, H, side} = f
   if (side === 3 && W === 8) {
    const mark = abs(x - 3.5) + abs(y - 4)
    if (mark < 3.8) return mark > 2.8 ? ramps.gold[4] : ramps.scarlet[y < 4 ? 4 : 3]
   }
   return ramps.bay[clamp(5.2 - hypot(x - W * .3, y - H * .3) * .45 + cluster(x, y, W, H, side) - .5, 5)]
  },
  geta: f => ramps.wood[f.side > 3 ? [4, 3, 5, 4, 3, 4][f.x % 6] : f.y ? 2 : 3 + f.x % 2],
  shaft(f) {
   const {x, y, W, side} = f
   return ramps.bamboo[(x === 0 ? 6 : x === W - 1 ? 4 : 5) - (cluster(x, y / 4, W, 9, side) > .8 ? 1 : 0)]
  },
  lacquer: f => f.side < 4 && (f.y === f.H - 1 || f.y === f.H - 3) ? ramps.gold[f.y === f.H - 1 ? 3 : 4] : scarlet(f),
  binding: ({x, y, H, side}) => ramps.scarlet[side > 3 ? 2 + (x + y) % 2 : y === H - 1 ? 1 : (y ? 4 : 5) - (x % 4 === 3 ? 1 : 0)],
  wrap: ({x, y, side}) => ramps.linen[side > 3 ? 4 - (x + y) % 2 : y % 2 ? 2 : 5 - (x === 3 ? 1 : 0)],
  thread: ({x, y}) => y === 0 ? ramps.gold[4] : ramps.scarlet[x % 2 ? 4 : 2 + (y > 5 ? 0 : 1)],
  bowl(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return ramps.linen[2 + (x + y) % 2]
   if (W === 12 && x > 2 && x < 10 && y > 1 && y < 9 && spiral(x - 3, y - 2, 7)) return ramps.scarlet[y < 5 ? 4 : 3]
   return glaze(f, [2, 4, 5, 5, 5, 5, 5, 5, 4, 4, 3])
  },
  bowlbase: f => glaze(f, [2, 4, 4, 3]),
  bowlfoot: f => f.side < 4 && f.y === 1 ? scarlet(f) : glaze(f, [2, 4, 4]),
  brim: f => f.side < 4 && f.y === 2 ? ramps.gold[f.x % 5 ? 3 : 4] : glaze(f, [5, 5, 4]),
  broth: f => ramps.gold[cluster(f.x, f.y, f.W, f.H, 5, 3) > .7 ? 3 : cluster(f.x, f.y, f.W, f.H, 5, 3) < .2 ? 1 : 2],
  nori: f => f.side % 2 && f.side < 4 && rim(f) ? ramps.jade[cluster(f.x, f.y, f.W, f.H, f.side) > .6 ? 1 : 0] : ramps.iron[(f.x + f.y) % 3 ? 1 : 2],
  scallion(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return rim(f) ? ramps.stalk[1] : ramps.stalk[5]
   return ramps.stalk[clamp([4, 5, 4, 3][x % 4] - (y > H - 3 ? 1 : 0) + (cluster(x, y, W, H, side) > .8 ? -1 : 0), 5)]
  },
  visage(f) {
   return f.side !== 1 || rim(f) === 0 ? ramps.iron[(f.x + f.y) % 3 ? 1 : 2] : ramps.iron[(f.x * 3 + f.y) % 5 ? 0 : 1]
  }
 },
 motion: {
  dangles: {
   whisker_left: {hz: 2.1, fade: .22, limit: 9, death: {fade: .5}}, whisker_right: {hz: 2.3, fade: .22, limit: 9, death: {fade: .5}},
   whisker_tip_left: {hz: 3, fade: .2, limit: 16, death: {fade: .5}}, whisker_tip_right: {hz: 3.3, fade: .2, limit: 16, death: {fade: .5}},
   beard_left: {hz: 1.7, fade: .3, limit: [12, 1.5, 6]}, beard_right: {hz: 1.5, fade: .3, limit: [12, 1.5, 6]},
   beard_tip_left: {hz: 1.9, fade: .25, limit: [14, 2, 6]}, beard_tip_right: {hz: 2.2, fade: .25, limit: [14, 2, 6]},
   tassel: {hz: 1.2, fade: .14, hang: true, limit: [40, 40, 25], lunge: {limit: [115, 115, 10], hz: 2, fade: .5}}, gourd: {hz: 1.9, fade: .3, limit: [1, 5, 4]},
   egg: {hz: 3.6, fade: .3, limit: 5}, scallion: {hz: 3, fade: .24, limit: 7, death: {hz: 5, fade: .6}},
   sleeve_left: {hz: 3.4, fade: .6, hang: true, limit: [1, 45, 8], death: {hang: false, hz: 6, fade: .8, limit: 6}}, sleeve_right: {hz: 2.3, fade: .5, hang: true, limit: [2, 20, 4]}
  },
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.3, loop: true, pace: true},
   {key: 'lunge', length: 1.8, trigger: true}, {key: 'tap', length: 2.6, gesture: true}, hit(), death(2.6)
  ],
  idle(p, u, t) {
   const air = breath(u), hand = hold(u, .07, .19, .42, .54), down = smooth((u - .2) / .21), shift = hold(u, .5, .62, .82, .97)
   const nod = hold(u, .6, .645, .655, .7) + .7 * hold(u, .71, .75, .76, .81)
   p.move('heart', -.9 * shift, -.5 + .5 * air)
   p.turn('heart', 0, 0, 1.2 * shift)
   stoop(p, 2 * hand - 1.4 * air)
   p.turn('chest', 0, -9 * hand)
   p.turn('head', -3 * hand - 6 * nod, 5 * hand, 3 * hand - 1.2 * shift)
   for (const s of sides) p.turn('whisker_tip_' + side(s), 0, 0, -s * 5 * wave(u, s * .12))
   for (const s of sides) p.turn('beard_' + side(s), 0, 0, 4 * hand)
   p.turn('whisker_right', 0, 0, -6 * hand)
   p.turn('tassel', 4 * wave(u, .1, 3), 0, 6 * wave(u, .3, 2))
   cloth(p, 1.5 * air, 1.5 * air, 1.5 * air)
   stand(p, two)
   plant(p, [grip[0], 0, grip[2] - 1])
   stroke(p, p.world('head', [-8, 31 - 8.5 * down, -18.4 + 2.2 * down]), hand)
   p.shut(hold(u, .19, .205, .4, .415))
   p.blink(t, 3.4)
  },
  walk(p, u) {
   const travel = 13, duty = .6, step = wave(u, -.25), stick = stride(u, .47, .5), knee = delay => 5 + 9 * wave(u, delay)
   p.move('heart', 1.1 * wave(u, .05), -.9 - .7 * cos(4 * PI * (u - .07)))
   p.turn('heart', -3, 5 * step, -1.6 * wave(u, .05))
   p.turn('chest', -6, -9 * step, 2.4 * wave(u, .08))
   p.move('head', 0, .35 * cos(4 * PI * (u - .07)))
   p.level('head', 0, -2 * step)
   cloth(p, knee(.67), knee(.17), 3 + 3 * wave(u, .2, 2))
   gait(p, u, {legs: two, order: pair, duty, travel, rise: 1.5, peel: 32, toe: 12})
   p.turn('arm_right', 3 + 5 * step, 0, -3)
   p.turn('forearm_right', 4 * wave(u, -.18))
   plant(p, [grip[0] + .6, 2.6 * stick.rise, grip[2] - 4 - travel * .5 / duty / 2 * stick.reach], .4, -1.5 - 2.6 * stick.reach)
  },
  lunge(p, u, t) {
   const draw = hold(u, .06, .27, .36, .43), go = hold(u, .36, .44, .62, .78), step = hold(u, .35, .44, .64, .76)
   const flung = hold(u, .36, .46, .66, .9), swish = hold(u, .33, .4, .68, .82)
   const knock = ring(t, 1.66, 4, 8), jar = ring(t, .8, 7, 9)
   const [x, y, z, pitch, yaw, slide] = score(u,
    [0, ...grip, 0, 0, 0], [.12, 21.6, 27, -8.4, -22, 12, 0], [.27, 23, 27, -1, -88, 8, -4], [.36, 23, 27, 1, -91, 8, -5],
    [.44, 18, 26.4, -29, -92, 20, 9], [.48, 18, 26.4, -27.5, -92, 20, 7], [.62, 18, 26.4, -27.5, -91, 20, 7],
    [.76, 23, 27, -14, -58, 14, 0], [.88, 20.4, 26, -11, 0, 4, 0], [.93, ...grip, 0, 0, 0], [1, ...grip, 0, 0, 0])
   p.move('heart', -1.2 * draw + .6 * go, -1.2 * draw - 2.2 * go - .5 * knock, 3 * draw - 7 * go)
   p.turn('heart', 2 * draw - 3 * go, -8 * draw + 12 * go)
   stoop(p, 3 * go)
   p.turn('chest', 0, -10 * draw + 10 * go)
   p.level('head', 2 * draw - 5 * go, -3 * draw + 8 * go)
   p.turn('arm_right', -9 * draw - 44 * go, 0, -8 * draw - 42 * flung)
   p.turn('forearm_right', -4 * draw - 30 * go, 10 * draw + 34 * flung)
   for (const s of sides) p.turn('beard_' + side(s), 6 * draw + 9 * go)
   cloth(p, 32 * swish, 10 * swish, 4 * draw + 10 * go)
   stand(p, two, {
    leg_left: {z: -10 * step, y: 2 * (bounce(u, .4, .05) + bounce(u, .7, .06)), pitch: 10 * bounce(u, .41, .04)},
    leg_right: {yaw: 7 * step}
   })
   wield(p, [x, y, z], {pitch: pitch + 3 * jar, yaw, slide})
   p.shut(.5 * hold(u, .12, .2, .3, .36))
  },
  tap(p, u, t) {
   const raps = [.335, .515], raised = 5.4 * hold(u, .08, .24, .3, raps[0]) + 4 * hold(u, .39, .465, .48, raps[1])
   const sum = beat => raps.reduce((all, at, i) => all + (1 - .2 * i) * beat(at), 0)
   const jar = sum(at => ring(t, at * 2.6, 5, 7)), sink = sum(at => bounce(u, at + .02, .05)), wise = hold(u, .6, .69, .8, .96)
   p.move('heart', .8 * raised / 7, -.5 + .05 * raised - 1.3 * sink)
   p.turn('heart', 0, 0, -.35 * raised)
   stoop(p, 2.5 * sink - .3 * raised)
   p.turn('chest', 0, .7 * raised + 6 * wise)
   p.turn('head', .5 * raised - 5 * sink + 3 * wise, -.8 * raised - 9 * wise, .5 * raised + 5 * wise)
   p.move('noodles', 0, .9 * sum(at => bounce(u, at + .035, .035)))
   p.move('egg', 0, 3 * sum(at => bounce(u, at + .055, .045)))
   p.move('scallion', 0, 3.6 * sum(at => bounce(u, at + .07, .05)))
   p.turn('scallion', 0, 0, 5 * jar)
   for (const s of sides) {
    p.move('brow_' + side(s), 0, 1.3 * wise + .7 * jar)
    p.turn('whisker_' + side(s), 0, 0, -s * 9 * jar)
    p.turn('whisker_tip_' + side(s), 0, 0, -s * 14 * jar)
   }
   p.turn('arm_right', 18 * wise, 0, -4 * wise)
   p.turn('forearm_right', 12 * wise, 24 * wise)
   cloth(p, 3 * sink, 3 * sink, 3 * sink)
   stand(p, two)
   plant(p, [grip[0] + .2 * raised, raised, grip[2] - 1 - 1.2 * raised], .2 * raised, -1 - .3 * raised)
   p.shut(max(hold(u, .29, .32, .36, .4), hold(u, .48, .505, .56, .6)))
  },
  hit(p, u) {
   const k = blow(u), step = hold(u, .02, .16, .55, .92), late = blow(unit(u - .1))
   p.move('heart', -.5 * k, -.5 - .9 * max(0, k), 3 * k)
   p.turn('heart', 6 * k, -4 * k)
   stoop(p)
   p.turn('chest', 5 * k, -5 * k)
   p.turn('head', 12 * k, 7 * k, 5 * k)
   p.move('noodles', 0, 1.2 * bounce(u, .22, .2))
   p.move('egg', 0, 4 * bounce(u, .34, .28))
   p.move('scallion', 0, 5 * bounce(u, .4, .32))
   for (const s of sides) p.turn('beard_' + side(s), 10 * late)
   p.turn('arm_right', 12 * late, 0, -12 * late)
   p.turn('forearm_right', 0, 14 * late)
   cloth(p, 12 * late, 16 * late, 4 * k)
   stand(p, two, {leg_right: {z: 4.5 * step, y: 1.4 * (bounce(u, .09, .09) + bounce(u, .74, .16))}})
   plant(p, [grip[0], 0, grip[2] - 1], .6 * k, 2.6 * k)
   p.shut(hold(u, 0, .1, .6, .95))
  },
  death(p, u) {
   const shock = blow(unit(u / .15)), lean = hold(u, .06, .2, .3, .4), kneel = unit((u - .24) / .11) ** 2, knees = bounce(u, .38, .035)
   const fall = unit((u - .43) / .17) ** 2, thud = bounce(u, .645, .045), limp = smooth((u - .5) / .2), up = 1 - fall
   const free = smooth((u - .4) / .1), tip = unit((u - .4) / .21) ** 2, slide = unit((u - .58) / .17), rock = ring(u * 2.6, 1.56, 1.9, 4)
   p.move('heart', 1.2 * lean - 10 * fall, -1.4 * lean * (1 - kneel) - 6 * kneel + .8 * knees, 1.6 * shock - 2.4 * lean)
   p.turn('heart', 5 * shock - 3 * lean, 0, 81 * fall - 6 * thud - 4 * hold(u, .34, .4, .43, .5))
   stoop(p, up * (5 * lean + 3 * kneel))
   p.turn('chest', 0, -10 * lean)
   p.turn('head', 12 * shock - 9 * kneel * up - 6 * knees, 8 * lean, 3 * rock)
   cloth(p, 14 * kneel * up + 2 * limp, 14 * kneel * up + 2 * limp, 28 * kneel * up + 8 * limp)
   stand(p, two)
   for (const [s, thigh, knee] of [[-1, 6, -24], [1, 15, -36]]) {
    for (const [part, bent, slack] of [['leg_', [6], [thigh, 0, s > 0 ? -13 : -17]], ['shin_', [-64], [knee]], ['paw_', [-24], [-28]]]) {
     p.ease(part + side(s), kneel, ...bent)
     p.ease(part + side(s), limp, ...slack)
    }
    p.turn('whisker_' + side(s), 0, 0, (s > 0 ? -50 : 22) * limp)
    p.turn('beard_' + side(s), 7 * kneel * up, 0, (s > 0 ? -6 : -2) * limp)
    p.turn('beard_tip_' + side(s), 0, 0, (s > 0 ? -4 : -3) * limp)
   }
   p.turn('arm_right', 0, 0, -12 * hold(u, .08, .2, .4, .5))
   p.reach('arm_right', 'forearm_right', palm, mix(p.world('forearm_right', palm), [-15, 3, -15], limp), {bend: -1, yaw: true})
   p.land(1, /^(heart|chest|skirt|hem|leg|shin|paw|head|noodles|gourd|arm_right|forearm_right)/)

   const [x, z, slip, yaw] = score(u, [0, grip[0], grip[2], 0, 0], [.08, grip[0], grip[2], 1, 0], [.22, 20.6, grip[2], 12, 0], [.31, 24.4, 1, 32, 0], [.36, 25, 5, 42, 0], [.42, 25, 7, 46, 4], [.62, 25, 9, 46, 24], [1, 25, 9, 46, 24])
   const down = slip + (90 - slip) * tip - 7 * bounce(u, .67, .045) - 2 * bounce(u, .745, .03), a = down * PI / 180
   const shaft = [x - grip[1] * sin(a) * sin(yaw * PI / 180), grip[1] * cos(a) + 2.4 * sin(a), z - grip[1] * sin(a) * cos(yaw * PI / 180)]
   wield(p, shaft)
   p.ease('arm_left', free, 10, 0, -4)
   p.ease('forearm_left', free, -26, 26)
   p.turn('sleeve_left', -.5 * slip * (1 - free))
   lay(p, 'staff', 'forearm_left', grip, shaft, -down, yaw)

   p.move('noodles', 0, 4 * smooth(slide))
   for (const [name, pivot, to, pitch, turned] of [['egg', [6, 60, -5], [-63, -.2, -9], 38, 30], ['scallion', [-4, 60, 3], [-64, 3.6, 9], 90, 50]]) {
    const from = p.world('noodles', pivot), [x, , z] = mix(from, to, 1 - (1 - slide) ** 2), [, y] = mix(from, to, slide ** 2)
    lay(p, name, 'noodles', pivot, [x, y, z], pitch * slide, turned * slide, 81 * fall * (1 - slide))
   }
   p.shut(max(.5 * lean, smooth((u - .6) / .08)))
  }
 }
}
