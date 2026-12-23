// Beats that several of the crew share. Pose the body first: these place the feet last, so nothing slides.
import {stand} from '../gait.mjs'
import {smooth, hold, strike} from '../curves.mjs'

const {sin, PI, max, min} = Math
const unit = t => max(0, min(1, t))
// A knock: snaps to 1 within a sixth of the clip, eases home and swings past zero once.
export const blow = u => u < .16 ? smooth(u / .16) : 1 - smooth((u - .16) / .5) - .16 * sin(PI * unit((u - .56) / .44))
// A look that arrives fast, rests and leaves slowly.
export const glance = (u, from, on, off, to) => (1 - (1 - unit((u - from) / (on - from))) ** 3) * (1 - smooth((u - off) / (to - off)))
// Lids close in a tenth of a second and open a little slower. `times` are seconds, `shut` keeps them down by a share.
// The eyes sit alone on a bone of that name with its pivot in their middle.
export function blink(p, t, times = [], shut = 0, name = 'eyes') {
 const lid = times.reduce((most, at) => max(most, 1 - (t < at ? at - t : (t - at) / 1.6) / .11), 0)
 p.grow(name, 1, 1 - .88 * max(unit(lid * 1.6), shut), 1)
}

// A blow to a walker: the body jerks back over planted feet, the head whips round and the eyes squeeze shut.
export function flinch(p, u, legs, {back = 1.4, drop = 1.2, pitch = 5, nod = 14, turn = 12, head = 'head'} = {}) {
 const k = blow(u)
 p.move('heart', 0, -drop * max(0, k), back * k)
 p.turn('heart', pitch * k)
 p.turn(head, -nod * k, turn * k, .4 * turn * k)
 stand(p, legs)
 blink(p, 0, [], hold(u, 0, .1, .55, .9))
 return k
}
// Mixes the solved pose of a leg with limp angles, one pitch for each bone of the chain.
export function slacken(p, chain, share, pitches, roll = 0) {
 for (const [i, name] of chain.entries()) {
  const {rotation = [0, 0, 0], position = [0, 0, 0]} = p.pose[name] ?? {}, goal = [-(pitches[i] ?? 0), 0, i ? 0 : -roll]
  p.pose[name] = {...p.pose[name], rotation: rotation.map((v, c) => v + (goal[c] - v) * share), position: position.map(v => v * (1 - share))}
 }
}
// A walker's fall: it staggers, the knees give way over planted feet, the body tips onto its side, bounces once and
// goes slack. `to` 1 falls on the right flank, -1 on the left. `solid` names the bones that carry the body on the
// floor, so ears, tails and straps can hang from springs. Returns the beats for whatever a creature adds.
export function topple(p, u, legs, {to = 1, roll = 86, height = 8, sag = 2.4, head = 'head', solid = /^(?!ear|tail|flag|cloth|scarf|strap|tag|wing|lid)/} = {}) {
 const shock = blow(unit(u / .16)), sink = smooth((u - .06) / .16), fall = unit((u - .2) / .22) ** 2
 const thud = strike(u, .47, .06), rest = smooth((u - .42) / .22), sway = sin(14 * PI * u) * hold(u, .03, .09, .12, .2)
 const angle = to * (3 * sway + roll * fall - 6 * thud)
 p.move('heart', -height * .7 * sin(angle * PI / 180), -sag * sink * (1 - fall), 1.2 * shock)
 p.turn('heart', 5 * shock - 3 * sink * (1 - fall), 0, angle)
 if (head) p.turn(head, -8 * shock + 12 * sink * (1 - fall) - 8 * rest, 0, to * (10 * rest - 16 * hold(u, .24, .38, .45, .54)))
 stand(p, legs)
 for (const [i, {chain, s, end}] of legs.entries()) {
  const upper = s === -to, slack = smooth((u - (upper ? .27 : .21) - .01 * i) / .14), front = end !== 'rear'
  slacken(p, chain, slack, front ? [16, -34, 20] : [-10, 30, -20], to * (upper ? 8 : -4))
 }
 if (fall) p.land(smooth(fall * 6), solid)
 blink(p, 0, [], smooth((u - .5) / .1))
 return {shock, sink, fall, thud, rest}
}
