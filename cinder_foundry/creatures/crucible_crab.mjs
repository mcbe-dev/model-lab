import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, ring, puffs, hit, death} from '../curves.mjs'
import {splayed, stand, walk, perch, paced} from '../gait.mjs'
import {ramps, noise, pick, rim, metal, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, lava} = ramps
const {sin, cos, atan2, asin, hypot, round, PI} = Math

// Distance of a texel from the front end of a box, or -1 on its back.
const ahead = ({x, y, W, H, side}) => side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : side === 5 ? y : side === 1 ? 0 : -1
const cracks = [['#54#..', '.#5#..', '.#44#.', '..#4#.'], ['.#3#.', '.#32#']]
export const styles = {
 crabPot: f => metal(slate, 2, f),
 // A crack that leaks light on the left wall of the crucible, drawn over both of its steps.
 crabCrack(f, step) {
  const spot = f.side === 2 && cracks[step][f.y][f.x]
  return !spot || spot === '.' ? metal(slate, 2, f) : spot === '#' ? iron[0] : lava[spot]
 },
 // The rim is polished steel outside. Its inner wall takes the glow of the melt.
 crabRim(f) {
  if (f.side !== 3) return metal(steel, 3, f)
  return f.y === 0 ? steel[2] : pick(lava, f.y - 1 + (noise(f.x, f.y, f, 5) > .6 ? 1 : 0))
 },
 crabEye(f) {
  const {x, y, W, H, side} = f
  if (side === 1 && rim(f)) return pick(lava, x === 1 && y === 1 ? 6 : 5 - (y > H / 2 ? 1 : 0) - (x === W - 2 ? 1 : 0))
  if (side !== 1 && side < 4 && ahead(f) === 1 && y > 0 && y < H - 1) return lava[3 - (y > H / 2 ? 1 : 0)]
  return iron[rim(f) ? 1 : noise(x, y, f, side) > .5 ? 2 : 1]
 },
 // Enamel finger with a dark biting edge, on top of the lower finger and under the upper one.
 crabFinger(f, upper, tip = 0) {
  const {y, H, side} = f, edge = upper ? side === 5 || side < 4 && y === H - 1 : side === 4 || side < 4 && y === 0
  if (tip && ahead(f) >= 0 && ahead(f) < tip) return pick(ivory, side === 5 ? 2 : 4 - (y > H / 2 ? 1 : 0))
  return edge ? iron[noise(f.x, y, f, side) > .6 ? 2 : 1] : metal(red, 3, f)
 },
 // The hull with a hot slit behind the mouthparts.
 crabHull(f) {
  const {x, y, W, side} = f, column = Math.abs(x + .5 - W / 2)
  if (side !== 1 || column > 3) return metal(iron, 2, f)
  return column < 2 && y > 0 && y < 4 ? molten(f, 2 + y * .8) : iron[0]
 },
 crabTooth: f => pick(ivory, f.side === 4 ? 4 : f.side === 5 ? 2 : 3)
}

// The stream under the tipped lip. The export gives each differently named bone an emitter of its own.
const drops = ['ember_splash_0', 'ember_fall_0', 'ember_lip_0']
export function model(creature) {
 const {bone, box} = creature('crucible_crab', {
  story: 'It found a cracked crucible by the pouring floor and wore it home. The metal inside never sets, and it tips a little out whenever the molds run dry.',
  role: 'Creature', health: 28, collision: {width: 1.4, height: 1.3}, yaw: .66, pitch: .3
 })
 // A straight limb from one joint to the next. The roll sets its slope and the yaw its place in the fan.
 const limb = (paint, [ax, ay, az], [bx, by, bz], h, d, from = 0, to = 1) => {
  const [x, y, z] = [bx - ax, by - ay, bz - az], length = hypot(x, y, z), s = Math.sign(x), k = (from + to) / 2
  box(paint, ax + x * k, ay + y * k, az + z * k, round(length * (to - from)), h, d,
   {yaw: s * asin(-z / length) * 180 / PI, roll: s * atan2(y, Math.abs(x)) * 180 / PI})
 }
 const octagon = (paint, x, y, z, w, h, front = paint) =>
  [0, 45, 90, 135].forEach(yaw => box(yaw ? paint : front, x, y, z, w, h, round(w * .414), {yaw}))

 bone('heart', 0, 7, 1, null)
 box('slate', 0, 4, 1.5, 12, 2, 10)
 box('crabHull', 0, 6.5, 1.5, 16, 5, 13)
 box('guard', 0, 10.5, 1.5, 19, 2, 13)
 box('hazard', 0, 10, .5, 17, 4, 18)
 box('iron', 0, 12.5, 2.5, 14, 2, 13)
 for (const s of sides) {
  bone('mouth_' + side(s), s * 2.4, 8.5, -6)
  box('slate', s * 2.4, 6.5, -6, 3, 4, 2)
  box('steel', s * 2.1, 4.8, -6.3, 2, 2, 2)
 }

 bone('crucible', 0, 13.5, -3)
 box('crabCrack:1', 0, 14.5, 2.5, 11, 2, 5)
 box('crabPot', 0, 14.5, 2.5, 5, 2, 11)
 box('crabPot', 0, 14.5, 2.5, 9, 2, 9)
 octagon('crabPot', 0, 17.5, 2.5, 14, 4, 'crabCrack:0')
 for (let i = 1; i < 8; i++) {
  const a = i * PI / 4
  box('crabRim', -7.5 * sin(a), 20.5, 2.5 - 7.5 * cos(a), 7, 3, 2, {yaw: i * 45})
 }
 box('steel', 0, 19.5, -6, 5, 2, 5)
 for (const s of sides) {
  box('steel', s * 2.5, 20.5, -6.5, 2, 3, 6, {yaw: s * 12})
  box('slate', s * 9.5, 19.5, 2.5, 4, 3, 3)
 }
 bone('melt', 0, 20, 2.5, 'crucible')
 box('lava', 0, 20, 2.5, 12, 1, 5)
 box('lava', 0, 20, 1, 5, 1, 15)
 box('lava', 0, 20, 2.5, 9, 1, 9)

 for (const s of sides) {
  bone('eye_' + side(s), s * 7.5, 12, -7)
  box('steel', s * 7.5, 14, -7, 2, 4, 2)
  box('crabEye', s * 7.5, 17.5, -7.5, 5, 5, 4)
  box('red', s * 7.5, 20.3, -7.8, 6, 1, 5, {roll: s * 8})
 }

 for (const s of sides) {
  const big = s < 0, yaw = big ? 0 : 13, tilt = big ? 8 : 2, wrist = [s * 13.5, 7.5, -9]
  // Everything beyond the wrist is laid out straight ahead, then raised and turned inward around it.
  const turned = (x, y, z) => {
   const [a, b] = [yaw * PI / 180, tilt * PI / 180], up = y * cos(b) - z * sin(b), out = y * sin(b) + z * cos(b)
   return [wrist[0] + x * cos(a) + out * sin(a), wrist[1] + up, wrist[2] - x * sin(a) + out * cos(a)]
  }
  const part = (paint, y, z, w, h, d, pitch = 0) => box(paint, ...turned(0, y, z), w, h, d, {pitch: pitch + tilt, yaw})
  bone('claw_' + side(s), s * 7.5, 7, -6)
  limb('iron', [s * 7, 6.5, -5], wrist, 4, 4)
  bone('pincer_' + side(s), ...wrist, 'claw_' + side(s))
  if (big) {
   part('steel', 0, -1, 5, 5, 3)
   part('red', .5, -5.5, 9, 10, 7)
   part('red', .5, -5.5, 11, 7, 5)
   part('crabFinger:0', -2.8, -11.5, 7, 4, 6, 2)
   part('crabFinger:0', -1.9, -15.5, 5, 3, 5, 26)
   part('crabTooth', -.4, -18, 2, 2, 3, 40)
  } else {
   part('steel', 0, -1, 4, 4, 3)
   part('red', .3, -5.5, 5, 6, 7)
   part('red', .3, -5, 3, 8, 5)
   part('crabFinger:0', -1.7, -11, 3, 3, 6)
   part('crabFinger:0:2', -1.2, -15.6, 2, 2, 5, 14)
  }
  bone('nip_' + side(s), ...turned(0, big ? 4 : 2.3, big ? -8.5 : -8), 'pincer_' + side(s))
  if (big) {
   part('steel', 3.5, -8.5, 10, 3, 3)
   part('crabFinger:1', 5, -11.5, 7, 4, 6, 14)
   part('crabFinger:1', 5, -16, 5, 3, 6, -30)
   part('crabTooth', 2.9, -18.8, 2, 2, 3, -48)
  } else {
   part('steel', 2, -8, 6, 2, 2)
   part('crabFinger:1', 2.4, -11, 3, 3, 6, 10)
   part('crabFinger:1:2', 2.4, -15.7, 2, 2, 6, -18)
  }
 }

 for (const s of sides) [[-.5, -3, 15, 11.5], [3.5, .5, 16, 13], [7, 5, 15, 12]].forEach(([z, fan, out, up], i) => {
  const hip = [s * 7.5, 4.5, z], knee = [s * out, up, z + fan], tip = [s * (out + 4), 0, z + 1.7 * fan], name = i + '_' + side(s)
  bone('leg_' + name, ...hip)
  limb('iron', hip, knee, 3, 3)
  bone('shin_' + name, ...knee, 'leg_' + name)
  limb('red', knee, tip, 3, 3, -.12, .45)
  limb('iron', knee, tip, 2, 2, .4, .8)
  limb('iron', knee, tip, 1, 1, .75, 1)
 })
 for (const [i, name] of drops.entries()) {
  const at = [0, 3 + 5.5 * i, -14]
  bone(name, ...at)
  box('lava', ...at, 2, 2, 2)
 }
}

const crabLegs = splayed(3, {parts: ['leg', 'shin']})
const gait = {reach: 7, lift: 2, duty: .55}
const each = (p, bone, pose) => sides.forEach(s => pose(s, bone + '_' + side(s)))
const dry = p => drops.forEach(name => p.grow(name, 0))
// Opens and shuts one pincer. The snap back is faster than the opening.
const snip = (p, s, amount) => p.turn('nip_' + side(s), amount)
const chew = (p, u, cycles, reach = 7) => each(p, 'mouth', (s, name) => p.turn(name, reach * (1 + wave(u, s > 0 ? 0 : .5, cycles))))

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'scuttle', length: .7, loop: true, travel: true, extra: paced(.7, gait)},
  {key: 'pour', length: 3, gesture: true}, hit, death(2.4)
 ],
 idle(p, u) {
  dry(p)
  const sink = breath(u), blink = hold(u, .53, .56, .58, .63)
  p.move('heart', .5 * wave(u, .1), -.4 - .9 * sink, 0)
  p.turn('heart', .8 * wave(u, .15), 0, -1 * wave(u, .1))
  p.turn('crucible', .9 * wave(u, .3), 0, 1.4 * wave(u, .2))
  p.turn('melt', 0, 0, 1.6 * wave(u, .35))
  p.move('melt', 0, .25 * wave(u, .1, 2), 0)
  p.turn('eye_left', 0, 24 * hold(u, .08, .15, .34, .42) - 20 * hold(u, .66, .72, .88, .96), 0)
  p.turn('eye_right', 0, 18 * hold(u, .2, .27, .4, .48) - 22 * hold(u, .7, .77, .84, .92), 0)
  each(p, 'eye', (s, name) => p.move(name, 0, -1.2 * blink, 0))
  each(p, 'claw', (s, name) => p.turn(name, 2.2 * wave(u, s > 0 ? .2 : .32), s * 1.5 * wave(u, .1)))
  snip(p, -1, 15 * hold(u, .16, .27, .31, .345) + 8 * hold(u, .36, .4, .41, .44))
  snip(p, 1, 17 * hold(u, .68, .75, .76, .79) + 17 * hold(u, .8, .84, .85, .88))
  chew(p, u, 4)
  stand(p, crabLegs)
 },
 scuttle(p, u) {
  dry(p)
  p.move('heart', .4 * wave(u, .05), -.6 - .3 * wave(u, .1, 2), 0)
  p.turn('heart', .5 * wave(u, .15, 2), 1.5 * wave(u, .1), -1.2 * wave(u, .05))
  p.turn('crucible', 1.2 * wave(u, .3, 2), 0, 2 * wave(u, .22))
  p.turn('melt', 0, 0, 2.2 * wave(u, .38))
  p.move('melt', 0, .25 * wave(u, .4, 2), 0)
  each(p, 'eye', (s, name) => p.turn(name, 3 * wave(u, .3, 2), 0, 2 * wave(u, .25)))
  each(p, 'claw', (s, name) => p.turn(name, 5 + 3 * wave(u, s > 0 ? .1 : .6), s * 2))
  each(p, 'pincer', (s, name) => p.turn(name, 3 * wave(u, s > 0 ? .25 : .75)))
  each(p, 'nip', (s, name) => p.turn(name, 5 + 4 * wave(u, s > 0 ? .3 : .8)))
  chew(p, u, 2, 5)
  walk(p, u, crabLegs, gait)
 },
 // It squats, lifts its rear and tips the crucible over the lip. The eyes part to let the stream through.
 pour(p, u) {
  const t = u * 3, squat = hold(u, 0, .11, .13, .26), tip = hold(u, .15, .34, .66, .84), stream = hold(u, .31, .36, .6, .66)
  const shake = 2.5 * ring(t, 2.02, 3.5, 3.5), settle = bounce(u, .88, .05)
  const part = hold(u, .1, .24, .72, .86)
  p.move('heart', 0, -1.6 * squat + 1.2 * tip - .7 * bounce(u, .85, .06), 1.2 * squat - .6 * tip)
  p.turn('heart', 5 * squat - 8 * tip + .5 * shake)
  p.turn('crucible', 3 * squat - 29 * tip + shake)
  p.move('crucible', 0, .8 * settle, 0)
  p.turn('melt', 5 * tip - .6 * shake)
  p.move('melt', 0, .3 * tip, -.5 * tip)
  each(p, 'eye', (s, name) => {
   p.turn(name, 6 * tip, -s * 6 * part, -s * 30 * part + s * .8 * shake)
   p.move(name, s * .6 * part, 0, 0)
  })
  each(p, 'claw', (s, name) => p.turn(name, 3 * squat + 13 * tip - shake, -s * 5 * part))
  each(p, 'nip', (s, name) => p.turn(name, 14 * part - 5 * squat))
  chew(p, u, 3, 4)
  puffs(p, drops, u, {cycles: 9, strength: stream, travel: [0, -4, 0]})
  stand(p, crabLegs)
 },
 hit(p, u) {
  dry(p)
  const k = hold(u, 0, .25, .3, .98), t = u * .4, after = ring(t, .1, 5, 9)
  p.move('heart', 0, -1.5 * k, 1.8 * k)
  p.turn('heart', 4 * k, 0, 2 * after)
  p.turn('crucible', 5 * k - 3 * after, 0, -3 * after)
  p.turn('melt', -2 * k)
  each(p, 'eye', (s, name) => {
   p.turn(name, 10 * k, 0, -s * 8 * k)
   p.move(name, 0, -.9 * k, 0)
  })
  each(p, 'claw', (s, name) => p.turn(name, 14 * k, s * 4 * k))
  each(p, 'pincer', (s, name) => p.turn(name, 8 * k, s * 4 * k))
  stand(p, crabLegs)
 },
 // The legs give way pair by pair, front, rear, middle. The crucible slides off its seat and leans on the carapace.
 death(p, u) {
  dry(p)
  const front = smooth((u - .1) / .1), rear = smooth((u - .22) / .1), fall = drop((u - .3) / .14)
  const slide = drop((u - .47) / .16), slump = smooth((u - .4) / .3)
  const jolt = bounce(u, .5, .05) + .4 * bounce(u, .57, .03), knock = bounce(u, .67, .035)
  p.move('heart', 0, 1.2 * bounce(u, .07, .08) - (1.4 * front + .3 * rear) * (1 - fall), 0)
  p.turn('heart', (5 * bounce(u, .07, .08) - 9 * front + 10 * rear) * (1 - fall), 0, 7 * rear * (1 - fall))
  p.land(fall, /^heart$/)
  p.move('heart', 0, .8 * jolt, 0)
  p.turn('crucible', 0, 0, -30 * slide + 3 * knock)
  p.move('crucible', 5.7 * slide, .75 * slide + .5 * jolt + .4 * knock, 0)
  p.turn('melt', 0, 0, 6 * slide)
  p.turn('eye_left', -52 * slump, 0, -10 * slump)
  p.turn('eye_right', -30 * slump, 0, 22 * slump)
  each(p, 'claw', (s, name) => p.turn(name, 6 * bounce(u, .08, .08) + 4 * slump + 2 * jolt, -s * 7 * slump))
  each(p, 'pincer', (s, name) => p.turn(name, -3 * slump))
  each(p, 'nip', (s, name) => p.turn(name, 20 * slump + 4 * jolt))
  // The free side curls in. On the other side the crucible lies over the legs and pushes the middle one out.
  for (const {s, i, chain} of crabLegs) {
   const slip = [front, fall, rear][i], late = s < 0 ? -4 * smooth((u - .62 - .05 * i) / .28) : i === 1 ? 4.5 * smooth((u - .46) / .14) : 0
   perch(p, chain, {x: s * (3.5 * slip + late), y: .8 * jolt + 1.2 * bounce(u, .68 + .05 * i, .08)})
  }
 }
}
