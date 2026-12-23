import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'

// Hardware of the racing karts: kitchen machines built to be driven. Each one keeps the stove style of the
// kettle copter and roaster cart (one fire window, cast iron, brass rivets, red lacquer, bamboo) and adds
// an open seat for the rider. Every effect part rests sealed inside a housing: the booster and nitro unit
// behind the rear hatch and the item launcher under the bonnet. Smoke and sparks are stock particles at locators.
const facet = Math.SQRT2 - 1

// A round wheel: eight tread blocks around a recessed spoked rim, with a brass hub cap on the outer side `s` (on both
// sides without one). `rim` is a color ramp: it paints the hoop on the sidewalls and the spokes, which show the turning.
// The blocks stand on the floor within a quarter unit at every angle.
export function wheel(bone, box, name, parent, x, y, z, across, width, s, rim = 'gold') {
 bone(name, x, y, z, parent)
 const middle = across / 2 - 1.2, block = Math.floor(across * facet + .4), inner = across > 10 ? across - 4 : across - 3
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('tread:' + rim, x, y + middle * Math.cos(a), z + middle * Math.sin(a), width - i % 2, 2, block, {pitch: i * 45})
 }
 box('spokes:' + rim, x, y, z, width - 2, inner, inner)
 for (const out of s ? [s] : sides) box('brassplate', x + out * (width / 2 - .5), y, z, 2, 2, 2)
}

// The rear housing is hollow with a hinged hatch. Inside it rest the booster, the nitro core it carries,
// two folding fins and particle outlets. Box centers are given for the booster center (bx, by, bz).
export function booster(bone, box, parent, {bx, by, bz, hinge, width = 7, opening = 10}) {
 bone('hatch', ...hinge, parent)
 box('grille', bx, hinge[1] - 3, hinge[2] - .5, opening, 6, 1)
 bone('booster', bx, by, bz, parent)
 box('iron', bx, by, bz, width, 5, 5)
 // The nozzle rides on the nitro core, so the second stage carries it out of the booster body.
 bone('nitro', bx, by, bz, 'booster')
 box('brassplate', bx, by, bz, width - 2, 3, 4)
 box('nozzle', bx, by, bz + 3, width - 2, 5, 1)
 for (const s of sides) {
  bone('fin_' + side(s), bx + s * (width / 2 - 1.5), by, bz, 'nitro')
  box('enamel', bx + s * (width / 2 - 1.5), by, bz, 1, 3, 4)
 }
}
// The item launcher: a brass mortar tube under a bonnet hinged at its front edge.
export function launcher(bone, box, parent, {x, y, z, hinge, lid, width = 12, length = 8, tube = 5, reverse = false}) {
 bone('bonnet', hinge[0], hinge[1], hinge[2] + (reverse ? length : 0), parent)
 box(lid, x, hinge[1] + .5, hinge[2] + length / 2, width, 1, length)
 box('brassplate', x, hinge[1] + 1.5, hinge[2] + length / 2, 2, 1, 2)
 bone('launcher', x, y - 2, z, parent)
 box('brassplate', x, y, z, 3, tube, 3)
 box('iron', x, y + tube / 2 - .5, z, 1, 1, 1)
}
export function axleCase(bone, box, parent, [x, y, z], [w, h, d]) {
 bone('axle_case', x, y, z, parent)
 box('iron', x, y, z, w, h, d)
}
// Only physical valves remain in the rig. Emitters sit on fixed mount points.
export function exhaust(bone, box, parent, pipe, whistle) {
 bone('exhaust_mount', ...pipe, parent)
 bone('whistle', ...whistle, parent)
 box('brassplate', ...whistle, 3, 3, 3)
 box('iron', whistle[0], whistle[1] + 2, whistle[2], 1, 1, 1)
}

// Shared car frame: floor pan, hollow nose and rear housings, cockpit with seat and steering wheel.
// Front at negative Z. The body bone carries everything sprung; wheels and axles hang from the heart.
export function car(bone, box, look) {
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
 launcher(bone, box, 'body', {x: 0, y: 11, z: -10.5, hinge: [0, 14, -nose], lid: look.bonnet, length: nose - 7, reverse: look.reverseBonnet})
 exhaust(bone, box, 'body', look.pipe, look.whistle)
 axleCase(bone, box, 'heart', [0, Math.min(rear.r - 1, 4.5), rear.z], [6, 4, 5])
 for (const s of sides) {
  bone('knuckle_front_' + side(s), s * track, front.r, -front.z)
  wheel(bone, box, 'wheel_front_' + side(s), 'knuckle_front_' + side(s), s * track, front.r, -front.z, 2 * front.r, front.w, s, look.rim)
  wheel(bone, box, 'wheel_rear_' + side(s), 'heart', s * track, rear.r, rear.z, 2 * rear.r, rear.w, s, look.rim)
 }
}
