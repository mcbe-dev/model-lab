import fs from 'node:fs'
import {products} from './models.mjs'
import {items} from './items.mjs'
import {gesture, triggers} from './motion.mjs'
import {kartClips} from './kart-motion.mjs'
import {vertices, bounds} from './rig.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Cinder Foundry

![Forty foundry creatures and racing karts around a smelter and a channel of molten slag](previews/cinder_foundry.png)

${collectionTable([...products, ...items])}

[Download all fifty-nine members](cinder_foundry.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The foundry never closed. Its owners left one winter and the furnaces kept burning, so the machines learned to run the shifts themselves. A titan with two chimneys swings the hammer. A thin smith holds the tongs, a bat fans the coals and a flying stove inspects the flues.

The animals came in for the warmth and put on whatever scrap they found. The boar wears boiler plate, the armadillo hoards ingots and the snail lives under a lid. A crab carries a cracked crucible, and a heron with a hammer for a beak wades in the quench trough. The chick hatched in the coal bin.

The second shift brought more. A hound with a firebox in its chest walks the furnace line, and its pup chases the sparks. A pelican carries molten metal in a ladle bill, a beetle wears a hex bolt for a horn and a salamander sleeps in the sprue channels. A runaway coal tub rolls itself to the hearth. A moth with hot eye spots circles the lamps, an old tortoise turns a flywheel on its shell, a toad wears an ingot mold and a bear carries a lit kiln on its back.

The third shift filled the yard. A bulldog wears forge bellows on its ribs and a dachshund noses for clinker in the ash pit. The crane grew legs and walks the gantry as a giraffe with the hook in its mouth. A ram with steam-pipe horns guards the coke heap, a squirrel polishes rivets in the rafters and a crow struts about with a stolen wrench. An owl reads the boilers through gauge eyes, a mole bores ore with a drill for a nose, a length of steam pipe crawls the floor like a snake and a rhinoceros wears a hot billet for a horn.

The fourth shift is pure machinery, built in the mold of the flying stove. A tandem hauler hangs a crate of hot ingots between two rotors and lowers it on a winch. A lantern stove drifts inside two spinning gimbal rings. A stove that lost its legs gets about on a single piston and puffs smoke when it lands. A drill buggy bores the quarry wall with a striped auger, a fan skiff rides a cushion of hot air behind its stern fan and a boiler on two long pistons walks the gantry, blowing its whistle at the start of every shift.

After the shift the yard races. Three karts and a cycle wait by the gate, each with an open seat for a rider. The Ingot Kart carries a furnace behind the seat, the Crucible Coupe keeps a puddle of melt under its hood, the Anvil Dragster points an anvil horn down the straight and the Piston Cycle hides a thruster in its tail.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All thirty-six creatures and the four karts are passive. Bellows Bat, Ember Rotor, Ember Moth, Tandem Hauler, Gyro Lantern and Fan Skiff hover in their own rigs and move with ground navigation. Each creature performs its signature gesture every twelve seconds while it rests. The command clips of Furnace Titan, Tongs Smith and Rivet Boar are animation studies. They deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:furnace_titan,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event. It plays the full death clip, cools every glowing part and then removes the entity. A fatal blow raises the same event through a damage sensor. The sensor cancels that blow, so health never reaches zero and the vanilla roll-over death never runs. A natural kill plays the full death clip and ends with the creature resting on the floor. The dying creature ignores further damage, stops moving, wandering and looking around, and rejects commanded clips.

## Racing karts

[Ingot Kart](ingot_kart/), [Crucible Coupe](crucible_coupe/), [Anvil Dragster](anvil_dragster/) and [Piston Cycle](piston_cycle/) are rideable. Use one to take the seat and steer it with the movement keys. The wheels turn with the ground speed in both directions. Steering, drift, acceleration and braking are animation layers that the client blends over the base clip, so a kart can steer while it idles, drives, boosts or fires an item. Drift is set by the \`modelling:drift_left\`, \`modelling:drift_right\` and \`modelling:drift_end\` events. Boost and nitro are separate actions: boost slides a hidden thruster out of the engine, and nitro adds a second stage that extends the sleeve and swings two canisters clear. Each kart page lists the clip order and the clips that blend into each other.

## Building with the blocks

Stack [Furnace Stacks](furnace_stack/) into a chimney beside the [Pouring Furnace](pouring_furnace/) and back them with [Forge Brick](forge_brick/). Lead the slag away through a row of [Slag Channels](slag_channel/). Trim the edge of the floor with [Hazard Plates](hazard_plate/) and [Grate Plates](grate_plate/). Furnish the shop with the [Foundry Anvil](foundry_anvil/), the [Quench Barrel](quench_barrel/) and an [Ingot Crate](ingot_crate/). Pave the casting floor with [Tread Plate](tread_plate/) and raise the hall walls in [Soot Stone](soot_stone/). Both are full cubes whose faces tile without seams. Hang a [Tool Rack](tool_rack/) against the wall, set a [Coal Bunker](coal_bunker/) beside the furnace and run [Chain Hoists](chain_hoist/) along the ceiling. The blocks keep one fixed orientation. The floor tiles in the concept scene are preview scenery.

## Items

The foundry also hands out five held items. Each one is a small 3D model that the player carries in the hand, with a flat 16 px icon for the inventory. [Steel Ingot](steel_ingot/) and [Ember Coal](ember_coal/) are materials, and Ember Coal burns twice as long as coal in a furnace. [Foundry Tea](foundry_tea/) is an enamel mug of tea that can be drunk at any time. The [Forge Hammer](forge_hammer/) is held like a tool and deals 5 damage. The [Shift Token](shift_token/) is a brass keepsake. The items use vanilla components, an attachable with one hold pose per camera and no scripts.

## Source and checks

Run \`npm ci\` at the repository root. Run \`npm run build\` and \`npm test\` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run \`node check-textures.mjs\`, \`node _motion/reels.mjs --check\` and \`node check-docs.mjs\` from the repository root.

The tests compare every export with its archive and check UV islands, emission and the cooling textures. They sample each clip at 20 fps for ground contact, visible bounds and cubes that cut into each other. Live gameplay, material brightness and collision behavior remain unverified.
`)

function kartNotes({id, kart}) {
 const names = key => kartClips.filter(c => key(c)).map(c => '`' + c.key + '`').join(', ')
 return [
  '## Driving',
  `Use the ${kart.kind === 'bike' ? 'cycle' : 'kart'} to take its seat, then steer with the movement keys. It is a machine: every motion comes from the wheels, the springs, the steering linkage or a part that slides out of the body.`,
  '## Clip order',
  list([
   '| Group | Clips | How they connect |', '| --- | --- | --- |',
   '| Base states | `idle`, `drive`, `reverse` | The main controller crossfades them over 0.25 s. Wheel spin lives in its own layer, so it never stops or winds back when the state changes. |',
   '| Layers | ' + names(c => c.layer) + ' | `wheels` follows the signed ground speed and wraps after every full turn. Steering and the drift charge fade in and out with smoothed weights. Drift blends over 0.3 s from its own controller. |',
   '| Air | `airborne`, `land` | The springs extend in the air. `land` starts from that pose, compresses and settles back to `idle`. |',
   '| Actions | ' + names(c => c.trigger || c.gesture) + ' | Every action starts and ends in the base pose. Nitro begins with the same deploy as boost and adds its second stage. Spin and finish end on whole turns. Steering and drift stay on during start, boost, nitro and item. |',
   '| Reactions | `hit`, `death` | Hit recoils and settles by 0.4 s. Death drops the engine on its springs and holds while the glow cools. |'
  ]),
  '```text\n' + ['drift_left', 'drift_right', 'drift_end'].map(key => `/event entity @e[type=modelling:${id},c=1] modelling:${key}`).join('\n') + '\n```',
  'The layer previews show each layer over `drive` as its weight rises and falls. The live seat height, steering sign and drive speeds are untested in game.'
 ]
}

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
  `[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Cinder Foundry](../)`,
  usage,
  ...commands.length ? [
   '## Commanded clips',
   'These clips run from entity events and deal no damage.',
   '```text\n' + list(commands.map(key => `/event entity @e[type=modelling:${id},c=1] modelling:${key}`)) + '\n```'
  ] : [],
  ...p.kart ? kartNotes(p) : [],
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

for (const {id, title, story, category, components, bones} of items) {
 const traits = [
  'It stacks to ' + components['minecraft:max_stack_size'] + '.',
  components['minecraft:fuel'] ? 'It burns for ' + components['minecraft:fuel'].duration + ' seconds as furnace fuel.' : '',
  components['minecraft:food'] ? 'It restores ' + components['minecraft:food'].nutrition + ' hunger points, plays the drink animation and can be drunk on a full stomach.' : '',
  components['minecraft:hand_equipped'] ? 'It is held like a tool and deals ' + components['minecraft:damage'] + ' damage.' : ''
 ].filter(Boolean).join(' ')
 const {low, high} = bounds(vertices(bones))
 const [w, h, d] = high.map((v, i) => Math.round(v - low[i]))
 const cubes = bones.flatMap(b => b.cubes).length
 const image = (key, alt) => '![' + alt + '](previews/' + id + '-' + key + '.png)'
 const {texture_width: width, texture_height: height} = JSON.parse(fs.readFileSync(id + '/RP/models/entity/' + id + '.geo.json'))['minecraft:geometry'][0].description
 const sections = [
  '# ' + title,
  story,
  image('3d', 'Three-quarter view of ' + title),
  `**${w} wide × ${h} high × ${d} deep** · ${cubes} cubes · [Blockbench source](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Cinder Foundry](../)`,
  '## Hand poses',
  'The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose, with a branch for each camera. The previews show the pose against a stand-in forearm, before the game applies its own arm transform.',
  list(['| First person | Third person |', '|:---:|:---:|', '| ' + image('hold-first', 'First-person grip') + ' | ' + image('hold-third', 'Third-person grip') + ' |']),
  '## Six views',
  list(['| Front | Back | Left |', '|:---:|:---:|:---:|',
   '| ' + [['front', 'Front'], ['back', 'Back'], ['left', 'Left']].map(([k, a]) => image(k, a)).join(' | ') + ' |',
   '| **Right** | **Top** | **Bottom** |',
   '| ' + [['right', 'Right'], ['top', 'Top'], ['bottom', 'Bottom']].map(([k, a]) => image(k, a)).join(' | ') + ' |']),
  '## Texture and icon',
  list(['| Model texture · ' + width + '×' + height + ' | Inventory icon · 16×16 |', '|:---:|:---:|', '| ' + image('texture', 'Enlarged model texture') + ' | ' + image('icon', 'Enlarged icon') + ' |']),
  'The model texture uses the Cinder Foundry ramps with Box UV and one pixel per model unit. The icon redraws the model at 16 px with a 1 px iron outline. The preview enlarges it 16 times.',
  '## Try it in a world',
  `Enable both packs and run \`/give @s modelling:${id}\`. The item sits in the ${category} tab of the creative inventory. ${traits}`,
  'The previews are offline renders of the exported model and texture. In-game placement of the held model remains unverified.',
  '## Asset references',
  list(['| View | Files |', '| --- | --- |',
   `| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/${id}.png) |`,
   `| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [Texture](RP/textures/entity/${id}.png) |`]),
  'The [collection tests](../check.mjs) cover the exports, the grip binding and the previews. Live Bedrock testing is pending.'
 ]
 fs.writeFileSync(id + '/README.md', sections.join('\n\n') + '\n')
}
