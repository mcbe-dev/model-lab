import {wanted} from '../_build/select.mjs'
import {exhaustSprites} from './kart-thrust.mjs'
import {stockSprites} from './vanilla-fx.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {renderReel} from '../_motion/reel.mjs'
import {products} from './models.mjs'
import {items} from './items.mjs'
import {paint} from './paint.mjs'
import {vertices, poseAt} from './rig.mjs'
import {fit, stage} from './stage.mjs'
import {renderScene} from './scene.mjs'
import {dimSteps, dimStep} from './paint.mjs'
import {motions} from './motion.mjs'
import {preview} from './kart-motion.mjs'

process.chdir(import.meta.dirname)
const flags = new Set(process.argv.slice(2).filter(a => a.startsWith('--')))
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'))
const read = file => JSON.parse(fs.readFileSync(file))
function save(file, bytes) {
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}
const savePng = (file, image) => save(file, PNG.sync.write(image))

export function load({id, mob, item, yaw, pitch, motionYaw}) {
 const kind = mob || item ? 'entity' : 'blocks', folder = id + '/'
 const project = read(folder + id + '.bbmodel')
 return {
  id, mob, item, yaw, pitch, motionYaw,
  bones: read(folder + 'RP/models/' + kind + '/' + id + '.geo.json')['minecraft:geometry'][0].bones.map(b => ({cubes: [], ...b})),
  texture: PNG.sync.read(fs.readFileSync(folder + 'RP/textures/' + kind + '/' + id + '.png')),
  dims: mob ? Array.from({length: dimSteps}, (_, i) => PNG.sync.read(fs.readFileSync(folder + 'RP/textures/entity/' + id + '_dim' + (i + 1) + '.png'))) : [],
  atlas: PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64')),
  hold: item && read(folder + 'RP/animations/' + id + '.animation.json').animations['animation.modelling.' + id + '.hold'].bones.grip_root,
  clips: mob ? Object.fromEntries(Object.entries(read(folder + 'RP/animations/' + id + '.animation.json').animations)
   .map(([name, clip]) => [name.split('.').at(-1), clip])) : {},
  out: folder + 'previews/' + id + '-'
 }
}
function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 4 ^ y >> 4) & 1 ? 0x30181cff : 0x3c2024ff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
function shot(p, size, frame, pose, {quality = 1, backdrop = true, glow = true, ground = true, sprites} = {}) {
 const view = stage(size, size, frame, {quality, backdrop})
 if (backdrop && ground && frame.pitch > 0 && frame.pitch < 1) view.shadow([0, 0, 0], frame.span * .36, frame.span * .1, .5)
 view.place(p, pose, {lit: !p.mob && !p.item})
 if (sprites?.length) view.sparks(sprites)
 if (glow) view.halo(frame.span / 70, .42)
 return view.finish()
}
function stills(p) {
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
// Karts preview each clip over its base state with the wheels turning, as the game layers them.
const sampler = p => motions[p.id]?.kart
 ? (key, time) => preview(p.bones, p.clips, key, time)
 : (key, time) => poseAt(p.bones, p.clips[key], time)
const particles = (p, key, time, sample) => [
 ...exhaustSprites(p.bones, p.clips[key], time, sample, p.id),
 ...stockSprites(p.bones, p.clips[key], time, sample)
]
function motionFrame(p, keys = Object.keys(p.clips)) {
 const sampleClip = sampler(p)
 const clips = keys.map(key => [key, p.clips[key]])
 const points = clips.flatMap(([key, clip]) => Array.from({length: 9}, (_, i) =>
  vertices(p.bones, sampleClip(key, clip.animation_length * i / 8)))).flat()
 const yaw = p.motionYaw ?? p.yaw
 for (const [key, clip] of clips) if (clip.particle_effects) {
  for (let t = 0; t < clip.animation_length; t += .1) {
   for (const {xyz, radius, stretch} of particles(p, key, t, at => sampleClip(key, at))) {
    const edge = radius * stretch
    for (const x of [-edge, edge]) for (const y of [-edge, edge]) for (const z of [-edge, edge]) points.push([xyz[0] + x, xyz[1] + y, xyz[2] + z])
   }
  }
 }
 return {yaw, pitch: p.pitch, ...fit(points, yaw, p.pitch, 1, 1.06)}
}
// A kart in flight or behind a long plume needs a wide shot. Its other clips stay close.
const wide = [['launch', 'respawn'], ['boost', 'nitro']]
function motionFrames(p) {
 const groups = motions[p.id]?.kart ? wide : []
 const close = Object.keys(p.clips).filter(key => !groups.flat().includes(key))
 return Object.fromEntries([close, ...groups].flatMap(keys => {
  const frame = motionFrame(p, keys)
  return keys.map(key => [key, frame])
 }))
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
 const sampleClip = sampler(p)
 const frames = motionFrames(p)
 const draw = (pose, key, time) => {
  const step = key === 'death' ? dimStep(time) : 0
  const sprites = particles(p, key, time, at => sampleClip(key, at))
  return shot(step ? {...p, texture: p.dims[step - 1]} : p, 352, frames[key], pose, {glow: false, sprites})
 }
 renderReel(gifenc, p.out + 'all.gif', p.clips, sampleClip, draw)
 if (!flags.has('--reels-only')) for (const [key, clip] of Object.entries(p.clips)) {
  gif(p.out + key + '.gif', Math.round(clip.animation_length * 20), time => draw(sampleClip(key, time), key, time))
 }
}

// The forearm ends in the fist around the grip_root pivot. It shows how each pose sits in the hand,
// before the game applies its own arm transform.
const arm = {mob: true, bones: [{name: 'arm', pivot: [0, 0, 0], cubes: [{paint: 'smoke', origin: [-2, -2, -2], size: [4, 12, 4]}, {paint: 'iron', origin: [-2.5, 6, -2.5], size: [5, 6, 5]}]}]}
arm.texture = paint(arm)
function heldPose(hold, first) {
 const resolve = value => typeof value === 'number' ? value : Number(value.split('?')[1].split(':')[first ? 0 : 1])
 return {grip_root: {position: hold.position.map(resolve), rotation: hold.rotation.map(resolve), scale: [1, 1, 1]}}
}
function itemStills(p) {
 const rest = vertices(p.bones)
 const hero = {yaw: p.yaw, pitch: p.pitch, ...fit(rest, p.yaw, p.pitch, 1, 1.3)}
 savePng(p.out + '3d.png', shot(p, 720, hero, undefined, {quality: 2, glow: false}))
 const quarter = Math.PI / 2
 const views = {front: [0, 0], back: [2 * quarter, 0], left: [-quarter, 0], right: [quarter, 0], top: [0, quarter], bottom: [0, -quarter]}
 const frames = Object.entries(views).map(([name, [a, b]]) => [name, {yaw: a, pitch: b, ...fit(rest, a, b)}])
 const span = Math.max(...frames.map(([, f]) => f.span))
 for (const [name, frame] of frames) savePng(p.out + name + '.png', shot(p, 480, {...frame, span}, undefined, {glow: false}))
 savePng(p.out + 'texture.png', enlarge(p.atlas, 6))
 for (const first of [true, false]) {
  const pose = heldPose(p.hold, first), yaw = 1.15, pitch = .25
  const points = [...vertices(p.bones, pose), ...vertices(arm.bones)]
  const view = stage(480, 480, {yaw, pitch, ...fit(points, yaw, pitch, 1, 1.2)}, {quality: 2})
  view.place(arm, undefined, {shade: .9})
  view.place(p, pose)
  savePng(p.out + (first ? 'hold-first.png' : 'hold-third.png'), view.finish())
 }
}

const held = items.filter(p => !picked.length || picked.includes(p.id))
if (!flags.has('--scene') && !flags.has('--reels-only')) for (const entry of held) {
 if (!wanted('*', entry.id)) continue
 itemStills(load(entry))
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
 savePng('previews/cinder_foundry.png', renderScene(Object.fromEntries(products.map(p => [p.id, load(p)]))))
}
