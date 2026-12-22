// The rig and the parts every court racer shares, so the driving layers (wheels, steer, lean,
// drift, sparks) and the race actions in kart-motion.mjs run on all of them.
//   heart            root on the floor; carries the axle housings
//   body             sprung shell on the axles; seat, deck, cowl and every hidden device
//   wheel_*/tire_*   steering knuckle (front) and rolling tyre
//   booster          exhaust unit hidden in the rear deck; pod_* are the nitro stage inside it
//   launcher/hatch   item launcher under a cowl lid; mast/pennant fold into the seat back
import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'

const tan = Math.tan(Math.PI / 8)
export function kartParts({bone, box, use}) {
 // A part that adds a child bone hands the following boxes back to the body.
 const back = () => use('body')
 // A solid wheel: four crossed slabs for an octagonal tyre, four crossed spokes for an eight-petal
 // lotus rosette and a gilt hub. White petals stand proud of the cobalt ones, so every face keeps
 // its own plane and the turning rosette shows the wheel speed.
 function roller(x, y, z, r, width) {
  const span = Math.round(2 * r - 2.5), petal = Math.round(span * tan)
  for (let i = 0; i < 4; i++) box('tyre', x, y, z, width, 2 * r, Math.round(2 * r * tan), {pitch: i * 45})
  for (let i = 0; i < 4; i++) box(i % 2 ? 'glaze' : 'rim', x, y, z, width + 2 - i % 2, span, petal, {pitch: i * 45})
  box('brass', x, y, z, width + 3, petal, petal)
 }
 function tyre(name, x, r, z, width) {
  bone('wheel_' + name, x, r, z)
  bone('tire_' + name, x, r, z, 'wheel_' + name)
  roller(x, r, z, r, width)
 }
 // The booster housing (w × 4 × 6) sits inside the deck; its nitro pods sit inside it and expose the particle outlets.
 function booster(y, z, w = 8) {
  const nozzle = Math.max(w / 2 - 2, 1.25)
  bone('booster', 0, y, z, 'body')
  box('cloison', 0, y, z, w, 4, 6)
  for (const s of sides) box('brass', s * nozzle, y, z + 2, 2, 2, 1)
  for (const s of sides) {
   const x = s * (w / 2 - 1.5)
   bone('pod_' + side(s), x, y, z, 'booster')
   box('blade', x, y, z, 2, 2, 5)
  }
  back()
 }
 function exhaust(pipes) {
  for (const [x, y, z] of pipes) box('brass', x, y, z, 2, 2, 5)
  pipes.forEach(([x, y, z], i) => bone('exhaust_mount_' + i, x, y + .6, z + 2.55, 'body'))
  back()
 }
 function seatBack(y, z, w = 8, h = 8) {
  box('cloison', 0, y + h / 2, z, w, h, 2)
  bone('mast', 0, y + 1, z, 'body')
  box('brass', 0, y + h / 2, z, 1, h - 2, 1)
  bone('pennant', 0, y + h - 2, z, 'mast')
  box('pane', Math.min(2, w / 2 - 2), y + h - 2.5, z, 3, 2, 1)
  back()
 }
 function launcher(y, z, top) {
  bone('launcher', 0, y, z, 'body')
  box('brass', 0, y, z, 2, 2, 4)
  box('pearl', 0, top - .6, z - 1.5, 1, 1, 1)
  bone('hatch', 0, top, z - 2, 'body')
  box('cloison', 0, top + .5, z, 4, 1, 4)
  back()
 }
 function wheelRing(y, z, column, {rim, cap, spoke}) {
  // The column is fixed; only the wheel and its spokes rotate around the shaft.
  box('brass', 0, y - .4 * column, z - .3 * column, 1, 1, column, {pitch: -53})
  bone('steering', 0, y, z, 'body')
  const radius = 2.55
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4
   // Neighboring grip faces sit on separate planes to prevent the depth pass filling the ring.
   box(i % 2 ? rim : cap, radius * Math.sin(a), y + radius * Math.cos(a), z + (i % 2 ? .34 : -.34), 2, 1, 1, {roll: -i * 45})
  }
  box(spoke, 0, y - .72, z - .74, 1, 3, 1)
  box(cap, 0, y, z + .33, 1, 1, 1)
  back()
 }
 function trim(y, z) {
  bone('trim', 0, y, z, 'body')
  box('pearl', 0, y + 1, z, 2, 2, 2)
  box('blade', 0, y + 1, z, 6, 1, 1)
  box('blade', 0, y + 1, z, 1, 1, 6)
  back()
 }
 return {back, roller, tyre, booster, exhaust, seatBack, launcher, wheelRing, trim}
}
