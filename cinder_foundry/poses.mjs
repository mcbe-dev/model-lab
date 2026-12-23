// Poses that several of the later creatures share.
import {sides} from './kit.mjs'
import {wave, lift, smooth, hold} from './curves.mjs'
import {side} from '../_build/sides.mjs'

const {max} = Math

// A curve through [time, value] points with a soft stop at each of them.
export function through(u, points) {
 const next = points.findIndex(([at]) => at >= u)
 if (next < 1) return points.at(next)[1]
 const [a, from] = points[next - 1], [b, to] = points[next]
 return from + (to - from) * smooth((u - a) / (b - a))
}
// Eyes sit on their own bones and close to a slit. `open` runs from 0 to 1.
export function lids(p, open, eyes = ['eye_left', 'eye_right']) {
 for (const eye of eyes) p.grow(eye, 1, .1 + .9 * open, 1)
}
// Blinks at the given seconds, which should sit on the 0.05 s key grid.
export const blink = (p, t, at, eyes) => lids(p, 1 - max(...at.map(s => hold(t, s - .1, s, s + .05, s + .2))), eyes)
// Turns a look over the neck and the head, with the head doing most of it.
export function gaze(p, pitch, yaw = 0, roll = 0, share = .35) {
 p.turn('neck', pitch * share, yaw * share, roll * share)
 p.turn('head', pitch * (1 - share), yaw * (1 - share), roll * (1 - share))
}
// Bends a chain of bones from the root out. Each joint follows the one before it a little later.
export function trail(p, bones, bend) {
 bones.forEach((name, i) => p.turn(name, ...bend(i)))
}

export function dogEars(p, swing, spread = 0) {
 for (const s of sides) p.turn('ear_' + side(s), swing, 0, s * spread)
}

// Shared bird walk for legs built as leg, shin and foot: the thigh swings,
// the shin folds as the foot lifts and the toes curl before they plant.
export function strut(p, u, swing, fold) {
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  p.turn('leg_' + side(s), swing * wave(u, delay) + 4 * lift(u, delay))
  p.turn('shin_' + side(s), -fold * lift(u, delay + .1))
  p.turn('foot_' + side(s), .8 * fold * lift(u, delay + .15) - 6 * wave(u, delay))
 }
}
