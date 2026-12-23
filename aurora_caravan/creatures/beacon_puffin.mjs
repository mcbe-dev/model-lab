import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, plumage, drawn, shade, ramp} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, settle, hit, death, blink, look} from '../moves.mjs'

const {abs} = Math
const ink = ramp('0f1320 171d2e 212a40 2d3853 3c4a68 50617f 6c7f9c 93a5bd')
const down = ramp('8088a2 a3a9bd c2c8d5 dbdfe6 eeefef f9f7f2 fffdf8')
const ash = ramp('747c92 979eb0 b5bac6 cdd0d7 dfe0e3 eeedeb')
const ember = ramp('7a1e16 a52c16 cf431b ec6324 fb8a3e ffb46c')
const butter = ramp('b08338 d2a851 eccb7a fae3a4 fff3cd')
const steel = ramp('28344e 3a4a6a 516588 6e84a6 92a6c2')
const web = ramp('8a2f10 b5470f dc6414 f38427 ffa552 ffc886')

// A black coat with a white front. The edge runs back as it goes down, under the wing,
// and a black collar closes over the breast.
const body = coat((x, y, z) => {
 if (y < 12.6 && z < -3 + (13.8 - y) * .5) return [down, y < 6 ? 3.2 : 4.6]
 return [ink, y > 12 ? 2.8 : 2]
}, {length: 5, share: .55})
const breast = coat((x, y) => y > 12.6 ? [ink, 2.4] : [down, y < 8 ? 3.6 : 4.8], {length: 5, share: .6, jag: 1.2})
const collar = coat(() => [ink, 2], {length: 4, share: .5})
const thigh = coat(() => [down, 3.4], {length: 3, share: .5})
const covert = plumage(() => [ink, 2.8, 1.3], {width: 3, height: 3})
const quill = plumage(() => [ink, 1.8], {width: 2, height: 4, slant: .3})

// The pale disc is drawn on two cheek plates: a dark triangle above the eye, the
// orange ring around it, the crease behind it and the rosette at the corner of the bill.
const mirror = art => art.trim().split('\n').map(row => [...row.trim()].reverse().join('')).join('\n')
const skull = coat((x, y, z) => {
 const disc = y < 20.6 && y > 15.8 && z < 2.2 && abs(x) > 2.4
 return disc ? [ash, 3.4] : [ink, y > 21 ? 3 : 2]
}, {length: 4, share: .5, jag: 1})
const cheekArt = `
 dddddd
 gkkkdd
 goggod
 goggok
 ggooll
 yggggl
 yygggd`
const cheek = drawn(skull, {2: cheekArt, 0: mirror(cheekArt)}, {
 d: [ink, 2], g: [ash, 4.6], k: [steel, .6], o: [ember, 3], l: [ash, 3], y: [ember, 4]
})
const eye = f => {
 const along = f.side === 0 ? f.W - 1 - f.x : f.x
 if (f.side > 3 || f.side % 2) return shade('glow', 1)
 return f.y === 0 && along === 0 ? shade('glow', 4) : shade('glow', f.y ? 1 : 2)
}
// The bill carries its bands from box to box: slate, a cream line, red with a groove.
const bill = Object.assign(f => {
 const [, y, z] = f.at, reach = -z + .18 * abs(y - 18)
 const [tones, level] = reach < 6.7 ? [steel, 2] : reach < 7.9 ? [butter, 2.4] : reach > 8.7 && reach < 9.4 ? [ember, 2] : [ember, 3]
 const lit = f.side === 4 ? 1 : f.side === 5 ? -1 : f.y === 0 ? .8 : f.y === f.H - 1 ? -1 : 0
 return shade(tones, level + lit)
}, {world: true})
const base = f => shade(butter, 2 + (f.side === 4 || f.y === 0 ? 1 : 0) - (f.y === f.H - 1 || f.side === 5 ? 1 : 0) - (f.side === 1 && f.y === 3 ? 1 : 0))
// Webbed feet: lit toes with dark claws and darker skin between them.
const foot = f => shade(web, 3 + (f.side === 4 ? f.x % 2 ? 0 : 1 : 0) - (f.side === 5 ? 1 + f.x % 2 : 0))
const toe = f => shade(web, [3, 0, 3, 3, f.y === f.H - 1 ? 3 : 5, 1][f.side])
const shank = f => shade(web, 3 + (f.x === 0 ? 1 : 0) - (f.y % 3 === 2 ? 1 : 0))
// The lamp: a bow with a fold beside the knot, checked brass plates and a glass that is brightest in the middle.
const ribbon = f => shade('cloth', 3.6 + (f.side === 4 || f.y === 0 ? 1 : 0) - (f.side === 5 ? 2 : 0) - (f.side === 1 && f.y > 0 && f.x % 3 === 1 ? 1.4 : 0))
const hood = f => shade('brass', f.side === 5 ? (f.x + f.y) % 2 : f.side === 4 ? 3 + (f.x + f.y) % 2 : f.x % 3 ? 2 : 4)
const pane = f => f.side > 3 ? shade('brass', 1) : shade('glow', f.x === 1 ? f.y === 1 ? 4 : 2 : f.y === 1 ? 1 : 0)

export function model(creature) {
 const {bone, box, beam} = creature('beacon_puffin', {
  story: 'A puffin carries a little aurora lamp on a cord around its neck. It stands at the edge of the ice and bows the caravan across.',
  role: 'Creature', health: 10, collision: {width: .6, height: 1.2}, yaw: .62, pitch: .2,
  paints: {body, breast, collar, thigh, covert, quill, skull, cheek, peeper: eye, bill, base, foot, toe, shank, ribbon, hood, pane}
 })
 bone('heart', 0, 7, 2.2, 'root')
 box('body', 0, 7.4, 2, 8, 7, 8, {pitch: 10})
 box('thigh', 0, 4.3, 1.2, 5, 2, 6)
 bone('tail', 0, 6.6, 5.4)
 box('quill', 0, 6.2, 7, 5, 1, 4, {pitch: 24})
 box('quill', 0, 5.2, 8.6, 3, 1, 3, {pitch: 30})

 bone('chest', 0, 9.6, 1.6)
 box('body', 0, 10.4, .2, 9, 8, 8)
 box('body', 0, 13.6, 1.2, 7, 3, 7)
 bone('breast', 0, 9.6, -3.4, 'chest')
 box('breast', 0, 10.6, -4.6, 7, 8, 2)
 box('breast', 0, 9.4, -5.6, 5, 5, 1)
 box('breast', 0, 7, -3.4, 6, 4, 2, {pitch: -16})

 bone('neck', 0, 14.2, .2, 'chest')
 box('collar', 0, 14.8, -.2, 5, 4, 5)
 bone('head', 0, 16.2, 0, 'neck')
 box('skull', 0, 19.1, 2.5, 8, 7, 5)
 box('skull', 0, 18.9, 5, 6, 5, 2)
 box('skull', 0, 22.5, .7, 5, 2, 7)
 box('skull', 0, 18.4, -1.4, 4, 6, 5)
 for (const s of sides) box('cheek', s * 2.44, 18.7, -1.23, 2, 7, 6, {yaw: s * 28})
 box('base', 0, 18.7, -4.5, 4, 6, 1)
 box('bill', 0, 19.1, -6.2, 3, 4, 3, {pitch: -5})
 box('bill', 0, 18.7, -8.5, 2, 3, 2, {pitch: -6})
 box('bill', 0, 18, -9.9, 1, 2, 1, {pitch: -6})
 bone('jaw', 0, 17, -4.4, 'head')
 box('bill', 0, 15.9, -6, 3, 2, 3, {pitch: 8})
 box('bill', 0, 16.4, -8.3, 2, 1, 2, {pitch: 12})
 bone('eyes', 0, 19.2, -1.6, 'head')
 for (const s of sides) box('peeper', s * 3.14, 19.2, -1.61, 1, 2, 2, {yaw: s * 28})

 for (const s of sides) {
  bone('wing_' + side(s), s * 4.4, 13.4, -.6, 'chest')
  box('covert', s * 5, 11.2, .2, 2, 5, 6, {pitch: 8})
  box('covert', s * 4.7, 8.8, 1.6, 1, 7, 5, {pitch: 18})
  bone('tip_' + side(s), s * 4.6, 7.4, 2.8, 'wing_' + side(s))
  box('quill', s * 4.4, 5.6, 4.2, 1, 5, 3, {pitch: 30})
 }

 bone('bow', 0, 13.8, -5.2, 'chest')
 box('hem', 0, 14.9, -.3, 8, 1, 8, {pitch: -5})
 box('brass', 0, 13.6, -6, 2, 2, 2)
 for (const s of sides) box('ribbon', s * 2.3, 13.8, -5.8, 3, 2, 1, {roll: -s * 14})
 bone('lantern', 0, 13.4, -7.4, 'chest')
 box('iron', 0, 12.4, -8, 1, 2, 1)
 box('snow', 0, 11.3, -8.6, 3, 1, 3)
 box('hood', 0, 10.7, -8.6, 4, 1, 4)
 box('pane', 0, 8.9, -8.6, 3, 3, 3)
 box('hood', 0, 7.1, -8.6, 4, 1, 4)

 for (const s of sides) {
  const x = s * 2.4, name = side(s)
  bone('leg_' + name, x, 7, 2.4, 'heart')
  box('thigh', x + s * .3, 5.6, 2.8, 3, 4, 4)
  bone('shin_' + name, x, 4.4, 4, 'leg_' + name)
  beam('shank', [x, 4.6, 4], [x, 1.2, 2.6], 2, 2, 1)
  bone('paw_' + name, x, 1.4, 2.6, 'shin_' + name)
  box('foot', x, .85, 2.5, 2, 1, 3)
  box('foot', x + s * .3, .5, -.2, 4, 1, 3, {yaw: -s * 10})
  for (const i of [-1, 0, 1]) box('toe', x + s * .6 + i * 1.5, .85, -2.2 + abs(i) * .5, 1, 1, 2, {yaw: -s * 10 - i * 12})
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.2, loop: true}, {key: 'walk', length: .8, loop: true, rate: .74},
  {key: 'bow', length: 4.4, gesture: true}, hit(), death(2.4)
 ],
 limbs: {left: -1, right: -1},
 soft: {
  lantern: {freq: 2.2, damp: .3, hang: 1, limit: 60, thick: 2.6, slack: .6},
  tail: {freq: 4, damp: .35, limit: 20, slack: .3},
  tip_left: {freq: 5, damp: .4, limit: 14, slack: .3}, tip_right: {freq: 5, damp: .4, limit: 14, slack: .3}
 },
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 // Looks with one eye, then with the other, and lifts the free foot in between.
 idle(p, u, t) {
  const left = look(u, .08, .14, .36, .44), right = look(u, .54, .6, .82, .92)
  const lean = hold(u, .38, .46, .54, .64), tap = bump(u, .5, .045)
  p.move('heart', 1.1 * lean)
  p.turn('heart', 0, 0, -3 * lean)
  p.move('breast', 0, .12 * wave(u, 0, 2), -.25 * breath(u * 2))
  p.step('right', 0, 1.2 * tap, -.4 * tap, 10 * tap)
  p.turn('neck', 0, -10 * left + 10 * right, 2 * lean)
  p.turn('head', 2 * left, -24 * left + 24 * right, -12 * left + 12 * right)
  p.turn('tail', 0, 12 * settle(u, .62, {swings: 12, fade: .07}))
  blink(p, t, [.35, 2, 3.7])
 },
 // An eager waddle: the body rolls over the standing foot and the head stays level.
 walk(p, u) {
  gait(p, u, {order: gaits.waddle, stride: 5.5, rise: 1.9, duty: .58, peel: 20, land: 14, tuck: 14})
  p.move('heart', .9 * wave(u, .04), .1 + .35 * wave(u, .17, 2))
  p.turn('heart', -4, 7 * wave(u, -.25), -9 * wave(u, .04))
  p.turn('neck', 0, -4 * wave(u, -.25), 5 * wave(u, .06))
  p.turn('head', 4, -3 * wave(u, -.25), 4 * wave(u, .06))
  motion.wings(p, 16 + 3 * wave(u, .1, 2), -6)
 },
 // Draws itself up, bows deep over the lamp, shakes its feathers into place and lifts the bill.
 bow(p, u, t) {
  const tall = hold(u, .02, .11, .15, .24), nod = hold(u, .16, .3, .56, .7), dip = nod + .08 * bump(u, .3, .05)
  const sweep = hold(u, .13, .26, .58, .72), proud = hold(u, .82, .88, .93, 1)
  const shake = settle(u, .7, {swings: 14, fade: .07}) * ease(u, .7, .73)
  p.move('heart', 0, .5 * tall - .4 * dip + .3 * proud, 1.6 * dip)
  p.turn('heart', 5 * tall - 21 * dip + 4 * proud, 0, 4 * shake)
  p.turn('chest', -8 * dip, 3 * shake)
  p.turn('head', 7 * tall - 6 * dip + 18 * proud, -5 * shake)
  motion.wings(p, 6 * tall + 26 * sweep + 9 * abs(shake), -38 * sweep)
  p.turn('tail', -14 * sweep, 22 * shake)
  blink(p, t, [.3, 3.1], hold(u, .2, .28, .55, .62))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 10 * k)
  p.turn('head', -8 * k, 14 * k)
  p.turn('jaw', -20 * k)
  motion.wings(p, 34 * k)
  blink(p, 0, [], k)
 },
 // The knees fold, the bird slides onto its breast, and the bill comes down last, to one side.
 death(p, u) {
  const sink = ease(u, .06, .32), tip = ease(u, .24, .52), rest = ease(u, .48, .82)
  p.limp(ease(u, .2, .6))
  p.move('heart', 0, -3.2 * sink + 3 * tip, -3 * tip)
  p.turn('heart', -50 * tip, 0, 10 * tip)
  p.move('neck', 0, 0, -.6 * rest)
  p.turn('neck', 6 * tip - 12 * rest, 14 * rest)
  p.turn('head', 14 * tip - 20 * rest, 18 * rest, 12 * rest)
  motion.wings(p, 46 * tip)
  blink(p, 0, [], ease(u, .4, .62))
 }
}
