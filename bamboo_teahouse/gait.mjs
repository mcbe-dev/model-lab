import {smooth, hold, bounce, arc, unit, four, diagonal} from './beats.mjs'
import {stride} from './limbs.mjs'

const {sin, cos, PI, max} = Math

// Walks, stances, flinches and falls for creatures whose legs bend at a knee. Pose the body first and call these last,
// because the feet are placed on the floor under whatever the body does.

// Where each foot lands in the cycle: `diagonal` is a trot, `lateral` the four-beat walk of heavy animals.
export const lateral = leg => ({rear_left: 0, front_left: .25, rear_right: .5, front_right: .75})[leg.slice(4)]
export const pair = leg => leg.endsWith('left') ? 0 : .5

// Feet run back `travel` units at one constant speed while they stand, then swing forward with a peeling heel.
export function gait(p, u, {legs = four, order = diagonal, duty = .5, travel = 6, rise = 1.8, peel = 24, toe = 12, narrow = 0} = {}) {
 for (const leg of legs) {
  const s = stride(u, order(leg), duty)
  p.foot(leg, {
   x: (leg.endsWith('left') ? -1 : 1) * narrow, y: rise * s.rise, z: -travel / 2 * s.reach, pitch: -peel * s.peel + toe * s.toe
  })
 }
}
// The body sinks over each standing pair and rises between them: lowest at a quarter and three quarters of the cycle.
export const bob = (u, amount) => -amount * cos(4 * PI * (u - .25))
// Every foot stays on its spot while the body above it breathes, leans or looks around.
export function stand(p, legs = four, spots = {}) {
 for (const leg of legs) p.foot(leg, spots[leg])
}
// A blow: the body snaps back within two frames and swings home with one small overshoot.
export const blow = u => u < .16 ? smooth(u / .16) : (1 - smooth((u - .16) / .5)) - .16 * sin(PI * unit((u - .56) / .44))
export function jolt(p, u, {legs = four, head = 'head', back = 1.4, drop = 1, pitch = 5, nod = 12, turn = 12} = {}) {
 const k = blow(u)
 p.move('heart', 0, -drop * max(0, k), back * k)
 p.turn('heart', pitch * k)
 if (head) p.turn(head, -nod * k, turn * k, .5 * turn * k)
 stand(p, legs)
 p.shut(hold(u, 0, .12, .6, .95))
 return k
}
// A fall: the knees give way over planted feet, the body tips over its own feet onto one side, bounces once,
// and the head and legs go slack a moment later. `lean` 1 falls toward the left side of the body, -1 toward the right.
// Give the clip `settle: ['heart']`. Returns the phases, for the parts that a creature adds itself.
export function collapse(p, u, {legs = four, head = 'head', lean = 1, sag = 2.5, roll = 88, slide = .7, height = 9} = {}) {
 const shock = blow(unit(u / .16)), sink = smooth((u - .08) / .14), fall = unit((u - .2) / .24) ** 2
 const thud = bounce(u, .5, .055), rest = smooth((u - .42) / .22)
 const angle = lean * (4 * hold(u, .04, .1, .12, .2) * sin(16 * PI * u) + roll * fall - 7 * thud)
 p.move('heart', height * sin(angle * PI / 180) * slide, -sag * sink, 1.2 * shock)
 p.turn('heart', 5 * shock - 3 * sink * (1 - fall), 0, -angle)
 if (head) p.turn(head, -8 * shock + 10 * sink * (1 - fall) - 10 * rest, 0, -lean * (14 * hold(u, .24, .4, .47, .56) - 9 * rest))
 stand(p, legs)
 for (const [i, leg] of legs.entries()) {
  // The legs on the upper side let go first. A foot that can no longer reach its spot slips instead of leaving the hip.
  const front = leg.includes('front'), upper = leg.endsWith(lean > 0 ? 'right' : 'left')
  const slack = smooth((u - (upper ? .22 : .27) - .012 * i) / .14)
  const {position} = p.pose[leg]
  position.forEach((v, c) => { position[c] = v * (1 - smooth(fall * 8)) })
  p.ease(leg, slack, front ? 14 : -12, 0, lean * (upper ? 10 : -3))
  p.ease(leg.replace('leg', 'shin'), slack, front ? -34 : 30)
  p.ease(leg.replace('leg', 'paw'), slack, front ? 26 : -22)
 }
 p.shut(smooth((u - .5) / .1))
 return {shock, sink, fall, thud, rest}
}
// A hop on the spot or forward: crouch, spring, land. Returns the height of the jump from 0 to 1 and the crouch.
export const leap = (u, from, to) => ({air: arc((u - from) / (to - from)), crouch: max(bounce(u, from - .05, .07), bounce(u, to + .04, .07))})
