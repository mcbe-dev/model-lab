// Hardware that several machines share.

// Eight plates around a center in the X-Y plane, such as a fan shroud.
export function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
 }
}
// Three puffs that rest inside a vent or chimney until `puffs` in moves.mjs grows them.
export function steam(bone, box, x, y, z, parent = 'heart', size = 4, flat = false) {
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, x, y, z, parent)
  box('steam', x, y, z, size - i, flat ? 1 : size - i, size - i)
 }
}
