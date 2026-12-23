// Reward sequence: idle, unlock, open, opened, close. Hit plays only from idle. The shell stays planted.
// Every chest shares the key, hinge, loot and topper timing below; its module adds the moving parts of its own.
import {mix, ramp, ease, quick, slow, back, bump, hop, wave, ring} from './curves.mjs'
import {SPIN} from './rig.mjs'

export const lengths = {idle: 3.2, unlock: 1.6, open: 1.6, opened: 3.2, close: 1.2, hit: .5}
export const clipNames = Object.keys(lengths)
export const LID = 108
// Moments in seconds that a chest's own parts can lock on to.
export const beats = {seat: .72, turn: .84, click: 1.1, pop: .05, clear: .24, drop: .38, slam: .75}
const {seat, turn, click, pop, clear, drop, slam} = beats

// Spinners turn with the entity clock plus a clip offset. Every offset starts at zero and ends on whole turns,
// so a state blend never has to unwind a ring or a propeller.
const surges = {
 unlock: {turns: 1, curve: 'math.pow(t.u, 2)'}, open: {turns: 2, curve: 't.u * t.u * (3 - 2 * t.u)'},
 close: {turns: 1, curve: '1 - math.pow(1 - t.u, 3)'}
}
export function spinTrack(clip, {axis, turns}) {
 const base = 'math.mod(q.life_time * ' + SPIN * turns + ', 360)', sign = axis === 'y' ? '' : '-', surge = surges[clip]
 const value = surge
  ? 't.u = math.clamp(q.anim_time / ' + lengths[clip] + ', 0, 1); return ' + sign + '(' + base + ' + ' + 360 * surge.turns * Math.sign(turns) + ' * (' + surge.curve + '));'
  : sign + base
 return ['x', 'y', 'z'].map(k => k === axis ? value : '0')
}

function poser(bones) {
 const pose = {}, known = new Set(bones.map(b => b.name))
 const channel = (name, key) => {
  if (!known.has(name)) throw Error('No bone named ' + name)
  return (pose[name] ??= {position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1]})[key]
 }
 return {
  pose, has: name => known.has(name),
  turn(name, pitch = 0, yaw = 0, roll = 0) { [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v }) },
  move(name, x = 0, y = 0, z = 0) { [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v }) },
  grow(name, x, y = x, z = x) { [x, y, z].forEach((v, i) => { channel(name, 'scale')[i] *= v }) }
 }
}

function director({bones, flights, topper, motion}) {
 const {stop = .48, over = 3, rebound = 3} = motion.lid ?? {}
 const has = name => bones.some(b => b.name === name)
 const handles = bones.filter(b => /^handle_/.test(b.name)).map(b => [b.name, b.pivot[0] < 0 ? -1 : 1])
 const hingeOpen = t => t < stop ? (LID + over) * (1 - (1 - ramp(t, pop, stop)) ** 2)
  : LID + over * Math.cos(2 * Math.PI * 2.1 * (t - stop)) * Math.exp(-5 * (t - stop)) * (1 - ramp(t, 1, 1.35))
 const hingeClose = t => LID * (1 - ramp(t, drop, slam) ** 2.2) + rebound * bump(t, slam, slam + .2)

 // A hanging handle can only swing away from the wall.
 function rattle(p, t, at, strength) {
  for (const [name, s] of handles) p.turn(name, 0, 0, s * strength * Math.abs(ring(t, at, 2.4, 4.5)))
 }
 const flap = 104
 function hasp(p, angle) { if (has('hasp')) p.turn('hasp', angle) }
 function key(p, {size = 1, slide = 0, rise = 0, upright = 0, twist = 0, angle = 0}) {
  p.grow('key', size)
  p.move('key', 0, rise, slide)
  p.turn('key', 90 * upright, twist, -90 * angle)
  p.turn('lock', 0, 0, -90 * angle)
 }

 // The topper keeps its own period, phase and delay, so it never moves in step with the chest or the loot.
 const {at, to, hover = .7, sway = 14, orbit = 0, grow = 1.12, whirl = 1} = topper
 const drift = (p, t, open, k = 1) => {
  const u = t / 3.2
  if (open) {
   p.move('topper', .35 * k * wave(u, 1, .2), 1.25 * hover * k * wave(u, 1, .58) + .2 * k * wave(u, 3, .1), .3 * k * wave(u, 2, .4))
   p.turn('topper', 3 * k * wave(u, 2, .3), sway * k * wave(u, 1, .83), 2.5 * k * wave(u, 1, .05))
  } else {
   p.move('topper', .3 * k * wave(u, 1, .1), hover * k * wave(u, 1, .37) + .15 * k * wave(u, 3, .2), .25 * k * wave(u, 2, .7))
   p.turn('topper', 2.5 * k * wave(u, 2, .15), sway * k * wave(u, 1, .62), 2 * k * wave(u, 1, .9))
  }
 }
 const lift = to.map((v, i) => v - at[i]), alert = [0, 3, 0]

 const hang = ({name, amp = .5, cycles = 1, phase = 0, swing = 10, orbit: turns = 0}, p, t, k = 1) => {
  const u = t / 3.2
  p.move(name, .15 * k * wave(u, 1, phase + .3), amp * k * wave(u, cycles, phase), .15 * k * wave(u, 1, phase + .55))
  p.turn(name, .3 * swing * k * wave(u, 1, phase + .1), turns ? 360 * turns * u * k : swing * k * wave(u, 1, phase + .4), .25 * swing * k * wave(u, cycles, phase + .7))
 }
 const pieces = flights.map((flight, i) => ({phase: (i * .37) % 1, ...flight, at: flight.at, delay: flight.delay ?? i * .07}))
 function reward(p, t, {name, at, to, delay, time = .8, toss = 1.6, grow = 1.15, turns = 1, tilt = [0, 0, 0], ...hover}) {
  const x = ramp(t, clear + delay, clear + delay + time), k = back(x, .9)
  p.move(name, ...[0, 1, 2].map(i => (to[i] - at[i]) * (i === 1 ? k : ease(x)) + (i === 1 ? toss * hop(x) * (1 - x) : 0)))
  p.turn(name, ...tilt.map((v, i) => v * ease(x) - (i === 1 ? 360 * turns * (1 - ease(x)) : 0)))
  p.grow(name, mix(1, grow, quick(x)))
  hang({name, ...hover}, p, t - lengths.open, ease(ramp(t, clear + delay + time * .5, lengths.open)))
 }

 return {
  idle(p, t) {
   key(p, {size: 0})
   drift(p, t, false)
  },
  // The key hangs in the air, swings level, drives home and turns. The latch answers on the click.
  unlock(p, t) {
   const push = slow(ramp(t, .6, seat), 2.4), wind = bump(t, .5, .66)
   key(p, {
    size: back(ramp(t, 0, .24), 1.4), upright: 1 - ease(ramp(t, .26, .54)), twist: 360 * (1 - quick(ramp(t, 0, .4))),
    rise: 1.4 * (1 - ease(ramp(t, .2, .5))), slide: -6.5 * (1 - push) - 1 * wind,
    angle: back(ramp(t, turn, click), 1.3) - .08 * bump(t, turn - .08, turn + .08)
   })
   p.turn('lid', 2.8 * bump(t, click, click + .18) + 1.1 * bump(t, 1.34, 1.44) + 1.9 * bump(t, 1.46, 1.58))
   hasp(p, flap * back(ramp(t, click, click + .28), 1.1))
   rattle(p, t, click, 16)
   drift(p, t, false, 1 - ease(ramp(t, click, 1.45)))
   const hopUp = back(ramp(t, click + .04, 1.56), 1.2)
   p.move('topper', ...alert.map((v, i) => v * hopUp - (i === 1 ? .8 * bump(t, .66, click + .06) : 0)))
   p.turn('topper', 5 * ring(t, click, 3, 7), 0, 9 * ring(t, click + .03, 2.6, 6))
  },
  // The lid flies back and settles on its stop. The topper leaps out of its way before the loot comes out.
  open(p, t) {
   key(p, {angle: 1})
   hasp(p, flap)
   p.turn('lid', hingeOpen(t))
   rattle(p, t, stop, 9)
   for (const piece of pieces) reward(p, t, piece)
   const leap = back(ramp(t, 0, .5), 1.1)
   p.move('topper', ...lift.map((v, i) => i === 1 ? mix(alert[1], v, leap) : v * ease(ramp(t, .1, .9))))
   p.turn('topper', 7 * bump(t, .02, .5), 360 * whirl * quick(ramp(t, 0, 1.25)))
   p.grow('topper', mix(1, grow, ease(ramp(t, .3, 1.2))))
   drift(p, t - lengths.open, true, ease(ramp(t, .6, lengths.open)))
   if (orbit) p.turn('topper', 0, 360 * orbit * (t - lengths.open) / 3.2 * ease(ramp(t, .6, lengths.open)))
  },
  opened(p, t) {
   key(p, {angle: 1})
   hasp(p, flap)
   p.turn('lid', LID)
   for (const {name, at, to, grow = 1.15, tilt = [0, 0, 0], ...hover} of pieces) {
    p.move(name, ...to.map((v, i) => v - at[i]))
    p.turn(name, ...tilt)
    p.grow(name, grow)
    hang({name, ...hover}, p, t)
   }
   p.move('topper', ...lift)
   p.turn('topper', 0, 360 * orbit * t / 3.2)
   p.grow('topper', grow)
   drift(p, t, true)
  },
  // The loot drops first and the key leaves. The lid slams, lifts off its seat once and parks.
  close(p, t) {
   key(p, {angle: 1 - ease(ramp(t, 0, .16)), slide: -5 * ease(ramp(t, .14, .36)), size: 1 - slow(ramp(t, .2, .38))})
   hasp(p, flap * (1 - slow(ramp(t, slam + .02, slam + .26), 2)) + 12 * bump(t, slam + .26, slam + .4))
   p.turn('lid', hingeClose(t))
   rattle(p, t, slam, 24)
   pieces.forEach(({name, at, to, grow = 1.15, tilt = [0, 0, 0], ...hover}, i) => {
    const wait = (pieces.length - 1 - i) * .025, x = ramp(t, .02 + wait, .4 + wait), k = 1 - slow(x, 2)
    p.move(name, ...to.map((v, i) => (v - at[i]) * (i === 1 ? k : 1 - ease(x)) + (i === 1 ? .9 * bump(t, 0, .16) : 0)))
    p.turn(name, ...tilt.map(v => v * (1 - ease(ramp(x, 0, .55)))))
    p.grow(name, mix(1, grow, 1 - ease(x)))
    hang({name, ...hover, orbit: 0}, p, t, 1 - ease(ramp(t, 0, .2)))
   })
   const fall = ease(ramp(t, slam - .1, 1.08))
   p.move('topper', ...lift.map((v, i) => v * (1 - fall) - (i === 1 ? .9 * bump(t, 1, lengths.close) : 0)))
   p.turn('topper', 6 * bump(t, slam, 1.1), 360 * quick(ramp(t, .2, lengths.close)))
   p.grow('topper', mix(grow, 1, ease(ramp(t, .3, 1))))
   drift(p, t, true, 1 - ease(ramp(t, 0, .4)))
   drift(p, t - lengths.close, false, ease(ramp(t, .8, lengths.close)))
  },
  hit(p, t) {
   key(p, {size: 0})
   p.turn('lid', (rebound + 2) * bump(t, 0, .16) + 1.6 * bump(t, .16, .3))
   hasp(p, 16 * Math.abs(ring(t, .02, 3, 9)))
   rattle(p, t, .02, 20)
   drift(p, 0, false)
   p.turn('topper', 8 * ring(t, .02, 3, 7), 0, 12 * ring(t, .05, 2.6, 6) * (1 - ramp(t, .36, .5)))
   p.move('topper', 0, 1.2 * bump(t, .02, .3))
  }
 }
}

const neutral = {position: 0, rotation: 0, scale: 1}
const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(p) {
 const shared = director(p)
 return Object.fromEntries(clipNames.map(name => {
  const length = lengths[name], count = Math.round(length * 20), tracks = {}
  const frames = Array.from({length: count + 1}, (_, i) => {
   const pose = poser(p.bones), t = i / 20
   shared[name](pose, t)
   p.motion[name]?.(pose, t, t / length)
   return pose.pose
  })
  for (const {name: bone} of p.bones) for (const key of ['position', 'rotation', 'scale']) {
   const values = frames.map(frame => tidy(frame[bone]?.[key] ?? Array(3).fill(neutral[key])))
   if (key === 'rotation' && p.spins[bone] || values.every(v => v.every(n => n === neutral[key]))) continue
   ;(tracks[bone] ??= {})[key] = Object.fromEntries(values.map((v, i) => [(i / 20).toFixed(2), v]))
  }
  for (const [bone, spin] of Object.entries(p.spins)) (tracks[bone] ??= {}).rotation = spinTrack(name, spin)
  return ['animation.modelling.' + p.id + '.' + name, {
   animation_length: length, loop: name === 'idle' || name === 'opened' ? true : 'hold_on_last_frame', bones: tracks
  }]
 }))
}
