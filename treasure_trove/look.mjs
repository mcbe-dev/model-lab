// Quick contact sheets straight from the sources, without a build.
//   node look.mjs <id>                      closed and open views, close-ups, atlas and key
//   node look.mjs <id> open [frames]        a strip of one clip, or of every clip with `clips`
//   node look.mjs <id> key                  the held key and its icon
// Add --out file.png, --size 480 or --yaw / --pitch in radians. The default output is /tmp/<id>-<sheet>.png.
import fs from 'node:fs'
import {PNG} from 'pngjs'
import {separateFaces, conflicts} from '../_build/depth.mjs'
import {chest} from './kit.mjs'
import {paint, emissive} from './paint.mjs'
import {animate, clipNames, lengths} from './motion.mjs'
import {addEffects, sprites} from './fx.mjs'
import {vertices, poseAt, clock} from './rig.mjs'
import {fit, stage} from './stage.mjs'
import {keyIcon, holdPose} from './items.mjs'

// Faces that share a plane flicker, so the build inflates one of them by steps of .24. A step or two is invisible.
// Larger ones swell a part: list them, and move or trim the box instead.
export function seams(p) {
 const label = c => (typeof c.paint === 'string' ? c.paint : c.paint.base) + ' ' + c.size.join('x') + ' at ' + c.origin.map((v, i) => +(v + c.size[i] / 2).toFixed(2))
 const swollen = []
 for (const [name, bones] of [[p.id, p.bones.filter(b => b.name !== 'key')], [p.id + ' key', p.bones.filter(b => b.name === 'key')], [p.key.id, p.key.bones]]) {
  const cubes = bones.flatMap(b => b.cubes.map(c => [b.name, c, c.inflate ?? 0]))
  const before = conflicts(cubes.map(([, c]) => c), .23)
  try { separateFaces(name, bones) } catch (error) {
   throw Error(name + ' has too many boxes on shared planes:\n' + before.map(pair => ' ' + pair.map(label).join('  <>  ')).join('\n'))
  }
  for (const [bone, c, base] of cubes) if (Math.abs((c.inflate ?? 0) - base) > .3) swollen.push(name + ' ' + bone + ': ' + label(c) + ' by ' + ((c.inflate ?? 0) - base).toFixed(2) + ' because of ' + before.filter(pair => pair.includes(c)).map(pair => label(pair.find(o => o !== c))).slice(0, 3).join(', '))
 }
 return swollen
}
export function assemble(p) {
 p.swollen = seams(p)
 const atlas = paint(p), clips = animate(p)
 addEffects(p, clips)
 const keyAtlas = paint(p, p.key.bones)
 return {
  ...p, icon: p.icon, atlas, texture: emissive(atlas, p), clips: Object.fromEntries(Object.entries(clips).map(([name, clip]) => [name.split('.').at(-1), clip])),
  held: {bones: p.key.bones, atlas: keyAtlas, texture: emissive(keyAtlas, p), pose: holdPose(p.key)}
 }
}
export function shot(p, size, frame, pose, {quality = 1, backdrop = true, glow = true, ground = true, list} = {}) {
 const view = stage(size, size, frame, {quality, backdrop})
 if (backdrop && ground && frame.pitch > 0 && frame.pitch < 1) view.shadow([0, 0, 0], 15, 5.2, .6)
 view.place(p, pose)
 if (list?.length) view.sparks(list)
 if (glow) view.halo(frame.span / 60, .4)
 return view.finish()
}
export function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  image.data.writeUInt32BE(value & 255 ? value : (x >> 4 ^ y >> 4) & 1 ? 0x231c36ff : 0x2c2444ff, 4 * (y * image.width + x))
 }
 return image
}
export function tile(images, columns, gap = 4) {
 const w = Math.max(...images.map(i => i.width)), h = Math.max(...images.map(i => i.height)), rows = Math.ceil(images.length / columns)
 const sheet = new PNG({width: columns * (w + gap) + gap, height: rows * (h + gap) + gap})
 for (let i = 0; i < sheet.data.length; i += 4) sheet.data.set([10, 8, 16, 255], i)
 images.forEach((image, i) => PNG.bitblt(image, sheet, 0, 0, image.width, image.height, gap + i % columns * (w + gap), gap + Math.floor(i / columns) * (h + gap)))
 return sheet
}
const arm = {bones: [{name: 'arm', pivot: [0, 0, 0], cubes: [
 {paint: 'metal:ivory:2', origin: [-2, -2, -2], size: [4, 5, 4]}, {paint: 'metal:velvet:4', origin: [-2, 3, -2], size: [4, 9, 4], inflate: .25}
]}]}
arm.texture = paint({styles: {}}, arm.bones)
export function heldShot({held}, size, camera, options) {
 const pose = {grip_root: {...held.pose[camera], scale: [1, 1, 1]}}, yaw = 1.15, pitch = .25
 const view = stage(size, size, {yaw, pitch, ...fit([...vertices(held.bones, pose), ...vertices(arm.bones)], yaw, pitch, 1, 1.2)}, options)
 view.place(arm, undefined, {shade: .9})
 view.place(held, pose)
 view.halo(.5, .35)
 return view.finish()
}

if (process.argv[1] === import.meta.filename) {
 const args = process.argv.slice(2), option = (name, fallback) => args.includes('--' + name) ? args[args.indexOf('--' + name) + 1] : fallback
 const [id, sheet = 'views', count] = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'))
 const p = assemble(chest(id, await import('./chests/' + id + '.mjs'))), size = +option('size', 440), yaw = +option('yaw', p.yaw), pitch = +option('pitch', p.pitch)
 const posed = (clip, t) => clock(p.spins, poseAt(p.bones, p.clips[clip], t), t)
 const closed = posed('idle', 0), open = posed('opened', 0)
 const frameOf = (pose, a, b, margin = 1.1, include) => ({yaw: a, pitch: b, ...fit(vertices(p.bones, pose, include), a, b, 1, margin)})
 let images, columns = 4
 if (sheet === 'views') {
  const near = names => b => { for (let o = b; o; o = p.bones.find(x => x.name === o.parent)) if (names.includes(o.name)) return true; return false }
  const lit = {quality: 2}
  images = [
   shot(p, size, frameOf(closed, yaw, pitch), closed, lit), shot(p, size, frameOf(open, yaw, pitch), open, lit),
   shot(p, size, frameOf(closed, 0, 0), closed, lit), shot(p, size, frameOf(open, 0, .18), open, lit),
   shot(p, size, frameOf(closed, -yaw - .5, pitch), closed, lit), shot(p, size, frameOf(open, .15, .95), open, lit),
   shot(p, size, frameOf(closed, Math.PI + .5, pitch), closed, lit), shot(p, size, frameOf(open, 1.35, .2), open, lit),
   shot(p, size, frameOf(closed, yaw, pitch, 1.25, near(['topper'])), closed, lit), shot(p, size, frameOf(open, .3, .25, 1.15, near(['loot'])), open, lit),
   shot(p, size, {yaw: .25, pitch: .15, span: 13, center: [p.keyhole[0], p.keyhole[1]]}, posed('unlock', 1.05), lit),
   enlarge(p.atlas, Math.max(1, Math.floor(size / Math.max(p.atlas.width, p.atlas.height))))
  ]
 } else if (sheet === 'key') {
  const k = p.held
  images = [
   shot({bones: k.bones, texture: k.texture}, size, {yaw: .5, pitch: .3, ...fit(vertices(k.bones), .5, .3, 1, 1.2)}, undefined, {quality: 2, ground: false}),
   shot({bones: k.bones, texture: k.texture}, size, {yaw: 0, pitch: 0, ...fit(vertices(k.bones), 0, 0, 1, 1.2)}, undefined, {quality: 2, ground: false}),
   heldShot(p, size, 'third', {quality: 2}), heldShot(p, size, 'first', {quality: 2}), enlarge(keyIcon(p), Math.floor(size / 16)),
   enlarge(k.atlas, Math.max(1, Math.floor(size / Math.max(k.atlas.width, k.atlas.height)))),
   shot(p, size, {yaw, pitch, span: 26, center: [p.keyhole[0] + 1, p.keyhole[1] + 3]}, posed('unlock', .3), {quality: 2}), shot(p, size, {yaw, pitch, span: 26, center: [p.keyhole[0] + 1, p.keyhole[1] + 3]}, posed('opened', 0), {quality: 2})
  ]
 } else {
  const names = sheet === 'clips' ? clipNames : [sheet], frames = +(count ?? (sheet === 'clips' ? 8 : 12)), small = +option('size', sheet === 'clips' ? 230 : 300)
  const points = clipNames.flatMap(name => Array.from({length: 9}, (_, i) => vertices(p.bones, posed(name, lengths[name] * i / 8)))).flat()
  const frame = {yaw, pitch, ...fit(points, yaw, pitch, 1, 1.04)}
  columns = sheet === 'clips' ? frames : 6
  images = names.flatMap(name => Array.from({length: frames}, (_, i) => {
   const t = lengths[name] * i / (name === 'idle' || name === 'opened' ? frames : frames - 1), at = Math.round(t * 20) / 20
   return shot(p, small, frame, posed(name, at), {glow: false, list: sprites(p.bones, p.clips[name], at, time => poseAt(p.bones, p.clips[name], time))})
  }))
 }
 const file = option('out', '/tmp/' + id + '-' + sheet + '.png')
 fs.writeFileSync(file, PNG.sync.write(tile(images, columns), {deflateLevel: 3}))
 for (const line of p.swollen) console.log('swollen', line)
 console.log(file, p.bones.flatMap(b => b.cubes).length + ' cubes', p.bones.length + ' bones', 'atlas ' + p.atlas.width + 'x' + p.atlas.height)
}
