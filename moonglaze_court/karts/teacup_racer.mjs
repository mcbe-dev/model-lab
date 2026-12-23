import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate} from '../rig.mjs'
import {wave, hold, strike, smooth, ramp, accent, wobble} from '../curves.mjs'
import {kartParts} from './parts.mjs'

export const id = 'teacup_racer'
const {sin, cos, abs, asin, atan2, PI} = Math
const rad = v => v * PI / 180, deg = v => v * 180 / PI

// Turn a cup panel in three steps: slope it in its own plane, lean its top outward, swing it around the axis.
function lean(yaw, out, slope) {
 const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis =>
  [[0, 0, slope], [-out, 0, 0], [0, yaw, 0]].reduce((v, turn) => rotate(v, turn.map(rad)), axis))
 const flank = abs(x[2]) > .9999
 return {
  pitch: deg(flank ? atan2(-z[1], y[1]) : atan2(y[2], z[2])), yaw: deg(asin(Math.max(-1, Math.min(1, -x[2])))),
  roll: flank ? 0 : deg(atan2(x[1], x[0]))
 }
}

// The cup's own ware. Every panel of the cup and the saucer turns its front (side 1) outward.
export function paints({ramps, edgeOf, stone, glaze, gilt}) {
 const {cobalt, gold, glow, marble} = ramps
 const ink = {d: cobalt[1], c: cobalt[2], b: cobalt[4], g: gold[4], w: marble[7]}
 const art = {
  lotus: [
   '...c...',
   '..cbc..',
   '.cbgbc.',
   '..cbc..',
   '.c.c.c.',
   '..ccc..'
  ],
  sprig: [
   '.......',
   '.cc....',
   'c..c..c',
   '..b.cc.',
   '.cb....',
   '.......'
  ],
  lappet: [
   'cccccc',
   'ccwwcc',
   'cwbbwc',
   'cwbbwc',
   'wbddbw'
  ],
  tag: ['.g.', '.c.', 'cbc', '.c.']
 }
 const draw = (rows, x, y) => ink[rows[y]?.[x]]
 const quilt = ({x, y, H}) => {
  const a = (x + y) % 4 === 0, b = (x - y + 40) % 4 === 0
  if (a && b) return gold[3]
  if (a || b) return cobalt[1]
  return cobalt[y < H * .4 ? 3 : 2]
 }
 return {
  // Porcelain outside with one flower or a tendril on a panel, quilted cobalt inside.
  cup_wall(f, kind) {
   const {x, y, H, side} = f
   if (side === 3) return quilt(f)
   if (y === H - 1 && side < 4) return cobalt[2]
   return side === 1 && art[kind] && draw(art[kind], x, y - 1 - Math.floor((H - 7) / 2)) || stone(f, 1)
  },
  cup_lip(f) {
   const {x, y, side} = f
   if (side === 4 || y === 0 && side < 4) return gold[(x + side) % 5 ? 4 : 5]
   if (side === 5) return gold[x % 3 ? 2 : 3]
   return y === 2 && side < 3 ? cobalt[2] : stone(f, 1)
  },
  cup_bowl: f => f.side === 1 ? draw(art.lappet, f.x, f.y) : cobalt[f.y ? 1 : 2],
  cup_foot: f => f.side < 4 && f.y ? gilt(f, 4) : cobalt[f.x % 3 ? 2 : 3],
  // The dish has one painted ring under its rim and a row of dots around the foot.
  cup_dish({x, y, ...f}) {
   if (f.side !== 4) return stone({x, y, ...f})
   return y === 1 || y === 3 && x % 3 === 1 ? cobalt[y === 1 ? 2 : 4] : stone({x, y, ...f}, 1)
  },
  cup_edge(f) {
   if (f.side === 4 || f.y === 0 && f.side < 4) return gilt(f, 4)
   return stone(f, 1)
  },
  cup_handle(f) {
   const {x, y, W, side} = f
   if (side === 1 || side === 3) return stone(f, 1)
   if (side > 3) return x === 0 || x === W - 1 ? stone(f, 1) : cobalt[2]
   return y % 3 === 1 ? cobalt[x ? 2 : 4] : stone(f, 1)
  },
  // A round lamp: gilt bezel with dark corners, moonlight inside.
  cup_lamp(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return side === 3 || (side < 3 ? x : y) ? stone(f, 1) : gilt(f, 4)
   if (edgeOf(f) === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? cobalt[0] : gilt(f, 4)
   return glow[x === 2 && y === 2 ? 5 : x === 2 || y === 2 ? 4 : 3]
  },
  cup_cowl(f) {
   const {x, y, H, side} = f
   if (y === 0 && side < 4) return stone(f, 1)
   if (side === 1) return x % 2 && y < H - 1 ? gold[y > 1 ? 3 : 4] : cobalt[1]
   return glaze(f)
  },
  // The kettle: porcelain between a gilt shoulder and a cobalt base, lit slats in the back.
  cup_kettle(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return stone(f, 1)
   if (y === 0) return gilt(f, 4)
   if (side === 3 && x > 0 && x < W - 1 && y < H - 1) return y % 2 ? glow[x === 1 || x === W - 2 ? 1 : 3] : cobalt[0]
   if (y >= H - 2) return cobalt[y === H - 1 ? 1 : (x + 1) % 4 < 2 ? 4 : 2]
   return y === H - 3 && (x + 1) % 4 < 2 ? cobalt[2] : stone(f, 1)
  },
  cup_seat: f => f.side === 1 || f.side === 3 ? edgeOf(f) === 0 ? gilt(f, 4) : quilt(f) : cobalt[(f.x + f.y) % 4 ? 3 : 2],
  cup_spring: f => f.side > 3 ? gold[2] : gold[f.y % 2 ? 1 : 4],
  cup_spoon: f => f.side % 2 && f.side < 4 && f.x === 1 && f.y > 0 && f.y < f.H - 1 ? gold[1] : gilt(f, 4),
  cup_tag: f => f.side % 2 && f.side < 4 && draw(art.tag, f.x, f.y) || stone(f, 1)
 }
}

export function model(creature) {
 const kit = creature(id, {
  story: 'A racing teacup on a gilt saucer. The driver sits inside the cup, the saucer rim keeps the mud off the little wheels, and the lid knob on the tail spins whenever the kettle engine is warm.',
  role: 'Kart', health: 40, collision: {width: 1.4, height: 1.1}, yaw: .72, pitch: .32,
  kart: {radius: 3.5, pivot: 'teacup', seat: [0, 10, 4.5]}
 })
 const {bone, box, use} = kit, {back, tyre, booster, wheelRing} = kartParts(kit)
 const axle = 14, K = 15.2
 // A panel of the cup or saucer: 0 looks ahead, 2 and 6 to the sides, 4 to the rear.
 function panel(paint, i, radius, y, w, h, d, out = 0, slope = 0) {
  const a = i * PI / 4
  box(paint, -radius * sin(a), y, -radius * cos(a), w, h, d, lean(i * 45, out, slope))
 }
 bone('heart', 0, 0, 0, null)
 for (const z of [-axle, axle]) {
  box('glaze', 0, 3.5, z, 13, 2, 2)
  box('cloison', 0, 3.5, z, 5, 3, 3)
  for (const s of sides) box('cup_spring', s * 3.6, 6.2, z, 2, 3, 2)
 }
 bone('body', 0, 3.5, 0)
 // The cup stands on a narrow foot, so the bowl swings free of the saucer. The rim runs level
 // around the back and sweeps down to the front, so the driver sees out.
 box('cup_foot', 0, 5.6, 0, 8, 3, 8)
 box('cup_foot', 0, 5.8, 0, 8, 2, 8, {yaw: 45})
 const rim = [17.9, 18.7, 20.2, 21, 21, 21, 20.2, 18.7], high = [7, 8, 9, 10, 10, 10, 9, 8]
 const slope = [0, -10.5, -10.5, 0, 0, 0, 10.5, 10.5]
 for (let i = 0; i < 8; i++) {
  panel('cup_bowl', i, 6.3, 8.3, 6, 5, 1, 45)
  panel('cup_wall:' + (i === 7 ? 'plain' : i % 2 ? 'sprig' : 'lotus'), i, 7.8 + .05 * high[i], 9.6 + high[i] / 2, 7, high[i], 1, 6)
  panel('cup_lip', i, 9.3, rim[i] - 1.5, 9, 3, 2, 24, slope[i])
 }
 box('glaze', 0, 9.3, 0, 10, 1, 10)
 box('glaze', 0, 9, 0, 10, 1, 10, {yaw: 45})
 box('cup_seat', 0, 9.6, 3.5, 8, 1, 6)
 // A C-shaped handle on the right flank.
 box('cup_handle', 11, 16.8, 0, 5, 2, 2)
 box('brass', 13.9, 15.7, 0, 2, 3, 2, {roll: 45})
 box('cup_handle', 14.8, 12.3, 0, 2, 6, 2)
 box('brass', 13.9, 9.1, 0, 2, 3, 2, {roll: -45})
 box('cup_handle', 10.6, 8.2, 0, 5, 2, 2)
 // A low enamel box for the launcher, a round lamp on each side of the saucer's edge, a gilt bumper.
 box('cup_cowl', 0, 8.6, -13.1, 5, 4, 6)
 box('glaze', 0, 7.2, -13.6, 9, 1, 3)
 for (const s of sides) box('cup_lamp', s * 4.7, 9.8, -12.3, 5, 5, 3)
 for (const s of sides) box('brass', s * 2, 6.6, -16.4, 1, 1, 3)
 box('brass', 0, 6.2, -18, 13, 2, 1)
 // The kettle engine: a solid boiler that hides the booster, a spout on each side and a loose lid.
 box('cup_kettle', 0, 10, K, 8, 6, 8)
 box('cup_kettle', 0, 9.7, K, 10, 5, 5)
 box('brass', 0, 10, 10.4, 6, 3, 3)
 box('collar', 0, 13.5, K, 7, 1, 7)
 for (const s of sides) {
  box('glaze', s * 5.8, 10, K, 3, 3, 3)
  box('ivory', s * 6.4, 11.8, K + 2, 2, 2, 5, {pitch: -45})
  box('brass', s * 6.4, 14, K + 4, 3, 1, 3, {pitch: -20})
 }
 sides.forEach((s, i) => bone('exhaust_mount_' + i, s * 6.4, 15, K + 4.4, 'body'))
 bone('lid', 0, 14, K - 3, 'body')
 box('glaze', 0, 14.5, K, 6, 1, 6)
 box('brass', 0, 15.3, K, 4, 1, 4, {yaw: 45})
 bone('trim', 0, 15.8, K, 'lid')
 box('pearl', 0, 16.8, K, 2, 2, 2)
 box('blade', 0, 16.8, K, 7, 1, 1)
 box('blade', 0, 16.8, K, 1, 1, 7)
 back()
 // The seat back hides the finish pennant, the enamel box hides the launcher.
 box('cup_seat', 0, 16.5, 7, 6, 13, 2)
 bone('mast', 0, 11, 7, 'body')
 box('brass', 0, 15.5, 7, 1, 9, 1)
 bone('pennant', 0, 19, 7, 'mast')
 box('pane', 1, 19, 7, 3, 2, 1)
 bone('launcher', 0, 8.5, -13.2, 'body')
 box('brass', 0, 8.3, -13.2, 2, 2, 4)
 box('pearl', 0, 9.4, -14.5, 1, 1, 1)
 bone('hatch', 0, 10.5, -15.2, 'body')
 box('glaze', 0, 11, -13.2, 4, 1, 4)
 back()
 booster(10, K, 6)
 wheelRing(18.4, -5, 5, {rim: 'ivory', cap: 'glaze', spoke: 'brass'})
 // A teaspoon stands in the cup as the gear lever.
 bone('spoon', -5, 9, 0, 'body')
 box('brass', -6.2, 15, 0, 1, 12, 1, {roll: 12})
 box('cup_spoon', -7.7, 22.2, 0, 3, 4, 1, {roll: 12})
 for (const s of sides) box('brass', -7.7 - .44 * s, 22.2 + 2.05 * s, 0, 2, 2, 1, {roll: 57})
 // The saucer is a wide dish between the four wheels and can turn around the cup's foot.
 bone('saucer', 0, 5, 0, 'body')
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4
  box('cup_dish', -7.8 * sin(a), 4.9, -7.8 * cos(a), 10, 1, 6, {yaw: i * 45, pitch: 14})
  panel('cup_edge', i, 11.1, 6, 10, 2, 1, 20)
 }
 // A tea-bag tag hangs from the rim.
 bone('tag', 7.7, 18, -7.7, 'body')
 box('ivory', 7.8, 16, -7.8, 1, 4, 1, {yaw: -45})
 box('cup_tag', 7.8, 12.5, -7.8, 3, 4, 1, {yaw: -45})
 use('body')
 for (const s of sides) for (const [name, z] of [['front', -axle], ['rear', axle]]) tyre(name + '_' + side(s), s * 9.5, 3.5, z, 3)
}

// The loose parts follow the kart: the tag swings below the rim, the spoon leans in the cup and the
// kettle lid tips open on its front edge.
export const moves = {
 idle(p, u) {
  p.turn('tag', 4 * wave(u, .1), 0, 3 * wave(u, .22))
 },
 airborne(p, u) {
  p.turn('tag', 7 + 3 * wave(u, .3), 0, 7 + 3 * wave(u, .45))
 },
 land(p, u) {
  const k = wobble(u, .1, 2, 4)
  p.turn('tag', 7 * (1 - ramp(u, 0, .2)) - 12 * k, 0, 7 * (1 - ramp(u, 0, .2)) - 9 * k)
  p.turn('lid', -9 * accent(u, .3, .12, .3))
  p.turn('spoon', 6 * wobble(u, .15, 2, 4))
 },
 steer(p, u) {
  p.turn('tag', 0, 0, 14 * (2 * u - 1))
 },
 lean(p, u) {
  p.turn('tag', -9 * (2 * u - 1))
  p.turn('spoon', 7 * (2 * u - 1))
 },
 drift_left(p, u) {
  p.turn('tag', 4 * wave(u, .2), 0, 3 * wave(u, .05))
  p.turn('spoon', 3 * wave(u, .4))
 },
 drift_right(p, u) {
  p.turn('tag', 4 * wave(u, .35), 0, 8 + 3 * wave(u, .1))
  p.turn('spoon', 3 * wave(u, .6))
 },
 spin(p, u) {
  const k = hold(u, .08, .35, .62, .84)
  p.turn('tag', 22 * k + 9 * wobble(u, .8, 6, 9), 0, 22 * k)
  p.turn('spoon', 8 * hold(u, .02, .2, .5, .8) - 6 * wobble(u, .8, 5, 9))
 },
 bump(p, u) {
  const k = wobble(u, .1, 2.5, 4)
  p.turn('tag', 26 * k)
  p.turn('spoon', -14 * k)
  p.turn('lid', -12 * accent(u, .22, .1, .3))
 },
 // A teacup ride: the dish makes one turn around the foot while the spoon stirs.
 showoff(p, u) {
  p.turn('saucer', 0, 360 * smooth((u - .06) / .88))
  p.turn('spoon', 9 * hold(u, .05, .2, .75, .95) * wave(u, 0, 3))
  p.turn('tag', 9 * hold(u, .1, .25, .75, .98) * wave(u, .2, 3))
 },
 rev(p, u) {
  const puff = [.15, .45, .75].reduce((sum, at) => sum + strike(u, at + .02, .13), 0)
  p.turn('lid', -16 * puff)
  p.turn('tag', 6 * hold(u, .05, .2, .8, 1) * wave(u, .1, 3))
 },
 boost(p, u) {
  p.turn('lid', -20 * hold(u, .05, .2, .7, .9))
  p.turn('tag', -10 * hold(u, .03, .2, .65, .9))
  p.turn('spoon', 7 * hold(u, .06, .25, .62, .88))
 },
 nitro(p, u) {
  p.turn('lid', -28 * hold(u, .04, .14, .8, .94))
  p.turn('tag', -14 * hold(u, .03, .14, .76, .92))
  p.turn('spoon', 9 * hold(u, .05, .17, .74, .92))
 },
 finish(p, u) {
  p.turn('lid', -14 * (strike(u, .35, .1) + strike(u, .55, .1)))
  p.turn('tag', 10 * hold(u, .25, .35, .6, .9) * wave(u, .25, 5))
 },
 hit(p, u) {
  p.turn('lid', -15 * accent(u, .4, .3, .5))
  p.turn('tag', 14 * sin(PI * u), 0, 10 * sin(PI * u))
  p.turn('spoon', -8 * sin(PI * u))
 },
 // The lid jumps with each cough and comes to rest ajar, the spoon slumps back against the rim.
 death(p, u) {
  const cough = [.1, .24, .38].reduce((sum, at) => sum + strike(u, at, .07), 0)
  p.turn('lid', -14 * cough - 11 * ramp(u, .45, .6), 0, 0)
  p.turn('spoon', 16 * ramp(u, .5, .72) + 5 * wobble(u, .72, 5, 12))
  p.turn('tag', 5 * cough + 8 * wobble(u, .6, 5, 7))
 }
}
