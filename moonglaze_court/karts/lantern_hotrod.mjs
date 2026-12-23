import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, ramp, smooth, stops, strike, wobble} from '../curves.mjs'
import {kartParts} from './parts.mjs'

export const id = 'lantern_hotrod'

const {asin, atan2, hypot, round, PI} = Math
const degrees = radians => radians * 180 / PI

export function model(creature) {
 const kit = creature(id, {
  story: 'A long-hooded hot rod with two lanterns for headlamps and a pagoda roof for a wing. Its exposed kiln engine breathes through a fan on each side, and the big rear wheels throw sparks on every corner.',
  role: 'Kart', health: 45, collision: {width: 1.4, height: 1.1}, yaw: .7, pitch: .3,
  kart: {radius: 6, pivot: 'hotrod', seat: [0, 8, 7]}
 })
 const {bone, box, use} = kit, {tyre, wheelRing} = kartParts(kit)
 // A rod between two points. Its length runs along the box depth, so pipe bands follow it.
 const rod = (paint, [x0, y0, z0], [x1, y1, z1], w = 1, h = w) => {
  const [x, y, z] = [x1 - x0, y1 - y0, z1 - z0], length = hypot(x, y, z)
  box(paint, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, w, h, round(length), {pitch: -degrees(asin(y / length)), yaw: degrees(atan2(x, z))})
 }

 bone('heart', 0, 0, 0, null)
 // A beam axle on radius rods in front, a live axle with its gear case behind.
 box('brass', 0, 3.5, -16, 13, 2, 2)
 for (const s of sides) rod('brass', [s * 5, 3.4, -15.6], [s * 2.8, 3.4, -5.6])
 box('brass', 0, 6, 13, 12, 2, 2)
 box('cloison', 0, 5.6, 13.4, 5, 3, 5)

 bone('body', 0, 4, 0)
 box('glaze', 0, 6, -4, 7, 2, 22)
 // Hood: a core and two flanks that close in on the grille.
 box('hotrod_hood', 0, 9.5, -11.8, 8, 6, 14)
 for (const s of sides) box('hotrod_flank', s * 4.8, 9.1, -11.5, 2, 6, 14, {yaw: s * 5})
 // Grille: a lit core set back in an arched gilt shell.
 box('hotrod_grille', 0, 9.6, -19.4, 7, 8, 2)
 for (const s of sides) box('brass', s * 4, 9.5, -19.6, 1, 10, 3)
 box('hotrod_shell', 0, 14.3, -19.5, 7, 2, 3)
 box('brass', 0, 15.8, -19.4, 5, 1, 2)
 box('brass', 0, 5.2, -19.7, 7, 1, 3)
 box('pearl', 0, 17.2, -19.4, 1, 2, 1)
 box('brass', 0, 4.6, -21.7, 11, 1, 1)
 // Kiln engine: a crossed porcelain drum with a round lit window on each side.
 box('hotrod_kiln', 0, 14, -8.7, 9, 5, 6)
 box('hotrod_kiln', 0, 13.8, -8.7, 5, 6, 8)
 for (const s of sides) {
  for (let i = 0; i < 4; i++) rod('hotrod_pipe', [s * 5.6, 9.8, -12 + 2 * i], [s * 7.3, 5.9, -9.4 + 2 * i])
  box('hotrod_pipe', s * 7.3, 5.6, -2.4, 2, 2, 13)
  box('hotrod_tip', s * 7.3, 5.6, 4.6, 3, 3, 1)
 }
 // Cockpit: low doors with a gilt rail, a pleated seat and its high back.
 for (const s of sides) {
  box('hotrod_door', s * 5.7, 9.3, 1.8, 2, 6, 12)
  box('brass', s * 5.4, 12.6, 1.8, 1, 1, 12)
 }
 box('hotrod_seat', 0, 7.1, 6.2, 8, 2, 6)
 box('hotrod_seat', 0, 13, 10.5, 8, 10, 3)
 // The flag pole telescopes out of the seat back, because the roof wing would hide a short one.
 bone('mast', -2.4, 9, 10.5, 'body')
 box('brass', -2.4, 13, 10.5, 2, 8, 2)
 bone('pennant', -2.4, 9, 10.5, 'mast')
 box('hotrod_pole', -2.4, 13, 10.5, 1, 8, 1)
 box('hotrod_flag', .6, 14.9, 10.5, 5, 4, 0)
 use('body')
 // Shoulders behind the seat, the tail over the booster, lamps and pipes.
 box('hotrod_deck', 0, 10.8, 11.5, 11, 5, 3)
 box('hotrod_tail', 0, 11.6, 15.8, 10, 6, 8)
 for (const s of sides) {
  box('hotrod_lamp', s * 3.6, 13.6, 20.3, 3, 2, 1)
  box('hotrod_pipe', s * 3.9, 7, 18, 2, 2, 5)
  box('hotrod_tip', s * 3.9, 7, 20.8, 3, 3, 1)
 }
 // Wing: a tiled roof on two carved posts, its ends swept up.
 for (const s of sides) box('cuff', s * 3.4, 16.6, 16.5, 2, 5, 2)
 box('collar', 0, 19.2, 16.5, 11, 1, 4)
 for (const turn of [0, 180]) {
  const k = turn ? 1 : -1
  box('hotrod_tile', 0, 20.3, 16.5 + k * 2.2, 12, 1, 5, {pitch: -27, yaw: turn})
  for (const s of sides) box('hotrod_tile', s * 8.4, 20.3, 16.5 + k * 2.2, 5, 1, 5, {pitch: k * 27, roll: s * 20, pivot: [s * 6, 20.6, 16.5]})
 }
 box('hotrod_ridge', 0, 21.7, 16.5, 12, 2, 2)
 for (const s of sides) {
  box('hotrod_ridge', s * 8.2, 21.7, 16.5, 5, 2, 2, {roll: s * 20, pivot: [s * 6, 21.2, 16.5]})
  box('brass', s * 11.2, 23.2, 16.5, 1, 3, 2, {roll: -s * 10})
 }
 bone('trim', 0, 22.6, 16.5, 'body')
 box('brass', 0, 22.9, 16.5, 1, 1, 1)
 box('pearl', 0, 24.1, 16.5, 2, 2, 2)
 box('blade', 0, 23.8, 16.5, 6, 1, 1)
 box('blade', 0, 23.8, 16.5, 1, 1, 6)
 // Headlamp lanterns hang from crooks behind the grille shell.
 use('body')
 for (const s of sides) {
  const crook = [[4.4, 11.6], [5.2, 16.2], [6.9, 19.3], [9.3, 19.9]].map(([x, y]) => [s * x, y, -17.6])
  for (let i = 0; i < 3; i++) rod('brass', crook[i], crook[i + 1])
 }
 for (const s of sides) {
  const x = s * 8.8, z = -17.6
  bone('lantern_' + side(s), x, 19.4, z, 'body')
  box('brass', x, 18.9, z, 1, 1, 1)
  box('glaze', x, 17.9, z, 5, 1, 5)
  box('hotrod_lantern', x, 14.9, z, 4, 5, 4)
  box('hotrod_lantern', x, 14.9, z, 6, 3, 4)
  box('hotrod_lantern', x, 14.9, z, 4, 3, 6)
  box('brass', x, 11.9, z, 3, 1, 3)
 }
 for (const s of sides) {
  const x = s * 5.1
  bone('fan_' + side(s), x, 14.3, -8.7, 'body')
  box('hotrod_fan', x, 14.3, -8.7, 1, 4, 1)
  box('hotrod_fan', x, 14.3, -8.7, 1, 1, 4)
 }
 use('body')
 for (const s of sides) bone('exhaust_mount_' + (s < 0 ? 0 : 1), s * 3.9, 7.4, 21.4, 'body')
 // The booster slides out through the tail panel and carries the nitro pods inside.
 bone('booster', 0, 11, 15.8, 'body')
 box('hotrod_booster', 0, 11, 15.8, 6, 4, 6)
 for (const s of sides) {
  bone('pod_' + side(s), s * 1.5, 11, 15.8, 'booster')
  box('hotrod_pod', s * 1.5, 11, 15.8, 2, 2, 5)
 }
 // The launcher rises out of the kiln under its lid.
 bone('launcher', 0, 14, -8.7, 'body')
 box('brass', 0, 14, -8.7, 2, 2, 4)
 box('pearl', 0, 15.4, -10.2, 1, 1, 1)
 bone('hatch', 0, 16.8, -11.2, 'body')
 box('glaze', 0, 17.3, -8.7, 5, 1, 5)
 box('brass', 0, 18.3, -8.7, 2, 1, 2)
 use('body')
 wheelRing(16, -2.8, 4, {rim: 'tyre', cap: 'brass', spoke: 'louver'})
 for (const s of sides) {
  tyre('front_' + side(s), s * 9.5, 4, -16, 3)
  tyre('rear_' + side(s), s * 10, 6, 13, 5)
 }
}

// Both lanterns swing from the end of their crook: `fore` swings them forward, `out` away from the hood.
const lanterns = (p, fore, out = () => 0) => sides.forEach((s, i) => p.turn('lantern_' + side(s), fore(i), 0, s * out(i)))
// A corner throws both lanterns the same way, but the one that swings toward the hood has less room.
const throwOut = (p, pull) => lanterns(p, () => 0, i => pull * sides[i] * (pull * sides[i] > 0 ? 18 : 5))
const spinFans = (p, turns) => { for (const s of sides) p.turn('fan_' + side(s), -360 * turns) }
const rattleLid = (p, k) => p.turn('hatch', -14 * k)
export const moves = {
 idle: (p, u) => lanterns(p, i => 3 * wave(u, .31 * i), i => 2 + 2 * wave(u, .2 + .27 * i)),
 drive: (p, u) => lanterns(p, i => -14 + 3 * wave(u, .29 * i), i => 2 + 2 * wave(u, .15 + .27 * i)),
 reverse: (p, u) => lanterns(p, i => 7 + 3 * wave(u, .29 * i), i => 2 + 2 * wave(u, .15 + .27 * i)),
 wheels: (p, u) => spinFans(p, 2 * u),
 steer: (p, t) => throwOut(p, 2 * t - 1),
 lean: (p, t) => lanterns(p, () => 10 * (1 - 2 * t)),
 drift_left: p => throwOut(p, -.5),
 drift_right: p => throwOut(p, .5),
 land: (p, u) => lanterns(p, i => 14 * wobble(u, .18 + .05 * i, 2, 5) * (1 - u)),
 bump: (p, u) => lanterns(p, i => 26 * wobble(u, .08 + .05 * i, 2.4, 4) * (1 - u)),
 hit: (p, u) => lanterns(p, i => 16 * wobble(u, .05 * i, 1.5, 3) * (1 - u), i => 8 * hold(u, 0, .3, .4, 1)),
 // The fans surge and the kiln lid lifts with each blip of the throttle.
 rev(p, u) {
  spinFans(p, ramp(u, .03, .28) + ramp(u, .26, .55) + 2 * ramp(u, .48, 1))
  rattleLid(p, [.12, .35, .59, .69].reduce((sum, at) => sum + strike(u, at, .06), 0))
  lanterns(p, i => [.08, .31, .54].reduce((sum, at) => sum - 7 * wobble(u, at + .02 * i, 4, 9), 0) * (1 - ramp(u, .85, 1)))
 },
 // The second stage of the pole lifts the flag clear over the ridge and the spinner of the roof.
 finish(p, u) {
  p.move('mast', 0, .8 * hold(u, .02, .12, .81, .9))
  p.move('pennant', 0, stops(u, [[.02, 0], [.12, 7], [.17, 6.6], [.79, 6.6], [.89, 0]]))
  lanterns(p, i => 7 * wobble(u, .2 + .04 * i, 4, 3) * (1 - u), i => 3 * hold(u, .1, .3, .7, .95) * wave(u, .1 + .2 * i, 3))
 },
 boost: (p, u) => spinFans(p, 3 * smooth(u)),
 nitro: (p, u) => spinFans(p, 6 * smooth(u)),
 // The lanterns fly up on every hop, one a little after the other.
 showoff(p, u) {
  spinFans(p, 4 * smooth(u))
  rattleLid(p, [.15, .3, .84].reduce((sum, at) => sum + strike(u, at, .05), 0))
  lanterns(p, i => 9 * wobble(u, .1 + .04 * i, 4, 3) * (1 - ramp(u, .8, 1)), i => 10 * hold(u, .08, .15, .3, .45) + 4 * hold(u, .4, .5, .6, .72))
 },
 // When the hub breaks they swing on their hooks and come to rest plumb under the slumped nose.
 death: (p, u) => lanterns(p, i => 5 * ramp(u, .4, .52) + 15 * wobble(u, .4 + .03 * i, 5, 6) * (1 - ramp(u, .75, .9)), i => sides[i] * (5 * ramp(u, .4, .52) + 4 * wobble(u, .42 + .04 * i, 4, 7) * (1 - ramp(u, .75, .9))))
}

const corner = ({x, y, W, H}) => (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
// The cobalt of the hood runs out over the doors in two pointed scallops.
// Seen from outside, front edge at the left: C cobalt, L its lit edge, g gilt line, s lit slit.
const art = text => text.trim().split('\n').map(row => row.trim())
const flank = art(`
LLLLLLLLLLLLLL
CCCCCCCCCCCCCC
CCsksksksCCCCg
CCsksksksCCg..
CCsksksksCCCCg
CCCCCCCCCCCCCC`)
const door = art(`
LLLLLLLLLLg.
CCCCCCCCg...
CCCCCg......
CCCCCCCCCCg.
CCCCCCCg....
CCCCg.......`)

export function paints({ramps, clamp, cluster, edgeOf, stone, glaze, gilt, flow, moonlight}) {
 const {marble, cobalt, glow, gold, maw} = ramps
 const drawn = (f, picture) => {
  const [along, across] = flow(f), mark = picture[across]?.[along]
  if (mark === 'L') return cobalt[cluster(along, across, f.W, f.H) > .4 ? 5 : 4]
  if (mark === 'C') return cobalt[across === f.H - 1 ? 1 : 2 + (cluster(along, across, f.W, f.H, 3) > .6 ? 1 : 0)]
  if (mark === 'g') return gold[4]
  if (mark === 's') return glow[across < 3 ? 1 : 0]
 }
 return {
  // The lit mouth of the grille behind upright gilt bars.
  hotrod_grille(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return gilt(f, 2)
   const column = Math.floor(Math.abs(x + .5 - W / 2))
   if (y === 0) return cobalt[column % 2 ? 1 : 0]
   if (column % 2 === 0) return gold[y < 3 ? 3 : y < H - 2 ? 4 : 2]
   return glow[clamp(5.6 - hypot(column / 2.4, (y - H * .6) / H * 6), 5)]
  },
  // The crown of the grille shell with an enamel badge.
  hotrod_shell(f) {
   const column = Math.abs(f.x + .5 - f.W / 2)
   if (f.side !== 1 || column > 2) return gilt(f, 3)
   return column < 1 ? marble[7] : cobalt[f.y ? 2 : 4]
  },
  hotrod_flank: f => (f.side === 0 || f.side === 2) && drawn(f, flank) || stone(f, 1),
  hotrod_hood(f) {
   const {x, W} = f, [along] = flow(f), column = Math.abs(x + .5 - W / 2)
   if (f.side !== 4) return glaze(f)
   if (column < 1) return gold[along % 3 ? 3 : 4]
   return column < 2 ? cobalt[1] : along > 6 ? stone(f, 1) : glaze(f)
  },
  hotrod_door: f => (f.side === 0 || f.side === 2) && drawn(f, door) || stone(f, 1),
  // Upright pleats between gilt piping.
  hotrod_seat(f) {
   const {x, y, W, H} = f
   if (edgeOf(f) === 0) return W < 3 || H < 3 ? glaze(f) : gilt(f, 3)
   return cobalt[clamp([3, 2, 1][x % 3] + (y === 1 ? 1 : 0) + (cluster(x, y, W, H) > .8 ? 1 : 0), 5)]
  },
  // Porcelain bricks under a cobalt band; the flanks carry a round lit window in a gilt ring.
  hotrod_kiln(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return stone(f, 1)
   if ((side === 0 || side === 2) && W === 6) {
    if (corner(f)) return marble[5]
    return edgeOf(f) === 0 ? gilt(f, y ? 3 : 4) : moonlight(f, .5)
   }
   if (y === 0) return cobalt[4]
   if (y === 1) return cobalt[x % 3 === 1 ? 5 : 2]
   return marble[(x + (y >> 1) * 2) % 4 === 3 ? 4 : y % 2 ? 5 : 6]
  },
  hotrod_fan: f => edgeOf(f) || f.W * f.H < 4 ? marble[7] : (f.W > f.H ? f.x : f.y) % 3 === 1 ? cobalt[2] : marble[7],
  hotrod_pipe(f) {
   const [along] = flow(f)
   if (f.side === 1 || f.side === 3) return gilt(f, 3)
   return along % 5 === 3 ? cobalt[2] : gilt(f, 3)
  },
  hotrod_pole: f => f.side < 4 && f.y % 3 === 2 ? cobalt[2] : gilt(f, 3),
  // A chequered flag in cobalt and porcelain.
  hotrod_flag: f => (f.x >> 1) + (f.y >> 1) & 1 ? cobalt[f.y % 2 ? 2 : 3] : marble[f.y % 2 ? 6 : 7],
  // A flared pipe end with a dark bore.
  hotrod_tip: f => f.side === 3 && edgeOf(f) ? maw[0] : gilt(f, 3),
  hotrod_deck(f) {
   const {side, y} = f
   return side < 4 && y === 1 ? cobalt[3] : stone(f, 1)
  },
  hotrod_tail(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return x > 1 && x < W - 2 && y % 2 && (x + .5 - W / 2) ** 2 > 1 ? cobalt[2] : stone(f, 1)
   if (side !== 3) return y === 1 ? cobalt[3] : stone(f, 1)
   if (y === 0) return stone(f, 1)
   if (x < 2 || x > W - 3) return stone(f, 1)
   if (y === 1 || x === 2 || x === W - 3) return gilt(f, 3)
   return (x + y) % 3 ? cobalt[2] : cobalt[3]
  },
  hotrod_lamp(f) {
   if (f.side !== 3) return gilt(f, 2)
   return f.x === 0 || f.x === f.W - 1 ? gold[f.y ? 2 : 4] : glow[f.y ? 3 : 5]
  },
  hotrod_booster(f) {
   const {x, y, side} = f
   if (side !== 3) return edgeOf(f) ? glaze(f) : gilt(f, 3)
   if (edgeOf(f) === 0) return gilt(f, 3)
   return glow[x === 1 || x === 4 ? 3 : y === 1 ? 4 : 5]
  },
  hotrod_pod: f => f.side === 3 ? glow[3 + (f.x + f.y) % 2] : flow(f)[0] % 3 === 2 ? gold[3] : glaze(f),
  // Rows of round tiles that run down the slope, with porcelain caps along the eave.
  hotrod_tile(f) {
   const {x, y, side} = f, rib = x % 3
   if (side === 4) return cobalt[clamp([3, 5, 1][rib] - (y % 3 === 2 ? 1 : 0), 5)]
   if (side === 1) return rib === 1 ? marble[7] : cobalt[2]
   return side === 5 ? cobalt[rib === 1 ? 2 : 1] : cobalt[2]
  },
  hotrod_ridge(f) {
   const {x, y, side} = f
   if (side === 1 || side === 3) return y ? cobalt[x % 3 === 1 ? 4 : 2] : stone(f, 1)
   return stone(f, 1)
  },
  // A paper lantern: white at the middle, cooler toward its poles and edges, with thin ribs.
  hotrod_lantern(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return glow[side === 4 ? edgeOf(f) ? 2 : 1 : (x + y) % 2]
   const level = Math.abs(y + .5 - H / 2), far = Math.abs(x + .5 - W / 2) / W * 2
   return glow[clamp(5 - level * 1.4 - far * 1.6, 5)]
  }
 }
}
