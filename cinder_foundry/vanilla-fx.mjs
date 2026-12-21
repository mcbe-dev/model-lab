import fs from 'node:fs'
import path from 'node:path'
import {PNG} from 'pngjs'
import {transforms} from './rig.mjs'

// Replace legacy floating effect meshes at export time. The keyframe curves still
// provide timing only: they never animate a physical block or a particle mesh.
export const vanillaFX = {
 stock_smoke: 'minecraft:balloon_gas_particle',
 stock_steam: 'minecraft:balloon_gas_particle',
 stock_snow: 'minecraft:falling_dust_top_snow_particle',
 stock_spark: 'minecraft:basic_crit_particle',
 stock_static: 'minecraft:electric_spark_particle'
}

const settings = {
 stock_smoke: {step: .45, size: .34},
 stock_steam: {step: .43, size: .33},
 stock_snow: {step: .33, size: .35},
 stock_spark: {step: .28, size: .43},
 stock_static: {step: .43, size: .38}
}
const two = v => Math.round(100 * v) / 100
const exhaust = tag => /^(smoke|steam|puff)(?:_|$)/.test(tag) && !/tire|^smoke_(left|right)$/.test(tag)
const contact = tag => /^(skid|smoke_tire|smoke)_(left|right)$/.test(tag)
const critDirection = (side,front) => 'variable.direction.x = ' + (side * .46).toFixed(2) +
 '; variable.direction.y = 0.68; variable.direction.z = ' + (front ? '-0.86' : '0.57') + ';'

function fxBone(p, bone) {
 const {name, cubes} = bone
 if (/^(?:smoke|steam|skid|spray|spark|ember|puff)/.test(name) && cubes.length) {
  if (p.id === 'antler_wisp' && name.startsWith('puff_')) return
  if (!/^(?:smoke_|steam_|skid_|spray_|spark(?:\d+)?_|ember_|puff_)/.test(name) || name.startsWith('ember_flame_')) return
  if (!cubes.every(c => /^(?:smoke|steam|snow|aurora|lava|gold|lamp|spark\d+)$/.test(c.paint)))
   throw Error(p.id + ' has physical parts on ' + name)
  if (p.bones.some(b => b.parent === name)) throw Error(p.id + ' has a child rig on ' + name)
  return name.replace(/^(spark)\d+(?=_)/, '$1').replace(/_\d+$/, '')
 }
}

// Bounded one-shot bursts from the original emitter or the tire contact patch,
// with sparse, staggered stack smoke. The two source collections ship only
// identifiers and locator events for these FX; they do not copy vanilla sprites.
export function replaceSolidFx(p, clips) {
 const groups = new Map(), gone = new Set()
 for (const bone of p.bones) {
  const tag = fxBone(p, bone)
  if (!tag) continue
  if (!groups.has(tag)) groups.set(tag, [])
  groups.get(tag).push(bone)
  gone.add(bone.name)
 }
 if (!groups.size) return {}
 const bound = new Map(p.bones.map(b => [b.name,b])), aliases = {}
 for (const [tag,bones] of groups) {
  const first = bones[0], front = p.id === 'auger_buggy' && tag === 'ember'
  const part = bound.get(front ? 'drill' : first.parent), side = /_left$/.test(tag) ? 1 : /_right$/.test(tag) ? -1 : 0
  const ground = !!p.kart && contact(tag) && /^smoke_tire/.test(tag)
  const wheelFx = ground || !!p.kart && /^(spark|ember_spark)_(left|right)$/.test(tag)
  const effect = /^spray/.test(tag) ? 'stock_snow' : /^spark/.test(tag) && !p.kart ? 'stock_static'
   : /^(ember|spark)/.test(tag) ? 'stock_spark' : ground || !first.cubes.every(c=>c.paint==='steam') ? 'stock_smoke' : 'stock_steam'
  const key = front ? 'stock_drill_tip' : 'stock_' + tag
  const pos = first.pivot.slice()
  if (wheelFx) {
   pos[1] = 1.7
   pos[2] += 1.15
  }
  const {step,size} = settings[effect]
  for (const [name,clip] of Object.entries(clips)) {
   const loud = /\.(boost|nitro|bore|blow|plow|start|stoke|roar)$/.test(name)
   const action = name.split('.').at(-1)
   if (tag.startsWith('ember_spark_') && action !== 'drift_charge') continue
   const tracks = bones.map(b => clip.bones[b.name]).filter(Boolean)
   if (!tracks.length) continue
   const length = clip.animation_length, stagger = (pos[0] < -1 ? .09 : pos[0] > 1 ? .15 : .05)
   let previous = -1
   const window = wheelFx ? .23 : p.kart && action === 'idle' ? .8 : loud && exhaust(tag) ? .31 : step
   for (let i = 0; i < Math.round(length*20); i++) {
    const t = i/20, frame = t.toFixed(2)
    if (t < stagger || t - previous + .001 < window) continue
    const live = tag.startsWith('ember_spark_') ? tracks.some(tr => tr.position?.[frame]?.some(v => Math.abs(v) > .3))
     : tracks.some(tr => tr.scale?.[frame]?.some(v => v > size))
    if (!live) continue
    ;(part.locators ??= {})[key] = pos
    aliases[effect] = vanillaFX[effect]
    const row = (clip.particle_effects ??= {})[frame] ??= []
    row.push({effect,locator:key,...(effect === 'stock_spark' || effect === 'stock_static'
     ? {pre_effect_script: critDirection(side,front)} : {})})
    previous = t
   }
  }
 }
 for (const clip of Object.values(clips)) {
  for (const name of gone) delete clip.bones[name]
  if (clip.particle_effects) clip.particle_effects = Object.fromEntries(Object.entries(clip.particle_effects).sort(([a],[b]) => a-b))
 }
 for (let i = p.bones.length-1; i>=0; i--) if (gone.has(p.bones[i].name)) p.bones.splice(i,1)
 return aliases
}

// A deterministic offline preview of the stock billboard timelines, without
// shipping Mojang's atlas. The shared development sample cache is optional;
// a pixel-mask fallback keeps ordinary standalone builds functional.
let atlas
function atlasForStock() {
 if (atlas !== undefined) return atlas
 const dir = process.env.LOCALAPPDATA
 const f = dir && path.join(dir,'ModellingBlockbench','bedrock-samples','v1.21.90.3',
  'd2c831e6028b60bb6bf19bc45de10b77df6eb8f0','resource_pack','textures','particle','particles.png')
 atlas = f && fs.existsSync(f) ? PNG.sync.read(fs.readFileSync(f)) : null
 return atlas
}
const cloud = ['00011000','00111100','01111110','11111111','11111111','01111110','00111000','00000000']
const mote = ['00010000','00010000','00111000','11111110','00111000','00010000','00010000','00000000']
const bounded = v => Math.max(0,Math.min(1,v))
const rng = seed => {const r=Math.sin(seed*78.233)*43758.5453;return r-Math.floor(r)}
export function stockSprites(bones, clip, t, sample) {
 if (!clip?.particle_effects) return []
 const locators = new Map(bones.flatMap(b => Object.entries(b.locators ?? {}).map(([id,pt]) => [id,[b.name,pt]])))
 const phases = new Map(), out = []
 for (const [key,events] of Object.entries(clip.particle_effects)) {
  const looping = clip.loop === true, age = t - Number(key)
  const ages = looping ? [age,age+clip.animation_length] : [age]
  for (const a of ages) {
   if (a < 0 || a > 1.3) continue
   for (let i=0; i<events.length; i++) {
    const {effect,locator} = events[i]
    if (!effect.startsWith('stock_')) continue
    const spark = effect === 'stock_spark' || effect === 'stock_static', snow = effect === 'stock_snow'
    const seed = i*147 + Number(key)*223 + [...locator].reduce((acc,c)=>acc+c.charCodeAt(0),0)
    const u = rng(seed), life = effect === 'stock_static' ? .2 : spark ? .36 : snow ? 1.44 : .75 + .15*u
    if (a >= life) continue
    if (!phases.has(key)) phases.set(key,transforms(bones,sample(+key)))
    const [bone,point]=locators.get(locator), xyz=phases.get(key)[bone](point)
    if (snow) {
     xyz[1] -= 8*a*a
     if (xyz[1] < 0) continue
    } else if (spark) {
     const v = 3.2*(1-Math.exp(-10*a)), side = /_left$/.test(locator)?1 : /_right$/.test(locator)?-1 : 0
     xyz[0] += side*.45*v
     xyz[1] += .7*v - 7*a*a
     xyz[2] += (locator==='stock_drill_tip' ? -.86 : .56)*v
    } else for (let j=0;j<3;j++) xyz[j] += .8*a*a
    const progress = a/life, frame = Math.min(7,Math.floor(8*progress))
    const [tx,ty] = effect === 'stock_static'? [16,48] : spark?[frame*8,72] : [56-frame*8, snow?0:88]
    const tex=atlasForStock()
    const alphaSample = (u,v) => {
     if (u<0||u>=1||v<0||v>=1) return 0
     const x=Math.floor(u*8),y=Math.floor(v*8)
     if (tex?.width===128&&tex.height===128) return tex.data[4*((ty+y)*128+tx+x)+3]/255
     return Number((spark?mote:cloud)[y][x])*(1-.34*bounded(progress))
    }
    const radius = snow ? 1.2+u*1.2 : spark ? 1.2+.45*u : 1.55+1.0*u
    const rgb = effect === 'stock_static' ? [244,228,255] : spark ? [248,225-99*progress,164-76*progress]
     : snow ? [248,250,255] : [245,242,235]
    out.push({xyz,forward:[1,0,0],stretch:1,spark,radius,rgb,alpha:spark||snow?1:1-.6*bounded(2*progress-1),alphaSample})
   }
  }
 }
 return out
}
