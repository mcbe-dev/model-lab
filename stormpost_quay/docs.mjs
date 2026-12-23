import fs from 'node:fs'
import {products} from './models.mjs'
import {gesture, triggers} from './motion.mjs'
import {kartLayers} from './karts.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'
import {items, holdClip} from './items.mjs'
import {vertices, bounds} from './rig.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Stormpost Quay

![Forty-one couriers, machines and race karts around a wooden landing beneath an airship whale](previews/stormpost_quay.png)

${collectionTable([...products, ...items])}

[Download all fifty-nine members](stormpost_quay.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The quay is a wooden landing above the clouds where the sky mail changes hands. A whale with two propellers brings the heavy cargo at dawn. A stork takes the doorsteps, a mouse takes the mouse holes, and a wren made from an express letter crosses to the far islands. A ray brings the overnight bags in ahead of the weather, and an octopus under a striped balloon sorts them with all eight arms.

The lamps run on lightning. A ram brings it down in its fleece, and a beetle with a dynamo under its shell keeps the current steady. On foggy nights a tortoise walks the lighthouse to the edge of the landing. The corgi has a pilot's licence. Nobody has asked to see it.

The ground crew came later. A basset hound hauls the second-class bags, a samoyed in a leather cap scouts the weather, and a fox with two flags on its harness waves the airships in. An otter ties them to the bollards and a crab with a brass anchor makes sure they stay. A raccoon counts the parcels at the counter, where a frog licks the stamps. A pigeon flies the regular island run, a dragonfly with a nose propeller takes the urgent telegrams, and a jellyfish full of warm air carries the night post.

The evening shift arrived with the last airship. A pug snorts at every doorstep on the short round, and a Newfoundland carries a lifebuoy for letters that fall off the quay. A puffin reads the wind from the vane on its cap, a goose guards the parcel counter, and a kangaroo hops the express letters across in its pouch. A mole taps replies on the telegraph key on its back, a seal balances the harbour buoy on its head, and a flying squirrel glides notes down from the mooring masts. A hedgehog lends out the station quills, and a pufferfish full of warm air tows the small parcels between the islands.

The night machines run the quay after the last lamp is lit. Each is a piece of post office kit with a brass-framed lamp window for a face and one part that never stops turning. A pillar box hangs from a striped rotor to collect from the rooftops. A franking machine rolls the sorting line on its own inked drum and slams a sprung press down on the letters. A weather buoy floats above the boards, counting the wind on its cups, reading its dial and ringing its bell before a storm. A telegraph cabinet walks the quay on two piston legs with its tape reel turning, a winged mail tray loops once over the landing behind its pusher propeller, and a dynamo rides inside its own striped wheel to charge the lamps.

On race day the quay becomes a track. Four race karts line up on the front boards, each with an open seat for a rider. A pillar box rebuilt as a kart has a mail flap on its tail, a parcel van cut down to a kart straps a crate behind its roll cage, a long roadster on cream-walled tires whips its telegraph antenna down the straights, and a dispatch motorbike leans into the bends with a mailbag on each side. Their bodies ride on springs above the axles, so a landing, a wall or a hard launch rings out through the suspension. Each one hides a brass booster behind its rear doors, and for nitro the booster runs out further and unfolds two side nozzles. Warm amber boost and cool electric-blue nitro use pixel sprites with opaque cores and fading tips. The chassis is steady at rest and in straight-line cruising; steering, acceleration and impacts still move the appropriate parts.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All forty-one creatures and vehicles are passive. The floating creatures move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. The attack clips of Dirigible Whale, Thunder Ram, Tempest Ray, Balloon Octopus, Beacon Tortoise and Dynamo Beetle are animation studies. They run on command and deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:courier_stork,c=1] modelling:death
\`\`\`

## Racing the karts

Ride a kart with the interact button and drive it like a horse. The karts never wander on their own. The wheels turn by the distance travelled, so they speed up and slow down with the kart and never spin backwards when a clip changes. Steering follows the turn rate and the springs follow the change of speed. Both play as layers over the driving clip, together with a left or right drift that blends in and out. A race script sets the drift stage through events: the first stage emits vanilla tire dust, the second vanilla electric sparks and the third vanilla crit debris. Burnout smoke also uses vanilla particles. Offline previews use the vanilla atlas when cached and approximate particle motion. The commanded clips run the start, the boost and nitro, item use, bumps, spins, item hits, respawns and the finish.

\`\`\`text
/event entity @e[type=modelling:mail_kart,c=1] modelling:drift_left
/event entity @e[type=modelling:mail_kart,c=1] modelling:drift_charge
/event entity @e[type=modelling:mail_kart,c=1] modelling:drift_end
/event entity @e[type=modelling:mail_kart,c=1] modelling:nitro
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A fatal hit raises the same event instead of killing the creature, so a natural kill also plays the full clip, ending at rest on the floor, without the vanilla sideways tip and red flash. While dying the creature ignores further damage, stops wandering and keeps its facing.

## Building with the blocks

Lay [Quay Deck](quay_deck/) for the landing and line its edge with [Quay Railing](quay_railing/). Stack [Mooring Posts](mooring_post/) and finish them with a [Windsock](windsock/). Pile [Storm Crates](storm_crate/), [Airmail Parcels](airmail_parcel/) and [Letter Stacks](letter_stack/) between the couriers and mark the corners with [Storm Lanterns](storm_lantern/). The railing, the windsock and the cargo turn with the direction the player faces when placing them. The clouds in the concept scene are preview scenery.

Pave the ground behind the landing with [Cloudstone Pavers](cloudstone_pavers/) and raise the sorting office from [Hull Plate](hull_plate/). Both are full cubes with textures that repeat across neighbouring blocks. Line the office wall with [Sorting Cabinets](sorting_cabinet/), tie airships to a [Rope Bollard](rope_bollard/) at the edge of the deck and set a [Lightning Rod](lightning_rod/) on the roof. The cabinet faces the player when placed, and the rod emits light level 10.

## Items

[Hull Cogs](hull_cog/) and [Storm Shards](storm_shard/) are crafting materials from the hull shop and the thunder ram. An [Airmail Letter](airmail_letter/) stacks to 16. [Courier Cocoa](courier_cocoa/) is a drink that can be taken at any time, and the [Postmark Stamp](postmark_stamp/) is a single hand-held tool. Each one is held as a small 3D model through an attachable and keeps a 16 px icon in the inventory. They use vanilla item components only.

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
 const kart = p.kart
 const usage = kart
  ? `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`, then ride it with the interact button. This ${kart === 'bike' ? 'motorbike' : 'race kart'} rig has ${bones.length} bones and ${cubes} cubes, and the vehicle has ${health} health. It plays \`idle\`, \`drive\`, \`reverse\`, \`air\` and \`land\` from its own movement. The ${kartLayers(id).map(k => '`' + k + '`').join(', ')} clips are layers: the wheels turn by distance, steering and throttle follow the turn rate and the change of speed, and each drift blends in by its drift stage.`
  : mob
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
   kart ? 'These clips run from entity events. The drift events `drift_left`, `drift_right`, `drift_charge` and `drift_end` set the drift layer and its stage.' : 'These clips run from entity events and deal no damage.',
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

for (const item of items) {
 const {id, title, story, stack, food, tool, glint, category} = item
 const bones = JSON.parse(fs.readFileSync(id + '/RP/models/entity/' + id + '.geo.json'))['minecraft:geometry'][0].bones
 const cubes = bones.flatMap(b => b.cubes).length, {low, high} = bounds(vertices(bones))
 const [w, h, d] = [0, 1, 2].map(i => Math.round(high[i] - low[i]))
 const {width, height} = JSON.parse(fs.readFileSync(id + '/' + id + '.bbmodel')).resolution
 const image = (key, alt) => '![' + alt + '](previews/' + id + '-' + key + '.png)'
 const traits = [
  'It stacks to ' + stack + '.',
  ...food ? ['It restores ' + food.nutrition + ' hunger with a drinking animation and can be drunk at full hunger.'] : [],
  ...tool ? ['It is held like a tool.'] : [],
  ...glint ? ['It shimmers with the enchantment glint.'] : []
 ]
 const hold = holdClip(item)['animation.modelling.' + id + '.hold'].bones.grip_root
 fs.writeFileSync(id + '/README.md', [
  '# ' + title,
  story + ' ' + item.summary,
  image('3d', 'Three-quarter view of ' + title),
  `**${w} wide × ${h} high × ${d} deep** · ${cubes} cubes · [Blockbench source](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Stormpost Quay](../)`,
  '## Hand poses',
  'The attachable binds `grip_root` to the hand that holds the item and plays one fixed `hold` pose per camera. Each pose turns the model about the hand and moves its grip point into the fist. The previews show the pose in the space of the item bone, with a stand-in fist and sleeve, before the player arm transform.',
  list(['| First person | Third person |', '|:---:|:---:|', '| ' + image('hold-first', 'First-person grip') + ' | ' + image('hold-third', 'Third-person grip') + ' |']),
  `Position \`[${hold.position.join(', ')}]\` · rotation \`[${hold.rotation.join(', ')}]\``,
  '## Six views',
  list(['| Front | Back | Left |', '|:---:|:---:|:---:|',
   '| ' + ['front', 'back', 'left'].map(k => image(k, k[0].toUpperCase() + k.slice(1))).join(' | ') + ' |',
   '| **Right** | **Top** | **Bottom** |',
   '| ' + ['right', 'top', 'bottom'].map(k => image(k, k[0].toUpperCase() + k.slice(1))).join(' | ') + ' |']),
  '## Texture and icon',
  list([`| Model texture · ${width}×${height} | Inventory icon · 16×16 |`, '|:---:|:---:|', '| ' + image('texture', 'Enlarged model texture') + ' | ' + image('icon', 'Enlarged icon') + ' |']),
  'The model texture is painted face by face from the collection ramps. The icon is drawn by hand in the same ramps with a one-pixel dark outline and enlarged 16 times without smoothing.',
  '## Try it in a world',
  `Enable both packs and run \`/give @s modelling:${id}\`. The item appears in the ${category} tab of the creative inventory. ${traits.join(' ')}`,
  '## Asset references',
  list(['| View | Files |', '| --- | --- |',
   `| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/${id}.png) |`,
   `| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [${width}×${height} texture](RP/textures/entity/${id}.png) |`]),
  'The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders of the model and PNG. In-game hand placement remains unverified.'
 ].join('\n\n') + '\n')
}
