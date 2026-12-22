// Timing curves over clip progress u in 0..1, and the clip entries every creature shares.
const {sin, cos, PI, max, min} = Math
export const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
export const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
export const breath = u => (1 - cos(2 * PI * u)) / 2
export const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
export const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
export const strike = (u, at, width) => max(0, 1 - Math.abs(u - at) / width) ** 2
export const hit = (length = .4) => ({key: 'hit', length})
export const death = length => ({key: 'death', length})
