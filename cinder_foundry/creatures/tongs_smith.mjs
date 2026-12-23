import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, bounce, ring, hit, death} from '../curves.mjs'
import {biped, walk, stand, place, level, paced} from '../gait.mjs'
import {ramps, noise, pick, rim, metal, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {abs, atan2, cos, hypot, max, sin, PI} = Math
const {iron, steel, red, ivory, wood, lava} = ramps

// Three spots around the dipped ingot. Separate names let them steam at the same time.
const steam = ['smoke_right_0', 'smoke_ingot_0', 'smoke_left_0'], pipe = 'smoke_pipe_0'

// Leather: a soft field with a worn upper edge. Panels large enough carry a row of stitches along both sides.
function hide(f, colors, base) {
 const {x, y, W, H, side} = f, across = Math.min(x, W - 1 - x)
 if (side > 3) return metal(colors, base, f)
 if (y === 0) return colors[base + (noise(x, y, f, side) > .4 ? 2 : 1)]
 if (across === 0 && W > 4 || y === H - 1) return colors[base - 1]
 if (across === 1 && W > 6 && H > 6 && y % 2 === 0) return colors[base + 2]
 const n = noise(x, y, f, side + 7), m = noise(x, y, f, side + 2, 3)
 return colors[n > .84 ? base + 1 : n < .16 || m < .3 ? base - 1 : base]
}
export const styles = {
 smithHide: f => hide(f, wood, 2),
 smithGlove: f => hide(f, red, 2),
 smithCuff: f => f.side < 4 ? red[f.y === 0 ? 4 : noise(f.x, f.y, f, f.side) < .3 ? 2 : 3] : metal(red, 1, f),
 // The lower hem: a worn hazard band and a scorched edge with bites taken out of it.
 smithHem(f) {
  const {x, y, W, H, side} = f, chip = noise(x, y, f, 5, 1)
  if (side > 3 || W < 3) return metal(wood, 1, f)
  if (y === H - 1) return wood[chip > .6 ? 1 : 0]
  if (y < H - 4) return y ? hide({...f, H: H + 9}, wood, 2) : wood[1]
  if (chip > .92) return wood[1]
  return (x + y + (W < 5 ? 1 : 0)) % 4 < 2 ? ivory[chip < .3 ? 1 : 2] : iron[chip < .3 ? 2 : 1]
 },
 // Lintel, sill and posts of the lantern with a rivet at each end.
 smithFrame(f) {
  const {x, y, W, side} = f
  if (side === 1 && W > 9 && (x === 1 || x === W - 2)) return steel[y === 0 ? 5 : 0]
  return metal(steel, 3, f)
 },
 // The fire behind the bars: a dark inner line, a soot shade under the lintel and a bed of coals at the bottom.
 smithFire(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(iron, 1, f)
  if (rim(f) === 0) return iron[(x + y) % 3 ? 0 : 1]
  return molten(f, .4 + 3.4 * (y / H) ** 1.5 - abs(x + .5 - W / 2) * .12)
 },
 smithEye: f => f.side === 1 ? pick(lava, f.y === 0 ? 5 : f.y === f.H - 1 ? 4 : 6) : lava[4],
 // Service door on the back of the lantern, with light in its two slots.
 smithDoor(f) {
  const {x, y, W, H, side} = f
  if (side !== 3 || rim(f) === 0) return side === 3 && (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? steel[0] : metal(steel, 2, f)
  return y % 2 ? iron[x % 2] : molten(f, 3.4)
 },
 // Ankle lamp: four dark posts around a warm pane.
 smithLamp(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || rim(f) === 0) return metal(iron, 2, f)
  return molten(f, 5.4 - hypot(x + .5 - W / 2, y + .5 - H * .6) * 1.1)
 }
}

export function model(creature) {
 const {bone, box} = creature('tongs_smith', {
  story: 'A thin automaton in a leather apron. It has held the same ingot since the first pour and checks the color every few minutes.',
  role: 'Creature', health: 40, collision: {width: 1.2, height: 4}, yaw: -.5, pitch: .18
 })
 bone('heart', 0, 28, 0, null)
 box('iron', 0, 28.5, 0, 9, 4, 6)
 box('slate', 0, 27.5, 0, 11, 2, 4)
 box('slate', 0, 33, .5, 4, 5, 4)
 box('iron', 0, 33, .5, 6, 1, 6)
 box('smithHide', 0, 30.5, 0, 10, 2, 8)
 box('smithHide', 0, 30.5, -5, 9, 2, 2)
 box('steel', 0, 31, -6.4, 3, 3, 1)
 box('smithHide', 0, 30.5, 4.4, 3, 2, 2)
 for (const s of sides) box('smithHide', s * 1.9, 27.4, 4.6, 1, 5, 1, {roll: s * 16})

 bone('chest', 0, 33.5, 0)
 box('iron', 0, 36, 0, 9, 3, 7)
 box('iron', 0, 40.5, 0, 12, 6, 7)
 box('iron', 0, 40.5, 0, 10, 7, 9)
 box('slate', 0, 44.8, -.5, 9, 2, 7)
 box('guard', 0, 41.5, 5.5, 8, 7, 2)
 box('slate', 0, 35.2, 2.6, 3, 5, 3)
 for (const i of [0, 1, 2]) box('steel', 0, 33.6 + i * 1.8, 3.6, 4, 1, 2)
 box('copper', 0, 46, -1.5, 6, 1, 6)
 box('smithHide', 0, 38, -5.2, 8, 10, 1)
 for (const s of sides) {
  box('smithHide', s * 3, 44.2, -4.9, 2, 4, 1)
  box('smithHide', s * 3, 45.8, 0, 2, 1, 11)
  box('smithHide', s * 1.6, 43.2, 6.9 + s * .3, 2, 8, 1, {roll: s * 30})
  box('smithHide', s * 2.7, 35.6, 5.8 + s * .3, 2, 10, 1, {pitch: 14, roll: -s * 30})
 }
 box('smithHide', -1.2, 36.2, -6, 4, 4, 1)
 box('steel', -2, 39, -6, 1, 3, 1)
 box('slate', -2, 40.4, -6, 3, 1, 1)

 bone('apron', 0, 29.6, -5)
 box('smithHide', 0, 25.4, -5, 8, 8, 1)
 for (const s of sides) box('smithHide', s * 5.1, 25.5, -4.5, 3, 8, 1, {yaw: s * -20})
 bone('hem', 0, 21.8, -5, 'apron')
 box('smithHem', 0, 18.8, -5.2, 9, 6, 1)
 for (const s of sides) box('smithHem', s * 5.5, 20, -4.7, 3, 5, 1, {yaw: s * -20})

 bone('head', 0, 47, -2, 'chest')
 box('slate', 0, 47.5, -2, 4, 3, 4)
 box('iron', 0, 54.5, -1.5, 12, 11, 9)
 box('iron', 0, 54.5, 3.5, 10, 9, 2)
 box('smithDoor', 1.5, 54.5, 4.7, 6, 6, 1)
 box('smithFire', 0, 54.5, -6, 10, 8, 1)
 for (const s of sides) {
  box('smithFrame', 0, 54.5 + s * 5, -7.5, 14, 2, 3)
  box('smithFrame', s * 6, 54.5, -7.5, 2, 8, 3)
  box('iron', s * 1.5, 54.5, -7, 1, 8, 1)
  box('slate', s * 6.4, 54.5, -.5, 1, 5, 5)
  box('steel', s * 7.4, 54.5, -.5, 1, 3, 3)
 }
 box('guard', 0, 61.4, -2, 14, 2, 12)
 box('red', 0, 61.2, -9.6, 12, 1, 4, {pitch: -10})
 box('red', 0, 60.6, -8.6, 10, 1, 2)
 box('red', 0, 62.9, -2, 10, 1, 9)
 box('copper', -3, 57, 6, 3, 3, 4)
 box('copper', -3, 62.5, 7, 3, 8, 3)
 box('steel', -3, 66.9, 7, 4, 1, 4)
 box('iron', -3, 68.4, 7, 5, 1, 5)
 box('iron', -3, 69.4, 7, 3, 1, 3)
 bone(pipe, -3, 71, 7, 'head')
 box('smoke', -3, 71, 7, 3, 3, 3)
 bone('eyes', 0, 55.2, -6.6, 'head')
 for (const s of sides) box('smithEye', s * 3, 55.2, -6.6, 2, 4, 1)

 for (const s of sides) {
  bone('arm_' + side(s), s * 8, 43.5, 0, 'chest')
  box('slate', s * 7.6, 43, 0, 4, 4, 4)
  box('guard', s * 9, 45.6, 0, 6, 2, 7)
  box('red', s * 11, 43.4, 0, 2, 3, 6)
  box('iron', s * 9, 37, 0, 3, 9, 3)
 }
 bone('forearm_right', -9, 32, 0, 'arm_right')
 box('slate', -9, 32, 0, 4, 4, 4)
 box('steel', -11.3, 32, 0, 1, 2, 2)
 box('smithCuff', -9, 28.5, 0, 6, 2, 6)
 box('smithGlove', -9, 24.5, 0, 5, 6, 5)
 bone('hand_right', -9, 21.5, 0, 'forearm_right')
 box('slate', -9.2, 19.6, 0, 3, 4, 5)
 box('slate', -8.4, 18.5, -3, 2, 3, 2)
 bone('fingers_right', -9.5, 17.8, 0, 'hand_right')
 for (const s of sides) box('slate', -9.5, 16, s * 1.3, 2, 4, 2)

 bone('forearm_left', 9, 32, 0, 'arm_left')
 box('slate', 9, 32, 0, 4, 4, 4)
 box('steel', 11.3, 32, 0, 1, 2, 2)
 box('smithCuff', 9, 32, -4, 6, 6, 2)
 box('smithGlove', 9, 32, -9, 5, 5, 8)
 box('slate', 9, 32, -15.5, 6, 6, 5)
 bone('tongs', 9, 32, -16, 'forearm_left')
 for (const s of sides) {
  box('iron', 9 + s * 1.7, 30, -16, 1, 16, 2, {roll: -s * 7})
  box('slate', 9 + s * 3.4, 43.4, -16, 2, 8, 3, {roll: -s * 38})
  box('steel', 9 + s * 6.6, 49.5, -16, 2, 7, 4)
  for (const e of sides) box('steel', 9 + s * 5.4, 49 + e * 2, -16, 2, 1, 4)
 }
 box('smithHide', 9, 32, -16, 4, 8, 3)
 box('steel', 9, 39, -16, 4, 4, 3)
 box('slate', 9, 39, -16, 2, 2, 5)
 box('gold', 9, 49, -16, 11, 3, 7)
 box('gold', 9, 51.5, -16, 9, 2, 5)

 for (const i of [0, 1, 2]) {
  bone(steam[i], 4 + i * 7, 17 + i % 2 * 6, -25 + i % 2 * 2)
  box('steam', 4 + i * 7, 17 + i % 2 * 6, -25 + i % 2 * 2, 5, 5, 5)
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 27.5, 0)
  box('slate', s * 4, 27.1, 0, 5, 4, 5)
  box('iron', s * 4, 22, 0, 4, 7, 4)
  bone('shin_' + side(s), s * 4, 16.5, 0, 'leg_' + side(s))
  box('slate', s * 4, 16.7, 0, 4, 4, 4)
  box('plate', s * 4, 16.5, -2.6, 5, 4, 2)
  box('iron', s * 4, 12.5, 0, 3, 6, 3)
  box('steel', s * 4, 10.8, 0, 6, 1, 6)
  box('smithLamp', s * 4, 8.3, 0, 5, 4, 5)
  box('slate', s * 4, 5, 0, 3, 4, 3)
  bone('foot_' + side(s), s * 4, 4.8, 0, 'shin_' + side(s))
  box('smithHide', s * 4, 4.5, .2, 6, 2, 6)
  box('smithHide', s * 4, 2.5, -1, 5, 3, 8)
  box('plate', s * 4, 2, -5.5, 5, 2, 3)
  box('iron', s * 4, .5, -3, 6, 1, 8)
  box('iron', s * 4, 1, 3, 5, 2, 3)
 }
}

const legs = biped()
// How it always holds itself: soft knees, a round back, the free arm a little bent and the tongs upright.
function carry(p) {
 p.move('heart', 0, -1.3, .6)
 p.turn('heart', -2)
 p.turn('chest', -8)
 p.turn('head', 8)
 p.turn('arm_left', 4, 0, 1)
 p.turn('forearm_left', 11)
 p.turn('arm_right', 1, 0, -5)
 p.turn('forearm_right', 16, 0, 3)
 p.turn('hand_right', 0, 0, 3)
 p.turn('fingers_right', 0, 0, 12)
}
// The apron hangs by its own weight and gives way to whatever pushes from behind, the thighs or the knee caps.
// Call it after the legs are placed.
function drape(p, hang = 8, sway = 0) {
 const spin = ([y, z], a) => [y * cos(a) - z * sin(a), z * cos(a) + y * sin(a)]
 const angle = name => -p.pose[name].rotation[0] * PI / 180
 const push = sides.flatMap(s => {
  const hip = angle('leg_' + side(s)), knee = hip + angle('shin_' + side(s)), [y, z] = spin([-11, 0], hip)
  const caps = [[2, -4.7], [-2, -4.7], [3.3, 0]].map(v => spin(v, knee)).map(v => [y + v[0], z + v[1]])
  return [...[-3, -8].map(v => spin([v, -3.1], hip)), ...caps].map(v => atan2(-5 - v[1], 2.1 - v[0]) * 180 / PI)
 })
 p.turn('apron', max(hang, ...push))
 p.turn('hem', sway - 2)
}

const stride = {reach: 13.5, duty: .62, lift: 3.2, peel: 26, curl: 12, toe: 10}

export const motion = {
 clips: [
  {key: 'idle', length: 6, loop: true}, {key: 'walk', length: 1.25, loop: true, extra: paced(1.25, stride)},
  {key: 'quench', length: 3.4, trigger: true}, {key: 'inspect', length: 4, gesture: true}, hit, death(3)
 ],
 // Checks the color of the ingot, then looks away while the free hand opens and closes.
 idle(p, u) {
  const look = hold(u, .06, .14, .42, .5), away = hold(u, .55, .63, .84, .93), air = wave(u, 0, 2)
  const grip = hold(u, .63, .67, .69, .73) + hold(u, .74, .78, .8, .85)
  carry(p)
  p.move('heart', .7 * wave(u, .1), .25 * air)
  p.turn('heart', 0, 1.5 * wave(u, .1), -.8 * wave(u, .1))
  p.turn('chest', .9 * wave(u, .04, 2), 4 * away - 3 * look, .5 * wave(u, .1))
  p.turn('head', 2 * away - 3 * look + .6 * wave(u, .12, 2), 25 * away - 19 * look, 4 * look - 2 * away)
  p.turn('arm_right', 1.2 * wave(u, .1, 2) + 5 * away, 0, -.8 * air)
  p.turn('forearm_right', 1.5 * wave(u, .16, 2) + 12 * away)
  p.turn('fingers_right', 0, 0, 42 * grip - 14 * away)
  p.turn('arm_left', .8 * wave(u, .08, 2) + 3 * look)
  stand(p, legs)
  drape(p, 8 + .8 * wave(u, .2, 2))
  level(p, 'tongs', 7 * look - 6, 14 * hold(u, .14, .2, .3, .38) - 8 * hold(u, .28, .34, .4, .46), 4 * look - 11 - 3 * away)
  p.grow(pipe, hold(u, .52, .56, .68, .72))
 },
 // Careful steps under a steady load.
 walk(p, u) {
  const swing = wave(u, -.25), over = wave(u, .05)
  carry(p)
  p.move('heart', .9 * over, .75 * wave(u, .37, 2) - .8)
  p.turn('heart', -1, 5 * swing, -1.5 * over)
  p.turn('chest', 1.2 * wave(u, .45, 2) - 1, -11 * wave(u, -.22), 2 * over)
  p.turn('arm_right', 21 * wave(u, -.22), 0, -2)
  p.turn('forearm_right', 9 + 10 * wave(u, -.15))
  p.turn('hand_right', 6 * wave(u, -.08))
  p.turn('arm_left', -3 * swing, 7 * wave(u, -.22))
  walk(p, u, legs, stride)
  drape(p, 10, 1.5 * wave(u, .3, 2))
  level(p, 'head', -3 + 1.2 * wave(u, .5, 2), -3 * swing)
  level(p, 'tongs', -6 + 1.5 * wave(u, .5, 2), 0, -11 + 1.2 * wave(u, .1))
 },
 // Turns the tongs over, plunges the ingot in front of its feet and holds on while the steam rises.
 quench(p, u) {
  const t = u * 3.4, wind = hold(t, 0, .25, .45, .8), over = hold(t, .25, .8, 2.65, 3.2), dip = smooth((t - .8) / .22) * (1 - smooth((t - 1.95) / .4))
  const shiver = hold(t, .95, 1.05, 1.7, 1.95), shake = hold(t, 2.2, 2.3, 2.5, 2.7) * wave(t, .1, 5)
  carry(p)
  p.move('heart', -.6 * over, wind * .5 - 3.4 * dip - .5 * ring(t, 1, 3, 6), 1.6 * dip)
  p.turn('heart', 3 * wind - 9 * dip, 3 * wind - 5 * dip)
  p.turn('chest', 3 * wind - 13 * dip + .5 * shiver * wave(t, 0, 8), 5 * wind - 7 * dip)
  p.turn('head', 2 * wind + 4 * dip, -14 * over, 3 * over)
  p.turn('arm_left', 10 * wind + 4 * over + 20 * dip, 0, -4 * over)
  p.turn('forearm_left', 5 * wind - 23 * dip + 1.4 * shiver * wave(t, 0, 8))
  p.turn('arm_right', -5 * wind - 14 * dip, 0, -7 * over - 14 * dip)
  p.turn('forearm_right', 10 * wind + 24 * dip)
  p.turn('fingers_right', 0, 0, 20 * dip)
  stand(p, legs)
  drape(p)
  level(p, 'tongs', -6 + 6 * over + 1.5 * shiver * wave(t, .1, 8), 0, -11 - 169 * over + 9 * shake)
  for (const name of steam) p.grow(name, hold(t, .9, 1, 1.9, 2.2))
 },
 // Raises the ingot to the lantern, turns it, leans in, taps it twice, nods and lowers it.
 inspect(p, u) {
  const t = u * 4, up = hold(t, .05, .65, 3.1, 3.85), near = hold(t, .5, 1, 2.5, 3.1), reach = hold(t, 1.3, 1.8, 2.45, 3)
  const tap = bounce(t, 2, .14) + bounce(t, 2.3, .14), nod = hold(t, 2.6, 2.72, 2.76, 2.9) + .7 * hold(t, 2.9, 3, 3.04, 3.2)
  const turn = hold(t, .6, .85, 1, 1.25) - hold(t, 1.05, 1.3, 1.45, 1.75), jolt = ring(t, 2, 5, 7) + ring(t, 2.3, 5, 7)
  carry(p)
  p.move('heart', .5 * up, .3 * up, -.4 * near)
  p.turn('heart', -1.5 * near, 2 * up)
  p.turn('chest', 3 * up - 5 * near, 4 * up)
  p.turn('head', 2 * up - 4 * near - 8 * nod, -9 * up + 7 * turn, 6 * turn)
  p.turn('arm_left', 24 * up, 0, 8 * up)
  p.turn('forearm_left', 2 * up, 10 * up)
  p.turn('arm_right', 78 * reach + 8 * tap, 0, 10 * reach - 14 * tap)
  p.turn('forearm_right', 69 * reach - 14 * tap)
  p.turn('fingers_right', 0, 0, 20 * reach)
  stand(p, legs)
  drape(p)
  level(p, 'tongs', -6 - 4 * up, 34 * turn, -11 + 15 * up + 2.5 * jolt)
 },
 hit(p, u) {
  const k = hold(u, 0, .3, .35, 1), late = hold(u, .08, .42, .48, 1)
  carry(p)
  p.move('heart', 0, -1.2 * k, 1.8 * k)
  p.turn('heart', 6 * k, 4 * k)
  p.turn('chest', 8 * k, 8 * k)
  p.turn('head', 9 * late - 5 * k, 6 * late)
  p.turn('arm_right', 10 * k, 0, -28 * late)
  p.turn('forearm_right', 22 * late)
  p.turn('fingers_right', 0, 0, -18 * k)
  p.turn('arm_left', 6 * k)
  stand(p, legs)
  drape(p, 8 + 10 * late)
  level(p, 'tongs', -6 + 9 * late, 0, -11 - 6 * late)
 },
 // The right knee buckles, then the left. The tongs sink until the ingot lies on the floor and the head drops.
 death(p, u) {
  const t = u * 3, sway = hold(t, 0, .25, .35, .65), buckle = smooth((t - .35) / .35), fall = drop((t - .8) / .35)
  const bow = smooth((t - 1.05) / .75), sink = drop((t - 1.1) / .65), nod = drop((t - 1.75) / .4)
  const knock = bounce(t, 1.25, .1), clink = bounce(t, 1.85, .1), settle = bounce(t, 2.24, .09)
  carry(p)
  p.move('heart', -1.2 * hold(t, .35, .7, .8, 1.15), .4 * sway - 5 * buckle - 6.6 * fall + knock, 1.4 * sway - 3.6 * buckle - 6 * fall)
  p.turn('heart', 5 * sway - 3 * buckle - 6 * bow, 0, 6 * hold(t, .4, .7, .8, 1.15))
  p.turn('chest', 6 * sway - 4 * buckle - 16 * bow, 5 * sway, 2 * bow)
  p.turn('head', 5 * sway + 4 * buckle - 22 * nod + 5 * settle, 8 * sway, 5 * nod)
  p.turn('arm_right', 6 * sway + 11 * bow, 0, -24 * hold(t, .35, .7, .85, 1.3) - 4 * bow)
  p.turn('forearm_right', 24 * hold(t, .35, .7, .85, 1.3) + 14 * bow)
  p.turn('arm_left', 4 * sway + 29 * bow)
  p.turn('forearm_left', -63 * sink)
  for (const {s, chain} of legs) {
   const start = s < 0 ? .35 : .74, back = smooth((t - start) / .35)
   place(p, chain, {z: 17 * back, y: 2.4 * hold(t, start, start + .15, start + .2, start + .35), pitch: s < 0 ? -72 * back - 46 * fall : -118 * back})
  }
  drape(p)
  level(p, 'tongs', -6 + 6 * sway - 84 * sink + 5 * clink, 14 * bow, -11 + 11 * sink)
  p.grow(pipe, hold(t, 1.9, 2, 2.6, 2.7))
 }
}
