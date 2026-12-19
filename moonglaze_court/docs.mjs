import fs from 'node:fs'
import {products} from './models.mjs'
import {items} from './items.mjs'
import {gesture, triggers} from './motion.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Moonglaze Court

![Ten porcelain creatures on a marble terrace beneath the moon](previews/moonglaze_court.png)

${collectionTable(products)}

### Items

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
${list(items.map(({id, title}) => `| [${title}](${id}/) | ![${title}](${id}/previews/${id}-icon.png) | ![${title}](${id}/previews/${id}-icon.png) |`))}

[Download all twenty-six members](moonglaze_court.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The court is a water garden built from white marble and cobalt glaze. On the night the moon fell into the pool, its columns broke and every lotus began to glow. A crocodile now carries the temple on its back. A crane keeps the hours, a koi writes the names of visitors in ribbon, and a dragonfly checks the lanterns.

The oracle wakes in the oldest flower and listens at the pool. A toad, a snail and a young maw keep it company until sunrise. The last gate lion guards the terrace steps, and a hare from the moon grinds fallen moonlight into fresh glaze.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All ten creatures are passive. The floating creatures move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. The attack clips of Ziggurat Maw, Lotus Oracle and Gate Lion are animation studies. They run on command and deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:tassel_crane,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A natural kill takes the same path: a damage sensor catches the fatal hit, cancels it and fires the event, so the vanilla sideways topple and red flash never happen. The creature stops moving and ignores further damage while the full death clip plays to its last frame.

## Building with the blocks

Stack a [Broken Capital](broken_capital/) on two or more [Fluted Shafts](fluted_shaft/) and a [Lotus Plinth](lotus_plinth/) to make a column. Run [Lotus Frieze](lotus_frieze/) along a terrace rim. Float [Moon Lotus](moon_lotus/) over the pool and mark the path with [Lotus Lanterns](lotus_lantern/). The paving and water in the concept scene are preview scenery.

Pave the terraces with [Moon Paving](moon_paving/) and face floors and walls with [Glazed Tile](glazed_tile/). Both full blocks repeat without a seam. Roof a pavilion with [Glazed Roof Tiles](glazed_roof_tiles/), a half-height slab whose white eave caps face north. Divide the court with [Lattice Screens](lattice_screen/), which turn to face the player when placed, and set a [Moon Basin](moon_basin/) beside the oracle's steps.

## Items

Five plain items come from the garden. [Glaze Shard](glaze_shard/) and [Moon Pearl](moon_pearl/) are materials. [Lotus Mooncake](lotus_mooncake/) is food and [Moon Tea](moon_tea/) is a drink that can be taken at any time. The [Glaze Brush](glaze_brush/) is a held tool. They use vanilla item components only.

## Source and checks

Run \`npm ci\` at the repository root. Run \`npm run build\` and \`npm test\` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run \`node check-textures.mjs\`, \`node _motion/reels.mjs --check\` and \`node check-docs.mjs\` from the repository root.

The tests compare every export with its archive, check UV islands and emission, and sample each clip at 20 fps for ground contact and visible bounds. They also check that moving parts stay clear of each other and that the lights go out on death. Live gameplay, material brightness and collision behavior remain unverified.
`)

for (const p of products) {
 const {id, title, story, role, mob, bones, health, light, solid} = p
 const image = key => '![' + title + ' ' + key + '](previews/' + id + '-' + key + '.png)'
 const row = (...keys) => '| ' + keys.map(image).join(' | ') + ' |'
 const cubes = bones.flatMap(b => b.cubes).length
 const commands = mob ? triggers(id) : []
 const usage = mob
  ? `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. This ${role.toLowerCase()} rig has ${bones.length} bones and ${cubes} cubes. The entity has ${health} health. It plays \`${gesture(id)}\` every twelve seconds at rest.`
  : `Enable both packs and run \`/give @s modelling:${id}\`. The model has ${cubes} ${cubes === 1 ? 'cube' : 'cubes'}. The block ${light ? 'emits light level ' + light : 'emits no light'} and has ${solid ? 'a solid collision box' : 'no collision'}.`
 const links = mob
  ? [['Geometry', 'RP/models/entity/' + id + '.geo.json'], ['Animation', 'RP/animations/' + id + '.animation.json'], ['Emissive texture', 'RP/textures/entity/' + id + '.png'], ['Behavior', 'BP/entities/' + id + '.json']]
  : [['Geometry', 'RP/models/blocks/' + id + '.geo.json'], ['Texture', 'RP/textures/blocks/' + id + '.png'], ['Behavior', 'BP/blocks/' + id + '.json']]
 const sections = [
  '# ' + title,
  story,
  image('3d'),
  `[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Moonglaze Court](../)`,
  usage,
  ...commands.length ? [
   '## Commanded clips',
   'These clips run from entity events and deal no damage.',
   '```text\n' + list(commands.map(key => `/event entity @e[type=modelling:${id},c=1] modelling:${key}`)) + '\n```'
  ] : [],
  ...mob ? [gallery(id)] : [],
  '## Orthographic views',
  list(['| Front | Back | Left |', '| --- | --- | --- |', row('front', 'back', 'left'), '| Right | Top | Bottom |', row('right', 'top', 'bottom')]),
  '## Artwork',
  list(['| Editor texture | [32 px icon](' + id + '.png) |', '| --- | --- |', row('texture', 'icon')]),
  links.map(([label, file]) => `[${label}](${file})`).join(' · '),
  'The icon is a separate gallery asset. ' + (mob ? 'The game uses a two-color spawn egg. ' : '') + 'The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.'
 ]
 fs.writeFileSync(id + '/README.md', sections.join('\n\n') + '\n')
}

for (const {id, title, story, use, components} of items) {
 const food = components['minecraft:food']
 fs.writeFileSync(id + '/README.md', [
  '# ' + title,
  story,
  `![${title} icon](previews/${id}-icon.png)`,
  `[Standalone add-on](${id}.mcaddon) · [Moonglaze Court](../)`,
  `Enable both packs and run \`/give @s modelling:${id}\`. ${use}`,
  'The 16 px icon is drawn in the collection palette and shown enlarged 16 times with no smoothing. ' + (food ? 'Consuming it uses the vanilla `minecraft:food`, `minecraft:use_animation` and `minecraft:use_modifiers` components.' : 'The item uses vanilla item components only.'),
  `[Icon](RP/textures/items/${id}.png) · [Behavior](BP/items/${id}.json) · [Item atlas](RP/textures/item_texture.json)`,
  'The [collection tests](../check.mjs) cover the exports. Live Bedrock testing is pending.'
 ].join('\n\n') + '\n')
}
