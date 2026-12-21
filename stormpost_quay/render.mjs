import {wanted} from '../_build/select.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {renderReel} from '../_motion/reel.mjs'
import {products} from './models.mjs'
import {transforms, vertices, poseAt} from './rig.mjs'
import {previewThrust,tirePreviewEvents} from './kart-thrust.mjs'
import {previewTires} from './tire-preview.mjs'
import {fit, stage} from './stage.mjs'
import {renderScene} from './scene.mjs'
import {dimSteps, dimStep, emissive} from './paint.mjs'
import {items, holdPose} from './items.mjs'
import {ramps} from './paint.mjs'
import {kartSampler} from './karts.mjs'

process.chdir(import.meta.dirname)
const flags = new Set(process.argv.slice(2).filter(a => a.startsWith('--')))
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'))
const read = file => JSON.parse(fs.readFileSync(file))
function save(file, bytes) {
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}
const savePng = (file, image) => save(file, PNG.sync.write(image))

const effect = /^(flame|smoke|spark)_/
// Keep the preview's still rig separate from any legacy effect joint.
export const strip = (p, visible = name => !effect.test(name)) => ({...p, bones: p.bones.map(b => visible(b.name) ? b : {...b, cubes: []})})
export function load({id, mob, item, light, yaw, pitch, kart}) {
 const kind = mob || item ? 'entity' : 'blocks', folder = id + '/'
 const project = read(folder + id + '.bbmodel')
 const painted = PNG.sync.read(fs.readFileSync(folder + 'RP/textures/' + kind + '/' + id + '.png'))
 return {
  id, mob, yaw, pitch,
  bones: read(folder + 'RP/models/' + kind + '/' + id + '.geo.json')['minecraft:geometry'][0].bones,
  texture: light ? emissive(painted) : painted,
  dims: mob ? Array.from({length: dimSteps}, (_, i) => PNG.sync.read(fs.readFileSync(folder + 'RP/textures/entity/' + id + '_dim' + (i + 1) + '.png'))) : [],
  atlas: PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64')),
  clips: mob ? Object.fromEntries(Object.entries(read(folder + 'RP/animations/' + id + '.animation.json').animations)
   .map(([name, clip]) => [name.split('.').at(-1), clip])) : {},
  out: folder + 'previews/' + id + '-', kart
 }
}
function sampler(p) {
 if (!p.kart) return (key, time) => ({pose: poseAt(p.bones, p.clips[key], time), visible: () => true})
 return p.sampler ??= kartSampler(p.id, p.bones, p.clips)
}
function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 4 ^ y >> 4) & 1 ? 0xa8c8eeff : 0xb8d4f4ff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
function shot(p, size, frame, pose, {quality = 1, backdrop = true, flat = false, glow = true, particles = []} = {}) {
 const view = stage(size, size, frame, {quality, backdrop, flat})
 if (backdrop && frame.pitch > 0 && frame.pitch < 1) view.shadow([0, 0, 0], frame.span * .36, frame.span * .1, .26)
 view.place(p, pose)
 if (particles.length) view.particles(particles)
 if (glow) view.halo(frame.span / 70, .42)
 return view.finish()
}
function views(p, rest) {
 const quarter = Math.PI / 2
 const views = {front: [0, 0], back: [2 * quarter, 0], left: [-quarter, 0], right: [quarter, 0], top: [0, quarter], bottom: [0, -quarter]}
 const frames = Object.entries(views).map(([name, [a, b]]) => [name, {yaw: a, pitch: b, ...fit(rest, a, b)}])
 const span = Math.max(...frames.map(([, f]) => f.span))
 for (const [name, frame] of frames) savePng(p.out + name + '.png', shot(p, 480, {...frame, span}, undefined, {glow: false}))
}
// Held items: a hero render, six views, the texture and the hold pose for each camera,
// drawn in grip space before the player arm transform. The 16 px icon preview comes from build.mjs.
// A stand-in for the player's lower right arm in the space of the rightItem bone:
// a skin-toned fist under a navy sleeve. It only appears in the hold previews.
const arm = (() => {
 const texture = new PNG({width: 32, height: 32})
 const fill = (u, v, w, h, d, tones) => {
  for (let y = 0; y < h + d; y++) for (let x = 0; x < 2 * (w + d); x++) {
   const hex = tones[(x + y) % 5 === 0 ? 0 : y < d ? 2 : 1]
   texture.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * ((v + y) * 32 + u + x))
  }
 }
 fill(0, 0, 4, 3, 4, ['c48a64', 'd8a07a', 'e6b48e'])
 fill(0, 8, 4, 9, 4, [ramps.navy[1], ramps.navy[2], ramps.navy[3]])
 const bones = [{name: 'arm', pivot: [0, 0, 0], cubes: [
  {origin: [-2, -3, -3], size: [4, 3, 4], uv: [0, 0]},
  {origin: [-2, 0, -3], size: [4, 9, 4], uv: [0, 8]}
 ]}]
 return {bones, texture}
})()
function itemStills(p, item) {
 const rest = vertices(p.bones), {yaw, pitch} = p
 savePng(p.out + '3d.png', shot(p, 720, {yaw, pitch, ...fit(rest, yaw, pitch)}, undefined, {quality: 2, glow: false}))
 views(p, rest)
 savePng(p.out + 'texture.png', enlarge(p.atlas, 8))
 for (const first of [true, false]) {
  const pose = holdPose(item, first)
  const frame = {yaw: .62, pitch: .3, ...fit([...vertices(p.bones, pose), ...vertices(arm.bones)], .62, .3, 1, 1.2)}
  const view = stage(448, 448, frame)
  view.place(arm)
  view.place(p, pose)
  savePng(p.out + 'hold-' + (first ? 'first' : 'third') + '.png', view.finish())
 }
}
function stills(p) {
 if (p.kart) p = strip(p)
 const rest = vertices(p.bones), pose = p.clips.idle && poseAt(p.bones, p.clips.idle, 0)
 const {yaw, pitch} = p
 const hero = {yaw, pitch, ...fit(vertices(p.bones, pose), yaw, pitch)}
 savePng(p.out + '3d.png', shot(p, 720, hero, pose, {quality: 2}))
 const quarter = Math.PI / 2
 const views = {front: [0, 0], back: [2 * quarter, 0], left: [-quarter, 0], right: [quarter, 0], top: [0, quarter], bottom: [0, -quarter]}
 const frames = Object.entries(views).map(([name, [a, b]]) => [name, {yaw: a, pitch: b, ...fit(rest, a, b)}])
 const span = Math.max(...frames.map(([, f]) => f.span))
 for (const [name, frame] of frames) savePng(p.out + name + '.png', shot(p, 480, {...frame, span}, undefined, {glow: false}))
 savePng(p.out + 'texture.png', enlarge(p.atlas, p.atlas.width > 128 ? 4 : 6))
 const icon = shot(p, 32, {...hero, span: hero.span / 1.1}, pose, {backdrop: false, glow: false})
 savePng(p.id + '/' + p.id + '.png', icon)
 savePng(p.out + 'icon.png', enlarge(icon, 10))
}
function motionFrame(p) {
 const sample = sampler(p)
 const points = Object.entries(p.clips).flatMap(([key, clip]) => Array.from({length: 9}, (_, i) => {
  const {pose, visible} = sample(key, clip.animation_length * i / 8)
  return vertices(p.bones, pose, b => visible(b.name))
 })).flat()
 if (p.kart) points.push([-12, 10, 48], [12, 10, 48], [0, 19, 44])
 return {yaw: p.yaw, pitch: p.pitch, ...fit(points, p.yaw, p.pitch, 1, 1.06)}
}
function gif(file, count, draw) {
 if (!wanted(file)) return
 const encoder = gifenc.GIFEncoder()
 for (let i = 0; i < count; i++) {
  const {data, width, height} = draw(i / 20)
  const palette = gifenc.quantize(data, 240)
  encoder.writeFrame(gifenc.applyPalette(data, palette), width, height, {palette, delay: 50, repeat: 0})
 }
 encoder.finish()
 save(file, Buffer.from(encoder.bytes()))
}
function animations(p) {
 const frame = motionFrame(p), sample = sampler(p)
 const locators = Object.fromEntries(p.bones.flatMap(b => Object.entries(b.locators ?? {}).map(([name, point]) => [name, [b.name, point]])))
 const exhaust = Object.values(p.clips).some(c => c.particle_effects)
 const rear = exhaust ? {yaw: p.yaw + 1.6, pitch: p.pitch + .08,
  ...fit([...vertices(p.bones), [0, 14, 54], [-12, 10, 50], [12, 10, 50]], p.yaw + 1.6, p.pitch + .08, 1, 1.16)} : frame
 // Tail-only framing crops a bike leaned hard into a drift. Fit the sampled
 // wheel/body envelope separately from the stationary booster nozzle view.
 const yaw = p.yaw + .85, pitch = p.pitch + .08
 const tireFrame = p.kart ? {yaw,pitch,...fit(Object.entries(p.clips)
  .filter(([key])=>key.startsWith('drift_')||key==='finish'||key==='showoff')
  .flatMap(([key,clip])=>Array.from({length:9},(_,i)=>vertices(p.bones,sample(key,clip.animation_length*i/8).pose)).flat())
  .concat([[-10,8,27],[10,8,27]]),yaw,pitch,1,1.19)} : frame
 const draw = (pose, key, time, focused = false) => {
  const step = key === 'death' ? dimStep(time) : 0
  const shown = p.kart ? strip(p, sample(key, time).visible) : p
  const track = p.clips[key].particle_effects, poses = new Map()
  const origin = (name, birth) => {
   const [bone, point] = locators[name]
   if (!poses.has(birth)) poses.set(birth, transforms(p.bones, sample(key, birth).pose))
   const tf = poses.get(birth)[bone]
   return [tf(point), tf([0, 0, 1], true), tf([1, 0, 0], true), tf([0, 1, 0], true)]
  }
  const ground = key.startsWith('drift_') && p.kart ? tirePreviewEvents(key, Object.keys(locators).filter(l=>l.startsWith('tire_'))) : track
  const particles = [...previewThrust(track,time,origin), ...previewTires(ground,time,(name,birth)=>origin(name,birth)[0])]
  return shot(step ? {...shown, texture: p.dims[step - 1]} : shown, 352, focused ? (['boost', 'nitro'].includes(key) ? rear : ground ? tireFrame : frame) : frame, pose, {flat: true, glow: false, particles})
 }
 renderReel(gifenc, p.out + 'all.gif', p.clips, (key, time) => sample(key, time).pose, (pose, key, time) => draw(pose,key,time))
 if (!flags.has('--reels-only')) for (const [key, clip] of Object.entries(p.clips)) {
  gif(p.out + key + '.gif', Math.round(clip.animation_length * 20), time => draw(sample(key, time).pose, key, time, true))
 }
}

for (const item of items) {
 if (picked.length && !picked.includes(item.id) || flags.has('--scene') || flags.has('--reels-only') || !wanted('*', item.id)) continue
 itemStills(load({id: item.id, item: true, yaw: item.yaw ?? .62, pitch: .3}), item)
}
const chosen = products.filter(p => !picked.length || picked.includes(p.id))
if (!flags.has('--scene')) for (const entry of chosen) {
 if (!wanted('*',entry.id)) continue
 const p = load(entry)
 fs.mkdirSync(p.id + '/previews', {recursive: true})
 if (wanted('stills',p.id) && !flags.has('--reels-only')) stills(p)
 if (p.mob && !flags.has('--stills')) animations(p)
}
if (wanted('scene') && (flags.has('--scene') || !picked.length && !flags.has('--reels-only'))) {
 fs.mkdirSync('previews', {recursive: true})
 savePng('previews/stormpost_quay.png', renderScene(Object.fromEntries(products.map(p => [p.id, load(p)]))))
}
