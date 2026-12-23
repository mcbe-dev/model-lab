// Reviews models and motion straight from the sources: parts that cut through each other, poses that jump
// between clips, treasure that shows through the shut chest, flat faces and swollen boxes.
//   node review.mjs [ids] [--strict]
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {assemble} from './look.mjs'
import {chest} from './kit.mjs'
import {lengths, clipNames} from './motion.mjs'
import {transforms, cubeSpace, poseAt, clock, dot, hidden, vertices, bounds} from './rig.mjs'
import {stage} from './stage.mjs'

const units = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
function solids(bones, pose) {
 const space = transforms(bones, pose), size = {}
 for (const b of bones) size[b.name] = (pose[b.name]?.scale ?? [1, 1, 1]).map((v, i) => v * (b.parent ? size[b.parent][i] : 1))
 return bones.filter(b => !hidden(b, bones, pose)).flatMap(({name, cubes}) => cubes.map((cube, index) => {
  const local = cubeSpace(cube), scale = Math.max(...size[name])
  return {id: name + '#' + index, bone: name, cube, center: space[name](local([0, 0, 0])), axes: units.map(axis => space[name](local(axis, true), true)), half: cube.size.map(v => v / 2 * scale)}
 }))
}
const radius = ({axes, half}, axis) => axes.reduce((sum, a, i) => sum + Math.abs(dot(a, axis)) * half[i], 0)
export function depth(a, b) {
 const gap = b.center.map((v, i) => v - a.center[i]), far = Math.hypot(...a.half) + Math.hypot(...b.half)
 if (dot(gap, gap) >= far * far) return 0
 let least = Infinity
 for (const raw of [...a.axes, ...b.axes, ...a.axes.flatMap(u => b.axes.map(v => cross(u, v)))]) {
  const length = Math.hypot(...raw)
  if (length < 1e-4) continue
  const axis = raw.map(v => v / length)
  least = Math.min(least, radius(a, axis) + radius(b, axis) - Math.abs(dot(gap, axis)))
  if (least <= 0) return 0
 }
 return least
}

export function review(p) {
 const issues = p.swollen.map(line => 'swollen ' + line), {bones} = p
 const above = name => { for (let b = bones.find(o => o.name === name); b; b = bones.find(o => o.name === b.parent)) if (['lid', 'topper', 'key', 'lock'].includes(b.name) || b.parent === 'loot' || b.name === 'body') return b.name }
 const group = Object.fromEntries(bones.map(b => [b.name, above(b.name) ?? b.name])), pieces = new Set(p.flights.map(f => f.name))
 const pose = (clip, t, life = t) => clock(p.spins, poseAt(bones, p.clips[clip], t), life)
 const rest = pose('idle', 0), still = new Map(), parts = solids(bones, rest)
 const pair = (a, b) => a.id < b.id ? a.id + ' ' + b.id : b.id + ' ' + a.id
 for (const [i, a] of parts.entries()) for (const b of parts.slice(i + 1)) if (a.bone !== b.bone) { const d = depth(a, b); if (d) still.set(pair(a, b), d) }

 // Overlap that grows past the rest pose. Loot may brush the hoard it lies in and other loot until it is out.
 const worst = new Map()
 for (const clip of clipNames) for (let i = 0; i <= lengths[clip] * 20; i++) {
  const t = i / 20, now = pose(clip, t), list = solids(bones, now), lid = -(now.lid.rotation[0])
  for (const [k, a] of list.entries()) for (const b of list.slice(k + 1)) {
   if (a.bone === b.bone) continue
   const inside = [a, b].filter(o => pieces.has(group[o.bone]))
   if (inside.length && (lid < 40 || clip === 'close' && t < .5 && inside.length === 2)) continue
   if (inside.length === 2 && group[a.bone] === group[b.bone]) continue
   const key = [group[a.bone], group[b.bone]].sort()
   if (key.includes('key') && (key.includes('lock') || key.includes('body') || a.bone === 'hasp' || b.bone === 'hasp')) continue
   if (key.includes('body') && inside.length && Math.min(...inside.map(o => o.center[1])) < 10) continue
   const growth = depth(a, b) - (still.get(pair(a, b)) ?? 0)
   if (growth < .7) continue
   const name = clip + ': ' + [a.bone, b.bone].sort().join(' x '), seen = worst.get(name)
   if (!seen || growth > seen.growth) worst.set(name, {growth, t, from: seen?.from ?? t, to: t})
   else seen.to = t
  }
 }
 for (const [name, {growth, t, from, to}] of worst) issues.push('overlap ' + name + ' ' + growth.toFixed(2) + ' units at ' + t.toFixed(2) + ' s (' + from.toFixed(2) + ' to ' + to.toFixed(2) + ')')

 // Poses on both sides of every transition.
 const turn = v => Math.abs(((v % 360) + 540) % 360 - 180)
 for (const [a, ta, b, tb] of [['unlock', lengths.unlock, 'open', 0], ['open', lengths.open, 'opened', 0], ['close', lengths.close, 'idle', 0], ['hit', lengths.hit, 'idle', 0], ['idle', lengths.idle, 'idle', 0], ['opened', lengths.opened, 'opened', 0]]) {
  const one = poseAt(bones, p.clips[a], ta), two = poseAt(bones, p.clips[b], tb)
  for (const {name} of bones) {
   if (name === 'key' && (b === 'idle')) continue
   const move = Math.max(...one[name].position.map((v, i) => Math.abs(v - two[name].position[i]))), spin = Math.max(...one[name].rotation.map((v, i) => turn(v - two[name].rotation[i]))), size = Math.max(...one[name].scale.map((v, i) => Math.abs(v - two[name].scale[i])))
   if (move > .35 || spin > 3 || size > .04) issues.push('seam ' + a + ' to ' + b + ': ' + name + ' jumps ' + move.toFixed(2) + ' units, ' + spin.toFixed(1) + ' degrees, scale ' + size.toFixed(2))
  }
 }
 // Sudden pops inside a clip.
 for (const clip of clipNames) for (const {name, cubes} of bones) {
  if (!cubes.length || name === 'key') continue
  let last
  for (let i = 0; i <= lengths[clip] * 20; i++) {
   const now = poseAt(bones, p.clips[clip], i / 20)[name]
   if (last) {
    const jump = Math.hypot(...now.position.map((v, k) => v - last.position[k])), spin = Math.max(...now.rotation.map((v, k) => turn(v - last.rotation[k])))
    if (jump > 6 || spin > 80) { issues.push('pop ' + clip + ' ' + name + ' at ' + (i / 20).toFixed(2) + ' s: ' + jump.toFixed(1) + ' units, ' + spin.toFixed(0) + ' degrees in one tick'); break }
   }
   last = now
  }
 }
 for (const clip of clipNames) {
  if (p.clips[clip].bones.body) issues.push(clip + ' moves the planted body')
  const angles = Object.values(p.clips[clip].bones.lid?.rotation ?? {}).map(v => -v[0])
  if (angles.some(v => v < -.01 || v > 112)) issues.push(clip + ' takes the lid outside 0 to 112 degrees')
 }

 // Draw the shut chest with and without its loot from eight sides.
 const loot = new Set(bones.filter(b => pieces.has(group[b.name])).map(b => b.name)), empty = bones.map(b => loot.has(b.name) ? {...b, cubes: []} : b)
 for (const [clip, t] of [['idle', 0], ['unlock', 1], ['hit', .45]]) for (const [yaw, pitch] of [[0, 0], [.55, .3], [Math.PI / 2, .1], [-Math.PI / 2, .1], [Math.PI, .2], [.8, 1.1], [-.7, .5], [.2, -.4]]) {
  const draw = list => { const view = stage(180, 180, {yaw, pitch, span: 34, center: [0, 11]}, {backdrop: false}); view.place({bones: list, texture: p.texture}, pose(clip, t)); return view.finish().data }
  const full = draw(bones), bare = draw(empty)
  let count = 0
  for (let i = 0; i < full.length; i += 4) if (full[i] !== bare[i] || full[i + 1] !== bare[i + 1] || full[i + 3] !== bare[i + 3]) count++
  if (count > 3) issues.push('loot shows through the shut chest in ' + clip + ' ' + t + ' from yaw ' + yaw.toFixed(2) + ', pitch ' + pitch + ' (' + count + ' pixels)')
 }

 const {low, high} = bounds(vertices(bones, rest))
 if (low[1] < -.3) issues.push('parts reach ' + low[1].toFixed(2) + ' below the ground')
 for (const [name, list, atlas] of [[p.id, bones, p.atlas], [p.key.id, p.held.bones, p.held.atlas]]) {
  const flat = new Set()
  for (const {name: bone, cubes} of list) for (const {uv: [u, v], size: [w, h, d], paint} of cubes) for (const [a, b, W, H, side] of [[d, 0, w, d, 'top'], [w + d, 0, w, d, 'bottom'], [0, d, d, h, 'left'], [d, d, w, h, 'front'], [w + d, d, d, h, 'right'], [w + 2 * d, d, w, h, 'back']]) {
   if (W * H < 16) continue
   const colors = new Set()
   for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) colors.add(atlas.data.readUInt32BE(((y + v + b) * atlas.width + x + u + a) * 4))
   if (colors.size === 1) flat.add('flat ' + side + ' face on ' + name + ' ' + bone + ' ' + (paint.base ?? paint) + ' ' + [w, h, d].join('x'))
  }
  issues.push(...flat)
 }
 const count = bones.flatMap(b => b.cubes).length
 return {issues, facts: count + ' boxes, ' + bones.length + ' bones, shut size ' + high.map((v, i) => +(v - low[i]).toFixed(1)).join(' x ')}
}

if (process.argv[1] === import.meta.filename) {
 const args = process.argv.slice(2), ids = args.filter(a => !a.startsWith('--'))
 let total = 0
 for (const id of ids.length ? ids : fs.readdirSync(import.meta.dirname + '/chests').filter(f => f !== 'index.mjs').map(f => f.replace('.mjs', '')).sort()) {
  const {issues, facts} = review(assemble(chest(id, await import('./chests/' + id + '.mjs'))))
  console.log((issues.length ? 'REVIEW ' : 'PASS ') + id + ': ' + facts)
  for (const line of issues) console.log('  ' + line)
  total += issues.length
 }
 if (args.includes('--strict')) assert.equal(total, 0, 'Fix the listed parts')
}
