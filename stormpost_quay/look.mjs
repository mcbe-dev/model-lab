// Contact sheets and a motion review of one creature, straight from its source in a few seconds.
//   node look.mjs thunder_ram               stills from eight sides, the inventory size and the atlas
//   node look.mjs thunder_ram walk charge   eight frames of each clip from the front quarter and the side
//   node look.mjs thunder_ram --check       parts that cut into each other, open joints, sliding feet and more
// Options: --out=/tmp/look --size=240 --zoom=1 --view=hero,side --frames=8 --from=0 --to=1 --at=0,-10,-20
import fs from 'node:fs'
import {PNG} from 'pngjs'
import {separateFaces} from '../_build/depth.mjs'
import {products} from './models.mjs'
import {paint, emissive} from './paint.mjs'
import {animate, travel, motions} from './motion.mjs'
import {poseAt, vertices} from './rig.mjs'
import {stage, fit} from './stage.mjs'
import {review, inspect} from './review.mjs'

const {PI, max, min, floor, ceil, round} = Math
export function load(id) {
 const p = products.find(p => p.id === id)
 if (!p) throw Error('No member named ' + id)
 // Faces that share a plane stop the full build. Name them here and draw the rest.
 try { separateFaces(id, p.bones, {block: !p.mob}) } catch ({message}) { console.log('! ' + message.slice(0, 900)) }
 const texture = paint(p)
 const clips = p.mob ? Object.fromEntries(Object.entries(animate(id)).map(([name, clip]) => [name.split('.').at(-1), clip])) : {}
 return {...p, atlas: texture, texture: p.mob ? emissive(texture) : texture, clips, travel: p.mob && travel(id), list: motions[id]?.clips ?? []}
}
const views = {other: [-.62, .3], front: [0, .03], side: [PI / 2, .03], back: [PI, .03], rear: [PI - .62, .3], top: [0, PI / 2], bottom: [0, -PI / 2], left: [-PI / 2, .03]}

// A floor of planks, one every 8 units. It travels under a walk at the speed of the planted feet.
function planks(reach, drift) {
 const image = new PNG({width: 512, height: 32})
 for (let y = 0; y < 32; y++) for (let x = 0; x < 512; x++) image.data.writeUInt32BE(y < 16 ? 0x7f8fa8ff : 0x92a2baff, 4 * (y * 512 + x))
 const cubes = []
 for (let k = floor(-reach / 8); k < reach / 8; k++) cubes.push({origin: [-reach * .7, -1, 8 * k + (drift % 16 + 16) % 16], size: [min(200, round(reach * 1.4)), 1, 8], uv: [0, k & 1 ? 16 : 0]})
 return {bones: [{name: 'floor', pivot: [0, 0, 0], cubes}], texture: image}
}
export function draw(p, pose, frame, {size = 240, drift = 0, ground = true} = {}) {
 const view = stage(size, size, frame, {flat: true})
 if (ground && frame.pitch > -.5 && frame.pitch < 1.4) view.place(planks(frame.reach ?? 40, drift), undefined, {shade: .92})
 view.place(p, pose)
 return view.finish()
}
function framed(points, [yaw, pitch], zoom, at) {
 const frame = {yaw, pitch, ...fit(points, yaw, pitch, 1, 1.12)}
 const reach = max(...points.map(v => Math.hypot(v[0], v[2]))) + 6
 if (at) frame.center = fit([at], yaw, pitch).center
 return {...frame, span: frame.span / zoom, reach}
}
export function grid(images, columns, gap = 3) {
 const w = images[0].width, h = images[0].height
 const sheet = new PNG({width: columns * (w + gap) - gap, height: ceil(images.length / columns) * (h + gap) - gap})
 for (let i = 0; i < sheet.data.length; i += 4) sheet.data.writeUInt32BE(0x20242cff, i)
 images.forEach((image, i) => PNG.bitblt(image, sheet, 0, 0, w, h, i % columns * (w + gap), floor(i / columns) * (h + gap)))
 return sheet
}
function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (floor(y / n) * source.width + floor(x / n)))
  image.data.writeUInt32BE(value & 255 ? value : 0x5a6478ff, 4 * (y * image.width + x))
 }
 return image
}

if (process.argv[1] === import.meta.filename) {
 const words = process.argv.slice(2).filter(a => !a.startsWith('--'))
 const flags = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')))
 const [id, ...clips] = words, p = load(id), out = (flags.out ?? '/tmp/look') + '/' + id + '-'
 fs.mkdirSync(flags.out ?? '/tmp/look', {recursive: true})
 const save = (name, image) => {
  fs.writeFileSync(out + name + '.png', PNG.sync.write(image))
  console.log(out + name + '.png', image.width + 'x' + image.height)
 }
 const zoom = Number(flags.zoom ?? 1), size = Number(flags.size ?? (clips.length ? 240 : 420)), at = flags.at?.split(',').map(Number)
 const angle = name => name === 'hero' ? [p.yaw, p.pitch] : views[name] ?? name.split('/').map(Number)
 const result = p.mob && ('check' in flags || clips.length) ? review(p) : undefined
 if ('check' in flags) {
  const problems = [...inspect(p), ...(result?.problems ?? [])]
  for (const line of result?.notes ?? []) console.log('  ' + line)
  for (const line of problems) console.log('! ' + line)
  console.log(id, problems.length ? problems.length + ' to look at' : 'clean')
 } else if (!clips.length) {
  const rest = p.mob ? poseAt(p.bones, p.clips.idle, 0) : undefined, points = vertices(p.bones, rest)
  const names = (flags.view ?? 'hero,other,front,side,back,rear,top,bottom').split(',')
  save('stills', grid(names.map(name => draw(p, rest, framed(points, angle(name), zoom, at), {size})), min(4, names.length)))
  if (!flags.view) {
   save('small', enlarge(draw(p, rest, framed(points, angle('hero'), 1), {size: 64, ground: false}), 4))
   save('texture', enlarge(p.atlas, max(1, floor(1024 / p.atlas.width))))
  }
  console.log(p.bones.length, 'bones', p.bones.flatMap(b => b.cubes).length, 'boxes, atlas', p.atlas.width + 'x' + p.atlas.height)
 }
 for (const key of clips) {
  const clip = p.clips[key]
  if (!clip) throw Error('No clip ' + key + ', only ' + Object.keys(p.clips))
  const length = clip.animation_length, from = Number(flags.from ?? 0), to = Number(flags.to ?? length), count = Number(flags.frames ?? 8)
  const times = Array.from({length: count}, (_, i) => +(from + (to - from) * i / (clip.loop === true && !flags.to ? count : count - 1)).toFixed(3))
  const points = Array.from({length: 13}, (_, i) => vertices(p.bones, poseAt(p.bones, clip, length * i / 12))).flat()
  const speed = key === p.travel ? result.speed ?? 0 : 0
  const images = (flags.view ?? 'hero,side').split(',').flatMap(name => {
   const frame = framed(points, angle(name), zoom, at)
   return times.map(t => draw(p, poseAt(p.bones, clip, t), frame, {size, drift: speed * t}))
  })
  save(key, grid(images, count))
  console.log(key, length + ' s, frames at', times.join(' ') + (speed ? ', feet hold the floor at ' + (speed / 16).toFixed(2) + ' blocks/s' : ''))
 }
}
