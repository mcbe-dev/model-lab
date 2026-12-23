const {atan2, hypot, abs, round, max, PI} = Math

// A bar from one joint [y, z] to the next, `w` wide and `t` thick. Its long side follows the line between
// them and is rounded to whole pixels. `over` runs it past the second joint so two segments overlap.
export function beam(box, paint, x, [y1, z1], [y2, z2], w, t, over = 0) {
 const dy = y2 - y1, dz = z2 - z1, length = hypot(dy, dz), size = max(1, round(length + over))
 const reach = size / 2 / length, y = y1 + dy * reach, z = z1 + dz * reach
 if (abs(dy) >= abs(dz)) box(paint, x, y, z, w, size, t, {pitch: atan2(dy < 0 ? -dz : dz, abs(dy)) * 180 / PI})
 else box(paint, x, y, z, w, t, size, {pitch: atan2(dz < 0 ? dy : -dy, abs(dz)) * 180 / PI})
}
