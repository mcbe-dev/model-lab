// Sparks, dust and snow come from stock particles. Clips fire them at locators, so no solid cube plays an effect.
import {lengths, beats} from './motion.mjs'
import {transforms} from './rig.mjs'

const stock = {
 spark: 'minecraft:basic_crit_particle', static: 'minecraft:electric_spark_particle',
 dust: 'minecraft:balloon_gas_particle', snow: 'minecraft:falling_dust_top_snow_particle'
}
const {seat, click, slam} = beats
// Each entry reads [time, effect, locator]. A chest replaces a clip's list through motion.fx.
const usual = {
 unlock: [[seat, 'spark', 'fx_lock'], [click, 'spark', 'fx_lock'], [click + .05, 'spark', 'fx_lock']],
 open: [[.1, 'spark', 'fx_mouth_left'], [.1, 'spark', 'fx_mouth_right'], [.25, 'spark', 'fx_mouth'], [.4, 'spark', 'fx_mouth_left'], [.5, 'spark', 'fx_mouth_right'], [.75, 'spark', 'fx_mouth']],
 opened: [[.3, 'spark', 'fx_mouth_left'], [1.1, 'spark', 'fx_mouth_right'], [1.9, 'spark', 'fx_mouth'], [2.6, 'spark', 'fx_mouth_left']],
 close: [[slam, 'dust', 'fx_rim_left'], [slam, 'dust', 'fx_rim_right']]
}

export function addEffects(p, clips) {
 const body = p.bones.find(b => b.name === 'body'), hinge = p.bones.find(b => b.name === 'lid').pivot[1], [x, y, z] = p.keyhole
 body.locators = {
  fx_lock: [x, y, z - 1.5], fx_mouth: [0, hinge + 1, -1], fx_mouth_left: [-5, hinge + 1, -2], fx_mouth_right: [5, hinge + 1, -2],
  fx_rim_left: [-8.5, hinge, -7.5], fx_rim_right: [8.5, hinge, -7.5], ...body.locators
 }
 const places = new Set(p.bones.flatMap(b => Object.keys(b.locators ?? {}))), aliases = {}
 for (const [clip, list] of Object.entries({...usual, ...p.motion.fx})) {
  const rows = {}
  for (const [time, effect, locator] of list.toSorted((a, b) => a[0] - b[0])) {
   if (!places.has(locator)) throw Error(p.id + ' has no locator ' + locator)
   if (time < 0 || time >= lengths[clip]) throw Error(p.id + ' ' + clip + ' fires an effect at ' + time)
   aliases[effect] = stock[effect]
   const side = Math.sign(p.bones.flatMap(b => Object.entries(b.locators ?? {})).find(([key]) => key === locator)[1][0])
   ;(rows[time.toFixed(2)] ??= []).push({effect: 'stock_' + effect, locator, ...(effect === 'spark' || effect === 'static'
    ? {pre_effect_script: 'variable.direction.x = ' + (side * .46).toFixed(2) + '; variable.direction.y = 0.68; variable.direction.z = -0.42;'} : {})})
  }
  if (Object.keys(rows).length) clips['animation.modelling.' + p.id + '.' + clip].particle_effects = rows
 }
 for (const b of p.bones) if (b.locators) b.locators = Object.fromEntries(Object.entries(b.locators).filter(([key]) => JSON.stringify(clips).includes('"' + key + '"')))
 for (const b of p.bones) if (b.locators && !Object.keys(b.locators).length) delete b.locators
 return Object.fromEntries(Object.entries(aliases).map(([key, value]) => ['stock_' + key, value]))
}

// Offline stand-ins for the stock billboards.
const shapes = {
 stock_dust: ['00011000', '00111100', '01111110', '11111111', '11111111', '01111110', '00111000', '00000000'],
 stock_spark: ['00010000', '00010000', '00111000', '11111110', '00111000', '00010000', '00010000', '00000000']
}
const random = seed => { const v = Math.sin(seed * 78.233) * 43758.5453; return v - Math.floor(v) }
export function sprites(bones, clip, time, sample) {
 const points = new Map(bones.flatMap(b => Object.entries(b.locators ?? {}).map(([key, at]) => [key, [b.name, at]]))), out = []
 for (const [key, events] of Object.entries(clip?.particle_effects ?? {})) for (const age of clip.loop === true ? [time - key, time - key + clip.animation_length] : [time - key]) {
  if (age < 0 || age > 1.4) continue
  events.forEach(({effect, locator}, i) => {
   const seed = i * 147 + key * 223 + [...locator].reduce((sum, c) => sum + c.charCodeAt(0), 0), u = random(seed)
   const light = effect === 'stock_spark' || effect === 'stock_static', snow = effect === 'stock_snow'
   const life = effect === 'stock_static' ? .2 : light ? .4 : snow ? 1.3 : .75 + .15 * u
   if (age >= life) return
   const [bone, at] = points.get(locator), xyz = transforms(bones, sample(+key))[bone](at), side = Math.sign(at[0])
   if (snow) xyz[1] -= 8 * age * age
   else if (light) {
    const travel = 3.4 * (1 - Math.exp(-9 * age))
    xyz[0] += side * .46 * travel
    xyz[1] += .7 * travel - 6 * age * age
    xyz[2] -= .42 * travel
   } else xyz.forEach((v, k) => { xyz[k] = v + .8 * age * age * (k === 0 ? side : 1) })
   const mask = shapes[effect] ?? shapes[light ? 'stock_spark' : 'stock_dust'], fade = age / life
   out.push({
    xyz, radius: snow ? 1.4 + u : light ? 1.3 + .5 * u : 1.6 + u, alpha: light || snow ? 1 : 1 - .6 * Math.max(0, 2 * fade - 1),
    rgb: effect === 'stock_static' ? [244, 228, 255] : light ? [255, 232 - 80 * fade, 170 - 80 * fade] : snow ? [248, 250, 255] : [238, 232, 226],
    mask: (a, b) => a < 0 || b < 0 || a >= 1 || b >= 1 ? 0 : +mask[Math.floor(b * 8)][Math.floor(a * 8)] * (1 - .3 * fade)
   })
  })
 }
 return out
}
