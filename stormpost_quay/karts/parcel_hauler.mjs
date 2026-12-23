import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {smooth, hold, ring, wave} from '../curves.mjs'
import {booster, steeringWheel, seat} from './parts.mjs'

const {max, min} = Math

export const options = {
 story: 'A parcel van cut down to a race kart. It is the heaviest machine on the grid, hauls a strapped airmail parcel behind its roll cage and shrugs off a bump that would spin the others. Its back doors hide a brass booster.',
 health: 60, collision: {width: 1.5, height: 1.5}, yaw: 1.1, pitch: .26, seat: [0, .6, .1]
}
export const spec = {
 front: {x: 9, z: -11, D: 10, W: 4}, rear: {x: 9.5, z: 10, D: 12, W: 5}, center: 10, hz: 1.9
}
// The cargo only gives in its straps; the rubber flaps swing behind the tyres.
export const loose = {
 cargo: {hz: 4, fade: .22, limit: 2},
 ...Object.fromEntries(sides.map(s => ['flap_' + side(s), {hz: 2, fade: .22, limit: [9, 20, 6], boost: {limit: 6}, nitro: {limit: 6}}]))
}

export function build({bone, box, within}) {
 // Ladder frame and bull bar.
 box('slate', 0, 4, -5, 9, 2, 26)
 box('slate', 0, 5, 13, 10, 2, 11)
 box('plate', 0, 5, -19, 20, 4, 2)
 box('stripes', 0, 5, -20.25, 13, 3, 1)
 box('plate', 0, 11.5, -19, 12, 1, 2)
 for (const s of sides) {
  box('plate', s * 5, 9, -19, 2, 4, 2)
  box('gold', s * 10, 5, -19, 1, 5, 3)
 }
 // A short high bonnet with the cream belt line of the van.
 box('navy', 0, 7, -12.5, 9, 4, 10)
 box('cream', 0, 10, -12.5, 9, 2, 10)
 box('navy+bolt:4:0', 0, 11.5, -12.5, 9, 1, 10)
 box('grille', 0, 8, -17.75, 7, 5, 1)
 box('red', 0, 11.5, -17.25, 9, 2, 1)
 // Cowl with the lamp window under a visor.
 box('navy', 0, 8.5, -6, 9, 7, 4)
 box('navy', 0, 16.5, -6, 12, 9, 4)
 box('window', 0, 16.5, -8.5, 12, 9, 1)
 box('navy', 0, 21.5, -7.5, 14, 1, 7)
 box('red', 0, 21.5, -11.25, 14, 1, 1)
 // Half doors with a running board on each side.
 box('navy', 0, 5.5, 1.5, 11, 1, 13)
 for (const s of sides) {
  box('navy+bolt:02', s * 6.5, 8.5, -.5, 2, 7, 7)
  box('cream+airmail:4', s * 6.5, 12.5, -.5, 3, 1, 7)
  box('plate', s * 9, 4, -.5, 4, 1, 6)
  box('gold', s * 7.75, 10.5, 1.5, 1, 1, 2)
 }
 seat(box, {y: 7, z: 1.5}, within)
 // The roll cage: four posts on the doors and the bed, closed by a frame that is open over the rider.
 for (const s of sides) {
  box('gold', s * 6.5, 19.5, -3.5, 1, 14, 1)
  box('gold', s * 6.5, 21, 7.5, 1, 11, 1)
  box('gold', s * 6.5, 27, 2, 1, 1, 12)
  box('gold', s * 7.5, 18, -3.5, 1, 1, 1)
  box('cream', s * 9, 18, -3.5, 2, 4, 1)
 }
 for (const z of [-3.5, 7.5]) box('gold', 0, 27, z, 12, 1, 1)
 // Booster bay under the bed.
 box('navy', 0, 9.5, 8.5, 12, 10, 1)
 for (const s of sides) box('navy+recess:' + (s > 0 ? 0 : 2), s * 5.5, 10, 14, 1, 7, 9)
 box('navy+recess:4', 0, 7, 14, 10, 1, 9)
 box('navy+recess:5', 0, 13, 14, 10, 1, 9)
 box('navy+recess:3', 0, 10, 10, 10, 5, 1)
 // Timber bed over the tyres, with side boards, tail lamps and an exhaust stack at each front corner.
 box('slate', 0, 14, 13.5, 13, 1, 10)
 box('timber', 0, 15, 13.5, 22, 1, 11)
 for (const s of sides) {
  box('navy', s * 10.5, 16.5, 13.5, 1, 2, 11)
  box('glow', s * 9, 15, 19.25, 3, 1, 1)
  box('slate', s * 8.75, 21, 9.25, 2, 11, 2)
  box('gold', s * 8.75, 27, 9.25, 3, 1, 3)
  box('ink', s * 8.75, 27.25, 9.25, 2, 1, 2)
 }
 // The parcel is a hollow box; its lid is the item hatch.
 bone('cargo', 0, 15.5, 13.5, 'body')
 box('cream+recess:4', 0, 16, 13.5, 12, 1, 7)
 for (const s of sides) box('cream+airmail:0123+recess:' + (s > 0 ? 0 : 2), s * 6.5, 19.5, 13.5, 1, 8, 9)
 box('cream+airmail:1+recess:3', 0, 19.5, 9.5, 12, 8, 1)
 box('cream+airmail:3+recess:1', 0, 19.5, 17.5, 12, 8, 1)
 for (const s of sides) {
  box('leather', 0, 19.5, 13.5 + s * 4.5, 2, 8, 1)
  box('leather', s * 7, 19.5, 13.5, 1, 8, 2)
 }
 bone('hatch', 0, 23.5, 9, 'cargo')
 box('cream+airmail:4', 0, 24, 13.5, 14, 1, 9)
 box('leather', 0, 24.25, 13.5, 15, 1, 2)
 box('leather', 0, 24.5, 13.75, 2, 1, 9)
 box('gold', 0, 23.5, 18.5, 3, 2, 1)
 bone('fx_parcel', 0, 20.5, 13.5, 'cargo')
 box('cream+airmail:0123+string', 0, 20.5, 13.5, 6, 4, 3)
 for (const s of sides) {
  const name = side(s)
  bone('cap_' + name, s * 8.75, 27.5, 10.75, 'body')
  box('slate', s * 8.75, 28, 9.25, 3, 1, 3)
  bone('flap_' + name, s * 9.5, 14.5, 18.5, 'body')
  box('red+bolt:3', s * 9.5, 10, 18.5, 5, 9, 1)
  box('gold', s * 9.5, 6, 18.5, 5, 1, 1)
  // Van doors: each leaf hangs on its outer edge.
  bone('door_' + name, s * 6, 10, 19.5, 'body')
  box('navy', s * 3, 10, 19, 6, 7, 1)
  box('cream', s * 3.5, 11, 19.25, 3, 3, 1)
  box('gold', s * 1, 10, 19.5, 1, 4, 1)
 }
 booster(bone, box, {y: 10, z: 18.5, arm: 3})
 steeringWheel(bone, box, within, [14.5, -1])
}

// Both leaves swing far round, so the side nozzles have room between them.
export function doors(p, open) {
 for (const s of sides) p.turn('door_' + side(s), 0, s * 150 * open)
}

// Rain caps on the stacks, hinged at the back. Pressure throws them open and they clank shut.
function caps(p, right, left = right) {
 p.turn('cap_right', max(0, right))
 p.turn('cap_left', max(0, left))
}
const clank = (t, at, size) => max(0, size * ring(t, at, 4, 7))

export function pose(p, key, u, t) {
 switch (key) {
  case 'start': {
   const puff = [.12, .34, .56].map((at, i) => hold(u, at, at + .04, at + .07, at + .15) * (26 + 9 * i)).reduce((a, b) => a + b)
   const last = hold(u, .76, .8, .88, .96)
   caps(p, puff + last * (48 + 8 * wave(t, 0, 5)), puff + last * (48 + 8 * wave(t, .4, 5)))
   break
  }
  case 'throttle': {
   const a = t < 2 ? 0 : t < 3 ? t - 2 : 1 - smooth(t - 3)
   caps(p, 24 * a)
   break
  }
  case 'boost': case 'nitro': {
   const nitro = key === 'nitro'
   const thrust = nitro ? 28 * hold(u, .12, .16, .82, .9) + 20 * hold(u, .3, .34, .78, .82) : 34 * hold(u, .2, .26, .7, .82)
   caps(p, thrust * (1 + .2 * wave(t, 0, 5)), thrust * (1 + .2 * wave(t, .4, 5)))
   break
  }
  case 'item': {
   // The parcel has a high rim to clear.
   const f = max(0, min(1, (u - .2) / .36))
   p.move('fx_parcel', 0, 14 * f * (1 - f))
   break
  }
  case 'land': caps(p, clank(t, 0, 30) * (1 - smooth((u - .7) / .25))); break
  case 'bump': caps(p, clank(t, .04, 34) * (1 - smooth((u - .7) / .25))); break
  // Upside down in the air the caps fall open.
  case 'launch': caps(p, 60 * hold(u, .14, .3, .42, .56) + clank(t, .62 * 1.8, 30) * (1 - smooth((u - .8) / .15))); break
  case 'finish': {
   caps(p, 40 * (hold(u, .67, .7, .73, .78) + hold(u, .79, .82, .85, .9)))
   break
  }
  case 'showoff': {
   // The doors fly open on the first and the last lift and clap shut as the springs drop. Each side blows its own
   // stack when the van tips, then both toot twice.
   const claps = [[.05, .12, .16, .215], [.64, .71, .735, .785]]
   doors(p, claps.reduce((sum, k) => sum + .66 * hold(u, ...k) + max(0, .09 * ring(t, k[3] * 2.4, 5, 8)), 0) * (1 - smooth((u - .94) / .05)))
   const toots = 40 * (hold(u, .81, .84, .86, .89) + hold(u, .89, .92, .94, .985))
   caps(p, 46 * hold(u, .45, .49, .56, .6) + toots, 46 * hold(u, .27, .31, .38, .42) + toots)
   break
  }
  case 'hit': caps(p, clank(t, 0, 26) * (1 - smooth((u - .6) / .35))); break
  case 'death': {
   // The engine coughs through the stacks until it stalls.
   const cough = 1 - smooth((u - .3) / .12)
   caps(p, 34 * cough * max(0, wave(u, 0, 7)), 34 * cough * max(0, wave(u, .5, 7)))
   break
  }
 }
}
