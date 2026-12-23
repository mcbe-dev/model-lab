import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, hit, death, two} from '../beats.mjs'
import {gait, stand, jolt, collapse, pair} from '../gait.mjs'
import {ramps, pelt, jag, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, PI} = Math
const copper = ['5c1c12', '86301a', 'b0481e', 'd26826', 'ea8c3a', 'f8b45c']
const mahogany = ['3a0f10', '561614', '742019', '922c1e', 'b03e26', 'c8583a']
const raven = ['0b0f12', '10191a', '152623', '1b382f', '25543f', '37795c']
const night = ['0b0e11', '11181b', '182326', '1c3230']
const straw = ['7c300e', 'b05414', 'd87e20', 'f0a636', 'fbca60', 'ffe79c']
const horn = ['7e5212', 'b47e1a', 'dcaa2a', 'f2cc48', 'fce486']
const brass = ['5c4210', '86691c', 'b28e2a', 'd6b444', 'eed470', 'fdf3bc']

// Sickle feathers from the crown of the tail to its hem: root, outward splay, then [climb, length, blade] per segment.
const sickles = {
 crown: {root: [0, 15.6, 7], splay: 0, blades: [[84, 8, 3], [44, 7, 3], [-4, 5, 2]]},
 high: {root: [1, 15.4, 7.4], splay: 13, blades: [[70, 7, 3], [30, 7, 3], [-22, 5, 2]]},
 broad: {root: [1.6, 14.6, 7.6], splay: 25, blades: [[48, 6, 3], [6, 6, 3], [-44, 5, 2]]},
 low: {root: [1.8, 13.4, 7.4], splay: 36, blades: [[20, 6, 3], [-32, 5, 2]]}
}

export default {
 id: 'dawn_rooster',
 story: 'A proud rooster who wakes the kitchen before the first bun goes into the steamer. The small brass gong on its chest hums along with every crow.',
 role: 'Creature', health: 10, collision: {width: .8, height: 1.6}, yaw: .74, pitch: .2,
 cutouts: ['cape', 'mantle', 'skirt', 'drape'],
 build({bone, box}) {
  // A cape is a skirt of pointed feathers around the neck, one sheet per side. `flare` is how far a sheet lifts off:
  // [throat, flanks, nape], and a missing one leaves that side open.
  const cape = (paint, y, z, w, d, h, [throat, flank, nape]) => {
   if (throat) box(paint, 0, y - h / 2, z - d / 2, w, h, 0, {pitch: throat, pivot: [0, y, z - d / 2]})
   for (const s of sides) box(paint, s * w / 2, y - h / 2, z, 0, h, d, {roll: s * flank, pivot: [s * w / 2, y, z]})
   box(paint, 0, y - h / 2, z + d / 2, w, h, 0, {pitch: -nape, pivot: [0, y, z + d / 2]})
  }
  // Body: a deep round breast pushed forward, a slimmer back that dips and climbs again to the tail.
  bone('heart', 0, 11.6, 1, null)
  box('body', 0, 12.6, 2, 6, 7, 9, {pitch: 14})
  box('breast', 0, 13, -2.9, 8, 8, 5, {pitch: 12})
  box('breast', 0, 12.6, -5.7, 6, 6, 2, {pitch: 6})
  box('keel', 0, 9.6, -.4, 5, 3, 8, {pitch: 8})
  box('saddle', 0, 15.6, 3.9, 5, 3, 7, {pitch: -4})
  box('rump', 0, 14, 6.8, 5, 5, 3, {pitch: -26})
  box('drum', 0, 11.2, 6.2, 4, 4, 3, {pitch: 24})
  for (const s of sides) box('drape', s * 2.8, 15, 4.8, 0, 4, 6, {roll: s * 30, pivot: [s * 2.8, 17, 4.8]})

  // The brass gong hangs from a red cord that comes out from under the hackle on both shoulders. Its disc is three
  // plates in steps, so the round edge stays crisp.
  for (const s of sides) box('cord', s * 1.9, 17, -6.2, 1, 6, 1, {roll: -s * 40, pitch: 34})
  bone('gong', 0, 15.6, -7)
  box('knot', 0, 15.2, -7.5, 2, 2, 1)
  bone('plate', 0, 14.6, -7.6, 'gong')
  box('brass', 0, 11.6, -7.5, 7, 3, 1)
  box('brass', 0, 11.6, -7.8, 3, 7, 1)
  box('brass', 0, 11.6, -8.1, 5, 5, 1)
  box('boss', 0, 11.6, -8.7, 3, 3, 1)
  bone('tassel', 0, 8.4, -7.3, 'gong')
  box('tie', 0, 7.7, -7.3, 1, 1, 1)
  box('fringe', 0, 6, -7.3, 2, 3, 1)

  // Neck: two bones that make the S, dressed in three capes of golden hackle. The lowest one lies on the shoulders.
  bone('ruff', 0, 17.5, -2)
  cape('skirt', 18.8, -2, 7, 7, 5, [14, 42, 58])
  bone('neck', 0, 15, -2.4)
  box('hackle', 0, 16.9, -2, 6, 6, 6, {pitch: 20})
  bone('nape', 0, 18.6, -1.8, 'neck')
  box('nape', 0, 19.8, -2.4, 5, 5, 5, {pitch: -4})
  cape('mantle', 21.2, -2.2, 6, 5, 4, [10, 28, 36])
  bone('head', 0, 21.4, -2.6, 'nape')
  box('skull', 0, 22.9, -4, 5, 5, 5)
  cape('cape', 24, -2.6, 6, 3, 4, [0, 16, 26])
  // Beak: short and strong, each step narrower and more hooked than the one before.
  box('beak', 0, 22.7, -7.2, 3, 2, 2, {pitch: -6})
  box('hook', 0, 22.3, -8.6, 2, 2, 2, {pitch: -20})
  for (const s of sides) {
   box('bead', s * 2.5, 23.3, -5, 1, 2, 2)
   box('brow', s * 2.4, 24.7, -4.9, 1, 1, 4, {pitch: -14})
   box('lobe', s * 2.6, 21.2, -3.4, 1, 2, 1)
  }
  for (const s of sides) {
   bone('lid_' + side(s), s * 2.5, 23.3, -5, 'head')
   box('skin', s * .6, 23.3, -5, 2, 2, 2)
  }
  bone('jaw', 0, 21.4, -5.8, 'head')
  box('jaw', 0, 20.9, -7.2, 2, 1, 3)
  for (const s of sides) {
   bone('wattle_' + side(s), s * .9, 20.8, -6.8, 'head')
   box('wattle', s * 1.1, 19.4, -6.8, 1, 3, 2)
  }
  // Comb: a fleshy base and a fan of five points that lean back more and more, each with a narrower tip.
  bone('comb', 0, 25, -4.2, 'head')
  box('comb', 0, 25.8, -3.9, 2, 2, 6)
  for (let i = 0; i < 5; i++) {
   const lean = 16 * i - 23, a = lean * PI / 180, top = [7, 7.4, 7.6, 7.4, 7.1][i], tip = i % 4 ? 2 : 1
   for (const [r, h, d] of [[top - 2, 4, 2], [top + tip / 2, tip, 1]]) {
    box('comb', i % 2 ? .14 : -.14, 21.2 + r * cos(a), -3.8 + r * sin(a), 1, h, d, {pitch: lean})
   }
  }

  for (const s of sides) {
   const left = side(s)
   // Wings: a mahogany shoulder in two steps, a dark bar with a jade sheen and bay flight feathers that end in black quills.
   bone('wing_' + left, s * 3.6, 16.6, -2)
   box('bow', s * 4.3, 14, -4.1, 2, 4, 3, {pitch: 22})
   box('bow', s * 4.6, 13.7, -.9, 2, 6, 5, {pitch: 15})
   box('bar', s * 4.3, 13, 2.7, 2, 6, 3, {pitch: 12})
   bone('wingtip_' + left, s * 4.2, 13.5, 4.2, 'wing_' + left)
   box('flight', s * 4.5, 12.6, 6.2, 1, 5, 6, {pitch: 11})
   box('quill', s * 4.1, 11.3, 9.3, 1, 3, 5, {pitch: 8})

   // Legs: a feathered drumstick beside the body, a yellow shank with a spur, three toes and a hind toe.
   // The toes tilt by a hair, so that their soles never share a plane.
   bone('leg_' + left, s * 3.2, 10.8, .4)
   box('drum', s * 3.5, 9.5, 1, 3, 5, 4, {pitch: -20})
   bone('shin_' + left, s * 3.2, 6.4, 2.6, 'leg_' + left)
   box('cuff', s * 3.2, 7, 2.7, 3, 2, 3, {pitch: 8})
   box('shank', s * 3.2, 4.1, 1.9, 2, 7, 2, {pitch: 15})
   box('spur', s * 2.9, 3.4, 3.4, 1, 1, 2, {pitch: -30})
   bone('paw_' + left, s * 3.2, 1.2, 1, 'shin_' + left)
   box('toe', s * 3.2, .5, 2, 1, 1, 3)
   bone('toes_' + left, s * 3.2, .7, .4, 'paw_' + left)
   box('toe', s * 3.2, .64, -1.8, 1, 1, 5, {pitch: -2})
   for (const k of sides) box('toe', s * 3.2 + k * 1.3, .6, -1, 1, 1, 4, {yaw: -k * 30, pitch: 2})
  }

  // Tail: a dark fan of stiff feathers, then the sickles that fountain over it.
  bone('tail', 0, 14.8, 6.8)
  box('fan', 0, 18, 8.4, 2, 4, 7, {pitch: -66})
  box('fan', 0, 16.2, 9, 3, 4, 6, {pitch: -38})
  const feathers = [['crown', 1], ...['high', 'broad', 'low'].flatMap(name => sides.map(s => [name + '_' + side(s), s]))].map(([name, s]) => {
   const {root: [x, y, z], splay, blades} = sickles[name.split('_')[0]], b = s * splay * PI / 180
   let at = [s * x, y, z]
   return blades.map(([climb, length, blade], i) => {
    // Each segment lies a little outside the one before it, so their flanks never share a plane.
    const a = climb * PI / 180, way = [cos(a) * sin(b), sin(a), cos(a) * cos(b)], out = [s * cos(b), 0, -s * sin(b)], start = at
    const go = n => start.map((v, c) => v + way[c] * n + out[c] * .28 * i)
    at = start.map((v, c) => v + way[c] * (length - 2))
    return {name: name + '_' + i, parent: i > 1 ? name + '_' + (i - 1) : 'tail', pivot: go(.8), box: [...go(length / 2), 1, blade, length, {pitch: -climb, yaw: s * splay}]}
   })
  })
  for (const [root] of feathers) box('sickle', ...root.box)
  for (const {name, parent, pivot, box: blade} of feathers.flatMap(chain => chain.slice(1))) {
   bone(name, ...pivot, parent)
   box('sickle', ...blade)
  }
 },
 coats: {
  // Copper back that breaks into the green-black belly along a jagged border.
  body: f => f.side < 4 && f.y < 2 + jag(f.x, 2, f.side) || f.side === 4 ? plumage(copper, 2, f) : plumage(raven, 2, f),
  breast: f => plumage(raven, 2, f, {strokes: .22}),
  keel: f => plumage(raven, 1, f),
  drum: f => plumage(raven, 3, f, {strokes: .2}),
  cuff: f => plumage(raven, 2, f),
  saddle: f => plumage(copper, 3, f, {strokes: .2}),
  rump: f => f.side < 4 && f.y < 2 + jag(f.x, 1, f.side) || f.side === 4 ? plumage(copper, 2, f) : plumage(raven, 1, f),
  hackle: f => plumage(straw, 1, f, {strokes: .3}),
  nape: f => plumage(straw, 2, f, {strokes: .3}),
  // Hackle feathers: dark quills, pale points. The lower cape is the deepest gold.
  cape: f => pointed(f, straw, 4),
  mantle: f => pointed(f, straw, 3),
  skirt: f => pointed(f, straw, 2),
  drape: f => pointed(f, copper, 3),
  // Bare red skin around the eye, golden feathers from the ear backward.
  skull(f) {
   const {x, y, W, side} = f, front = side === 0 ? W - 1 - x : side === 2 ? x : side === 1 ? 0 : 9
   if (side > 2 || front >= 3 + jag(y, 1, 2)) return side === 5 ? pelt('scarlet', 2, f) : plumage(straw, 4, f, {strokes: .25})
   return pelt('scarlet', 3, f, {strokes: .16})
  },
  skin: f => pelt('scarlet', 3, f, {strokes: .12}),
  // A sharp eye: the light texel sits high and toward the beak.
  bead(f) {
   const front = f.side === 0 ? f.W - 1 - f.x : f.x
   return f.side % 2 || f.side > 3 ? ramps.ink[1] : f.y === 0 && front === 0 ? ramps.dough[5] : ramps.ink[f.y ? 0 : 1]
  },
  lobe: f => ramps.dough[f.y ? 3 : 5],
  brow: f => ramps.scarlet[f.side === 4 ? 5 : f.side === 5 ? 1 : 4],
  // The horn darkens toward the hook and the cutting edge. The mouth inside is deep red.
  beak: f => f.side === 5 ? ramps.scarlet[1] : horn[f.side === 4 ? 4 : f.y ? 2 : 3],
  hook: f => horn[f.side === 4 ? f.y ? 3 : 2 : f.side === 5 ? 0 : f.y ? 1 : 2],
  jaw: f => f.side === 4 ? ramps.scarlet[f.y ? 1 : 2] : horn[f.side === 5 ? 1 : 2],
  // Lit tips, a deeper red where the points grow together.
  comb: f => ramps.scarlet[f.side === 4 ? 5 : f.side === 5 ? 2 : f.H < 3 && f.W === 1 || f.y === 0 ? 5 : f.y > 2 ? 3 : 4],
  wattle: f => ramps.scarlet[f.side < 4 && f.y === f.H - 1 ? 3 : f.y === 0 ? 5 : 4],
  bow: f => coverts(mahogany, 3, f),
  bar(f) {
   if (f.side > 3 || f.side % 2) return raven[2 + (f.x + f.y) % 2]
   return f.y === f.H - 1 ? copper[3] : raven[hash(f.x, f.y, 3) > .5 ? 5 : 4]
  },
  // Flight feathers lie on top of each other: a lit vane over a dark gap, darker toward the tip.
  flight(f) {
   const back = f.side === 0 ? f.W - 1 - f.x : f.side === 2 ? f.x : 0, tone = [5, 4, 2][f.y % 3]
   if (f.side > 3 || f.side % 2) return ramps.bay[f.side === 5 ? 1 : f.y % 3 === 2 ? 2 : 3]
   return ramps.bay[Math.max(1, tone - (back > 5 - f.y % 3 ? 2 : back > 3 - f.y % 3 ? 1 : 0))]
  },
  quill: f => f.side === 4 ? raven[f.y % 2 ? 4 : 3] : f.side % 2 || f.side > 3 ? night[1] : [raven[4], night[2], night[0]][f.y],
  // Stiff feathers side by side, each with a dark shaft side and a lit edge.
  fan: f => f.side > 2 ? raven[f.x % 2 ? 4 : 2 - f.y % 2] : plumage(raven, 2, f, {strokes: .3}),
  sickle: f => sheen(f),
  // Scutes: broad scales down the front of the shank, narrow ones around the back.
  shank: f => horn[f.side === 3 ? 1 + f.y % 2 : f.side > 3 ? 1 : f.y % 3 === 2 ? 2 : f.side === 1 && f.x ? 4 : 3],
  spur: f => ramps.dough[f.side === 5 ? 1 : 3],
  toe(f) {
   const {x, y, side} = f
   if (side === 1 || side === 4 && y === 0) return ramps.wood[2]
   return horn[side === 4 ? y % 2 ? 3 : 4 : side === 5 ? 1 : 2 + (x + 1) % 2]
  },
  cord: f => ramps.scarlet[(f.x + f.y) % 2 ? 3 : 1],
  knot: f => ramps.scarlet[(f.x + f.y) % 2 ? 4 : 2],
  // Hammered brass: a bright rolled rim, an engraved ring and a polished boss. The three plates share one circle.
  brass({side, x, y, W, H}) {
   if (side % 2 === 0 || side > 3) return brass[side === 4 ? 4 : side === 5 ? 1 : 2]
   const r = Math.hypot(x - (W - 1) / 2, y - (H - 1) / 2), lit = x - W / 2 + y - H / 2 < -1
   return brass[r > 2.7 ? lit ? 5 : 4 : r > 1.9 ? 1 : lit ? 3 : 2]
  },
  boss: ({side, x, y}) => brass[side !== 1 ? side === 4 ? 4 : 2 : x + y === 0 ? 5 : x + y < 3 ? 4 : 3],
  tie: () => brass[3],
  fringe: f => ramps.scarlet[f.side === 4 ? 4 : f.y === f.H - 1 ? 1 : (f.x + f.side) % 2 ? 3 : 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1, loop: true, pace: true},
   {key: 'crow', length: 3.6, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   gong: {hz: 1.6, fade: .14, hang: true, limit: [30, 6, 14], gain: 1.3}, tassel: {hz: 2.6, fade: .16, hang: true, limit: 40},
   wattle_left: {hz: 4, fade: .22, limit: [28, 8, 16], gain: 1.5}, wattle_right: {hz: 4.3, fade: .22, limit: [28, 8, 16], gain: 1.5}, comb: {hz: 5, fade: .2, limit: 8, gain: 1.4},
   crown_1: {hz: 2.6, fade: .24, limit: 16}, crown_2: {hz: 3, fade: .22, limit: 24},
   ...Object.fromEntries(['high', 'broad', 'low'].flatMap((name, i) => sides.flatMap(s => [
    [name + '_' + side(s) + '_1', {hz: 2.5 + .2 * i + .1 * s, fade: .24, limit: 16}],
    ...name === 'low' ? [] : [[name + '_' + side(s) + '_2', {hz: 2.9 + .2 * i + .1 * s, fade: .22, limit: 24}]]
   ])))
  },
  // Looks around, then lifts one foot, tilts its head and inspects the gong.
  idle(p, u, t) {
   const look = hold(u, .08, .11, .3, .33), check = hold(u, .46, .5, .74, .78), perch = hold(u, .44, .54, .78, .88)
   p.move('heart', -.9 * perch + .2 * wave(u, .1), -.35 * breath(2 * u) - .15)
   p.turn('heart', wave(u, .2), 2 * look - 1.5 * check, -3 * perch)
   p.turn('neck', 1.5 * wave(u, .1, 2) - 9 * check)
   p.turn('nape', -10 * check)
   p.turn('head', 3 * look - 12 * check, 28 * look - 9 * check, 7 * look - 13 * check + 3 * perch)
   p.turn('tail', 2 * wave(u, .3, 2) + 3 * perch, 2 * wave(u, .15))
   p.grow('ruff', 1 + .03 * breath(2 * u), 1, 1 + .03 * breath(2 * u))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(2 * u + .06 * s))
   p.blink(t, .5, 1.75, 3.2)
   p.turn('toes_left', -48 * perch)
   stand(p, two, {leg_left: {y: .8 * perch, z: .4 * perch, pitch: -8 * perch}})
  },
  // The strut: each foot rises high with closed toes. The head hangs still in the air while the body passes under it,
  // then it is thrust forward.
  walk(p, u) {
   const step = (u * 2) % 1, thrust = step < .7 ? .5 - step / .7 : -.5 + smooth((step - .7) / .3)
   p.move('heart', .6 * wave(u, .25), .4 * wave(u, .1, 2) - .5)
   p.turn('heart', 1.5 * wave(u, .2, 2), 3 * wave(u, .2), 3 * wave(u, .25))
   p.move('neck', 0, step < .7 ? -.8 * sin(PI * step / .7) : 0, -.9 * thrust)
   p.turn('neck', -26 * thrust - 1.5 * wave(u, .2, 2), -3 * wave(u, .2), -3 * wave(u, .25))
   p.turn('nape', 8 * thrust)
   p.turn('head', 18 * thrust)
   p.turn('tail', 3 * wave(u, .15, 2), 4 * wave(u, .1))
   for (const s of sides) {
    const at = ((u - pair('leg_' + side(s))) % 1 + 1) % 1
    p.turn('toes_' + side(s), -50 * hold(at, .6, .7, .82, .95))
    p.turn('wing_' + side(s), 0, 0, s * (2 + 2 * wave(u, .3, 2)))
   }
   gait(p, u, {legs: two, order: pair, travel: 6.5, rise: 1.8, duty: .6})
  },
  // Draws breath, rises on its toes and holds the note while the gong hums along, then ruffles its feathers.
  crow(p, u, t) {
   const draw = hold(u, .04, .16, .21, .27), call = hold(u, .22, .29, .68, .76), ruffle = hold(u, .78, .82, .91, .97)
   const quiver = call * wave(u, 0, 26), swell = call * wave(u, .1, 3)
   p.move('heart', 0, -1.4 * draw + 1.2 * call, 1.4 * draw - .8 * call)
   p.turn('heart', 5 * draw + 13 * call + swell, 0, 3 * ruffle * wave(u, 0, 14))
   p.turn('neck', 10 * draw - 13 * call - swell)
   p.turn('nape', -12 * draw + 8 * call)
   p.turn('head', -16 * draw + 26 * call + 2 * swell + 1.6 * quiver, 0, 10 * ruffle * wave(u, .1, 14))
   p.turn('jaw', -38 * call - 4 * quiver)
   p.turn('plate', 3 * quiver, 0, 6 * quiver)
   p.grow('ruff', 1 + .1 * call + .16 * ruffle, 1, 1 + .1 * call + .16 * ruffle)
   for (const s of sides) {
    p.turn('wing_' + side(s), 0, -s * 8 * call, s * (5 * draw + 48 * call + 4 * quiver + 18 * ruffle * breath(7 * u + .1 * s)))
    p.turn('toes_' + side(s), 24 * call)
   }
   p.turn('tail', 8 * draw - 10 * call, 5 * ruffle * wave(u, .2, 7))
   p.blink(t, .5, 3.3)
   p.shut(call * .9)
   stand(p, two, Object.fromEntries(two.map(leg => [leg, {pitch: -24 * call}])))
  },
  hit(p, u) {
   const k = jolt(p, u, {legs: two, back: 1.4, drop: 1})
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 30 * k)
   p.turn('jaw', -20 * k)
   p.turn('tail', 10 * k)
  },
  death(p, u) {
   const {shock, fall, rest} = collapse(p, u, {legs: two, height: 11, roll: 84})
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (34 * hold(u, 0, .1, .3, .5) + 6 * rest))
   p.turn('tail', 8 * shock - 6 * rest)
   p.turn('jaw', -14 * rest)
   // The neck goes slack until the cheek lies on the floor, and the hackle folds under the wings.
   p.turn('neck', 0, 0, -12 * rest)
   p.grow('ruff', 1 - .26 * fall, 1, 1)
  }
 }
}

// Contour feathers: a quiet field with a few short strokes, a lit upper edge and a dark hem, in a ramp of this file.
function plumage(ramp, base, f, {strokes = .14} = {}) {
 const {x, y, W, H, side} = f, n = hash(x, Math.floor((y + Math.floor(hash(x, 1, side) * 3)) / 3), side * 17 + W)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (side < 4 && y === 0) tone = base + 1
 else if (side < 4 && y === H - 1 && H > 3) tone = base - (n < .7 ? 1 : 0)
 if (side === 5) tone--
 return ramp[Math.max(0, Math.min(ramp.length - 1, tone))]
}
// Pointed hackle feathers, three texels wide or in a row of them. Dark quills, pale points.
function pointed({x, y, W, H}, ramp, base) {
 const off = W === 4 ? x % 2 : Math.abs(x % 3 - 1), end = H - 1 - off
 if (y > end) return undefined
 return ramp[Math.max(0, y === end ? base + 1 : y === 0 || !off && y > 1 ? base - 1 : base)]
}
// Wing coverts: a quiet field with a lit shoulder, a dark hem and short staggered gaps between the feathers.
function coverts(ramp, base, {x, y, H, side}) {
 if (side > 3) return ramp[side === 5 ? base - 2 : base + (hash(x, y, 7) > .6 ? 2 : 1)]
 if (y === 0) return ramp[base + 2]
 if (y === H - 1) return ramp[base - (x % 2 ? 2 : 1)]
 return ramp[base + ([-1, 1][(x + 2 * y) % 5] ?? 0)]
}
// Tail feathers: black with a jade edge along the upper side of the blade.
function sheen({x, y, side}) {
 if (side === 4) return ramps.jade[hash(y, 2) > .7 ? 4 : y % 2 ? 2 : 3]
 if (side === 5) return night[y % 2]
 if (side % 2) return night[2]
 return y === 0 ? ramps.jade[hash(x, side) > .55 ? 3 : 2] : night[hash(x, y, side) > .65 ? 3 : y === 1 ? 2 : 1]
}
