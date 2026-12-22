// Timing curves over clip progress u in 0..1, and the clip entries every creature shares.
const {sin, cos, exp, PI, max, min} = Math
export const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
export const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
export const breath = u => (1 - cos(2 * PI * u)) / 2
export const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
export const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
export const strike = (u, at, width) => max(0, 1 - Math.abs(u - at) / width) ** 2
// Ease from 0 to 1 between two moments.
export const ramp = (u, from, to) => smooth((u - from) / (to - from))
// Pose to pose: ease between [time, value] stops and hold outside them.
export function stops(u, list) {
 const next = list.findIndex(([t]) => t > u)
 if (next < 0) return list.at(-1)[1]
 if (!next) return list[0][1]
 const [[t0, a], [t1, b]] = [list[next - 1], list[next]]
 return a + (b - a) * ramp(u, t0, t1)
}
// A sharp accent: a quick rise to 1 at `at`, then a slower fall.
export const accent = (u, at, rise, fall) => u < at ? ramp(u, at - rise, at) : 1 - ramp(u, at, at + fall)
// A damped wobble that starts from rest at `at`, for follow-through after a stop.
export const wobble = (u, at, cycles, decay) => u <= at ? 0 : exp(-decay * (u - at)) * sin(2 * PI * cycles * (u - at))
// Speed up from rest and stop dead, like a body that falls onto the floor.
export const drop = (u, from, to) => max(0, min(1, (u - from) / (to - from))) ** 2

// One foot through a step. `fore` runs from 1 (reaching ahead) to -1 at a constant speed
// while the foot is down for `duty` of the cycle, then swings back with matching speed at
// both ends, so a planted foot never slides. `up` is 0 on the ground and 1 mid-swing.
export function stride(u, delay = 0, duty = .6) {
 const t = ((u + delay) % 1 + 1) % 1
 if (t < duty) return {fore: 1 - 2 * t / duty, up: 0, swing: 0}
 const s = (t - duty) / (1 - duty), m = -2 * (1 - duty) / duty
 const fore = -(2 * s ** 3 - 3 * s ** 2 + 1) + (s ** 3 - 2 * s ** 2 + s) * m + (3 * s ** 2 - 2 * s ** 3) + (s ** 3 - s ** 2) * m
 return {fore, up: sin(PI * s) ** 2, swing: s}
}
// Ground covered in one cycle, in blocks. Give it to the clip as `stride`.
export const strideLength = (reach, duty = .6) => +(2 * reach / duty / 16).toFixed(3)
export const hit = (length = .4) => ({key: 'hit', length})
export const death = length => ({key: 'death', length})
