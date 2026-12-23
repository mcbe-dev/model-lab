import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, bounce, arc, hit, death, four, diagonal} from '../beats.mjs'
import {ramps, rim, shade, cluster, clamp} from '../pigments.mjs'
import {stride, ring} from '../limbs.mjs'
import {blow} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const curl = [6, 34, 68, 104, 146, 192, 236]
const front = leg => leg.includes('front')
const hand = name => name.endsWith('left') ? 1 : -1
const plant = (p, leg, at = {}) => p.foot(leg, {bend: front(leg) ? -1 : 1, ...at})
const stand = (p, at) => four.forEach(leg => plant(p, leg, at))
const tilt = 28
// The eyes look half forward, so a lid closes along its own slant instead of straight sideways.
function shut(p, amount) {
 p.shut(amount)
 for (const s of sides) p.move('lid_' + side(s), s * .2 * amount, 0, -amount)
}
// A lizard moves its head in jerks: there within two frames, a pause, and back.
const snap = (t, from, to) => hold(t, from, from + .1, to, to + .12)
// The tongue leaves the corner of the mouth, then folds up over the eye on that side; `wipe` draws it across.
function lap(p, out, s, wipe) {
 const slide = smooth(2 * out), fold = smooth(2 * out - 1)
 p.move('tongue', s * 5.4 * slide, 2.2 * fold, -.6 * slide)
 p.turn('tongue', 30 * fold, -s * 56 * slide)
 p.turn('tongue_tip', 62 * fold, 0, s * 44 * (wipe - .5) * fold)
}
// Bends the tail from its curl toward other angles: `goal` lists how steeply every segment rises.
function bow(p, goal, amount) {
 let last = 0
 curl.forEach((rise, i) => {
  const off = (rise - goal[i]) * (amount.call ? amount(i) : amount)
  p.turn('tail_' + i, off - last)
  last = off
 })
}
const loop = [70, 90, 132, 153, 163, 180, 232], spring = [34, 46, 58, 66, 74, 82, 90]
const blink = (p, t, ...times) => shut(p, Math.max(...times.map(at => hold(t, at - .1, at - .03, at + .04, at + .14))))
// The tail stands in a curl, so a sideways swing is a yaw at its root and a roll where it points up.
function sway(p, i, amount) {
 const a = curl[i] * Math.PI / 180
 p.turn('tail_' + i, 0, amount * Math.cos(a), -amount * Math.sin(a))
}

export default {
 id: 'chili_gecko',
 story: 'A gecko that naps in the spice drawer. Its tail curls tighter as the day gets hotter.',
 role: 'Creature', health: 12, collision: {width: 1, height: .9}, yaw: .86, pitch: .28,
 build({bone, box}) {
  bone('heart', 0, 7.5, 5, null)
  box('skin', 0, 7.8, 5.5, 9, 6, 11)
  box('back:4', 0, 11.1, 5.6, 6, 1, 10)
  box('belly', 0, 4.8, 5.6, 7, 2, 10)
  box('band', 0, 8, 6.6, 10, 6, 2)

  bone('chest', 0, 7.5, 1)
  box('skin', 0, 8, -2.2, 10, 6, 9)
  box('back:3', 0, 11.4, -2.2, 7, 1, 8)
  box('belly', 0, 4.8, -2.2, 8, 2, 8)
  box('band', 0, 8.2, -2.2, 11, 6, 2)

  bone('head', 0, 9.5, -7, 'chest')
  box('skin', 0, 9.4, -7.4, 7, 5, 5)
  box('skull', 0, 12, -12, 10, 6, 8)
  box('cheek', 0, 10.4, -11.4, 13, 4, 6)
  box('snout', 0, 11.1, -17.2, 9, 5, 5, {pitch: -8})
  box('nose', 0, 10.3, -20.2, 7, 4, 3, {pitch: -8})
  for (const s of sides) {
   const eye = {yaw: s * tilt, pivot: [s * 5.2, 13.2, -13]}
   box('socket', s * 5.2, 13.2, -13, 3, 7, 5, eye)
   box('socket', s * 5.2, 13.2, -13, 3, 5, 7, eye)
   box('slit', s * 6.7, 13.2, -13, 2, 5, 5, eye)
   box('pupil', s * 6.9, 13.2, -13, 3, 3, 3, eye)
  }
  for (const s of sides) {
   bone('lid_' + side(s), s * 5.2, 13.2, -13, 'head')
   box('lid', s * 5.4, 13.2, -13.1, 2, 5, 5, {yaw: s * tilt})
  }
  bone('jaw', 0, 8, -9, 'head')
  box('jaw', 0, 7.5, -12, 12, 2, 6)
  box('jaw', 0, 7.5, -17.6, 8, 2, 7)
  bone('tongue', 0, 8.9, -12, 'jaw')
  box('tongue', 0, 8.9, -14.4, 3, 1, 5)
  bone('tongue_tip', 0, 8.9, -16.6, 'tongue')
  box('tongue', 0, 8.9, -18.4, 3, 1, 5)

  bone('leaves', 0, 15, -11.4, 'head')
  box('calyx', 0, 16, -11.4, 5, 3, 5)
  for (const yaw of [36, 108, 180, 252, 324]) {
   box('leaf', 0, 17.7, -14.8, 4, 1, 5, {yaw, pitch: -8, pivot: [0, 17.5, -11.4]})
   box('leaf', 0, 18.8, -18, 2, 1, 3, {yaw, pitch: -21, pivot: [0, 17.5, -11.4]})
  }
  bone('stalk', 0, 17.5, -11.4, 'leaves')
  box('calyx', 0, 19, -11.2, 3, 4, 3, {pitch: -8})
  box('calyx', 0, 22, -10, 2, 4, 2, {pitch: -34})

  for (const s of sides) for (const at of [
   {name: 'front', body: 'chest', hip: [4.6, 7.6, -4], knee: [9, 7.8, -2.4], wrist: [10.4, 1.5, -5.6], thick: 3, aim: 24},
   {name: 'rear', body: 'heart', hip: [4.4, 7.4, 8], knee: [9.4, 8.2, 5.6], wrist: [11, 1.5, 8.8], thick: 4, aim: 40}
  ]) {
   const {hip, knee, wrist, thick} = at, place = ([x, y, z]) => [s * x, y, z]
   const id = kind => kind + '_' + at.name + '_' + side(s)
   const middle = (a, b) => a.map((v, i) => (v + b[i]) / 2), degrees = 180 / Math.PI
   const out = Math.atan2(knee[2] - hip[2], knee[0] - hip[0]) * degrees
   const down = Math.atan2(wrist[2] - knee[2], knee[1] - wrist[1]) * degrees
   bone(id('leg'), ...place(hip), at.body)
   box('limb', ...place(middle(hip, knee)), Math.round(knee[0] - hip[0]) + 3, thick, thick, {yaw: -s * out})
   bone(id('shin'), ...place(knee), id('leg'))
   box('limb', ...place(middle(knee, wrist)), 3, 8, 3, {pitch: -down})
   bone(id('paw'), ...place(wrist), id('shin'))
   box('palm', s * wrist[0], 1.1, wrist[2], 4, 2, 4, {yaw: -s * at.aim})
   for (const fan of [-66, -22, 22, 66]) {
    box('toe', s * wrist[0], .5, wrist[2] - 3.4, 2, 1, 4, {yaw: -s * at.aim + fan, pivot: [s * wrist[0], .5, wrist[2]]})
   }
  }

  let z = 10, y = 7.8
  curl.forEach((rise, i) => {
   const pitch = -rise, a = pitch * Math.PI / 180, w = [8, 7, 6, 6, 5, 4, 3][i], d = [7, 7, 7, 6, 6, 5, 4][i]
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
   box('tail', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d + 1, {pitch})
   if (i === 6) box('tip', 0, y - Math.sin(a) * (d + 1.4), z + Math.cos(a) * (d + 1.4), 2, 2, 3, {pitch})
   if (i % 2) box('band', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w + 1, w + 1, 2, {pitch})
   y -= Math.sin(a) * d
   z += Math.cos(a) * d
  })
 },
 coats: {
  skin: f => pepper(f),
  limb: f => pepper(f),
  // Pale scutes run on from the belly along the underside, which faces out where the tail curls up.
  tail(f) {
   const edge = Math.min(f.x, f.W - 1 - f.x)
   if (f.side === 5 && edge > 0) return ramps.gold[f.y % 3 === 2 ? 1 : 3 - (edge === 1) + (cluster(f.x, f.y, f.W, f.H) > .7)]
   return pepper(f)
  },
  skull: f => f.side === 5 ? mouth(f) : pepper(f),
  // The corner of the mouth climbs one texel at its back end, so the gecko smiles.
  cheek(f) {
   if (f.side === 5) return mouth(f)
   const ahead = aheadOf(f)
   return ahead === f.W - 2 && f.y === f.H - 2 || ahead < f.W - 2 && ahead >= 0 && f.y === f.H - 1 ? ramps.scarlet[0] : pepper(f)
  },
  snout: f => f.side === 5 ? mouth(f) : f.side < 4 && f.y === f.H - 1 ? ramps.scarlet[0] : pepper(f),
  nose(f) {
   if (f.side === 5) return mouth(f)
   if (f.side === 1 && f.y === 1 && (f.x === 0 || f.x === f.W - 1) || f.side !== 1 && f.side < 4 && f.y === 1 && aheadOf(f) === 0) return ramps.ink[0]
   if (f.side === 4) return f.y === 1 && Math.abs(f.x - 3) < 2 ? ramps.pink[3] : ramps.scarlet[5 - (f.y === 0)]
   return ramps.scarlet[f.y === f.H - 1 ? 0 : f.y === 0 ? 5 : 4]
  },
  back(f, row) {
   const at = f.side === 4 ? f.H - 1 - f.y : aheadOf(f)
   return at === +row || at === +row + 1 ? band(f) : pepper(f, 1)
  },
  band: f => band(f),
  belly(f) {
   const n = cluster(f.x, f.y, f.W, f.H, f.side, 2)
   if (f.side === 5) return ramps.gold[f.y % 3 === 2 ? 2 : 3 + (n > .7)]
   return ramps.gold[f.y ? 2 + (n > .6) : 4]
  },
  socket(f) {
   const n = cluster(f.x, f.y, f.W, f.H, f.side) > .6
   if (f.side === 0 || f.side === 2) return ramps.scarlet[1 + (f.y === 0) * 3]
   return ramps.scarlet[f.side === 4 ? 5 - n : f.side === 5 ? 1 + n : f.y === 0 ? 5 : f.y > f.H - 3 ? 2 : 3 + n]
  },
  // A round gold iris around a tall pupil; the raised middle carries the wet spark.
  slit(f) {
   if (f.side !== 0 && f.side !== 2) return ramps.scarlet[1]
   const across = Math.abs(aheadOf(f) - 2), down = Math.abs(f.y - 2)
   if (across + down === 4) return ramps.scarlet[0]
   if (!across) return ramps.ink[0]
   return ramps.orange[f.y > 2 ? 2 : 3]
  },
  pupil(f) {
   if (f.side !== 0 && f.side !== 2) return ramps.orange[f.side === 5 ? 1 : 3]
   const ahead = aheadOf(f)
   return ahead === 1 ? ramps.ink[0] : ramps.ember[ahead === 0 && f.y === 0 ? 3 : f.y === 2 ? 0 : 1]
  },
  tip: f => ramps.orange[f.side === 5 ? 1 : f.side === 4 ? 3 : 2 + (f.y === 0)],
  lid: f => f.side % 2 === 0 && f.side < 4 && f.y === 3 ? ramps.scarlet[0] : shade('scarlet', 4, f),
  jaw(f) {
   if (f.side === 4) return rim(f) ? mouth(f) : ramps.gold[5]
   if (f.side === 5) return ramps.gold[f.y % 3 === 2 ? 2 : 3 + (cluster(f.x, f.y, f.W, f.H) > .7)]
   return ramps.gold[f.y === 0 ? 5 : 3 + (cluster(f.x, f.y, f.W, f.H, f.side, 2) > .55)]
  },
  tongue: f => ramps.pink[f.x === 1 && f.side > 3 ? 2 : f.side === 4 || f.y === 0 ? 4 : 3],
  calyx: f => ramps.stalk[clamp((f.side === 4 ? 4 : f.y === f.H - 1 ? 1 : 3) + (f.x % 2 ? 0 : 1) - (cluster(f.x, f.y, f.W, f.H, f.side) > .7), 5)],
  leaf(f) {
   if (f.side !== 4) return ramps.stalk[f.side === 5 ? 1 + (f.y % 2) : 2]
   const middle = Math.abs(f.x + .5 - f.W / 2) < 1
   return ramps.stalk[middle ? 5 : 3 + (cluster(f.x, f.y, f.W, f.H) > .5)]
  },
  palm: f => f.side === 5 ? ramps.dough[rim(f) ? 3 : 4] : pepper(f),
  // Red above, with a cream pad that shows at the tip and underneath.
  toe(f) {
   if (f.side === 5) return ramps.dough[f.y > f.H - 3 || f.y < 1 ? 4 : 3]
   const tip = f.side === 4 ? f.y === f.H - 1 : f.side === 1 || aheadOf(f) === 0
   return tip ? ramps.dough[f.side === 4 && f.x ? 3 : 4] : ramps.scarlet[f.side === 4 ? 5 - (f.y < 2) : 3]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .8, loop: true, pace: true},
   {key: 'spice', length: 2.8, gesture: true}, hit(), death(2.4)
  ],
  // Stillness, then snaps: a look to the side, the tongue wipes one eye, the tail winds up a little tighter.
  idle(p, u, t) {
   const air = breath(2 * u), look = snap(t, .8, 1.55), peer = snap(t, 1.15, 1.5), lick = hold(t, 2.05, 2.25, 2.5, 2.72)
   const wipe = smooth((t - 2.25) / .25), wind = hold(t, 3, 3.18, 3.3, 3.85)
   p.move('heart', 0, -.35 * air)
   p.turn('chest', .8 * air, 5 * look)
   p.turn('head', -1.2 * air + 3 * look - 5 * peer + 7 * lick, 26 * look - 8 * peer - 9 * lick, 7 * peer - 9 * lick)
   p.move('jaw', 0, -.35 * breath(4 * u - .1))
   p.turn('jaw', -9 * lick)
   lap(p, lick, 1, wipe)
   curl.forEach((_, i) => {
    sway(p, i, 1.4 * wave(u, .1 + .07 * i))
    p.turn('tail_' + i, -i * wind)
   })
   stand(p)
   blink(p, t, .84, 2.72)
  },
  // The spine bends in an S: each shoulder swings forward with its own foot while the hips turn the other way.
  walk(p, u) {
   const bend = wave(u, -.25)
   p.turn('heart', 0, -11 * bend, 2 * wave(u))
   p.turn('chest', 0, 21 * bend, -3 * wave(u))
   p.turn('head', 2 * wave(u, .2, 2), -12 * wave(u, -.21), wave(u))
   p.move('heart', 2.2 * bend, -.5 + .35 * wave(u, .1, 2))
   p.turn('leaves', 3 * wave(u, .3, 2), 3 * wave(u, .1))
   p.turn('stalk', 6 * wave(u, .45, 2), 0, 7 * wave(u, .2))
   curl.forEach((_, i) => {
    sway(p, i, [5, 7, 8, 8, 7, 6, 5][i] * wave(u, .02 + .11 * i))
    p.turn('tail_' + i, 1.5 * wave(u, .15 + .1 * i, 2))
   })
   for (const leg of four) {
    const s = stride(u, diagonal(leg), .56)
    plant(p, leg, {x: hand(leg) * s.rise, y: 1.9 * s.rise, z: -4.5 * s.reach, pitch: -18 * s.peel + 12 * s.toe})
   }
  },
  // It tastes its own tail: the tongue curls up over the nose and licks the hot tip, a gulp, a stare, and then the heat arrives.
  spice(p, u, t) {
   const back = hold(t, .16, .46, 1, 1.14), dip = hold(t, .06, .42, .96, 1.12), bite = hold(t, .62, .69, .86, .92), lick = hold(t, .56, .68, .84, .92)
   const high = hold(t, .1, .3, .46, .62) + hold(t, .9, .97, 1.06, 1.2)
   const stare = hold(t, 1, 1.1, 1.16, 1.26), crouch = hold(t, 1.12, 1.3, 1.34, 1.42), burst = hold(t, 1.34, 1.42, 2, 2.3)
   const pant = hold(t, 1.5, 1.6, 2, 2.15) * wave(t, .1, 4), shake = ring(t, 2.1, 5, 6) * smooth((t - 2.1) / .06)
   const loose = i => hold(t, .98 + .02 * i, 1.12 + .02 * i, 2 + .05 * i, 2.35 + .06 * i)
   p.move('heart', 0, 1.2 * stare - 1.5 * crouch + 1.6 * burst + .5 * pant, .8 * crouch - .8 * burst)
   p.turn('heart', -6 * back + 2 * burst)
   p.turn('chest', 24 * back - 5 * crouch + 9 * burst + 2 * pant)
   p.turn('head', 42 * back - 4 * bite + 5 * stare - 9 * crouch + 9 * burst - 4 * pant, 6 * shake, 16 * shake)
   p.turn('jaw', -36 * back + 22 * bite - 40 * burst + 7 * pant)
   p.grow('jaw', 1 + .08 * crouch, 1 + .5 * crouch, 1 + .05 * crouch)
   p.move('tongue', 0, .2 * burst + .6 * lick, -5 * burst - 5.4 * lick)
   p.turn('tongue', 8 * burst - 5 * pant + 4 * lick)
   p.turn('tongue_tip', -16 * burst - 14 * pant + 84 * lick)
   bow(p, loop, dip)
   p.move('tail_0', 0, .3 * dip, 1 * dip)
   p.turn('tail_5', 14 * high)
   p.turn('tail_6', 44 * high)
   bow(p, spring, loose)
   curl.forEach((_, i) => p.turn('tail_' + i, 5 * ring(t, 1.02 + .03 * i, 3.2, 3.5) + 6 * ring(t, 1.4 + .03 * i, 3, 3)))
   stand(p)
   shut(p, Math.max(hold(t, .7, .78, .86, .94), hold(t, 1.24, 1.3, 1.33, 1.38), hold(t, 2.08, 2.16, 2.36, 2.46)))
  },
  // It flattens against the floor and jerks its front half aside, like a lizard dodging a hand; the tail lashes after it.
  hit(p, u, t) {
   const k = blow(u), flat = Math.max(0, k)
   p.move('heart', 1.2 * k, -2.6 * flat, 1.4 * k)
   p.turn('heart', 0, 8 * k, 3 * k)
   p.turn('chest', -3 * flat, -17 * k, 4 * k)
   p.turn('head', 7 * flat, -15 * k, 12 * k)
   p.turn('jaw', -13 * flat)
   p.turn('stalk', 16 * ring(t, .03, 4, 8), 0, 14 * ring(t, .03, 4, 8))
   curl.forEach((_, i) => {
    sway(p, i, [8, 12, 14, 14, 12, 10, 8][i] * blow(unit((u - .05 * i) / (1 - .05 * i))))
    p.turn('tail_' + i, -3 * flat)
   })
   stand(p)
   shut(p, hold(u, 0, .12, .6, .95))
  },
  // It runs out of steam: a jolt, the legs slide apart until the belly slaps the floor, one last look up. Then the heavy
  // tail tips over and takes the body along, and everything goes limp from the hips to the tail tip.
  death(p, u, t) {
   const jolt = hold(t, 0, .1, .16, .34), sink = unit((t - .24) / .36) ** 2, slap = bounce(t, .68, .08), plea = hold(t, .74, .92, 1, 1.24)
   const fall = unit((t - 1) / .36) ** 2, thud = bounce(t, 1.45, .09), limp = smooth((t - 1.3) / .4)
   const slack = i => smooth((t - 1.12 - .09 * i) / .34)
   p.move('heart', -6 * fall, 1.4 * jolt - 3.4 * sink + .5 * slap, 1.2 * jolt)
   p.turn('heart', -3 * plea, 0, 103 * fall - 7 * thud)
   p.turn('chest', 7 * jolt + 6 * plea - 4 * limp, -7 * limp)
   p.turn('head', 14 * jolt - 7 * sink + 16 * plea - 6 * limp, -10 * plea - 15 * limp, -8 * plea - 10 * limp)
   p.turn('jaw', -16 * jolt - 8 * plea - 16 * limp)
   p.move('tongue', 0, 0, -3 * limp)
   bow(p, spring, i => .5 * jolt * (1 - i / 9))
   bow(p, [4, 12, 22, 34, 46, 58, 72], slack)
   curl.forEach((_, i) => sway(p, i, -7 * plea * (1 - fall)))
   for (const leg of four) {
    const s = hand(leg), ahead = front(leg), upper = s > 0, slip = unit((t - (ahead ? .24 : .32)) / .32) ** 2
    plant(p, leg, {x: 3 * s * slip, z: (ahead ? -2.5 : 2) * slip, yaw: -14 * s * slip})
    // The legs above simply drop. The legs below sweep along the flank first, so the body never stands up on them.
    const loose = upper ? smooth((t - 1.04) / .46) : smooth((t - .98) / .16), under = smooth((t - 1.14) / .24)
    p.ease(leg, loose, 0, upper ? 0 : (ahead ? s : -s) * (60 - (ahead ? 54 : 44) * under), -s * (upper ? 74 : 86 * under))
    p.move(leg, s * (upper ? loose + 1.4 * arc(loose) : -.7 * loose), upper ? -1.3 * loose : 0)
    p.ease(leg.replace('leg', 'shin'), loose, ahead ? upper ? 14 : 4 : -14, 0, s * (upper ? -14 : 62 + (ahead ? 34 : 26) * under))
    p.level(leg.replace('leg', 'paw'), (upper ? -34 : 0) * loose, s * (upper ? -14 * slip : (ahead ? 64 : 84) * loose - 14 * slip), upper ? 12 * loose : 0)
   }
   shut(p, smooth((t - 1.4) / .16))
    }
 }
}

// Texels from the front edge of a flank, or -1 on a face that has no front edge.
function aheadOf(f) {
 return f.side === 2 ? f.x : f.side === 0 ? f.W - 1 - f.x : -1
}
const mouth = f => ramps.pink[rim(f) ? 1 + (cluster(f.x, f.y, f.W, f.H) > .5) : 0]
function band(f) {
 const n = cluster(f.x, f.y, f.W, f.H, f.side, 2)
 if (f.side === 5) return ramps.orange[1 + (n > .55)]
 if (f.side === 4) return ramps.orange[3 + (n > .5)]
 return ramps.orange[f.y === 0 ? 4 : f.y > f.H - 2 ? 1 : f.y < f.H / 2 ? 3 : 2]
}
// Glossy chilli skin: a long wet highlight below the upper edge, mottled reds under it and a dark lower edge.
function pepper(f, lift = 0) {
 const {side, x, y, W, H} = f, long = side < 4 ? x : y, across = side < 4 ? y : x
 const n = cluster(long >> 1, across, W, H, side * 3, 2), glint = cluster(long, 0, W, H, side, 3) > .62
 let tone = 4 - (n < .3 ? 1 : 0)
 if (side === 5) tone = 1 + (n > .5)
 else if (side === 4) {
  const lane = Math.min(x, W - 1 - x)
  if (lane === 1 && W > 4) return glint ? ramps.pink[3] : ramps.scarlet[5]
  tone = lane === 0 ? 4 : 4 - (n < .4 && !lift ? 1 : 0)
 } else {
  if (y === 0) tone = 4
  else if (y === 1 && H > 4) return glint ? ramps.pink[3] : ramps.scarlet[n > .3 ? 5 : 4]
  else if (y === H - 1) tone = 1
  else if (y > H * .6) tone = 2 + (n > .6)
 }
 return ramps.scarlet[clamp(tone, 5)]
}
