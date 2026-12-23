import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death, puffs} from '../curves.mjs'
import {level, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {ramps, metal, noise, pick, rim, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, asin, atan2, hypot, max, min, PI} = Math
const {iron, slate, steel, red, ivory, copper, lava} = ramps
const deg = PI / 180

export const styles = {
 // Rolled pipe: a light line along the crown, a dark belly and one weld seam. The option picks the metal.
 serpentPipe(f, kind) {
  const {x, y, W, H, side} = f, [ramp, base] = [[iron, 2], [red, 3], [copper, 2], [slate, 2]][kind]
  if (side === 1 || side === 3) return metal(iron, 1, f)
  const flat = side > 3, across = flat ? x : y, wide = flat ? W : H, along = flat ? y : x
  const n = noise(x, y, f, side + 7), edge = min(across, wide - 1 - across)
  const curve = side === 4 ? (edge > 0 ? 1 : 0) : side === 5 ? -1 : across === 0 ? 1 : across === wide - 1 ? -1.4 : across > wide / 2 ? -.4 : 0
  return pick(ramp, base + curve + (n > .74 ? 1 : n < .24 ? -1 : 0) - (along % 5 === 2 && n < .6 ? .8 : 0))
 },
 // Two flanges with a gasket between them and a bolt every third pixel.
 serpentFlange(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) {
   const corner = min(x, W - 1 - x) === 1 && min(y, H - 1 - y) === 1
   return corner ? steel[5] : rim(f) === 0 ? pick(steel, y === 0 ? 4 : 2) : metal(slate, 2, f)
  }
  const flat = side > 3, along = flat ? x : y, across = flat ? y : x, thick = flat ? H : W, span = flat ? W : H
  const bolt = (along - Math.floor((span - 1) % 3 / 2)) % 3 === 0
  if (thick > 2 && across > 0 && across < thick - 1) return bolt ? steel[5] : iron[noise(x, y, f, side) > .6 ? 1 : 0]
  return metal(steel, bolt ? 3 : 2, {...f, side: side === 5 ? 5 : 0, x: along, W: span, y: 1, H: 3})
 },
 // Sight glass on both sides: a steel frame around the glow of the hot core.
 serpentSight(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return metal(steel, 2, f)
  if (rim(f) === 0) return min(x, W - 1 - x) === 0 && min(y, H - 1 - y) === 0 ? iron[2] : pick(steel, y === 0 ? 4 : y === H - 1 ? 2 : 3)
  return pick(lava, 3 + 1.4 * (y / H) + noise(x, y, f, side, 1) * 1.6)
 },
 // Hood plate: louvres in red enamel inside an ivory lip.
 serpentHood(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return pick(ivory, 2 + noise(x, y, f, side) * 1.6)
  if (rim(f) === 0) return pick(ivory, 3 + (noise(x, y, f, side) > .6 ? 1 : 0) - (side === 4 ? 1 : 0))
  if (y % 2 === 0 && y > 1 && y < H - 2) return molten(f, 1.4)
  return metal(red, 3, {...f, side: 0})
 },
 // Pressure gauge on the belly side.
 serpentDial(f) {
  const {x, y, W, H, side} = f
  if (side !== 5) return metal(copper, 2, f)
  if (rim(f) === 0) return pick(copper, y === 0 ? 4 : 3)
  return ivory[4 + (x + y) % 2]
 },
 // Small lens with a dark pupil on its inner side. The option is 1 for the left eye.
 serpentEye(f, left) {
  const {x, y, side} = f
  if (side === 4 || side === 5 || side === 3) return iron[(x + y) % 2]
  if (side === 1 && y === 1 && x === +left) return iron[0]
  return lava[y === 0 ? 5 : 4]
 },
 serpentSnout(f) {
  const {x, y, W, H, side} = f
  if (side < 4 && y === H - 1) return pick(ivory, 2 + (noise(x, y, f, side) > .6 ? 1 : 0))
  if (side === 1 && y === 1 && min(x, W - 1 - x) === 1) return iron[0]
  return metal(red, 3, {...f, H: H - 1})
 },
 serpentWheel: f => metal(red, f.side === 4 ? 3 : 3, f)
}

// The body from the front joint to the tail, as [bone, length, bore, pipe, bend]. Lengths and bores are units,
// and the bend of the neck is its rise over the floor in degrees.
const neck = [['neck_3', 5, 5, 0, 78], ['neck_2', 5, 5, 1, 96], ['neck_1', 5, 6, 2, 64], ['neck_0', 6, 6, 1, 30]]
const tail = [['heart', 7, 6, 0], ['tail_1', 7, 6, 1], ['tail_2', 7, 6, 2], ['tail_3', 7, 5, 1], ['tail_4', 6, 5, 0], ['tail_5', 6, 4, 1], ['tail_6', 5, 3, 2]]
const lip = bore => bore > 3 ? bore + 3 : bore + 2
const rise = {}, spans = [...neck, ...tail]
const root = [lip(6) / 2 + .1, -9]

export function model(creature) {
 const {bone, box, hoop} = creature('pipe_serpent', {
  story: 'A length of steam pipe that learned to crawl. The valve on its head hisses when it rears, and the flanges along its back stay warm for hours.',
  role: 'Creature', health: 24, collision: {width: .9, height: 1.6}, yaw: .7, pitch: .3
 })
 // One pipe between its front joint and its rear joint [y, z]. The flange sits on the front joint, and the other
 // end of the pipe plugs into the flange of the link behind it.
 function pipe(name, front, back, bore, kind, upright) {
  const length = hypot(front[0] - back[0], front[1] - back[1]), size = Math.round(length), pitch = atan2(front[0] - back[0], back[1] - front[1]) / deg
  const at = d => front.map((v, i) => v + (back[i] - v) * d / length)
  rise[name] = pitch
  const [y, z] = at(size / 2 + 1.15), wide = lip(bore), tall = wide - 2
  box('serpentPipe:' + kind, 0, y, z, bore, bore, size, {pitch})
  if (bore > 3) {
   box('serpentFlange', 0, ...front, wide, tall, upright ? 2 : 3, {pitch})
   box('serpentFlange', 0, ...front, tall, wide, upright ? 3 : 2, {pitch})
  } else box('serpentFlange', 0, ...front, wide, wide, 2, {pitch})
  // A point in the frame of the link: `out` from its axis to the back, `d` behind the front joint.
  return (out, d) => {
   const [y, z] = at(d)
   return [y + out * cos(pitch * deg), z + out * sin(pitch * deg), pitch]
  }
 }
 const joints = [root]
 for (const [, length, , , up] of neck.toReversed()) {
  const [y, z] = joints[0]
  joints.unshift([y + length * sin(up * deg), z - length * cos(up * deg)])
 }
 bone('heart', 0, ...root, null)
 let [y, z] = root
 const links = tail.map(([name, length, bore, kind], i) => {
  const next = i + 1 < tail.length ? lip(tail[i + 1][2]) / 2 + .1 : 2.6, back = [next, z + Math.sqrt(length ** 2 - (y - next) ** 2)]
  if (i) bone(name, 0, y, z, i > 1 ? tail[i - 1][0] : 'heart')
  const spot = pipe(name, [y, z], back, bore, kind)
  if (i === 1 || i === 4) {
   const [cy, cz, pitch] = spot(0, length / 2 - .7)
   box('serpentSight', 0, cy, cz, bore + 1, bore - 2, 4, {pitch})
  }
  ;[y, z] = back
  return spot
 })
 // Rattle: three nuts on the thread of the drain plug.
 bone('rattle', 0, y, z, 'tail_6')
 box('steel', 0, y, z + 3, 1, 1, 6)
 box('copper', 0, y, z + 1.5, 4, 4, 2)
 bone('nut', 0, y, z + 4, 'rattle')
 box('steel', 0, y, z + 4, 3, 3, 2, {roll: 45})
 box('copper', 0, y, z + 6.2, 2, 2, 2)

 let parent = 'heart'
 for (let i = neck.length - 1; i >= 0; i--) {
  const [name, , bore, kind] = neck[i]
  bone(name, 0, ...joints[i + 1], parent)
  const spot = pipe(name, joints[i], joints[i + 1], bore, kind, true)
  if (i === 1) {
   const [y, z, pitch] = spot(-3.2, 2.3)
   box('serpentDial', 0, y, z, 5, 1, 4, {pitch})
  }
  if (!i) for (const s of sides) {
   const [y, z, pitch] = spot(.4, 3.4)
   bone('hood_' + side(s), s * 2.6, y, z, name)
   box('serpentHood', s * 5.2, y, z, 5, 1, 8, {pitch})
  }
  parent = name
 }

 // Head: the valve body, with the enamel snout as its outlet.
 const [hy, hz] = joints[0]
 bone('head', 0, hy, hz, 'neck_3')
 box('iron', 0, hy + 3, hz - 2.5, 8, 6, 8)
 box('guard', 0, hy + 6.4, hz - 2.4, 7, 1, 7)
 box('serpentSnout', 0, hy + 2.6, hz - 9.2, 6, 3, 6)
 for (const s of sides) {
  box('guard', s * 4.4, hy + 1.6, hz - 2, 1, 4, 6, {yaw: s * 8})
  box('red', s * 3, hy + 6.2, hz - 6.2, 3, 1, 3, {roll: -s * 16})
  box('ivory', s * 2.2, hy + .4, hz - 11.3, 1, 2, 1)
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.3, hy + 4.7, hz - 5.9, 'head')
  box('serpentEye:' + (s > 0 ? 1 : 0), s * 3.3, hy + 4.7, hz - 5.9, 2, 2, 2)
 }
 bone('jaw', 0, hy + .4, hz - 2, 'head')
 box('steel', 0, hy, hz - 5.6, 6, 1, 10)
 box('lava', 0, hy + .5, hz - 6, 4, 1, 6)
 bone('tongue', 0, hy + 1, hz - 7, 'head')
 box('copper', 0, hy + .9, hz - 9.4, 1, 1, 5)
 for (const s of sides) box('copper', s, hy + 1.2, hz - 12.7, 1, 1, 2, {yaw: -s * 24})

 bone('bonnet', 0, hy + 6.5, hz - 2, 'head')
 box('slate', 0, hy + 7.6, hz - 2, 4, 2, 4)
 box('steel', 0, hy + 9.4, hz - 2, 2, 3, 2)
 bone('wheel', 0, hy + 10.5, hz - 2, 'bonnet')
 box('copper', 0, hy + 10.7, hz - 2, 3, 2, 3)
 box('red', 0, hy + 10.5, hz - 2, 9, 1, 1)
 box('red', 0, hy + 10.5, hz - 2, 1, 1, 9)
 hoop('serpentWheel', 0, hy + 10.5, hz - 2, 5, 4, 1, 1)
 for (const [tag, x, y, z] of [['left', 5, 2, -1], ['right', -5, 2, -1], ['mouth', 0, 1, -12]]) for (let i = 0; i < 3; i++) {
  bone('steam_' + tag + '_' + i, x, hy + y, hz + z, 'head')
  box('steam', x, hy + y, hz + z, 3 - i, 3 - i, 3 - i)
 }
}

const wavelength = 56, tilt = -18
const vents = ['left', 'right', 'mouth']

// Heading of the track at an arc length, in degrees: a sine along the arc bends a pipe less than a sine along z.
const heading = (s, sweep) => sweep * sin(2 * PI * s / wavelength)

// The base stance: how far each neck link rises over the floor and how it turns, from the base to the head.
const stance = [[30, 26], [62, 17], [94, 8], [79, 2]], flat = [[0, 4], [-3, -8], [9, -17], [19, -23]]
const sweep = 33, start = 10

const long = {idle: 4, slither: 2.4, hiss: 2.8, death: 2.6}
// Ground covered by one wavelength of the track.
const stride = Array.from({length: 224}, (_, i) => cos(heading((i + .5) / 4, sweep) * deg) / 4).reduce((a, b) => a + b)

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'slither', length: long.slither, loop: true, travel: true, extra: paced(long.slither, {reach: stride, duty: 1})},
  {key: 'hiss', length: long.hiss, gesture: true}, hit, death(long.death)
 ],
 // Lays every joint on one track over the floor. `s` is the arc length at the front joint of the heart, `prow` lifts the
 // first two links and `curl` the last three.
 lay(p, {s = start, bend = sweep, x = 0, z = 0, curl = [14, 38, 62], shake = 0, prow = [0, 0]}) {
  const step = .25
  let at = wavelength / 4, px = 0, pz = 0
  const go = ds => {
   const a = heading(at + ds / 2, bend) * deg
   px += sin(a) * ds
   pz += cos(a) * ds
   at += ds
  }
  const lead = s - at, count = Math.ceil(Math.abs(lead) / step)
  for (let i = 0; i < count; i++) go(lead / count)
  p.move('heart', px + x, prow.reduce((y, up, i) => y + tail[i][1] * sin(up * deg), 0), pz + z)
  const links = [...tail.map(([name, length], i) => [name, length, i > 4 ? curl[i - 5] : -(prow[i] ?? 0)]), ['rattle', 5, curl[2]]]
  for (const [name, length, up] of links) {
   const [fx, fz] = [px, pz], flat = length * cos(up * deg)
   let far = 0
   while (far < flat) {
    const [bx, bz, was, back] = [px, pz, far, at]
    go(step)
    far = hypot(px - fx, pz - fz)
    if (far >= flat) {
     const k = (flat - was) / (far - was)
     ;[px, pz, at] = [bx + (px - bx) * k, bz + (pz - bz) * k, back + step * k]
    }
   }
   level(p, name, -up, atan2(px - fx, pz - fz) / deg + (name === 'rattle' ? shake : 0))
  }
 },
 // The raised front, from the base to the head. Each entry is [rise, yaw, roll] in the world.
 raise(p, poses) {
  poses.forEach(([up, yaw = 0, roll = 0], i) => level(p, 'neck_' + i, up - rise['neck_' + i], yaw, roll))
 },
 // Loose parts: the fold of the hood, the turn of the hand wheel and of the nut, and the reach of the tongue.
 dress(p, {fold = 34, spin = 0, nut = 0, tongue = 0, flick = 0}) {
  p.turn('bonnet', tilt)
  p.turn('wheel', 0, spin)
  p.turn('nut', 0, 0, nut)
  for (const s of sides) p.turn('hood_' + side(s), 0, -s * fold)
  p.move('tongue', 0, 0, -3.8 * tongue)
  p.turn('tongue', flick)
 },
 // Buzz of the rattle at `hz` swings per second.
 buzz: (t, hz = 5) => sin(2 * PI * hz * t),
 idle(p, u) {
  const t = u * long.idle
  const look = through(u, [[0, 0], [.08, 0], [.17, 1], [.38, 1], [.5, -.9], [.72, -.9], [.84, 0], [1, 0]])
  const taste = max(hold(t, .75, .85, 1.25, 1.4), hold(t, 2.15, 2.25, 2.6, 2.75)), buzz = hold(t, 2.9, 3.1, 3.5, 3.8)
  const twitch = through(t, [[0, 0], [1.5, 0], [1.65, 34], [1.95, 34], [2.1, 0], [3.1, 0], [3.2, -14], [3.35, 0], [4, 0]])
  motion.lay(p, {
   s: start - .9 * breath(u), curl: [14 + 2 * wave(u, .2), 38 + 5 * wave(u, .3) + 6 * buzz, 62 + 6 * wave(u, .38) + 14 * buzz],
   shake: 6 * wave(u, .4) + 13 * buzz * motion.buzz(t)
  })
  motion.raise(p, stance.map(([up, yaw], i) => [
   up + [1, 2, 3, 3][i] * wave(u, .05 * i) + [0, 1, 1, 1][i] * wave(2 * u, .1 + .06 * i),
   yaw + [2, 5, 8, 11][i] * look + [1, 2, 3, 3][i] * wave(u, .3 + .05 * i), [0, -1, -2, -3][i] * look
  ]))
  level(p, 'head', -4 + 2 * wave(2 * u, .3) - 3 * Math.abs(look), 24 * look + 2 * wave(u, .5), 5 * look)
  motion.dress(p, {fold: 34 - 5 * breath(2 * u), spin: twitch, nut: 14 * buzz * motion.buzz(t + .05), tongue: taste, flick: 14 * taste * wave(t, .1, 5)})
  p.turn('jaw', -5 * taste)
  blink(p, t, [.55, 1.9, 3.3])
 },
 // The track stays on the floor and the body runs along it: every link passes where the link before it was.
 slither(p, u) {
  const t = u * long.slither, s = start - wavelength * u, taste = hold(t, .7, .8, 1.2, 1.35)
  motion.lay(p, {s, z: stride * u, curl: [9 + 2 * wave(2 * u, .2), 24 + 4 * wave(2 * u, .3), 40 + 5 * wave(2 * u, .4)], shake: 9 * wave(2 * u, .2)})
  const ahead = [3, 8, 11, 13], keep = [.9, .55, .25, .05], low = [24, 50, 78, 70]
  motion.raise(p, ahead.map((d, i) => [
   low[i] + [1, 2, 3, 3][i] * wave(2 * u, .06 * i), heading(s - d, sweep) * keep[i], [-1, -2, -3, -3][i] * wave(u, .05 * i + .1)
  ]))
  level(p, 'head', -6 + 2.5 * wave(2 * u, .3), -.16 * heading(s - 14, sweep), 2 * wave(u, .35))
  motion.dress(p, {fold: 42 + 4 * wave(2 * u, .35), spin: 11 * wave(u, .1), nut: 16 * wave(2 * u, .3), tongue: taste, flick: 14 * taste * wave(t, .1, 5)})
  p.turn('jaw', -5 * taste)
  blink(p, t, [.5, 1.9])
 },
 hiss(p, u) {
  const t = u * long.hiss
  // Coils back and low, shoots up while the wheel spins open, blows off steam, then sinks back as the valve closes.
  const crouch = hold(t, .05, .45, .5, .75), up = hold(t, .5, .85, 1.75, 2.35), blow = hold(t, .85, 1, 1.6, 1.85)
  const valve = 360 * smooth((t - .4) / 1) - 360 * smooth((t - 1.6) / 1.05), settle = ring(t, 2.3, 1.8, 5)
  const shiver = blow * wave(t, 0, 5)
  motion.lay(p, {
   s: start + 1.4 * crouch - 1.6 * up, prow: [24 * up, 9 * up], curl: [14 + 4 * up, 38 + 14 * up, 62 + 20 * up],
   shake: 15 * hold(t, .3, .6, 1.8, 2.3) * motion.buzz(t)
  })
  motion.raise(p, stance.map(([rise, yaw], i) => [
   rise + [-9, -15, -9, 6][i] * crouch + [22, 18, 6, -6][i] * up + [0, 1, 2, 3][i] * settle,
   yaw * (1 - .5 * up) + [0, .5, 1, 1.5][i] * shiver
  ]))
  level(p, 'head', -4 - 8 * crouch + 9 * up - 2 * blow + 5 * settle, 0, 1.5 * shiver)
  motion.dress(p, {
   fold: 34 - 10 * crouch - 38 * up + 3 * shiver, spin: valve, nut: 14 * hold(t, .3, .6, 1.8, 2.3) * motion.buzz(t + .05),
   tongue: blow, flick: 12 * shiver
  })
  p.turn('jaw', -26 * hold(t, .65, .85, 1.7, 2))
  const cloud = hold(t, .8, .95, 1.6, 2)
  for (const s of sides) puffs(p, [0, 1, 2].map(i => 'steam_' + side(s) + '_' + i), t, {cycles: 2, strength: 1.3 * cloud, travel: [12 * s, 5, -3], offset: s > 0 ? .5 : 0})
  puffs(p, [0, 1, 2].map(i => 'steam_mouth_' + i), t, {cycles: 2, strength: 1.5 * cloud, travel: [0, -1, -14], offset: .2})
  lids(p, 1 - .85 * crouch - .35 * blow)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u), late = ring(t, .03, 4, 8)
  motion.lay(p, {s: start + 1.3 * k, curl: [14 + 5 * k, 38 + 12 * k, 62 + 18 * k], shake: 14 * late})
  motion.raise(p, stance.map(([up, yaw], i) => [up + [6, 12, 17, 12][i] * k, yaw + [3, 7, 12, 16][i] * k, [0, -3, -6, -8][i] * k]))
  level(p, 'head', -4 + 16 * k, 26 * k, -12 * k)
  motion.dress(p, {fold: 34 - 30 * k, spin: 40 * late, nut: 30 * late, tongue: .8 * k})
  p.turn('jaw', -18 * k)
  lids(p, 1 - k)
 },
 death(p, u) {
  const t = u * long.death
  // The pressure goes: one last jerk and a puff, then the column falls link after link from the head down.
  const jerk = hold(t, 0, .15, .2, .5), fall = [.62, .5, .4, .34].map((at, i) => drop((t - at) / [.55, .62, .68, .7][i]))
  const thud = bounce(t, 1.2, .16) * (t > 1.04 ? 1 : 0), limp = [.95, 1.05, 1.15].map(at => drop((t - at) / .42)), rest = smooth((t - 1.2) / .7)
  motion.lay(p, {
   s: start + 1.6 * jerk - 2.4 * smooth((t - .5) / .8), bend: sweep - 5 * smooth((t - .6) / 1),
   curl: [14, 38, 62].map((up, i) => (up + 6 * jerk) * (1 - limp[i]) + 3 * bounce(t, 1.64, .12) * i / 2), shake: 12 * ring(t, .1, 3, 3)
  })
  motion.raise(p, stance.map(([up, yaw], i) => [
   up + [2, 5, 8, 8][i] * jerk + (flat[i][0] - up) * fall[i] + [0, 2, 5, 6][i] * thud, yaw + (flat[i][1] - yaw) * smooth((t - .4) / .8)
  ]))
  level(p, 'head', -4 + 12 * jerk - 28 * smooth((t - .3) / .45) + 3 * thud, -29 * smooth((t - .4) / .9), 4 * rest)
  motion.dress(p, {fold: 34 - 20 * jerk + 6 * rest, spin: 40 * jerk + 300 * (1 - (1 - min(1, t / 2.1)) ** 3), nut: 30 * ring(t, 1.5, 3, 4), tongue: .9 * rest, flick: -6 * rest})
  p.turn('jaw', -14 * jerk - 9 * rest)
  const leak = hold(t, .02, .12, .35, .8)
  for (const s of sides) puffs(p, [0, 1, 2].map(i => 'steam_' + side(s) + '_' + i), t, {cycles: 1.6, strength: leak, travel: [9 * s, 6, 0], offset: s > 0 ? .5 : 0})
  lids(p, 1 - .4 * jerk - smooth((t - 1.25) / .45) * (1 - .4 * jerk))
  p.land(1)
 }
}
