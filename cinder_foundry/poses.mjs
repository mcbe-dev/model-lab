// Poses that several of the later creatures share.
import {sides} from './kit.mjs'
import {wave, lift} from './curves.mjs'
import {side} from '../_build/sides.mjs'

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
