// Court kart racers: porcelain machines with an open driver's seat. Every kart shares one rig so
// the driving layers (wheels, steer, lean, drift, sparks) and the race actions run on all of them.
//   heart            root on the floor; carries the axle housings that hide drift smoke and sparks
//   body             sprung shell on the axles; seat, deck, cowl and every hidden device
//   wheel_*/tire_*   steering knuckle (front) and rolling tyre
//   booster          exhaust unit hidden in the rear deck; pod_* are the nitro stage inside it
//   launcher/hatch   item launcher under a cowl lid; mast/pennant fold into the seat back
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

const tan = Math.tan(Math.PI / 8)
// Helpers that add child bones hand the following boxes back to the body.
let back = () => {}
function hoop(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x, y + radius * Math.cos(a), z + radius * Math.sin(a), w, h, d, {pitch: i * 45})
 }
}
function tyre(bone, box, name, x, r, z, width) {
 const s = Math.sign(x) || 1
 bone('wheel_' + name, x, r, z)
 bone('tire_' + name, x, r, z, 'wheel_' + name)
 hoop(box, 'tyre', x, r, z, r - 1, width, 2, Math.ceil(2 * (r - 1) * tan) + 1)
 box('cloison', x, r, z, width - 2 || 1, Math.round(2 * r - 3), Math.round(2 * r - 3))
 box('ivory', x, r, z, width - 1, Math.round(2 * r - 2), 1)
 box('ivory', x, r, z, width - 1, 1, Math.round(2 * r - 2))
 if (x) box('brass', x + s * (width / 2 + .5), r, z, 1, 3, 3)
}
// Smoke and spark bones start inside a housing so they stay hidden until a layer pushes them out.
function fx(bone, box, x, y, z, big = 2) {
 for (const s of x ? sides : [1]) {
  const at = s * x
  for (let i = 0; i < 3; i++) {
   bone('smoke_' + side(s) + '_' + i, at, y, z)
   const n = Math.max(1, big - (i > 1 ? 1 : 0))
   box('mist', at, y, z, n, n, n)
  }
  bone('spark_' + side(s) + '_0', at, y, z)
  box('pane', at, y, z, 1, 1, 1)
  bone('spark_' + side(s) + '_1', at, y, z)
  box('lamp', at, y, z, big - 1 || 1, big - 1 || 1, big)
 }
 back()
}
// The booster housing (w × 4 × 6) sits inside the deck; its nitro pods and flames sit inside it.
function booster(bone, box, y, z, w = 8) {
 const nozzle = Math.max(w / 2 - 2, 1.25)
 bone('booster', 0, y, z, 'body')
 box('cloison', 0, y, z, w, 4, 6)
 for (const s of sides) box('brass', s * nozzle, y, z + 2, 2, 2, 1)
 for (const s of sides) {
  bone('flame_' + side(s), s * nozzle, y, z + 1, 'booster')
  box('jet', s * nozzle, y, z + 1, 2, 2, 3)
 }
 for (const s of sides) {
  const x = s * (w / 2 - 1.5)
  bone('pod_' + side(s), x, y, z, 'booster')
  box('blade', x, y, z, 2, 2, 5)
  bone('jet_' + side(s), x, y, z + 1, 'pod_' + side(s))
  box('jet', x, y, z + 1, 1, 1, 3)
 }
 back()
}
function exhaust(bone, box, pipes) {
 for (const [x, y, z] of pipes) box('brass', x, y, z, 2, 2, 5)
 pipes.forEach(([x, y, z], i) => {
  bone('puff_' + i, x, y, z + 1.5, 'body')
  box('mist', x, y, z + 1.5, 1, 1, 1)
 })
 back()
}
function seatBack(bone, box, y, z, w = 8, h = 8) {
 box('cloison', 0, y + h / 2, z, w, h, 2)
 bone('mast', 0, y + 1, z, 'body')
 box('brass', 0, y + h / 2, z, 1, h - 2, 1)
 bone('pennant', 0, y + h - 2, z, 'mast')
 box('pane', Math.min(2, w / 2 - 2), y + h - 2.5, z, 3, 2, 1)
 back()
}
function launcher(bone, box, y, z, top) {
 bone('launcher', 0, y, z, 'body')
 box('brass', 0, y, z, 2, 2, 4)
 box('pearl', 0, top - .6, z - 1.5, 1, 1, 1)
 bone('hatch', 0, top, z - 2, 'body')
 box('cloison', 0, top + .5, z, 4, 1, 4)
 back()
}
function wheelRing(bone, box, y, z, column = 5, radius = 2) {
 bone('steering', 0, y, z, 'body')
 box('brass', 0, y - .4 * column, z - .3 * column, 1, 1, column, {pitch: -53})
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(i % 2 ? 'brass' : 'glaze', radius * Math.sin(a), y + radius * Math.cos(a), z, 2, 1, 1, {roll: -i * 45})
 }
 box('pearl', 0, y, z, 1, 1, 1)
 back()
}
function trim(bone, box, y, z, parent = 'body') {
 bone('trim', 0, y, z, parent)
 box('pearl', 0, y + 1, z, 2, 2, 2)
 box('blade', 0, y + 1, z, 6, 1, 1)
 box('blade', 0, y + 1, z, 1, 1, 6)
 back()
}

export function addKarts(creature) {
 {
  const {bone, box, use} = creature('lotus_roadster', {
   story: 'An open-wheel racer with the court lotus glazed on its nose. It waits at the terrace gate with its seat warm and its spinner turning, ready for anyone who wants a lap of the moon pool.',
   role: 'Kart', health: 40, collision: {width: 1.4, height: 1}, yaw: .7, pitch: .3,
   kart: {radius: 4, pivot: 'roadster', seat: [0, 7, 5]}
  })
  back = () => use('body')
  bone('heart', 0, 0, 0, null)
  box('brass', 0, 4, -11, 15, 2, 2)
  box('cloison', 0, 4, 13, 15, 3, 3)
  bone('body', 0, 4, 0)
  box('glaze', 0, 4, 0, 10, 2, 18)
  box('crest', 0, 7, -15, 8, 4, 6)
  box('window', 0, 7, -18.5, 6, 3, 1)
  box('brass', 0, 4.5, -18, 12, 1, 2)
  box('glaze', 0, 7, -9.5, 10, 4, 5)
  for (const s of sides) box('cloison', s * 6, 6, 1, 3, 4, 12)
  box('glaze', 0, 6, 5, 8, 2, 6)
  box('marble', 0, 8.5, 14, 12, 6, 8)
  box('blade', 0, 12, 14, 10, 1, 6)
  for (const s of sides) box('brass', s * 4, 14, 16, 1, 3, 1)
  box('blade', 0, 16, 16.5, 14, 1, 4)
  exhaust(bone, box, sides.map(s => [s * 5.5, 7, 18.5]))
  seatBack(bone, box, 6, 9)
  booster(bone, box, 8.5, 13.5)
  launcher(bone, box, 7, -9.5, 9)
  wheelRing(bone, box, 14, -5, 6)
  trim(bone, box, 9, -15)
  fx(bone, box, 5.5, 4, 13)
  for (const s of sides) for (const [name, z] of [['front', -11], ['rear', 13]]) tyre(bone, box, name + '_' + side(s), s * 9, 4, z, 3)
 }

 {
  const {bone, box, use} = creature('teacup_racer', {
   story: 'A racing teacup on a gilt saucer. The driver sits inside the cup, the saucer rim keeps the mud off the little wheels, and the lid knob on the tail spins whenever the kettle engine is warm.',
   role: 'Kart', health: 40, collision: {width: 1.3, height: 1}, yaw: .72, pitch: .32,
   kart: {radius: 3.5, pivot: 'teacup', seat: [0, 10, 5]}
  })
  back = () => use('body')
  bone('heart', 0, 0, 0, null)
  box('brass', 0, 3.5, -10, 13, 2, 2)
  box('cloison', 0, 3.5, 10, 13, 3, 3)
  bone('body', 0, 3.5, 0)
  box('glaze', 0, 5.5, -1, 12, 2, 16)
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4
   box(i % 2 ? 'brass' : 'cloison', 9 * Math.sin(a), 7.5, 1 + 10.5 * Math.cos(a), 8, 1, 4, {yaw: i * 45})
  }
  box('marble', 0, 7, 1, 14, 2, 18)
  for (let i = 0; i < 8; i++) {
   if (i % 4 === 0) continue
   const a = i * Math.PI / 4, low = i === 3 || i === 5
   box(i % 2 ? 'banded' : 'marble', 6.5 * Math.sin(a), low ? 9 : 11, 2 + 6.5 * Math.cos(a), 6, low ? 2 : 6, 2, {yaw: i * 45})
  }
  box('brass', -8.5, 11, 2, 1, 5, 1)
  box('brass', -8.5, 13, 2, 3, 1, 1)
  box('brass', -8.5, 9, 2, 3, 1, 1)
  box('glaze', 0, 9, 5, 7, 2, 5)
  box('window', 0, 8, -12, 6, 3, 1)
  box('marble', 0, 8, -9, 8, 3, 6)
  box('marble', 0, 10, 15, 11, 5, 8)
  box('step', 0, 13, 15, 9, 1, 7)
  exhaust(bone, box, sides.map(s => [s * 5.5, 9, 18.5]))
  seatBack(bone, box, 9, 8.5, 6, 6)
  booster(bone, box, 10, 15)
  launcher(bone, box, 8, -9, 9.5)
  wheelRing(bone, box, 17, -5, 8)
  trim(bone, box, 13.5, 15)
  fx(bone, box, 4.5, 3.5, 10)
  for (const s of sides) for (const [name, z] of [['front', -10], ['rear', 10]]) tyre(bone, box, name + '_' + side(s), s * 8, 3.5, z, 3)
 }

 {
  const {bone, box, use} = creature('lantern_hotrod', {
   story: 'A long-hooded hot rod with two lanterns for headlamps and a pagoda roof for a wing. Its exposed kiln engine breathes through cobalt louvres, and the big rear wheels throw sparks on every corner.',
   role: 'Kart', health: 45, collision: {width: 1.4, height: 1.1}, yaw: .7, pitch: .3,
   kart: {radius: 5, pivot: 'hotrod', seat: [0, 8, 5]}
  })
  back = () => use('body')
  bone('heart', 0, 0, 0, null)
  box('brass', 0, 4, -12, 13, 2, 2)
  box('cloison', 0, 5, 11, 15, 3, 3)
  bone('body', 0, 4, 0)
  box('glaze', 0, 5, -1, 10, 2, 18)
  box('marble', 0, 7.5, -12, 10, 5, 10)
  box('louver', 0, 11, -15.5, 6, 2, 3)
  box('window', 0, 7.5, -17.5, 8, 4, 1)
  box('brass', 0, 5, -17.5, 12, 1, 2)
  for (const s of sides) {
   box('brass', s * 4, 11, -16, 1, 3, 1)
   box('lamp', s * 4, 13.5, -16, 3, 3, 3)
   box('glaze', s * 4, 15.5, -16, 4, 1, 4)
  }
  for (const s of sides) box('blade', s * 6, 7, 2, 2, 4, 12)
  box('glaze', 0, 7, 5, 8, 2, 6)
  box('marble', 0, 10, 13, 12, 7, 8)
  for (const s of sides) box('brass', s * 4, 15, 15, 1, 3, 1)
  box('step', 0, 17.5, 15, 16, 2, 6)
  box('glaze', 0, 19, 15, 8, 1, 4)
  exhaust(bone, box, sides.map(s => [s * 5.5, 8, 17.5]))
  seatBack(bone, box, 8, 8.5, 8, 7)
  booster(bone, box, 10, 13)
  launcher(bone, box, 8, -12, 10)
  wheelRing(bone, box, 15.5, -5, 8)
  trim(bone, box, 19.5, 15)
  fx(bone, box, 5.5, 5, 11)
  for (const s of sides) {
   tyre(bone, box, 'front_' + side(s), s * 8, 4, -12, 3)
   tyre(bone, box, 'rear_' + side(s), s * 9.5, 5, 11, 4)
  }
 }

 {
  const {bone, box, use, bones} = creature('crescent_cycle', {
   story: 'A racing motorcycle with a crescent-moon windscreen. It leans on a gilt kickstand while it waits and folds the stand away the moment its rider pulls off.',
   role: 'Kart', health: 35, collision: {width: 1, height: 1.2}, yaw: .9, pitch: .26,
   kart: {radius: 5, pivot: 'cycle', bike: true, seat: [0, 13, 3]}
  })
  back = () => use('body')
  bone('heart', 0, 0, 0, null)
  for (const s of sides) box('cloison', s * 2.5, 5, 7, 2, 3, 8)
  box('brass', 0, 5, 11, 7, 1, 1)
  bone('body', 0, 5, 0)
  box('glaze', 0, 8, -2, 4, 4, 14)
  box('cloison', 0, 11, -4, 6, 4, 8)
  box('marble', 0, 11.5, -8, 6, 6, 3)
  box('window', 0, 12, -10, 4, 4, 1)
  for (const [i, [y, z, h, pitch]] of [[15.5, -7, 2, 15], [17.5, -6.2, 2, 30], [19, -5, 2, 50]].entries()) {
   box(i === 1 ? 'blade' : 'marble', 0, y, z, 5 - i, h, 1, {pitch})
  }
  box('glaze', 0, 12, 3, 4, 2, 8)
  box('marble', 0, 12.5, 10.5, 6, 5, 7)
  box('blade', 0, 15.5, 12, 4, 1, 5)
  exhaust(bone, box, [[-4, 8, 10]])
  seatBack(bone, box, 13, 7.5, 4, 4)
  booster(bone, box, 12.5, 10.5, 5)
  launcher(bone, box, 11, -4, 13)
  trim(bone, box, 16, 12)
  bone('stand', -4, 6, 1, 'body')
  box('brass', -4, 6, 3.5, 1, 1, 5)
  box('brass', -4, 6, 6.5, 2, 1, 2)
  fx(bone, box, 2.5, 5, 7, 1)
  bone('wheel_front', 0, 5, -16)
  for (const s of sides) box('brass', s * 2.5, 11, -16, 1, 12, 1, {pitch: 34, pivot: [s * 2.5, 5, -16]})
  box('brass', 0, 15.5, -9.3, 10, 1, 1)
  for (const s of sides) box('glaze', s * 5, 15.5, -9.3, 2, 1, 1)
  bone('tire_front', 0, 5, -16, 'wheel_front')
  hoop(box, 'tyre', 0, 5, -16, 4, 3, 2, 5)
  box('cloison', 0, 5, -16, 1, 7, 7)
  box('ivory', 0, 5, -16, 2, 8, 1)
  box('ivory', 0, 5, -16, 2, 1, 8)
  tyre(bone, box, 'rear', 0, 5, 11, 3)
  // The frame leans inside the heart, so a lean stays on the tyres' contact line while the heart yaws.
  bones.splice(1, 0, {name: 'frame', pivot: [0, 0, 0], cubes: bones[0].cubes.splice(0), parent: 'heart'})
  for (const b of bones.slice(2)) if (b.parent === 'heart') b.parent = 'frame'
 }
}
