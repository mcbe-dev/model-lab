import {sides} from './kit.mjs'
import {products} from './models.mjs'
import {vertices, bounds, poseAt, effect} from './rig.mjs'
import {side, sign} from '../_build/sides.mjs'
import {kartMotions} from './kartmotion.mjs'
import {limbs, stride, ring} from './limbs.mjs'
import {guests} from './guests/index.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death, four, two, diagonal} from './beats.mjs'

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
 const grow = (name, x, y = x, z = x) => { pose[name] ??= {}; pose[name].scale = [x, y, z] }
 // Drops the whole body until the lowest matching solid part touches the floor; steam never counts.
 function land(weight = 1, pattern = /./) {
  const {low} = bounds(vertices(bones, {...poseAt(bones), ...full(pose)}, ({name}) => !effect(name) && pattern.test(name)))
  move('heart', 0, -low[1] * weight)
 }
 return {pose, turn, move, shut, blink, squat, grow, land, ...limbs(bones, pose)}
}

const dice = Array.from({length: 8}, (_, i) => 'dice_' + i)
const lanes = [1, 5, 7, 0, 4, 6, 3, 2]
function tilt(p, pitch) {
 p.turn('wok', pitch)
 p.move('wok', 0, .07 * abs(pitch))
}
function chef(p, u, sway = 1) {
 tilt(p, -13)
 p.move('jaw', 0, -1.2)
 for (const s of sides) p.turn('knot_' + side(s), 4 * sway * wave(u, .2) + 4, 0, s * 3 * sway * wave(u, .3))
}
const panda = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true, settle: ['heart']},
  {key: 'slam', length: 1.8, trigger: true, settle: ['heart']}, {key: 'fling', length: 2.4, trigger: true, settle: ['heart']},
  {key: 'toss', length: 2.6, gesture: true}, hit(), death(2.8)
 ],
 idle(p, u, t) {
  chef(p, u)
  p.squat(two, .5 * breath(u))
  p.turn('head', 1.5 * wave(u, .1), 4 * wave(u, .2), 3 * wave(u))
  p.move('jaw', 0, -.8 * breath(2 * u))
  p.turn('forearm_left', 3 * wave(u, .1))
  tilt(p, -3 * wave(u, .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 8 * bounce(u, .62, .03))
  p.blink(t, 1.2, 1.5, 3.1)
 },
 walk(p, u) {
  chef(p, u, 2)
  p.turn('heart', 0, 4 * wave(u, .25), 4 * wave(u))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u, .25), -3 * wave(u))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 13 * wave(u, delay))
   p.move('leg_' + side(s), 0, .6 * lift(u, delay))
  }
  p.turn('apron', 13 * abs(wave(u)))
  p.turn('arm_left', 3 * wave(u, .1, 2))
  tilt(p, -3 * wave(u, .1, 2))
 },
 slam(p, u) {
  const wind = hold(u, 0, .34, .42, .54), smash = hold(u, .42, .54, .66, 1)
  chef(p, u)
  p.turn('heart', 5 * wind - 12 * smash, -16 * wind + 16 * smash)
  p.turn('head', -2 * wind + 10 * smash, 12 * wind - 12 * smash)
  p.move('jaw', 0, -1.6 * (wind + smash))
  p.turn('arm_left', 16 * wind - 10 * smash, -22 * wind)
  p.turn('forearm_left', 16 * wind - 13 * smash, -8 * wind)
  tilt(p, -26 * wind + 28 * smash)
  p.turn('apron', 8 * smash)
  for (const s of sides) p.turn('leg_' + side(s), -5 * wind + 12 * smash, 16 * wind - 16 * smash)
  dice.forEach((name, i) => p.move(name, 0, (4 + i % 3 * 2) * arc((u - .52 - i * .006) / .2)))
 },
 fling(p, u) {
  const wind = hold(u, 0, .22, .28, .38), push = hold(u, .28, .38, .5, .72)
  chef(p, u)
  p.turn('heart', 4 * wind - 7 * push, -8 * wind + 8 * push)
  p.turn('head', 4 * push, 8 * wind - 8 * push)
  p.move('jaw', 0, -1.8 * push)
  p.turn('forearm_left', -8 * wind + 14 * push)
  tilt(p, 14 * wind - 14 * push)
  for (const s of sides) p.turn('leg_' + side(s), -4 * wind + 7 * push)
  dice.forEach((name, i) => {
   const t = unit((u - .33 - i * .012) / .5), out = sin(PI * t)
   p.move(name, (lanes[i] - 3.5) * 8 * out * smooth(t * 3), 26 * out ** .6, -78 * smooth((t - .06) / .5) * (1 - smooth((t - .46) / .46)))
   p.turn(name, -720 * t)
  })
 },
 toss(p, u) {
  const dip = hold(u, .02, .16, .18, .26), up = hold(u, .18, .27, .34, .5), caught = hold(u, .68, .75, .78, .95)
  chef(p, u)
  p.squat(two, 1.2 * dip + .8 * caught)
  p.turn('forearm_left', -9 * dip + 12 * up - 6 * caught)
  tilt(p, 7 * dip - 8 * up + 5 * caught)
  const watch = hold(u, .22, .36, .6, .78)
  p.turn('head', 9 * watch, -11 * hold(u, .05, .3, .66, .95))
  p.move('jaw', 0, -1.6 * watch)
  dice.forEach((name, i) => {
   const t = (u - .25 - i * .008) / (.4 + i % 3 * .03)
   p.move(name, 0, (30 + i % 3 * 9) * arc(t))
   p.turn(name, 360 * smooth(t), 0)
  })
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 9 * caught)
 },
 hit(p, u) {
  const k = breath(u)
  chef(p, u)
  p.turn('heart', 3 * k)
  p.turn('head', 5 * k, 7 * k)
  for (const leg of two) p.turn(leg, -3 * k)
  tilt(p, -4 * k)
  p.move('jaw', 0, -1.4 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const sway = hold(u, 0, .16, .2, .34), fall = unit((u - .2) / .34) ** 2, thud = bounce(u, .62, .07)
  const pitch = 86 * fall - 5 * thud, yaw = -64 * smooth((u - .26) / .3)
  chef(p, u, 0)
  p.turn('heart', -6 * sway + pitch)
  p.turn('head', -4 * sway - 2 * fall, 0, 7 * smooth((u - .55) / .2))
  p.turn('forearm_left', 0, yaw)
  p.turn('wok', 13 * fall - pitch, -yaw)
  p.move('wok', -7.6 * fall, -5 * fall, -3.7 * fall - 5 * arc(fall))
  for (const s of sides) p.turn('knot_' + side(s), -6 * fall)
  p.turn('leg_right', 12 * fall)
  p.turn('leg_left', 5 * fall)
  p.turn('apron', 12 * fall)
  p.move('jaw', 0, -1.4 * smooth(u / .2))
  p.shut(smooth((u - .5) / .14))
 }
}

function luggage(p, u, sway = 1) {
 p.turn('stack', 0, 0, 1.2 * sway * wave(u, .15))
 p.turn('basket', 0, 0, 1.6 * sway * wave(u, .3))
 p.turn('bib', 5 * sway * wave(u, .2) + 5, 0, 2 * sway * wave(u, .35))
 p.turn('tail', -8, 0, 14 * sway * wave(u, .2, 2))
}
const boar = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.2, loop: true, settle: ['heart']},
  {key: 'charge', length: 2, trigger: true, settle: ['heart']}, {key: 'steam', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u, t) {
  luggage(p, u)
  p.squat(four, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 4 * wave(u, .25))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * bounce(u, s > 0 ? .3 : .7, .04))
  p.turn('lid', 3 * max(0, wave(u, 0, 9)) * hold(u, .5, .55, .6, .66))
  p.blink(t, .9, 2.7)
 },
 walk(p, u) {
  luggage(p, u, 1.6)
  p.turn('heart', 0, 1.5 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1, 2), -2 * wave(u))
  for (const leg of four) {
   p.turn(leg, 15 * wave(u, diagonal(leg)))
   p.move(leg, 0, 1.1 * lift(u, diagonal(leg)))
  }
  p.turn('lid', 2.5 * max(0, wave(u, .2, 2)))
 },
 charge(p, u) {
  const wind = hold(u, 0, .28, .4, .5), rush = hold(u, .4, .56, .64, 1), gallop = hold(u, .42, .5, .6, .72)
  luggage(p, u, .6)
  p.move('heart', 0, 0, 7 * wind - 26 * rush)
  p.turn('heart', -3 * wind + 4 * gallop)
  p.turn('head', -7 * wind + 8 * rush)
  p.move('head', 0, 0, -2.4 * rush)
  for (const leg of four) p.turn(leg, 3 * wind + 17 * gallop * (leg.includes('front') ? 1 : -1) * wave(u, 0, 6))
  p.turn('leg_front_left', 16 * max(0, wave(u, 0, 8)) * wind)
  p.turn('bib', -4 * wind - 5 * gallop)
  p.turn('lid', 12 * hold(u, .54, .6, .62, .74))
  for (const s of sides) p.turn('ear_' + side(s), 14 * (wind + rush))
 },
 steam(p, u, t) {
  const open = hold(u, .22, .36, .7, .84), rattle = hold(u, .04, .1, .18, .26)
  luggage(p, u, .5)
  p.turn('basket', 0, 0, 1.6 * rattle * wave(u, 0, 18))
  p.turn('lid', 4 * rattle * max(0, wave(u, 0, 20)) + 52 * open + 3 * open * wave(u, 0, 6))
  const look = hold(u, .1, .3, .72, .95)
  p.turn('head', 3 * look, 11 * look, 2 * look)
  p.move('head', 0, 0, -3 * look)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 9 * open)
  p.blink(t, 1.5, 1.8)
 },
 hit(p, u) {
  const k = breath(u)
  luggage(p, 0)
  p.turn('head', 4 * k, 6 * k)
  p.move('head', 0, 0, -1.6 * k)
  p.squat(four, .8 * k)
  p.turn('basket', 0, 0, -3 * k)
  p.turn('lid', 9 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const kneel = hold(u, 0, .18, .24, .42), fall = unit((u - .22) / .34) ** 2, thud = bounce(u, .62, .06)
  luggage(p, 0)
  p.turn('heart', -5 * kneel, 0, 82 * fall - 4 * thud)
  p.turn('head', -5 * kneel, 4 * fall, -4 * smooth((u - .5) / .2))
  for (const leg of four) p.turn(leg, (leg.includes('front') ? 10 : -10) * fall)
  p.turn('lid', 16 * thud)
  p.turn('bib', -6 * fall)
  p.shut(smooth((u - .46) / .14))
 }
}

function broth(p, u, sway = 1) {
 for (const s of sides) {
  p.turn('whisker_' + side(s), 0, 0, s * 4 * sway * wave(u, .2))
  p.turn('beard_' + side(s), 4 * sway * wave(u, .15 + (s > 0 ? .08 : 0)) + 3, 0, 1.5 * sway * wave(u, .3))
  p.turn('beard_tip_' + side(s), 6 * sway * wave(u, .3 + (s > 0 ? .08 : 0)))
 }
 p.turn('tassel', 5 * sway * wave(u, .2), 0, 6 * sway * wave(u, .35))
}
function plant(p, pitch = 0, yaw = 0, rise = 0) {
 p.turn('arm_left', pitch, yaw)
 p.turn('staff', -pitch, -yaw)
 p.move('staff', 0, rise)
}
const sage = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, settle: ['heart']},
  {key: 'lunge', length: 1.8, trigger: true, settle: ['heart']}, {key: 'tap', length: 2.6, gesture: true}, hit(), death(2.6)
 ],
 idle(p, u, t) {
  broth(p, u)
  p.squat(two, .4 * breath(u))
  p.move('staff', 0, .4 * breath(u))
  p.turn('head', 1.2 * wave(u, .1), 5 * wave(u, .2), 1.5 * wave(u))
  p.turn('arm_right', 5 * wave(u, .1), 0, -3 * breath(u))
  p.turn('stole', 2 * breath(u))
  p.blink(t, 1, 2.6, 2.9)
 },
 walk(p, u) {
  broth(p, u, 1.6)
  p.turn('heart', -2, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2, -3 * wave(u), -1.5 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 20 * wave(u, delay))
   p.move('leg_' + side(s), 0, 1 * lift(u, delay))
  }
  p.turn('stole', 8 * abs(wave(u)))
  p.turn('arm_right', 14 * wave(u))
  plant(p, 7 * wave(u, .5), 0, 2 + 2 * lift(u, .5))
 },
 lunge(p, u) {
  const wind = hold(u, 0, .3, .38, .48), thrust = hold(u, .38, .5, .62, 1), level = hold(u, .04, .28, .66, .96)
  broth(p, u, .6)
  p.move('heart', 0, 0, 4 * wind - 9 * thrust)
  p.turn('heart', 3 * wind - 7 * thrust, -14 * wind + 10 * thrust)
  p.turn('head', -2 * wind + 6 * thrust, 12 * wind - 9 * thrust)
  p.turn('arm_left', 8 * level + 20 * thrust, -10 * level)
  p.turn('staff', -82 * level - 12 * thrust, 10 * level)
  p.move('staff', 0, 0, 4 * wind - 4 * thrust)
  p.turn('arm_right', -14 * thrust, 0, -10 * level)
  p.turn('leg_left', -3 * wind + 22 * thrust)
  p.turn('leg_right', -3 * wind - 12 * thrust)
  p.turn('stole', 10 * thrust)
  for (const s of sides) p.turn('beard_' + side(s), 10 * wind - 7 * thrust)
 },
 tap(p, u, t) {
  const raise = hold(u, .06, .24, .28, .34) + hold(u, .4, .52, .56, .62), knock = bounce(u, .35, .04) + bounce(u, .63, .04)
  const jolt = hold(u, .34, .37, .4, .55) + hold(u, .62, .65, .7, .9)
  broth(p, u, .5)
  plant(p, 12 * raise, 0, 5 * raise)
  p.turn('head', 3 * raise - 4 * jolt, -8 * hold(u, .05, .2, .7, .95))
  p.squat(two, .8 * knock)
  p.move('staff', 0, .8 * knock)
  for (const s of sides) {
   p.turn('whisker_' + side(s), 0, 0, s * 16 * jolt)
   p.turn('beard_' + side(s), 8 * jolt)
   p.turn('beard_tip_' + side(s), 12 * jolt)
  }
  p.turn('tassel', 0, 0, 18 * jolt * wave(u, 0, 5))
  p.blink(t, .91, 1.64)
 },
 hit(p, u) {
  const k = breath(u)
  broth(p, 0)
  p.turn('head', 5 * k, 6 * k)
  p.squat(two, .5 * k)
  p.move('staff', 0, .5 * k)
  p.turn('arm_right', 12 * k)
  for (const s of sides) p.turn('whisker_' + side(s), 0, 0, s * 14 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const wobble = hold(u, 0, .14, .18, .3), fall = unit((u - .18) / .36) ** 2, thud = bounce(u, .6, .06)
  broth(p, 0)
  p.turn('heart', -6 * wobble + 76 * fall - 4 * thud)
  p.turn('head', -4 * wobble)
  p.turn('arm_left', 0, 0, 10 * fall)
  p.turn('staff', 6 * fall, 0, -10 * fall)
  p.turn('arm_right', -10 * fall, 0, -12 * fall)
  for (const s of sides) {
   p.turn('leg_' + side(s), s * 5 * fall)
   p.turn('beard_' + side(s), -5 * fall, 0, s * 10 * fall)
   p.turn('whisker_' + side(s), 0, 0, -s * 6 * fall)
  }
  p.turn('tassel', -60 * fall)
  p.shut(smooth((u - .46) / .14))
 }
}

const magpie = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'swoop', length: 2.4, gesture: true}, hit(), {...death(2), settle: undefined, land: true}
 ],
 flap(p, u, cycles, amount, base) {
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (base + amount * wave(u, 0, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * (4 + .7 * amount * wave(u, .18, cycles)))
  }
 },
 silk(p, u, cycles, amount, droop) {
  for (const s of sides) for (let i = 0; i < 3; i++) {
   p.turn('streamer_' + side(s) + '_' + i, (i ? 0 : droop) + amount * wave(u, i * .18 + (s > 0 ? .1 : 0), cycles), i ? 0 : s * 5)
  }
 },
 idle(p, u, t) {
  p.move('heart', 0, 9 + 1.6 * wave(u, .3, 4) + 1.5 * wave(u))
  p.turn('heart', 8, 4 * wave(u))
  p.turn('head', -8, 8 * wave(u, .1))
  magpie.flap(p, u, 4, 26, 20)
  p.turn('tail', -6 + 4 * wave(u, .2, 2))
  magpie.silk(p, u, 2, 9, 22)
  p.blink(t, .7, 1.6)
 },
 fly(p, u) {
  p.move('heart', 0, 9 + 1.4 * wave(u, .3, 2))
  p.turn('heart', -5, 0, 4 * wave(u))
  p.turn('head', 5)
  magpie.flap(p, u, 2, 30, 16)
  p.turn('tail', 3 * wave(u, .2, 2))
  magpie.silk(p, u, 1, 8, 4)
 },
 swoop(p, u) {
  const rise = hold(u, 0, .16, .2, .34), dive = hold(u, .2, .34, .4, .52), climb = hold(u, .42, .56, .66, .95)
  p.move('heart', 0, 11 + 8 * rise - 9 * dive + 10 * climb, 5 * rise - 9 * dive)
  p.turn('heart', 18 * rise - 30 * dive + 20 * climb, 0, 360 * smooth((u - .46) / .34))
  p.turn('head', -8 * rise + 12 * dive - 8 * climb)
  const tuck = hold(u, .2, .3, .72, .84)
  for (const s of sides) {
   const beat = (1 - tuck) * wave(u, 0, 5)
   p.turn('wing_' + side(s), 0, s * -10 * tuck, s * (20 * (1 - tuck) + 30 * beat + 8 * tuck))
   p.turn('tip_' + side(s), 0, s * -12 * tuck, s * 18 * beat)
  }
  magpie.silk(p, u, 3, 10, 10)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 9)
  p.turn('heart', 10 * k, 0, 16 * k)
  p.turn('head', -6 * k)
  magpie.flap(p, u, 1, 30, 14)
  magpie.silk(p, u, 1, 12, 12)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const limp = smooth(u / .5)
  p.move('heart', 0, 9)
  p.turn('heart', -14 * hold(u, .05, .3, .5, .72), 160 * smooth(u / .72))
  p.turn('head', -14 * smooth((u - .55) / .3), 10 * limp)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (34 * hold(u, 0, .2, .4, .7) - 12 * smooth((u - .5) / .3)))
   p.turn('tip_' + side(s), 0, 0, s * (16 * hold(u, .05, .25, .45, .75) - 10 * smooth((u - .55) / .3)))
   for (let i = 0; i < 3; i++) p.turn('streamer_' + side(s) + '_' + i, i ? 0 : 6 * (1 - limp), i ? 0 : s * 14 * limp)
  }
  p.turn('tail', 3 * limp)
  p.shut(smooth((u - .4) / .14))
 }
}

const trio = [0, 1, 2]
function waveHands(p, i, amount) {
 for (const s of sides) p.turn('hand_' + i + '_' + side(s), 0, 0, s * amount)
}
const dumplings = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .9, loop: true, travel: true},
  {key: 'tower', length: 4.4, gesture: true}, hit(), {...death(1.8), settle: trio.map(i => 'sprite_' + i)}
 ],
 idle(p, u, t) {
  for (const i of trio) {
   const skip = arc((u - .08 - i * .3) / .16)
   p.move('sprite_' + i, 0, 5 * skip)
   p.turn('sprite_' + i, 0, 8 * wave(u, i / 3), 3 * wave(u, i / 3 + .2) * (skip > 0 ? 1 : 0))
   waveHands(p, i, 8 * wave(u, i / 3, 2) + 22 * skip)
   for (const s of sides) p.turn('foot_' + i + '_' + side(s), 0, 0, s * 12 * skip)
   p.turn('sprig_' + i, 5 * wave(u, i / 3, 2), 0, 6 * wave(u, i / 3 + .2))
  }
  p.blink(t, .5, 1.9)
 },
 hop(p, u) {
  for (const i of trio) {
   const v = (u + i / 3) % 1, air = arc((v - .2) / .6)
   p.move('sprite_' + i, 0, 8 * air)
   p.turn('sprite_' + i, 10 * air * cos(PI * unit((v - .2) / .6)))
   waveHands(p, i, 30 * air)
   for (const s of sides) p.turn('foot_' + i + '_' + side(s), -24 * air)
   p.turn('sprig_' + i, -12 * wave(v, .1))
  }
 },
 tower(p, u, t) {
  const spots = [[14, 21.4, -15], [-14, 42.8, -15]]
  spots.forEach(([x, y, z], i) => {
   const up = [(u - .06) / .16, (u - .24) / .2][i], down = [(u - .8) / .14, (u - .68) / .16][i]
   const rise = smooth(up * 1.7) * (1 - smooth(down * 1.7 - .7)), over = smooth((up - .4) / .6) * (1 - smooth(down / .6))
   const leap = 5 * arc(up) + 4 * arc(down)
   p.move('sprite_' + i, x * over, y * rise + leap, z * over)
   waveHands(p, i, 34 * max(arc(up), arc(down)) + 12 * hold(u, .44, .48, .62, .68) * wave(u, i / 2, 8))
   for (const s of sides) p.turn('foot_' + i + '_' + side(s), -20 * max(arc(up), arc(down)))
  })
  const proud = hold(u, .2, .28, .78, .9)
  waveHands(p, 2, 20 * proud + 8 * proud * wave(u, 0, 6))
  p.blink(t, 1, 2.2, 2.5)
 },
 hit(p, u) {
  for (const i of trio) {
   p.move('sprite_' + i, 0, 4 * arc(u))
   p.turn('sprite_' + i, 0, 0, (i - 1) * 12 * breath(u))
   waveHands(p, i, 34 * breath(u))
  }
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const falls = [[0, 0, 1], [0, 0, -1], [1, 0, 0]]
  for (const i of trio) {
   const k = unit((u - .08 - i * .1) / .34) ** 2 * 92 - 8 * bounce(u, .52 + i * .1, .05)
   p.turn('sprite_' + i, ...falls[i].map(v => v * max(0, k)))
   waveHands(p, i, -14 * smooth((u - .3) / .3))
   p.turn('sprig_' + i, 0, 0, 8 * smooth((u - .4) / .3))
  }
  p.shut(smooth((u - .4) / .14))
 }
}

const chick = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .7, loop: true, settle: ['heart']},
  {key: 'flutter', length: 2.2, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u, t) {
  p.squat(two, .5 * breath(2 * u))
  p.turn('heart', 0, 0, 1.5 * wave(u))
  for (const s of sides) {
   p.turn('leg_' + side(s), 0, 0, -1.5 * wave(u))
   p.turn('wing_' + side(s), 0, 0, s * (5 * wave(u, .1, 2) + 12 * hold(u, .55, .6, .7, .78) * wave(u, 0, 10)))
  }
  p.move('jaw', 0, -.9 * (hold(u, .56, .6, .62, .66) + hold(u, .68, .72, .74, .78)))
  p.turn('knot', 0, 0, 4 * wave(u, .2))
  p.blink(t, .6, 1, 2.1)
 },
 walk(p, u) {
  p.turn('heart', 0, 5 * wave(u, .25), 7 * wave(u))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 24 * wave(u, delay))
   p.move('leg_' + side(s), 0, 1 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * (8 + 8 * wave(u, .1, 2)))
  }
  p.turn('knot', 6 * wave(u, .1, 2))
 },
 flutter(p, u) {
  const crouch = hold(u, 0, .12, .14, .2) + hold(u, .74, .8, .82, .94), air = hold(u, .16, .4, .5, .76)
  p.squat(two, 1.4 * crouch)
  p.move('heart', 0, 13 * air)
  p.turn('heart', 4 * air, 0, 4 * air * wave(u, 0, 4))
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (8 * air + 30 * hold(u, .14, .2, .68, .8) * wave(u, 0, 11)))
   p.turn('leg_' + side(s), 13 * air * wave(u, s > 0 ? 0 : .5, 6))
  }
  p.move('jaw', 0, -.9 * air)
  p.turn('knot', -8 * air * wave(u, 0, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 3 * arc(u))
  p.turn('heart', 8 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 26 * k)
  p.move('jaw', 0, -.9 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const tip = unit((u - .12) / .36) ** 2, thud = bounce(u, .55, .06), limp = smooth((u - .5) / .25)
  p.turn('heart', 92 * tip - 7 * thud, 0, 0)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (26 * hold(u, 0, .15, .4, .55) - 8 * limp))
   p.turn('leg_' + side(s), 8 * limp + s * 6 * limp)
  }
  p.turn('knot', 0, 0, 6 * limp)
  p.move('jaw', 0, -.8 * limp)
  p.shut(smooth((u - .42) / .14))
 }
}

const curl = Array.from({length: 7}, (_, i) => 'tail_' + i)
const gecko = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
  {key: 'spice', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u, t) {
  p.squat(four, .3 * breath(2 * u))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u))
  p.turn('leaves', 5 * wave(u, .3), 0, 3 * wave(u, .2))
  curl.forEach((name, i) => p.turn(name, 2.2 * breath(u + .06 * i), i < 2 ? 6 * wave(u, .1 * i) : 0))
  p.blink(t, 1.1, 2.4, 2.6)
 },
 walk(p, u) {
  p.turn('heart', 0, 3 * wave(u))
  p.turn('head', 0, -6 * wave(u, .05))
  for (const leg of four) {
   const reach = leg.includes('front') ? 20 : 26
   p.turn(leg, 0, (leg.endsWith('right') ? -1 : 1) * reach * wave(u, diagonal(leg)))
   p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
  }
  curl.forEach((name, i) => p.turn(name, 2, i < 3 ? 8 * wave(u, .15 + .1 * i) : 0))
  p.turn('leaves', 6 * wave(u, .1, 2))
 },
 spice(p, u) {
  const inhale = hold(u, .02, .22, .28, .38), puff = hold(u, .32, .4, .62, .9)
  p.turn('heart', 5 * inhale - 2 * puff)
  for (const leg of four) p.turn(leg, -5 * inhale + 2 * puff)
  p.turn('head', 8 * inhale + 4 * puff, 5 * puff * wave(u, 0, 12))
  p.turn('jaw', -4 * inhale - 20 * puff)
  p.turn('leaves', -10 * inhale + 14 * puff)
  curl.forEach((name, i) => p.turn(name, -3 * inhale * (i > 1 ? 0 : 1) + [4, 10, 16, 20, 22, 20, 14][i] * puff, i < 2 ? 4 * puff * wave(u, i * .1, 5) : 0))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 5 * k, 12 * k)
  p.squat(four, .6 * k)
  p.turn('jaw', -10 * k)
  curl.forEach(name => p.turn(name, 6 * k))
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const fall = unit((u - .14) / .34) ** 2, limp = smooth((u - .4) / .35)
  p.turn('heart', 0, 0, 88 * fall - 7 * bounce(u, .55, .06))
  p.turn('head', -5 * limp, 5 * limp)
  p.turn('jaw', -9 * limp)
  for (const leg of four) p.turn(leg, (leg.includes('front') ? 12 : -12) * limp, 0, (leg.endsWith('right') ? 1 : -1) * -8 * limp)
  curl.forEach((name, i) => p.turn(name, [3, 8, 12, 16, 18, 18, 12][i] * limp))
  p.turn('leaves', 0, 0, 6 * limp)
  p.shut(smooth((u - .4) / .14))
 }
}

const tortoise = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 2, loop: true, settle: ['heart']},
  {key: 'brew', length: 3, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u, t) {
  p.squat(four, .4 * breath(u))
  p.turn('neck', 3 * wave(u, .1), 5 * wave(u, .2))
  p.turn('head', -3 * wave(u, .15), 3 * wave(u, .3))
  p.turn('handle', 1.5 * wave(u, .2))
  p.turn('tail', 0, 10 * wave(u, 0, 2))
  p.blink(t, 1.4, 3, 3.3)
 },
 walk(p, u) {
  p.turn('heart', 0, 2 * wave(u), 2 * wave(u, .25))
  p.turn('neck', 3 * wave(u, .1, 2), -3 * wave(u))
  for (const leg of four) {
   p.turn(leg, 14 * wave(u, diagonal(leg)) + (leg.includes('front') ? 5 : 0))
   p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
  }
  p.turn('handle', 3 * wave(u, .2, 2))
  p.move('lid', 0, .5 * lift(u, .1, 2))
  p.turn('tail', 0, 12 * wave(u))
 },
 brew(p, u, t) {
  const boil = hold(u, .08, .3, .62, .8), pop = arc((u - .64) / .16)
  p.move('lid', 0, 1.2 * boil * (1 + wave(u, 0, 15)) / 2 + 3.4 * pop)
  p.turn('lid', 0, 24 * boil, 2 * boil * wave(u, .2, 15))
  p.squat(four, .6 * boil * (1 + wave(u, 0, 15)) / 2)
  p.turn('neck', 8 * hold(u, .1, .3, .75, .95), 12 * hold(u, .12, .3, .5, .64))
  p.turn('head', 4 * boil)
  p.turn('handle', 4 * boil * wave(u, 0, 5))
  p.blink(t, 1.98, 2.2)
 },
 hit(p, u) {
  const k = breath(u)
  p.squat(four, k)
  p.move('neck', 0, -1.5 * k, .2 * k)
  p.move('lid', 0, 2 * k)
  p.turn('handle', 5 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const rock = hold(u, 0, .12, .16, .28), fall = unit((u - .2) / .36) ** 2, limp = smooth((u - .5) / .25)
  p.turn('heart', 0, 0, -8 * rock + 95 * fall - 6 * bounce(u, .62, .06))
  p.turn('neck', -8 * limp, 4 * limp)
  p.turn('head', -6 * limp)
  for (const leg of four) p.turn(leg, (leg.includes('front') ? 12 : -12) * limp)
  p.move('lid', 0, 2.4 * hold(u, .54, .6, .62, .74) + .8 * limp)
  p.shut(smooth((u - .46) / .14))
 }
}

const cups = ['cup_front', 'cup_rear']
const hipZ = leg => leg.includes('front') ? -4 : 6.5
// Pitch the body about the heart while the legs stay upright and the feet stay on the ground.
function lean(p, pitch) {
 const drop = k => hipZ(k) * sin(pitch * PI / 180), front = max(0, ...four.map(drop))
 p.turn('heart', pitch)
 p.move('heart', 0, front)
 for (const leg of four) {
  p.turn(leg, -pitch)
  p.move(leg, 0, drop(leg) - front)
 }
}
// The tray counters the body so the tea stays level.
function level(p, pitch, roll = 0) {
 p.turn('tray', -pitch, 0, -roll)
}
function floppy(p, pitch, roll = 0) {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}
const sharPei = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
  {key: 'serve', length: 3.4, gesture: true, settle: ['heart']}, hit(), death(2.4)
 ],
 idle(p, u, t) {
  p.squat(four, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2), 2 * wave(u, .35))
  p.turn('jaw', -3 * breath(4 * u))
  p.move('tongue', 0, 0, -.4 * breath(4 * u))
  p.turn('tail', 0, 10 * wave(u, 0, 3))
  floppy(p, 2 * wave(u, .3), 10 * bounce(u, .46, .03))
  p.turn('bell', 4 * wave(u, .4))
  p.blink(t, .9, 2.6)
 },
 walk(p, u) {
  for (const leg of four) {
   p.turn(leg, 20 * wave(u, diagonal(leg)))
   p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
  }
  p.turn('heart', 1.5 * wave(u, .25, 2), 0, 1.5 * wave(u))
  level(p, 1.5 * wave(u, .3, 2), 1.5 * wave(u, .05))
  cups.forEach((cup, i) => p.move(cup, 0, .3 * lift(u, .15 + i * .2, 2)))
  p.turn('teapot', 0, 0, 1.5 * wave(u, .1, 2))
  p.turn('head', 3 * wave(u, .1, 2), 4 * wave(u))
  p.turn('jaw', -5 - 2 * wave(u, 0, 2))
  p.move('tongue', 0, 0, -.6)
  floppy(p, 8 * wave(u, .2, 2))
  p.turn('tail', 0, 14 * wave(u))
  p.turn('bell', 10 * wave(u, .2, 2))
 },
 serve(p, u, t) {
  const down = hold(u, .1, .3, .56, .74), clink = bounce(u, .31, .035)
  const paw = hold(u, .64, .72, .82, .9), proud = hold(u, .62, .72, .86, .98)
  lean(p, -14 * down)
  level(p, -14 * down)
  p.turn('head', -16 * down + 8 * proud, 0, 4 * proud)
  floppy(p, -10 * down + 6 * proud)
  cups.forEach((cup, i) => p.move(cup, 0, .9 * bounce(u, .31 + i * .02, .035)))
  p.turn('teapot', 0, 0, 3 * clink)
  p.turn('leg_front_right', 38 * paw)
  p.move('leg_front_right', 0, -.6 * paw, -1.8 * paw)
  p.turn('jaw', -10 * proud)
  p.move('tongue', 0, 0, -.8 * proud)
  p.turn('tail', 0, 20 * wave(u, 0, 10) * hold(u, .3, .4, .88, .98))
  p.turn('bell', 12 * bounce(u, .74, .06) * wave(u, 0, 8))
  p.shut(hold(u, .22, .28, .5, .56))
 },
 hit(p, u) {
  const k = breath(u)
  p.squat(four, .8 * k)
  p.turn('head', 6 * k, 10 * k)
  floppy(p, 14 * k, 6 * k)
  p.move('tray', 0, 1.2 * arc(u))
  cups.forEach((cup, i) => p.move(cup, 0, .8 * arc((u - .1 - i * .05) / .8)))
  p.turn('tail', 0, 0, 10 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const stagger = hold(u, 0, .1, .14, .26), fall = unit((u - .2) / .3) ** 2, thud = bounce(u, .52, .05), limp = smooth((u - .5) / .3)
  const tip = smooth((u - .52) / .12)
  p.turn('heart', -4 * fall + 3 * thud, 0, 4 * stagger * wave(u, 0, 4))
  for (const leg of four) {
   const front = leg.includes('front')
   p.turn(leg, front ? 78 * fall : -80 * fall, 0, (leg.endsWith('right') ? 1 : -1) * 6 * limp)
   p.move(leg, 0, -1.5 * fall, (front ? -2.4 : 2.4) * fall)
  }
  p.turn('head', -12 * limp - 4 * fall, 10 * limp, 8 * limp)
  p.move('head', 0, -.6 * limp, -1.4 * limp)
  floppy(p, -16 * limp, 8 * limp)
  p.turn('jaw', -5 * limp)
  p.move('tongue', 0, 0, -.6 * limp)
  p.turn('tail', 70 * limp)
  p.move('tray', 0, .8 * thud)
  p.turn('cup_front', 0, 0, -86 * tip)
  p.move('cup_front', 0, 2 * tip)
  p.turn('cup_rear', 0, 30 * tip, 0)
  p.turn('teapot', 0, 0, 6 * tip)
  p.turn('bell', 24 * thud)
  p.shut(smooth((u - .44) / .14))
 }
}

function leafy(p, u, sway = 1) {
 p.turn('hat', 2 * sway * wave(u, .1), 0, 3 * sway * wave(u, .2))
 p.turn('parcel', 0, 3 * sway * wave(u, .3), 1.5 * sway * wave(u, .25))
}
const frog = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'hop', length: 1.2, loop: true, travel: true},
  {key: 'catch', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u, t) {
  leafy(p, u)
  p.squat(four, .3 * breath(u))
  p.move('jaw', 0, -.5 * max(0, wave(u, 0, 3)))
  p.turn('head', 2 * wave(u, .1), 5 * wave(u, .25))
  p.blink(t, 1.2, 2.8, 3.05)
 },
 hop(p, u) {
  const coil = hold(u, 0, .16, .21, .28), air = unit((u - .25) / .51), height = arc(air)
  const land = hold(u, .72, .78, .85, .98)
  leafy(p, u, 1.1)
  p.squat(four, 1.1 * coil + .62 * land)
  p.turn('heart', -5 * coil - 10 * height * (1 - air) + 10 * height * air + 3 * land)
  p.turn('head', 5 * coil + 7 * height * (1 - 2 * air))
  for (const leg of four) {
   const rear = leg.includes('rear')
   p.turn(leg, (rear ? -28 : 18) * height + (rear ? 20 : -9) * coil)
   p.move(leg, 0, rear ? .9 * height * air : .6 * height, rear ? 1.2 * height : -.8 * height)
  }
  p.turn('hat', 6 * hold(u, .32, .49, .59, .7) - 5 * land)
  p.land(1, /^leg_/)
  p.move('heart', 0, 4.5 * height)
 },
 catch(p, u, t) {
  const aim = hold(u, .06, .27, .48, .72), shoot = hold(u, .35, .40, .43, .55), gulp = hold(u, .53, .62, .66, .82)
  const jaw = hold(u, .31, .38, .48, .57), settle = hold(u, .62, .71, .75, .91)
  leafy(p, u, .5)
  p.squat(four, .8 * aim)
  p.turn('head', 12 * aim - 6 * gulp, 6 * hold(u, .05, .2, .3, .4))
  p.turn('jaw', -16 * jaw)
  p.grow('tongue', 1, 1, 1 + 3.25 * shoot)
  p.move('jaw', 0, -.8 * gulp)
  p.move('hat', 0, .9 * settle)
  p.turn('hat', 0, 0, 4 * settle - 1.5 * hold(u, .78, .83, .86, .96))
  p.blink(t, .4, 1.9)
 },
 hit(p, u) {
  const k = breath(u)
  leafy(p, 0)
  p.squat(four, .8 * k)
  p.turn('head', 6 * k, 8 * k)
  p.move('hat', 0, 1.4 * arc(u))
  p.turn('hat', 0, 0, -8 * k)
  p.turn('parcel', 0, 0, 5 * k)
  p.shut(hold(u, 0, .2, .7, 1))
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .16, .26), fall = unit((u - .18) / .34) ** 2, thud = bounce(u, .58, .06), limp = smooth((u - .45) / .3)
  leafy(p, 0)
  p.squat(four, 1 * hop)
  p.turn('heart', -6 * hop, 0, -88 * fall + 6 * thud)
  p.turn('head', -6 * limp, 0, 4 * limp)
  p.turn('jaw', -8 * limp)
  p.grow('tongue', 1, 1, 1 + .65 * limp)
  p.turn('hat', 0, 0, -14 * limp)
  for (const leg of four) p.turn(leg, (leg.includes('front') ? 14 : -14) * limp, 0, (leg.endsWith('right') ? 1 : -1) * 10 * limp)
  p.shut(smooth((u - .44) / .14))
 }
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
 wok_panda: panda, steamer_boar: boar, noodle_sage: sage, silk_magpie: magpie,
 dumpling_trio: dumplings, bao_chick: chick, chili_gecko: gecko, teapot_tortoise: tortoise,
 oolong_shar_pei: sharPei, lotus_frog: frog,
 ...Object.fromEntries(guests.map(({id, motion}) => [id, motion])),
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
function lowest(bones, pose, root) {
 return bounds(vertices(bones, {...poseAt(bones), ...full(pose)}, bone => family(bones, root)(bone) && !effect(bone.name))).low[1]
}
export function animate(id) {
 const motion = motions[id], {bones} = products.find(p => p.id === id)
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', settle = [], land, rate}) => {
  const count = Math.round(length / step), frames = []
  for (let i = 0; i <= count; i++) {
   const p = poser(bones), u = loop === true ? i % count / count : i / count
   motion[key](p, u, u * length)
   for (const root of settle) p.move(root, 0, -lowest(bones, p.pose, root))
   if (land) p.move('heart', 0, -lowest(bones, p.pose, 'heart') * unit(u / .72) ** 2)
   frames.push(p.pose)
  }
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
