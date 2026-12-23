// Draws every preview straight from the sources: stills, key stills, one GIF per clip, the reel and the cover.
//   node render.mjs [--only] [ids] [--stills | --reels-only | --scene | --audit]
import fs from 'node:fs'
import {PNG} from 'pngjs'
import gifenc from 'gifenc'
import {wanted} from '../_build/select.mjs'
import {renderReel} from '../_motion/reel.mjs'
import {products} from './models.mjs'
import {assemble, enlarge, heldShot, shot} from './look.mjs'
import {sprites} from './fx.mjs'
import {keyIcon} from './items.mjs'
import {vertices, poseAt, clock} from './rig.mjs'
import {fit, stage} from './stage.mjs'
import {renderScene} from './scene.mjs'

process.chdir(import.meta.dirname)
const flags = new Set(process.argv.slice(2).filter(a => a.startsWith('--')))
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'))
for (const id of picked) if (!products.some(p => p.id === id)) throw Error('Unknown chest ' + id)
const chosen = products.filter(p => !picked.length || picked.includes(p.id))
const size = 352, quarter = Math.PI / 2

function save(file, bytes) {
 if (!fs.existsSync(file) || !fs.readFileSync(file).equals(bytes)) fs.writeFileSync(file, bytes)
}
const savePng = (file, image) => save(file, PNG.sync.write(image))

// Assembly paints and inflates the boxes in place, so each chest goes through it once. The icon is not enumerable.
const ready = new Map()
function load(p) {
 if (!ready.has(p.id)) ready.set(p.id, {...assemble(p), icon: p.icon, out: p.id + '/previews/' + p.id})
 return ready.get(p.id)
}

const posed = (p, key, time, life = time) => clock(p.spins, poseAt(p.bones, p.clips[key], time), life)
// Sparks leave from where their locator was when the clip fired them.
const particles = (p, key, time, life = time) => sprites(p.bones, p.clips[key], time, at => posed(p, key, at, life - time + at))

function stills(p) {
 const {yaw, pitch} = p, lit = {quality: 2}
 const shut = posed(p, 'idle', 0), open = posed(p, 'opened', 0)
 const hero = pose => ({yaw, pitch, ...fit(vertices(p.bones, pose), yaw, pitch)})
 savePng(p.out + '-3d.png', shot(p, 720, hero(shut), shut, lit))
 savePng(p.out + '-reward.png', shot(p, 720, hero(open), open, lit))
 const views = {front: [0, 0], back: [2 * quarter, 0], left: [-quarter, 0], right: [quarter, 0], top: [0, quarter], bottom: [0, -quarter]}
 const frames = Object.entries(views).map(([name, [a, b]]) => [name, {yaw: a, pitch: b, ...fit(vertices(p.bones, shut), a, b)}])
 // One scale for all six sides keeps them comparable.
 const span = Math.max(...frames.map(([, f]) => f.span))
 for (const [name, frame] of frames) savePng(p.out + '-' + name + '.png', shot(p, 480, {...frame, span}, shut, {glow: false}))
 savePng(p.out + '-texture.png', enlarge(p.atlas, Math.max(2, Math.floor(768 / p.atlas.width))))
 const icon = shot(p, 32, {...hero(shut), span: hero(shut).span / 1.1}, shut, {backdrop: false, glow: false})
 savePng(p.id + '/' + p.id + '.png', icon)
 savePng(p.out + '-icon.png', enlarge(icon, 10))
}
function keyStills(p) {
 const {bones, atlas, texture} = p.held, out = p.out + '_key-', yaw = .5, pitch = .3
 savePng(out + 'icon.png', enlarge(keyIcon(p), 16))
 savePng(out + '3d.png', shot({bones, texture}, 720, {yaw, pitch, ...fit(vertices(bones), yaw, pitch, 1, 1.2)}, undefined, {quality: 2, ground: false}))
 for (const camera of ['first', 'third']) savePng(out + 'hold-' + camera + '.png', heldShot(p, 480, camera, {quality: 2}))
 savePng(out + 'texture.png', enlarge(atlas, Math.max(2, Math.floor(512 / atlas.width))))
}

// One camera for all clips: it holds every pose and every spark, so the chest never changes its size.
function motionFrame(p) {
 const points = []
 for (const [key, clip] of Object.entries(p.clips)) for (let i = 0; i <= clip.animation_length * 10; i++) {
  points.push(...vertices(p.bones, posed(p, key, i / 10)))
  for (const {xyz, radius: r} of particles(p, key, i / 10)) for (const x of [-r, r]) for (const y of [-r, r]) for (const z of [-r, r]) points.push([xyz[0] + x, xyz[1] + y, xyz[2] + z])
 }
 return {yaw: p.yaw, pitch: p.pitch, ...fit(points, p.yaw, p.pitch, 1, 1.06)}
}
function gif(file, count, draw) {
 if (!wanted(file)) return
 const encoder = gifenc.GIFEncoder()
 for (let i = 0; i < count; i++) {
  const {data, width, height} = draw(i / 20), palette = gifenc.quantize(data, 240)
  encoder.writeFrame(gifenc.applyPalette(data, palette), width, height, {palette, delay: 50, repeat: 0})
 }
 encoder.finish()
 save(file, Buffer.from(encoder.bytes()))
}
// Angles in (-180, 180], so the reel's blend frames never unwind a finished turn.
const level = pose => {
 for (const track of Object.values(pose)) track.rotation = track.rotation.map(v => 180 - ((180 - v) % 360 + 360) % 360)
 return pose
}
function animations(p) {
 const names = Object.keys(p.clips)
 if (!['all', ...names].some(key => wanted(p.out + '-' + key + '.gif'))) return
 const frame = motionFrame(p)
 const draw = (pose, key, time, life = time) => shot(p, size, frame, pose, {glow: false, list: particles(p, key, time, life)})
 // The entity clock runs through the whole reel, so spinners keep turning across the cuts.
 renderReel(gifenc, p.out + '-all.gif', p.clips, (key, time) => level(poseAt(p.bones, p.clips[key], time)),
  (pose, key, time, i = time * 20) => draw(clock(p.spins, pose, i / 20), key, time, i / 20))
 if (!flags.has('--reels-only')) for (const key of names)
  gif(p.out + '-' + key + '.gif', Math.round(p.clips[key].animation_length * 20), time => draw(posed(p, key, time), key, time))
}

// Checks every frame of every clip against the geometry bounds and the edges of the shared camera.
function audit(p) {
 const {project} = stage(100, 100, motionFrame(p), {backdrop: false})
 let edge = Infinity
 for (const [key, clip] of Object.entries(p.clips)) for (let i = 0; i <= Math.round(clip.animation_length * 20); i++) for (const point of vertices(p.bones, posed(p, key, i / 20))) {
  const [x, y, z] = point, [sx, sy] = project(point)
  if (Math.abs(x) >= 64 || Math.abs(y - 16) >= 56 || Math.abs(z) >= 64) throw Error(p.id + ' ' + key + ' leaves the geometry bounds at ' + i / 20)
  edge = Math.min(edge, sx, sy, 100 - sx, 100 - sy)
 }
 console.log(p.id, 'minimum camera clearance', edge.toFixed(2) + '%')
 if (edge < 0) process.exitCode = 1
}

if (flags.has('--audit')) for (const entry of chosen) audit(load(entry))
else {
 if (!flags.has('--scene')) for (const entry of chosen) {
  if (!wanted('*', entry.id)) continue
  const p = load(entry)
  fs.mkdirSync(p.id + '/previews', {recursive: true})
  if (wanted('stills', p.id) && !flags.has('--reels-only')) {
   stills(p)
   keyStills(p)
  }
  if (!flags.has('--stills') && !flags.has('--still')) animations(p)
 }
 if (wanted('scene') && (flags.has('--scene') || !picked.length && !flags.has('--reels-only'))) {
  fs.mkdirSync('previews', {recursive: true})
  savePng('previews/treasure_trove.png', renderScene(Object.fromEntries(products.map(p => [p.id, load(p)]))))
 }
}
