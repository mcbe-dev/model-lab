import {sides} from '../kit.mjs'
import {wave, breath, smooth, unit, hold, bounce, hit, death} from '../beats.mjs'
import {ramps, grain, pelt, jag, center, hash, clamp} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

// Two colors no ramp has: the steel blue of the back and the rust of forehead and throat.
const night = '0b1024 131b3a 1c2a54 294075 3d5fa0 6f97d0'.split(' ')
const rust = '5c1d12 7c2c19 9e4023 bc5731 d4774a'.split(' ')
const sky = 10, ribbon = [0, 1, 2, 3].map(i => 'ribbon_' + i)

// Feathers in one of the two ramps above: a quiet field with a few strokes along the body and a lit upper edge.
function plume(colors, base, f, strokes = .16) {
 const {x, y, W, H, side} = f, key = side * 17 + W
 const n = hash(x, Math.floor((y + Math.floor(hash(x, 1, key) * 3)) / 3), key)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (side < 4 && H > 2) tone = y === 0 ? base + 1 : y === H - 1 ? base - 1 : tone
 return colors[clamp(side === 5 ? tone - 1 : tone, colors.length - 1)]
}
// Kite paper, one letter per texel: columns run outward from the body, rows backward from the spar.
// Seen from below, cream and scarlet change places.
const paper = (...rows) => (f, wing) => {
 const {x, y, W, H, side} = f
 if (side < 4) return grain('scarlet', 2, f, .2)
 const ink = rows[side === 4 ? H - 1 - y : y][wing === 'left' ? x : W - 1 - x]
 if (ink === 'g') return ramps.gold[hash(x, y, 5) > .7 ? 4 : 3]
 return (ink === 's') === (side === 4) ? grain('scarlet', 3, f, .2) : ramps.dough[hash(x, y, 7) > .75 ? 4 : 5]
}

// One wing beat runs outward: the arm leads, hand and tip follow. The hand folds back a little on the way up.
function beat(p, phase, power, {arm = 9, hand = -5, tip = -8, fold = 0} = {}) {
 const up = power * Math.max(0, wave(phase, -.25))
 for (const s of sides) {
  const right = side(s)
  p.turn('wing_' + right, 9 * power * wave(phase, -.25), -s * 10 * fold, s * (arm + 30 * power * wave(phase)))
  p.turn('hand_' + right, 0, -s * (12 * up + 30 * fold), s * (hand + 24 * power * wave(phase, .13)))
  p.turn('tip_' + right, 0, -s * (12 * up + 24 * fold), s * (tip + 20 * power * wave(phase, .26)))
 }
}

export default {
 id: 'kite_swallow',
 story: 'A swallow who learned to fly from the paper kites over the courtyard. It hovers on the wind with a red ribbon trailing from its tail.',
 role: 'Creature', health: 8, collision: {width: .8, height: .9}, yaw: .5, pitch: .52, floats: true,
 build({bone, box}) {
  // Everything that spreads from a joint is drawn straight out from it, then swept back and tipped around it.
  // The middle of each box is worked out here because the face check expects boxes that turn around their own middle.
  const spread = (s, x, y, z, sweep, rise = 0) => (paint, out, up, back, w, h, d, turn = 0) => {
   const yaw = -s * (sweep + turn), roll = s * rise, [a, b] = [yaw, roll].map(v => v * Math.PI / 180)
   const along = s * out * Math.cos(a) + back * Math.sin(a), behind = back * Math.cos(a) - s * out * Math.sin(a)
   box(paint, s * x + along * Math.cos(b) - up * Math.sin(b), y + along * Math.sin(b) + up * Math.cos(b), z + behind, w, h, d, {yaw, roll})
  }
  bone('heart', 0, 12, 0, null)
  box('back', 0, 12.3, -1.2, 5, 5, 5)
  box('breast', 0, 11.6, -4.2, 4, 3, 2)
  box('back', 0, 12.7, 3, 4, 4, 5, {pitch: 5})
  box('back', 0, 12.9, 6.4, 3, 2, 4, {pitch: 2})
  box('mantle', 0, 15, .9, 3, 1, 5)
  // Harness: a lacquer strap around the chest carries a bamboo yoke that the wing spars are lashed to.
  box('strap', 0, 12.2, -1.9, 6, 6, 1)
  box('cane', 0, 15.3, -2.2, 7, 1, 1)
  box('gold', 0, 15.5, -2.2, 2, 2, 2)
  for (const s of sides) box('toe', s * 1.1, 10.3, 3.2, 1, 1, 2)

  // Head: a blue cap down to the eyes, rust below them, and a short beak that is wider than it is high.
  bone('head', 0, 13.4, -4)
  box('nape', 0, 14, -4.3, 4, 4, 3)
  box('crown', 0, 14.7, -6.2, 5, 4, 5)
  box('cap', 0, 17, -6, 3, 1, 4)
  box('cheek', 0, 13.5, -6, 6, 2, 3)
  box('forehead', 0, 15.2, -8.9, 3, 2, 1)
  box('throat', 0, 12, -6.9, 3, 2, 3)
  box('beak', 0, 13.7, -9.3, 3, 1, 2)
  box('beak', 0, 13.4, -10.5, 1, 1, 1)
  // The eyes wrap around the front corners of the head. Each lid waits behind the forehead and slides out sideways.
  for (const s of sides) box('bead', s * 2.35, 14.8, -7.95, 1, 2, 2)
  for (const s of sides) {
   bone('lid_' + side(s), s * .25, 14.8, -7.7, 'head')
   box('lid', s * .25, 14.8, -7.7, 2, 2, 3)
  }
  bone('jaw', 0, 13, -7.9, 'head')
  box('gape', 0, 12.9, -8.7, 2, 1, 2)

  for (const s of sides) {
   const right = side(s)
   const part = (name, parent, x, y, z, sweep, rise) => {
    bone(name + '_' + right, s * x, y, z, parent)
    return spread(s, x, y, z, sweep, rise)
   }
   const arm = part('wing', 'heart', 2, 14.1, -2.3, -7, 5)
   arm('quill', 3.3, -.3, 6.5, 6, 1, 4)
   arm('medal:' + right, 3.4, 0, 3.4, 7, 1, 7)
   arm('covert', .1, .9, 3.6, 2, 2, 6)
   arm('cane', 3.2, .25, -.3, 6, 1, 1)
   arm('lash', 3.4, .25, -.3, 1, 2, 2)
   const hand = part('hand', 'wing_' + right, 7.8, 14.6, -3, 16, 0)
   hand('quill', 1.3, -.3, 5.6, 3, 1, 5, 4)
   hand('quill', 3.4, -.6, 4.9, 3, 1, 5, 10)
   hand('chevron:' + right, 2.4, 0, 3.2, 5, 1, 6)
   hand('cane', 2.3, .25, -.3, 4, 1, 1)
   hand('lash', 0, .25, -.3, 1, 2, 2)
   const tip = part('tip', 'hand_' + right, 11.8, 14.6, -1.8, 40, -4)
   tip('quill', 3.1, -.3, 1.8, 6, 1, 2, 3)
   tip('quill', 2.7, -.6, 3.2, 5, 1, 2, 10)
   tip('quill', 1.9, -.9, 4.4, 4, 1, 2, 18)
   tip('flame:' + right, 1.6, 0, 1.8, 4, 1, 3)
   tip('cane', 2, .25, -.3, 4, 1, 1)
   tip('lash', 0, .25, -.3, 1, 2, 2)
  }

  // Forked tail: a short fan in the middle and two long outer feathers.
  bone('tail', 0, 13, 7.6)
  for (const s of sides) spread(s, 0, 12.9, 7.3, -7)('fan', 1.1, s * .15, 2.5, 2, 1, 5)
  for (const s of sides) {
   const right = side(s)
   bone('fork_' + right, s, 13.2, 8, 'tail')
   spread(s, 1, 13.2, 8, -14)('fork', .4, .15 - s * .15, 3.6, 2, 1, 8)
   bone('streamer_' + right, s * 3, 13.2, 14.6, 'fork_' + right)
   spread(s, 3, 13.2, 14.6, -18)('fork', .1, -.3, 2.8, 1, 1, 7)
  }
  // The ribbon ripples a little even at rest, so no two of its segments share a face.
  ribbon.forEach((name, i) => {
   const z = 11.2 + 5 * i, ripple = i % 2 ? -3 : 3
   bone(name, 0, 12, z, i ? ribbon[i - 1] : 'tail')
   if (!i) box('gold', 0, 12, 11, 2, 2, 1)
   box('silk', 0, 12, z + 2.6, 2, 1, 6, {pitch: ripple, yaw: ripple})
  })
 },
 coats: {
  // Blue-black above, cream below, with an uneven border along the flank.
  back(f) {
   const {x, y, H, side} = f
   if (side === 5) return pelt('dough', 5, f)
   if (side < 4 && y >= H - 2 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   return plume(night, 2, f)
  },
  breast: f => f.side < 4 && f.y < 1 ? plume(night, 1, f) : pelt('dough', f.side === 5 ? 5 : 4, f, {edges: false}),
  mantle: f => plume(night, 3, f, .24),
  covert: f => f.side === 5 ? pelt('dough', 4, f) : plume(night, 3, f, .24),
  crown: f => f.side === 5 || f.side === 1 && f.y > 1 ? plume(rust, 3, f, .1) : plume(night, f.side < 4 && f.y ? 2 : 3, f),
  cap: f => plume(night, 3, f, .24),
  nape: f => plume(night, 2, f),
  lid: f => plume(night, f.y ? 3 : 4, f, .1),
  cheek: f => f.side === 4 ? plume(night, 2, f) : plume(rust, f.side < 4 && f.y ? 2 : 3, f, .1),
  forehead: f => f.side === 4 || f.y === 0 && f.side < 4 ? plume(night, 3, f, .1) : plume(rust, 4, f, .1),
  throat: f => plume(rust, 3, f),
  beak: f => ramps.iron[f.side === 4 ? 4 : f.side === 5 ? 1 : 3],
  gape: f => f.side === 4 ? ramps.pink[1 + f.x % 2] : ramps.iron[f.side === 5 ? 0 : 1],
  bead: f => f.y === 0 && f.side < 3 && f.x === (f.side === 0 ? f.W - 1 : 0) ? ramps.linen[4] : ramps.ink[f.y ? 0 : 1],
  toe: f => ramps.hide[1 + (f.x + f.y) % 2],
  // Flight feathers: dark above with a pale shaft now and then, smoke below.
  quill(f) {
   if (f.side === 5) return ramps.ink[3 + (hash(f.x, f.y >> 1, 4) > .7 ? 1 : 0)]
   return f.side === 4 && f.x % 3 === 1 ? night[1] : plume(night, 2, f, .1)
  },
  fan: f => f.side > 3 && f.y % 4 === 1 && f.x % 2 === 0 ? ramps.dough[4] : plume(night, 2, f),
  fork: f => f.side > 3 && f.H > 6 && f.y === 3 && f.x < 1 ? ramps.dough[4] : plume(night, 2, f),
  medal: paper('sssssss', 'sscccss', 'sccgccs', 'scgggcs', 'sccgccs', 'sscccss', 'ggggggg'),
  chevron: paper('sssss', 'sssss', 'ccccc', 'ccccc', 'sssss', 'ggggg'),
  flame: paper('ssss', 'cccs', 'gggg'),
  silk(f) {
   if (f.side === 0 || f.side === 2) return ramps.scarlet[f.x % 3 ? 2 : 3]
   return f.side < 4 ? ramps.scarlet[2] : f.y % 6 === 2 ? ramps.gold[3] : ramps.scarlet[3 + (f.x + f.y) % 2]
  },
  lash: f => ramps.scarlet[f.side === 4 ? 4 : 2 + (f.x + f.y) % 2],
  strap: f => center(f) < 1 && f.side === 1 ? ramps.gold[3 + f.y % 2] : grain('scarlet', 3, f, .24),
  // Split bamboo with ink node bands.
  cane(f) {
   const along = f.W > 4 ? f.x : 0
   if (f.W > 4 && along % 4 === 2) return ramps.wood[2]
   return grain('bamboo', f.side === 4 ? 5 : f.side === 5 ? 3 : 4, f, .24)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 1.6, loop: true, travel: true},
   {key: 'loop', length: 3, gesture: true}, hit(.5), {...death(2.6), settle: undefined, land: true}
  ],
  dangles: {
   fork_left: {hz: 3, fade: .3, limit: 20}, fork_right: {hz: 3, fade: .3, limit: 20},
   streamer_left: {hz: 3, fade: .25, limit: 30}, streamer_right: {hz: 3, fade: .25, limit: 30},
   ribbon_0: {hz: 2, fade: .25, limit: 30}, ribbon_1: {hz: 2, fade: .22, limit: 26},
   ribbon_2: {hz: 2, fade: .2, limit: 24}, ribbon_3: {hz: 2, fade: .2, limit: 22}
  },
  idle(p, u, t) {
   const beats = hold(u, .3, .36, .52, .6), tug = bounce(u, .68, .08), look = hold(u, .06, .12, .24, .3)
   p.move('heart', 1.4 * wave(u, .1), sky + 1.2 * wave(u, .3) + 1.4 * beats, 1.2 * tug)
   p.turn('heart', 8 + 3 * wave(u, .2) - 6 * tug, 4 * wave(u, .15), 6 * wave(u, .05))
   p.turn('head', -8 - 3 * wave(u, .2) + 4 * tug, 14 * look, -5 * wave(u, .05))
   beat(p, 6 * u, .16 + .7 * beats)
   p.turn('tail', 5 * wave(u, .4) + 6 * tug, 4 * wave(u, .3))
   ribbon.forEach((name, i) => p.turn(name, 14 + 6 * wave(u, .2 + .15 * i, 2), 8 * wave(u, .1 + .18 * i, 2)))
   p.blink(t, .9, 2.9)
  },
  // Flap, flap, glide.
  fly(p, u) {
   const power = 1 - hold(u, .56, .66, .88, .98)
   p.move('heart', 0, sky - 1.6 * power * wave(u, .1, 4 * .75))
   p.turn('heart', -4, 2 * wave(u, .2), 9 * wave(u, .15))
   p.turn('head', 3, 0, -7 * wave(u, .15))
   beat(p, unit(u / .66) * 2, power)
   ribbon.forEach((name, i) => p.turn(name, 3 + 9 * wave(u, .15 * i, 2), 7 * wave(u, .2 + .15 * i)))
  },
  loop(p, u) {
   const go = smooth((u - .14) / .66), angle = 2 * Math.PI * go, r = 13
   p.move('heart', 0, sky + r * (1 - Math.cos(angle)), -r * Math.sin(angle))
   const hang = 1 - hold(u, .02, .16, .84, .98)
   p.turn('heart', 360 * go + 8 * hang)
   p.turn('head', -8 * hang)
   beat(p, 4 * u, .16 + .84 * hold(u, 0, .1, .92, 1) * (1 - hold(u, .3, .4, .7, .85)))
   ribbon.forEach(name => p.turn(name, 14 * hang - 20 * hold(u, .2, .4, .7, .9)))
  },
  hit(p, u) {
   const k = hold(u, 0, .16, .24, .8)
   p.move('heart', 0, sky - 2 * k, 2 * k)
   p.turn('heart', 8 + 10 * k, 0, 14 * k)
   p.turn('head', -8 - 4 * k)
   ribbon.forEach(name => p.turn(name, 14))
   beat(p, 2 * u, .8 * k)
   p.shut(hold(u, 0, .1, .6, .9))
  },
  death(p, u) {
   const fall = unit(u / .72), fold = smooth((u - .5) / .25), limp = smooth(u / .4)
   p.move('heart', 0, sky)
   p.turn('heart', -30 * hold(u, .05, .3, .6, .76), 540 * smooth(fall), 14 * limp + 3 * bounce(u, .8, .05))
   beat(p, 0, 0, {arm: 9 + 34 * hold(u, .1, .3, .6, .78) - 12 * fold, fold: .8 * fold})
   p.turn('head', -14 * fold, 12 * fold)
   ribbon.forEach(name => p.turn(name, 14 * (1 - limp)))
   p.shut(smooth((u - .5) / .14))
  }
 }
}
