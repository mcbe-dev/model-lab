// Follow-through for parts that hang or trail from the body: ears, tails, straps, tags and lamps. A motion lists them
// under `trail`, and the builder runs this once it has sampled a clip. Each part is a weight on a stick that chases the
// place where the pose puts it. It lags, overshoots and settles, and a chain hands the swing on from root to tip.
//   hz     swings per second: a lamp 1, a tail 2, an ear 4, a tag 5
//   fade   how fast a swing dies: .1 rings for long, .5 settles at once, 1 never overshoots
//   limit  degrees it may leave its place, one number or [forward, backward, sideways]
//   hang   true for a part that gravity pulls straight down whatever the body does
// A key named after a clip changes these in that clip: {hz: 3, limit: 30, death: {hang: true, limit: 80}}.
import {transforms, vertices, rotate, still} from './rig.mjs'
import {smooth} from './curves.mjs'

const {sin, cos, acos, asin, atan2, hypot, abs, max, min, round, PI} = Math
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const clamp = v => max(-1, min(1, v))
const plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k)
const minus = (a, b) => a.map((v, i) => v - b[i])
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = v => { const size = hypot(...v) || 1; return v.map(c => c / size) }
const handed = ([x, y, z]) => [-x, y, -z].map(v => v * PI / 180)

// A frame is a list of three turned axes. These carry a vector into it and back out.
const into = (frame, v) => axes.map((_, i) => frame[0][i] * v[0] + frame[1][i] * v[1] + frame[2][i] * v[2])
const outOf = (frame, v) => frame.map(axis => dot(axis, v))
// Turns v by the shortest rotation that brings `from` onto `to`, or by a share of it.
function swing(from, to, v, share = 1) {
 const axis = cross(from, to), size = hypot(...axis)
 if (size < 1e-7) return v
 const k = axis.map(c => c / size), angle = atan2(size, dot(from, to)) * share
 return plus(plus(v.map(c => c * cos(angle)), cross(k, v), sin(angle)), k, dot(k, v) * (1 - cos(angle)))
}
// Two triples of angles describe every rotation. Picks the one that continues the previous frame without a spin.
function follow(turn, last) {
 const [a, b, c] = turn, choices = [[a, b, c], [a + 180, 180 - b, c + 180]].map(list => list.map((v, i) => v + 360 * round((last[i] - v) / 360)))
 const [near, far] = choices.map(list => hypot(...minus(list, last)))
 return choices[far < near - 1e-6 ? 1 : 0]
}

const depth = (rig, name) => rig[name].parent ? 1 + depth(rig, rig[name].parent) : 0
export function trail(bones, frames, parts, {key, step, loop}) {
 const rig = Object.fromEntries(bones.map(bone => [bone.name, bone])), count = frames.length - 1
 const whole = pose => Object.fromEntries(Object.entries(pose).map(([name, channels]) => [name, {...still(), ...channels}]))
 for (const name of Object.keys(parts).sort((a, b) => depth(rig, a) - depth(rig, b))) {
  if (!rig[name]) throw Error('No bone to trail: ' + name)
  const {hz = 2, fade = .3, limit = 45, hang = false} = {...parts[name], ...parts[name][key]}
  const [front, back, aside] = [limit].flat().length === 3 ? limit : [limit, limit, limit]
  const {pivot, parent} = rig[name], names = new Set([name])
  for (const bone of bones) if (names.has(bone.parent)) names.add(bone.name)
  const family = bones.filter(bone => names.has(bone.name)).map(bone => bone.name === name ? {...bone, parent: undefined} : bone)
  const corners = pose => vertices(family, {...pose, [name]: still()}).map(point => minus(point, pivot))
  const heap = corners(), arm = axes.map((_, i) => (max(...heap.map(p => p[i])) + min(...heap.map(p => p[i]))) / 2)
  const length = max(1, hypot(...arm)), rest = unit(arm)

  // Where the pose puts the part: its socket, the frame around it, the frame it is carried to and the one it hangs in.
  const goals = frames.map(sparse => {
   const pose = whole(sparse), {position, rotation} = pose[name] ?? still()
   const space = parent ? transforms(bones, pose)[parent] : point => point
   const base = axes.map(axis => space(axis, true)), given = axes.map(axis => rotate(axis, handed(rotation)))
   const carried = given.map(axis => into(base, axis)), ahead = into(base, [0, 0, -1])
   const yaw = hypot(ahead[0], ahead[2]) > .2 ? atan2(-ahead[0], -ahead[2]) : 0
   return {
    base, carried, socket: space(plus(pivot, position)), shape: corners(pose),
    frame: hang ? given.map(axis => rotate(axis, [0, yaw, 0])) : carried
   }
  })
  // Keeps a direction inside the limit around the place the body carries it to, and its corners above the floor.
  function confine({carried, frame, socket, shape}, way) {
   const local = outOf(carried, way), [x, y, z] = minus(local, rest), lean = acos(clamp(dot(local, rest))) * 180 / PI
   const most = (hypot(x, y, z) || 1) / (hypot(z / (z < 0 ? front : back), hypot(x, y) / aside) || 1)
   if (lean > most) way = into(carried, swing(rest, local, rest, most / lean))
   const from = into(frame, rest)
   for (let pass = 0; pass < 24; pass++) {
    const [a, b, c] = frame.map(axis => swing(from, way, axis)[1])
    const gap = socket[1] + min(...shape.map(p => a * p[0] + b * p[1] + c * p[2]))
    if (gap > -.01) break
    const flat = hypot(way[0], way[2]), aim = flat > .02 ? way : [0, 0, 1], size = hypot(aim[0], aim[2])
    const rise = min(PI / 2, atan2(way[1], flat) + max(.02, -gap / length))
    way = [aim[0] / size * cos(rise), sin(rise), aim[2] / size * cos(rise)]
   }
   return way
  }
  const target = goals.map(goal => confine(goal, into(goal.frame, rest)))
  const place = i => plus(goals[i].socket, target[i], length)
  const omega = 2 * PI * hz, parts12 = 12, dt = step / parts12, ways = []
  let bob = place(0), speed = [0, 0, 0]
  // A loop runs until its swing repeats. A clip that plays once starts from rest.
  for (let lap = 0; lap < (loop ? 24 : 1); lap++) {
   let change = 0
   for (let i = lap ? 1 : 0; i <= count; i++) {
    if (i) {
     const [s0, s1, t0, t1] = [goals[i - 1].socket, goals[i].socket, place(i - 1), place(i)]
     const carry = minus(s1, s0).map(v => v / step)
     for (let n = 1; n <= parts12; n++) {
      const socket = mix(s0, s1, n / parts12), aim = mix(t0, t1, n / parts12)
      speed = speed.map((v, c) => v + (omega * omega * (aim[c] - bob[c]) - 2 * fade * omega * v) * dt)
      const stick = unit(minus(plus(bob, speed, dt), socket)), slip = minus(speed, carry)
      bob = plus(socket, stick, length)
      speed = plus(carry, plus(slip, stick, -dot(slip, stick)))
     }
    }
    const free = unit(minus(bob, goals[i].socket))
    // A clip that plays once ends in its resting place, so the next one can take over.
    const way = confine(goals[i], loop ? free : unit(mix(free, target[i], smooth((i - count) * step / .4 + 1))))
    if (hypot(...minus(way, free)) > 1e-4) {
     bob = plus(goals[i].socket, way, length)
     speed = speed.map(v => v * .4)
    }
    change = max(change, hypot(...minus(way, ways[i] ?? [9, 9, 9])))
    ways[i] = way
   }
   if (change < 1e-3) break
  }
  if (loop) ways[0] = ways[count]
  let last = [0, 0, 0]
  frames.forEach((pose, i) => {
   const {base, frame} = goals[i], from = into(frame, rest)
   const [X, Y, Z] = frame.map(axis => outOf(base, swing(from, ways[i], axis)))
   const turn = [-atan2(Y[2], Z[2]), asin(clamp(-X[2])), -atan2(X[1], X[0])].map(v => v * 180 / PI)
   last = follow(turn, i ? last : pose[name]?.rotation ?? last)
   pose[name] = {...pose[name], rotation: last}
  })
 }
}
