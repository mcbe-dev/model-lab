import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

// Race karts built in the caravan machine style: a dark stove body, orange
// enamel with brass rivets, striped vanes and one aurora porthole lamp. Every
// kart keeps an open seat for the rider. Its booster, finish flag and item
// tray hide inside the body until a clip brings them out.
export const kartSpecs = {}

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
 kartSpecs[id] = spec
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
 // A low sled-nosed racer with a striped spoiler and a wind cup on the wing.
 kart(creature, {
  id: 'sled_racer', health: 30, collision: {width: 1.4, height: 1.1},
  story: 'The caravan\'s fastest kart wears a ski tip for a nose and a striped wing on its tail. Its stove engine sits right behind the seat, and a booster waits behind the louvred hatch for the last straight.',
  bodyPivot: [0, 3, 0], seat: [0, 6.5, 4], steering: [0, 11, -5.5], center: 7,
  wheels: {front: {z: -9, x: 10, d: 8, w: 3}, rear: {z: 9, x: 10, d: 8, w: 3}},
  boost: {by: 8, bz: 11}, hatch: {y: 11, z: 16.5, w: 7, h: 5},
  exhaust: [0, 18.5, 10], exhaustTravel: [0, 9, 5],
  flag: {at: [-2.5, 9, 7.5], pole: 6, rise: 11, side: 1, w: 6, h: 4},
  tray: {hinge: [0, 7.5, -9.5], lid: [0, 7, -12.5], lidSize: [10, 1, 6], paint: 'snow', at: [0, 5, -12.5], size: 4, rise: 3, toss: [0, 7, -9]},
  trim: {at: [0, 19.5, 14.5], axis: 'yaw', build(box) {
   box('vane', 0, 19.5, 14.5, 7, 1, 2)
   box('livery', 0, 19.5, 14.5, 2, 1, 7)
  }}
 }, box => {
  box('stove', 0, 3.5, 0, 12, 2, 26)
  box('livery', 0, 5, -12.5, 12, 3, 7)
  box('chevron', 0, 3.5, -17, 14, 2, 2)
  box('porthole', 0, 6, -16, 7, 5, 2)
  for (const s of sides) {
   box('livery', s * 4.5, 8, -8, 2, 4, 3)
   box('livery', s * 6, 6, 2, 3, 5, 12)
   box('vane', s * 6, 8.75, 2, 3, 1, 10)
   box('iron', s * 5, 15, 14, 1, 4, 1)
  }
  box('livery', 0, 10.5, -8, 11, 1, 3)
  box('seat', 0, 5.5, 4, 8, 2, 5)
  box('seat', 0, 9.5, 7.5, 8, 8, 2)
  box('stove', 0, 8.5, 12, 12, 9, 7)
  box('gloom', 0, 8.5, 15.25, 6, 4, 1)
  box('snow', 0, 13.5, 12, 13, 1, 8)
  box('iron', 0, 15.5, 10, 2, 3, 2)
  box('brass', 0, 17.5, 10, 3, 1, 3)
  box('vane', 0, 17.5, 14.5, 16, 1, 4)
  box('iron', 0, 18.5, 14.5, 1, 1, 1)
 })

 // A hot rod with a stove engine up front, a chimney and huge rear wheels.
 kart(creature, {
  id: 'kettle_rod', health: 34, collision: {width: 1.6, height: 1.3}, yaw: .7,
  story: 'A hot rod built around the camp kettle. The stove engine up front breathes through a chimney with a turning wind cowl, the rear wheels are taller than the seat, and the tail hides a brass booster.',
  bodyPivot: [0, 4, 0], seat: [0, 7, 5.5], steering: [0, 11.5, -3], center: 8,
  wheels: {front: {z: -11, x: 9, d: 7, w: 3}, rear: {z: 9, x: 10.5, d: 11, w: 4}},
  boost: {by: 8.5, bz: 12.5}, hatch: {y: 11.5, z: 18, w: 7, h: 5},
  exhaust: [0, 22, -11], exhaustTravel: [0, 9, 6],
  flag: {at: [-2.5, 10, 9], pole: 6, rise: 11, side: 1, w: 6, h: 4},
  tray: {hinge: [0, 7, -17], lid: [0, 6.5, -19.5], lidSize: [10, 1, 5], paint: 'snow', at: [0, 4, -19.5], size: 4, rise: 3, toss: [0, 7, -8]},
  trim: {at: [0, 20, -11], axis: 'yaw', build(box) {
   box('brass', 0, 20, -11, 4, 1, 4)
   box('vane', 0, 20.5, -9, 2, 2, 2)
   box('vane', 0, 20.5, -13, 2, 2, 2)
  }}
 }, box => {
  for (const s of sides) box('iron', s * 4, 4, -1, 2, 2, 28)
  box('stove', 0, 8, -11, 10, 7, 9)
  box('porthole', 0, 8, -16, 8, 6, 2)
  box('livery', 0, 12, -11, 11, 1, 9)
  for (const s of sides) {
   box('louvre', s * 5.5, 8, -11, 1, 5, 7)
   box('livery', s * 5.5, 7.5, 3, 2, 5, 10)
   box('brass', s * 6.75, 9.5, 3, 1, 1, 8)
  }
  box('iron', 0, 15, -11, 3, 6, 3)
  box('brass', 0, 18.5, -11, 4, 1, 4)
  box('plank', 0, 4.5, 3, 9, 1, 10)
  box('seat', 0, 6, 5.5, 8, 2, 5)
  box('seat', 0, 10, 9, 8, 8, 2)
  box('stove', 0, 9, 13.5, 12, 9, 7)
  box('gloom', 0, 9, 16.75, 6, 4, 1)
  box('livery', 0, 14, 13.5, 13, 1, 8)
  box('brass', 0, 15.5, 13.5, 6, 2, 5)
  box('brass', 0, 17, 13.5, 2, 1, 2)
  box('livery', 0, 4.5, -19.5, 10, 3, 5)
 })

 // A dune buggy with a tall roll cage, knobbly tires and a turning beacon.
 kart(creature, {
  id: 'lantern_buggy', health: 36, collision: {width: 1.7, height: 2.1}, yaw: .64,
  story: 'The scout buggy rolls ahead over the drifts on knobbly tires. A turning aurora beacon rides on top of its roll cage, and a booster sleeps in the cargo crate behind the seat.',
  bodyPivot: [0, 4, 0], seat: [0, 8, 3], steering: [0, 12.5, -4], center: 9,
  wheels: {front: {z: -9.5, x: 11, d: 9, w: 4}, rear: {z: 9.5, x: 11, d: 9, w: 4}},
  boost: {by: 9.5, bz: 11}, hatch: {y: 13, z: 16.5, w: 7, h: 5},
  exhaust: [4, 18.5, 13], exhaustTravel: [0, 9, 4],
  flag: {at: [-2.5, 11, 6.5], pole: 6, rise: 13, side: 1, w: 6, h: 4},
  tray: {hinge: [0, 10, -7.5], lid: [0, 9.5, -10], lidSize: [10, 1, 5], paint: 'snow', at: [0, 7, -10], size: 4, rise: 3, toss: [0, 7, -9]},
  trim: {at: [0, 32, 2.5], axis: 'yaw', build(box) {
   box('aurora', 0, 33.5, 2.5, 2, 3, 2)
   box('iron', 0, 33.5, 4, 4, 3, 1)
   box('brass', 0, 35.5, 2.5, 4, 1, 4)
  }}
 }, (box) => {
  box('stove', 0, 5, 0, 14, 2, 24)
  box('steel', 0, 5, -13, 12, 2, 2)
  box('livery', 0, 7.5, -10, 12, 3, 6)
  box('chevron', 0, 7.5, -13.5, 12, 3, 1)
  for (const s of sides) {
   box('lamp', s * 4, 7.5, -14.5, 3, 2, 1)
   box('iron', s * 6.5, 7, 1, 1, 2, 14)
   box('iron', s * 6, 19, 8, 1, 22, 1)
   box('iron', s * 6, 19, -4, 1, 22, 1)
   box('iron', s * 6, 30.5, 2, 1, 1, 13)
  }
  box('iron', 0, 30.5, 8, 13, 1, 1)
  box('iron', 0, 30.5, -4, 13, 1, 1)
  box('brass', 0, 31.5, 2.5, 4, 1, 4)
  box('iron', 0, 31, 2.5, 1, 1, 13)
  box('seat', 0, 7, 3, 8, 2, 5)
  box('seat', 0, 11, 6.5, 8, 8, 2)
  box('crate', 0, 10, 12, 12, 9, 7)
  box('gloom', 0, 10.5, 15.25, 6, 4, 1)
  box('snow', 0, 15, 12, 13, 1, 8)
  box('iron', 4, 16.5, 13, 2, 2, 2)
  box('brass', 4, 17.5, 13, 3, 1, 3)
 })

 // A snow motorbike: a stove tank, a porthole headlight and a tail cowl.
 kart(creature, {
  id: 'aurora_moto', bike: true, health: 26, collision: {width: .8, height: 1.3}, yaw: .9, pitch: .2,
  story: 'A narrow snow motorbike for the courier run. Its stove tank carries an aurora porthole for a headlight, and the striped tail cowl folds open for a booster when the trail runs straight.',
  bodyPivot: [0, 8, 0], seat: [0, 13.5, 4], center: 9,
  wheels: {front: {z: -11, d: 10, w: 3}, rear: {z: 10, d: 10, w: 3}},
  fork: {pivot: [0, 14, -10], build(box) {
   for (const s of sides) {
    box('iron', s * 2, 9.5, -11, 1, 9, 1)
    box('seat', s * 6, 16, -9.5, 2, 1, 1)
   }
   box('brass', 0, 14.5, -10.5, 5, 1, 3)
   box('iron', 0, 16, -9.5, 10, 1, 1)
   box('porthole', 0, 13, -12.5, 5, 4, 2)
   box('livery', 0, 10.5, -11, 3, 1, 7)
   box('aurora', 0, 16, -11.5, 4, 2, 1)
  }},
  boost: {by: 12.5, bz: 11.5, small: true}, hatch: {y: 15, z: 17, w: 6, h: 5},
  exhaust: [-3.75, 7.25, 13.25], exhaustTravel: [0, 7, 6],
  flag: {at: [-2.5, 13, 11], pole: 6, rise: 11, side: 1, w: 4, h: 3},
  tray: {hinge: [0, 16, -.5], lid: [0, 15.5, -4], lidSize: [6, 1, 7], paint: 'livery', at: [0, 12, -4], size: 3, rise: 2.5, toss: [0, 6, -8]},
  trim: {at: [3, 21.5, 15], axis: 'roll', build(box) {
   box('vane', 3, 21.5, 15, 5, 1, 1)
   box('vane', 3, 21.5, 15, 1, 5, 1)
  }}
 }, (box, beam) => {
  beam('iron', [0, 13, -9], [0, 9, 8], 2, 2)
  box('stove', 0, 12.5, -4, 6, 5, 8)
  for (const s of sides) box('chevron', s * 3.5, 12.5, -4, 1, 3, 6)
  box('stove', 0, 8, 1, 6, 5, 6)
  for (const s of sides) {
   box('louvre', s * 3.5, 8, 1, 1, 4, 5)
   box('brass', s * 3.5, 7, -2.5, 2, 1, 2)
   box('iron', s * 3, 6, 6.5, 1, 1, 8)
  }
  box('seat', 0, 12.5, 4.5, 6, 2, 9)
  box('livery', 0, 13, 12.5, 8, 6, 7)
  box('vane', 0, 16.5, 12.5, 6, 1, 6)
  box('gloom', 0, 12.5, 15.75, 5, 4, 1)
  box('iron', 3, 18, 15, 1, 2, 1)
  box('brass', -3.5, 7, 8.5, 2, 2, 8)
 })
}
