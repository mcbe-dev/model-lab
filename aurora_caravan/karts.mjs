import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {stable} from './karts/index.mjs'
import {wheel} from './machines/parts.mjs'

// Race karts built in the caravan machine style: a dark stove body, orange
// enamel with brass rivets, striped vanes and one aurora porthole lamp. Every
// kart keeps an open seat for the rider. Its booster, finish banner and item
// tray hide inside the body until a clip brings them out.
export const kartSpecs = Object.fromEntries(Object.entries(stable).map(([id, {spec}]) => [id, {id, ...spec}]))

// The two-stage booster. Stage one is a pipe with a flared brass nozzle and an
// aurora throat; stage two is a sleeve inside it with twin pipes and folding
// fins. At rest it all sits inside the compartment named by the spec.
function booster(bone, box, {by, bz, small}) {
 const pipe = small ? 3 : 4, px = small ? 2 : 3
 bone('booster', 0, by, bz, 'body')
 box('steel', 0, by, bz, pipe, pipe, 5)
 box('brass', 0, by, bz - 1, pipe + 1, pipe + 1, 1)
 // The nozzle is an open frame so the stage-two sleeve can pass through it.
 for (const s of sides) {
  box('brass', 0, by + s * pipe / 2, bz + 2.5, pipe + 1, 1, 2)
  box('brass', s * pipe / 2, by, bz + 2.5, 1, pipe - 1, 2)
 }
 for (let i = 0; i < 3; i++) {
  bone('flame_' + i, 0, by, bz + 2.5, 'booster')
  box('flame', 0, by, bz + 1, small ? 2 : 3, small ? 2 : 3, 2)
 }
 bone('nitro', 0, by, bz, 'booster')
 box('steel', 0, by, bz, pipe - 1, pipe - 1, 4)
 box('aurora', 0, by, bz + 2.25, pipe - 2, pipe - 2, 1)
 box('iron', 0, by, bz - 1.5, 2 * px + 1, 1, 1)
 // The twin pipes ride on a crossbar. The fins lie folded on the sleeve and
 // swing over to the outside.
 const fin = small ? 2 : 3
 for (const s of sides) {
  box('steel', s * px, by, bz - 1, 2, 2, 4)
  box('brass', s * px, by, bz + 1.5, 2, 2, 1)
 }
 for (const s of sides) {
  bone('fin_' + side(s), s * (fin - .5), by + pipe / 2 - .75, bz - .5, 'nitro')
  box('vane', s * fin / 2, by + pipe / 2 - .75, bz - .5, fin, 1, small ? 2 : 3)
 }
 for (let i = 0; i < 3; i++) {
  bone('blast_' + i, 0, by, bz + 2.5, 'nitro')
  box('nitro', 0, by, bz + 1, small ? 2 : 3, small ? 2 : 3, 2)
 }
}

// The finish banner: a two-stage mast with a checkered banner in two leaves.
// The outer leaf folds back over the inner one while it is stowed.
function mast(bone, box, {at: [x, y, z], pole, w, h, lean = 1}) {
 const top = y + pole / 2 - .5
 bone('mast_0', x, y, z, 'body')
 box('pole', x, y, z, 1, pole, 1)
 bone('mast_1', x + lean, y, z, 'mast_0')
 box('pole', x + lean, y, z, 1, pole, 1)
 bone('banner', x + lean, top, z, 'mast_1')
 box('checker', x + lean + lean * (w / 2 + .5), top - h / 2 + .5, z, w, h, 0)
 bone('banner_tip', x + lean + lean * (w + .5), top, z, 'banner')
 box('checker', x + lean + lean * (w / 2 + .5), top - h / 2 + .5, z + .3, w, h, 0)
}

function kart(creature, spec, {body, axles}) {
 const {id, story, health, collision, yaw = .66, pitch = .24} = spec
 const {bone, box, beam} = creature(id, {story, role: 'Vehicle', kart: true, bike: !!spec.bike, seat: spec.seat, reelYaw: spec.reelYaw ?? 2.45, health, collision, yaw, pitch})
 bone('heart', 0, 0, 0, 'root')
 // The heart slides and spins the whole kart; the lean bone below it tips
 // a bike about its own long axis after any slide.
 bone('lean', 0, 0, 0, 'heart')
 // Axles stay level with the wheels while the body rides on its springs.
 if (axles) {
  bone('axles', 0, 0, 0, 'lean')
  axles(box, beam)
 }
 bone('body', ...spec.bodyPivot, 'lean')
 body(box, beam)
 // Bones of its own: flaps, springs, bouncing cargo.
 spec.extra?.(bone, box, beam)
 const {hatch, tray, trim, exhaust} = spec
 if (!spec.bike) {
  const [x, y, z] = spec.steering
  bone('steering', x, y, z, 'body')
  if (spec.helm) spec.helm(box)
  else {
   box('brass', x, y, z, 2, 2, 1)
   for (const s of sides) {
    box('rim', x, y + s * 2.5, z, 6, 1, 1)
    box('rim', x + s * 2.5, y, z, 1, 4, 1)
   }
  }
 }
 // One plate hinged at the top, or the doors a kart builds for itself and
 // moves with `spec.doors`.
 if (hatch.build) hatch.build(bone, box)
 else {
  bone('hatch', 0, hatch.y, hatch.z, 'body')
  box(hatch.paint ?? 'chevron', 0, hatch.y - hatch.h / 2, hatch.z, hatch.w, hatch.h, 1)
 }
 booster(bone, box, spec.boost)
 for (let i = 0; i < 3; i++) {
  bone('puff_' + i, ...exhaust, 'body')
  box('steam', ...exhaust, 3 - i, 3 - i, 3 - i)
 }
 mast(bone, box, spec.mast)
 bone('lid', ...tray.hinge, 'body')
 if (tray.build) tray.build(box)
 else box(tray.paint, ...tray.lid, ...tray.lidSize)
 bone('tray', ...tray.at, 'body')
 box('brass', ...tray.at, tray.size, 1, tray.size)
 bone('item', tray.at[0], tray.at[1] + 1, tray.at[2], 'tray')
 box('aurora', tray.at[0], tray.at[1] + 1, tray.at[2], 2, 2, 2)
 bone('trim', ...trim.at, 'body')
 trim.build(box)
 const {front, rear} = spec.wheels
 if (spec.bike) {
  bone('fork', ...spec.fork.pivot, 'lean')
  spec.fork.build(box, beam)
  wheel(bone, box, 'wheel_front', [0, front.d / 2, front.z], {...front, parent: 'fork'})
  front.trim?.(box, [0, front.d / 2, front.z])
  wheel(bone, box, 'wheel_rear', [0, rear.d / 2, rear.z], {...rear, parent: 'lean'})
  rear.trim?.(box, [0, rear.d / 2, rear.z])
 } else for (const [name, w] of [['front', front], ['rear', rear]]) for (const s of sides) {
  const at = [s * w.x, w.d / 2, w.z]
  wheel(bone, box, 'wheel_' + name + '_' + side(s), at, {...w, parent: 'lean', hub: [s]})
  w.trim?.(box, at, s)
 }
 // Drift smoke and the three spark tiers wait inside the rear tires.
 const tireX = spec.bike ? [.5, -.5] : [rear.x, -rear.x]
 for (const s of sides) {
  const at = [s > 0 ? tireX[0] : tireX[1], rear.d / 2, rear.z]
  // Drift smoke and skid smoke are separate so the drift layer can play
  // over a skidding action without doubling the offsets.
  for (const kind of ['smoke', 'skid']) for (let n = 0; n < 3; n++) {
   bone(kind + '_' + side(s) + '_' + n, ...at, 'lean')
   box('steam', ...at, 2, 2, 2)
  }
  for (let tier = 1; tier <= 3; tier++) {
   bone('spark' + tier + '_' + side(s), ...at, 'lean')
   box('spark' + tier, at[0], at[1] + .5, at[2] - .5, 1, 1, 2)
   box('spark' + tier, at[0], at[1] - .5, at[2] + .5, 2, 1, 1)
  }
 }
}

export function addKarts(creature) {
 for (const [id, member] of Object.entries(stable)) kart(creature, kartSpecs[id], member)
}
