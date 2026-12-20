import {product, sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

// Teahouse racing karts: kitchen machines built to be driven. Each one keeps the stove style of the
// kettle copter and roaster cart (one fire window, cast iron, brass rivets, red lacquer, bamboo) and adds
// an open seat for the rider. Every effect part rests sealed inside a housing: the booster and nitro unit
// behind the rear hatch, the item launcher under the bonnet, flames inside the nozzles, tire smoke and
// drift sparks inside the axle case, whistle steam inside the whistle. Only the tailpipe steam is visible
// at rest, because the base clips always animate it.
const facet = Math.SQRT2 - 1

// An octagonal wheel from four turned slabs, with a brass hub cap that shows the spin.
function wheel(bone, box, name, parent, x, y, z, across, width, s) {
 bone(name, x, y, z, parent)
 // One unit short of the full diameter: the slab corners and their face inflation stay above the floor at every angle.
 for (let i = 0; i < 4; i++) box('tire', x, y, z, width, across - 1, Math.round((across - 1) * facet), {pitch: i * 45})
 box('brassplate', x + s * (width / 2 + .5), y, z, 1, 3, 3)
 box('iron', x + s * (width / 2 + .5), y, z, 1, 1, Math.round(across * .7))
}

// The rear housing is hollow with a hinged hatch. Inside it rest the booster, the nitro core it carries,
// two folding fins and both flame sets. Box centers are given for the booster center (bx, by, bz).
function booster(bone, box, parent, {bx, by, bz, hinge, width = 7, opening = 10}) {
 bone('hatch', ...hinge, parent)
 box('grille', bx, hinge[1] - 3, hinge[2] - .5, opening, 6, 1)
 bone('booster', bx, by, bz, parent)
 box('iron', bx, by, bz, width, 5, 5)
 for (let i = 0; i < 3; i++) {
  bone('flame_' + i, bx, by, bz, 'booster')
  box('flame', bx, by, bz, 3 - (i > 1 ? 2 : 0), 3 - (i > 1 ? 2 : 0), 3)
 }
 // The nozzle rides on the nitro core, so the second stage carries it out of the booster body.
 bone('nitro', bx, by, bz, 'booster')
 box('brassplate', bx, by, bz, width - 2, 3, 4)
 box('nozzle', bx, by, bz + 3, width - 2, 5, 1)
 for (const s of sides) {
  bone('fin_' + side(s), bx + s * (width / 2 - 1.5), by, bz, 'nitro')
  box('enamel', bx + s * (width / 2 - 1.5), by, bz, 1, 3, 4)
 }
 for (let i = 3; i < 6; i++) {
  bone('flame_' + i, bx, by, bz, 'nitro')
  box('nitroflame', bx, by, bz, 3 - (i > 4 ? 2 : 0), 3 - (i > 4 ? 2 : 0), 3)
 }
}
// The item launcher: a brass mortar tube under a bonnet hinged at its front edge.
function launcher(bone, box, parent, {x, y, z, hinge, lid, width = 12, length = 8, tube = 5}) {
 bone('bonnet', ...hinge, parent)
 box(lid, x, hinge[1] + .5, hinge[2] + length / 2, width, 1, length)
 box('brassplate', x, hinge[1] + 1.5, hinge[2] + length / 2, 2, 1, 2)
 bone('launcher', x, y - 2, z, parent)
 box('brassplate', x, y, z, 3, tube, 3)
 box('iron', x, y + tube / 2 - .5, z, 1, 1, 1)
}
// The axle case holds the tire smoke and both spark stages.
function axleCase(bone, box, parent, [x, y, z], [w, h, d]) {
 bone('axle_case', x, y, z, parent)
 box('iron', x, y, z, w, h, d)
 for (let i = 0; i < 4; i++) {
  bone('smoke_' + i, x, y, z, parent)
  box('smoke', x, y, z, 2, 2, 2)
 }
 for (let i = 0; i < 8; i++) {
  bone('spark_' + i, x, y, z, parent)
  box(i < 4 ? 'sparkmint' : 'sparkgold', x, y, z, 1, 1, 1)
 }
}
// Tailpipe steam for the base clips, whistle steam for the actions.
function exhaust(bone, box, parent, pipe, whistle) {
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, ...pipe, parent)
  box('steam', ...pipe, 3 - (i > 1 ? 1 : 0), 3 - (i > 1 ? 1 : 0), 3 - (i > 1 ? 1 : 0))
 }
 bone('whistle', ...whistle, parent)
 box('brassplate', ...whistle, 3, 3, 3)
 box('iron', whistle[0], whistle[1] + 2, whistle[2], 1, 1, 1)
 for (let i = 3; i < 6; i++) {
  bone('steam_' + i, ...whistle, parent)
  box('steam', ...whistle, 2, 2, 2)
 }
}

// Shared car frame: floor pan, hollow nose and rear housings, cockpit with seat and steering wheel.
// Front at negative Z. The body bone carries everything sprung; wheels and axles hang from the heart.
function car(bone, box, look) {
 const {front, rear, nose = 15, tail = 16, track = 10, deck = 7.5} = look
 bone('heart', 0, 0, 0, null)
 box('iron', 0, front.r, -front.z, 2 * track - 6, 2, 2)
 box('iron', 0, rear.r, rear.z, 2 * track - 6, 2, 2)
 bone('body', 0, 7, 0)
 box(look.pan, 0, deck, 0, 12, 2, nose + tail)
 // Nose housing: fire window in front, two side walls, the dash behind, the bonnet on top.
 box('kartface', 0, 11, -nose + 1, 12, 6, 2)
 for (const s of sides) box(look.shell, s * 5.5, 11, -nose / 2 - 3, 1, 6, nose - 8)
 box('iron', 0, 11, -7.5, 10, 6, 1)
 box('rod', 0, 12.5, -5.5, 1, 1, 3)
 // Cockpit: an open seat with a backrest and side rails, room for the rider's legs under the dash.
 box('cushion', 0, deck + 1.5, 3, 8, 2, 6)
 box('cushion', 0, deck + 5.5, 6, 8, 6, 2)
 for (const s of sides) box(look.rail, s * 7, deck + 2, 0, 2, 5, 8)
 // Rear housing: front wall behind the seat, two side walls and a roof; the hatch closes the back.
 box('iron', 0, 11.5, 7.5, 10, 7, 1)
 for (const s of sides) box(look.shell, s * 5.5, 11.5, 12, 1, 7, 10)
 box(look.roof, 0, 15, 12, 12, 1, 10)
 booster(bone, box, 'body', {bx: 0, by: 11, bz: 11.5, hinge: [0, 14.5, 17]})
 bone('helm', 0, 13, -3.5, 'body')
 box('brassplate', 0, 15.5, -3.5, 6, 1, 1)
 box('brassplate', 0, 10.5, -3.5, 6, 1, 1)
 for (const s of sides) box('iron', s * 2.5, 13, -3.5, 1, 4, 1)
 box('enamel', 0, 13, -3.5, 2, 2, 1)
 launcher(bone, box, 'body', {x: 0, y: 11, z: -10.5, hinge: [0, 14, -nose], lid: look.bonnet, length: nose - 7})
 exhaust(bone, box, 'body', look.pipe, look.whistle)
 axleCase(bone, box, 'heart', [0, Math.min(rear.r - 1, 4.5), rear.z], [6, 4, 5])
 for (const s of sides) {
  bone('knuckle_front_' + side(s), s * track, front.r, -front.z)
  wheel(bone, box, 'wheel_front_' + side(s), 'knuckle_front_' + side(s), s * track, front.r, -front.z, 2 * front.r, front.w, s)
  wheel(bone, box, 'wheel_rear_' + side(s), 'heart', s * track, rear.r, rear.z, 2 * rear.r, rear.w, s)
 }
}

export function addKarts(products) {
 const kart = (id, options) => product(products, id, {mob: true, kart: true, yaw: .62, pitch: .3, motionYaw: 2.35, ...options})

 {
  const {bone, box} = kart('kettle_kart', {
   story: 'A tetsubin kettle bolted to a racing frame. The bamboo handle arches over the seat as a roll bar, the charcoal window lights the road and the lid knob rattles on the bonnet over every bump.',
   role: 'Kart', health: 30, collision: {width: 1.3, height: 1}, seat: [0, .55, .2],
   front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 5, w: 5}, wheelTurns: [5, 4]
  })
  car(bone, box, {
   front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 5, w: 5},
   pan: 'iron', shell: 'arare', rail: 'jadeplate', roof: 'arare', bonnet: 'arare',
   pipe: [4, 20, 13.5], whistle: [-4, 17.5, 13.5]
  })
  bone('trim', 0, 7, 0, 'body')
  box('rod', 4, 17.5, 13.5, 2, 5, 2)
  for (const s of sides) box('vane', s * 6.5, 15.5, 7.5, 1, 11, 1)
  box('vane', 0, 21.5, 7.5, 14, 1, 1)
  box('jadeplate', 0, 7, -16, 14, 2, 2)
  box('brassplate', 0, 7, 18, 14, 2, 2)
 }

 {
  const {bone, box, drum} = kart('steamer_racer', {
   story: 'A low racer built around a stack of bamboo steamers. The buns in the top basket arrive at the finish line hot, and the woven lid lifts a little every time the driver opens the throttle.',
   role: 'Kart', health: 30, collision: {width: 1.4, height: 1}, seat: [0, .55, .2],
   front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 6, w: 5}, wheelTurns: [3, 2]
  })
  car(bone, box, {
   front: {z: 9, r: 4, w: 4}, rear: {z: 9.5, r: 6, w: 5}, track: 11, deck: 8.5,
   pan: 'steamer', shell: 'enamel', rail: 'weave', roof: 'weave', bonnet: 'weave',
   pipe: [-4, 20, 9.5], whistle: [4, 17.5, 9]
  })
  bone('trim', 0, 7, 0, 'body')
  box('rod', -4, 17.5, 9.5, 2, 5, 2)
  drum('steamer', 0, 17.5, 13.5, 7, 4)
  drum('weave', 0, 20, 13.5, 7, 1)
  box('brassplate', 0, 21, 13.5, 2, 1, 2)
  box('steamer', 0, 7, -16, 14, 2, 2)
  box('enamel', 0, 7, 18, 14, 2, 2)
 }

 {
  const {bone, box} = kart('lacquer_roadster', {
   story: 'A long red-lacquer roadster with jade racing stripes and a bamboo spoiler. It was built for the festival race down the mountain road and still smells faintly of the incense on its dash.',
   role: 'Kart', health: 34, collision: {width: 1.4, height: 1}, seat: [0, .55, .25],
   front: {z: 12, r: 5, w: 4}, rear: {z: 10, r: 5, w: 5}, wheelTurns: [1, 1], nose: 19
  })
  car(bone, box, {
   front: {z: 12, r: 5, w: 4}, rear: {z: 10, r: 5, w: 5}, nose: 19, track: 11,
   pan: 'iron', shell: 'enamel', rail: 'stripe', roof: 'enamel', bonnet: 'stripe',
   pipe: [4, 20, 9], whistle: [-4, 17.5, 9]
  })
  bone('trim', 0, 7, 0, 'body')
  box('rod', 4, 17.5, 9, 2, 5, 2)
  for (const s of sides) box('rod', s * 4, 17.5, 14, 1, 4, 1)
  box('vane', 0, 20, 14, 14, 1, 4)
  for (const s of sides) box('brassplate', s * 4.5, 15.5, -6.5, 1, 4, 1)
  box('jadeplate', 0, 17.5, -6.5, 10, 1, 1)
  box('jadeplate', 0, 7, -20, 14, 2, 2)
  box('brassplate', 0, 7, 18, 14, 2, 2)
 }

 {
  // The bike leans as one chassis around its ground line; the body rides on it, the fork steers the front wheel.
  const {bone, box} = kart('lantern_bike', {
   story: 'A bamboo-framed motorbike with a paper lantern for a headlamp and a charcoal stove for an engine. Night-market couriers race it down the alleys with the lantern swinging and the tail booster folded away under the seat.',
   role: 'Kart', health: 24, collision: {width: .8, height: 1.1}, seat: [0, .75, .15],
   front: {z: 13, r: 5, w: 3}, rear: {z: 10, r: 5, w: 3}, wheelTurns: [1, 1], bike: true
  })
  bone('heart', 0, 0, 0, null)
  bone('chassis', 0, 0, 0)
  for (const s of sides) box('iron', s * 2, 5, 6.5, 1, 2, 7)
  bone('body', 0, 8, 0, 'chassis')
  box('arare', 0, 7.5, -1, 6, 7, 7)
  box('grille', 0, 7.5, -4.75, 5, 5, 1)
  for (const s of sides) box('brassplate', s * 3.5, 7.5, -1, 1, 3, 3)
  box('vane', 0, 11.5, 0, 2, 2, 14)
  for (const s of sides) box('grip', s * 4.5, 5.5, 2, 3, 1, 2)
  // Tank housing for the launcher: walls, front, back and floor, the bonnet on top.
  for (const s of sides) box('enamel', s * 2.5, 15.5, -5, 1, 6, 8)
  box('enamel', 0, 15.5, -9.5, 4, 6, 1)
  box('enamel', 0, 15.5, -.5, 4, 6, 1)
  box('iron', 0, 13, -5, 4, 1, 8)
  launcher(bone, box, 'body', {x: 0, y: 16, z: -5, hinge: [0, 18.5, -9], lid: 'enamel', width: 6, tube: 4})
  // Saddle in front of the tail housing; the booster sits in the tail above the rear wheel.
  bone('tail', 0, 11, 12, 'body')
  box('cushion', 0, 14, 3.5, 6, 3, 7)
  box('iron', 0, 11.5, 12, 6, 1, 10)
  for (const s of sides) box('arare', s * 3.5, 15, 12, 1, 7, 10)
  box('iron', 0, 15, 7.5, 6, 7, 1)
  box('enamel', 0, 18.5, 12, 8, 1, 10)
  booster(bone, box, 'body', {bx: 0, by: 15, bz: 11.5, hinge: [0, 18, 17], width: 5, opening: 6})
  bone('pipe', 4, 8, 10.5, 'body')
  box('rod', 4, 8, 10.5, 2, 2, 7)
  exhaust(bone, box, 'body', [4, 8, 14.5], [-4, 9, 8.5])
  axleCase(bone, box, 'chassis', [-3, 5, 10], [3, 4, 5])
  wheel(bone, box, 'wheel_rear', 'chassis', 0, 5, 10, 10, 3, 1)
  bone('fork', 0, 14, -12, 'chassis')
  for (const s of sides) box('rod', s * 2.5, 10, -13, 1, 10, 1)
  box('rod', 0, 15.5, -12, 4, 1, 2)
  box('rod', 0, 17, -11.5, 1, 2, 1)
  box('rod', 0, 18.5, -11, 12, 1, 1)
  for (const s of sides) box('grip', s * 6.5, 18.5, -11, 3, 1, 1)
  box('headlamp', 0, 15, -15, 5, 5, 3)
  box('enamel', 0, 18, -15, 6, 1, 4)
  box('enamel', 0, 11.5, -13, 4, 1, 9)
  wheel(bone, box, 'wheel_front', 'fork', 0, 5, -13, 10, 3, 1)
 }
}
