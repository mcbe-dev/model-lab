import {poseAt, blend} from './rig.mjs'
import {motions} from './motion.mjs'

// Kart layers and actions only make sense on top of a base clip. Their previews play them over the clips
// listed in `under`; a layer eases in and out across its preview the way its in-game weight does.
export function sampler(p) {
 const meta = Object.fromEntries((motions[p.id]?.clips ?? []).map(c => [c.key, c]))
 const at = (key, time) => {
  const clip = p.clips[key]
  return poseAt(p.bones, clip, clip.loop === true ? time % clip.animation_length : Math.min(time, clip.animation_length))
 }
 return (key, time) => {
  const {under, layer} = meta[key] ?? {}
  if (!under) return at(key, time)
  const u = time / p.clips[key].animation_length
  const weight = layer ? smooth(u / .22) * (1 - smooth((u - .78) / .22)) : 1
  return blend(p.bones, [...under.map(base => [at(base, time), 1]), [at(key, time), weight]])
 }
}
const smooth = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t)
