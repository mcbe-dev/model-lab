// Writes the collection README and one README per chest. Every image in previews/ appears in its page.
//   node docs.mjs            every page
//   node docs.mjs <ids>      single chests only
import fs from 'node:fs'
import {products} from './models.mjs'
import {vertices, bounds} from './rig.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'

process.chdir(import.meta.dirname)
const picked = process.argv.slice(2)
for (const id of picked) if (!products.some(p => p.id === id)) throw Error('Unknown chest ' + id)
const chosen = products.filter(p => !picked.length || picked.includes(p.id))
const list = rows => rows.join('\n')
const table = (heads, ...rows) => list(['| ' + heads.join(' | ') + ' |', '|' + heads.map(() => ':---:').join('|') + '|', ...rows.map(row => '| ' + row.join(' | ') + ' |')])
const titled = name => name.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
const original = p => p.theme === 'treasure_trove'
const summon = p => '/summon modelling:' + p.id + ' ~ ~ ~'
const give = p => '/give @s modelling:' + p.key.id
const size = bones => { const {low, high} = bounds(vertices(bones)); return high.map((v, i) => Math.round(v - low[i])).join(' × ') }
const cubes = bones => bones.flatMap(b => b.cubes).length
const code = lines => '```text\n' + list(lines) + '\n```'
const atlasSize = (folder, id) => {
 const {texture_width: w, texture_height: h} = JSON.parse(fs.readFileSync(folder + '/RP/models/entity/' + id + '.geo.json'))['minecraft:geometry'][0].description
 return w + ' × ' + h
}

const play = 'Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.'
const sequence = 'Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.'
const reward = 'The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.'
const status = 'The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.'

const own = products.filter(original).length
if (!picked.length) fs.writeFileSync('README.md', [
 '# Treasure Trove',
 '![The reward chests of Treasure Trove in a gold vault](previews/treasure_trove.png)',
 `Treasure Trove holds ${products.length} animated reward chests. ${products.length - own} of them borrow the colors and motifs of another collection and ${own} are designs of their own. Each chest has its own key, which is both an inventory icon and a 3D model in the hand.`,
 '[Download Treasure Trove](treasure_trove.mcaddon) · [Art and animation guide](GUIDE.md) · [All collections](../README.md)',
 '## Reels',
 'Each reel plays every clip of a chest in order: idle, unlock, open, opened, close and hit.',
 collectionTable(products),
 '## Chests, loot and toppers',
 list([
  '| Chest | Story | Style | Loot | Topper | Key |', '| --- | --- | --- | --- | --- | :---: |',
  ...products.map(p => `| [${p.title}](${p.id}/) | ${p.story} | ${original(p) ? 'Treasure Trove' : `[${titled(p.theme)}](../${p.theme}/)`} | ${p.loot} | ${p.top} | ![${p.key.name}](${p.id}/previews/${p.key.id}-icon.png) |`)
 ]),
 'The [scene](scene.mjs) on the cover uses the exported models. Its walls, floor and coin piles are preview scenery and are not part of the add-on.',
 '## Open a chest',
 play,
 code([...products.map(summon), ...products.map(give)]),
 sequence,
 reward,
 '## Source and checks',
 'Run these commands from this folder with Node.js 24. The build replaces the generated projects, packs, previews and pages, so save manual edits elsewhere first.',
 '```sh\nnpm ci --prefix ..\nnpm run build\nnpm test\n```',
 'Each chest is one module in [chests](chests/), and the [guide](GUIDE.md) explains how to write one. [Kit](kit.mjs) builds the boxes and bones, [paint](paint.mjs) draws the textures, [motion](motion.mjs) times the clips, [effects](fx.mjs) fire stock particles and [items](items.mjs) draws the keys. The [review](review.mjs) looks for parts that cut through each other and for poses that jump. The [checks](check.mjs) compare every export with its source, its archive and its editor project.',
 status
].join('\n\n') + '\n')

for (const p of chosen) {
 const {id, title, story, theme, loot, top, collision, bones, key} = p
 const image = (name, alt, stem = id) => '![' + alt + '](previews/' + stem + '-' + name + '.png)'
 const view = name => image(name, title + ' ' + name)
 const link = (label, file) => '[' + label + '](' + file + ')'
 const page = [
  '# ' + title,
  story + ' ' + (original(p) ? 'This is an original Treasure Trove design.' : `Its colors and motifs come from [${titled(theme)}](../../${theme}/).`),
  table(['Shut', 'Open'], [view('3d'), image('reward', title + ' open')]),
  [link('Standalone add-on', id + '.mcaddon'), link('Blockbench project', id + '.bbmodel'), link('Key project', key.id + '.bbmodel'), link('Treasure Trove', '../README.md')].join(' · '),
  list(['| Part | Content |', '| --- | --- |', '| Loot | ' + loot + ' |', '| Topper | ' + top + ' |', '| Key | ' + key.name + ' |', `| Rig | ${cubes(bones)} boxes, ${bones.length} bones |`, `| Collision box | ${collision.width} × ${collision.height} blocks |`]),
  '## In the world',
  play,
  code([summon(p), give(p)]),
  sequence,
  'The chest stays where it is placed and does not despawn. ' + reward,
  gallery(id),
  '## ' + key.name,
  key.about,
  table(['Inventory icon · 16 × 16', 'Model'], [image('icon', key.name + ' icon', key.id), image('3d', key.name + ' model', key.id)]),
  table(['First person', 'Third person'], [image('hold-first', key.name + ' in first person', key.id), image('hold-third', key.name + ' in third person', key.id)]),
  `The key opens only the ${title}, and each opening uses up one key. It stacks to 16. The model has ${cubes(key.bones)} boxes and measures ${size(key.bones)} units. An attachable binds its \`grip_root\` bone to the hand and plays one \`hold\` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.`,
  table(['Key texture · ' + atlasSize(id, key.id)], [image('texture', key.name + ' texture', key.id)]),
  [link('Item', `BP/items/${key.id}.json`), link('Icon', `RP/textures/items/${key.id}.png`), link('Attachable', `RP/attachables/${key.id}.json`), link('Geometry', `RP/models/entity/${key.id}.geo.json`), link('Texture', `RP/textures/entity/${key.id}.png`), link('Hold pose', `RP/animations/items/${key.id}.animation.json`)].join(' · '),
  '## Orthographic views',
  table(['Front', 'Back', 'Left'], ['front', 'back', 'left'].map(view), ['**Right**', '**Top**', '**Bottom**'], ['right', 'top', 'bottom'].map(view)),
  '## Texture and icon',
  table(['Box UV texture · ' + atlasSize(id, id), 'Gallery icon · 32 × 32'], [view('texture'), view('icon')]),
  [link('Geometry', `RP/models/entity/${id}.geo.json`), link('Texture', `RP/textures/entity/${id}.png`), link('Clips', `RP/animations/${id}.animation.json`), link('Controller', `RP/animation_controllers/${id}.json`), link('Client entity', `RP/entity/${id}.entity.json`), link('Behavior', `BP/entities/${id}.json`), link('Source module', `../chests/${id}.mjs`)].join(' · '),
  'The icon is a gallery picture. The game shows a spawn egg in two colors.',
  status
 ].join('\n\n') + '\n'
 // A preview without a place on the page would fail the docs check, so name it here first.
 const lost = fs.readdirSync(id + '/previews').filter(f => /\.(png|gif)$/i.test(f) && !page.includes('](previews/' + f + ')'))
 if (lost.length) console.warn(id + ' has previews without a place in its README: ' + lost.join(', '))
 fs.writeFileSync(id + '/README.md', page)
}
console.log('Wrote', chosen.length + (picked.length ? 0 : 1), 'pages')
