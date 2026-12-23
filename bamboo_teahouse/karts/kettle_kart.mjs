import {sides} from '../kit.mjs'
import {ramps, grain, rim, cluster, clamp} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'
import {unit, smooth, hold, arc, bounce} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {wheel, axleCase} from './parts.mjs'

const {sin, cos, asin, atan2, hypot, abs, min, PI} = Math
const degrees = angle => angle * 180 / PI, radians = angle => angle * PI / 180

// The kettle stands over the front axle, the round fire box over the rear one.
const pot = -11.5, keg = 12
const front = {z: 10.5, r: 4.5, w: 4}, rear = {z: 10, r: 6, w: 5}
// The bail hangs on two lugs at the shoulder of the kettle and lies tipped back around the driver: its crown stays
// behind the head and its sides stay outside the arms.
const lug = [0, 14.5, -9], tilt = radians(29)
const bail = [[7.6, 0], [9.4, 8], [9.2, 16], [5, 22.6], [-5, 22.6], [-9.2, 16], [-9.4, 8], [-7.6, 0]]

// Black iron with a light edge along the top, so that every step of the kettle keeps its outline.
function castiron(f, base = 2) {
 if (f.side < 4 && f.y === 0) return ramps.ink[5]
 if (f.side < 4 && f.y === f.H - 1 && f.H > 2) return ramps.iron[1]
 return grain('iron', f.side === 5 ? base - 1 : f.side === 4 ? base + 1 : base, f, .24)
}
function flame(f, cx, cy) {
 const d = hypot(f.x + .5 - cx, (f.y + .5 - cy) * 1.1) + (cluster(f.x, f.y, f.W, f.H, 31, 1) - .5) * .9
 return d < 1.7 ? ramps.ember[d < 1 ? 3 : 2] : d < 2.4 ? ramps.ember[1] : ramps.lamp[clamp(6.4 - d * .9, 6)]
}

export default {
 id: 'kettle_kart',
 story: 'A tetsubin kettle bolted to a racing frame. The bamboo handle arches over the seat as a roll bar, the charcoal window lights the road and the lid knob rattles on the bonnet over every bump.',
 role: 'Kart', health: 30, collision: {width: 1.3, height: 1}, seat: [0, .55, -.25],
 front, rear, wheelTurns: [4, 3],
 coats: {
  // A brass tube with a dark bore.
  mortar(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return x === W >> 1 && y === H >> 1 ? ramps.ink[0] : ramps.gold[x + y < 2 ? 5 : 3]
   return side === 5 ? ramps.gold[1] : ramps.gold[y === 0 ? 5 : y % 4 === 3 ? 1 : x === 0 ? 4 : x === W - 1 ? 2 : 3]
  },
  // Hobnail skin of the belly. Seen from above it is the mouth of the kettle with the fire shining up through it.
  hobnail(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return hypot(x + .5 - W / 2, y + .5 - H / 2) < 4 ? ramps.lamp[1 + (cluster(x, y, W, H, 5, 1) > .6 ? 1 : 0)] : castiron(f)
   const row = y - 1 >> 1, stud = y && (x - (W >> 1) + 2 * row + 65) % 4 === 3
   if (stud) return y % 2 ? ramps.ink[5] : ramps.iron[0]
   return castiron(f)
  },
  // Shoulder plates end in the brass ring that carries the lid.
  shoulder: f => f.side < 4 && f.y === 0 ? ramps.gold[f.x % 3 ? 4 : 3] : castiron(f, 3),
  castiron,
  // Arched stove window: a brass frame around the fire.
  hearth(f) {
   const {x, y, W, H, side} = f, X = Math.min(x, W - 1 - x)
   if (side !== 1) return castiron(f)
   if (y === 0 && !X) return ramps.iron[1]
   if (rim(f) === 0 || y === 1 && X === 1) return ramps.gold[y === 0 || x === 0 ? 5 : y === H - 1 ? 1 : 3]
   return flame(f, W / 2, H * .62)
  },
  // Round fire box: iron staves between two brass hoops.
  keg(f) {
   const {y, H, side} = f
   if (side < 4) return castiron(f)
   if (y < 1 || y === H - 1) return ramps.gold[f.x ? 3 : 4]
   if (y === 1 || y === H - 2) return ramps.iron[1]
   return f.x === 0 ? ramps.ink[5] : grain('iron', 3, f, .24)
  }
 },
 build({bone, box, drum}) {
  // A pole from one point to the next.
  function pole(paint, a, b, w, d, reach = 1) {
   const v = b.map((n, i) => n - a[i]), length = hypot(...v)
   box(paint, ...a.map((n, i) => (n + b[i]) / 2), w, Math.round(length + reach), d,
    {pitch: degrees(asin(v[2] / length)), roll: degrees(atan2(-v[0], v[1]))})
  }
  bone('heart', 0, 0, 0, null)
  box('iron', 0, front.r, -front.z, 18, 2, 2)
  // The rear beam hangs low in its case, so the fire box can sink over it.
  box('iron', 0, 4.5, rear.z, 16, 2, 2)
  bone('body', 0, 7, 0)
  // The pan ends in front of the rear axle and the kettle stands clear of the front one: that gap is the spring travel.
  box('castiron', 0, 7, -1.5, 12, 2, 21)
  // Kettle: a narrow foot, a hobnail belly, sloping shoulders around the open mouth and the stove window in front.
  for (const [w, d] of [[12, 8], [8, 12]]) box('castiron', 0, 7.75, pot, w, 3, d)
  drum('hobnail', 0, 11.5, pot, 16, 5)
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box('shoulder', -7.4 * sin(a), 15.5, pot - 7.4 * cos(a), 6, 3, 1, {pitch: 48, yaw: i * 45, pivot: [-7.4 * sin(a), 14, pot - 7.4 * cos(a)]})
  }
  box('hearth', 0, 9.5, pot - 7.5, 8, 7, 3)
  // The spout stands out to the side as the exhaust of the whistle.
  pole('castiron', [6.5, 11.5, pot - 1], [10.3, 14.4, pot - 1], 4, 4)
  pole('castiron', [10, 14, pot - 1], [12.6, 18.4, pot - 1], 3, 3)
  // Cockpit: seat, steering column and running boards that grow out of the front fenders.
  box('cushion', 0, 9, 4, 8, 2, 7)
  box('cushion', 0, 13.5, 7.5, 8, 8, 2, {pitch: 6})
  box('brassplate', 0, 13.5, -3, 1, 1, 3)
  for (const s of sides) {
   for (const i of [-1, 0, 1]) {
    const a = i * PI / 3.6
    box('jadeplate', s * 11, front.r + 6.4 * cos(a), 6.4 * sin(a) - front.z, 5, 1, 6, {pitch: i * 50})
   }
   box('jadeplate', s * 9.5, 6.5, -.5, 4, 1, 7)
  }
  // Fire box: eight staves around the booster, closed by the seat in front and the hatch behind.
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box('keg', 5.5 * sin(a), keg + 5.5 * cos(a), 13, 5, 1, 9, {roll: -i * 45})
  }
  box('castiron', 0, keg, 9, 10, 6, 1)
  box('castiron', 0, keg, 9, 6, 10, 1)
  // Bumpers.
  box('brassplate', 0, 5, pot - 9.5, 10, 2, 2)
  for (const s of sides) box('brassplate', s * 6.8, 5, pot - 8.4, 5, 2, 2, {yaw: s * 35})
  box('brassplate', 0, 4, 17.5, 20, 2, 1)

  bone('trim', ...lug, 'body')
  for (const s of sides) box('brassplate', s * 7.6, lug[1], lug[2], 3, 4, 3)
  bail.slice(1).forEach((b, i) => {
   const at = ([x, along]) => [x, lug[1] + along * sin(tilt), lug[2] + along * cos(tilt)]
   pole('vane', at(bail[i]), at(b), 2, 2)
  })

  bone('helm', 0, 13.5, -2, 'body')
  for (let i = 0; i < 6; i++) box('brassplate', 3 * sin(i * PI / 3), 13.5 + 3 * cos(i * PI / 3), -2, 4, 1, 1, {roll: -i * 60})
  box('castiron', 0, 13.5, -2, 5, 1, 1)
  box('enamel', 0, 13.5, -2, 2, 2, 2)

  // The lid turns about the rear edge of the mouth, away from the launcher.
  bone('bonnet', 0, 16.5, pot + 5.5, 'body')
  drum('castiron', 0, 16.75, pot, 11, 1)
  for (const [w, d] of [[7, 5], [5, 7]]) box('castiron', 0, 17.75, pot, w, 1, d)
  box('brassplate', 0, 18.75, pot, 2, 1, 2)
  box('brassplate', 0, 20, pot, 3, 2, 3)
  bone('launcher', 0, 10, pot, 'body')
  box('mortar', 0, 11.5, pot, 3, 8, 3)

  bone('exhaust_mount', 12.8, 19, pot - 1, 'body')
  bone('whistle', 12.8, 18.4, pot - 1, 'body')
  box('brassplate', 12.8, 18.8, pot - 1, 4, 2, 4, {roll: -30})

  bone('hatch', 0, keg + 6, 18, 'body')
  for (let i = 0; i < 4; i++) box('castiron', 0, keg, 18, 5, 12, 1, {roll: i * 45})
  box('grille', 0, keg, 18.5, 7, 7, 1)
  bone('booster', 0, keg, 12.5, 'body')
  box('iron', 0, keg, 12.5, 7, 5, 5)
  bone('nitro', 0, keg, 12.5, 'booster')
  box('brassplate', 0, keg, 12.5, 5, 3, 4)
  box('nozzle', 0, keg, 15.5, 5, 5, 1)
  for (const s of sides) {
   bone('fin_' + side(s), s * 2, keg, 12.5, 'nitro')
   box('enamel', s * 2, keg, 12.5, 1, 3, 4)
  }

  axleCase(bone, box, 'heart', [0, 4, rear.z], [6, 3, 5])
  for (const s of sides) {
   bone('knuckle_front_' + side(s), s * 11, front.r, -front.z)
   wheel(bone, box, 'wheel_front_' + side(s), 'knuckle_front_' + side(s), s * 11, front.r, -front.z, 2 * front.r, front.w, s, 'gold')
   wheel(bone, box, 'wheel_rear_' + side(s), 'heart', s * 10, rear.r, rear.z, 2 * rear.r, rear.w, s, 'gold')
  }
 },
 // Every clip runs on seconds. The springs answer a push first, the lid and the arch follow one or two beats later.
 moves({shared, steer, drift, rollAbout, rears, knuckles}) {
  const hum = (t, hz) => sin(2 * PI * hz * t)
  // The lid turns about its rear edge, so it opens with positive pitch and can only bounce up from its seat.
  const lid = (p, angle) => p.turn('bonnet', angle)
  const clatter = (p, t, at, angle) => lid(p, angle * abs(ring(t, at, 3.2, 5)))
  const boil = (p, t, angle) => lid(p, angle * abs(hum(t, 3.7)))
  // The arch rocks on its lugs: positive pitch presses the crown down behind the driver.
  const flex = (p, t, at, angle) => p.turn('trim', angle * ring(t, at, 4.2, 6))
  // The cap of the whistle slides up along the slanted spout.
  const cap = (p, height) => p.move('whistle', .5 * height, .87 * height)
  const dip = (p, t, at, depth) => p.move('body', 0, -1.75 * depth * ring(t, at, 2.6, 5.5))
  const flap = (p, angle) => p.turn('hatch', -angle)
  // A knock from below: springs, then arch, then hatch and lid.
  function knock(p, t, at, force) {
   dip(p, t, at, 1.2 * force)
   flex(p, t, at + .04, 2.4 * force)
   flap(p, 7 * force * abs(ring(t, at + .06, 3, 7)))
   clatter(p, t, at + .08, 16 * force)
  }
  // Off the ground the springs let the wheels down by up to one unit; they touch first and the kart sinks onto them.
  function fly(p, height) {
   const droop = min(1, height)
   p.move('heart', 0, height)
   p.move('body', 0, .5 * droop)
   for (const name of [...knuckles, ...rears]) p.move(name, 0, -droop)
  }
  // The hatch swings up past its stop, the booster runs out behind it. `out` and `home` are the seconds of both ends.
  function open(p, t, [up, out], [home, shut], slide = 7.5) {
   flap(p, 104 * hold(t, up, up + .22, shut - .19, shut) + 9 * ring(t, up + .21, 4, 8) + 8 * bounce(t, shut + .05, .05))
   p.move('booster', 0, 0, slide * hold(t, out, out + .24, home, home + .2) + .5 * ring(t, out + .23, 4, 9))
   clatter(p, t, shut, 6)
  }
  function lean(p, s) {
   steer(p, s)
   p.turn('trim', 0, 0, 1.2 * s)
  }
  function slide(p, u, s) {
   drift(p, u, s)
   p.turn('trim', 0, 0, .8 * s)
  }
  return {
   // The water simmers: twice per loop the steam lifts the whistle cap and the lid patters on its seat.
   idle(p, u, t) {
    clatter(p, t, .3, 6)
    clatter(p, t, 1.2, 3.5)
    cap(p, .6 * bounce(t, .32, .14) + .4 * bounce(t, 1.22, .12))
   },
   drive(p, u) {
    lid(p, 2.4 * abs(hum(u, 5)) * (.6 + .4 * hum(u, 2)))
    p.turn('trim', .5 * hum(u, 4))
    cap(p, .2 + .2 * hum(u, 3) - .2 * cos(2 * PI * u))
   },
   reverse(p, u) {
    lid(p, 1.8 * abs(hum(u, 7)) * (.6 + .4 * hum(u, 3)))
    p.turn('trim', .4 * hum(u, 6))
   },
   steer_left: p => lean(p, 1),
   steer_right: p => lean(p, -1),
   drift_left: (p, u) => slide(p, u, 1),
   drift_right: (p, u) => slide(p, u, -1),
   // Two blips and a long pull: the engine rocks the body, the pressure lifts lid and cap, then the rear wheels break loose.
   rev(p, u, t) {
    const pull = t => hold(t, .16, .26, .38, .54) + hold(t, .72, .82, .94, 1.1) + hold(t, 1.28, 1.42, 1.98, 2.2)
    const now = pull(t), late = pull(t - .1)
    p.move('body', 0, -.5 * now + .07 * now * hum(t, 6.3), .35 * now)
    p.turn('body', 0, 0, 1.5 * now + .5 * now * hum(t, 5.6))
    boil(p, t, 10 * late)
    cap(p, .8 * late)
    p.turn('trim', 1.3 * late)
    for (const name of rears) p.turn(name, -720 * smooth((t - 1.34) / 1.06))
   },
   // The hatch opens while the springs load, then the booster shoves the body forward on them.
   boost(p, u, t) {
    const load = hold(t, .06, .3, .34, .42), fire = hold(t, .35, .46, 1.14, 1.36)
    open(p, t, [0, .08], [1.17, 1.48])
    p.move('body', 0, -.9 * load - .2 * fire + .07 * fire * hum(t, 6.3), .6 * load - .8 * fire - .5 * ring(t, 1.2, 2.6, 7))
    p.turn('body', -.7 * fire, 0, .35 * fire * hum(t, 5.6))
    boil(p, t, 5 * fire)
    p.turn('trim', 1.8 * hold(t, .4, .5, 1.14, 1.32))
    flex(p, t, .48, 1.5)
   },
   // The same start, then a second squat: the core slides out of the booster, its fins fold open and the real push comes.
   nitro(p, u, t) {
    const load = hold(t, .06, .3, .34, .42), first = hold(t, .35, .46, .52, .64), squat = hold(t, .5, .66, .7, .78)
    const fire = hold(t, .7, .8, 2.36, 2.7), stage = hold(t, .46, .64, 2.42, 2.66), fins = hold(t, .58, .74, 2.38, 2.54)
    open(p, t, [0, .08], [2.7, 3.02])
    p.move('nitro', 0, 0, 5 * stage + .4 * ring(t, .63, 4, 9))
    for (const s of sides) {
     p.move('fin_' + side(s), s * 2 * fins, 0, 0)
     p.turn('fin_' + side(s), 0, s * (60 * fins + 8 * ring(t, .73, 4, 6)))
    }
    p.move('body', 0, -.9 * load - squat - .3 * fire + .1 * fire * hum(t, 6.3), .6 * load - .4 * first + .8 * squat - 1.1 * fire - .6 * ring(t, 2.5, 2.4, 6))
    p.turn('body', -.4 * first - fire, 0, .5 * fire * hum(t, 5.6))
    boil(p, t, 4 * first + 8 * fire)
    cap(p, .8 * fire)
    p.turn('trim', 2.4 * hold(t, .76, .86, 2.36, 2.6))
    flex(p, t, .84, 1.6)
   },
   // The springs load before the ramp throws the kart; in the air the lid floats up, and it slams after the wheels.
   ramp_jump(p, u, t) {
    const air = (t - .18) / .66
    p.move('body', 0, -1.3 * hold(t, 0, .13, .13, .22))
    fly(p, 12 * arc(air))
    lid(p, 13 * hold(air, .3, .75, .96, 1.06))
    p.turn('trim', -1.4 * hold(air, .3, .7, .95, 1.05))
    knock(p, t, .84, 1)
   },
   // Banana: the tires let go within two frames, the front wheels cross up and the body hangs out until the grip returns.
   spin(p, u, t) {
    const whirl = hold(t, .04, .24, .9, 1.34)
    p.turn('heart', 0, 720 * (1 - (1 - unit(t / 1.34) ** 1.5) ** 2.6))
    for (const name of knuckles) p.turn(name, 0, 24 * whirl)
    p.turn('helm', 0, 0, 80 * whirl)
    p.turn('body', 0, 0, 3.4 * whirl - 3 * ring(t, 1.18, 2.8, 7))
    p.turn('trim', 0, 0, 2 * hold(t, .1, .32, .8, 1.3))
    boil(p, t, 7 * whirl)
    dip(p, t, 1.18, .4)
   },
   slip(p, u, t) {
    shared.slip(p, u)
    const sway = t => t < 0 ? 0 : sin(2 * PI * 2.5 * t / 1.4) * (1 - unit(t / 1.4)) ** 1.4
    p.turn('trim', 0, 0, 2.4 * sway(t - .08) * smooth((1.4 - t) / .2))
    for (const [at, angle] of [[.16, 10], [.44, 7], [.72, 4]]) clatter(p, t, at, angle)
   },
   // Thrown up and rolled over once: upside down the lid and the hatch hang open, on landing both slam.
   launch(p, u, t) {
    const air = t / 1, roll = 360 * smooth(air), hang = (1 - cos(roll * PI / 180)) / 2
    fly(p, 18 * arc(air))
    rollAbout(p, roll, 9)
    lid(p, 34 * hang ** 1.5)
    flap(p, 26 * hang ** 1.5)
    p.turn('trim', -1.6 * hang)
    knock(p, t, 1, 1.05)
    p.turn('body', 0, 0, 3 * ring(t, 1.02, 2.4, 5))
   },
   // Wall: the body runs on against the springs, the kart is thrown back, the arch whips forward and the lid jumps.
   bump(p, u, t) {
    const back = hold(t, .05, .2, .24, .92)
    p.move('heart', 0, 0, 3.5 * back)
    p.move('body', 0, -.5 * bounce(t, .09, .08), -ring(t, .02, 2.8, 5))
    p.turn('body', -3 * ring(t, .02, 2.8, 5), 0, 1.6 * ring(t, .1, 3.2, 5))
    flex(p, t, .06, -1.8)
    clatter(p, t, .1, 26)
    flap(p, 9 * abs(ring(t, .16, 3, 6)))
    cap(p, .8 * bounce(t, .2, .12))
   },
   respawn(p, u, t) {
    const drop = unit(t / .5)
    fly(p, 22 * (1 - drop * drop) + 2.6 * arc((t - .5) / .32) + .7 * arc((t - .82) / .18))
    lid(p, 13 * hold(t, .12, .36, .48, .54))
    p.turn('trim', -1.4 * hold(t, .12, .36, .46, .54))
    knock(p, t, .5, .8)
    knock(p, t, .82, .45)
   },
   // Pressure rattles the lid, a kick pops it open past its stop, the mortar rises leaning forward, fires and slams back.
   item(p, u, t) {
    const up = hold(t, .16, .28, 1.24, 1.4), rise = hold(t, .24, .4, .94, 1.18), shot = ring(t, .66, 2.8, 6)
    boil(p, t, 7 * hold(t, 0, .06, .12, .2))
    lid(p, 80 * up + 14 * ring(t, .27, 3, 7))
    clatter(p, t, 1.4, 9 * smooth((1.6 - t) / .1))
    p.move('launcher', 0, 5 * rise + .7 * ring(t, .39, 4, 9) - 3 * shot)
    p.turn('launcher', -9 * rise)
    dip(p, t, .16, .6)
    p.move('body', 0, -1.4 * shot, 1.1 * shot)
    p.turn('trim', 2.6 * ring(t, .7, 4.2, 6))
   },
   // Three hydraulic hops: the lid stays in the air a moment longer each time. Then the helm whirls and the booster peeks out.
   show_off(p, u, t) {
    for (const at of [.14, .72, 1.3]) {
     p.move('body', 0, -.7 * bounce(t, at - .02, .1) + 2.4 * arc((t - at - .04) / .32))
     dip(p, t, at + .36, .75)
     lid(p, 15 * arc((t - at - .16) / .26))
     clatter(p, t, at + .42, 5)
     p.turn('trim', -1.6 * arc((t - at - .14) / .28))
    }
    p.turn('helm', 0, 0, 360 * smooth((t - .3) / 1.5))
    open(p, t, [1.98, 2.06], [2.5, 2.86], 3)
    p.move('body', 0, 0, -.5 * hold(t, 2.28, 2.36, 2.42, 2.6))
   },
   // Three blasts of the whistle: the cap flies up on the steam, the kettle swells on its springs, the arch waves along.
   finish(p, u, t) {
    for (const [at, long] of [[.16, .3], [.8, .3], [1.44, .5]]) {
     const blast = hold(t, at, at + .09, at + long, at + long + .16)
     p.move('body', 0, -.6 * bounce(t, at - .03, .1) + 1.1 * blast)
     dip(p, t, at + long + .14, .4)
     cap(p, blast * (1 + .2 * hum(t, 6.3)))
     boil(p, t, 6 * blast)
    }
    p.turn('trim', 0, 0, 2.6 * hum(t - .16, 1.5625) * hold(t, .16, .4, 1.9, 2.3))
   },
   hit(p, u, t) {
    const rest = smooth((.5 - t) / .14)
    shared.hit(p, u)
    p.turn('trim', 0, 0, 3 * ring(t, .04, 4.2, 6) * rest)
    lid(p, 13 * abs(ring(t, .05, 3.2, 5)) * rest)
    cap(p, .6 * bounce(t, .14, .1))
   },
   // Breakdown: three coughs, then the pressure goes. The lid hops off its seat and lands askew, the hatch bursts open,
   // swings back and drops from one pin, the springs give and the left front wheel folds under the weight.
   death(p, u, t) {
    for (const [at, force] of [[.04, .9], [.36, .7], [.7, .55]]) {
     dip(p, t, at, .8 * force)
     p.turn('body', 0, 0, 2.6 * force * ring(t, at, 4.6, 6))
     clatter(p, t, at + .06, 12 * force)
     flex(p, t, at + .06, 2 * force)
    }
    const land = unit((t - 1.02) / .42), give = unit((t - 1.16) / .16) ** 2, fold = unit((t - 1.26) / .18) ** 2, shear = unit((t - 1.62) / .12) ** 2
    boil(p, t, 9 * hold(t, .74, .94, 1, 1.04))
    lid(p, 58 * arc((t - 1.02) / .42) + 11 * arc((t - 1.44) / .2) + 4 * arc((t - 1.64) / .14))
    p.turn('bonnet', 0, 13 * smooth(land))
    p.move('bonnet', 0, 2.2 * arc((t - 1.02) / .42))
    cap(p, 1.1 * hold(t, .98, 1.04, 1.3, 1.66))
    flap(p, 74 * arc((t - 1.06) / .5) + 16 * arc((t - 1.56) / .26) + 5 * arc((t - 1.82) / .18))
    p.turn('hatch', 0, 0, 8 * shear + 5 * ring(t, 1.74, 3, 6))
    p.move('hatch', 0, -.9 * shear)
    p.move('body', 0, -1.1 * give + .9 * ring(t, 1.32, 3, 6))
    p.turn('body', 0, 0, -1.4 * give)
    flex(p, t, 1.34, 3)
    p.turn('trim', 2 * give)
    // Folding lifts the hub a little, so the other three wheels stay on the floor.
    p.turn('knuckle_front_left', 0, 9 * fold, 13 * fold + 3 * ring(t, 1.44, 3.5, 7))
    p.move('knuckle_front_left', 0, .33 * fold)
    p.turn('helm', 0, 0, -48 * smooth((t - 1.26) / .4) + 9 * ring(t, 1.62, 2.4, 5))
    p.land()
   }
  }
 }
}
