import {rotate} from './rig.mjs'
import {side} from '../_build/sides.mjs'

const {sin, cos, acos, atan2, hypot, max, min, PI} = Math
const radians = PI / 180
const smooth = v => v * v * (3 - 2 * v)

// Two-part legs built from leg_, shin_ and paw_ bones, such as leg_front_left, with the leg
// hung from root. The hip rides on the chain of body bones, the ankle goes where the step puts
// it, and the joint between them bends forward (1) or back (-1). Points are [y, z] at rest.
// Pose the body first, then call the returned function once per leg.
export function limbs(chain, parts) {
 const slope = ([a, b], [c, d]) => atan2(b - d, a - c)
 return (p, name, s, {x = 0, y = 0, z = 0, tilt = 0} = {}) => {
  const {x: out, hip, knee, ankle, bend, chain: own = chain} = parts[name], at = name + '_' + side(s)
  const rest = [s * out, ...hip]
  const moved = own.toReversed().reduce((point, [bone, pivot]) => {
   const {position = [0, 0, 0], rotation = [0, 0, 0]} = p.pose[bone] ?? {}
   const turn = [-rotation[0] * radians, rotation[1] * radians, -rotation[2] * radians]
   return rotate(point.map((v, i) => v - pivot[i]), turn).map((v, i) => v + pivot[i] + position[i])
  }, rest)
  const [dx, dy, dz] = moved.map((v, i) => v - rest[i])
  const thigh = hypot(hip[0] - knee[0], hip[1] - knee[1]), shin = hypot(knee[0] - ankle[0], knee[1] - ankle[1])
  const target = [ankle[0] + y - moved[1], ankle[1] + z - moved[2]]
  const reach = max(Math.abs(thigh - shin) + .05, min(thigh + shin - .02, hypot(...target)))
  const upper = slope([0, 0], target) + bend * acos((thigh ** 2 + reach ** 2 - shin ** 2) / (2 * thigh * reach))
  const joint = [-thigh * cos(upper), -thigh * sin(upper)]
  const swing = (upper - slope(hip, knee)) / radians, fold = (slope(joint, target) - slope(knee, ankle)) / radians
  p.move('leg_' + at, dx + x, dy, dz)
  p.turn('leg_' + at, swing)
  p.turn('shin_' + at, fold - swing)
  p.turn('paw_' + at, tilt - fold)
 }
}

// One step: a steady push along the floor for the duty share of the cycle, then a lifted swing.
// The toes trail as the foot leaves and level out before it lands.
export function step(u, {length, rise, duty = .6, toe = 34}) {
 const t = (u % 1 + 1) % 1
 if (t < duty) return {y: 0, z: length * (t / duty - .5), tilt: 0}
 const v = (t - duty) / (1 - duty)
 return {y: rise * sin(PI * v), z: length * (.5 - smooth(v)), tilt: -toe * sin(PI * v) * (1 - v) * 1.7}
}

// Touchdown times as shares of the cycle.
export const gaits = {
 walk: {rear_left: 0, front_left: .25, rear_right: .5, front_right: .75},
 trot: {rear_left: 0, front_right: 0, rear_right: .5, front_left: .5},
 gallop: {rear_left: 0, rear_right: .1, front_left: .46, front_right: .58},
 bound: {rear_left: 0, rear_right: .04, front_left: .5, front_right: .58}
}
