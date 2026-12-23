// Timing curves. Clip functions work in seconds: ramp() turns a time window into 0..1 for the easings.
const {sin, cos, PI, max, min, exp} = Math
export const clamp = x => max(0, min(1, x))
export const mix = (a, b, k) => a + (b - a) * k
export const ramp = (t, from, to) => clamp((t - from) / (to - from))
export const ease = x => .5 - .5 * cos(PI * clamp(x))
export const quick = x => 1 - (1 - clamp(x)) ** 3
export const slow = (x, power = 2) => clamp(x) ** power
// Passes the target by about `extra` tenths before it settles.
export const back = (x, extra = 1.6) => {
 x = clamp(x) - 1
 return 1 + (extra + 1) * x ** 3 + extra * x ** 2
}
export const bump = (t, from, to) => sin(PI * ramp(t, from, to)) ** 2
export const hop = x => 4 * clamp(x) * (1 - clamp(x))
// `cycles` must be a whole number inside a looping clip. `phase` is a share of one cycle.
export const wave = (u, cycles = 1, phase = 0) => sin(2 * PI * (cycles * u + phase))
// A part that was knocked at time `at` and rings out.
export const ring = (t, at, hz = 4, fade = 6) => t <= at ? 0 : sin(2 * PI * hz * (t - at)) * exp(-fade * (t - at))
