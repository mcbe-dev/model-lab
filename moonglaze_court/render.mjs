import {wanted} from '../_build/select.mjs'
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {renderReel} from '../_motion/reel.mjs'
import {products} from './models.mjs'
import {vertices, poseAt} from './rig.mjs'
import {fit, stage} from './stage.mjs'
import {renderScene} from './scene.mjs'
import {dimSteps, dimStep} from './paint.mjs'
import {items} from './items.mjs'
import {previewLayers, layerCombos, compose} from './kart-motion.mjs'

import {exhaustSprites,exhaustPoints} from './kart-exhaust.mjs'

process.chdir(import.meta.dirname)
const flags = new Set(process.argv.slice(2).filter(a => a.startsWith('--')))
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'))
const read = file => JSON.parse(fs.readFileSync(file))
function save(file, bytes) {
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}
const savePng = (file, image) => save(file, PNG.sync.write(image))

export function load({id, mob, item, yaw, pitch, kart}) {
 const kind = mob || item ? 'entity' : 'blocks', folder = id + '/'
 const project = read(folder + id + '.bbmodel')
 return {
  id, mob, yaw, pitch, kart,
  item, hold: item && read(folder + 'RP/animations/' + id + '.animation.json').animations['animation.modelling.' + id + '.hold'].bones.grip_root,
  bones: read(folder + 'RP/models/' + kind + '/' + id + '.geo.json')['minecraft:geometry'][0].bones.map(b => ({cubes: [], ...b})),
  texture: PNG.sync.read(fs.readFileSync(folder + 'RP/textures/' + kind + '/' + id + '.png')),
  dims: mob ? Array.from({length: dimSteps}, (_, i) => PNG.sync.read(fs.readFileSync(folder + 'RP/textures/entity/' + id + '_dim' + (i + 1) + '.png'))) : [],
  atlas: PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1], 'base64')),
  clips: mob && !item ? Object.fromEntries(Object.entries(read(folder + 'RP/animations/' + id + '.animation.json').animations)
   .map(([name, clip]) => [name.split('.').at(-1), clip])) : {},
  out: folder + 'previews/' + id + '-'
 }
}
function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 4 ^ y >> 4) & 1 ? 0x18245aff : 0x1f2d6aff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
function shot(p, size, frame, pose, {quality = 1, backdrop = true, glow = true, ground = true, sprites = []} = {}) {
 const view = stage(size, size, frame, {quality, backdrop})
 if (backdrop && ground && frame.pitch > 0 && frame.pitch < 1) view.shadow([0, 0, 0], frame.span * .36, frame.span * .1, .5)
 view.place(p, pose, {lit: !p.mob && !p.item})
 if (sprites.length) view.exhaust(sprites)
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
 if (p.item) return grips(p, hero)
 const icon = shot(p, 32, {...hero, span: hero.span / 1.1}, pose, {backdrop: false, glow: false})
 savePng(p.id + '/' + p.id + '.png', icon)
 savePng(p.out + 'icon.png', enlarge(icon, 10))
}
// Each hand pose turns grip_root as the attachable animation does. Like Tide Lantern,
// the previews center the item to show its local turn before the player arm transform.
function grips(p, hero) {
 for (const [name, first] of [['first', true], ['third', false]]) {
  const resolve = value => Number(value.split('?')[1].split(':')[first ? 0 : 1])
  const pose = {grip_root: {position: [0, 0, 0], rotation: p.hold.rotation.map(resolve), scale: [1, 1, 1]}}
  const frame = {yaw: hero.yaw, pitch: .3, ...fit(vertices(p.bones, pose), hero.yaw, .3, 1, 1.3)}
  savePng(p.out + 'hold-' + name + '.png', shot(p, 448, frame, pose, {quality: 2, ground: false}))
 }
}
// Karts preview each clip with the layers the game plays over it, such as rolling wheels.
function clipPose(p, key, time) {
 const base = poseAt(p.bones, p.clips[key], time)
 if (!p.kart) return base
 return compose([base, ...previewLayers(key, time).map(([layer, t]) => poseAt(p.bones, p.clips[layer], t))])
}
function motionFrame(p) {
 const points = Object.entries(p.clips).flatMap(([key, clip]) => Array.from({length: 9}, (_, i) =>
  vertices(p.bones, clipPose(p, key, clip.animation_length * i / 8)))).flat()
 if (p.kart) for (const combo of layerCombos(p.clips)) points.push(...vertices(p.bones, compose(combo.map(([key, t]) => poseAt(p.bones, p.clips[key], t)))))
 points.push(...exhaustPoints(p, (name, t) => clipPose(p, name, t)))
 // Karts are filmed from a rear three-quarter view, where the booster and the drift smoke show.
 // The cycle's exhaust is on the other side; show the actual pipe rather than obscuring it behind the frame.
 const yaw = p.kart ? p.yaw + (p.kart.bike ? Math.PI : 1.8) : p.yaw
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
  const sprites = exhaustSprites(p, key, time, (name, t) => clipPose(p, name, t))
  return shot(step ? {...p, texture: p.dims[step - 1]} : p, 352, frame, pose, {glow: false, sprites})
 }
 renderReel(gifenc, p.out + 'all.gif', p.clips, (key, time) => clipPose(p, key, time), draw)
 if (!flags.has('--reels-only')) for (const [key, clip] of Object.entries(p.clips)) {
  gif(p.out + key + '.gif', Math.round(clip.animation_length * 20), time => draw(clipPose(p, key, time), key, time))
 }
}

const chosen = [...products, ...items.map(({id, title}) => ({id, title, item: true, yaw: .62, pitch: .36}))]
 .filter(p => !picked.length || picked.includes(p.id))
if (!flags.has('--scene')) for (const entry of chosen) {
 if (!wanted('*',entry.id)) continue
 const p = load(entry)
 fs.mkdirSync(p.id + '/previews', {recursive: true})
 if (wanted('stills',p.id) && !flags.has('--reels-only')) stills(p)
 if (p.item) continue
 if (p.mob && !flags.has('--stills')) animations(p)
}
if (wanted('scene') && (flags.has('--scene') || !picked.length && !flags.has('--reels-only'))) {
 fs.mkdirSync('previews', {recursive: true})
 savePng('previews/moonglaze_court.png', renderScene(Object.fromEntries(products.map(p => [p.id, load(p)]))))
}
