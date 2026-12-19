import fs from 'node:fs'
import {products} from './models.mjs'
import {gesture, triggers} from './motion.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'
import {items} from './items.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Stormpost Quay

![Eleven couriers around a wooden landing beneath an airship whale](previews/stormpost_quay.png)

${collectionTable(products)}

## Items

Inventory items have a 16 px icon and no model.

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
${list(items.map(({id, title}) => `| [${title}](${id}/) | ![${title}](${id}/previews/${id}-icon.png) | ![${title}](${id}/previews/${id}-icon.png) |`))}

[Download all twenty-nine members](stormpost_quay.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The quay is a wooden landing above the clouds where the sky mail changes hands. A whale with two propellers brings the heavy cargo at dawn. A stork takes the doorsteps, a mouse takes the mouse holes, and a wren made from an express letter crosses to the far islands. A ray brings the overnight bags in ahead of the weather, and an octopus under a striped balloon sorts them with all eight arms.

The lamps run on lightning. A ram brings it down in its fleece, and a beetle with a dynamo under its shell keeps the current steady. On foggy nights a tortoise walks the lighthouse to the edge of the landing. The corgi has a pilot's licence. Nobody has asked to see it.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All eleven creatures are passive. The floating creatures move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. The attack clips of Dirigible Whale, Thunder Ram, Tempest Ray, Balloon Octopus, Beacon Tortoise and Dynamo Beetle are animation studies. They run on command and deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:courier_stork,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A fatal hit raises the same event instead of killing the creature, so a natural kill also plays the full clip, ending at rest on the floor, without the vanilla sideways tip and red flash. While dying the creature ignores further damage, stops wandering and keeps its facing.

## Building with the blocks

Lay [Quay Deck](quay_deck/) for the landing and line its edge with [Quay Railing](quay_railing/). Stack [Mooring Posts](mooring_post/) and finish them with a [Windsock](windsock/). Pile [Storm Crates](storm_crate/), [Airmail Parcels](airmail_parcel/) and [Letter Stacks](letter_stack/) between the couriers and mark the corners with [Storm Lanterns](storm_lantern/). The railing, the windsock and the cargo turn with the direction the player faces when placing them. The clouds in the concept scene are preview scenery.

Pave the ground behind the landing with [Cloudstone Pavers](cloudstone_pavers/) and raise the sorting office from [Hull Plate](hull_plate/). Both are full cubes with textures that repeat across neighbouring blocks. Line the office wall with [Sorting Cabinets](sorting_cabinet/), tie airships to a [Rope Bollard](rope_bollard/) at the edge of the deck and set a [Lightning Rod](lightning_rod/) on the roof. The cabinet faces the player when placed, and the rod emits light level 10.

## Items

[Brass Cogs](brass_cog/) and [Storm Shards](storm_shard/) are crafting materials from the hull shop and the thunder ram. An [Airmail Letter](airmail_letter/) stacks to 16. [Courier Cocoa](courier_cocoa/) is a drink that can be taken at any time, and the [Postmark Stamp](postmark_stamp/) is a single hand-held tool. They use vanilla item components only.

## Source and checks

Run \`npm ci\` at the repository root. Run \`npm run build\` and \`npm test\` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run \`node check-textures.mjs\`, \`node _motion/reels.mjs --check\` and \`node check-docs.mjs\` from the repository root.

The tests compare every export with its archive, check UV islands and emission, and sample each clip at 20 fps for ground contact and visible bounds. They also check that moving parts stay clear of each other and that the lights go out on death. Live gameplay, material brightness and collision behavior remain unverified.
`)

for (const p of products) {
 const {id, title, story, role, mob, bones, health, light, turns} = p
 const image = key => '![' + title + ' ' + key + '](previews/' + id + '-' + key + '.png)'
 const row = (...keys) => '| ' + keys.map(image).join(' | ') + ' |'
 const cubes = bones.flatMap(b => b.cubes).length
 const commands = mob ? triggers(id) : []
 const usage = mob
  ? `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. This ${role.toLowerCase()} rig has ${bones.length} bones and ${cubes} cubes. The entity has ${health} health. It plays \`${gesture(id)}\` every twelve seconds at rest.`
  : `Enable both packs and run \`/give @s modelling:${id}\`. The model has ${cubes} ${cubes === 1 ? 'cube' : 'cubes'}. The block ${light ? 'emits light level ' + light : 'emits no light'} and has a solid collision box.${turns ? ' It turns with the direction the player faces when placing it.' : ''}`
 const links = mob
  ? [['Geometry', 'RP/models/entity/' + id + '.geo.json'], ['Animation', 'RP/animations/' + id + '.animation.json'], ['Emissive texture', 'RP/textures/entity/' + id + '.png'], ['Behavior', 'BP/entities/' + id + '.json']]
  : [['Geometry', 'RP/models/blocks/' + id + '.geo.json'], ['Texture', 'RP/textures/blocks/' + id + '.png'], ['Behavior', 'BP/blocks/' + id + '.json']]
 const sections = [
  '# ' + title,
  story,
  image('3d'),
  `[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Stormpost Quay](../)`,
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

for (const {id, title, story, stack, food, tool, glint, category} of items) {
 const traits = [
  'It stacks to ' + stack + '.',
  ...food ? ['It restores ' + food.nutrition + ' hunger with a drinking animation and can be drunk at full hunger.'] : [],
  ...tool ? ['It is held like a tool.'] : [],
  ...glint ? ['It shimmers with the enchantment glint.'] : []
 ]
 fs.writeFileSync(id + '/README.md', [
  '# ' + title,
  story,
  '![' + title + ' icon](previews/' + id + '-icon.png)',
  `[Standalone add-on](${id}.mcaddon) · [Stormpost Quay](../)`,
  `Enable both packs and run \`/give @s modelling:${id}\`. The item appears in the ${category} tab of the creative inventory. ${traits.join(' ')}`,
  '## Artwork',
  'The 16 px icon is drawn in the collection palette with a one-pixel dark outline. The preview above enlarges it 16 times without smoothing.',
  `[Icon](RP/textures/items/${id}.png) · [Behavior](BP/items/${id}.json) · [Item atlas](RP/textures/item_texture.json)`,
  'The [collection tests](../check.mjs) cover the exports. Live Bedrock testing is pending.'
 ].join('\n\n') + '\n')
}
