import {sides} from '../kit.mjs'
import {ramps, clamp, cluster, rim, shade} from '../pigments.mjs'
import {wave, unit, smooth, hold, arc, bounce} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {side} from '../../_build/sides.mjs'
import {wheel, axleCase} from './parts.mjs'

const {sin, cos, abs, PI} = Math
const front = {z: 14, r: 6, w: 4}, rear = {z: 12, r: 6, w: 5}, track = 11
// The hood tapers toward the radiator: its walls, stripes and shoulders all splay by this angle.
const taper = 8

// Urushi: deep red that is lit along its upper edge, sinks into shadow below and carries a broken streak of light.
function urushi(f) {
 const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side * 5, 2)
 if (side === 5) return ramps.scarlet[n > .7 ? 1 : 0]
 if (side === 4) {
  const across = W <= H ? x : y, along = W <= H ? y : x, span = Math.min(W, H)
  if (span > 2 && across === Math.floor(span / 3) && along % 7 < 5) return along % 7 === 2 ? ramps.pink[3] : ramps.scarlet[5]
  return ramps.scarlet[clamp(4.2 - 1.8 * across / span - (n < .2 ? .7 : 0), 5)]
 }
 if (y === 0) return ramps.scarlet[H > 2 ? 5 : 4]
 if (H > 4 && y === 2 && (x + side) % 9 < 5) return (x + side) % 9 === 1 ? ramps.pink[3] : ramps.scarlet[5]
 return ramps.scarlet[clamp(3.9 - 2.8 * y / Math.max(1, H - 1) + (n > .78 ? .6 : n < .22 ? -.6 : 0), 4)]
}
const coats = {
 urushi,
 // Hood wall: a gold line below the lid and a row of slanted cooling louvres.
 louvre(f) {
  const {x, y, W, side} = f
  if (side > 3) return ramps.scarlet[side === 4 ? y % 5 ? 4 : 5 : y % 4 ? 1 : 0]
  if (side % 2) return urushi(f)
  if (y === 1) return ramps.gold[x % 5 ? 3 : 4]
  const slot = (side ? x : W - 1 - x) + (y > 4 ? 1 : 0)
  if (y > 2 && y < 7 && slot > 3 && slot < 15) return slot % 3 === 0 ? ramps.ink[0] : slot % 3 === 1 ? ramps.scarlet[y < 5 ? 5 : 4] : ramps.scarlet[2]
  return urushi(f)
 },
 // Racing stripe: jade with a broken streak of light.
 racing(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return urushi(f)
  return ramps.jade[x === 1 && y % 7 < 5 ? 5 : cluster(x, y, W, H, 3) < .25 ? 3 : 4]
 },
 crest(f) {
  if (f.side === 4 && f.x === 1 || f.side === 1) return ramps.gold[f.y % 5 ? 4 : 5]
  return urushi(f)
 },
 // Fender: a gold bead runs along the rim, so the sweep is drawn in one line from the side; black below.
 fender(f) {
  if (f.side === 5) return ramps.ink[(f.x + f.y) % 3 ? 1 : 2]
  if (f.side < 4) return ramps.gold[f.x % 4 ? 3 : 4]
  return urushi(f)
 },
 // Radiator: a gold shell around upright bars with the stove fire behind them.
 radiator(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return side === 3 ? shade('iron', 2, f) : shade('gold', side === 4 ? 4 : 2, f)
  const edge = rim(f)
  if (edge === 0) return ramps.gold[x === 0 || y === 0 ? 5 : 3]
  if (x % 2) return ramps.iron[y === 1 ? 4 : y < H / 2 ? 3 : 1]
  const heat = Math.hypot((x + .5 - W / 2) * .9, (y + .5 - H * .62) * .75)
  return heat < 1.4 ? ramps.ember[3] : heat < 2.6 ? ramps.ember[1] : ramps.lamp[clamp(6.4 - heat, 5)]
 },
 // Lantern lamp: a wide and a tall slab make a round glow in a gold ring.
 lens(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return side === 3 ? ramps.gold[2] : ramps.gold[f.y % 2 ? 3 : 4]
  if (W > H ? x === 0 || x === W - 1 : y === 0 || y === H - 1) return ramps.gold[x + y < 5 ? 5 : 3]
  return Math.hypot(x + .5 - W / 2, y + .5 - H / 2) < 1.2 ? ramps.ember[3] : ramps.lamp[5]
 },
 // Windshield: brass frame, clear glass and two slanted glints.
 glass(f) {
  if (rim(f) === 0) return ramps.gold[f.y ? 3 : 5]
  const slant = f.x + f.y
  return slant === 5 || slant === 6 && f.y < 3 || slant === 11 ? ramps.linen[5] : undefined
 },
 // Upper hatch plate with a round tail lamp at each end.
 taillamps(f) {
  const {x, y, W, side} = f, from = Math.min(x, W - 1 - x)
  if (side !== 3 || from > 2 || y > 2) return urushi(f)
  return from === 1 && y === 1 ? ramps.lamp[4] : from === 1 || y === 1 ? ramps.lamp[2] : ramps.gold[3]
 },
 // Lower hatch plate with the number plate: ink strokes on cream in a gold frame.
 plate(f) {
  const {x, y, W, H, side} = f
  if (side !== 3 || x < 1 || x > W - 2 || y > H - 1) return urushi(f)
  if (x === 1 || x === W - 2 || y === 0 || y === H - 1) return ramps.gold[y ? 3 : 5]
  return x % 3 === 1 ? ramps.linen[5] : (x + 2 * y) % 5 === 0 ? ramps.linen[4] : ramps.ink[1]
 },
 // Spare wheel seen from above: tread outside, a cream hoop and a dark well.
 spare(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return ramps.iron[(x + y) % 2 ? 1 : 3]
  const out = Math.hypot(x + .5 - W / 2, y + .5 - H / 2)
  return out > 3.7 ? ramps.iron[(x + y) % 2 ? 2 : 3] : out > 2.1 ? ramps.dough[x + y < (W + H) / 2 ? 4 : 3] : ramps.ink[(x + y) % 2]
 },
 // Flexible brass pipe: narrow rings across its length.
 flex: f => ramps.gold[f.side % 2 || f.side > 3 ? (f.x % 2 ? 1 : f.side === 5 ? 2 : 4) : 2],
 // Teapot on the radiator: brass belly, a dark seam below the lid.
 teapot(f) {
  if (f.side < 4 && f.y === 1) return ramps.gold[0]
  if (f.side === 4 && f.x === 1 && f.y === 1) return ramps.scarlet[4]
  return ramps.gold[f.side === 4 || f.y === 0 ? 4 : f.x ? 3 : 5]
 }
}

// Soft springs: a jolt at `at` seconds sends the body down first, then it swings about twice a second until it is calm.
const spring = (t, at, fade = 3.6) => ring(t, at, 1.9, fade)
// A lid that was thrown up falls shut and hops a little lower each time.
const flap = (t, at, hz = 3, fade = 5) => abs(ring(t, at, hz, fade))
// Brings what still rings to rest over the last tenth of a clip.
const calm = u => 1 - smooth((u - .88) / .12)

export default {
 id: 'lacquer_roadster',
 story: 'A long red-lacquer roadster with jade racing stripes and a bamboo spoiler. It was built for the festival race down the mountain road and still smells faintly of the incense on its dash.',
 role: 'Kart', health: 34, collision: {width: 1.4, height: 1}, seat: [0, .55, .25],
 front, rear, wheelTurns: [1, 1], coats, cutouts: ['glass'],
 build({bone, box}) {
  // Plates that follow a wheel: `a` is the angle from the top toward the front.
  const arch = (x, z, a) => box('fender', x, 6 + 7.9 * cos(a * PI / 180), z - 7.9 * sin(a * PI / 180), 6, 1, 6, {pitch: -a})
  // The front beam and the rear axle run one unit below the frame: that gap is the travel of the springs.
  bone('heart', 0, 0, 0, null)
  box('iron', 0, 5, -front.z, 16, 2, 2)
  bone('body', 0, 7, 0)
  box('iron', 0, 8, -.5, 11, 2, 35)
  // Radiator and hood walls.
  box('radiator', 0, 12.5, -18.5, 9, 13, 2)
  box('brassplate', 0, 19.2, -18.5, 7, 1, 2)
  for (const s of sides) box('louvre', s * 5.2, 12.5, -9.5, 1, 9, 17, {yaw: s * taper})
  // Scuttle in front of the cockpit; the legs of the rider fit below it.
  box('crest', 0, 18, -3.8, 3, 1, 6, {pitch: -8})
  for (const s of sides) {
   box('racing', s * 3.35, 17.5, -3.8, 3, 1, 6, {yaw: s * taper, pitch: -8})
   box('urushi', s * 5.5, 16.6, -3.8, 3, 1, 6, {yaw: s * taper, pitch: -8, roll: s * -40})
  }
  box('iron', 0, 12, -7.5, 10, 8, 1)
  box('brassplate', 0, 15.5, -1.8, 10, 3, 1)
  // Cockpit with cut-down sides.
  box('cushion', 0, 9, 3, 9, 2, 7)
  box('cushion', 0, 13, 7, 9, 7, 2)
  for (const s of sides) {
   box('urushi', s * 6.4, 10, 3.5, 1, 6, 10)
   box('jadeplate', s * 6.4, 13.8, 3.5, 2, 1, 10, {pitch: 8})
  }
  // Rounded tail around the hidden booster.
  box('iron', 0, 11.5, 8.5, 11, 7, 1)
  for (const s of sides) {
   box('urushi', s * 6, 11, 13, 1, 7, 9, {yaw: s * -6})
   box('urushi', s * 5.2, 15, 12.8, 3, 1, 9, {roll: s * -40, pitch: 8, yaw: s * -6})
  }
  box('urushi', 0, 16.3, 9.8, 9, 1, 4)
  box('urushi', 0, 15.6, 14.6, 9, 1, 7, {pitch: 16})
  // Fenders sweep over the wheels and run into the bamboo running boards.
  for (const s of sides) {
   for (const a of [60, 22, -16]) arch(s * 10.5, -front.z, a)
   box('fender', s * 10.5, 10.6, -6.9, 6, 1, 7, {pitch: 48})
   box('fender', s * 10.5, 7.1, -3, 6, 1, 5, {pitch: 28})
   box('plank', s * 10.5, 6, 2, 5, 1, 7)
   for (const a of [44, 4, -36]) arch(s * 11, rear.z, a)
  }
  // Outside headers: three brass pipes on each side bend from the hood into the fender, behind the steered wheel.
  for (const s of sides) for (const z of [-7.8, -5.3, -2.8]) box('flex', s * 7.2, 12.6, z, 6, 2, 2, {roll: s * -50})
  bone('windshield', 0, 18, -2.5, 'body')
  box('glass', 0, 20.5, -2.5, 11, 6, 0, {pitch: 24, pivot: [0, 18, -2.5]})
  for (const s of sides) box('brassplate', s * 5.5, 20.5, -2.5, 1, 6, 1, {pitch: 24, pivot: [s * 5.5, 18, -2.5]})
  for (const s of sides) {
   bone('lamp_' + side(s), s * 8.8, 13.5, -18, 'body')
   box('lens', s * 8.8, 15.8, -19, 5, 3, 3)
   box('lens', s * 8.8, 15.8, -18.6, 3, 5, 3)
   box('urushi', s * 8.8, 15.8, -16.6, 3, 3, 2)
  }
  // The spare wheel lies on the tail deck.
  bone('trim', 0, 16.4, 13, 'body')
  for (const [w, d] of [[9, 5], [5, 9], [7, 7]]) box('spare', 0, 16.8, 13.4, w, 2, d, {pitch: 16})
  box('brassplate', 0, 17.8, 13.7, 2, 1, 2, {pitch: 16})
  bone('helm', 0, 16, -.3, 'body')
  for (const s of sides) box('brassplate', 0, 16 + s * 3, -.3, 5, 1, 1)
  for (const s of sides) box('brassplate', s * 3, 16, -.3, 1, 5, 1)
  box('enamel', 0, 16, -.3, 5, 2, 1)
  // Hatch: two plates that round off the tail. The booster, its nitro core and the fins rest behind it.
  const by = 11, bz = 12
  bone('hatch', 0, 14.6, 17.6, 'body')
  box('taillamps', 0, 13, 18.2, 10, 4, 1, {pitch: -22})
  box('plate', 0, 9.3, 18.9, 10, 5, 1)
  bone('booster', 0, by, bz, 'body')
  box('iron', 0, by, bz, 7, 5, 5)
  bone('nitro', 0, by, bz, 'booster')
  box('brassplate', 0, by, bz, 5, 3, 4)
  box('nozzle', 0, by, bz + 3, 5, 5, 1)
  for (const s of sides) {
   bone('fin_' + side(s), s * 2, by, bz, 'nitro')
   box('enamel', s * 2, by, bz, 1, 3, 4)
  }
  // Hood: a crest with the gold line, two jade stripes and two rounded shoulders, hinged above the radiator.
  bone('bonnet', 0, 18.1, -17.2, 'body')
  box('crest', 0, 17.6, -11.7, 3, 1, 11)
  for (const s of sides) {
   box('racing', s * 2.3, 17.1, -11.7, 3, 1, 11, {yaw: s * taper})
   box('urushi', s * 4.4, 16.2, -11.7, 3, 1, 11, {yaw: s * taper, roll: s * -40})
  }
  bone('launcher', 0, 9, -11, 'body')
  box('brassplate', 0, 11.5, -11, 3, 6, 3)
  bone('exhaust_mount', -4, 6, 19.5, 'body')
  box('flex', -4, 6, 16.8, 2, 2, 3)
  // The radiator cap is a little brass teapot; its spout is the steam whistle.
  bone('whistle', 0, 19.7, -18.5, 'body')
  box('teapot', 0, 21, -18.5, 3, 3, 3)
  box('brassplate', 0, 21, -20.5, 1, 1, 2, {pitch: 30})
  axleCase(bone, box, 'heart', [0, 5, rear.z], [16, 2, 3])
  for (const s of sides) {
   bone('knuckle_front_' + side(s), s * track, front.r, -front.z)
   wheel(bone, box, 'wheel_front_' + side(s), 'knuckle_front_' + side(s), s * track, front.r, -front.z, 12, front.w, s, 'dough')
   wheel(bone, box, 'wheel_rear_' + side(s), 'heart', s * track, rear.r, rear.z, 12, rear.w, s, 'dough')
  }
 },
 moves({drift, deploy, rollAbout, pump, rears, knuckles}) {
  const lid = (p, angle) => p.turn('bonnet', -angle)
  const lamps = (p, pitch, roll) => { for (const s of sides) p.turn('lamp_' + side(s), pitch, 0, roll) }
  // In the air the wheels and the rear axle hang from their springs.
  const droop = (p, amount) => { for (const name of [...knuckles, ...rears, 'axle_case']) p.move(name, 0, -amount) }
  // The teapot on the radiator boils over: it trembles on its rim.
  const boil = (p, u, cycles, amount) => {
   p.turn('whistle', 0, 0, 5 * amount * wave(u, 0, cycles))
   p.move('whistle', 0, .3 * amount * abs(wave(u, 0, cycles)))
  }
  const slide = (p, u, s) => {
   drift(p, u, s)
   const work = wave(u, 0, 2)
   for (const name of knuckles) p.turn(name, 0, 2.5 * s * work)
   p.turn('helm', 0, 0, 8 * s * work)
   p.turn('body', 0, 0, .6 * s * wave(u, .1, 2))
  }
  return {
   // The teapot simmers in two short bursts; driving keeps it and the lamps trembling.
   idle(p, u) {
    boil(p, u, 14, .5 * hold(u, .08, .2, .3, .44) + .8 * hold(u, .56, .68, .76, .92))
   },
   drive(p, u) {
    boil(p, u, 8, .4)
    lamps(p, .7 * wave(u, 0, 4), 0)
   },
   reverse(p, u) {
    boil(p, u, 12, .3)
   },
   // A drift is held with small corrections at the wheel. Its charge brings the teapot to the boil.
   drift_left: (p, u) => slide(p, u, 1),
   drift_right: (p, u) => slide(p, u, -1),
   spark_1: (p, u) => boil(p, u, 12, .7),
   spark_2(p, u) {
    boil(p, u, 14, 1.5)
    lamps(p, 1.5 * wave(u, 0, 14), 0)
   },
   // Three throttle blips: the engine twists the body on its springs and blows the hood up. Then the rear wheels break loose.
   rev(p, u, t) {
    const blip = pump(u, .1, .14) + pump(u, .34, .14) + pump(u, .58, .2), loose = hold(u, .76, .84, .92, 1), buzz = wave(u, 0, 16)
    const twist = spring(t, .28, 5) + spring(t, .86, 5) + 1.3 * spring(t, 1.46, 4)
    p.turn('body', 1.1 * loose, 0, (2.6 * twist + .5 * blip * buzz) * calm(u))
    p.move('body', 0, -.5 * blip - .3 * loose + .1 * loose * buzz)
    lid(p, 6 * blip + 3 * blip * buzz + (4 * flap(t, 1.88, 4) + 2 * loose * abs(buzz)) * calm(u))
    lamps(p, 2 * blip * buzz, 0)
    boil(p, u, 16, 1.4 * blip + .6 * loose)
    for (const name of rears) p.turn(name, -720 * smooth((u - .78) / .22))
   },
   // The tail opens while the body squats, the fire throws it forward and the springs ring out once it is gone.
   boost(p, u, t) {
    const open = hold(u, 0, .16, .83, .98), out = hold(u, .08, .25, .76, .92), load = hold(u, .04, .19, .22, .33), fire = hold(u, .22, .36, .7, .84)
    deploy(p, open + .07 * bounce(u, .19, .05), out)
    const after = spring(t, 1.16, 5) * calm(u), buzz = wave(u, 0, 11)
    p.move('body', 0, -.9 * load - .2 * fire - .7 * after, -.5 * load + .8 * fire)
    p.turn('body', -.9 * load + 1.3 * fire - 1.6 * after, 0, .25 * fire * buzz)
    lid(p, fire * (2 + buzz))
    lamps(p, -2 * load + fire * buzz, 0)
    boil(p, u, 11, fire)
   },
   // Two stages: the booster, then the core with its fins. The body squats before each push.
   nitro(p, u, t) {
    const open = hold(u, 0, .08, .92, 1), out = hold(u, .03, .12, .87, .95), stage = hold(u, .13, .23, .77, .87)
    const small = hold(u, .105, .17, .68, .8), fire = hold(u, .21, .3, .73, .84), load = hold(u, .02, .09, .1, .14) + 1.2 * hold(u, .14, .2, .21, .26)
    deploy(p, open + .07 * bounce(u, .1, .03), out)
    p.move('nitro', 0, 0, 5 * stage)
    for (const s of sides) {
     p.move('fin_' + side(s), s * 2 * stage, 0, 0)
     p.turn('fin_' + side(s), 0, s * (60 * stage + 5 * fire * wave(u, 0, 21)))
    }
    const thrust = .4 * small + .6 * fire, after = spring(t, 2.4) * calm(u), buzz = wave(u, 0, 21)
    p.move('body', 0, -.8 * load - .3 * thrust + .15 * thrust * wave(u, 0, 6) - .8 * after, -.5 * load + .8 * thrust)
    p.turn('body', -.9 * load + 1.6 * thrust - 1.8 * after, 0, .35 * thrust * buzz + .5 * thrust * wave(u, .1, 5))
    lid(p, fire * (3 + 1.5 * buzz))
    lamps(p, -2 * load + 1.5 * thrust * buzz, 0)
    boil(p, u, 21, 1.5 * thrust)
   },
   // The springs load, stretch in the air with the wheels hanging, and take the whole landing: the tires stay down.
   ramp_jump(p, u, t) {
    const load = bounce(u, .07, .07), air = hold(u, .11, .2, .56, .63), down = spring(t, .85) * calm(u)
    p.move('heart', 0, 13 * arc((u - .12) / .5))
    droop(p, air)
    p.move('body', 0, -1.2 * load + .5 * air - 2 * down)
    p.turn('body', -.8 * load - 1.6 * down)
    lid(p, 7 * hold(u, .16, .34, .5, .62) + 9 * flap(t, .9) * calm(u))
    p.turn('hatch', -8 * hold(u, .2, .4, .52, .64) - 7 * flap(t, .92) * calm(u))
    lamps(p, 5 * ring(t, .87, 4) * calm(u), 0)
    p.turn('whistle', 0, 0, 12 * ring(t, .87, 4) * calm(u))
   },
   // Banana: two whole turns that whip round and run out. The body hangs outward and swings back when the tires grip.
   spin(p, u, t) {
    const tilt = hold(u, 0, .16, .56, .82), grip = spring(t, 1.05, 4) * calm(u)
    p.turn('heart', 0, 720 * smooth(unit(u / .92) ** .62))
    p.turn('body', 0, 0, 4.5 * tilt - 3 * grip)
    p.move('body', 0, -.4 * tilt - .5 * grip)
    for (const name of knuckles) p.turn(name, 0, -16 * tilt * wave(u, .1, 2))
    p.turn('helm', 0, 0, 70 * tilt * wave(u, .1, 2))
    lid(p, 5 * tilt + 4 * flap(t, 1.2) * calm(u))
    p.turn('hatch', -14 * tilt - 4 * flap(t, 1.25) * calm(u))
    p.turn('whistle', 0, 0, 8 * tilt)
   },
   // Oil: the tail steps out left and right, the wheels catch it and the body rolls after each swing.
   slip(p, u) {
    const decay = (1 - unit(u)) ** 1.4, sway = lag => u < lag ? 0 : sin(5 * PI * (u - lag)) * decay
    p.turn('heart', 0, 24 * sway(0))
    p.move('heart', 1.5 * sin(2.5 * PI * u) * decay)
    p.turn('body', 0, 0, 5 * sway(.06))
    p.move('body', 0, -.5 * abs(sway(.06)))
    for (const name of knuckles) p.turn(name, 0, -18 * sway(.02))
    p.turn('helm', 0, 0, 50 * sway(.02))
    lid(p, 4 * abs(sway(.12)))
    p.turn('whistle', 0, 0, 12 * sway(.12))
   },
   // Thrown up by an item: one barrel roll with loose lids and hanging wheels, then a deep landing.
   launch(p, u, t) {
    const air = u / .56, float = hold(u, .04, .16, .48, .57), down = spring(t, 1) * calm(u)
    p.move('heart', 0, 18 * arc(air))
    rollAbout(p, 360 * smooth(air), 9)
    droop(p, hold(u, .06, .16, .48, .56))
    p.move('body', 0, .5 * float - 2 * down)
    p.turn('body', -.8 * down, 0, 4 * spring(t, 1.06, 3) * calm(u))
    p.turn('helm', 0, 0, 60 * ring(t, .1, 1, 1.5) * calm(u))
    lid(p, 16 * float + 12 * flap(t, 1.04) * calm(u))
    p.turn('hatch', -18 * float - 10 * flap(t, 1.06) * calm(u))
    lamps(p, 6 * ring(t, 1.02, 4) * calm(u), 0)
    p.turn('whistle', 0, 0, 16 * ring(t, 1.02, 4) * calm(u))
   },
   // Wall: stopped dead. The body dives on its springs, the lamps nod and the hood claps a beat later.
   bump(p, u, t) {
    const jolt = spring(t, 0) * calm(u), shake = ring(t, .05, 4.5) * calm(u)
    p.move('heart', 0, 0, 3.5 * hold(u, 0, .12, .16, .8))
    p.move('body', 0, -1 * jolt, -1.2 * jolt)
    p.turn('body', -4 * jolt, 0, 1.6 * shake)
    lamps(p, -9 * shake, 0)
    lid(p, 20 * flap(t, .14, 2.8, 3.6) * calm(u))
    p.turn('hatch', -12 * flap(t, .18, 3) * calm(u))
    p.turn('whistle', -14 * shake)
    p.turn('helm', 0, 0, 18 * shake)
   },
   // Dropped back onto the track: one soft hop, the body still swinging after the wheels have settled.
   respawn(p, u, t) {
    const fall = unit(u / .3), down = (spring(t, .54) + .5 * spring(t, .86)) * calm(u)
    p.move('heart', 0, 22 * (1 - fall * fall) + 1.8 * arc((u - .3) / .18))
    droop(p, 1 - smooth((u - .22) / .08) + .6 * hold(u, .32, .37, .42, .48))
    p.move('body', 0, .5 - .5 * smooth((u - .24) / .07) - 2 * down)
    p.turn('body', -1.4 * down)
    lid(p, 10 * (1 - smooth((u - .22) / .09)) + 10 * flap(t, .6) * calm(u))
    p.turn('hatch', -8 * flap(t, .62) * calm(u))
    lamps(p, 5 * ring(t, .56, 4) * calm(u), 0)
    p.turn('whistle', 0, 0, 14 * ring(t, .56, 4) * calm(u))
   },
   // The hood rises, the launcher follows, fires with a kick that runs through the car, and both sink back.
   item(p, u, t) {
    const open = hold(u, 0, .2, .76, .93), rise = hold(u, .14, .32, .62, .78), kick = bounce(u, .44, .04), after = spring(t, .69) * calm(u)
    lid(p, 74 * open + 5 * bounce(u, .21, .06) - 9 * ring(t, .7, 3.5) * open + 3 * bounce(u, .965, .03))
    p.move('launcher', 0, 5 * rise - 1.8 * kick)
    p.turn('launcher', 10 * rise)
    p.move('body', 0, -1.2 * after)
    p.turn('body', -1.6 * after)
    lamps(p, 5 * ring(t, .7, 4) * calm(u), 0)
   },
   // Lowrider: it pumps itself up, bows to the floor and tips its hood, rocks from side to side and flashes the booster.
   show_off(p, u, t) {
    const up = hold(u, .02, .11, .15, .24), bow = hold(u, .17, .29, .47, .6), rock = hold(u, .56, .62, .7, .78)
    const drop = spring(t, .84, 4) * hold(u, .28, .29, .5, .6), tease = hold(u, .67, .75, .85, .95), rest = spring(t, 2.5, 5) * calm(u)
    p.move('body', 0, 1.8 * up + 1.1 * bow + .7 * rock - .5 * drop - .6 * rest)
    p.turn('body', -7 * bow - 1.2 * drop - .8 * rest, 0, 4.5 * rock * sin(2 * PI * (u - .56) / .15))
    lid(p, 34 * hold(u, .3, .37, .43, .52) + 4 * flap(t, 1.56) * hold(u, .5, .52, .6, .7))
    p.turn('helm', 0, 0, 360 * smooth((u - .06) / .5))
    boil(p, u, 21, 1.5 * hold(u, .32, .38, .42, .5))
    deploy(p, tease, .45 * hold(u, .7, .765, .82, .9))
   },
   // Three blasts on the teapot. Each one lifts the car on its springs, the last one opens the hood.
   finish(p, u, t) {
    const blast = hold(u, .04, .1, .16, .27) + hold(u, .32, .38, .44, .55) + 1.3 * hold(u, .6, .66, .76, .88), buzz = wave(u, 0, 16)
    p.move('body', 0, 1.1 * blast - .4 * (spring(t, .6, 6) + spring(t, 1.28, 6) + spring(t, 2.05, 6)) * calm(u))
    p.turn('body', 0, 0, .3 * blast * buzz)
    p.move('whistle', 0, .7 * blast + .3 * blast * abs(buzz))
    p.turn('whistle', 0, 0, 7 * blast * buzz)
    lid(p, 3 * blast + 14 * hold(u, .62, .7, .76, .88) + blast * buzz)
    lamps(p, 1.5 * blast * buzz, 0)
   },
   hit(p, u, t) {
    const knock = ring(t, 0, 4, 7) * calm(u)
    p.turn('heart', 0, 4 * knock)
    p.turn('body', -1.5 * knock, 0, 6 * knock)
    p.move('body', 0, -.6 * knock)
    lid(p, 12 * flap(t, .05, 4.5, 7) * calm(u))
    p.turn('hatch', -8 * flap(t, .07, 4.5, 7) * calm(u))
    lamps(p, 6 * ring(t, .03, 6, 7) * calm(u), 0)
    p.turn('whistle', 0, 0, -14 * knock)
   },
   // The engine coughs three times, then the left front wheel folds and the body falls onto that corner. The hatch
   // breaks off its hinge and drops flat behind the tail, the hood stays ajar.
   death(p, u, t) {
    const cough = bounce(t, .2, .1) + bounce(t, .52, .1) + 1.4 * bounce(t, .9, .12), choke = 1 - smooth(t / 1.05)
    const fall = unit((t - 1.02) / .22) ** 2, thud = ring(t, 1.24, 3, 5)
    p.move('body', 0, -.5 * cough - .7 * fall - .5 * thud)
    p.turn('body', -1.9 * fall - .7 * thud, 0, 1.4 * wave(t, 0, 5) * choke * cough - 3 * fall - 1.4 * thud)
    p.move('knuckle_front_left', 0, .5 * fall)
    p.turn('knuckle_front_left', 0, -20 * fall, 30 * fall - 4 * thud)
    p.turn('knuckle_front_right', 0, -14 * fall)
    p.turn('helm', 0, 0, -50 * fall + 20 * thud)
    lid(p, 9 * cough + 14 * fall + 16 * flap(t, 1.24, 2.4, 4))
    lamps(p, 3 * cough - 7 * ring(t, 1.24, 4), 0)
    p.turn('lamp_left', -10 * fall, -16 * fall)
    p.turn('hatch', -9 * cough)
    // Free of the body the hatch follows the world: out, down with gravity, one hop, flat on its inner face.
    const free = unit((t - 1.3) / .4), hop = arc((t - 1.7) / .22)
    if (free) {
     const hinge = p.world('body', [0, 14.6, 17.6]), rest = [1.5, .6, 21.6], pace = [smooth(free), free ** 2, smooth(free * 1.6)]
     const at = p.local('body', hinge.map((v, i) => v + (rest[i] - v) * pace[i] + (i === 1 ? 1.6 * hop : 0)))
     p.level('hatch', -80 * smooth(free) - 1.9 * (1 - free) + 7 * hop, 9 * free, -3 * (1 - free))
     p.move('hatch', at[0], at[1] - 14.6, at[2] - 17.6)
    }
    p.turn('whistle', 0, 0, 8 * wave(t, 0, 6) * cough - 14 * fall + 12 * thud)
   }
  }
 }
}
