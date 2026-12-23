import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, bounce, ring, puffs, embers, hit, death} from '../curves.mjs'
import {ramps, noise, metal, pick, rim, molten} from '../brushes.mjs'

const {sin, cos, asin, atan2, PI, min, max} = Math
const {iron, steel, ivory, red} = ramps
const rad = PI / 180

// The gimbal. The inner ring turns on the stove's upright pins (yaw), the outer ring hangs on the
// inner one's side pins (pitch). Both are drawn in the resting pose: the inner ring stands upright
// and frames the window, the outer one leans `lean` degrees out of that plane, low in front.
const heart = 24, lean = 55

// Bolts a part to a ring: `turn` degrees around the ring, `out` from its middle and `aside` along its
// axis, with the whole ring leaning back by `lean`. The part turns about its own center.
function mount(box, paint, lean, turn, out, w, h, d, aside = 0) {
 const c = cos(turn * rad), s = sin(turn * rad), k = cos(lean * rad), l = sin(lean * rad)
 box(paint, -out * s, heart + out * c * k - aside * l, out * c * l + aside * k, w, h, d, {
  pitch: atan2(l * c, k) / rad, yaw: asin(-l * s) / rad, roll: atan2(k * s, c) / rad
 })
}
// A closed octagon ring of outer width `size`. Every second bar sits a quarter unit aside, which
// keeps the flanks apart at the joints without swelling the bars into the narrow gap between rings.
function octagon(box, paint, lean, size, thick, depth) {
 const length = Math.round(size * Math.tan(PI / 8))
 for (let i = 0; i < 8; i++) mount(box, paint, lean, -i * 45, (size - thick) / 2, length, thick, depth, i % 2 ? .125 : -.125)
}

export const styles = {
 // A lantern pane: a thin steel frame with a dark seal leaves most of the face to the fire.
 gyroPane(f) {
  const {x, y, W, H, side} = f, edge = rim(f)
  if (side !== 1) return metal(steel, 2, f)
  if (edge === 0) return metal(steel, 3, f)
  if (edge === 1) return (x === 1 || x === W - 2) && (y === 1 || y === H - 2) ? steel[4] : iron[(x + y) % 2]
  return molten(f, 5.6 - Math.hypot((x + .5 - W / 2) * .85, y + .5 - H * .6) * .95)
 },
 // Warning bands that stay mirrored on every bar, so the octagon reads even while it turns.
 gyroStripe(f) {
  const {x, y, W, H, side} = f
  if (side === 0 || side === 2) return metal(ivory, 2, f)
  const from = min(x, W - 1 - x), n = noise(x, y, f, side + 3)
  if (from === 3 || from === 4) return iron[from === 3 ? 3 : n > .6 ? 2 : 1]
  return pick(ivory, 3 + (y === 0 ? 1 : 0) - (y === H - 1 ? 1 : 0) + (n > .74 ? 1 : n < .24 ? -1 : 0))
 },
 // Balance weight clamped over a bar: red enamel between two bolted steel straps.
 gyroWeight(f) {
  const {x, y, W, H, side} = f
  if (side === 0 || side === 2) return metal(steel, 2, f)
  if (x === 0 || x === W - 1) return steel[y === 0 ? 5 : y === H - 1 ? 1 : y === 1 ? 4 : 3]
  return pick(red, 3 + (y === 0 ? 1 : 0) - (y === H - 1 ? 1 : 0) + (noise(x, y, f, side) > .7 ? 1 : 0) - (x === 1 ? 1 : 0))
 },
 // Red enamel hoop with a rivet beside each joint.
 gyroHoop(f) {
  const {x, y, W, H, side} = f
  if (side === 0 || side === 2) return metal(red, 2, f)
  const from = min(x, W - 1 - x), n = noise(x, y, f, side + 7)
  if (H === 3 && y === 1 && from < 3 && from > 0) return from === 1 ? steel[5] : red[0]
  return pick(red, 3 + (y === 0 ? 1 : 0) - (y === H - 1 ? 1 : 0) + (n > .76 ? 1 : n < .22 ? -1 : 0))
 }
}

export function model(creature) {
 const {bone, box, drum} = creature('gyro_lantern', {
  story: 'A lantern stove hung inside two spinning rings. It drifts above the night shift and the rings keep the flame level whatever it bumps into.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 2.2}, yaw: .55, pitch: .24
 })
 const y = heart
 bone('heart', 0, y, 0, null)
 box('iron', 0, y, 0, 11, 10, 11)
 for (const s of sides) for (const e of sides) box('slate', s * 5, y, e * 5, 2, 10, 2)
 box('gyroPane', 0, y, -6, 12, 10, 2)
 box('guard', 0, y, 6, 8, 8, 1)
 for (const s of sides) box('guard', s * 5.75, y, .5, 1, 8, 7)
 box('red', 0, y + 6, 0, 12, 2, 12)
 box('iron', 0, y + 7.75, 0, 8, 2, 8)
 box('copper', 0, y + 9.25, 0, 4, 1, 4)
 box('steel', 0, y + 10, 0, 2, 3, 2)
 box('slate', 0, y - 5.5, 0, 12, 1, 12)
 drum('copper', 0, y - 7, 0, 8, 2, 1)
 box('steel', 0, y - 8.75, 0, 2, 6, 2)
 bone('burner', 0, y - 7, 0)
 box('lava', 0, y - 7.5, 0, 5, 3, 5)
 bone('ring_outer', 0, y, 0)
 const part = (paint, turn, ...rest) => mount(box, paint, lean, turn, ...rest)
 octagon(box, 'gyroStripe', lean, 31, 2, 3)
 for (const turn of [0, 180]) part('gyroWeight', turn, 15.25, 6, 3, 4)
 for (const turn of [90, -90]) {
  part('slate', turn, 15.75, 4, 3, 4)
  part('copper', turn, 17.25, 3, 1, 3)
  part('steel', turn, 13, 2, 4, 2)
 }
 bone('ring_inner', 0, y, 0, 'ring_outer')
 octagon(box, 'gyroHoop', 0, 26, 2, 3)
 for (const s of sides) {
  box('slate', 0, y + s * 11.5, 0, 4, 2, 4)
  box('slate', s * 11.5, y, 0, 2, 4, 4)
 }
 for (let i = 0; i < 3; i++) {
  const a = i * 2 * PI / 3
  bone('ember_' + i, 3.6 * sin(a), y - 9, -3.6 * cos(a))
  box('lava', 3.6 * sin(a), y - 9, -3.6 * cos(a), 2, 2, 2)
 }
}

// `around` turns both rings on the upright pins, `over` turns the outer ring on the side pins:
// 0 closes it into the inner ring's plane, `lean` is the resting pose and 90 lies level.
function gimbal(p, around, over) {
 p.turn('ring_outer', over - lean, around)
 p.turn('ring_inner', lean - over)
}
// Aims the outer ring at a slope against the floor while the stove is pitched. `low` is the
// direction of its lowest edge, in degrees from the front.
function coin(p, pitch, slope, low) {
 const t = slope * rad, q = low * rad, k = pitch * rad
 const x = -sin(t) * sin(q), up = cos(t), z = -sin(t) * cos(q)
 const y = up * cos(k) + z * sin(k), back = z * cos(k) - up * sin(k)
 gimbal(p, atan2(-x, -back) / rad, asin(y) / rad)
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'level', length: 3, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u), 0)
  p.turn('heart', 0, 2.5 * wave(u, .08, 2))
  gimbal(p, 360 * u - 18 * wave(u, 0, 2), 90 - (90 - lean) * cos(2 * PI * u))
  puffs(p, embers, u, {cycles: 4, strength: .9, travel: [0, -9, 0]})
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, .2), 0)
  p.turn('heart', -2 + 1.5 * wave(u, .3), 0, 1.5 * wave(u, .15))
  gimbal(p, 24 * wave(u), 42 + 14 * wave(u, .75))
  p.move('burner', 0, -.5, 0)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -7, 9]})
 },
 level(p, u) {
  // The rings run up, slam into the lock with speed left and swing once around it.
  const wind = hold(u, 0, .09, .1, .24), x = min(1, max(0, (u - .08) / .42))
  const swing = ring(3 * u, 1.5, 1.4, 7), spin = 2.5 * x * x - 1.5 * x ** 3 + .045 * swing
  const lock = hold(u, .49, .56, .84, .98), home = smooth((u - .82) / .18)
  p.move('heart', 0, -1 * wind + 3.2 * hold(u, .12, .45, .84, 1) - 1.8 * bounce(u, .56, .09), 0)
  p.turn('heart', 0, -6 * wind + 9 * swing)
  gimbal(p, -16 * wind + 360 * spin, lean + 12 * wind + 629 * spin + 91 * home)
  p.move('burner', 0, -.8 * lock, 0)
  puffs(p, embers, u, {cycles: 5, strength: .9 + 1.4 * lock, travel: [0, -9 - 5 * lock, 0]})
 },
 hit(p, u) {
  const k = u < .55 ? sin(PI * u / .55) : -.4 * sin(PI * (u - .55) / .45)
  p.move('heart', 0, 0, 1.4 * hold(u, 0, .2, .3, 1))
  p.turn('heart', 4 * hold(u, 0, .2, .3, 1))
  gimbal(p, 40 * k, lean - 32 * k)
  puffs(p, embers, u, {cycles: 1, strength: 1, travel: [0, -9, 0]})
 },
 death(p, u) {
  // The low edge of the outer ring lands first and trips the stove onto its back. The ring then
  // rolls around on its rim like a dropped coin, faster and flatter, until the stove lies down.
  const fall = drop(u / .34), topple = drop((u - .3) / .25), t = min(1, max(0, (u - .4) / .5))
  const pitch = 90 * topple - 8 * bounce(u, .62, .07)
  const slope = 35 + 15 * smooth(u / .34) - 14 * smooth((u - .34) / .2) - 20.15 * (1 - (1 - smooth((u - .5) / .42)) ** 1.4)
  p.move('heart', 0, 0, 3 * smooth((u - .34) / .2))
  p.turn('heart', pitch, 18 * smooth((u - .2) / .4))
  coin(p, pitch, slope, 720 * (.6 * t * t + .4 * smooth(t)))
  p.move('burner', 0, .8 * smooth(u / .3), 0)
  puffs(p, embers, u, {cycles: 4, strength: 1 - smooth(u / .3), travel: [0, -9 * (1 - fall), 0]})
  p.land(fall)
 }
}
