import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, arc, bounce, hit, lift, four} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {gait, stand, bob, blow} from '../gait.mjs'
import {ramps, cluster, rim, center, grain, shade, solid, gold, jade} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

const tan = tone => ramps.bamboo[Math.max(0, Math.min(6, tone))]
// Short plush coat: lit along the back, shaded toward the belly, with a ragged edge between the close tones.
function plush(f, tone = 4) {
 const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side * 5, 2)
 if (side === 5) return tan(tone - (n > .6 ? 1 : 2))
 if (side === 4) return tan(tone + (n < .12 ? -1 : n > .4 && (rim(f) > 1 || W * H < 40) ? 1 : 0))
 const t = (y + 2 * n - 1) / H
 return tan(tone + (t < .16 ? 1 : t > .84 ? -1 : n > .9 ? 1 : 0))
}
// A soft roll of skin: light where it bulges, one dark crease where it rests on the skin below.
function roll(f, tone = 4) {
 const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side * 3 + 1, 2)
 if (side === 5) return tan(tone - (n > .5 ? 2 : 3))
 if (side === 4) return tan(tone + (n > .4 ? 1 : 0))
 if (y === H - 1) return tan(tone - (n > .55 ? 2 : 1))
 return tan(tone + (y === 0 ? n > .2 ? 1 : 0 : n > .75 ? 1 : 0))
}
// Skin gathered around the neck: lit along its crest, sinking into a crease where it rests on the body.
function ruff(f, tone = 4) {
 const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side, 2)
 if (side === 1 || side === 3) return plush(f, tone)
 if (side > 3) return tan(tone + (side === 5 ? n > .5 ? -1 : -2 : y === H - 1 ? -1 : n > .4 ? 1 : 0))
 const back = side === 0 ? x : W - 1 - x
 if (back === 0) return tan(tone - (y > 1 && y < H - 2 ? 2 : 1))
 return tan(tone + (y === H - 1 ? -1 : back === W - 1 || n < .25 ? 0 : 1))
}
// Where the tea things stand, and what carries them.
const seats = {tray: [0, 19, 2.2], teapot: [-3.3, 21.8, 2.4], pot_lid: [-3.3, 27.2, 2.4], cup_front: [3.6, 21.8, -.6], cup_rear: [3.6, 21.8, 4.9]}
const cups = ['cup_front', 'cup_rear']
// Lets a tea thing fall from wherever its carrier has it to a spot on the floor: `t` runs from 0 to 1.
function spill(p, name, carrier, t, goal, turn, hop = 0) {
 if (t <= 0) return
 const seat = seats[name], from = p.world(name, seat), path = [smooth(t), unit(t) ** 2, smooth(t)]
 const spot = p.local(carrier, from.map((v, i) => v + (goal[i] - v) * path[i] + (i === 1 ? hop * arc(t) : 0)))
 p.level(name, ...turn)
 p.pose[name].position = spot.map((v, i) => v - seat[i])
}

export default {
 id: 'oolong_shar_pei',
 story: 'A wrinkled shar pei who waits on every table and has never spilled a drop. It carries the teapot and two cups on a lacquer tray and bows to each guest it serves.',
 role: 'Creature', health: 20, collision: {width: .9, height: 1.5}, yaw: .62, pitch: .24,
 build({bone, box, gaze}) {
  bone('heart', 0, 13, 1, null)
  box('plush', 0, 13.7, 1.2, 11, 9, 11)
  box('cloth', 0, 18.5, 3.6, 13, 1, 8)
  for (const s of sides) {
   bone('cloth_' + side(s), s * 6.4, 18.6, 3.6)
   box('flap', s * 6.9, 14.7, 3.6, 1, 8, 8)
  }

  bone('tray', ...seats.tray)
  box('cushion', 0, 19.4, 2.2, 9, 3, 7)
  box('lacquer', 0, 21.3, 2.2, 15, 1, 11)
  for (const s of sides) box('rim', 0, 21.6, 2.2 + s * 5.4, 16, 2, 1)
  for (const s of sides) box('rim', s * 7.2, 21.3, 2.2, 1, 2, 10)
  bone('teapot', ...seats.teapot, 'tray')
  box('foot', -3.3, 22.1, 2.4, 4, 1, 4)
  box('pot', -3.3, 24.5, 2.4, 6, 4, 6)
  box('glaze', -3.3, 26.8, 2.4, 4, 1, 4)
  box('porcelain', -3.3, 25.4, -1.4, 2, 2, 4, {pitch: 40})
  box('handle', -3.3, 25.9, 5.9, 1, 1, 2)
  box('handle', -3.3, 24.5, 7.1, 1, 4, 1)
  bone('pot_lid', ...seats.pot_lid, 'teapot')
  box('porcelain', -3.3, 27.7, 2.4, 3, 1, 3)
  box('gold', -3.3, 28.6, 2.4, 1, 1, 1)
  for (const name of cups) {
   const [x, , z] = seats[name]
   bone(name, ...seats[name], 'tray')
   box('foot', x, 22.4, z, 3, 1, 3)
   box('cup', x, 23.8, z, 4, 2, 4)
  }

  bone('chest', 0, 13, -1)
  box('plush', 0, 13.5, -4.1, 13, 10, 7)
  for (const s of sides) {
   box('ruff', s * 4.1, 14, -1.4, 6, 9, 3, {pitch: 10, roll: s * 5})
   box('ruff', s * 4.2, 13.4, -4.6, 6, 8, 3, {pitch: 14, roll: s * 6})
  }
  box('bib', 0, 13.2, -7.3, 8, 6, 2)
  bone('neck', 0, 16, -4.5, 'chest')
  box('ruff', 0, 15.6, -5.2, 15, 8, 4, {pitch: 12})
  box('ruff', 0, 16.4, -4.6, 13, 11, 5, {pitch: 12})
  box('collar', 0, 16.6, -7.6, 12, 11, 2, {pitch: 14})
  bone('bell', 0, 11.4, -9.2, 'neck')
  box('bell', 0, 9.9, -9.8, 3, 3, 3)

  bone('head', 0, 19, -8.5, 'neck')
  box('face', 0, 21.3, -12.6, 12, 9, 8)
  box('ruff', 0, 20.3, -9.8, 15, 7, 3)
  box('ruff', 0, 20.7, -9.5, 13, 10, 3)
  box('roll', 0, 26.2, -11.2, 10, 2, 4)
  box('muzzle', 0, 18.3, -19.4, 8, 5, 8)
  box('nose', 0, 20.1, -23.2, 4, 2, 2)
  gaze('head', 3.6, 21.7, -16.6, {eye: 'mint', lid: 'plush', w: 3, h: 2})
  bone('brow', 0, 23, -14, 'head')
  for (const s of sides) box('roll', s * 3.75, 23.9, -16.2, 7, 3, 4, {roll: -s * 12})
  for (const s of sides) box('roll', s * 3.2, 26, -14, 6, 3, 4, {roll: -s * 9})
  for (const s of sides) {
   bone('jowl_' + side(s), s * 3, 19, -17, 'head')
   box('flews', s * 3.8, 16.4, -19.7, 7, 6, 8, {roll: s * 5})
  }
  bone('jaw', 0, 15.2, -15, 'head')
  box('chin', 0, 13.6, -19.3, 8, 3, 7)
  bone('tongue', 0, 14.8, -19, 'jaw')
  box('bluetongue', 0, 15, -21.6, 3, 1, 5)
  box('bluetongue', 0, 14.1, -24.2, 3, 2, 1)
  for (const s of sides) {
   bone('ear_' + side(s), s * 5.4, 26, -13.6, 'head')
   const fold = {roll: -s * 24, pivot: [s * 6.9, 25.4, -16.2]}
   box('ear', s * 6.4, 26.7, -14.6, 3, 1, 3, fold)
   box('ear', s * 6.7, 25.5, -16.2, 3, 2, 1, fold)
   box('ear', s * 6.9, 24.1, -16.5, 2, 2, 1, fold)
  }

  bone('hips', 0, 13.5, 6)
  box('plush', 0, 14, 7.2, 12, 9, 8)
  box('bib', 0, 13.4, 11, 4, 7, 1)
  box('roll', 0, 18.3, 10.1, 9, 3, 3)
  bone('tail', 0, 17.8, 11, 'hips')
  box('plush', 0, 19.4, 12.6, 5, 5, 4, {pitch: 46})
  bone('tail_mid', 0, 20.8, 14.2, 'tail')
  box('plush', 0, 22.3, 14.5, 4, 5, 4, {pitch: 8})
  bone('tail_tip', 0, 24.2, 14.6, 'tail_mid')
  box('plush', 0, 25.1, 13.5, 4, 4, 4, {pitch: -48})
  box('tip', 0, 25.1, 11, 3, 4, 3, {pitch: 48})

  for (const s of sides) {
   const at = side(s)
   bone('leg_front_' + at, s * 4.2, 11, -4.2, 'chest')
   box('haunch', s * 4.25, 9.1, -4.3, 5, 6, 5)
   bone('shin_front_' + at, s * 4.2, 6.2, -3.6, 'leg_front_' + at)
   box('plush', s * 4.2, 4.4, -4, 4, 6, 4)
   bone('paw_front_' + at, s * 4.2, 1.9, -4, 'shin_front_' + at)
   box('paw', s * 4.2, 1, -4.9, 5, 2, 6)
   box('roll', s * 4.2, 2.9, -4.1, 5, 2, 5)
   bone('leg_rear_' + at, s * 4.2, 12.6, 6.2, 'hips')
   box('haunch', s * 4.45, 10.3, 7.3, 5, 9, 7)
   bone('shin_rear_' + at, s * 4.2, 6.4, 9.4, 'leg_rear_' + at)
   box('plush', s * 4.2, 4.6, 9, 4, 5, 4)
   box('plush', s * 4.2, 6.2, 10.5, 3, 3, 2)
   bone('paw_rear_' + at, s * 4.2, 1.9, 8.6, 'shin_rear_' + at)
   box('paw', s * 4.2, 1, 7.8, 5, 2, 6)
  }
 },
 coats: {
  plush: (f, tone) => plush(f, Number(tone ?? 4)),
  roll: (f, tone) => roll(f, Number(tone ?? 4)),
  ruff: f => ruff(f),
  face(f) {
   const {x, y, W, side} = f, X = center(f)
   if (side === 1 && y > 1 && y < 6 && X > 1 && X < 5) return tan(y === 5 ? 2 : 0)
   return plush(f)
  },
  // The big muscle of a leg: a lit shoulder and a shaded hem lift it off the flank.
  haunch(f) {
   const {x, y, W, H, side} = f, front = side === 0 ? W - 1 - x : x
   if (side % 2 === 0 && side < 4 && (y === H - 1 || y > 0 && (front === 0 || x === 0 || x === W - 1) && y < H - 2)) return tan(front === 0 || y === H - 1 ? 2 : 3)
   return plush(f, side === 0 || side === 2 ? y < 2 ? 5 : 4 : 4)
  },
  bib: f => plush(f, 5),
  tip: f => plush(f, 5),
  muzzle: f => f.side === 1 && f.y > 1 && center(f) < 1 ? tan(1) : plush(f, 5),
  chin: f => plush(f, 4),
  flews(f) {
   const {x, y, W, H, side} = f
   if (side < 4 && y === H - 1) return ramps.bamboo[1]
   if (side === 1 && (y === 2 && (x === 2 || x === 4) || y === 3 && x === 3)) return ramps.bamboo[2]
   return plush(f, 5)
  },
  ear: f => f.side === 5 ? ramps.bamboo[1] : grain('bamboo', 2, f),
  nose: f => f.side === 4 || f.y === 0 ? ramps.ink[f.x === 1 ? 4 : 2] : ramps.ink[f.side === 1 && f.y === 1 && (f.x === 0 || f.x === f.W - 1) ? 0 : 1],
  mint: f => f.x === 1 && f.side === 1 ? ramps.ink[f.y ? 0 : 1] : ramps.glow[f.y ? 1 : f.x ? 2 : 3],
  bluetongue: solid('ink', 4, {grain: .3}),
  paw(f) {
   const {x, y, H, side} = f
   if (side === 1 && y > 0 && (x === 1 || x === 3)) return ramps.bamboo[2]
   return plush(f, side === 5 ? 4 : 5)
  },
  cloth: f => rim(f) === 0 ? gold(f) : jade(f),
  flap: f => f.side < 4 && (f.y === f.H - 1 || (f.side % 2 === 0 && (f.x === 0 || f.x === f.W - 1))) ? gold(f) : jade(f),
  cushion: solid('scarlet', 1),
  lacquer(f) {
   if (f.side !== 4) return grain('scarlet', 1, f)
   if (blossom(f.x - 1, f.y - 1, f.W - 2, f.H - 2, 6)) return ramps.gold[4]
   return grain('scarlet', 3, f)
  },
  rim: f => f.side === 4 || f.side < 4 && f.y === 0 ? ramps.gold[f.side === 4 && f.x % 5 === 2 && f.y % 5 === 0 ? 5 : 4] : shade('scarlet', 2, f),
  foot: solid('jade', 3),
  glaze: solid('jade', 4),
  handle: solid('jade', 3),
  pot: f => f.side < 4 && f.y === 2 ? ramps.jade[3] : shade('linen', 4, f),
  cup(f) {
   if (f.side === 4) return rim(f) === 0 ? ramps.linen[5] : ramps.gold[f.x === 1 && f.y === 1 ? 2 : 1]
   return f.side < 4 && f.y === 1 && center(f) < 1 ? ramps.jade[3] : shade('linen', 4, f)
  },
  bell(f) {
   if (f.side < 4 && f.y === 2) return ramps.gold[f.x === 1 ? 0 : 2]
   return ramps.gold[f.side === 4 ? 4 : f.y === 0 ? 5 : f.x === 1 ? 4 : 3]
  },
  collar: f => f.side < 4 && f.y % 4 === 1 && f.x % 4 === 1 ? ramps.gold[4] : solid('scarlet', 3)(f)
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .6, loop: true, pace: true},
   {key: 'serve', length: 3.4, gesture: true}, hit(), {key: 'death', length: 2.6}
  ],
  dangles: {
   tail: {hz: 3.4, fade: .4, limit: 24}, tail_mid: {hz: 3, fade: .35, limit: 16}, tail_tip: {hz: 2.6, fade: .3, limit: 14},
   ear_left: {hz: 4.5, fade: .3, limit: 16}, ear_right: {hz: 4.1, fade: .3, limit: 16},
   jowl_left: {hz: 3.6, fade: .3, limit: 7}, jowl_right: {hz: 3.3, fade: .3, limit: 7},
   bell: {hz: 2.6, fade: .15, hang: true, limit: [26, 8, 22]}, tongue: {hz: 3, fade: .35, limit: 12},
   cloth_left: {hz: 2.4, fade: .3, limit: [6, 6, 8]}, cloth_right: {hz: 2.1, fade: .3, limit: [6, 6, 8]}
  },
  // He pants at the guest, looks back to check the cups, then tilts his head and wags: more tea?
  idle(p, u, t) {
   const look = hold(u, .27, .37, .52, .61), ask = hold(u, .66, .72, .85, .93), wag = hold(u, .64, .7, .86, .97)
   const air = breath(u * 2 % 1), pant = (1 - hold(u, .24, .3, .6, .68)) * (1 - .6 * ask), swish = wave(u, 0, 14)
   p.move('heart', -.7 * look + .3 * ask, -.35 * air - .3 * look)
   p.turn('heart', 0, -6 * look, 1.5 * look)
   p.turn('chest', .8 * air, -4 * look)
   p.turn('hips', 0, 2.5 * wag * swish)
   p.turn('neck', 1.2 * air, -8 * look, 5 * ask)
   p.turn('head', 1.5 * wave(u, .15) + 2 * look + 2 * ask, 2 * wave(u, .2) - 19 * look, 5 * look + 12 * ask)
   p.move('head', 0, .5 * look, -.9 * look - .5 * ask)
   p.move('brow', 0, .5 * ask + .3 * look)
   p.turn('jaw', -pant * (5 + 2.5 * wave(u, 0, 9)))
   p.turn('tongue', -pant * 5 * wave(u, .1, 9))
   p.turn('tail', 0, 20 * wag * swish)
   p.turn('ear_left', 0, 0, 34 * bounce(u, .15, .022))
   p.turn('ear_right', 0, 0, -34 * bounce(u, .47, .022))
   stand(p)
   p.blink(t, .97, 2.2)
  },
  // A brisk trot: diagonal pairs, shoulders and hips turning against each other, the tray steady above it all.
  walk(p, u) {
   const swing = wave(u, .75)
   p.move('heart', 0, .35 + bob(u, .4))
   p.turn('heart', 1.2 * wave(u, .05, 2), 0, 1.4 * wave(u, .1))
   p.turn('chest', 0, 4 * swing, -1.5 * wave(u, .1))
   p.turn('hips', 0, -5 * swing, 2.5 * wave(u, .1))
   p.turn('neck', -2 + 2 * wave(u, .3, 2), -2 * swing)
   p.turn('head', 3 * wave(u, .4, 2), -2 * swing, 2 * wave(u, .3))
   p.turn('brow', 3 * wave(u, .5, 2))
   p.turn('jaw', -6 + 3 * wave(u, .55, 2))
   p.turn('tail', 0, 12 * wave(u, .1))
   p.level('tray')
   p.move('tray', 0, .2 * wave(u, .4, 2))
   gait(p, u, {travel: 6, rise: 1.5, peel: 20, toe: 10})
   for (const [i, cup] of cups.entries()) {
    p.move(cup, 0, .7 * lift(u, .34 + .06 * i, 2) ** 2)
    p.turn(cup, 5 * wave(u, .3 + .1 * i), 0, 4 * wave(u, .1 + .25 * i))
   }
   p.move('pot_lid', 0, .5 * lift(u, .44, 2) ** 2)
   p.turn('pot_lid', 0, 0, 5 * wave(u, .2))
  },
  // A waiter's bow over stretched forelegs, eyes closed, the tray level. Then he stands tall, wags and offers a paw.
  serve(p, u) {
   const ready = hold(u, 0, .07, .09, .18), down = hold(u, .09, .24, .47, .6), nod = bounce(u, .37, .06)
   const proud = hold(u, .52, .64, .9, 1), paw = hold(u, .66, .74, .87, .95), shake = paw * wave(u, .74, 7)
   const wag = hold(u, .5, .6, .92, 1), swish = wave(u, 0, 14)
   p.move('heart', -1.1 * paw, .5 * ready - .9 * down + .4 * proud * (1 - paw), -.8 * ready + 2 * down + .5 * paw)
   p.turn('heart', 3 * ready - 17 * down - .8 * nod + 3 * proud + 3 * paw, 0, 3 * paw)
   p.turn('hips', 0, 3 * wag * swish)
   p.turn('neck', 9 * down - 4 * nod + 3 * proud, 0, -3 * paw)
   p.turn('head', 3 * ready + 4 * down - 6 * nod + 3 * proud, 0, 9 * paw + 1.5 * shake)
   p.move('head', 0, 0, -.6 * down - .5 * paw)
   p.move('brow', 0, .6 * proud - .3 * down)
   p.turn('jaw', -9 * wag)
   p.turn('tail', 15 * down, 20 * wag * swish)
   p.level('tray', -4 * down)
   for (const [i, cup] of cups.entries()) p.move(cup, 0, .7 * bounce(u, .61 + .025 * i, .03))
   p.move('pot_lid', 0, .8 * bounce(u, .62, .035))
   stand(p)
   p.ease('leg_front_left', paw, 48 + 5 * shake, 0, -4)
   p.move('leg_front_left', .6 * paw, -.3 * paw)
   p.ease('shin_front_left', paw, -2 + 11 * shake - 110 * paw * (1 - paw))
   p.ease('paw_front_left', paw, -12 + 6 * shake)
   p.shut(max(hold(u, .22, .27, .44, .5), hold(u, .8, .81, .82, .84)))
  },
  // A yelp: he recoils, his skin slides on past him, and the cups leave the tray for a moment.
  hit(p, u) {
   const k = blow(u), slide = blow(unit(u - .1)), hop = arc((u - .06) / .5)
   p.move('heart', 0, -.9 * max(0, k), 1.6 * k)
   p.turn('heart', 5 * k, 0, 2.5 * k)
   p.turn('neck', 3 * k, 4 * k)
   p.turn('head', 6 * k, 8 * k, 10 * k)
   p.move('head', 0, 0, -.6 * max(0, k))
   p.move('brow', 0, -.5 * slide, -.7 * slide)
   for (const s of sides) p.move('jowl_' + side(s), s * .5 * slide, 0, -.6 * slide)
   p.turn('jaw', -15 * max(0, k))
   for (const s of sides) p.turn('ear_' + side(s), 14 * k, 0, -s * 16 * k)
   p.turn('tail', 10 * k, 12 * k)
   p.level('tray', 3 * k, 0, 2 * k)
   for (const [i, cup] of cups.entries()) {
    p.move(cup, 0, (1.7 + .5 * i) * hop)
    p.turn(cup, 9 * hop, 0, (i ? -11 : 8) * hop)
   }
   p.move('teapot', 0, .6 * hop)
   p.move('pot_lid', 0, 1.5 * hop)
   p.turn('pot_lid', 0, 0, 12 * hop)
   stand(p)
   p.shut(hold(u, 0, .1, .62, .95))
  },
  // His legs give way, he rolls onto his side like a dog falling asleep, and the tea slides off his back beside him.
  death(p, u, t) {
   const shock = blow(unit(u / .14)), sink = smooth((u - .1) / .2), fall = unit((u - .28) / .18) ** 2, rest = smooth((u - .42) / .16)
   const sway = hold(u, .08, .14, .2, .3) * Math.sin(20 * u), last = hold(u, .64, .72, .74, .84), roll = 88 * fall - 5 * bounce(u, .51, .05) - 1.5 * last
   p.move('heart', -4 * fall + .8 * sway, -2 * sink, 1.2 * shock)
   p.turn('heart', 4 * shock + 5 * sink * (1 - fall), 0, roll + 4 * sway)
   p.turn('neck', -5 * sink * (1 - fall) - 4 * rest, 0, -8 * hold(u, .3, .42, .46, .54))
   p.turn('head', 8 * shock - 10 * sink * (1 - fall) - 6 * rest, 0, -14 * hold(u, .3, .42, .46, .55) + 4 * rest)
   p.move('head', 0, 0, -.5 * rest)
   p.turn('jaw', -8 * shock - 5 * rest - 4 * last)
   p.turn('tail', 34 * rest, -14 * rest)
   p.turn('tail_mid', 26 * rest, -10 * rest)
   p.turn('tail_tip', 34 * rest)
   stand(p)
   for (const leg of four) {
    const front = leg.includes('front'), upper = leg.endsWith('left'), slack = smooth((u - (upper ? .29 : .25)) / .12)
    p.ease(leg, slack, front ? upper ? 14 : -4 : upper ? -16 : 2, 0, upper ? -16 : 3)
    p.ease(leg.replace('leg', 'shin'), slack, front ? -22 : 20)
    p.ease(leg.replace('leg', 'paw'), slack, front ? 4 : -14)
   }
   p.land(1, /^(?!tray|teapot|pot_lid|cup)/)
   const slip = unit((u - .31) / .2), tilt = 42 * hold(u, .26, .42, .44, .53) + 5 * ring(t, .53 * 2.6, 5, 6)
   spill(p, 'tray', 'heart', slip, [-25, 1.1, 1], [0, 8 * slip, tilt])
   spill(p, 'teapot', 'tray', unit((u - .4) / .17), [-26, 3.9, -11.5], [0, 8 + 14 * rest, 42 + 48 * smooth((u - .4) / .15)], 3)
   spill(p, 'pot_lid', 'teapot', unit((u - .46) / .17), [-36, 0, 0], [0, 30, 0], 4)
   spill(p, 'cup_rear', 'tray', unit((u - .4) / .2), [-27, 2, 10.5], [90 * rest, 0, 0], 4)
   const tip = smooth((u - .47) / .12)
   p.move('cup_front', -3 * tip, 2 * tip + 1.5 * bounce(u, .55, .05), 0)
   p.turn('cup_front', 0, 0, 90 * tip)
   p.shut(max(.45 * smooth((u - .2) / .1), smooth((u - .5) / .14)))
  }
 }
}
