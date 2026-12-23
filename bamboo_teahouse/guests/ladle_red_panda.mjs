import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, lateral} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash, clamp} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, asin, atan2, PI, SQRT2} = Math
const tail = ['tail_0', 'tail_1', 'tail_2', 'tail_3']

// Rust-red fur, a color no shared ramp has.
const rust = ['54190f', '7a2614', '9c3519', 'ba4a20', 'd2642c', 'e68642']
function fur(f, base = 3, strokes = .13) {
 const {x, y, H, side} = f, key = side * 17 + f.W, n = hash(x, Math.floor((y + Math.floor(hash(x, 1, key) * 3)) / 3), key)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (side < 4 && y === 0 && H > 2) tone = base + 1
 else if (side < 4 && y === H - 1 && H > 3 && n < .7) tone = base - 1
 return rust[clamp(side === 5 ? tone - 1 : tone, 5)]
}

// A tilted workbench: parts are laid out flat around one point and leave it turned together.
const product = (a, b) => a.map(row => b[0].map((_, i) => row.reduce((sum, v, k) => sum + v * b[k][i], 0)))
const turned = (pitch, yaw, roll) => {
 const [a, b, c] = [pitch, yaw, roll].map(v => v * PI / 180)
 return product(product([[cos(c), -sin(c), 0], [sin(c), cos(c), 0], [0, 0, 1]], [[cos(b), 0, sin(b)], [0, 1, 0], [-sin(b), 0, cos(b)]]), [[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]])
}
function bench(box, at, frame) {
 return (paint, x, y, z, w, h, d, spin = turned(0, 0, 0)) => {
  const m = product(frame, spin), [px, py, pz] = frame.map((row, i) => at[i] + row[0] * x + row[1] * y + row[2] * z)
  box(paint, px, py, pz, w, h, d, {pitch: atan2(m[2][1], m[2][2]) * 180 / PI, yaw: asin(-m[2][0]) * 180 / PI, roll: atan2(m[1][0], m[0][0]) * 180 / PI})
 }
}

export default {
 id: 'ladle_red_panda',
 story: 'A red panda who keeps the soup ladle strapped to its back like a sword. When anyone comes too close to the pot it rears up on its hind legs to look twice as big.',
 role: 'Creature', health: 16, collision: {width: .9, height: 1.3}, yaw: .62, pitch: .26,
 build({bone, box}) {
  bone('heart', 0, 8.6, 0, null)
  box('coat', 0, 9.8, -3.6, 7, 7, 9)
  box('bib', 0, 8.8, -8.4, 6, 6, 2)
  // Harness: a jade girth behind the elbows, a saddle pad and a baldric that runs from the pad over the left shoulder
  // and down across the chest, with a gold buckle.
  box('strap', 0, 9.7, -.2, 8, 8, 2)
  box('sash', 2.7, 13.2, -4.6, 2, 1, 8)
  box('sash', .3, 9, -9.5, 8, 2, 1, {roll: 34})
  box('buckle', -.2, 8.7, -9.9, 3, 3, 1, {roll: 34})
  box('pad', 0, 14.3, 2.6, 6, 2, 6)
  bone('hips', 0, 9.5, 1)
  box('coat', 0, 9.7, 5.6, 8, 8, 10)
  box('rump', 0, 10.2, 10.6, 5, 6, 2)

  // The ladle lies across the back: bowl behind the right shoulder, hook past the left hip.
  bone('ladle', 0, 15.2, 3)
  const lay = bench(box, [-.2, 16.9, 5.3], product(turned(0, 44, 0), product(turned(22, 0, 0), turned(0, 0, -42))))
  lay('cane', 0, 0, 1.5, 2, 2, 19)
  lay('cord', 0, 0, 1.6, 3, 3, 5)
  lay('gold', 0, 0, -7.2, 3, 3, 1)
  lay('gold', 0, 0, 10.2, 3, 3, 1)
  lay('hook', 0, 0, 12, 1, 1, 2)
  lay('hook', 0, 2, 12.5, 1, 3, 1)
  lay('hook', 0, 3, 11, 1, 1, 2)
  // The bowl is an octagon of eight leaning walls on a flat base.
  const tip = turned(14, 0, 0), bowl = [0, -2.4, -12.9]
  lay('base', ...bowl, 6, 1, 4, tip)
  lay('base', ...bowl, 4, 1, 6, tip)
  for (let i = 0; i < 8; i++) {
   const spin = product(tip, turned(0, i * 45, 0)), out = product(spin, [[0], [2.2], [-4]]).map(([v], k) => v + bowl[k])
   lay('brass', ...out, 4, 5, 1, product(spin, turned(-14, 0, 0)))
  }

  bone('head', 0, 12.4, -7)
  box('scruff', 0, 13.2, -7, 7, 6, 5, {pitch: 24})
  box('face', 0, 15.6, -11.7, 10, 8, 7)
  box('crown', 0, 19.6, -11.5, 7, 1, 5)
  box('muzzle', 0, 13.4, -16.2, 4, 3, 3)
  box('nose', 0, 14.6, -17.6, 2, 1, 1)
  for (const s of sides) {
   box('cheek', s * 5, 13.9, -11.8, 3, 4, 5)
   box('tuft', s * 6, 12.9, -11.2, 2, 3, 3, {roll: -s * 14})
   box('bead', s * 3, 15.6, -15, 2, 2, 1)
   box('brow', s * 3.2, 17.9, -15.3, 3, 2, 1)
  }
  bone('lids', 0, 15.6, -15, 'head')
  for (const s of sides) box('lid', s * 3, 15.6, -13.7, 2, 2, 1)
  bone('jaw', 0, 12, -13.7, 'head')
  box('chin', 0, 11.5, -15.3, 3, 1, 4)
  for (const s of sides) {
   bone('ear_' + side(s), s * 4.4, 18.4, -10.7, 'head')
   box('ear', s * 5.4, 20, -10.7, 4, 4, 2, {roll: -s * 24})
   box('eartip', s * 6.4, 22.3, -10.7, 3, 1, 2, {roll: -s * 24})
  }

  for (const s of sides) {
   // The legs stand beside the body and overlap it by about one unit, so no swing can sink them deeper into it.
   // The elbow and the hock sit behind the line from hip to foot and fold backward; the toes point a little inward.
   const right = side(s)
   bone('leg_front_' + right, s * 4.2, 11, -5.7)
   box('sleeve', s * 4.5, 8.9, -5.1, 4, 7, 5, {pitch: -10})
   bone('shin_front_' + right, s * 4.5, 6.2, -3.3, 'leg_front_' + right)
   box('sock', s * 4.8, 4.6, -4.5, 4, 6, 4, {pitch: 12})
   bone('paw_front_' + right, s * 4.8, 1.8, -5.7, 'shin_front_' + right)
   box('paw', s * 4.8, 1, -6.7, 5, 2, 5, {yaw: s * 9})
   bone('claws_' + right, s * 4.8, .8, -8.8, 'paw_front_' + right)
   for (const i of [-1, 0, 1]) box('claw', s * 4.4 + i * 1.6, .8, -8.9 - i * s * .25, 1, 1, 2, {yaw: s * 9})
   bone('leg_rear_' + right, s * 4.2, 11, 6.6, 'hips')
   box('haunch', s * 4.9, 9, 6.8, 4, 8, 7)
   bone('shin_rear_' + right, s * 4.6, 5.9, 10, 'leg_rear_' + right)
   box('sock', s * 4.6, 4.7, 9.2, 4, 6, 4, {pitch: 8})
   bone('paw_rear_' + right, s * 4.7, 1.8, 8.2, 'shin_rear_' + right)
   box('paw', s * 4.8, 1, 7.2, 5, 2, 6, {yaw: s * 7})
  }

  // Ringed tail: every bone carries a thick rust ring and a cream ring that reaches into the next bone.
  let y = 11, z = 11
  ;[[14, 4], [-6, 6], [-26, 6], [-46, 5]].forEach(([pitch, wide], i) => {
   const a = pitch * PI / 180, spot = d => [0, y - sin(a) * d, z + cos(a) * d]
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'hips')
   box('ring', ...spot(1.4), wide, wide, 3, {pitch})
   box('pale', ...spot(4.2), wide - 1, wide - 1, 5, {pitch})
   ;[, y, z] = spot(5)
  })
  box('tip', 0, y + 1.2, z + 1.2, 3, 3, 3, {pitch: -46})
 },
 coats: {
  coat(f) {
   const {x, y, H, side} = f
   if (side === 5 || side < 4 && y >= H - 3 - jag(x, 1, side)) return pelt('ink', 2, f)
   return fur(f)
  },
  bib: f => pelt('ink', 2, f),
  // Round face: white brow spots and cheeks, tear stripes from the eyes to the corners of the mouth.
  face(f) {
   const {x, y, W, H, side} = f, c = Math.min(x, W - 1 - x)
   if (side === 1) {
    if (y > 4 && c === 2) return rust[y > 5 ? 1 : 2]
    if (y > 4 || c === 0 && y > 2) return pelt('linen', 4, f, {edges: false})
    if (c === 4 && y > 2) return rust[4]
   }
   if (side === 5) return pelt('ink', 2, f)
   return fur(f)
  },
  brow: f => ramps.linen[f.side === 5 ? 3 : f.side < 4 && f.y > 0 ? 4 : 5],
  crown: f => fur(f, 4),
  scruff: f => f.side === 5 || f.side < 3 && f.y >= f.H - 3 - jag(f.x, 1, f.side) ? pelt('ink', 2, f) : fur(f),
  lid: f => fur(f, 2),
  cheek: f => f.side === 3 ? fur(f) : pelt('linen', 4, f),
  tuft: f => f.side < 4 && f.y === f.H - 1 && f.x % 2 ? ramps.linen[2] : pelt('linen', 4, f, {edges: false}),
  muzzle: f => f.side === 1 && f.y === f.H - 1 && center(f) < 1 ? ramps.linen[1] : pelt('linen', 5, f, {edges: false, strokes: .1}),
  chin: f => f.side === 4 ? ramps.pink[2] : pelt('linen', 4, f),
  bead: f => ramps.ink[f.side === 1 && f.y === 0 ? f.x === 0 ? 5 : 1 : 0],
  ear(f) {
   const {x, y, W, side} = f
   if (side === 1) return rim(f) === 0 && y < f.H - 1 ? ramps.linen[5] : ramps.ink[y % 2 ? 1 : 2]
   if (side === 3) return fur(f, 3)
   return ramps.linen[(x + y) % 3 ? 5 : 4]
  },
  eartip: f => ramps.linen[f.side === 3 ? 4 : 5],
  sleeve(f) {
   if (f.side < 4 && f.y < 1 + jag(f.x, 1, f.side)) return rust[2]
   return f.side === 4 ? fur(f) : pelt('ink', 2, f)
  },
  haunch(f) {
   const {x, y, side} = f
   if (side < 4 && y < 3 + jag(x, 1, side)) return fur(f)
   return side === 4 ? fur(f) : pelt('ink', 2, f, {edges: false})
  },
  sock: f => pelt('ink', 2, f),
  paw: f => pelt('ink', f.side === 4 ? 3 : 2, f),
  claw: f => ramps.dough[f.side === 4 ? 4 : 3],
  rump: f => fur(f, 2),
  tip: f => fur(f, 1),
  ring: f => fur(f, 3, .2),
  pale: f => pelt('dough', 3, f),
  strap(f) {
   if (f.side === 0 || f.side === 2) return f.x === 0 ? ramps.gold[3] : grain('jade', 3, f)
   return f.side === 4 && f.y === 0 ? ramps.gold[4] : grain('jade', f.side === 5 ? 2 : 3, f)
  },
  sash: f => f.side < 4 && f.y === f.H - 1 ? ramps.gold[3] : grain('jade', 3, f),
  buckle: f => f.side === 1 && rim(f) > 0 ? ramps.jade[1] : grain('gold', 4, f),
  pad: f => f.side < 4 && f.y === f.H - 1 ? ramps.gold[3] : grain('jade', f.side === 4 ? 4 : 3, f),
  gold: f => grain('gold', f.side === 4 ? 4 : 3, f),
  hook: f => grain('gold', f.side === 4 ? 4 : 2, f),
  cord: f => ramps.scarlet[(f.side === 0 || f.side === 2 ? f.x : f.y) % 2 ? 1 : f.side === 4 ? 4 : 3],
  cane(f) {
   const along = f.side === 0 || f.side === 2 ? f.x : f.y
   if ((f.side === 0 || f.side === 2 || f.side > 3) && along % 6 === 3) return ramps.wood[1]
   return grain('bamboo', f.side === 4 ? 5 : 4, f, .24)
  },
  brass(f) {
   if (f.side < 4 && f.y === 0 || f.side === 4) return ramps.gold[5]
   if (f.side === 3) return ramps.gold[f.y === f.H - 1 ? 0 : hash(f.x, 1, f.y >> 1) > .7 ? 2 : 1]
   return ramps.gold[f.y === f.H - 1 ? 2 : f.x === 1 ? 4 : 3]
  },
  base: f => ramps.gold[f.side === 4 ? rim(f) > 0 ? 1 : 0 : rim(f) > 0 ? 3 : 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .8, loop: true, pace: true},
   {key: 'rear', length: 3.4, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   ear_right: {hz: 4.2, fade: .32, limit: 18}, ear_left: {hz: 4.2, fade: .32, limit: 18},
   tail_1: {hz: 2.2, fade: .3, limit: 14, rear: {limit: 7}}, tail_2: {hz: 2.4, fade: .28, limit: 16, rear: {limit: 8}}, tail_3: {hz: 2.8, fade: .26, limit: 20, rear: {limit: 10}}
  },
  idle(p, u, t) {
   const shift = wave(u, .1), look = hold(u, .1, .17, .4, .47), back = hold(u, .56, .62, .82, .9)
   p.move('heart', .5 * shift, -.3 * breath(2 * u) - .2)
   p.turn('heart', .5 * wave(u, .3), shift, .8 * shift)
   p.turn('hips', 0, -1.5 * shift, -.6 * shift)
   p.turn('head', 1.4 * wave(u, .05, 2) + 3 * look, 14 * look - 14 * back, 6 * look - 5 * back)
   p.turn('tail_0', 2 * wave(u, .2), 9 * wave(u, .15))
   p.turn('ear_left', 0, 0, 14 * bounce(u, .3, .03))
   p.turn('ear_right', 0, 0, -14 * bounce(u, .52, .03))
   p.blink(t, .5, 2.3, 3.4)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .7 * wave(u, .1), bob(u, .35) - .4)
   p.turn('heart', .8 * wave(u, .1, 2), 3 * wave(u, .1), 2.4 * wave(u, .1))
   p.turn('hips', 0, -6 * wave(u, .1), 3 * wave(u, .1))
   p.turn('head', 1 - wave(u, .2, 2), -3 * wave(u, .1), -2 * wave(u, .15))
   p.turn('tail_0', 2 * wave(u, .1, 2), 9 * wave(u, .3))
   p.turn('ladle', wave(u, .2, 2), 0, 1.5 * wave(u, .25))
   gait(p, u, {travel: 8, rise: 1.8, duty: .625, order: lateral})
  },
  // Threat pose: it gathers itself, rears up with both arms thrown wide, sways on its hind feet with the tail as a prop,
  // leans in for one snarl and drops back onto the front paws.
  rear(p, u, t) {
   const load = bounce(u, .09, .09), up = hold(u, .12, .24, .74, .85) + .06 * bounce(u, .26, .06), land = bounce(u, .89, .07)
   const arms = hold(u, .145, .27, .74, .84), sway = arms * wave(u, .02, 3), claw = arms * wave(u, .1, 6), snarl = hold(u, .44, .49, .57, .64)
   p.move('heart', -.25 * sway, 6.6 * up - 1.2 * load - 1.3 * land, 2.4 * up + .8 * load - snarl)
   p.turn('heart', 66 * up - 3 * load - 3 * land - 7 * snarl, 0, 3 * sway)
   p.move('head', 0, up, -1.6 * up)
   p.turn('head', -56 * up + 5 * load - 5 * land + 9 * snarl, 0, -4 * sway)
   p.turn('ladle', -12 * up)
   p.turn('tail_0', -44 * up + 5 * snarl, 4 * sway)
   p.turn('jaw', -9 * arms - 12 * snarl)
   p.blink(t, .25, 3.1)
   stand(p)
   for (const s of sides) {
    // The front paws push off, let go of the floor and find it again on the way down.
    const arm = side(s)
    p.ease('leg_front_' + arm, arms, 84 + 6 * s * claw + 12 * snarl, -s * 50)
    p.ease('shin_front_' + arm, arms, 12 + 6 * s * claw)
    p.ease('paw_front_' + arm, arms, -58 - 8 * s * claw)
    p.move('leg_front_' + arm, s * .8 * arms)
    p.move('claws_' + arm, 0, 0, -.8 * arms)
    p.turn('ear_' + arm, 8 * load - 10 * land - 12 * snarl)
   }
  },
  hit(p, u) {
   const k = jolt(p, u)
   for (const s of sides) p.turn('ear_' + side(s), -20 * k)
   p.turn('tail_0', -16 * k)
   p.turn('jaw', -10 * k)
  },
  death(p, u) {
   // The body rises a little as it tips over its own feet.
   p.move('heart', 0, 2.4 * bounce(u, .33, .09))
   const {rest} = collapse(p, u, {height: 8, roll: 84, sag: 1.6})
   // Lying on its left side, the tail sinks to the floor.
   for (const name of tail) p.turn(name, 4 * rest, 10 * rest)
   p.turn('jaw', -12 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
