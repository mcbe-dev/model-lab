import {rotate} from './rig.mjs'

export const sides = [-1, 1]
const radians = degrees => degrees * Math.PI / 180
const tidy = n => +n.toFixed(4) || 0
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]

function compose(outer, inner) {
 const [x, y, z] = axes.map(axis => rotate(rotate(axis, inner), outer))
 return [Math.atan2(y[2], z[2]), Math.asin(Math.max(-1, Math.min(1, -x[2]))), Math.atan2(x[1], x[0])]
}

export function product(list, id, options) {
 const title = id.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
 const bones = []
 list.push({id, title, bones, ...options})
 const frames = []
 let current, count = 0

 const place = point => frames.reduceRight((p, {at, turn}) => rotate(p, turn).map((v, i) => v + at[i]), point)

 function bone(name, x, y, z, parent = 'heart') {
  current = {name, pivot: place([x, y, z]).map(tidy), cubes: [], ...(parent ? {parent} : {})}
  bones.push(current)
 }
 function box(paint, x, y, z, w, h, d, {pitch = 0, yaw = 0, roll = 0} = {}) {
  const center = place([x, y, z])
  const turn = frames.reduceRight((inner, frame) => compose(frame.turn, inner), [pitch, yaw, roll].map(radians))
  const turned = turn.some(v => Math.abs(v) > 1e-6)
  const inflate = Math.min(w, h, d) ? +(.0015 * (count++ % 48)).toFixed(4) : 0
  const size = [w, h, d]
  current.cubes.push({
   paint, inflate, origin: center.map((v, i) => tidy(v - size[i] / 2)), size,
   ...(turned ? {
    rotation: turn.map((v, i) => tidy((i === 1 ? v : -v) * 180 / Math.PI)),
    pivot: center.map(tidy)
   } : {})
  })
 }
 function within(at, {pitch = 0, yaw = 0, roll = 0}, build) {
  frames.push({at, turn: [pitch, yaw, roll].map(radians)})
  build()
  frames.pop()
 }
 function chamfers(paint, W, H, c, d, vertical) {
  const inset = c / 2 + 1.06
  for (const s of sides) box(paint, s * (W - inset), vertical * (H - inset), 0, Math.round(c * 1.414) + 1, 3, d, {roll: -45 * s * vertical})
 }
 function hull({z, d, y, W, H, c, sag = H, split = 4, upper = 'red', side = upper, lower = 'pleat', pitch = 0}) {
  within([0, y, z], {pitch}, () => {
   if (upper) {
    const h = H - c + split
    box(side, 0, h / 2 - split, 0, 2 * W, h, d)
    box(upper, 0, H - c / 2 - 1, 0, 2 * (W - c), c + 2, d)
    chamfers(upper, W, H, c, d, 1)
   }
   if (lower) {
    const h = sag - c - split
    box(lower, 0, -split - h / 2, 0, 2 * W - 2, h, d)
    box(lower, 0, 1 + c / 2 - sag, 0, 2 * (W - c), c + 2, d)
    chamfers(lower, W - 1, sag, c, d, -1)
   }
  })
 }
 function hoop({z, d, y, W, H, c, sag = H, pitch = 0, drop = sag - c}, paint) {
  within([0, y, z], {pitch}, () => {
   for (const s of sides) box(paint, s * (W - 1), (H - c - drop) / 2, 0, 2, H - c + drop, d)
   box(paint, 0, H - 1, 0, 2 * (W - c), 2, d)
   chamfers(paint, W, H, c, d, 1)
   if (drop < sag - c) return
   box(paint, 0, 1 - sag, 0, 2 * (W - c), 2, d)
   chamfers(paint, W, sag, c, d, -1)
  })
 }
 function goggle(at, turn, n, rim) {
  within(at, turn, () => {
   box('leather', 0, 0, 1.5, n + rim, n + rim, 2)
   box('lens', 0, 0, 0, n, n, 2)
   for (const s of sides) {
    box('gold', 0, s * (n + rim - 1) / 2, -.4, n - rim + 2, rim, 3)
    box('gold', s * (n + rim - 1) / 2, 0, -.4, rim, n - rim + 2, 3)
    for (const e of sides) box('gold', s * (n / 2 - .3), e * (n / 2 - .3), -.4, Math.round(n * .42), rim, 3, {roll: -45 * s * e})
   }
  })
 }
 function bolt(paint, at, turn, n) {
  within(at, turn, () => {
   const w = Math.max(2, Math.round(n * .3)), h = Math.round(n * .5)
   box(paint, n * .12, n * .27, 0, w, h, 2, {roll: -24})
   box(paint, 0, 0, 0, Math.round(n * .56), w, 2, {roll: 16})
   box(paint, -n * .12, -n * .27, 0, w, h, 2, {roll: -24})
  })
 }
 return {bone, box, within, hull, hoop, goggle, bolt}
}
