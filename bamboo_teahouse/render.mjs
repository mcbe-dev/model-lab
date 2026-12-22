import {wanted} from '../_build/select.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {renderReel} from '../_motion/reel.mjs'
import {products} from './models.mjs'
import {vertices, poseAt} from './rig.mjs'
import {sampler} from './preview.mjs'
import {animate, motions} from './motion.mjs'
import {unwire, runner} from './spin.mjs'
import {fit, stage} from './stage.mjs'
import {renderScene} from './scene.mjs'
import {dimSteps, dimStep, paint} from './paint.mjs'
import {items} from './items.mjs'
import {product} from './kit.mjs'

import {exhaustSprites,exhaustPoints} from './kart-exhaust.mjs'

process.chdir(import.meta.dirname)
const flags = new Set(process.argv.slice(2).filter(a => a.startsWith('--')))
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'))
const read = file => JSON.parse(fs.readFileSync(file))
function save(file, bytes) {
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}
const savePng = (file, image) => save(file, PNG.sync.write(image))

export function load({id, mob, yaw, pitch, hold, motionYaw}) {
 const kind = mob || hold ? 'entity' : 'blocks', folder = id + '/'
 const project = read(folder + id + '.bbmodel'), clips = mob ? read(folder + 'RP/animations/' + id + '.animation.json').animations : {}
 if (mob && motions[id].spins) unwire(motions[id], clips, animate(id))
 return {
  id, mob, yaw, pitch, motionYaw,
  bones: read(folder + 'RP/models/' + kind + '/' + id + '.geo.json')['minecraft:geometry'][0].bones.map(bone => ({cubes: [], ...bone})),
  texture: PNG.sync.read(fs.readFileSync(folder + 'RP/textures/' + kind + '/' + id + '.png')),
  dims: mob ? Array.from({length: dimSteps}, (_, i) => PNG.sync.read(fs.readFileSync(folder + 'RP/textures/entity/' + id + '_dim' + (i + 1) + '.png'))) : [],
  atlas: PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64')),
  clips: Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip])),
  out: folder + 'previews/' + id + '-'
 }
}
function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 4 ^ y >> 4) & 1 ? 0x4a2226ff : 0x5a2a2eff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
function shot(p, size, frame, pose, {quality = 1, backdrop = true, glow = true, ground = true, sprites = []} = {}) {
 const view = stage(size, size, frame, {quality, backdrop})
 if (backdrop && ground && frame.pitch > 0 && frame.pitch < 1) view.shadow([0, 0, 0], frame.span * .36, frame.span * .1, .5)
 view.place(p, pose, {lit: !p.mob})
 if (sprites.length) view.exhaust(sprites)
 if (glow) view.halo(frame.span / 70, .42)
 return view.finish()
}
function stills(p, item) {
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
 if (item) return
 const icon = shot(p, 32, {...hero, span: hero.span / 1.1}, pose, {backdrop: false, glow: false})
 savePng(p.id + '/' + p.id + '.png', icon)
 savePng(p.out + 'icon.png', enlarge(icon, 10))
}
// A plain fist and sleeve stand for the hand bone. They stay put while the hold pose turns the grip root,
// so each preview shows where the prop sits against the hand in that perspective.
function arm([x, y, z]) {
 const list = [], {bone, box} = product(list, 'hand')
 bone('hand', 0, 0, 0, null)
 box('linen', x, y, z, 4, 4, 4)
 box('scarlet', x, y + 5.5, z, 5, 7, 5)
 list[0].texture = paint(list[0])
 return list[0]
}
function holdShots(p, item) {
 const hand = arm(item.grip)
 for (const [key, {position, rotation}] of [['third', item.hold.third], ['first', item.hold.first]]) {
  const pose = {grip_root: {position, rotation, scale: [1, 1, 1]}}
  const points = [...vertices(p.bones, pose), ...vertices(hand.bones)]
  const frame = {yaw: p.yaw, pitch: p.pitch, ...fit(points, p.yaw, p.pitch)}
  const view = stage(448, 448, frame, {quality: 2})
  view.place(hand, undefined, {lit: true})
  view.place(p, pose, {lit: true})
  savePng(p.out + 'hold-' + key + '.png', view.finish())
 }
}
function motionFrame(p, sample) {
 const points = Object.entries(p.clips).flatMap(([key, clip]) => Array.from({length: 33}, (_, i) =>
  vertices(p.bones, sample(key, clip.animation_length * i / 32)))).flat()
 points.push(...exhaustPoints(p, sample))
 // Karts are filmed from behind the left rear wheel so the booster, flames, smoke and sparks stay in view.
 const yaw = p.motionYaw ?? p.yaw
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
 const sample = sampler(p)
 const frame = motionFrame(p, sample), run = motions[p.id].spins && runner(motions[p.id], p.clips)
 // Only the reel passes a frame number: its endless parts keep turning from one clip to the next.
 const draw = (pose, key, time, index) => {
  if (run && index !== undefined) run(pose, key, time)
  const step = key === 'death' ? dimStep(time) : 0
  const sprites = exhaustSprites(p, key, time, sample)
  return shot(step ? {...p, texture: p.dims[step - 1]} : p, 352, frame, pose, {glow: false, sprites})
 }
 renderReel(gifenc, p.out + 'all.gif', p.clips, sample, draw)
 if (!flags.has('--reels-only')) for (const [key, clip] of Object.entries(p.clips)) {
  gif(p.out + key + '.gif', Math.round(clip.animation_length * 20), time => draw(sample(key, time), key, time))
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
if (!flags.has('--scene')) for (const item of items.filter(i => !picked.length || picked.includes(i.id))) {
 if (!wanted('*', item.id) || flags.has('--reels-only')) continue
 const p = load({...item, mob: false})
 fs.mkdirSync(p.id + '/previews', {recursive: true})
 stills(p, item)
 holdShots(p, item)
}
if (wanted('scene') && (flags.has('--scene') || !picked.length && !flags.has('--reels-only'))) {
 fs.mkdirSync('previews', {recursive: true})
 savePng('previews/bamboo_teahouse.png', renderScene(Object.fromEntries(products.map(p => [p.id, load(p)]))))
}
