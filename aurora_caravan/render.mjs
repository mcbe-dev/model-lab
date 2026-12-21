import {wanted} from '../_build/select.mjs'
import {exhaustSprites} from './kart-thrust.mjs'
import {stockSprites} from './vanilla-fx.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {renderReel} from '../_motion/reel.mjs'
import {products} from './models.mjs'
import {vertices, poseAt} from './rig.mjs'
import {fit, stage} from './stage.mjs'
import {renderScene} from './scene.mjs'
import {dimSteps, dimStep, emissive, paint} from './paint.mjs'
import {items} from './items.mjs'
import {product} from './kit.mjs'
import {previewStack, composePose} from './kart-motion.mjs'

process.chdir(import.meta.dirname)
const flags = new Set(process.argv.slice(2).filter(a => a.startsWith('--')))
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'))
const read = file => JSON.parse(fs.readFileSync(file))
function save(file, bytes) {
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}
const savePng = (file, image) => save(file, PNG.sync.write(image))

export function load({id, mob, yaw, pitch, light, kart, reelYaw}) {
 const kind = mob ? 'entity' : 'blocks', folder = id + '/'
 const project = read(folder + id + '.bbmodel')
 const texture = PNG.sync.read(fs.readFileSync(folder + 'RP/textures/' + kind + '/' + id + '.png'))
 return {
  id, mob, yaw, pitch, kart, reelYaw,
  bones: read(folder + 'RP/models/' + kind + '/' + id + '.geo.json')['minecraft:geometry'][0].bones,
  texture: light ? PNG.sync.read(emissive(texture)) : texture,
  dims: mob ? Array.from({length: dimSteps}, (_, i) => PNG.sync.read(fs.readFileSync(folder + 'RP/textures/entity/' + id + '_dim' + (i + 1) + '.png'))) : [],
  atlas: PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64')),
  clips: mob ? Object.fromEntries(Object.entries(read(folder + 'RP/animations/' + id + '.animation.json').animations)
   .map(([name, clip]) => [name.split('.').at(-1), clip])) : {},
  out: folder + 'previews/' + id + '-'
 }
}
function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 4 ^ y >> 4) & 1 ? 0x15474aff : 0x1b5557ff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
function shot(p, size, frame, pose, {quality = 1, backdrop = true, glow = true, ground = true, sprites} = {}) {
 const view = stage(size, size, frame, {quality, backdrop})
 if (backdrop && ground && frame.pitch > 0 && frame.pitch < 1) view.shadow([0, 0, 0], frame.span * .36, frame.span * .1, .5)
 view.place(p, pose)
 if (sprites?.length) view.sparks(sprites)
 if (glow) view.halo(frame.span / 70, .42)
 return view.finish()
}
function stills(p, {icon: drawIcon = true} = {}) {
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
 if (!drawIcon) return
 const icon = shot(p, 32, {...hero, span: hero.span / 1.1}, pose, {backdrop: false, glow: false})
 savePng(p.id + '/' + p.id + '.png', icon)
 savePng(p.out + 'icon.png', enlarge(icon, 10))
}
// Kart layers and over actions preview on top of drive, as they play in game.
export function sampleClip(p, key, time) {
 if (!p.kart) return poseAt(p.bones, p.clips[key], time)
 return composePose(p.bones, p.clips, previewStack(key, time, p.clips[key].animation_length))
}
const particles = (p, key, time, sample) => [
 ...exhaustSprites(p.bones, p.clips[key], time, sample, p.id),
 ...stockSprites(p.bones, p.clips[key], time, sample)
]
function motionFrame(p) {
 const points = Object.entries(p.clips).flatMap(([key, clip]) => Array.from({length: 9}, (_, i) =>
  vertices(p.bones, sampleClip(p, key, clip.animation_length * i / 8)))).flat()
 // Karts are filmed from a rear quarter so the booster and drift smoke show.
 const yaw = p.reelYaw ?? p.yaw
 for (const [key, clip] of Object.entries(p.clips)) if (clip.particle_effects) {
  for (let t = 0; t < clip.animation_length; t += .1) {
   for (const {xyz, radius, stretch} of particles(p, key, t, at => sampleClip(p, key, at))) {
    const edge = radius * stretch
    for (const x of [-edge, edge]) for (const y of [-edge, edge]) for (const z of [-edge, edge]) points.push([xyz[0] + x, xyz[1] + y, xyz[2] + z])
   }
  }
 }
 return {yaw, pitch: p.pitch, ...fit(points, yaw, p.pitch, 1, 1.06)}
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
 const frame = motionFrame(p)
 const draw = (pose, key, time) => {
  const step = key === 'death' ? dimStep(time) : 0
  const sprites = particles(p, key, time, at => sampleClip(p, key, at))
  return shot(step ? {...p, texture: p.dims[step - 1]} : p, 400, frame, pose, {glow: false, sprites})
 }
 renderReel(gifenc, p.out + 'all.gif', p.clips, (key, time) => sampleClip(p, key, time), draw)
 if (!flags.has('--reels-only')) for (const [key, clip] of Object.entries(p.clips)) {
  gif(p.out + key + '.gif', Math.round(clip.animation_length * 20), time => draw(sampleClip(p, key, time), key, time))
 }
}

export function loadItem({id, yaw, pitch}) {
 const folder = id + '/'
 const project = read(folder + id + '.bbmodel')
 const geometry = read(folder + 'RP/models/entity/' + id + '.geo.json')['minecraft:geometry'][0]
 const hold = Object.values(read(folder + 'RP/animations/' + id + '.animation.json').animations)[0].bones.grip_root
 return {
  id, yaw, pitch, bones: geometry.bones, hold, clips: {},
  texture: PNG.sync.read(fs.readFileSync(folder + 'RP/textures/entity/' + id + '.png')),
  atlas: PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64')),
  out: folder + 'previews/' + id + '-'
 }
}
// A stand-in parka arm for the hand previews. Its origin is the hand slot,
// three units above the bottom of the mitten, as in the player geometry.
const arm = short => {
 const list = [], {bone, box} = product(list, 'arm', {})
 bone('arm', 0, 9, 0, null)
 if (short) box('sleeve', 0, 3, 0, 4, 4, 4)
 else box('sleeve', 0, 5, 0, 4, 8, 4)
 box('fluff', 0, 1.5, 0, 5, 2, 5)
 box('mitten', 0, -1, 0, 4, 4, 4)
 const [p] = list, image = paint(p, 64)
 return {bones: p.bones, texture: image}
}
const resolve = (values, first) => values.map(v => typeof v === 'number' ? v : Number(v.split('?')[1].split(':')[first ? 0 : 1]))
function holdShots(p) {
 for (const first of [true, false]) {
  const hand = arm(first)
  const lift = first ? [-80, 0, 0] : [-18, 0, 0]
  const grip = {position: resolve(p.hold.position, first), rotation: resolve(p.hold.rotation, first), scale: [1, 1, 1]}
  const bones = [{name: 'arm', pivot: [0, 9, 0], cubes: []}, ...p.bones.map(b => b.parent ? b : {...b, parent: 'arm'})]
  const pose = {arm: {position: [0, 0, 0], rotation: lift, scale: [1, 1, 1]}, grip_root: grip}
  const armPose = {arm: pose.arm}
  const points = [...vertices(bones, pose), ...vertices(hand.bones, armPose)]
  const [yaw, pitch] = first ? [Math.PI - .45, .6] : [1.15, .2]
  const frame = {yaw, pitch, ...fit(points, yaw, pitch, 1, 1.1)}
  const view = stage(448, 448, frame, {quality: 2})
  view.place(hand, armPose)
  view.place({...p, bones}, pose)
  savePng(p.out + 'hold-' + (first ? 'first' : 'third') + '.png', view.finish())
 }
}

const chosen = products.filter(p => !picked.length || picked.includes(p.id))
if (!flags.has('--scene')) for (const entry of chosen) {
 if (!wanted('*',entry.id)) continue
 const p = load(entry)
 fs.mkdirSync(p.id + '/previews', {recursive: true})
 if (wanted('stills',p.id) && !flags.has('--reels-only')) stills(p)
 if (p.mob && !flags.has('--stills')) animations(p)
}
for (const entry of items.filter(p => !picked.length || picked.includes(p.id))) {
 if (flags.has('--scene') || flags.has('--reels-only') || !wanted('*', entry.id)) continue
 const p = loadItem(entry)
 stills(p, {icon: false})
 holdShots(p)
}
if (wanted('scene') && (flags.has('--scene') || !picked.length && !flags.has('--reels-only'))) {
 fs.mkdirSync('previews', {recursive: true})
 savePng('previews/aurora_caravan.png', renderScene(Object.fromEntries(products.map(p => [p.id, load(p)]))))
}
