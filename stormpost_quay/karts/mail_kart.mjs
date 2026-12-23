import {sides} from '../kit.mjs'
import {bay, booster, steeringWheel, seat} from './parts.mjs'

export const options = {
 story: 'A pillar box rebuilt as a race kart. The lamp in front of its steering wheel lights the track, the mail flap on its tail throws parcels backwards, and a brass booster waits behind the rear shutter.',
 health: 40, collision: {width: 1.4, height: 1.2}, yaw: 1.1, pitch: .26, seat: [0, .55, .1]
}
export const spec = {
 front: {x: 8.5, z: -9.5, D: 8, W: 3}, rear: {x: 9, z: 9, D: 10, W: 4, damper: 1.02, wing: {paint: 'red'}}, center: 8, hz: 2.5
}
// The posting slot under the cap of the pillar box.
export const marks = {
 slot: ({x, y, W, H}) => y === Math.floor(H / 2) && x > 1 && x < W - 2 ? '15111b' : undefined
}

export function build({bone, box, within}) {
 // Frame, bonnet and airmail bumper.
 box('navy', 0, 3.5, -8, 8, 2, 13)
 box('navy', 0, 3.5, 4, 10, 2, 11)
 box('red+bolt:4', 0, 6.5, -10, 8, 4, 9)
 box('grille', 0, 6, -15, 7, 3, 2)
 box('cream+airmail:0134', 0, 3.5, -16.5, 12, 2, 2)
 for (const s of sides) {
  box('slate', s * 3, 3.5, -15, 1, 1, 2)
  box('gold', s * 6.25, 3.5, -16.25, 1, 3, 3)
 }
 // The pillar box: a riveted drum with the lamp, the posting slot and a stepped cap.
 box('navy', 0, 8.5, -4, 11, 2, 5)
 box('guard', 0, 13, -4, 10, 9, 4)
 box('window', 0, 12, -6.5, 10, 7, 1)
 box('red+slot:1', 0, 16.5, -6.25, 9, 2, 1)
 box('red', 0, 18, -4.25, 12, 1, 6)
 box('red', 0, 19, -4, 9, 1, 4)
 box('gold', 0, 20, -4, 3, 1, 2)
 // Side pockets with letters sorted into them.
 for (const s of sides) {
  box('guard', s * 5, 6.5, 2, 2, 4, 9)
  box('red+bolt:02', s * 7.5, 5.5, -1.25, 3, 4, 7)
  box('cream+airmail:4', s * 7.5, 8, -1.25, 3, 1, 7)
  within([s * 7.4, 9, -2.25], {pitch: 10}, () => box('cream+envelope:02', 0, 0, 0, 1, 3, 4))
  within([s * 7.8, 9, -.25], {pitch: -6}, () => box('cream+envelope:02', 0, 0, 0, 1, 3, 4))
 }
 seat(box, {y: 6.5, z: 1.5, back: 7}, within)
 // Mail hold and booster bay behind the seat, with a brass roll hoop between them.
 for (const s of sides) box('gold', s * 4.5, 13.5, 6.9, 1, 10, 1)
 box('gold', 0, 19, 6.9, 10, 1, 1)
 for (const s of sides) box('guard+recess:' + (s > 0 ? 0 : 2), s * 5, 8, 12.5, 1, 6, 10)
 box('red+recess:4', 0, 4.5, 12.5, 11, 1, 10)
 box('red+recess:3', 0, 8, 8, 9, 6, 1)
 box('red+recess:13', 0, 8, 12.25, 9, 6, 1)
 box('guard+recess:5', 0, 11.5, 15, 11, 1, 5)
 for (const s of sides) box('glow', s * 5, 9.5, 17.75, 1, 2, 1)
 bone('hatch', 0, 11.25, 7.75, 'body')
 box('cream+airmail:4', 0, 11.75, 10.25, 11, 1, 5)
 box('gold', 0, 12.25, 12.75, 3, 1, 1)
 bone('fx_parcel', 0, 7.5, 10.15, 'body')
 box('cream+airmail:0123+string', 0, 7.5, 10.15, 5, 4, 2)
 bone('shutter', 0, 10.75, 17.25, 'body')
 box('plate', 0, 8, 16.75, 9, 5, 1)
 box('gold', 0, 6.25, 17.4, 3, 1, 1)
 booster(bone, box, {y: 8, z: 17, arm: 3})
 steeringWheel(bone, box, within, [13.5, 0])
}

// The letters in the pockets stay put; the flap rattles through `hatch`.
export function pose(p, key, u, t) {
 if (key === 'showoff') p.turn('hatch', -30 * Math.max(0, Math.sin(2 * Math.PI * 3 * u)) * (u > .66 && u < .99 ? 1 : 0))
}
