import {sides} from '../kit.mjs'
import {wave, unit, smooth, hold, arc, bounce, hit, death} from '../beats.mjs'
import {blow} from '../gait.mjs'
import {ring as rung} from '../limbs.mjs'
import {ramps, grain, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, PI, max, min} = Math
const radians = degrees => degrees * PI / 180

// Pale piglet skin and strong amber tea, both between the ramps of the pack. Index 0 is darkest.
const skin = ['a8525e', 'c96f79', 'df8c92', 'eea6a8', 'f7bfbd', 'ffd9d3']
const amber = ['7c3510', '9c4a16', 'b9611f', 'd07c2e', 'e59d48', 'f6c67c']

const blush = 'ea7486'

// Drops of tea wait below the surface until something splashes.
const drops = [[-3.5, 6, -5], [3, 6, -5.2], [5, 6, 1], [-5.2, 6, 3.2], [.5, 6, 5]], puddle = [0, 3.3, 0]

// Eight upright panels whose outer faces meet at the corners. The diagonal ones sit a quarter unit lower,
// so the tops of two neighbors never share a plane, and they may wear a coat of their own.
function ring(box, y, out, [w, h, d], paint, corner = paint) {
 for (let i = 0; i < 8; i++) {
  const angle = i * 45, r = out - d / 2
  box(i % 2 ? corner : paint, -r * sin(radians(angle)), y + h / 2 - i % 2 * .25, -r * cos(radians(angle)), w, h, d, {yaw: angle})
 }
}

// Skin: a quiet field with a few short bristles, a lit upper edge and a soft shadow at the hem.
function hide(f, base = 3, {strokes = .1, edges = true} = {}) {
 const {x, y, W, H, side} = f, n = hash(x, y >> 1, side * 17 + W)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (edges && side < 4) {
  if (y === 0 && H > 2) tone = base + 1
  else if (y === H - 1 && H > 3) tone = base - 1
 }
 return skin[max(0, min(5, side === 5 ? tone - 1 : tone))]
}
// Glazed porcelain: a bright upper edge, a warm shadow toward the foot and hardly any grain.
function glaze(f, base = 4) {
 const {x, y, W, H, side} = f, n = hash(x >> 1, y >> 1, side * 5 + W)
 if (side === 4) return ramps.linen[5]
 if (side === 5) return ramps.linen[n > .6 ? 2 : 1]
 if (y === 0 && H > 1) return ramps.linen[5]
 if (y === H - 1 && H > 2) return ramps.linen[n > .7 ? 3 : 2]
 return ramps.linen[n > .86 ? base - 1 : base]
}

// A square wave that runs around the cup without a break: four columns make one turn, two panels make three.
function meander(f, shift) {
 const {x, y, side} = f
 if (side === 3) return ramps.linen[y ? 3 : 4]
 if (side > 3) return ramps.linen[side === 4 ? 5 : 2]
 const line = [true, y === 0, true, y === 2][(x + shift) % 4]
 return side === 1 && line ? ramps.jade[y === 0 ? 5 : 4] : ramps.jade[y === 0 ? 2 : 1]
}

export default {
 id: 'teacup_piglet',
 story: 'A piglet small enough to sleep in a teacup, and it insists on doing so. It hops the cup across the floor rather than climb out.',
 role: 'Juvenile', health: 8, collision: {width: .9, height: 1.1}, yaw: .52, pitch: .36,
 build({bone, box}) {
  // The cup: a gold foot ring, a floor and two hollow steps that widen toward the gold rim. A jade belt lies on the wall.
  bone('heart', 0, 0, 0, null)
  ring(box, 0, 4.83, [4, 1, 2], 'foot')
  box('floor', 0, 1.3, 0, 9, 1, 5)
  box('floor', 0, 1, 0, 3, 1, 9)
  ring(box, .9, 6.04, [5, 3, 2], 'belly', 'twig')
  ring(box, 3.6, 7.2, [6, 4, 1], 'wall')
  ring(box, 4.3, 7.5, [6, 3, 1], 'band', 'bandnext')
  ring(box, 7.4, 7.8, [6, 1, 1], 'gild')
  // The handle on the left side is half an octagon of bars with a gold thumb rest.
  box('grip', 8.35, 6.4, 0, 3, 1, 2)
  box('grip', 9.8, 5.8, .3, 2, 1, 2, {roll: -45})
  box('grip', 10.4, 4.6, 0, 1, 2, 2)
  box('grip', 9.8, 3.4, .3, 2, 1, 2, {roll: 45})
  box('grip', 7.6, 2.8, 0, 4, 1, 2)
  box('gild', 8.6, 7.1, -.1, 2, 1, 1)
  // Tea is a thin sheet, so the piglet can dive through it. It stays level while the cup tips.
  bone('tea', 0, 7.2, 0)
  ring(box, 7.05, 6.7, [6, 0, 3], 'tea')
  box('pool', 0, 7.3, 0, 8, 0, 8)
  for (const [i, spot] of drops.entries()) {
   bone('spark_drop_' + i, ...spot)
   box('drop', ...spot, 1, 1, 1)
  }
  // The puddle that runs out at death waits inside the cup, too.
  bone('spark_puddle', ...puddle)
  box('spill', 0, 3.3, 0, 10, 0, 6)
  for (const s of sides) box('spill', 0, 3.3, s * 4, 6, 0, 2)

  bone('piglet', 0, 5, 0)
  // Only the shoulders and the curly tail rise out of the tea.
  bone('torso', 0, 8.65, .8, 'piglet')
  box('skin', 0, 7.2, .8, 7, 6, 6)
  for (const s of sides) box('skin', s * 3.7, 7.2, .5, 3, 3, 4, {roll: -s * 14})
  bone('tail', 0, 7.4, 4, 'torso')
  box('curl', 0, 8.2, 4.5, 1, 3, 1, {pitch: 12})
  box('curl', .6, 9.7, 4.9, 2, 1, 1, {roll: 10})
  box('curl', 1.4, 9, 5.2, 1, 1, 1)

  // The head is a stack of layers, widest at the cheeks, so it looks round from every side.
  bone('head', 0, 8.8, .4, 'piglet')
  box('jowl', 0, 10.1, -1.1, 10, 3, 5)
  box('nape', 0, 10.9, 1.6, 8, 3, 5)
  box('face', 0, 12.8, -.3, 9, 3, 6)
  box('skin', 0, 14.5, -.3, 7, 1, 5)
  box('muzzle', 0, 10.6, -4.4, 4, 3, 2)
  box('snout', 0, 10.3, -5.7, 5, 3, 1)
  box('bridge', 0, 12.3, -4.1, 3, 1, 2)
  bone('eyes', 0, 12.6, -3.2, 'head')
  for (const s of sides) box('bead', s * 3, 12.6, -3.2, 2, 2, 1)
  bone('lids', 0, 12.6, -3.2, 'head')
  for (const s of sides) box('lid', s * 3, 12.6, -1.9, 2, 2, 1)
  bone('jaw', 0, 8.9, -3.2, 'head')
  box('chin', 0, 8.6, -4.3, 3, 1, 2)
  for (const s of sides) {
   // Lop ears: a broad upright base and a pointed flap that folds forward over the brow.
   bone('ear_' + side(s), s * 3.4, 14, .3, 'head')
   box('ear', s * 4.1, 15, .3, 3, 2, 1, {roll: -s * 18})
   bone('tip_' + side(s), s * 4.3, 15.9, .2, 'ear_' + side(s))
   box('flap', s * 4.3, 15.6, -1.1, 4, 1, 3, {pitch: -22, roll: -s * 18})
   box('flap', s * 4.6, 14.4, -3.1, 2, 1, 2, {pitch: -60, roll: -s * 18})
  }
  // One tea leaf with its stem lies across the crown and its tip nods over the forehead.
  bone('leaf', 0, 15, .8, 'head')
  box('leaf', 0, 15.5, .4, 3, 1, 4, {yaw: 16, pitch: 6})
  box('stem', .8, 16, 2.8, 1, 1, 2, {yaw: 16, pitch: -30})
  bone('leaf_tip', -.4, 15.7, -1.4, 'leaf')
  box('leaf', -.7, 15.5, -2.4, 2, 1, 2, {yaw: 16, pitch: -16})

  for (const s of sides) {
   // The arms lie on the rim beside the face and the trotters hang down outside.
   const lean = radians(52), turn = {yaw: -s * 52}, out = r => [s * r * sin(lean), -r * cos(lean)]
   const [x, z] = out(8), [ax, az] = out(6.8), [px, pz] = out(8.9), [wx, wz] = out(9.2)
   bone('arm_' + side(s), x, 8.4, z)
   box('sleeve', ax, 9.1, az, 2, 2, 4, turn)
   box('wrist', px, 8.5, pz, 3, 2, 2, turn)
   box('wrist', wx, 6.9, wz, 2, 2, 2, turn)
   for (const t of sides) box('hoof', px + .8 * t * cos(lean), 5.4, pz + .8 * t * s * sin(lean), 1, 2, 2, turn)
  }
 },
 coats: {
  skin: f => hide(f),
  nape: f => hide(f, 3, {strokes: .14}),
  // Two blush spots sit on the corners of the cheeks and run around to the sides.
  jowl(f) {
   const {x, y, W, H, side} = f, front = side === 0 ? W - 1 - x : x
   if (y === 1 && (side === 1 && center(f) > 3 || (side === 0 || side === 2) && front < 2)) return blush
   return side < 4 && y === H - 1 ? skin[x % 3 ? 2 : 3] : hide(f, 3, {edges: false})
  },
  // Face: a pale forehead and a soft shadow between the eyes.
  face(f) {
   if (f.side === 1 && f.y > 0) return skin[center(f) < 1 && f.y > 1 ? 2 : center(f) < 2 ? 4 : 3]
   return hide(f)
  },
  muzzle: f => hide(f, f.side === 4 ? 4 : 3, {edges: false, strokes: .16}),
  // The disc is a deeper pink with a lit upper edge and two dark nostrils.
  snout(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return skin[side === 4 ? 2 : 1]
   if (y === 1 && (x === 1 || x === W - 2)) return ramps.hide[1]
   return skin[y === 0 ? 3 : y === H - 1 ? 1 : 2]
  },
  // The lash line at the lower edge makes a closed eye readable.
  lid: f => skin[f.y ? 0 : 3],
  wrist: f => hide(f),
  bridge: f => skin[f.side === 4 ? 3 : f.side === 1 ? 3 : 1],
  chin: f => f.side === 4 ? ramps.scarlet[2 + (f.x + f.y) % 2] : skin[f.x % 2 ? 3 : 2],
  bead: f => f.side === 1 ? ramps.ink[f.y === 0 && f.x === 0 ? 5 : f.y === 0 ? 1 : 0] : ramps.ink[0],
  ear(f) {
   if (f.side === 1) return skin[center(f) < 1 ? 0 : 1]
   return hide(f, 2)
  },
  flap: f => f.side === 5 ? skin[(f.x + f.y) % 2] : f.side === 4 ? skin[f.y === 0 ? 3 : 2] : skin[f.side === 1 ? 1 : 2],
  curl: f => skin[f.side === 4 ? 3 : 1 + (f.x + f.y) % 2],
  sleeve: f => hide(f),
  hoof: f => ramps.hide[f.side === 4 ? 5 : f.side === 5 ? 1 : f.y ? 2 : 4],
  stem: f => ramps.turtle[f.y % 2 ? 1 : 2],
  // A pale midrib runs down the leaf and side veins branch off it.
  leaf(f) {
   const {x, y, W, side} = f
   if (side === 4) return ramps.turtle[x === W >> 1 ? 5 : y % 2 ? 4 : 3]
   if (side === 5) return ramps.turtle[x === W >> 1 ? 3 : 2]
   return ramps.turtle[2 + x % 2]
  },
  foot: f => f.side === 5 ? ramps.gold[(f.x + f.y) % 2] : grain('gold', 3, f, .2),
  floor: f => ramps.linen[(f.side === 5 ? 1 : 2) + (hash(f.x >> 1, f.y >> 1) > .6 ? 1 : 0)],
  // Plum blossoms take turns with plain porcelain around the belly.
  belly(f) {
   const {x, y, side} = f
   if (side === 1 && y === 1 && x === 2) return ramps.gold[3]
   if (side === 1 && (y === 1 && (x === 1 || x === 3) || y !== 1 && x === 2)) return ramps.scarlet[y === 0 ? 5 : 4]
   return glaze(f)
  },
  twig: f => glaze(f),
  wall: f => glaze(f),
  band: f => meander(f, 0),
  bandnext: f => meander(f, 2),
  gild: f => grain('gold', f.side === 4 ? 4 : f.side === 5 ? 1 : 3, f, .18),
  grip: f => glaze(f),
  // Clear amber tea: darker along the porcelain, with a few light ripples.
  pool: f => amber[hash(f.x >> 1, f.y, 3) > .74 ? 4 : hash(f.x, f.y >> 1, 9) > .7 ? 2 : 3],
  spill: f => amber[hash(f.x >> 1, f.y, 3) > .7 ? 4 : hash(f.x, f.y >> 1, 9) > .7 ? 2 : 3],
  drop: f => amber[f.side === 4 ? 5 : f.side === 5 ? 2 : 4],
  tea: f => amber[f.y === f.H - 1 ? 1 : hash(f.x >> 1, f.y, 3) > .7 ? 3 : 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.4, loop: true}, {key: 'hop', length: .9, loop: true, travel: true},
   {key: 'dunk', length: 3.2, gesture: true}, hit(.7), death(2.6)
  ],
  dangles: {
   tea: {hz: 1.8, fade: .18, hang: true, limit: 9, dunk: {limit: 3}, death: {hang: false}},
   ear_right: {hz: 3.6, fade: .26, limit: 14, gain: 1.3}, ear_left: {hz: 3.6, fade: .26, limit: 14, gain: 1.3},
   tip_right: {hz: 3, fade: .22, limit: 18, gain: 1.4}, tip_left: {hz: 3, fade: .22, limit: 18, gain: 1.4},
   leaf: {hz: 3.4, fade: .2, limit: 10, gain: 1.3}, leaf_tip: {hz: 4.4, fade: .2, limit: 14, gain: 1.4}
  },
  // The cup rocks like a roly-poly. The piglet leans over the rim to look down, then draws a breath and blows at its tea.
  idle(p, u, t) {
   const look = hold(u, .08, .15, .33, .41), breathe = hold(u, .47, .54, .57, .61), puff = hold(u, .57, .62, .74, .8)
   p.turn('heart', 1.6 * wave(u, .1) - 2.5 * look, 0, 1.8 * wave(u, .35) - 2 * look)
   const y = .25 * wave(u, 0, 2) + .7 * breathe - .3 * puff
   p.move('piglet', 0, y)
   p.turn('piglet', -4 * look + 3 * breathe - 2 * puff, 4 * look, -1.2 * wave(u, .4))
   p.turn('head', -6 * look + 6 * breathe - 5 * puff, 15 * look - 5 * puff, 6 * look - 3 * puff + 1.5 * wave(u, .2))
   p.turn('jaw', -8 * puff)
   p.move('tea', 0, .15 * puff * wave(u, 0, 18))
   hug(p, y)
   pat(p, 1, 14 * (bounce(u, .85, .03) + bounce(u, .93, .03)))
   p.turn('tip_right', 0, 0, 14 * bounce(u, .45, .03))
   p.turn('tip_left', 0, 0, -14 * bounce(u, .9, .03))
   p.blink(t, .5, 2.1, 3.9)
   p.shut(.8 * breathe)
   tuck(p)
   p.land(1, /heart/)
  },
  // The cup tips back, jumps, and lands with a wobble that runs once and a half around its foot. The piglet bounces late.
  hop(p, u) {
   const tilt = hold(u, -.1, .12, .18, .3), flight = unit((u - .22) / .4), air = arc(flight)
   const landed = unit((u - .62) / .38), ebb = landed && (1 - landed) ** 1.5, spin = 3 * PI * landed
   const y = -.9 * tilt + 1.5 * bounce(u, .54, .16) - 1.2 * bounce(u, .73, .1)
   p.turn('heart', 9 * tilt - 7 * air * cos(PI * flight) - 8 * ebb * cos(spin), 0, 8 * ebb * sin(spin))
   p.move('piglet', 0, y)
   p.turn('piglet', -4 * tilt + 4 * air)
   p.turn('head', -4 * tilt + 6 * air - 4 * bounce(u, .74, .12), 0, -3 * ebb * sin(spin))
   for (const s of sides) p.turn('tip_' + side(s), 26 * bounce(u, .54, .16))
   hug(p, y)
   p.shut(bounce(u, .68, .08))
   tuck(p)
   p.land(1, /heart/)
   // On the floor the cup stays put while the ground passes below it, in the air it catches up.
   p.move('heart', 0, 5 * air, u < .22 ? 6.7 * u - .7 : u > .62 ? 6.7 * (u - .62) - 2 : 2 - 4 * smooth(flight))
  },
  // A deep breath, down to the bottom until only the ears and the leaf show, then up again and a good shake.
  dunk(p, u, t) {
   const gasp = hold(u, .04, .13, .17, .22), duck = hold(u, .18, .26, .55, .6), pop = bounce(u, .64, .07), shake = hold(u, .7, .74, .84, .93)
   const y = 1.2 * gasp - 5.2 * duck + 1.6 * pop, squash = duck ** 3
   p.move('piglet', 0, y)
   p.grow('torso', 1, 1 - .75 * squash, 1)
   p.grow('head', 1, 1 - .28 * squash, 1)
   p.turn('head', 7 * gasp + 6 * pop, 18 * shake * wave(u, 0, 14))
   p.move('leaf', 0, 2.6 * bounce(u, .66, .07))
   p.move('tea', 0, .7 * duck + .15 * duck * wave(u, 0, 12))
   for (const s of sides) p.turn('tip_' + side(s), 48 * duck + 14 * pop)
   hug(p, y)
   p.shut(max(gasp, hold(u, .16, .2, .62, .68), shake))
   tuck(p)
   p.turn('heart', 1.5 * duck * wave(u, 0, 5), 0, 1.5 * duck * wave(u, .2, 5) + 1.6 * shake * wave(u, .1, 14))
   p.land(1, /heart/)
   drops.forEach(([x, , z], i) => splash(p, i, [2.2 * x, .5, 2.2 * z], 8 + i % 3, unit((u - .57 - .008 * i) / .18)))
  },
  hit(p, u, t) {
   const k = blow(u)
   p.turn('heart', 14 * k, 0, 6 * k + 3 * rung(t, .3, 4, 7))
   p.move('piglet', 0, -.8 * k)
   p.turn('head', -8 * k, 8 * k)
   hug(p, -k)
   p.shut(hold(u, 0, .12, .6, .95))
   tuck(p)
   p.land(1, /heart/)
  },
  // The cup sways, falls onto its side and rolls to and fro. The tea runs out and the piglet slides after it.
  death(p, u) {
   const rock = hold(u, 0, .1, .14, .24), fall = unit((u - .18) / .26) ** 2, thud = bounce(u, .5, .06), limp = smooth((u - .38) / .2)
   const ebb = unit((u - .46) / .44), roll = 16 * sin(3 * PI * ebb) * (1 - ebb)
   p.turn('heart', 4 * rock, roll, -8 * rock + 87 * fall - 6 * thud)
   p.move('piglet', -1.2 * limp, 4.2 * limp)
   p.turn('head', -8 * limp, -5 * limp, 11 * limp)
   p.turn('ear_right', 0, 0, 12 * limp)
   for (const s of sides) {
    p.move('arm_' + side(s), s < 0 ? .8 * limp : -limp, 4.2 * limp)
    p.turn('arm_' + side(s), 0, s * 24 * limp)
   }
   p.turn('jaw', -10 * limp)
   p.shut(smooth((u - .46) / .1))
   tuck(p)
   p.land(1, /heart|arm|torso|head/)
   p.move('heart', 0, 0, -7.8 * radians(roll))
   const drain = smooth((u - .36) / .14), spread = smooth((u - .42) / .3)
   p.move('tea', 0, -4.6 * drain)
   p.grow('tea', 1 - drain)
   drops.forEach(([x, , z], i) => splash(p, i, [-15 - x, .3, 1.8 * z], 1 + i % 3, unit((u - .34 - .01 * i) / .16)))
   p.level('spark_puddle')
   if (u > .4) p.move('spark_puddle', ...p.local('heart', [-11, .2, -1]).map((v, i) => v - puddle[i]))
   p.grow('spark_puddle', u > .4 ? 1.6 * spread : 1 - smooth(u / .3))
  }
 }
}

// Closed eyes slip back into the face, so no black edge shows around the lids.
function tuck(p) {
 p.move('eyes', 0, 0, -.6 * p.pose.lids.position[2])
}
// A drop leaves its place in the tea and flies in an arc to a point in the world. It fades on the way.
function splash(p, i, to, rise, flight) {
 if (!flight) return
 const from = p.world('heart', drops[i]), at = from.map((v, c) => v + (to[c] - v) * flight)
 at[1] += rise * arc(flight)
 if (flight < 1) p.move('spark_drop_' + i, ...p.local('heart', at).map((v, c) => v - drops[i][c]))
 p.grow('spark_drop_' + i, flight < 1 ? 1.3 - flight : 0)
}
// The trotters stay hooked over the rim: when the piglet sinks by `y`, its elbows go down with it and the hands tip up.
function hug(p, y) {
 for (const s of sides) pat(p, s, max(-14, min(24, -9 * y)))
}
function pat(p, s, lift) {
 p.turn('arm_' + side(s), lift * cos(radians(52)), 0, s * lift * sin(radians(52)))
}
