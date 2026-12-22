import {sides} from './kit.mjs'
import {products} from './models.mjs'
import {vertices, bounds, poseAt, effect} from './rig.mjs'
import {side, sign} from '../_build/sides.mjs'
import {kartMotions} from './kartmotion.mjs'
import {limbs, floorSpeed} from './limbs.mjs'
import {dangle, loose} from './dangle.mjs'
import {founders} from './founders/index.mjs'
import {guests} from './guests/index.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death} from './beats.mjs'

const {sin, cos, PI, max, min, abs} = Math

function poser(bones) {
 const pose = {}
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 const turn = (name, pitch = 0, yaw = 0, roll = 0) => [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
 const move = (name, x = 0, y = 0, z = 0) => [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
 function shut(amount) {
  for (const {name} of bones) {
   if (name.startsWith('lids')) move(name, 0, 0, -1.8 * amount)
   if (/^lid_(right|left)$/.test(name)) move(name, sign(name.slice(4)) * 1.8 * amount)
  }
 }
 const blink = (t, ...times) => shut(times.some(at => abs(t - at) < .07) ? 1 : 0)
 function squat(legs, depth) {
  move('heart', 0, -depth)
  for (const leg of legs) move(leg, 0, depth)
 }
 // Lets a part go from wherever the pose has it toward the given turn, and its socket back into place.
 // A bone the creature does not have is left out, so one beat serves legs with and without knees.
 const ease = (name, amount, pitch = 0, yaw = 0, roll = 0) => {
  if (!bones.some(b => b.name === name)) return
  const now = channel(name, 'rotation'), at = channel(name, 'position')
  ;[-pitch, yaw, -roll].forEach((v, i) => { now[i] += (v - now[i]) * amount; at[i] *= 1 - amount })
 }
 const grow = (name, x, y = x, z = x) => { pose[name] ??= {}; pose[name].scale = [x, y, z] }
 // Drops the whole body until the lowest matching solid part touches the floor; steam never counts.
 function land(weight = 1, pattern = /./) {
  const {low} = bounds(vertices(bones, {...poseAt(bones), ...full(pose)}, ({name}) => !effect(name) && pattern.test(name)))
  move('heart', 0, -low[1] * weight)
 }
 return {pose, turn, move, ease, shut, blink, squat, grow, land, ...limbs(bones, pose)}
}

// Teahouse machines: steam puffs grow from nothing, drift and fade; bodies drop with p.land.
const drop = t => unit(t) ** 2
const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
const machineDeath = length => ({key: 'death', length})
const vapor = [0, 1, 2].map(i => 'steam_' + i)
function puffs(p, u, {cycles, strength = 1, travel: [x, y, z], spread = .33, offset = 0}) {
 vapor.forEach((name, i) => {
  const phase = ((u * cycles + i * spread + offset) % 1 + 1) % 1
  p.move(name, x * phase, y * phase, z * phase)
  p.grow(name, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39)))
 })
}

const kettle = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'pour', length: 3, gesture: true}, hit(), machineDeath(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  puffs(p, u, {cycles: 2, strength: .7, travel: [3, 9, -1]})
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 1440 * u)
  puffs(p, u, {cycles: 2, strength: .8, travel: [2, 6, 9]})
 },
 pour(p, u) {
  const tip = hold(u, .12, .32, .7, .88), glug = tip * wave(u, 0, 9)
  p.move('heart', 0, 2 * tip + .5 * wave(u, 0, 2))
  p.turn('heart', -4 * tip, -14 * tip, -18 * tip + 1.5 * glug)
  p.turn('rotor', 0, 1080 * u + 720 * smooth(u))
  puffs(p, u, {cycles: 4, strength: .7 + .9 * tip, travel: [7 * tip + 2, 10 - 4 * tip, -1]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 12 * k, 0, 14 * k)
  p.turn('rotor', 0, 360 * u)
  puffs(p, u, {cycles: 1, strength: 1.2 * k, travel: [3, 7, 0]})
 },
 death(p, u) {
  const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
  p.turn('heart', 8 * hold(u, 0, .15, .25, .42), 30 * fall, 34 * tip + 3 * rock)
  p.turn('rotor', 0, 720 * (1 - (1 - min(1, u / .5)) ** 2))
  puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [3, 9, -1]})
  p.land(fall)
 }
}

const drone = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'deliver', length: 3.4, gesture: true}, hit(), machineDeath(2.2)
 ],
 rotors(p, turns) {
  p.turn('rotor_front', 0, 360 * turns)
  p.turn('rotor_rear', 0, -360 * turns)
 },
 swing(p, pitch, roll) {
  for (const name of ['cargo', 'winch']) p.turn(name, pitch, 0, roll)
 },
 idle(p, u) {
  p.move('heart', 0, 1.1 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  drone.rotors(p, 3 * u)
  drone.swing(p, -3 * wave(u, .45), 3 * wave(u, .6))
  puffs(p, u, {cycles: 1, strength: .5, travel: [1, 7, 2]})
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  drone.rotors(p, 2 * u)
  drone.swing(p, 13 + 2 * wave(u, .3, 2), -2 * wave(u, .2))
  puffs(p, u, {cycles: 2, strength: .6, travel: [0, 5, 9]})
 },
 deliver(p, u) {
  const lower = hold(u, .08, .36, .66, .92), open = hold(u, .36, .44, .58, .66), jolt = bounce(u, .38, .05) + bounce(u, .93, .05)
  const reach = 6 * lower
  p.move('heart', 0, 1.5 * lower + .6 * wave(u, 0, 2))
  p.turn('heart', 2 * jolt)
  drone.rotors(p, 6 * u)
  p.grow('winch', 1, 1 + reach / 5, 1)
  p.move('cargo', 0, -reach - .6 * jolt)
  p.move('lid', 0, 2.5 * open)
  p.turn('lid', -14 * open)
  puffs(p, u, {cycles: 4, strength: .4 + 1.2 * open, travel: [0, 9, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  drone.rotors(p, u)
  drone.swing(p, -14 * k, -10 * k)
  p.move('lid', 0, 1.5 * k)
  puffs(p, u, {cycles: 1, strength: k, travel: [0, 6, 0]})
 },
 death(p, u) {
  const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
  p.turn('heart', 8 * hold(u, 0, .15, .25, .42), 30 * fall, 34 * tip + 3 * rock)
  drone.rotors(p, 2 * (1 - (1 - min(1, u / .42)) ** 2))
  drone.swing(p, 0, -20 * tip)
  puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [0, 7, 0]})
  p.land(fall)
 }
}

const cartWheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))
const roaster = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: 2.4, loop: true, travel: true},
  {key: 'roast', length: 3, gesture: true}, hit(), machineDeath(2)
 ],
 wheels(p, angle) {
  for (const name of cartWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('drum', -360 * u)
 },
 roll(p, u) {
  roaster.wheels(p, -1080 * u)
  p.turn('drum', -360 * u)
 },
 roast(p, u) {
  const spin = hold(u, .1, .3, .75, .92), buzz = spin * wave(u, 0, 20)
  p.turn('drum', -360 * u - 1440 * smooth((u - .1) / .82))
  p.move('heart', .2 * buzz, .3 * spin * lift(u, 0, 10))
  p.turn('heart', 1.5 * spin, 0, .8 * buzz)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('drum', -90 * u)
  roaster.wheels(p, 30 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('drum', -360 * (1 - (1 - min(1, u / .5)) ** 2))
  roaster.wheels(p, -40 * smooth(u / .6))
  p.land()
 }
}

const sampan = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'swerve', length: 2.4, gesture: true}, hit(), machineDeath(2)
 ],
 cushion(p, u, cycles, strength = 1) {
  puffs(p, u, {cycles, strength, travel: [0, -2, 7]})
 },
 idle(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u))
  p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
  p.turn('fan', 0, 0, 1080 * u)
  p.turn('rudder', 0, 6 * wave(u, .1))
  sampan.cushion(p, u, 2)
 },
 glide(p, u) {
  p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
  p.turn('heart', -3, 0, 2 * wave(u))
  p.turn('fan', 0, 0, 1440 * u)
  p.turn('rudder', 0, 10 * wave(u))
  sampan.cushion(p, u, 2, 1.1)
 },
 swerve(p, u) {
  const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
  p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 360 * k, 14 * bank)
  p.turn('fan', 0, 0, 2160 * u)
  p.turn('rudder', 0, -26 * bank)
  sampan.cushion(p, u, 3, 1 + .5 * bank)
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('heart', 0, 2, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('fan', 0, 0, 360 * u)
  sampan.cushion(p, u, 1)
 },
 death(p, u) {
  const sink = smooth(u / .5), tip = bounce(u, .5, .1), rest = smooth((u - .5) / .3)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
  p.turn('fan', 0, 0, 720 * (1 - (1 - min(1, u / .6)) ** 2))
  p.turn('rudder', 0, 12 * rest)
  sampan.cushion(p, u, 2, 1 - smooth(u / .4))
  p.land(sink)
 }
}

const strider = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'whirl', length: 2.6, gesture: true}, hit(), machineDeath(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), -bend)
   p.turn('shin_' + side(s), 2 * bend)
  }
 },
 idle(p, u) {
  strider.knees(p, 4 * breath(u))
  p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
  p.turn('pinwheel', 0, 0, 720 * u)
  puffs(p, u, {cycles: 2, strength: .8, travel: [2, 10, 3]})
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.move('leg_' + side(s), 0, up)
   p.turn('shin_' + side(s), -30 * up)
  }
  p.turn('pinwheel', 0, 0, 720 * u)
  puffs(p, u, {cycles: 1, strength: 1, travel: [1, 9, 9]})
  p.land(1, /shin_/)
 },
 whirl(p, u) {
  const k = hold(u, .06, .22, .7, .88), blast = k * lift(u, 0, 6)
  strider.knees(p, 10 * hold(u, 0, .12, .16, .3))
  p.turn('heart', -5 * k, 0, 1.2 * k * wave(u, 0, 10))
  p.turn('pinwheel', 0, 0, 360 * u + 1800 * smooth((u - .06) / .82))
  puffs(p, u, {cycles: 5, strength: 1 + .8 * k, travel: [3, 12 + 10 * blast, 2]})
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = recoil(u)
  strider.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  p.turn('pinwheel', 0, 0, 180 * u)
  puffs(p, u, {cycles: 1, strength: k, travel: [2, 8, 0]})
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), fall = drop((u - .25) / .32), rest = bounce(u, .6, .07)
  strider.knees(p, 22 * buckle - 12 * fall)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * fall + 3 * rest, 25 * fall)
  for (const s of sides) p.turn('leg_' + side(s), 14 * fall)
  p.turn('pinwheel', 0, 0, 540 * (1 - (1 - min(1, u / .6)) ** 2))
  puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [2, 10, 3]})
  p.land()
 }
}

const cooker = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'boil', length: 2.6, gesture: true}, hit(), machineDeath(2)
 ],
 idle(p, u) {
  const squat = breath(u)
  p.move('foot', 0, -1 + 1.4 * squat)
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.move('lid', 0, .4 * lift(u, .1, 4))
  puffs(p, u, {cycles: 2, strength: .8, travel: [1, 9, 1]})
  p.land(1, /foot/)
 },
 hop(p, u) {
  const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), push = hold(u, .08, .22, .5, .8)
  const air = sin(PI * min(1, max(0, (u - .12) / .76)))
  p.move('foot', 0, -1 + 1.3 * crouch - 3 * push)
  p.turn('heart', -6 * air + 4 * crouch)
  p.turn('foot', 6 * air)
  p.move('lid', 0, 1.2 * crouch)
  puffs(p, u, {cycles: 1, strength: 1.1, travel: [0, 8, 8]})
  p.land(1, /foot/)
  p.move('heart', 0, 7 * air)
 },
 boil(p, u) {
  const k = hold(u, .06, .2, .7, .9), shake = k * wave(u, 0, 14)
  p.move('foot', 0, -1 + 1.4 * k)
  p.turn('heart', -3 * k, 0, 1.6 * shake)
  p.move('lid', 0, 1.6 * k * lift(u, 0, 7))
  p.turn('lid', 4 * k * wave(u, .2, 7), 0, 4 * k * wave(u, 0, 7))
  puffs(p, u, {cycles: 3, strength: 1 + .9 * k, travel: [0, 12 + 8 * k, 0]})
  p.land(1, /foot/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('foot', 0, 1.3 * k - 1)
  p.turn('heart', 9 * k, 0, 8 * k)
  p.move('lid', 0, 2 * k)
  puffs(p, u, {cycles: 1, strength: k, travel: [0, 7, 0]})
  p.land(1, /foot/)
 },
 death(p, u) {
  const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
  p.move('foot', 0, 1.2 * sag - 1)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
  p.turn('lid', 0, 0, 12 * tip)
  puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 9, 1]})
  p.land()
 }
}

export const motions = {
 ...Object.fromEntries([...founders, ...guests].map(({id, motion}) => [id, motion])),
 kettle_copter: kettle, steamer_drone: drone, roaster_cart: roaster, fan_sampan: sampan, lantern_strider: strider, cooker_hopper: cooker
}
Object.assign(motions, kartMotions(products, {wave, smooth, hold, arc, bounce, unit, recoil}))
export const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const tidy = values => values.map(n => +n.toFixed(3) || 0)
const step = .05
const near = (a, b) => a.every((v, i) => abs(v - b[i]) <= .02)
function thin(keys) {
 const kept = [0]
 for (let from = 0; from < keys.length - 1;) {
  let to = from + 1
  const fits = end => keys.slice(from + 1, end).every((v, i) => near(v, v.map((_, c) =>
   keys[from][c] + (keys[end][c] - keys[from][c]) * (i + 1) / (end - from))))
  while (to + 1 < keys.length && fits(to + 1)) to++
  kept.push(from = to)
 }
 return kept
}
function family(bones, root) {
 const names = new Set([root])
 for (const {name, parent} of bones) if (names.has(parent)) names.add(name)
 return bone => names.has(bone.name)
}
function full(pose) {
 return Object.fromEntries(Object.entries(pose).map(([name, {position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1]}]) => [name, {position, rotation, scale}]))
}
function lowest(bones, pose, root, skip) {
 return bounds(vertices(bones, {...poseAt(bones), ...full(pose)}, bone => family(bones, root)(bone) && !effect(bone.name) && !skip.has(bone.name))).low[1]
}
// Parts named in `dangles` swing on their own, so they neither hold the body up nor follow their curves to the letter.
// A clip marked `pace` follows the ground speed at which its planted feet stay with the floor.
export function animate(id) {
 const motion = motions[id], {bones} = products.find(p => p.id === id), hanging = loose(bones, motion.dangles)
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', settle = [], land, rate, pace}) => {
  const count = Math.round(length / step), frames = []
  for (let i = 0; i <= count; i++) {
   const p = poser(bones), u = loop === true ? i % count / count : i / count
   motion[key](p, u, u * length)
   for (const root of settle) p.move(root, 0, -lowest(bones, p.pose, root, hanging))
   if (land) p.move('heart', 0, -lowest(bones, p.pose, 'heart', hanging) * unit(u / .72) ** 2)
   frames.push(p.pose)
  }
  if (motion.dangles) dangle(bones, frames, motion.dangles, {key, step, loop: loop === true})
  if (pace) rate = 'q.anim_time + q.delta_time * math.clamp(q.ground_speed * ' + +(16 / floorSpeed(bones, frames, step)).toFixed(4) + ', 0.3, 3.0)'
  const tracks = {}
  for (const name of new Set(frames.flatMap(Object.keys))) for (const channel of ['position', 'rotation', 'scale']) {
   const rest = channel === 'scale' ? 1 : 0
   const keys = frames.map(pose => tidy(pose[name]?.[channel] ?? [rest, rest, rest]))
   if (keys.every(v => v.every(n => n === rest))) continue
   ;(tracks[name] ??= {})[channel] = Object.fromEntries(thin(keys).map(i => [(i * step).toFixed(2), keys[i]]))
  }
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...(rate ? {anim_time_update: rate} : {}), bones: tracks}]
 }))
}
