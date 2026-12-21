import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {addKarts} from './karts.mjs'
import {side} from '../_build/sides.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .5, pitch: .22, ...options})

{
 const {bone, box, drum, wall, gaze} = creature('wok_panda', {
  story: 'The head chef of the teahouse keeps one paw on the hip and one under the wok. Nobody has ever seen a carrot hit the floor.',
  role: 'Boss', health: 320, collision: {width: 2.6, height: 4.8}, yaw: .34, pitch: .2
 })
 bone('heart', 0, 17, 0, null)
 box('jacket', 0, 30, 0, 28, 22, 20)
 box('linen', 0, 16.5, 0, 27, 7, 19)
 box('scarlet', 0, 20.5, 0, 30, 3, 22)
 box('gold', 0, 41, 0, 22, 2, 18)
 box('fur', 0, 42.5, -1, 18, 4, 14)
 box('gold', -3, 35, -10.6, 8, 2, 2)
 box('gold', -3, 28, -10.6, 8, 2, 2)
 box('linen', 0, 23, 11.5, 7, 6, 4)
 for (const s of sides) box('jade', s * 13, 20.5, -10.4, 5, 5, 4)
 for (const s of sides) {
  bone('knot_' + side(s), s * 13, 18, -12)
  box('ribbon', s * 13, 13.5, -12.4, 5, 10, 0)
 }
 bone('apron', 0, 19.5, -11.5)
 box('apron', 0, 12, -11.9, 20, 15, 1)

 for (const s of sides) {
  bone('leg_' + side(s), s * 8, 14, 0)
  box('fur', s * 8.5, 9.5, 0, 13, 11, 14)
  box('fur', s * 8.5, 3, -1, 14, 6, 17)
  for (let i = -1; i < 2; i++) box('toe', s * 8.5 + i * 4.5, 2, -10, 4, 4, 3)
 }

 for (const s of sides) {
  bone('sleeve_' + side(s), s * 13, 39, 0)
  box('sleeve', s * 18, 36.5, 0, 13, 12, 17, {roll: -s * 20})
 }
 bone('arm_right', -16, 37, 0)
 box('fur', -21.5, 28, 1, 11, 15, 12, {roll: -8})
 bone('forearm_right', -23, 22, 1, 'arm_right')
 box('fur', -20.5, 21.5, -6, 10, 10, 18, {yaw: -25})
 box('paw', -16, 21.5, -16, 12, 11, 8, {yaw: -25})
 bone('arm_left', 16, 37, 0)
 box('fur', 21.5, 29.5, -1, 11, 13, 12, {roll: 8})
 bone('forearm_left', 23, 25.5, -2, 'arm_left')
 box('fur', 25, 25.5, -11, 10, 10, 20, {yaw: -8})
 box('paw', 27, 28, -24, 13, 9, 12)

 bone('wok', 27, 33, -24, 'forearm_left')
 drum('iron', 27, 34, -24, 14, 2)
 wall('iron', 27, 34, -24, 6, 8, 2, 58)
 wall('wok', 27, 38, -24, 12.6, 8, 2, 28)
 drum('iron', 27, 38, -24, 22, 1)
 for (const s of sides) box('iron', 27 + s * 18.5, 43, -24, 4, 2, 7)
 const diced = [[-6, -5, 'carrot'], [1, -7, 'scallion'], [7, -3, 'carrot'], [-7, 3, 'scallion'], [0, 0, 'carrot'], [6, 5, 'scallion'], [-1, 7, 'carrot'], [-3, -1, 'scallion']]
 diced.forEach(([x, z, paint], i) => {
  bone('dice_' + i, 27 + x, 40.5, z - 24, 'wok')
  if (paint === 'carrot') box(paint, 27 + x, 40.5, z - 24, 4, 4, 4, {yaw: i * 23})
  else box(paint, 27 + x, 40.7, z - 24, 3, 3, 6, {yaw: i * 31, pitch: 14})
 })

 bone('head', 0, 43, -1)
 box('panda', 0, 54, -3, 26, 20, 22)
 box('linen', 0, 51.5, -15.4, 12, 5, 3)
 box('nose', 0, 53, -17.2, 6, 3, 2)
 gaze('head', 6.5, 56, -14, {lid: 'fur'})
 bone('jaw', 0, 49, -14, 'head')
 box('linen', 0, 47.5, -15.2, 10, 3, 3)
 box('tongue', 0, 48.7, -15.6, 6, 1, 3)
 for (const s of sides) {
  bone('ear_' + side(s), s * 11, 63, 0, 'head')
  box('ear', s * 13.4, 66, 0, 9, 9, 5)
 }
 bone('hat', 0, 64, -3, 'head')
 box('hatband', 0, 67.4, -3, 18, 7, 17)
 box('pleat', 0, 73.5, -3, 17, 6, 16)
 box('linen', -7, 80, -3, 12, 10, 15, {roll: 10})
 box('linen', 7, 80.5, -2, 12, 11, 15, {roll: -10})
 box('linen', 0, 82.5, -4, 12, 12, 18)
 box('linen', 0, 80, 3, 16, 10, 8)
}

{
 const {bone, box, drum, wall, gaze} = creature('steamer_boar', {
  story: 'A boar hauls breakfast up the mountain before dawn. The top basket rattles when the buns are ready.',
  role: 'Creature', health: 90, collision: {width: 2.2, height: 3.2}, yaw: .68, pitch: .22
 })
 bone('heart', 0, 20, 4, null)
 box('hide', 0, 27, 5, 26, 20, 34)
 box('hide', 0, 29, -9, 28, 24, 14)
 box('mane', 0, 41.5, -9, 10, 3, 13)
 box('hide', 0, 28, 22, 22, 15, 6)
 box('leather', 0, 37.5, 9, 29, 4, 24)
 for (const s of sides) {
  box('satchel', s * 15, 29, 9, 6, 13, 20)
  box('gold', s * 15, 36, 9, 7, 2, 22)
  box('jade', s * 18.5, 29.5, 9, 1, 19, 6)
  box('buckle', s * 19.3, 31, 9, 1, 9, 9)
  box('gold', s * 18.6, 20, 9, 2, 2, 8)
  box('jade', s * 14.2, 28, -9, 1, 23, 5, {pitch: -16})
 }
 box('gold', 0, 17.5, -16.4, 18, 3, 3)

 bone('stack', 0, 39.5, 9)
 drum('steamer', 0, 44, 9, 28, 9)
 drum('seam', 0, 49, 9, 26, 1)
 drum('steamer', 0, 54, 9, 28, 9)
 drum('weave', 0, 59, 9, 25, 1)
 for (const s of sides) box('jade', s * 14.5, 49.5, 9, 1, 20, 6)
 box('jade', 0, 59.8, 9, 30, 1, 6)

 bone('basket', 2, 60.5, 10, 'stack')
 drum('weave', 2, 61.5, 10, 20, 2)
 wall('steamer', 2, 60.5, 10, 11, 8, 2)
 for (let i = 0; i < 3; i++) {
  const a = i * 2 * Math.PI / 3
  box('bao', 2 + 5 * Math.sin(a), 64.5, 10 - 5 * Math.cos(a), 6, 4, 6, {yaw: i * 40})
 }
 bone('lid', 2, 68.5, 21, 'basket')
 drum('steamer', 2, 69.5, 10, 25, 2)
 drum('weave', 2, 71, 10, 20, 1)
 box('gold', 2, 72.5, 10, 7, 2, 5)

 bone('bib', 0, 17, -17.6)
 box('bib', 0, 11, -18, 13, 11, 0)

 bone('head', 0, 30, -15)
 box('boar', 0, 29, -24.5, 22, 19, 17)
 box('headband', 0, 36, -24.5, 24, 5, 19)
 box('hide', 0, 19.5, -27, 15, 3, 12)
 box('snout', 0, 24.5, -36, 12, 10, 8)
 for (const s of sides) {
  box('ivory', s * 8, 22.5, -35, 4, 4, 5)
  box('ivory', s * 9.8, 25.6, -36.5, 3, 7, 3, {roll: -s * 8})
  box('ivory', s * 5, 42, -21, 4, 8, 4, {pitch: 10, roll: -s * 6})
 }
 gaze('head', 7.5, 31, -33, {eye: 'ember', lid: 'hide'})
 for (const s of sides) {
  bone('ear_' + side(s), s * 9, 38.5, -18, 'head')
  box('boarear', s * 12, 42.5, -18, 7, 8, 4, {roll: -s * 16})
 }
 for (const s of sides) for (const [name, z] of [['front', -9], ['rear', 19]]) {
  bone('leg_' + name + '_' + side(s), s * 8.5, 17, z)
  box('boarleg', s * 9, 11, z, 10, 13, 11)
  box('shank', s * 9, 3, z, 9, 6, 10)
  for (const e of sides) box('ivory', s * 9 + e * 2.3, 1.5, z - 5.4, 4, 3, 3)
 }
 bone('tail', 0, 33, 25)
 box('hide', 0, 30, 26, 3, 8, 2)
 box('mane', 0, 25, 26, 4, 4, 3)
}

{
 const {bone, box, drum, gaze} = creature('noodle_sage', {
  story: 'A hermit who answers every question with lunch. The broth in the bowl is older than the mountain road.',
  role: 'Creature', health: 60, collision: {width: 1.2, height: 3.6}, yaw: .36, pitch: .2
 })
 bone('heart', 0, 20, 0, null)
 box('robe', 0, 28, 0, 12, 13, 8)
 box('noodle', 0, 35.5, 0, 6, 3, 6)
 box('cream', 0, 22, 0, 13, 3, 9)
 box('robe', 0, 16.5, 0, 12, 9, 8)
 for (const s of sides) box('robe', s * 6, 15.5, 0, 2, 13, 10, {roll: s * 14})
 box('robe', 0, 15.5, 5, 12, 13, 2, {pitch: -13})
 box('robe', 0, 15.5, -5, 12, 13, 2, {pitch: 13})
 bone('stole', 0, 22, -6)
 box('stole', 0, 14.5, -7.8, 9, 15, 0)

 for (const s of sides) {
  bone('leg_' + side(s), s * 3.3, 11, 0)
  box('bark', s * 3.3, 6, 0, 5, 10, 6)
  box('cream', s * 3.3, 1.5, -1.4, 6, 3, 8)
 }
 bone('arm_right', -6, 33, 0)
 box('wide_sleeve', -11, 29, 0, 11, 8, 9, {roll: 35})
 box('cream', -15.4, 26, 0, 3, 11, 11, {roll: 35})
 box('paw', -18, 24, 0, 5, 5, 5, {roll: 35})
 bone('arm_left', 6, 33, 0)
 box('wide_sleeve', 11, 30, -1, 11, 8, 9, {roll: -22})
 box('cream', 16, 28, -1, 3, 11, 11, {roll: -22})
 box('paw', 18.6, 27, -1, 5, 5, 5, {roll: -22})
 bone('staff', 22.5, 26, -1.5, 'arm_left')
 box('cream', 22.5, 26, -1.5, 5, 5, 5)
 box('chopstick', 22.5, 33, -1.5, 3, 66, 3)
 box('chopstick', 26, 56, -1.5, 3, 24, 3, {roll: -16})
 box('scarlet', 23.5, 45, -1.5, 7, 3, 5, {roll: 7})
 box('scarlet', 23.7, 48.4, -1.5, 8, 3, 5, {roll: -5})
 bone('tassel', 27, 44, -1.5, 'staff')
 box('scarlet', 27, 42.5, -1.5, 2, 4, 2)
 box('gold', 27, 39.5, -1.5, 3, 3, 3)
 box('ribbon', 27, 34, -1.5, 4, 8, 0)
 box('ribbon', 27, 34, -1.5, 0, 8, 4)

 bone('head', 0, 36.5, 0)
 drum('porcelain', 0, 38, 0, 14, 3)
 drum('porcelain', 0, 41.4, 0, 22, 4)
 drum('bowl', 0, 48.5, 0, 30, 11)
 drum('porcelain', 0, 54.5, 0, 32, 2)
 drum('broth', 0, 55.8, 0, 28, 1)
 box('visage', 0, 48, -15.2, 14, 8, 1)
 const strands = [[-9, 57, -6, 4, 4, 9, 30], [-4, 58, -9, 12, 3, 3, 8], [-11, 58, 2, 3, 4, 9, 10], [-5, 59, -4, 11, 3, 3, -24], [-6, 60, 0, 3, 3, 12, 50], [1, 59, 1, 13, 3, 3, 35],
  [2, 57.5, -11, 8, 3, 3, -12], [10, 57, 4, 3, 4, 9, -15], [5, 58.5, 7, 11, 3, 3, 14], [-3, 58, 10, 10, 3, 3, -10], [12, 57, -2, 3, 3, 7, 18], [-1, 60.5, 4, 3, 3, 10, -30]]
 for (const [x, y, z, w, h, d, yaw] of strands) box('noodle', x, y, z, w, h, d, {yaw})
 for (const [x, y, z, roll, pitch] of [[-7, 63, 5, 14, 0], [-3, 65, 6, -4, 8], [1, 63, 8, -16, 0], [-5, 62, 9, 8, -10]]) box('scallion', x, y, z, 4, 8, 4, {roll, pitch})
 for (const [w, d] of [[13, 9], [9, 13]]) box('eggwhite', 7, 61.5, -6, w, 2, d, {pitch: -38, yaw: -10})
 box('yolk', 7, 62.4, -6.8, 6, 2, 5, {pitch: -38, yaw: -10})
 gaze('head', 4, 48, -15.8, {lid: 'iron'})
 for (const s of sides) {
  bone('whisker_' + side(s), s * 2, 43.4, -16.6, 'head')
  box('noodle', s * 4.4, 42.6, -16.8, 8, 3, 3, {roll: -s * 18})
  box('noodle', s * 10, 39.6, -16.8, 7, 3, 3, {roll: -s * 36})
  box('noodle', s * 15, 38.6, -16.8, 6, 3, 3, {roll: s * 16})
  box('noodle', s * 18, 41, -16.8, 3, 5, 3, {roll: -s * 8})
  bone('beard_' + side(s), s * 2.4, 41.5, -16.4, 'head')
  box('noodle', s * 2.4, 35.5, -16.4, 3, 12, 2)
  bone('beard_tip_' + side(s), s * 2.4, 30, -16.4, 'beard_' + side(s))
  box('noodle', s * 2.4, s > 0 ? 24 : 26, -16.4, 3, s > 0 ? 12 : 8, 2)
 }
}

{
 const {bone, box, sideGaze} = creature('silk_magpie', {
  story: 'A magpie folded from kitchen silk. It carries orders from the valley and returns with gossip.',
  role: 'Creature', health: 14, collision: {width: 1, height: 1.2}, yaw: .72, pitch: .3, floats: true
 })
 bone('heart', 0, 24, 0, null)
 box('silk', 0, 24, 0, 9, 9, 14)
 box('silk', 0, 22.5, -5, 8, 8, 6, {pitch: 12})
 box('silk', 0, 25, 9.4, 6, 6, 7)
 box('scarlet', 0, 28.6, 2, 7, 2, 12)

 bone('head', 0, 26, -7)
 box('hood', 0, 28, -11.5, 9, 8, 8)
 box('scarlet', 0, 32.6, -11.2, 10, 3, 9)
 box('scarlet', 0, 34.6, -9, 6, 2, 7)
 box('beak', 0, 27, -17.4, 4, 3, 5)
 sideGaze('head', 4.5, 28.5, -12.5, {lid: 'iron'})

 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 28, -2)
  box('scarlet', s * 11.5, 28.4, -4.4, 15, 2, 4)
  box('patchwork', s * 11.5, 28, 3.8, 15, 1, 14)
  bone('tip_' + side(s), s * 19, 28, -2, 'wing_' + side(s))
  box('silk', s * 27, 28.4, -4.4, 16, 2, 3)
  box('patchwork', s * 21.5, 28, 2.9, 5, 1, 12)
  box('patchwork', s * 26.5, 28, 1.4, 5, 1, 9)
  box('patchwork', s * 31.5, 28, -.1, 5, 1, 6)
  box('silk', s * 37, 28.2, -4, 5, 1, 3)
 }
 bone('tail', 0, 25.5, 12)
 box('scarlet', 0, 25.5, 19, 4, 1, 15)
 for (const s of sides) {
  box('silk', s * 4, 25, 20.5, 4, 1, 18, {yaw: s * 12})
  box('gold', s * 6.6, 24.6, 31, 3, 1, 6, {yaw: s * 12})
 }
 for (const s of sides) for (let i = 0; i < 3; i++) {
  bone('streamer_' + side(s) + '_' + i, s * 2.5, 20, 3 + i * 8, i ? 'streamer_' + side(s) + '_' + (i - 1) : 'heart')
  box('ribbon', s * 2.5, 20, 7 + i * 8, 0, 4, 8)
 }
}

{
 const {bone, box, gaze} = creature('dumpling_trio', {
  story: 'Three dumplings escaped the same basket and never agreed on a leader. They settle arguments by standing on each other.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 1.2}, yaw: .3, pitch: .3
 })
 bone('heart', 0, 0, 0, null)
 for (const [i, [x, z]] of [[-14, 4], [14, 4], [0, -11]].entries()) {
  const sprite = 'sprite_' + i
  bone(sprite, x, 3, z)
  box('dumpling:' + i, x, 8.5, z, 15, 10, 11)
  box('dough', x, 8.5, z, 17, 6, 8)
  box('dough', x, 8.5, z + .2, 11, 12, 9)
  for (const [dx, dz, yaw] of [[-4, 0, 20], [4, 0, -20], [0, -3, 45], [0, 3, 45], [0, 0, 0]]) box('dough', x + dx, 15, z + dz, 4, 2, 4, {yaw})
  gaze(sprite, 4, 9.5, z - 5.5, {eye: 'bead', lid: 'dozing', w: 3, h: 3, at: x, name: 'lids_' + i, wink: i ? undefined : -1})
  bone('sprig_' + i, x, 15.5, z, sprite)
  for (const s of sides) box('scallion', x + s * 2.2, 18.5, z, 3, 6, 3, {roll: -s * 16})
  for (const s of sides) {
   bone('hand_' + i + '_' + side(s), x + s * 8, 8, z, sprite)
   box('dough', x + s * 10.4, 8, z, 4, 4, 4, {roll: s * 14})
   bone('foot_' + i + '_' + side(s), x + s * 3.6, 3, z, sprite)
   box('crust', x + s * 3.6, 1.5, z - .5, 3, 3, 4)
  }
 }
}

{
 const {bone, box, gaze} = creature('bao_chick', {
  story: 'This chick hatched inside a warm steamer and still thinks it is a bun. The apron was a gift from the chef.',
  role: 'Juvenile', health: 10, collision: {width: .9, height: 1.5}, yaw: .42, pitch: .24
 })
 bone('heart', 0, 5, 0, null)
 box('chick', 0, 12, 0, 20, 13, 17)
 box('bao', 0, 12, .3, 17, 16, 14)
 box('bao', 0, 11.5, 0, 22, 9, 13)
 box('folds', 0, 20.6, 0, 15, 3, 12)
 box('bao', 0, 22.8, 0, 6, 3, 5)
 box('bao', 0, 13, 9, 8, 6, 4, {pitch: -20})
 box('smock', 0, 7.5, -9, 11, 7, 1)
 box('beak', 0, 13.5, -10, 5, 2, 4)
 gaze('heart', 6, 14, -8.5, {eye: 'bead', lid: 'dozing', w: 3, h: 3})
 bone('jaw', 0, 12.5, -8.5)
 box('beak', 0, 12.1, -9.8, 4, 1, 3)
 bone('knot', 0, 23.5, 0)
 for (const s of sides) box('bao', s * 3, 26, 0, 4, 6, 4, {roll: -s * 34})
 for (const s of sides) {
  bone('wing_' + side(s), s * 10.5, 13, 0)
  box('bao', s * 15, 14.5, 0, 9, 4, 9, {roll: s * 22})
  bone('leg_' + side(s), s * 5, 5.5, 0)
  box('beak', s * 5, 3.4, 0, 3, 4, 3)
  box('beak', s * 5, 1, -1.5, 6, 2, 8)
 }
}

{
 const {bone, box, sideGaze} = creature('chili_gecko', {
  story: 'A gecko that naps in the spice drawer. Its tail curls tighter as the day gets hotter.',
  role: 'Creature', health: 12, collision: {width: 1, height: .9}, yaw: .86, pitch: .28
 })
 bone('heart', 0, 7, 0, null)
 box('chili', 0, 8.5, 1, 10, 7, 18)
 box('belly', 0, 5.6, 1, 8, 2, 17)

 bone('head', 0, 10, -8)
 box('chili', 0, 12, -13, 12, 8, 11)
 box('chili', 0, 10.5, -20, 10, 5, 5)
 sideGaze('head', 6, 12.5, -15, {eye: 'slit', lid: 'chili', h: 5, d: 5})
 bone('jaw', 0, 8, -9, 'head')
 box('belly', 0, 7, -15.6, 10, 2, 13)
 bone('leaves', 0, 16, -11, 'head')
 box('scallion', 0, 16.8, -11, 9, 2, 8)
 for (const s of sides) box('scallion', s * 6.2, 17.2, -11.5, 7, 2, 5, {roll: -s * 18, yaw: s * 14})
 box('scallion', 0, 17.2, -16.4, 5, 2, 6, {pitch: -14})
 box('scallion', 0, 19.6, -10, 3, 5, 3, {pitch: -16})

 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 5, 8, z)
  box('chili', s * 7.6, 6.6, z, 7, 4, 5, {roll: -s * 22})
  box('chili', s * 10, 3.6, z, 4, 5, 4)
  box('cream', s * 10.4, 1, z - 1.4, 6, 2, 7)
 }
 let z = 9, y = 8.6
 const bends = [-6, -34, -68, -104, -146, -192, -236]
 bends.forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, w = [8, 7, 6, 6, 5, 5, 4][i], d = [7, 7, 7, 6, 6, 5, 4][i]
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(i % 2 ? 'pepper' : 'chili', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d + 1, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
}

{
 const {bone, box, drum, gaze} = creature('teapot_tortoise', {
  story: 'The oldest guest of the house. The tea under the shell never cools and the lid rattles when company arrives.',
  role: 'Creature', health: 40, collision: {width: 1.9, height: 2.2}, yaw: .62, pitch: .28
 })
 bone('heart', 0, 10, 0, null)
 box('turtle', 0, 8, 1, 22, 5, 28)
 drum('gold', 0, 11.4, 2, 34, 4)
 drum('shell', 0, 18.5, 2, 30, 11)
 drum('gold', 0, 24.8, 2, 27, 2)
 drum('scarlet', 0, 27.4, 2, 22, 4)
 box('scarlet', 0, 20, 19, 5, 5, 10, {pitch: -38})
 box('scarlet', 0, 25.4, 23.6, 4, 7, 4, {pitch: -12})
 box('gold', 0, 29.4, 23.2, 5, 2, 5, {pitch: -12})

 bone('lid', 0, 29.4, 2)
 drum('gold', 0, 30.4, 2, 20, 2)
 drum('scarlet', 0, 32.8, 2, 15, 3)
 box('gold', 0, 35.6, 2, 5, 3, 5)
 bone('handle', 0, 25, 2)
 for (const s of sides) {
  box('chopstick', s * 13, 32, 2, 3, 17, 3)
  box('chopstick', s * 10.4, 42, 2, 3, 9, 3, {roll: s * 48})
 }
 box('chopstick', 0, 45, 2, 16, 3, 3)

 bone('neck', 0, 12, -13)
 box('turtle', 0, 13, -17.4, 8, 8, 9, {pitch: 14})
 bone('head', 0, 15, -20, 'neck')
 box('tortoise', 0, 18.5, -25, 13, 10, 12)
 box('cane', 0, 24.4, -25, 17, 2, 16)
 box('scarlet', 0, 27, -25, 9, 4, 9)
 box('gold', 0, 29.8, -25, 3, 2, 3)
 gaze('head', 4, 19.5, -31, {lid: 'iron'})
 for (const s of sides) for (const [name, z] of [['front', -11], ['rear', 15]]) {
  bone('leg_' + name + '_' + side(s), s * 11, 9, z)
  box('turtle', s * 13, 5.5, z, 9, 9, 9)
  box('turtle', s * 13.4, 1.5, z - .6, 10, 3, 10)
  for (let i = -1; i < 2; i++) box('cream', s * 13.4 + i * 3.1, 1.5, z - 6, 3, 3, 3)
 }
 bone('tail', 0, 8, 15)
 box('turtle', 0, 7, 18, 4, 3, 7, {pitch: 12})
}

{
 const {bone, box, gaze} = creature('oolong_shar_pei', {
  story: 'A wrinkled shar pei who waits on every table and has never spilled a drop. It carries the teapot and two cups on a lacquer tray and bows to each guest it serves.',
  role: 'Creature', health: 20, collision: {width: .9, height: 1.5}, yaw: .62, pitch: .24
 })
 bone('heart', 0, 11, 0, null)
 box('sharpei', 0, 13.5, 1, 12, 10, 18)
 box('skinfold', 0, 14, -5, 13, 11, 5)
 box('skinfold', 0, 16, -8.5, 11, 8, 3)
 box('saddle', 0, 17.5, 1.5, 13, 3, 12)
 box('collar', 0, 15, -9, 13, 3, 4)
 bone('bell', 0, 13.5, -11, 'heart')
 box('gold', 0, 12.5, -11.4, 2, 2, 2)

 bone('tray', 0, 19, 1, 'heart')
 box('tray', 0, 20, 1, 16, 2, 13)
 bone('teapot', -3.5, 21, 3, 'tray')
 box('pot', -3.5, 23, 3, 5, 4, 5)
 box('porcelain', -3.5, 25.5, 3, 3, 1, 3)
 box('gold', -3.5, 26.5, 3, 1, 1, 1)
 box('porcelain', -3.5, 24, -.2, 1, 1, 3, {pitch: 30})
 box('porcelain', -3.5, 23.5, 6, 1, 3, 1)
 for (const [name, z] of [['cup_front', -2], ['cup_rear', 4]]) {
  bone(name, 3.5, 21, z, 'tray')
  box('cup', 3.5, 22.5, z, 4, 3, 4)
 }

 bone('head', 0, 17, -8)
 box('sharhead', 0, 19.5, -12, 10, 9, 8)
 box('skinfold', 0, 23, -16.2, 10, 2, 1)
 box('muzzle', 0, 17, -18, 9, 6, 5)
 box('nose', 0, 19.5, -20.8, 4, 2, 1)
 for (const s of sides) box('muzzle', s * 4.6, 15.5, -17.6, 2, 4, 4)
 gaze('head', 2.8, 21, -16, {lid: 'skinfold', h: 2})
 bone('jaw', 0, 14.5, -15.5, 'head')
 box('chin', 0, 13.5, -18, 7, 2, 5)
 bone('tongue', 0, 14, -18.5, 'jaw')
 box('bluetongue', 0, 14.2, -18.6, 3, 1, 3)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.5, 24, -11, 'head')
  box('sharear', s * 3.8, 24.4, -12.4, 3, 2, 3, {pitch: -25, roll: -s * 12})
 }

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 6.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 10, z)
  box('sharleg', s * 3.8, 5, z, 4, 10, 4)
  box('sharpaw', s * 3.8, 1, z - .7, 5, 2, 5)
  if (name === 'rear') box('sharpei', s * 4.2, 10, z + .5, 5, 6, 6)
 }
 bone('tail', 0, 17, 9.5)
 box('sharpei', 0, 19.5, 10.5, 3, 5, 3, {pitch: 15})
 box('sharpei', 0, 22, 9.4, 3, 3, 3)
}

{
 const {bone, box, drum, sideGaze} = creature('lotus_frog', {
  story: 'A pond frog who wraps sticky rice in lotus leaves for the morning crowd. It wears the widest leaf as a hat and carries the day\'s parcel on its back.',
  role: 'Creature', health: 14, collision: {width: 1.1, height: 1.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 6, 1, null)
 box('frog', 0, 9.5, 2, 16, 9, 18)
 box('frogbelly', 0, 7, -1, 14, 5, 15)
 bone('parcel', 0, 14, 4)
 box('parcel', 0, 17, 4.5, 12, 6, 11, {yaw: 8})
 box('gold', 0, 20.4, 4.5, 4, 1, 4, {yaw: 8})

 bone('head', 0, 11, -6)
 box('froghead', 0, 13.5, -12, 17, 7, 12)
 for (const s of sides) box('frog', s * 5.5, 18.5, -13, 5, 5, 5)
 sideGaze('head', 8, 19, -13, {eye: 'ember', lid: 'frog', h: 3, d: 4})
 bone('jaw', 0, 10, -7, 'head')
 box('frogbelly', 0, 9, -12.5, 16, 2, 11)
 // The tongue extends from its heel on the jaw; both blocky segments share that scale pivot.
 bone('tongue', 0, 10.4, -13.6, 'jaw')
 box('tongue', 0, 10.4, -15.1, 3, 1, 3)
 box('tongue', 0, 10.4, -17.1, 2, 1, 1)
 bone('hat', 0, 22, -12, 'head')
 drum('leaf', 0, 22.5, -12, 20, 1)
 box('scallion', 0, 24, -12, 2, 2, 2)
 box('lotus', 0, 26, -12, 3, 3, 3)
 for (const s of sides) box('lotus', s * 1.6, 26, -12, 2, 4, 2, {roll: -s * 24})
 for (const s of sides) box('lotus', 0, 26, -12 + s * 1.6, 2, 4, 2, {pitch: s * 24})

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 6, 8, -6)
  box('frog', s * 7.5, 4.5, -7, 3, 7, 3)
  box('frog', s * 8, .5, -8.5, 5, 1, 5)
  bone('leg_rear_' + side(s), s * 7, 9, 6)
  box('frog', s * 9, 6, 6, 4, 8, 9)
  box('frog', s * 9.5, 1, 3, 5, 2, 9)
 }
}

{
 const {bone, box, drum, wall, gaze} = creature('tea_whisk_hedgehog', {
  story: 'A hedgehog whose spines grew in like the tines of a bamboo tea whisk. It froths a bowl of matcha by shaking itself, and nobody else is allowed to try.',
  role: 'Creature', health: 12, collision: {width: .8, height: .9}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 5, 0, null)
 box('hedgebelly', 0, 6.5, 1, 10, 6, 13)
 drum('whiskcore', 0, 8.5, 1.5, 11, 7)
 wall('tines', 0, 4, 1, 7.5, 8, 1, -22)
 bone('handle', 0, 12, 1.5)
 box('node', 0, 12.5, 1.5, 5, 1, 5)
 box('cane', 0, 14.5, 1.5, 3, 4, 3)
 box('gold', 0, 16.8, 1.5, 2, 1, 2)

 bone('head', 0, 7, -5)
 box('hedgeface', 0, 7.5, -8, 7, 5, 6)
 box('hedgeface', 0, 6.5, -12, 3, 3, 3)
 box('nose', 0, 7.5, -13.8, 1, 1, 1)
 for (const s of sides) box('hedgeear', s * 3, 10.5, -7, 2, 2, 1)
 gaze('head', 2, 8.5, -11, {eye: 'bead', lid: 'hedgeface', w: 1, h: 2})
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 4, z)
  box('hedgepaw', s * 3.5, 2, z - .5, 3, 4, 3)
 }
}

{
 const {bone, box, gaze} = creature('lantern_shiba', {
  story: 'A shiba who walks the night guests down the mountain path. The lantern on its harness swings a little behind every step, so the light never quite stays put.',
  role: 'Creature', health: 20, collision: {width: .8, height: 1.4}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 10, 0, null)
 box('shiba', 0, 13, 1.5, 9, 8, 16)
 box('shibacream', 0, 12, -7, 7, 6, 1)
 box('collar', 0, 13.5, -3, 10, 9, 2)
 bone('pole', 0, 17, -2)
 box('chopstick', 0, 24.5, -1.5, 2, 15, 2, {pitch: 8})
 box('chopstick', 0, 32.5, 2, 2, 2, 7)
 bone('lantern', 0, 31.5, 3.5, 'pole')
 box('iron', 0, 30.5, 3.5, 1, 2, 1)
 box('iron', 0, 29, 3.5, 4, 1, 4)
 box('lantern', 0, 25.5, 3.5, 6, 6, 6)
 box('iron', 0, 22, 3.5, 4, 1, 4)
 box('fringe', 0, 19.5, 3.5, 3, 4, 0)

 bone('head', 0, 16, -6)
 box('shibahead', 0, 18, -10, 9, 8, 7)
 box('shibacream', 0, 16, -15, 5, 4, 3)
 box('nose', 0, 17.5, -16.9, 2, 1, 1)
 gaze('head', 2.5, 19, -13.5, {eye: 'bead', lid: 'shibahead', w: 1, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.8, 22, -10, 'head')
  box('shibaear', s * 2.8, 23.5, -10, 3, 3, 2, {roll: -s * 8, pivot: [s * 2.8, 22, -10]})
  box('shibaear', s * 2.8, 25.5, -10, 1, 1, 2, {roll: -s * 8, pivot: [s * 2.8, 22, -10]})
 }
 for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6.5]]) {
  bone('leg_' + name + '_' + side(s), s * 2.6, 10, z)
  box('shibaleg', s * 2.6, 5, z, 3, 10, 3)
 }
 bone('tail', 0, 16, 9)
 box('shiba', 0, 18.5, 9.5, 3, 5, 3, {pitch: -15})
 box('shibacream', 0, 21.5, 8.5, 3, 3, 3)
}

{
 const {bone, box, sideGaze} = creature('mandarin_duck', {
  story: 'A mandarin drake who waddles between the tables with his sails raised. He is only polite to the teapot.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1.2}, yaw: .7, pitch: .24
 })
 bone('heart', 0, 6, 1, null)
 box('duckflank', 0, 9, 2, 9, 7, 14)
 box('duckchest', 0, 9, -5.5, 7, 6, 3)
 box('duckback', 0, 12.8, 3, 7, 1, 10)
 for (const s of sides) box('sail', s * 2.5, 15, 5, 1, 5, 5, {roll: -s * 12})
 bone('head', 0, 12, -4)
 box('duckchest', 0, 13, -6, 4, 4, 4)
 box('duckhead', 0, 17, -6.5, 6, 6, 6)
 box('duckcrest', 0, 19.5, -2.5, 4, 3, 4, {pitch: -20})
 box('bill', 0, 15.5, -10.5, 2, 2, 3)
 sideGaze('head', 3, 17.5, -7.5, {eye: 'bead', lid: 'duckhead', h: 2, d: 1})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.5, 12, -2)
  box('duckwing', s * 5, 10, 2.5, 1, 4, 9, {pitch: 8, roll: -s * 6})
 }
 bone('tail', 0, 10, 8.5)
 box('ducktail', 0, 11, 10.5, 5, 2, 4, {pitch: 20})
 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 6, 2)
  box('duckleg', s * 2.5, 3.5, 2, 1, 5, 1)
  box('duckleg', s * 2.5, .5, .5, 3, 1, 4)
 }
}

{
 const {bone, box, drum, gaze} = creature('tea_picker_cat', {
  story: 'A ginger tabby who picks the first leaves of spring under a hat twice as wide as she is. The basket on her back is always half full.',
  role: 'Creature', health: 16, collision: {width: .8, height: 1.5}, yaw: .6, pitch: .24
 })
 bone('heart', 0, 9, 0, null)
 box('tabby', 0, 11.5, 1, 8, 7, 14)
 box('tabbycream', 0, 11, -6.5, 6, 5, 1)
 for (const s of sides) box('jade', s * 4.2, 12, 1, 1, 6, 2)
 bone('basket', 0, 15, 3)
 box('weave', 0, 17.5, 3, 7, 5, 6)
 box('tealeafpile', 0, 20.5, 3, 6, 1, 5)
 box('tealeafpile', -1, 21.5, 2, 3, 1, 3, {yaw: 20})

 bone('head', 0, 14, -6)
 box('tabbyhead', 0, 15.5, -9.5, 9, 7, 7)
 box('tabbycream', 0, 13.5, -13.5, 4, 3, 1)
 box('catnose', 0, 15, -14.2, 2, 1, 1)
 for (const s of sides) box('scarlet', s * 4.7, 16.5, -9.5, 1, 5, 1)
 gaze('head', 2.5, 16, -13, {eye: 'ember', lid: 'tabbyhead', w: 2, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.5, 18, -9.5, 'head')
  box('tabbyear', s * 4.4, 19, -9.5, 3, 3, 2, {roll: -s * 25})
 }
 bone('hat', 0, 19, -9.5, 'head')
 drum('straw', 0, 20.5, -9.5, 19, 1)
 drum('straw', 0, 21.5, -9.5, 13, 1)
 drum('straw', 0, 22.5, -9.5, 7, 1)
 box('straw', 0, 23.5, -9.5, 3, 1, 3)

 for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 5.5]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 9, z)
  box('tabbyleg', s * 2.5, 4.5, z, 3, 9, 3)
 }
 let z = 7.5, y = 12.5
 ;[-20, -45, -70, -100].forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, d = 4
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(i === 3 ? 'tabbycream' : 'tabby', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, 2, 2, d + 1, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
}

{
 const {bone, box, gaze} = creature('lantern_moth', {
  story: 'A moth that sleeps folded inside the paper lanterns and wakes when they are lit. It hums around the eaves until the last guest leaves.',
  role: 'Creature', health: 8, collision: {width: .8, height: .9}, yaw: .5, pitch: .3, floats: true
 })
 bone('heart', 0, 12, 0, null)
 box('lantern', 0, 12, 0, 6, 7, 6)
 box('iron', 0, 16, 0, 4, 1, 4)
 box('iron', 0, 8, 0, 4, 1, 4)
 bone('head', 0, 16.5, -1)
 box('mothfur', 0, 18.5, -1.5, 5, 4, 5)
 gaze('head', 1.5, 18.5, -4, {eye: 'eye', lid: 'mothfur', w: 2, h: 2})
 for (const s of sides) {
  bone('antenna_' + side(s), s * 1.5, 20.5, -2, 'head')
  box('antenna', s * 2.6, 23, -2.5, 1, 5, 1, {roll: -s * 25, pivot: [s * 1.5, 20.5, -2.5]})
  box('feather', s * 3.6, 23.5, -2.5, 3, 4, 0, {roll: -s * 25, pivot: [s * 1.5, 20.5, -2.5]})
 }
 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 13.5, -.5)
  box('mothwing', s * 9, 14, -1, 12, 1, 9)
  box('hindwing', s * 7.5, 13, 5, 9, 1, 6, {yaw: -s * 15})
 }
 bone('tassel', 0, 7.5, 0)
 box('fringe', 0, 5.5, 0, 3, 4, 0)
 box('fringe', 0, 5.5, 0, 0, 4, 3)
}

{
 const {bone, box, drum, sideGaze} = creature('tea_horse', {
  story: 'A packhorse from the old tea road. It carries pressed tea cakes wrapped in bamboo leaves, and the bell under its chin tells the kitchen it is home.',
  role: 'Creature', health: 50, collision: {width: 1.3, height: 2.3}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 14, 1, null)
 box('horse', 0, 18.5, 1, 10, 10, 20)
 bone('pack', 0, 23.5, 1)
 box('blanket', 0, 23.5, 1, 12, 1, 12)
 for (const s of sides) {
  box('blanket', s * 6, 20.5, 1, 1, 6, 12)
  box('tong', s * 8.5, 21, 1, 4, 5, 14)
 }
 box('packframe', 0, 25, 1, 8, 2, 10)
 drum('puercake', 0, 27, 1, 9, 2)

 bone('neck', 0, 21, -7)
 box('horse', 0, 25.5, -10, 6, 10, 6, {pitch: -20})
 box('mane', 0, 27, -7.2, 2, 10, 3, {pitch: -20})
 box('collar', 0, 22.5, -10.5, 7, 2, 6, {pitch: -20})
 bone('bell', 0, 21.5, -13.5, 'neck')
 box('gold', 0, 20, -13.5, 3, 3, 3)
 box('iron', 0, 18, -13.5, 1, 1, 1)
 bone('head', 0, 30, -12, 'neck')
 box('horsehead', 0, 31, -16, 6, 6, 9)
 box('horsenose', 0, 30, -21.5, 5, 4, 3)
 box('mane', 0, 34.5, -14, 3, 1, 3)
 box('scarlet', 0, 35, -12.5, 2, 2, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2, 34, -12.5, 'head')
  box('horseear', s * 2.2, 35.5, -12.5, 2, 3, 1, {roll: -s * 10})
 }
 sideGaze('head', 3, 32, -15.5, {eye: 'bead', lid: 'horsehead', h: 2, d: 2})
 for (const s of sides) for (const [name, z] of [['front', -5.5], ['rear', 7.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 14, z)
  box('horseleg', s * 3, 8, z, 3, 13, 3)
  box('hoof', s * 3, 1, z - .3, 4, 2, 4)
 }
 bone('tail', 0, 22, 11)
 box('mane', 0, 17.5, 12, 3, 10, 2, {pitch: -12})
}

{
 const {bone, box, sideGaze} = creature('chopstick_mantis', {
  story: 'A mantis that took up chopsticks and never put them down. It will hand a dumpling to anyone who waits patiently, and to no one who reaches for it.',
  role: 'Creature', health: 10, collision: {width: .8, height: 1.2}, yaw: .9, pitch: .26
 })
 bone('heart', 0, 8, 2, null)
 box('mantis', 0, 9, 7, 5, 4, 11, {pitch: 10})
 box('mantis', 0, 12, -2, 3, 3, 7, {pitch: 35})
 bone('head', 0, 14.5, -5)
 box('mantishead', 0, 16, -5.5, 6, 4, 3)
 box('mantis', 0, 13.5, -6, 2, 2, 2)
 for (const s of sides) box('mantisleg', s * 1.4, 19.6, -5.5, 1, 4, 1, {roll: -s * 22})
 sideGaze('head', 3, 16.5, -5.5, {eye: 'eye', lid: 'mantishead', h: 3, d: 3})
 for (const s of sides) {
  const elbow = [s * 2, 14.5, -9.5]
  bone('arm_' + side(s), s * 2, 13, -4)
  box('mantis', s * 2, 13.6, -6.8, 2, 2, 6, {pitch: 25})
  box('chopstick', s * 2, 14.5, -15.5, 1, 1, 12, {pitch: -12, pivot: elbow})
  box('lacquer', s * 2, 14.5, -11, 1, 1, 3, {pitch: -12, pivot: elbow})
 }
 bone('morsel', 0, 12, -19.5, 'arm_right')
 box('dough', 0, 12, -19.8, 3, 3, 3)
 box('scallion', 0, 13.8, -19.8, 1, 1, 1)
 for (const s of sides) for (const [name, z] of [['front', 1], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 1.5, 8, z)
  box('mantisleg', s * 4, 8.5, z, 5, 1, 1, {roll: -s * 35})
  box('mantisleg', s * 6.5, 3.5, z, 1, 7, 1)
 }
}

{
 const {bone, box, drum, gaze} = creature('sesame_hamster', {
  story: 'A hamster who stole one sesame ball and has been carrying it ever since. It stuffs its cheeks whenever anyone looks at the ball.',
  role: 'Juvenile', health: 8, collision: {width: .6, height: .8}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 4, 0, null)
 box('hamster', 0, 6.5, 1.5, 10, 8, 11)
 box('scarlet', 0, 10.8, 3, 11, 1, 2)
 bone('ball', 0, 10, 3)
 drum('sesame', 0, 11, 3, 5, 1)
 drum('sesame', 0, 14, 3, 8, 5)
 drum('sesame', 0, 17, 3, 5, 1)
 bone('head', 0, 7, -4)
 box('hamster', 0, 8, -6.5, 9, 7, 5)
 box('hamstercream', 0, 6.5, -9.3, 4, 3, 1)
 box('catnose', 0, 7.5, -9.9, 1, 1, 1)
 gaze('head', 2.5, 9, -9, {eye: 'bead', lid: 'hamster', w: 1, h: 2})
 for (const s of sides) box('hamsterear', s * 3, 12, -5.5, 2, 2, 1)
 for (const s of sides) {
  bone('cheek_' + side(s), s * 3.5, 6.5, -7, 'head')
  box('hamstercream', s * 4.5, 6.5, -7, 3, 4, 4)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 5]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 3, z)
  box('hamsterpaw', s * 3, 1.5, z, 2, 3, 2)
 }
}

{
 const {bone, box, drum, wall, gaze} = creature('teacup_piglet', {
  story: 'A piglet small enough to sleep in a teacup, and it insists on doing so. It hops the cup across the floor rather than climb out.',
  role: 'Juvenile', health: 8, collision: {width: .7, height: .9}, yaw: .5, pitch: .3
 })
 bone('heart', 0, 0, 0, null)
 drum('cupbase', 0, .5, 0, 9, 1)
 wall('cupside', 0, 1, 0, 5.5, 7, 1, 12)
 box('porcelain', 8, 5, 0, 1, 4, 2)
 for (const y of [3, 7]) box('porcelain', 7.2, y, 0, 2, 1, 2)
 bone('piglet', 0, 6, 0)
 box('piglet', 0, 9.5, 0, 6, 6, 6)
 box('pigsnout', 0, 9, -3.5, 4, 3, 1)
 gaze('piglet', 2, 11.5, -3, {eye: 'bead', lid: 'piglet', w: 1, h: 2})
 box('leafblade', -1, 13, .5, 3, 1, 4, {yaw: 20, roll: 10})
 for (const s of sides) {
  bone('ear_' + side(s), s * 2, 12.5, 0, 'piglet')
  box('pigear', s * 3, 13, 0, 2, 1, 3, {roll: -s * 25})
  bone('hand_' + side(s), s * 2, 9.5, -3, 'piglet')
  box('trotter', s * 2, 9, -6.3, 2, 2, 2)
 }
 bone('tail', 0, 10, 3, 'piglet')
 box('piglet', 0, 11, 3.5, 1, 2, 1)
}

{
 const {bone, box, gaze} = creature('fan_pekingese', {
  story: 'A pekingese who carries a red folding fan where its tail should be. It opens the fan with a snap whenever a guest admires it, and sometimes when nobody does.',
  role: 'Creature', health: 16, collision: {width: .8, height: 1.2}, yaw: .6, pitch: .24
 })
 bone('heart', 0, 6, 1, null)
 box('peke', 0, 8.5, 2, 9, 6, 14)
 box('pekeskirt', 0, 5.5, 2, 10, 2, 14)
 box('pekemane', 0, 10, -4, 12, 9, 5)
 bone('head', 0, 10, -5)
 box('pekehead', 0, 11.5, -8.5, 9, 7, 4)
 box('pekemask', 0, 10.5, -10.8, 4, 2, 1)
 box('nose', 0, 11, -11.5, 2, 1, 1)
 box('scarlet', 0, 15.5, -8, 3, 1, 2)
 gaze('head', 3, 13, -10.5, {eye: 'bead', lid: 'pekehead', w: 1, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.2, 14, -8, 'head')
  box('pekeear', s * 5.5, 11, -8, 2, 7, 4)
 }
 bone('fan', 0, 11, 8)
 ;[-63, -42, -21, 0, 21, 42, 63].forEach((roll, i) => {
  bone('fan_' + i, 0, 11, 8, 'fan')
  box('fanleaf', 0, 16, 8 + i * .3, 4, 10, 1, {roll, pivot: [0, 11, 8 + i * .3]})
 })
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5.5, z)
  box('pekeleg', s * 3, 2.5, z, 3, 5, 3)
 }
}

// Third wave: three more dogs and the guests who came for the harvest festival.
{
 const {bone, box, drum, gaze} = creature('mooncake_corgi', {
  story: 'A corgi who delivers mooncakes during the harvest festival. The gift box on its back is tied with gold ribbon, and one cake always rides on top as a sample.',
  role: 'Creature', health: 16, collision: {width: .8, height: 1.1}, yaw: .6, pitch: .24
 })
 bone('heart', 0, 6, 1, null)
 box('corgi', 0, 8, 1.5, 9, 6, 16)
 box('corgicream', 0, 7.5, -6.8, 7, 5, 1)
 for (const s of sides) box('jade', s * 4.7, 9, 2, 1, 5, 2)
 bone('parcel', 0, 11, 2)
 box('giftbox', 0, 13, 2, 7, 4, 7)
 drum('mooncake', 0, 16, 2, 5, 2)
 bone('head', 0, 10, -6)
 box('corgihead', 0, 13, -9.5, 8, 7, 6)
 box('corgicream', 0, 11, -14, 4, 3, 3)
 box('nose', 0, 12.5, -15.8, 2, 1, 1)
 gaze('head', 2.5, 14, -12.5, {eye: 'bead', lid: 'corgihead', w: 1, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.8, 16, -9.5, 'head')
  box('corgiear', s * 3, 18.5, -9.5, 3, 5, 2, {roll: -s * 12, pivot: [s * 2.8, 16, -9.5]})
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 6, z)
  box('corgileg', s * 2.8, 2.5, z, 3, 5, 3)
 }
 bone('tail', 0, 10, 9.5)
 box('corgi', 0, 10.5, 10.5, 3, 2, 2)
}

{
 const {bone, box, drum, wall, gaze} = creature('noodle_dachshund', {
  story: 'A dachshund long enough to carry a full bowl of noodles on its back without tipping it. The chopsticks stay in the bowl in case anyone is hungry on the way.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1}, yaw: .72, pitch: .24
 })
 bone('heart', 0, 6, 1, null)
 box('dachs', 0, 8, 2, 7, 5, 20)
 box('dachscream', 0, 7, -8.3, 5, 3, 1)
 bone('bowl', 0, 10.5, 2)
 drum('cupbase', 0, 11, 2, 5, 1)
 wall('cupside', 0, 10.5, 2, 3.4, 3, 1, 30)
 drum('noodles', 0, 13, 2, 7, 1)
 box('chopstick', 1.2, 16, 2.6, 1, 7, 1, {pitch: 14, roll: -12})
 box('chopstick', 2.2, 16, 2.2, 1, 7, 1, {pitch: 10, roll: -20})
 bone('head', 0, 10, -7)
 box('dachshead', 0, 11.5, -10, 6, 5, 5)
 box('dachs', 0, 10.5, -14, 4, 3, 4)
 box('nose', 0, 11.5, -16.3, 2, 1, 1)
 gaze('head', 2, 12.5, -12.5, {eye: 'bead', lid: 'dachshead', w: 1, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 13, -9.5, 'head')
  box('dachsear', s * 3.5, 10.5, -9.5, 1, 5, 3)
 }
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 2.2, 6, z)
  box('dachsleg', s * 2.2, 3, z, 2, 6, 2)
 }
 bone('tail', 0, 9.5, 11.5)
 box('dachs', 0, 11, 13.2, 1, 1, 4, {pitch: 30, pivot: [0, 9.5, 11.5]})
}

{
 const {bone, box, gaze} = creature('lion_dance_pup', {
  story: 'A puppy who found the lion dance head after the new year parade and never gave it back. It shakes the mane, snaps the jaw and expects applause.',
  role: 'Juvenile', health: 12, collision: {width: .8, height: 1.4}, yaw: .55, pitch: .22
 })
 bone('heart', 0, 7, 1, null)
 box('pupfur', 0, 9, 2, 8, 6, 12)
 bone('cloth', 0, 12, -2)
 box('lioncloth', 0, 12.5, 4, 10, 1, 14)
 for (const s of sides) {
  box('lioncloth', s * 5, 10, 4, 1, 4, 14)
  box('lionfringe', s * 5, 7, 4, 0, 2, 14)
 }
 bone('head', 0, 12, -4)
 box('lionmask', 0, 16, -8, 10, 9, 8)
 for (const s of sides) box('lionfur', s * 5.5, 15.5, -7, 1, 8, 6)
 box('gold', 0, 21, -8, 6, 1, 6)
 box('lionhorn', 0, 22.5, -9, 2, 2, 2)
 gaze('head', 2.5, 17, -12, {eye: 'ember', lid: 'lionmask', w: 3, h: 3})
 bone('jaw', 0, 12, -6, 'head')
 box('lionjaw', 0, 11, -9.5, 8, 2, 6)
 box('tongue', 0, 12.3, -9.5, 4, 1, 3)
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 7, z)
  box('pupleg', s * 2.5, 3.5, z, 3, 7, 3)
 }
 bone('tail', 0, 11, 8)
 box('lionfur', 0, 12.5, 9.5, 3, 3, 3, {pitch: -20})
}

{
 const {bone, box, drum, gaze} = creature('ladle_red_panda', {
  story: 'A red panda who keeps the soup ladle strapped to its back like a sword. When anyone comes too close to the pot it rears up on its hind legs to look twice as big.',
  role: 'Creature', health: 16, collision: {width: .8, height: 1.2}, yaw: .62, pitch: .24
 })
 bone('heart', 0, 8, 1, null)
 box('redpanda', 0, 10.5, 1.5, 8, 6, 14)
 box('jade', 0, 10.5, 1, 9, 7, 2)
 bone('ladle', 0, 14, 2)
 box('chopstick', -1.5, 14.5, -1, 1, 1, 13, {pitch: -10})
 drum('ladlebowl', -1.5, 15, 7.5, 6, 2)
 bone('head', 0, 12, -5)
 box('redpandahead', 0, 13.5, -8.5, 9, 7, 6)
 box('redpandamuzzle', 0, 12, -12.5, 4, 3, 2)
 box('nose', 0, 13, -13.8, 2, 1, 1)
 gaze('head', 2.5, 14.5, -11.5, {eye: 'bead', lid: 'redpandahead', w: 1, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.5, 17, -8.5, 'head')
  box('redpandaear', s * 3.8, 18, -8.5, 3, 3, 1, {roll: -s * 10})
 }
 for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 8, z)
  box('redpandaleg', s * 2.8, 4, z, 3, 8, 3)
 }
 let z = 8.5, y = 11
 ;[10, -5, -25].forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, d = 5
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('ringtail', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, 4, 4, d, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
}

{
 const {bone, box, gaze} = creature('spoon_pangolin', {
  story: 'A pangolin whose scales are porcelain soup spoons. It rolls into a ball when startled, and the spoons rattle like a drawer full of cutlery.',
  role: 'Creature', health: 18, collision: {width: .8, height: .9}, yaw: .7, pitch: .26
 })
 bone('heart', 0, 7, 1, null)
 box('pangolinskin', 0, 8, 1, 7, 5, 14)
 ;[[-4.5, 10.5, 8], [-1.5, 11.2, 9], [1.5, 11.5, 10], [4.5, 11.2, 9], [7.5, 10.5, 8]].forEach(([z, y, w], i) => {
  bone('scale_' + i, 0, 10, z)
  box('spoonscale', 0, y, z + .5, w, 2, 4, {pitch: -12})
 })
 let z = 8, y = 9
 ;[[15, 6], [25, 5], [35, 4]].forEach(([pitch, w], i) => {
  const a = pitch * Math.PI / 180, d = 4
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('spoonscale', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, 3, d + 1, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
 bone('head', 0, 8.5, -6)
 box('pangolinskin', 0, 8.5, -8.5, 5, 4, 5)
 box('pangolinskin', 0, 7.5, -12, 3, 2, 3)
 box('nose', 0, 7.5, -13.8, 1, 1, 1)
 box('spoonscale', 0, 11, -8, 5, 1, 4)
 gaze('head', 1.5, 9.5, -11, {eye: 'bead', lid: 'pangolinskin', w: 1, h: 1})
 for (const s of sides) for (const [name, zz] of [['front', -3], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 7, zz)
  box('pangolinleg', s * 3, 3.5, zz, 2, 7, 3)
 }
}

{
 const {bone, box, gaze} = creature('abacus_tanuki', {
  story: 'A tanuki who keeps the teahouse accounts on an abacus strapped to its back. The beads click by themselves whenever someone forgets to pay.',
  role: 'Creature', health: 18, collision: {width: .8, height: 1.2}, yaw: .58, pitch: .24
 })
 bone('heart', 0, 8, 1, null)
 box('tanuki', 0, 10.5, 1.5, 9, 7, 14)
 box('tanukimuzzle', 0, 9.5, -5.8, 6, 4, 1)
 bone('abacus', 0, 14, 2)
 for (const y of [14.5, 18.5]) box('packframe', 0, y, 2, 11, 1, 2)
 for (const s of sides) box('packframe', s * 5, 16.5, 2, 1, 3, 2)
 ;[[15.5, 'lacquer', [-3, -2, 1, 3]], [17.5, 'jade', [-3, 0, 1, 2]]].forEach(([y, paint, xs], r) => {
  bone('beads_' + r, 0, y, 2, 'abacus')
  for (const x of xs) box(paint, x, y, 2, 1, 1, 2)
 })
 bone('head', 0, 13, -5)
 box('tanukihead', 0, 14, -8.5, 9, 7, 6)
 box('tanukimuzzle', 0, 12.5, -12.5, 4, 3, 2)
 box('nose', 0, 13.5, -13.8, 2, 1, 1)
 gaze('head', 2.5, 15, -11.5, {eye: 'ember', lid: 'tanukihead', w: 1, h: 2})
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.5, 17.5, -8, 'head')
  box('tanukiear', s * 3.5, 18.5, -8, 2, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6.5]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 8, z)
  box('tanukileg', s * 2.8, 4, z, 3, 8, 3)
 }
 bone('tail', 0, 12, 8.5)
 box('tanukitail', 0, 11, 11.5, 4, 4, 6, {pitch: 15})
}

{
 const {bone, box, sideGaze} = creature('herb_goat', {
  story: 'A goat who brings fresh herbs down from the terraces in two baskets. It carries one bunch of scallions in its mouth and does not share it.',
  role: 'Creature', health: 20, collision: {width: .9, height: 1.6}, yaw: .66, pitch: .22
 })
 bone('heart', 0, 11, 1, null)
 box('goat', 0, 14, 1.5, 8, 7, 14)
 for (const s of sides) {
  box('weave', s * 5, 13.5, 2, 2, 5, 6)
  box('tealeafpile', s * 5, 16.5, 2, 2, 1, 5)
 }
 bone('neck', 0, 16, -5)
 box('goat', 0, 18, -6.5, 5, 6, 4, {pitch: -15})
 bone('bell', 0, 16.5, -8.5, 'neck')
 box('gold', 0, 15.5, -8.8, 2, 2, 2)
 bone('head', 0, 20.5, -7, 'neck')
 box('goathead', 0, 22, -9.5, 5, 5, 6)
 box('goatmuzzle', 0, 21, -13.5, 4, 3, 2)
 box('goatbeard', 0, 18.5, -12.5, 2, 3, 1)
 sideGaze('head', 2.5, 22.5, -10, {eye: 'bead', lid: 'goathead', h: 2, d: 2})
 for (const s of sides) {
  box('goatear', s * 3.5, 22.5, -7.5, 3, 1, 2, {roll: s * 15})
  bone('horn_' + side(s), s * 1.5, 24.5, -8, 'head')
  box('horn', s * 1.5, 25.8, -7.3, 1, 3, 1, {pitch: -30, pivot: [s * 1.5, 24.5, -8]})
  box('horn', s * 1.5, 26.8, -5.6, 1, 1, 2, {pitch: -50, pivot: [s * 1.5, 26.5, -6.5]})
 }
 bone('herbs', 0, 20, -14.5, 'head')
 box('scallion', 0, 20, -14.8, 7, 1, 1)
 for (const s of sides) box('tealeafpile', s * 4, 20.5, -14.8, 2, 2, 2)
 for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6.5]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 11, z)
  box('goatleg', s * 2.5, 6.5, z, 2, 9, 2)
  box('hoof', s * 2.5, 1, z, 3, 2, 3)
 }
 bone('tail', 0, 17, 8.5)
 box('goat', 0, 18, 9, 2, 2, 1, {pitch: -30})
}

{
 const {bone, box, sideGaze} = creature('dawn_rooster', {
  story: 'A rooster who wakes the kitchen before the first bun goes into the steamer. It crows from the roof ridge and then struts the tables looking for crumbs.',
  role: 'Creature', health: 10, collision: {width: .6, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 7, 1, null)
 box('rooster', 0, 11, 1, 7, 7, 10)
 box('roosterchest', 0, 10.5, -4.3, 5, 5, 1)
 bone('head', 0, 14, -3)
 box('roosterhead', 0, 15.5, -3.5, 4, 3, 4)
 box('roosterhead', 0, 18.5, -4, 4, 4, 4)
 box('roosterbeak', 0, 18, -6.5, 2, 1, 1)
 box('comb', 0, 21.5, -4, 1, 2, 4)
 box('comb', 0, 16.5, -6.4, 1, 2, 1)
 sideGaze('head', 2, 19, -4.5, {eye: 'bead', lid: 'roosterhead', h: 1, d: 1})
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.5, 13, -2)
  box('roosterwing', s * 4, 11, 1.5, 1, 5, 8, {pitch: 8})
 }
 bone('tail', 0, 13, 5.5)
 ;[[-1, -20, 8], [0, -38, 9], [1, -56, 8]].forEach(([x, pitch, d]) => {
  box('roostertail', x, 13 + Math.sin(-pitch * Math.PI / 180) * d / 2, 5.5 + Math.cos(pitch * Math.PI / 180) * d / 2, 1, 2, d, {pitch, pivot: [x, 13, 5.5]})
 })
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 7.5, 1)
  box('roosterleg', s * 2, 4.5, 1, 1, 6, 1)
  box('roosterleg', s * 2, .5, 0, 3, 1, 4)
 }
}

{
 const {bone, box, sideGaze} = creature('paddy_buffalo', {
  story: 'A water buffalo who brings the rice harvest up from the paddies in two tied sheaves. It is slow, patient and certain that the teahouse door is wide enough.',
  role: 'Creature', health: 60, collision: {width: 1.4, height: 2}, yaw: .64, pitch: .2
 })
 bone('heart', 0, 14, 1, null)
 box('buffalo', 0, 19, 1, 12, 11, 22)
 box('buffalo', 0, 21.5, -7, 13, 10, 7)
 bone('load', 0, 24.5, 2)
 box('blanket', 0, 25, 2, 13, 1, 10)
 for (const s of sides) box('ricesheaf', s * 3.5, 28, 2, 5, 5, 9, {roll: -s * 10})
 bone('head', 0, 22, -10.5)
 box('buffalohead', 0, 21, -15, 8, 8, 8)
 box('buffalonose', 0, 19, -20, 6, 4, 2)
 sideGaze('head', 4, 22.5, -16, {eye: 'bead', lid: 'buffalohead', h: 2, d: 2})
 for (const s of sides) {
  bone('horn_' + side(s), s * 4, 24, -14, 'head')
  box('horn', s * 7, 25, -14, 6, 2, 2, {roll: s * 10})
  box('horn', s * 10.5, 27.5, -13.5, 2, 4, 2, {roll: -s * 20})
  box('buffalo', s * 5, 22, -12, 2, 1, 2)
 }
 for (const s of sides) for (const [name, z] of [['front', -6.5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 14, z)
  box('buffaloleg', s * 4, 8, z, 4, 12, 4)
  box('hoof', s * 4, 1, z, 5, 2, 5)
 }
 bone('tail', 0, 22, 12)
 box('buffalo', 0, 17.5, 12.5, 1, 9, 1, {pitch: -5})
 box('hoof', 0, 12.5, 12.9, 2, 2, 2)
}

{
 const {bone, box, sideGaze} = creature('kite_swallow', {
  story: 'A swallow who learned to fly from the paper kites over the courtyard. It hovers on the wind with a red ribbon trailing from its tail.',
  role: 'Creature', health: 8, collision: {width: .8, height: .9}, yaw: .5, pitch: .34, floats: true
 })
 bone('heart', 0, 12, 0, null)
 box('swallowback', 0, 12, 1, 4, 3, 8)
 bone('head', 0, 13, -3)
 box('swallowhead', 0, 13.5, -4.5, 4, 3, 3)
 box('roosterbeak', 0, 13, -6.5, 1, 1, 1)
 sideGaze('head', 2, 14, -4.5, {eye: 'bead', lid: 'swallowhead', h: 1, d: 1})
 for (const s of sides) {
  bone('wing_' + side(s), s * 2, 12.5, -1)
  box('kitewing', s * 7, 12.5, 0, 10, 1, 6, {yaw: s * 12, pivot: [s * 2, 12.5, -1]})
 }
 bone('tail', 0, 12, 5)
 for (const s of sides) box('swallowtail', s * 1.3, 12, 8.5, 1, 1, 7, {yaw: -s * 14, pivot: [0, 12, 5]})
 bone('streamer', 0, 12, 9, 'tail')
 box('tailribbon', 0, 12, 14, 2, 0, 10)
}

// Teahouse machines: kitchen stoves that run themselves in the mold of the foundry's flying stove.
// Each has one charcoal window for a face, cast iron with brass rivets and red lacquer, and one part that spins or pumps.
function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
 }
}
function steam(bone, box, x, y, z, parent = 'heart', size = 4, flat = false) {
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, x, y, z, parent)
  box('steam', x, y, z, size - i, flat ? 1 : size - i, size - i)
 }
}

{
 const {bone, box} = creature('kettle_copter', {
  story: 'A cast-iron kettle that learned to fly from the bamboo dragonfly toys sold at the gate. It brings hot water to any table that waves, and its charcoal window glows brighter when the water is close to the boil.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 20, 0, null)
 box('arare', 0, 20, 0, 14, 12, 14)
 box('firebox', 0, 20, -8, 15, 13, 3)
 box('jadeplate', 0, 20, 7.8, 10, 8, 2)
 box('iron', 0, 26.5, 0, 11, 1, 11)
 box('arare', 0, 28, 0, 8, 2, 8)
 box('brassplate', 0, 30, 0, 4, 2, 4)
 box('rod', 0, 32.5, 0, 2, 3, 2)
 box('iron', 0, 13, 0, 10, 2, 10)
 box('enamel', 0, 11, 0, 6, 2, 6)
 for (const s of sides) {
  box('enamel', s * 9.5, 20, 2, 5, 8, 8)
  box('iron', s * 12.5, 20, 2, 1, 5, 5)
  box('ivory', s * 9.5, 24.5, 2, 3, 1, 6)
 }
 box('arare', 8.5, 22.5, -4.5, 3, 3, 3)
 box('iron', 10.5, 24.5, -4.5, 2, 3, 2, {roll: -30})
 bone('rotor', 0, 34, 0)
 box('brassplate', 0, 35, 0, 4, 2, 4)
 for (const s of sides) {
  box('enamel', s * 5.5, 35, 0, 7, 1, 4)
  box('vane', s * 16, 35, 0, 14, 1, 4, {pitch: s * 8})
 }
 steam(bone, box, 11.5, 27, -4.5)
}

{
 const {bone, box, drum} = creature('steamer_drone', {
  story: 'Two bamboo rotors and a charcoal stove between them. It flies steamer baskets from the kitchen to the far tables and lowers them on a cord so the buns never cool on the way.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24
 })
 bone('heart', 0, 23, 0, null)
 box('arare', 0, 23, 1, 13, 11, 24)
 box('firebox', 0, 23, -12, 14, 13, 3)
 box('enamel', 0, 29.5, 1, 11, 2, 20)
 box('jadeplate', 0, 17, 1, 14, 2, 20)
 box('grille', 0, 23, 13.5, 11, 9, 2)
 for (const s of sides) {
  box('enamel', s * 7, 23, 3, 1, 7, 12)
  box('brassplate', s * 7.4, 23, -7.5, 2, 5, 4)
 }
 box('rod', 0, 31.25, -7, 3, 3, 3)
 box('rod', 0, 33.25, 9, 3, 6, 3)
 for (const [name, y, z, reach] of [['rotor_front', 34, -7, 0], ['rotor_rear', 37.5, 9, 1]]) {
  bone(name, 0, y, z)
  box('iron', 0, y, z, 7, 2, 7)
  box('brassplate', 0, y + 2, z, 4, 2, 4)
  for (const s of sides) {
   box('enamel', s * (5.5 + reach), y + .5, z, 5 + 2 * reach, 1, 4)
   box('vane', s * (11 + 3.5 * reach), y + .5, z, 6 + 3 * reach, 1, 4)
  }
 }
 bone('winch', 0, 17.5, 1)
 for (const s of sides) box('rod', s * 3.5, 15, 1, 1, 5, 1)
 bone('cargo', 0, 12.5, 1)
 drum('steamer', 0, 9, 1, 12, 6)
 box('enamel', 0, 6.5, 1, 9, 1, 9)
 bone('lid', 0, 12, 1, 'cargo')
 drum('weave', 0, 12.5, 1, 11, 1)
 box('brassplate', 0, 13.5, 1, 3, 1, 3)
 steam(bone, box, 0, 16, 1, 'cargo')
}

{
 const {bone, box} = creature('roaster_cart', {
  story: 'A tea roaster on four wheels. It turns fresh leaves in its bamboo drum over a charcoal fire and leaves a smell of toasted oolong wherever it rolls.',
  role: 'Creature', health: 34, collision: {width: 1.1, height: 1.6}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7, 3, 12, 4, 22)
 box('enamel', 0, 14, -3, 11, 10, 9)
 box('firebox', 0, 14, -8, 11, 9, 2)
 box('arare', 0, 19.5, -3, 12, 1, 10)
 box('jadeplate', 0, 7, -9.5, 8, 4, 3)
 box('iron', 3, 22, -2, 3, 4, 3)
 box('brassplate', 3, 24.5, -2, 4, 1, 4)
 for (const s of sides) box('iron', s * 7.5, 13, 9, 1, 8, 2)
 bone('drum', 0, 17, 9)
 for (let i = 0; i < 4; i++) box('roaster', 0, 17, 9, 14, 6, 14, {pitch: i * 45})
 box('iron', 0, 17, 9, 14, 2, 2)
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 9]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  box('iron', s * 7.5, 4.5, z, 3, 9, 3)
  box('iron', s * 7.5, 4.5, z, 3, 3, 9)
  box('iron', s * 7.5, 4.5, z, 3, 6, 6, {pitch: 45})
  box('brassplate', s * 9.2, 4.5, z, 1, 3, 3)
 }
 steam(bone, box, 3, 26.5, -2)
}

{
 const {bone, box} = creature('fan_sampan', {
  story: 'A river sampan that left the water for the courtyard. The stove in its cabin heats a cushion of steam under the hull, and the bamboo fan at the stern pushes it between the tables.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 8, 0, null)
 box('iron', 0, 5, 0, 13, 2, 19)
 box('plank', 0, 8, 0, 15, 4, 21)
 box('enamel', 0, 8, -11, 13, 4, 1)
 box('arare', 0, 14.5, -3, 10, 9, 9)
 box('firebox', 0, 14.5, -8, 10, 9, 2)
 box('rooftile', 0, 19.5, -3, 12, 1, 11)
 for (const s of sides) box('vane', s * 7.8, 8, 0, 1, 2, 19)
 box('rod', 0, 11, 7, 3, 2, 6)
 box('rod', 0, 13.5, 9.5, 3, 7, 2)
 ring(box, 'enamel', 0, 18, 12, 7, 6, 2, 3)
 bone('fan', 0, 18, 12)
 box('brassplate', 0, 18, 12, 3, 3, 2)
 box('vane', 0, 18, 12, 11, 2, 1)
 box('vane', 0, 18, 12, 2, 11, 1)
 bone('rudder', 0, 18, 14.5)
 box('enamel', 0, 18, 16, 1, 8, 3)
 box('iron', 0, 18, 14.5, 2, 2, 1)
 steam(bone, box, 0, 3, 2, 'heart', 4, true)
}

{
 const {bone, box} = creature('lantern_strider', {
  story: 'A lantern stove on two bamboo stilts. It walks the courtyard at dusk with a pinwheel turning on its roof, and late guests follow its glow down to the night market.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.8}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('iron', 0, 22, 0, 11, 3, 10)
 box('enamel', 0, 29, 0, 13, 11, 12)
 box('firebox', 0, 29, -6.5, 11, 10, 2)
 box('grille', 0, 29, 6.2, 7, 8, 1)
 for (const s of sides) box('jadeplate', s * 7, 29, 0, 1, 7, 7)
 box('rooftile', 0, 35.5, 0, 17, 2, 16)
 box('arare', 0, 37.5, 0, 9, 2, 9)
 box('brassplate', 0, 39.5, 0, 3, 2, 3)
 box('rod', 0, 44.5, 0, 1, 8, 1)
 box('iron', 8, 31, 4, 2, 2, 2)
 box('rod', 9.5, 33, 4, 2, 10, 2)
 bone('pinwheel', 0, 49, -1.5)
 box('brassplate', 0, 49, -1.5, 2, 2, 2)
 for (const s of sides) {
  box('vane', 0, 49 + s * 4.5, -1.5, 3, 7, 1)
  box('enamel', s * 4.5, 49, -1.5, 7, 3, 1)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 4.5, 21, 0)
  box('iron', s * 4.5, 16.5, 0, 4, 7, 4)
  box('enamel', s * 4.5, 13.5, 0, 5, 2, 5)
  bone('shin_' + side(s), s * 4.5, 13, 0, 'leg_' + side(s))
  box('rod', s * 4.5, 7.5, 0, 3, 11, 3)
  box('iron', s * 4.5, 1.5, -1, 5, 3, 7)
  box('brassplate', s * 4.5, 1, -5, 5, 2, 1)
 }
 steam(bone, box, 9.5, 39.5, 4)
}

{
 const {bone, box, drum} = creature('cooker_hopper', {
  story: 'A rice cooker that sits on its own little stove and gets about on one bamboo spring. The lid rattles and lets off a puff of steam every time it lands.',
  role: 'Creature', health: 24, collision: {width: 1, height: 1.9}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 21, 0, null)
 box('arare', 0, 20, 0, 13, 10, 12)
 box('firebox', 0, 20, -6.5, 11, 9, 2)
 for (const s of sides) box('brassplate', s * 7, 20, 0, 1, 6, 6)
 box('enamel', 0, 25.5, 0, 14, 1, 13)
 drum('enamel', 0, 29.5, 0, 12, 7)
 box('brassplate', 0, 29.5, -6.2, 4, 3, 1)
 box('iron', 0, 14.5, 0, 9, 1, 9)
 bone('lid', 0, 33, 0)
 drum('iron', 0, 34, 0, 13, 2)
 box('arare', 0, 35.5, 0, 6, 1, 6)
 box('brassplate', 0, 36.5, 0, 3, 1, 3)
 steam(bone, box, 2.5, 38, 2.5, 'lid')
 bone('foot', 0, 13.5, 0)
 box('rod', 0, 8.5, 0, 3, 9, 3)
 for (let k = 0; k < 3; k++) box('brassplate', 0, 6 + k * 3, 0, 6, 1, 6)
 box('enamel', 0, 2.5, 0, 6, 1, 6)
 box('iron', 0, 1, 0, 10, 2, 10)
}

addKarts(products)
addBlocks(products)
