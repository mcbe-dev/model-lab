// The motion review behind look.mjs. It samples every clip at 20 Hz together with the blends between the
// clips, and lists what a viewer would notice: parts that cut into each other, joints that open, feet that
// slide or sink, loops with a jerk at the seam and actions that do not return to rest.
import {poseAt, still} from './rig.mjs'
import {frames, solid, corners, dot, cross, minus} from './matrix.mjs'

const {abs, hypot, max, min, round} = Math
const effect = name => name.startsWith('fx_')
const parts = bones => bones.filter(bone => !effect(bone.name))

function boxes(bones, pose) {
 const space = frames(bones, pose)
 return parts(bones).flatMap(bone => bone.cubes.map(cube => {
  const box = solid(cube, space[bone.name]), points = corners(box)
  const reach = [0, 1, 2].map(i => abs(box.axes[0][i]) * box.half[0] + abs(box.axes[1][i]) * box.half[1] + abs(box.axes[2][i]) * box.half[2])
  return {...box, bone: bone.name, points, low: minus(box.center, reach), high: reach.map((v, i) => box.center[i] + v)}
 }))
}
// Separating axes: the smallest overlap when positive, the widest gap when negative.
function depth(a, b, floor = -3) {
 let least = min(...[0, 1, 2].flatMap(i => [a.high[i] - b.low[i], b.high[i] - a.low[i]]))
 if (least <= floor) return least
 const gap = minus(b.center, a.center)
 const try_ = axis => {
  let reach = -abs(dot(gap, axis))
  for (let i = 0; i < 3; i++) reach += abs(dot(a.axes[i], axis)) * a.half[i] + abs(dot(b.axes[i], axis)) * b.half[i]
  least = min(least, reach)
 }
 for (const axis of a.axes) try_(axis)
 for (const axis of b.axes) try_(axis)
 for (const u of a.axes) for (const v of b.axes) {
  const c = cross(u, v), length = hypot(...c)
  if (length > 1e-3) try_(c.map(n => n / length))
 }
 return least
}
// The game blends rotations along the shorter way.
const blend = (a, b, k) => Object.fromEntries(Object.keys(a).map(name => [name, {
 position: a[name].position.map((v, i) => v + (b[name].position[i] - v) * k),
 rotation: a[name].rotation.map((v, i) => v + (((b[name].rotation[i] - v) % 360 + 540) % 360 - 180) * k),
 scale: a[name].scale.map((v, i) => v + (b[name].scale[i] - v) * k)
}]))

export function review({id, bones, clips, travel, list, floats}, {limit = .9, kin = 1.9, open = .8} = {}) {
 const worst = new Map(), notes = []
 const flag = (key, amount, text) => { if (!(worst.get(key)?.amount >= amount)) worst.set(key, {amount, text}) }
 const parent = Object.fromEntries(bones.map(b => [b.name, b.parent]))
 const line = name => name ? [name, ...line(parent[name])] : []
 const names = parts(bones).flatMap(bone => bone.cubes.map((cube, i) => bone.name + '#' + i))
 const rest = boxes(bones, poseAt(bones, clips.idle, 0)), bind = boxes(bones)
 const pairs = [], held = {}
 for (let i = 0; i < bind.length; i++) for (let j = i + 1; j < bind.length; j++) {
  const [a, b] = [bind[i].bone, bind[j].bone]
  if (a === b) continue
  const base = depth(bind[i], bind[j]), family = line(a).includes(b) || line(b).includes(a)
  pairs.push([i, j, max(0, base), family ? kin : limit])
  const child = line(b).slice(1, 3).includes(a) ? b : line(a).slice(1, 3).includes(b) ? a : undefined
  if (child && base > -.3) (held[child] ??= []).push([i, j])
 }
 function look(now, clip, where, strict = 1) {
  for (const [i, j, base, most] of pairs) {
   const [a, b] = [now[i], now[j]]
   if (a.high[0] - b.low[0] < most || b.high[0] - a.low[0] < most || a.high[1] - b.low[1] < most || b.high[1] - a.low[1] < most || a.high[2] - b.low[2] < most || b.high[2] - a.low[2] < most) continue
   const more = depth(a, b) - base
   if (more > most * strict) flag(clip + a.bone + b.bone, more, where + ': ' + names[i] + ' cuts ' + more.toFixed(1) + ' deeper into ' + names[j])
  }
  for (const [child, near] of Object.entries(held)) {
   const gap = -max(...near.map(([i, j]) => depth(now[i], now[j], -30)))
   if (gap > open * strict) flag(clip + child + 'open', gap, where + ': ' + child + ' comes ' + gap.toFixed(1) + ' off ' + parent[child])
  }
  const lowest = now.reduce((m, b) => b.low[1] < m.low[1] ? b : m)
  if (lowest.low[1] < -.6 * strict) flag(clip + 'floor', -lowest.low[1], where + ': ' + lowest.bone + ' sinks ' + (-lowest.low[1]).toFixed(1) + ' into the floor')
 }
 const far = (a, b) => max(...a.map((box, i) => max(...box.points.map((p, k) => hypot(...minus(p, b[i].points[k]))))))
 const feet = bones.filter(b => /^(foot|paw|hoof|claw|leg|shin)_/.test(b.name) && b.cubes.length && !bones.some(c => c.parent === b.name && /^(foot|paw|hoof|claw|leg|shin)_/.test(c.name))).map(b => b.name)
 let speed
 for (const [key, clip] of Object.entries(clips)) {
  const length = clip.animation_length, ticks = round(length * 20), loop = clip.loop === true
  const all = Array.from({length: ticks + 1}, (_, i) => boxes(bones, poseAt(bones, clip, i / 20)))
  all.forEach((now, i) => look(now, key, key + ' at ' + (i / 20).toFixed(2)))
  const steps = all.slice(1).map((now, i) => far(now, all[i])), top = max(...steps)
  if (loop && ticks > 3) {
   const turn = i => {
    const [a, b, c] = [all[(i - 1 + ticks) % ticks], all[i], all[(i + 1) % ticks]]
    return max(...b.map((box, n) => max(...box.points.map((p, k) => hypot(...p.map((v, q) => a[n].points[k][q] - 2 * v + c[n].points[k][q]))))))
   }
   const usual = Array.from({length: ticks - 1}, (_, i) => turn(i + 1)).sort((a, b) => b - a)[Math.floor(ticks * .05)], seam = turn(0)
   if (seam > max(.4, usual * 1.7)) flag(key + 'seam', seam, key + ': the loop jerks at its seam, ' + seam.toFixed(2) + ' against ' + usual.toFixed(2))
  }
  if (!loop && key !== 'death') {
   const [first, last] = [far(all[0], rest), far(all.at(-1), rest)]
   if (first > 1.5) flag(key + 'start', first, key + ' starts ' + first.toFixed(1) + ' units away from the idle pose')
   if (last > 1.5) flag(key + 'end', last, key + ' ends ' + last.toFixed(1) + ' units away from the idle pose')
  }
  if (key === 'death') {
   const low = min(...all.at(-1).map(b => b.low[1]))
   if (abs(low) > .4) flag('deathend', abs(low), 'death ends ' + low.toFixed(2) + ' off the floor')
  }
  // A planted foot moves at the speed of the ground and nowhere else.
  const slips = feet.flatMap(foot => {
   const index = all[0].flatMap((box, i) => line(box.bone).includes(foot) ? [i] : [])
   const contact = now => index.flatMap(i => now[i].points.map((p, k) => [i, k, p])).reduce((m, c) => c[2][1] < m[2][1] - 1e-6 ? c : m)
   return all.slice(1).flatMap((now, n) => {
    const [i, k, p] = contact(all[n]), q = now[i].points[k]
    return p[1] < .3 && contact(now)[2][1] < .3 && q[1] < .5 ? [{foot, at: n / 20, x: q[0] - p[0], z: q[2] - p[2]}] : []
   })
  })
  const middle = slips.map(s => s.z).sort((a, b) => a - b)[slips.length >> 1] ?? 0, pace = key === travel ? middle : 0
  if (key === travel) speed = middle * 20
  if (key !== 'death') for (const {foot, at, x, z} of slips) {
   const off = hypot(x, z - pace)
   if (off > .3) flag(key + foot + 'slide', off, key + ' at ' + at.toFixed(2) + ': ' + foot + ' slides ' + off.toFixed(2) + ' per tick on the floor')
  }
  if (key === travel && !floats && feet.length && speed < 1) flag('walk', 9, key + ': the feet do not push back against the floor')
  const rate = clip.anim_time_update?.match(/\* ([\d.]+)$/)?.[1]
  if (rate && speed && abs(16 / speed / rate - 1) > .06) flag('rate', 1, key + ': paced at ' + rate + ' but the feet need ' + (16 / speed).toFixed(3))
  notes.push(key.padEnd(9) + length.toFixed(2) + ' s, fastest corner ' + top.toFixed(1) + ' units per tick at ' + (steps.indexOf(top) / 20).toFixed(2)
   + (key === travel && speed > 1 ? ', feet hold the floor at ' + (speed / 16).toFixed(2) + ' blocks/s' : ''))
 }
 // Every blend the controller can play, partly done.
 const loops = Object.keys(clips).filter(key => clips[key].loop === true)
 for (const a of loops) for (const b of Object.keys(clips)) if (a !== b) for (const f of [0, .25, .5, .75]) {
  const [from, to] = [poseAt(bones, clips[a], clips[a].animation_length * f), poseAt(bones, clips[b], .1)]
  for (const k of [.35, .7]) look(boxes(bones, blend(from, to, k)), a + '>' + b, a + ' into ' + b, 1.25)
 }
 return {speed, notes, problems: [...worst.values()].sort((a, b) => b.amount - a.amount).map(w => w.text)}
}

// What the full build would reject later, or what a face loses to the face separation.
export function inspect({bones, atlas, floats, mob}) {
 const found = [], all = bones.flatMap(b => b.cubes.map((cube, i) => ({name: b.name + '#' + i + ' ' + cube.paint, cube})))
 for (const {name, cube: {size: [w, h, d], uv: [u, v], inflate = 0}} of all) {
  if (abs(inflate) > .5) found.push(name + ' is inflated by ' + inflate + ', so it may swallow what sits on it. Move the faces around it apart')
  for (const [a, b, W, H, face] of [[d, 0, w, d, 'top'], [w + d, 0, w, d, 'bottom'], [0, d, d, h, 'right'], [d, d, w, h, 'front'], [w + d, d, d, h, 'left'], [w + 2 * d, d, w, h, 'back']]) {
   if (W * H < 16) continue
   const seen = new Set()
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) seen.add(atlas.data.readUInt32BE(4 * ((v + b + y) * atlas.width + u + a + x)))
   if (seen.size === 1 && [...seen][0] & 255) found.push(name + ' has a flat ' + face + ' face')
  }
 }
 const now = boxes(bones, {})
 now.forEach((a, i) => {
  const cover = now.findIndex((b, j) => i !== j && a.bone === b.bone && a.points.every(p => b.axes.every((axis, k) => abs(dot(minus(p, b.center), axis)) < b.half[k] - .05)))
  if (cover >= 0) found.push(all.filter(({name}) => !effect(name))[i].name + ' is buried inside ' + all.filter(({name}) => !effect(name))[cover].name)
 })
 const low = min(...now.map(b => b.low[1]))
 if (mob && !floats && abs(low) > .3) found.push('stands ' + low.toFixed(2) + ' off the floor')
 return found
}
