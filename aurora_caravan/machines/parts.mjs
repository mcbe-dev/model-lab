// Caravan machines in the Ember Rotor mold: a stove with one aurora porthole for
// a face, orange enamel and brass rivets, striped vanes and one part that spins.
const {sin, cos, PI, max, min, abs} = Math

export function puffs(bone, box, name, x, y, z, paint = 'steam', sizes = [4, 3, 2]) {
 sizes.forEach((size, i) => {
  bone(name + '_' + i, x, y, z)
  box(paint, x, y, z, size, size, size)
 })
}
export function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4
  box(paint, x + radius * sin(a), y + radius * cos(a), z, w, h, d, {roll: -i * 45})
 }
}

export const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
export const bounce = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
export const windDown = (u, end) => 1 - (1 - min(1, u / end)) ** 2
