import fs from 'node:fs'
import {products} from './models.mjs'
import {gesture, triggers} from './motion.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'
import {items} from './items.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Aurora Caravan

![Ten polar travellers on a glacier beneath the aurora](previews/aurora_caravan.png)

${collectionTable(products)}

[Download all twenty-three members and five items](aurora_caravan.mcaddon), read the [art guide](GUIDE.md) or go back to [all collections](../README.md).

The caravan crosses the glacier once a year and follows the green light in the ice. Its camp rides on the back of an old mammoth, with the tent up and the lanterns lit. An owl reads the weather ahead, a survey machine drifts behind on a striped balloon, and an antlered spirit goes back for lost sleds.

On the ground a penguin cuts the steps and a husky counts the party. A calf carries the mail. A seal in a knitted scarf waits for them at the breathing hole. A hare runs ahead with the trail markers, and a narwhal swims through the aurora overhead with the spare bedrolls.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All ten creatures are passive. The floating creatures move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. Pack Husky flees at a higher speed when hurt, and its controller switches to the run clip above a ground speed of 3.8. The commanded clips below are animation studies and deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A fatal hit fires the same event instead of the vanilla death, so a natural kill also plays the full clip without tipping the body onto its side. The creature ignores further damage and stands still until the clip ends.

## Building with the blocks

Lay [Trail Ice](trail_ice/) for the camp floor and line its rim with [Glacier Ice](glacier_ice/). Run [Glacier Fissure](glacier_fissure/) through both to light the edge. Stack three [Camp Posts](camp_post/) at each end of a [Pennant Line](pennant_line/). Pile [Supply Crates](supply_crate/) beside a [Crystal Crate](crystal_crate/) and set a [Camp Lantern](camp_lantern/) by the tent.

Wall the camp with [Snow Bricks](snow_bricks/) and floor the tents with [Sled Planks](sled_planks/). Put a [Camp Stove](camp_stove/) inside with a [Firewood Stack](firewood_stack/) beside it, and plan the next leg at the [Map Table](map_table/).

## Items

The caravan also carries five plain inventory items. They use vanilla item components only.

| Item | Icon | Use |
| --- | :---: | --- |
${list(items.map(p => '| [' + p.title + '](' + p.id + '/) | ![' + p.title + ' icon](' + p.id + '/previews/' + p.id + '-icon.png) | ' + p.use + ' |'))}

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
  `Download the [standalone add-on](${id}.mcaddon), open the [Blockbench project](${id}.bbmodel) or go back to [Aurora Caravan](../).`,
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
  'Source files: ' + links.map(([label, file]) => `[${label}](${file})`).join(', ') + '.',
  'The icon is a separate gallery asset. ' + (mob ? 'The game uses a two-color spawn egg. ' : '') + 'The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.'
 ]
 fs.writeFileSync(id + '/README.md', sections.join('\n\n') + '\n')
}

for (const {id, title, story, use, category} of items) {
 fs.writeFileSync(id + '/README.md', [
  '# ' + title,
  story,
  '![' + title + ' icon](previews/' + id + '-icon.png)',
  `Download the [standalone add-on](${id}.mcaddon) or go back to [Aurora Caravan](../).`,
  `Enable both packs and run \`/give @s modelling:${id}\`. ${use} It appears in the ${category} tab of the creative inventory.`,
  '## Artwork',
  'The 16 px icon uses the caravan ramps from [paint.mjs](../paint.mjs) with a dark outline. The preview above enlarges it 16 times with nearest-neighbor scaling.',
  'Source files: ' + [['Icon', 'RP/textures/items/' + id + '.png'], ['Atlas', 'RP/textures/item_texture.json'], ['Behavior', 'BP/items/' + id + '.json']].map(([label, file]) => `[${label}](${file})`).join(', ') + '. The item is generated by [items.mjs](../items.mjs).'
 ].join('\n\n') + '\n')
}
