// Parts that turn without end: rotors, fans, wheels and drums. In game each one keeps a running angle, so a new state
// only changes its speed and the part never jumps, rewinds or starts over. A motion lists them as
//   spins: {rotor: {axis: 'yaw', rate: {idle: 540, fly: 1080}}, wheels: {bones: [...], axis: 'pitch', radius: 4.5, rate: {roll: -450}}}
//   axis     pitch, yaw or roll
//   rate     degrees per second by clip, with the signs of the poser. A clip without a rate keeps the idle speed.
//   bones    the bones that share the angle, when there is more than the one the entry is named after
//   radius   a wheel: in game it follows the ground speed, and its rates only drive the previews
// Clips leave these bones alone. Only `death` may turn them, to wind them down to a fixed rest, and a kart action may
// add whole turns. Loops need rates that end on whole turns.
const axes = {pitch: 0, yaw: 1, roll: 2}, flip = [-1, 1, -1]
const {abs, exp, PI} = Math
// A part closes most of the distance to a new speed within this many steps per second.
const quick = 5

const list = motion => Object.entries(motion.spins ?? {}).map(([name, {axis, bones = [name], ...spin}]) => ({name, bones, axis: axes[axis], ...spin}))
// A kart carries the angle in its base clips and adds every layer and action to it. A machine plays one clip at a time.
const carries = ({clips}, key) => clips.some(c => c.base) ? !!clips.find(c => c.key === key).base : key !== 'death'
const pace = ({rate, radius}, key) => rate[key] ?? (radius ? 0 : rate.idle ?? 0)
// Loops hold their speed. A clip that plays once leaves from the idle speed and eases to its own.
function angle(spin, key, t, loop) {
 const end = pace(spin, key), from = loop ? end : pace(spin, 'idle')
 return end * t + (from - end) * (1 - exp(-quick * t)) / quick
}

// Writes the turns into the sampled frames of a clip. The project and the previews use these.
export function bake(id, motion, {key, length, loop}, frames, step) {
 if (!carries(motion, key)) return
 for (const spin of list(motion)) for (const bone of spin.bones) {
  if (loop === true && abs(pace(spin, key) * length / 360 % 1) > 1e-6) throw Error(id + ' ' + key + ' leaves ' + bone + ' on an open turn')
  frames.forEach((pose, i) => {
   if (pose[bone]?.rotation) throw Error(id + ' ' + key + ' turns the spinning part ' + bone)
   ;(pose[bone] ??= {}).rotation = [0, 0, 0].map((_, c) => c === spin.axis ? flip[c] * angle(spin, key, i * step, loop === true) : 0)
  })
 }
}

const decimal = n => (+n.toFixed(3)).toString().replace(/^(-?\d+)$/, '$1.0')
// Connects the exported clips to the running angles. The controller states set the speed they ask for. `alive` is 1
// until the body dies, and `way` is -1 while a wheeled member rolls backward.
export function wire(motion, {scripts}, states, clips, alive, way) {
 for (const {name, bones, axis, radius, rate: rates} of list(motion)) {
  const [turn, rate, goal] = ['spin', 'rate', 'goal'].map(kind => 'v.' + kind + '_' + name)
  const speed = key => decimal(flip[axis] * pace({radius, rate: rates}, key)), on = value => [0, 1, 2].map(i => i === axis ? value : 0)
  scripts.initialize.push(turn + ' = 0.0;')
  if (radius) {
   const roll = flip[axis] * Math.sign(Object.values(rates)[0]) * 360 * 16 / (2 * PI * radius)
   scripts.pre_animation.push(turn + ' = math.mod(' + turn + ' + q.delta_time * q.ground_speed * ' + decimal(roll) + ' * ' + [alive, way].filter(Boolean).join(' * ') + ', 360.0);')
  } else {
   scripts.initialize.push(rate + ' = ' + speed('idle') + ';', goal + ' = ' + speed('idle') + ';')
   scripts.pre_animation.push(
    rate + ' = math.lerp(' + rate + ', ' + goal + ', math.min(1.0, q.delta_time * ' + decimal(quick) + '));',
    turn + ' = math.mod(' + turn + ' + q.delta_time * ' + rate + ' * ' + alive + ', 360.0);')
   for (const state of Object.values(states)) for (const key of state.animations) {
    if (carries(motion, key)) (state.on_entry ??= []).push(goal + ' = ' + speed(key) + ';')
   }
  }
  for (const [clip, {bones: tracks}] of Object.entries(clips)) for (const bone of bones) {
   const key = clip.split('.').at(-1)
   if (carries(motion, key)) (tracks[bone] ??= {}).rotation = {'0.00': on(turn)}
   if (key !== 'death') continue
   // The part stops counting when the body dies. The clip leads it from that angle to its rest.
   const {rotation = {'0.00': [0, 0, 0]}} = tracks[bone] ??= {}, rest = Object.values(rotation).at(-1)[axis]
   tracks[bone].rotation = Object.fromEntries(Object.entries(rotation).map(([time, value]) => {
    const own = value[axis], left = +share(own, rest).toFixed(4)
    const turned = turn + (left === 1 ? '' : ' * ' + decimal(left)) + (own ? (own < 0 ? ' - ' : ' + ') + decimal(abs(own)) : '')
    return [time, value.map((v, i) => i === axis ? left ? turned : own : v)]
   }))
  }
 }
 return clips
}
// How much of the running angle is left while the death clip winds a part down to `rest`. A small turn is only added.
const share = (own, rest) => abs(rest) < 180 ? 1 : 1 - own / rest

// Exported clips with the sampled turns back in place of the running angles, for the checks and the renders.
export function unwire(motion, clips, sampled) {
 for (const {bones} of list(motion)) for (const [name, {bones: tracks}] of Object.entries(clips)) for (const bone of bones) {
  const own = sampled[name].bones[bone]?.rotation
  if (own) tracks[bone] = {...tracks[bone], rotation: own}
  else if (tracks[bone]) delete tracks[bone].rotation
 }
 return clips
}

// The full reel keeps one angle per part running from clip to clip, as the game does. Its clips are joined by three
// blended frames, and the passes of a repeated loop have to match.
export function runner(motion, clips) {
 const meta = Object.fromEntries(motion.clips.map(c => [c.key, c])), lead = 3
 const parts = list(motion).map(spin => ({...spin, now: 0, speed: pace(spin, 'idle')}))
 let last, count
 return (pose, key, time) => {
  if (key !== last) {
   count = last === undefined ? lead : 0
   last = key
   for (const part of parts) part.start = undefined
  }
  const blending = count < lead, base = [key, ...meta[key].under ?? []].find(name => carries(motion, name))
  const {loop, length} = meta[base] ?? {}, steady = loop === true
  for (const part of parts) {
   const goal = base ? pace(part, base) : 0
   if (!base) part.speed = 0
   else if (steady && !blending) {
    part.speed = goal
    part.start ??= part.now
    part.now = part.start + goal * time
   } else part.speed += (goal - part.speed) * (steady ? 1 / (lead - count) : quick / 20)
   const turn = flip[part.axis] * (part.now % 360)
   for (const bone of part.bones) {
    const {rotation} = pose[bone], own = rotation[part.axis]
    if (blending) rotation[part.axis] = turn
    else if (base) rotation[part.axis] = own + turn - flip[part.axis] * angle(part, base, steady ? time % length : time, steady)
    else rotation[part.axis] = own + turn * share(own, Object.values(clips.death.bones[bone]?.rotation ?? [[0, 0, 0]]).at(-1)[part.axis])
   }
   if (base && (blending || !steady)) part.now += part.speed / 20
  }
  count++
  return pose
 }
}
