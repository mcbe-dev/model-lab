import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, plumage, ramp, shade} from '../coat.mjs'
import {wave, ramp as ease, hold, bump, hit, death, blink, look, settle} from '../moves.mjs'

const {sin, cos, PI, max} = Math
const pearl = ramp('566078 727e93 8f9aac aab4c2 c3cbd5 d9dfe5 ecf0f2')
const white = ramp('8a94a6 a9b2be c8ced4 e0e2e2 f0efea faf8f2 fffefa')
const ink = ramp('0e1118 171b25 222834 2f3746 414b5d')
const coral = ramp('7d1f22 a62f2c cc4735 ea6547 fb8a68 ffb594')

// Pearl grey over the back, white from the flanks down.
const body = coat((x, y, z) => y > 12.3 ? [pearl, 4] : [white, y > 9.4 ? 4.8 : 3.8, .8], {length: 4, jag: 1.4, share: .5})
const mantle = plumage(() => [pearl, 3.6], {width: 3, height: 3})
// The cap ends in one clean line from the bill through the eye to the nape.
const hood = coat((x, y, z) => y > 14.3 - max(0, z + 6.4) * .7 ? [ink, y > 16.6 ? 2.6 : 1.6, .9] : [white, y > 13.2 ? 5.4 : 4.4, .8], {length: 4, jag: 0, share: .7, edge: false})
const lore = coat((x, y) => y > 14.3 ? [ink, 1.6] : [white, 5], {jag: 0, edge: false, share: 0})
const eye = f => {
 const glow = {0: ['kwg', 'kgg'], 1: ['g', 'g'], 2: ['gwk', 'ggk']}[f.side]?.[f.y][f.x]
 return glow === 'g' ? shade('glow', f.y ? 1 : 2) : glow === 'w' ? shade('glow', 4) : shade(ink, 1 + (f.x + f.y) % 2)
}
const bill = f => shade(coral, f.side === 4 ? 4 : f.side === 5 ? 1 : f.y ? 2 : f.side === 1 ? 4 : 3 + (f.x % 3 === 1 ? 1 : 0))
const mouth = f => shade(coral, f.side === 5 ? 1 : 2 - (f.x % 2))
const foot = f => shade(coral, f.side === 4 ? 3 + f.x % 2 : f.side === 5 ? 1 + f.x % 2 : 2 + (f.y ? 0 : 1))

// Wing plates are painted along the wing: `out` counts from the shoulder and
// `lead` from the leading edge.
const vane = art => (f, s) => {
 const {side: at, x, y, W, H} = f, left = Number(s) > 0
 const out = at === 3 ? left ? W - 1 - x : x : left ? x : W - 1 - x
 if (at === 0 || at === 2) return art({at, out: W, lead: at ? x : W - 1 - x, W, D: W, edge: true})
 return art({at, out, lead: at === 4 ? H - 1 - y : at === 5 ? y : at === 1 ? 0 : H, W, D: at > 3 ? H : 0, edge: at < 4})
}
const covert = vane(({at, out, lead, D, edge}) => {
 if (edge) return shade(pearl, at === 1 ? 5 - (out % 4 === 3 ? 1 : 0) : 2)
 if (at === 5) return shade(white, out % 3 === 2 ? 3 : 4)
 if (lead === 0) return shade(pearl, 5)
 const gap = (out + lead * 2) % 4 === 3
 return shade(pearl, lead === D - 1 ? gap ? 2 : 5 : gap ? 3 : 4)
})
const arm = vane(({at, out, lead, D, edge}) => {
 const gap = out % 3 === 2
 if (edge) return shade(white, at === 1 ? 5 : gap ? 2 : 4)
 if (at === 5) return shade(white, lead < 2 ? 5 : gap ? 2 : 4)
 if (lead === D - 1) return gap ? shade(pearl, 3) : shade(white, 5)
 return shade(pearl, gap ? 2 : lead === D - 2 ? 4 : 3)
})
const hand = vane(({at, out, lead, D, edge}) => {
 const gap = out % 3 === 2
 if (edge) return shade(at === 1 ? white : ink, at === 1 ? 5 : gap ? 1 : 3)
 if (at === 5) return shade(white, lead === D - 1 ? 1 : gap ? 3 : 5)
 if (lead === D - 1) return shade(ink, gap ? 1 : 3)
 return shade(pearl, lead < 2 ? 5 - (gap ? 1 : 0) : gap ? 2 : 3)
})
const quill = vane(({at, out, lead, W, D, edge}) => {
 const tip = out > W - 3
 if (edge) return shade(at === 1 ? pearl : ink, at === 1 ? tip ? 1 : 5 : 1)
 if (at === 5) return shade(tip || lead ? ink : white, tip ? 2 : lead ? 4 : 4)
 return lead || tip ? shade(ink, lead && tip ? 0 : out % 4 === 1 ? 3 : 2) : shade(pearl, out % 4 === 3 ? 3 : 5)
})
const plume = coat((x, y, z) => [white, z > 17 ? 4 : 5, .8], {length: 3, jag: 1, share: .6, edge: false})
const streamer = coat((x, y, z) => z > 19.6 ? [pearl, 2] : [white, 4.6], {length: 3, jag: 1, share: .5, edge: false})

// Gear: orange webbing with a dark hem, and a tube with a cream ring.
const band = f => {
 const {side: at, x, y, W, H} = f, along = W > H ? x : y, across = W > H ? y : x
 if (along % 3 === 1 && across === (W > H ? H : W) - 1) return shade('cloth', 1)
 return shade('cloth', across ? 2 : at === 5 ? 3 : 4)
}
const tube = f => {
 const {side: at, x, y, W, H} = f, along = at > 3 ? y : x, across = at > 3 ? x : y
 if (at % 2 && at < 4) return shade('brass', 2)
 if (along === 3) return shade('fur', across ? 5 : 6)
 if (along === 2 || along === 4) return shade('cloth', 1)
 return shade('cloth', at === 4 ? across === 1 ? 5 : 4 : at === 5 ? 1 : 4 - y)
}

// The wing in plan: how far each part reaches out, back and how it is swept.
const plan = (x, z, sweep) => (out, back = 0) => {
 const a = sweep * PI / 180
 return [x + out * cos(a) + back * sin(a), z - out * sin(a) + back * cos(a)]
}
export function model(creature) {
 const {bone, box} = creature('signal_tern', {
  story: 'An arctic tern flies from one end of the world to the other and carries the caravan’s messages on the way. It never stops to ask for directions.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1}, yaw: .5, pitch: .16, floats: true,
  paints: {body, mantle, hood, lore, iris: eye, coral: bill, mouth, foot, covert, arm, hand, quill, plume, streamer, band, tube}
 })
 bone('heart', 0, 11, 0, 'root')
 box('body', 0, 11, -1.6, 5, 5, 7)
 box('body', 0, 10.7, -5, 4, 4, 3, {pitch: 14})
 box('body', 0, 11.15, 3, 4, 4, 5)
 box('body', 0, 11.3, 6.8, 3, 3, 5)
 box('body', 0, 10, 5.4, 2, 2, 5, {pitch: 12})
 box('mantle', 0, 13.35, -1.5, 3, 1, 8)
 box('band', 0, 11.2, -3.2, 6, 6, 2)
 box('brass', 0, 7.9, -3.2, 3, 1, 3)

 bone('tube', 0, 13.8, 1)
 box('strap', 0, 14.1, 1, 4, 1, 4)
 box('tube', 0, 15.6, 1, 3, 3, 7)
 box('brass', 0, 15.6, -2.8, 4, 4, 1)
 box('brass', 0, 15.6, 4.8, 4, 4, 1)
 box('brass', 0, 15.6, 5.6, 2, 2, 1)
 box('iron', 0, 18.2, 4.8, 1, 3, 1)
 bone('pennant', 0, 18.6, 5.2, 'tube')
 box('tag', 0, 18.6, 8.7, 0, 3, 7)

 bone('neck', 0, 12, -4.6)
 box('hood', 0, 12.9, -5.9, 4, 4, 4, {pitch: 34})
 bone('head', 0, 13.8, -6.8, 'neck')
 box('hood', 0, 14.8, -8.6, 5, 5, 5)
 box('hood', 0, 17.2, -8.4, 4, 1, 4)
 box('lore', 0, 14.5, -11.6, 3, 3, 2)
 box('coral', 0, 14.4, -13.8, 2, 2, 3)
 box('coral', 0, 14.3, -16.8, 1, 1, 4, {pitch: -4})
 bone('eyes', 0, 15, -9.8, 'head')
 for (const s of sides) box('iris', s * 2.3, 15, -9.8, 1, 2, 3)
 bone('jaw', 0, 13.4, -12, 'head')
 box('mouth', 0, 13.2, -13.9, 1, 1, 4)

 for (const s of sides) {
  const inner = plan(2, -2.2, 13), [wx, wz] = inner(7.4, -.8)
  const outer = plan(wx, wz, -16)
  const plate = (paint, map, out, back, y, w, d, sweep) => {
   const [x, z] = map(out, back)
   box(paint + ':' + s, s * x, y, z, w, 1, d, {yaw: s * sweep})
  }
  bone('arm_' + side(s), s * 2, 12.8, -2.2)
  plate('arm', inner, 4, 1, 12.66, 8, 6, 13)
  plate('covert', inner, 3.9, -.9, 13.34, 7, 3, 13)
  bone('hand_' + side(s), s * wx, 12.8, wz, 'arm_' + side(s))
  plate('hand', outer, 3.3, .9, 12.3, 7, 4, -16)
  plate('covert', outer, 3, -.4, 13, 5, 2, -16)
  ;[[10, -24, -.4, 12.65], [8, -29, .7, 12.02], [6, -36, 1.8, 11.68]].forEach(([length, sweep, back, y], i) => {
   const [x, z] = outer(5.8, back)
   bone('quill_' + i + '_' + side(s), s * x, y, z, 'hand_' + side(s))
   plate('quill', plan(x, z, sweep), length / 2, 0, y, length, 2, sweep)
  })
 }

 bone('tail', 0, 12, 8)
 box('plume', 0, 12, 10, 4, 1, 4)
 for (const s of sides) {
  bone('fork_' + side(s), s * .8, 11.7, 10, 'tail')
  box('plume', s * 1.6, 11.6, 13, 2, 1, 6, {yaw: s * 11})
  bone('streamer_' + side(s), s * 2.4, 11.8, 15.4, 'fork_' + side(s))
  box('streamer', s * 2.9, 11.95, 17.8, 1, 1, 6, {yaw: s * 9})
  bone('ribbon_' + side(s), s * 3.4, 11.8, 20.4, 'streamer_' + side(s))
  box('streamer', s * 3.6, 11.6, 22.2, 1, 1, 5, {yaw: s * 6})

  bone('leg_' + side(s), s * 1.5, 10, 6)
  box('foot', s * 1.5, 8.8, 6, 1, 2, 1)
  box('foot', s * 1.5, 7.4, 5.6, 2, 1, 2)
 }
}

const each = (p, part, pitch, yaw = 0, roll = 0) => { for (const s of sides) p.turn(part + '_' + side(s), pitch, s * yaw, s * roll) }
// Wingbeats by a running phase in whole beats: down for the longer half, up in a
// flick. The wrist follows late and folds while the wing rises.
function beat(p, phase, {raise = 8, swing = 26, flex = 16, share = 1} = {}) {
 const at = phase + .18 + .05 * sin(2 * PI * (phase + .18)), up = max(0, cos(2 * PI * (at - .06))) ** 1.4
 each(p, 'arm', -7 * cos(2 * PI * at) * share, (3 + 5 * up) * share, (raise + swing * sin(2 * PI * at)) * share)
 each(p, 'hand', 0, -flex * up * share, (2 + swing * .75 * sin(2 * PI * (at - .13)) - flex * .8 * up) * share)
 for (const i of [0, 1, 2]) each(p, 'quill_' + i, 0, -flex * (.3 + .12 * i) * up * share)
}
// Body tilt and lift with the head held still in the air over them.
const swivel = ([y, z], pitch) => {
 const a = pitch * PI / 180
 return [y * cos(a) - z * sin(a), z * cos(a) + y * sin(a)]
}
const reach = (tilt, bend) => {
 const [y, z] = swivel([1, -4.6], tilt), [v, w] = swivel([1.8, -2.2], tilt + bend)
 return [y + v, z + w]
}
function hover(p, {tilt = 17, bend = -4, lift = 0, still = 1, gaze = -8, height = 12} = {}, rest = 17) {
 const [y, z] = reach(tilt, bend), [v, w] = reach(rest, -4)
 const [up, back] = swivel([(v - y - lift) * still, (w - z) * still], -(tilt + bend))
 p.move('root', 0, height)
 p.move('heart', 0, lift)
 p.turn('heart', tilt)
 p.turn('neck', bend)
 p.move('head', 0, up, back)
 p.turn('head', gaze - tilt - bend)
}

const pair = (name, spring) => Object.fromEntries(sides.map(s => [name + '_' + side(s), spring]))
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 1.2, loop: true, travel: true},
  {key: 'dive', length: 3.6, gesture: true}, hit(), death(2.2)
 ],
 soft: {
  ...pair('quill_0', {freq: 7, damp: .5, limit: 20, thick: .6}), ...pair('quill_1', {freq: 6.4, damp: .5, limit: 22, thick: .6}),
  ...pair('quill_2', {freq: 5.8, damp: .5, limit: 24, thick: .6}),
  ...pair('streamer', {freq: 5, damp: .6, limit: 14, thick: .6}), ...pair('ribbon', {freq: 4.6, damp: .5, limit: 16, thick: .6}),
  ...pair('leg', {freq: 2.8, damp: .35, hang: .5, limit: 40, thick: 1, slack: .2}),
  pennant: {freq: 2.4, damp: .3, hang: .3, limit: 50, thick: 1.5}
 },
 idle(p, u) {
  const search = look(u, .2, .26, .44, .54), other = look(u, .62, .67, .8, .9), beats = u * 8
  hover(p, {tilt: 17 + 2.2 * wave(beats, .3) + 3 * search, lift: -.7 * wave(beats, .12), gaze: -8 - 26 * search})
  p.turn('head', 0, 16 * search - 24 * other, 6 * search - 8 * other)
  p.turn('heart', 0, 4 * search - 5 * other, 2.5 * wave(u, .1))
  beat(p, beats, {swing: 24 + 3 * wave(u, .2)})
  p.turn('tail', 6 + 4 * wave(beats, .45) + 5 * search)
  each(p, 'fork', 0, 5 + 4 * wave(u, .15, 2) + 6 * search)
  each(p, 'leg', -14)
  blink(p, u * 4, [.5, 2.35, 3.5])
 },
 fly(p, u) {
  const beats = u * 2
  hover(p, {tilt: 3 + 2.4 * wave(beats, .3), bend: -4, lift: -1.8 * wave(beats, .1), still: .55, gaze: -3, height: 14}, 3)
  p.turn('heart', 0, 1.5 * wave(u, .1), 3 * wave(u))
  p.turn('head', 0, 0, -2.4 * wave(u, .04))
  beat(p, beats, {raise: 6, swing: 42, flex: 38})
  p.turn('tail', 2 + 6 * wave(beats, .4))
  each(p, 'fork', 0, -4 + 2 * wave(beats, .3))
  each(p, 'leg', -68)
 },
 dive(p, u, t) {
  const spot = hold(u, .02, .09, .3, .38), gather = hold(u, .13, .24, .27, .34), fold = hold(u, .2, .29, .4, .46)
  const drop = ease(u, .27, .43) ** 1.6, climb = ease(u, .56, .8), brake = hold(u, .39, .46, .55, .64), snatch = bump(u, .52, .06)
  const shake = settle(u, .82, {swings: 13, fade: .05})
  const beats = 2 * t + .8 * ease(u, .5, .82), work = 1 - fold - .85 * brake
  const tilt = 17 + 8 * gather - 82 * fold * ease(u, .25, .31) + 14 * brake - 16 * snatch
  hover(p, {tilt, bend: -4 - 10 * snatch, lift: -.7 * wave(beats, .12) * max(0, work), still: 1 - ease(u, .1, .2) + ease(u, .8, .95), gaze: -8 - 34 * spot - 24 * fold - 30 * snatch, height: 12 + 4 * gather - 10 * drop * (1 - climb)})
  p.move('root', 0, 0, -5 * drop * (1 - climb))
  beat(p, beats, {swing: 25 + 12 * hold(u, .56, .62, .74, .84), flex: 16 + 14 * hold(u, .56, .62, .74, .84), share: max(0, work)})
  each(p, 'arm', 14 * brake, 26 * fold + 8 * brake, 20 * fold + 40 * brake)
  each(p, 'hand', 0, -78 * fold, -16 * fold + 6 * brake)
  for (const i of [0, 1, 2]) each(p, 'quill_' + i, 0, (12 - 10 * i) * fold + (4 - 4 * i) * brake)
  p.turn('heart', 0, 0, 9 * shake)
  p.turn('head', 0, 14 * shake, -12 * shake)
  p.turn('tail', 6 - 6 * fold + 26 * brake)
  each(p, 'fork', 0, 5 - 14 * fold + 16 * brake)
  each(p, 'leg', 6 - 60 * fold + 34 * brake)
  p.turn('jaw', -22 * hold(u, .46, .5, .52, .54))
  blink(p, t, [.4, 3.1], .5 * bump(u, .84, .06))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  hover(p, {tilt: 17 + 16 * k, lift: -2 * k, still: 1 - k})
  p.move('root', 0, 0, 3 * k)
  p.turn('heart', 0, -8 * k, 20 * k)
  p.turn('head', 10 * k, 14 * k, -14 * k)
  beat(p, u, {swing: 26})
  each(p, 'arm', 0, 0, 26 * k)
  each(p, 'hand', 0, -26 * k, -20 * k)
  p.turn('jaw', -20 * k)
  p.turn('tail', 6 + 16 * k)
  each(p, 'fork', 0, 5 + 10 * k)
  each(p, 'leg', 6 + 26 * k)
  blink(p, 0, [], k)
 },
 death(p, u, t) {
  const fail = ease(u, .02, .16), fall = ease(u, .1, .58) ** 1.5, land = ease(u, .5, .6), rest = ease(u, .56, .86)
  const knock = bump(u, .66, .07), air = fail * (1 - land)
  p.limp(ease(u, .5, .72))
  hover(p, {tilt: 17 - 30 * air - 17 * land, lift: 0, still: 1 - fail, gaze: -8, height: 12 - 19.6 * fall + 1.2 * knock})
  p.turn('root', 0, -360 * ease(u, .08, .62))
  p.turn('heart', 0, 0, -26 * air + 3 * knock)
  beat(p, 2 * t, {share: 1 - ease(u, 0, .2)})
  // The right wing gives way first, the left one still holds the air.
  p.turn('arm_right', 0, 10 * air, -52 * air + 24 * land)
  p.turn('hand_right', 0, 30 * air, 46 * air - 20 * land)
  p.turn('arm_left', 0, 6 * air, 34 * air - 24 * land)
  p.turn('hand_left', 0, -14 * air, -20 * air + 20 * land)
  p.turn('head', 10 * land - 6 * rest, 20 * rest, 8 * rest)
  p.turn('neck', -14 * rest)
  p.turn('jaw', -16 * hold(u, .04, .14, .5, .7))
  p.turn('tail', 6 * (1 - land) + 12 * land)
  each(p, 'fork', 0, 5 + 8 * rest)
  each(p, 'leg', 6 - 86 * ease(u, .36, .56))
  blink(p, 0, [], ease(u, .5, .74))
 }
}
