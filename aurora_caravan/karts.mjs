import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {stable} from './karts/index.mjs'

// Race karts built in the caravan machine style: a dark stove body, orange
// enamel with brass rivets, striped vanes and one aurora porthole lamp. Every
// kart keeps an open seat for the rider. Its booster, finish flag and item
// tray hide inside the body until a clip brings them out.
export const kartSpecs = Object.fromEntries(Object.entries(stable).map(([id, {spec}]) => [id, {id, ...spec}]))

function wheel(bone, box, name, [x, y, z], {d, w, parent = 'lean', hub}) {
 bone(name, x, y, z, parent)
 const k = Math.ceil(d / 2), turned = Math.floor(d / Math.SQRT2)
 box('tire', x, y, z, w, d, k)
 box('tire', x, y, z, w, k, d)
 box('tire', x, y, z, w, turned, turned, {pitch: 45})
 for (const s of hub ? [hub] : sides) box('brass', x + s * (w / 2 + .5), y, z, 1, 3, 3)
}

// The two-stage booster. Stage one is a pipe with a brass nozzle; stage two is
// a sleeve inside it with twin pipes and folding fins. At rest it all sits
// inside the compartment named by the spec.
function booster(bone, box, {by, bz, small}) {
 const pipe = small ? 3 : 4, flame = small ? 2 : 3, px = small ? 2 : 3
 bone('booster', 0, by, bz, 'body')
 box('steel', 0, by, bz, pipe, pipe, 5)
 // The nozzle is an open frame so the stage-two sleeve can pass through it.
 for (const s of sides) {
  box('brass', 0, by + s * pipe / 2, bz + 2.5, pipe + 1, 1, 1)
  box('brass', s * pipe / 2, by, bz + 2.5, 1, pipe - 1, 1)
 }
 for (let i = 0; i < 3; i++) {
  bone('flame_' + i, 0, by, bz + 2.5, 'booster')
  box('flame', 0, by, bz + 1, flame, flame, 2)
 }
 bone('nitro', 0, by, bz, 'booster')
 box('steel', 0, by, bz, pipe - 1, pipe - 1, 5)
 for (const s of sides) box('steel', s * px, by, bz - .5, 2, 2, 5)
 for (const s of sides) {
  bone('fin_' + side(s), s * (px + 1), by + 1, bz - 1, 'nitro')
  box('vane', s * (px + 1), by + 1 + (small ? 1 : 1.5), bz - 1, 1, small ? 2 : 3, small ? 3 : 4)
 }
 for (let i = 0; i < 3; i++) {
  bone('blast_' + i, 0, by, bz + 2.5, 'nitro')
  box('nitro', 0, by, bz + 1, flame, flame, 2)
 }
}

function kart(creature, spec, body) {
 const {id, story, health, collision, yaw = .66, pitch = .24} = spec
 const {bone, box, beam} = creature(id, {story, role: 'Vehicle', kart: true, bike: !!spec.bike, seat: spec.seat, reelYaw: spec.reelYaw ?? 2.45, health, collision, yaw, pitch})
 bone('heart', 0, 0, 0, 'root')
 // The heart slides and spins the whole kart; the lean bone below it tips
 // a bike about its own long axis after any slide.
 bone('lean', 0, 0, 0, 'heart')
 bone('body', ...spec.bodyPivot, 'lean')
 body(box, beam)
 const {hatch, flag, tray, trim, exhaust} = spec
 if (!spec.bike) {
  const [x, y, z] = spec.steering
  bone('steering', x, y, z, 'body')
  box('brass', x, y, z, 2, 2, 1)
  for (const s of sides) {
   box('rim', x, y + s * 2.5, z, 6, 1, 1)
   box('rim', x + s * 2.5, y, z, 1, 4, 1)
  }
 }
 bone('hatch', 0, hatch.y, hatch.z, 'body')
 box('chevron', 0, hatch.y - hatch.h / 2, hatch.z, hatch.w, hatch.h, 1)
 booster(bone, box, spec.boost)
 for (let i = 0; i < 3; i++) {
  bone('puff_' + i, ...exhaust, 'body')
  box('steam', ...exhaust, 3 - i, 3 - i, 3 - i)
 }
 bone('flag_pole', ...flag.at, 'body')
 box('pole', flag.at[0], flag.at[1], flag.at[2], 1, flag.pole, 1)
 bone('flag', flag.at[0], flag.at[1] + flag.pole / 2 - .5, flag.at[2], 'flag_pole')
 box('checker', flag.at[0] + flag.side * (flag.w / 2 + .5), flag.at[1] + flag.pole / 2 - .5 - flag.h / 2, flag.at[2], flag.w, flag.h, 0)
 bone('lid', ...tray.hinge, 'body')
 box(tray.paint, ...tray.lid, ...tray.lidSize)
 bone('tray', ...tray.at, 'body')
 box('brass', ...tray.at, tray.size, 1, tray.size)
 bone('item', tray.at[0], tray.at[1] + 1, tray.at[2], 'tray')
 box('aurora', tray.at[0], tray.at[1] + 1, tray.at[2], 2, 2, 2)
 bone('trim', ...trim.at, 'body')
 trim.build(box)
 const {front, rear} = spec.wheels
 if (spec.bike) {
  bone('fork', ...spec.fork.pivot, 'lean')
  spec.fork.build(box)
  wheel(bone, box, 'wheel_front', [0, front.d / 2, front.z], {...front, parent: 'fork'})
  wheel(bone, box, 'wheel_rear', [0, rear.d / 2, rear.z], rear)
 } else for (const [name, w] of [['front', front], ['rear', rear]]) for (const s of sides) {
  wheel(bone, box, 'wheel_' + name + '_' + side(s), [s * w.x, w.d / 2, w.z], {...w, hub: s})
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
 for (const [id, {body}] of Object.entries(stable)) kart(creature, kartSpecs[id], body)
}
