import fs from 'node:fs'
import {products} from './models.mjs'
import {gesture, triggers} from './motion.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'
import {items} from './items.mjs'
import {vertices, bounds} from './rig.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob && !p.kart), karts = products.filter(p => p.kart), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Bamboo Teahouse

![A panda chef, thirty-five kitchen creatures and machines, four racing karts and the teahouse blocks on a jade stage](previews/bamboo_teahouse.png)

${collectionTable([...products, ...items])}

[Download all sixty members](bamboo_teahouse.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The teahouse stands where the mountain road runs out of excuses. A panda cooks, a boar delivers and a magpie takes the orders. The sage in the corner arrived for lunch three hundred years ago and has not finished the bowl.

Smaller guests came with the groceries. Three dumplings left their basket, a chick hatched in a steamer and a gecko moved into the spice drawer. The tortoise was there before the building and brings its own tea. A wrinkled shar pei carries the teapot from table to table without spilling a drop, and a frog from the lotus pond brings sticky rice wrapped in leaves.

The second wave of guests arrived with the spring tea. A packhorse brings pressed tea cakes up the old road, a shiba lights the way home with a lantern on its harness and a tabby picks leaves under a hat twice her width. A hedgehog with whisk tines froths the matcha, a mandarin drake waddles between the tables and a mantis offers dumplings with its chopsticks. A hamster guards a stolen sesame ball, a piglet sleeps in a teacup, a pekingese opens its fan for anyone who admires it and a moth wakes whenever the lanterns are lit.

The third wave came for the harvest festival. A corgi delivers mooncakes in a gift box, a dachshund carries a bowl of noodles the length of its back and a puppy wears the lion dance head it never returned. A red panda guards the soup pot with a ladle strapped on like a sword, a pangolin wears porcelain spoons for scales and a tanuki keeps the accounts on its abacus. A goat brings herbs from the terraces, a rooster wakes the kitchen, a water buffalo hauls the rice harvest and a swallow flies like the paper kites over the courtyard.

The kitchen stoves started running errands on their own. A cast-iron kettle flies on a bamboo dragonfly rotor and brings hot water to any table that waves. A charcoal stove between two rotors lowers steamer baskets on a cord, and a tea roaster rolls the yard turning oolong in its bamboo drum. A river sampan rides a cushion of steam behind its stern fan, a lantern stove walks to the night market on two bamboo stilts with a pinwheel on its roof, and a rice cooker hops about on one bamboo spring, rattling its lid each time it lands.

Then the kitchen built something to race. A cast-iron kettle on a kart frame with its bamboo handle for a roll bar, a low racer built around a stack of steamers, a red-lacquer roadster with jade stripes and a bamboo spoiler, and a bamboo-framed motorbike with a paper lantern for a headlamp. Each has an open seat for a rider and keeps a booster folded away behind its rear hatch.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list([...creatures, ...karts].map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All thirty-six creatures are passive. Silk Magpie, Lantern Moth, Kite Swallow, Kettle Copter, Steamer Drone and Fan Sampan move with ground navigation while their models hover. Each creature performs its signature gesture every twelve seconds while it rests. The attack clips of Wok Panda, Steamer Boar and Noodle Sage are animation studies. They run on command and deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:teapot_tortoise,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A natural kill takes the same path. A damage sensor cancels the fatal hit and fires \`modelling:death\`, so health never reaches zero and the vanilla sideways flop and red flash never play. The dying body stays still, ignores further damage and despawns half a second after its clip ends.

## Racing karts

${karts.map(p => '[' + p.title + '](' + p.id + '/)').join(', ').replace(/, ([^,]*)$/, ' and $1')} are vehicles, not creatures. They never roam. Right-click one to sit in its seat and steer it with the movement keys. Damage, the death event and the fading body work as for the creatures, and the rider is dismounted when the kart breaks down.

The body stays steady when parked or travelling straight. The exhaust uses amber furnace pixels for boost and a mint plume for nitro. The center of each plume particle stays opaque for roughly two-thirds of its lifetime, then fades out behind the kart. Feathered edges and separate embers keep the exhaust from looking like a solid box.

The clips run in three groups at once. The base clips \`idle\`, \`drive\` and \`reverse\` follow speed and direction, and the wheels in \`drive\` and \`reverse\` turn faster as the kart goes faster. Steering and drift are layers on top of the base. The kart's turn rate eases the \`steer_left\` and \`steer_right\` weights in and out. A hard turn at speed, or the \`modelling:drift\` property, starts \`drift_left\` or \`drift_right\` with tire smoke. After one second of drifting, the first spark stage adds staggered stock smoke bursts at the rear tyre contacts; after 2.2 seconds, the second stage makes them closer together. Exhaust vents use world-space vanilla smoke instead of model cubes. One action at a time plays over both: \`boost\` slides the hidden booster out of the rear hatch for a short flame, and \`nitro\` runs it out, pushes the nitro core further, opens its fins and burns a long mint flame before both fold away. Boost and nitro also raise the movement speed while they run. Every action starts and ends at the rest pose, and spins end on whole turns.

\`\`\`text
${list(karts.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:kettle_kart,c=1] modelling:drift_start
/event entity @e[type=modelling:kettle_kart,c=1] modelling:drift_stop
\`\`\`

## Building with the blocks

Stack [Bamboo Stalks](bamboo_stalk/) for living columns and [Bamboo Poles](bamboo_pole/) for gates. A pole follows the face it is placed on, so it also runs sideways. Hang [Flower Lanterns](flower_lantern/) and [Blossom Banners](blossom_banner/) below a pole. The banner and the [Tea Counter](tea_counter/) turn toward the player. Alternate [Lacquer Panels](lacquer_panel/) and [Jade Panels](jade_panel/) along the front of a stage paved with [Jade Tiles](jade_tile/). The long horizontal rails in the concept scene are preview scenery.

Raise the walls in [Bamboo Slats](bamboo_slats/) and cover them with [Roof Tiles](roof_tile/). Both are full cubes whose textures repeat without seams. Close the dining room with [Paper Screens](paper_screen/), line the kitchen with [Tea Shelves](tea_shelf/) and keep a [Charcoal Brazier](charcoal_brazier/) by the counter. The screen and the shelf turn toward the player, and the brazier emits light level 12.

## Items

[Tea Leaves](tea_leaves/) are a stackable material. A [Steamed Bun](steamed_bun/) restores six hunger points. [Jade Tea](jade_tea/) restores two and can be drunk on a full stomach. The [Kitchen Cleaver](kitchen_cleaver/) is held like a tool and deals four damage. The [Blossom Charm](blossom_charm/) is a keepsake that stacks to one. All five use vanilla item components only. Each keeps a 16 by 16 inventory icon and is held as a 3D model through an attachable with one hand pose per camera perspective.

## Source and checks

Run \`npm ci\` at the repository root. Run \`npm run build\` and \`npm test\` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run \`node check-textures.mjs\`, \`node _motion/reels.mjs --check\` and \`node check-docs.mjs\` from the repository root.

The tests compare every export with its archive and check UV islands, emission, item icons, item components and the held-item attachables. They sample each clip at 20 fps for ground contact, visible bounds and parts that sink into each other. Live gameplay, material brightness, block rotation, collision behavior and the in-game hand placement of the items remain unverified.
`)

for (const p of products) {
 const {id, title, story, role, mob, bones, health, light, solid} = p
 const image = key => '![' + title + ' ' + key + '](previews/' + id + '-' + key + '.png)'
 const row = (...keys) => '| ' + keys.map(image).join(' | ') + ' |'
 const cubes = bones.flatMap(b => b.cubes).length
 const commands = mob ? triggers(id) : []
 const usage = p.kart
  ? `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`, then right-click it to ride. This kart rig has ${bones.length} bones and ${cubes} cubes. The entity has ${health} health. See [Racing karts](../README.md#racing-karts) for how its base clips, steering and drift layers and actions play together. Each preview of a layer or an action plays it over the base clip, and a layer eases in and out the way its in-game weight does.`
  : mob
  ? `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. This ${role.toLowerCase()} rig has ${bones.length} bones and ${cubes} cubes. The entity has ${health} health. It plays \`${gesture(id)}\` every twelve seconds at rest.`
  : `Enable both packs and run \`/give @s modelling:${id}\`. The model has ${cubes} ${cubes === 1 ? 'cube' : 'cubes'}. The block ${light ? 'emits light level ' + light : 'emits no light'} and has ${solid ? 'a solid collision box' : 'no collision'}.`
 const links = mob
  ? [['Geometry', 'RP/models/entity/' + id + '.geo.json'], ['Animation', 'RP/animations/' + id + '.animation.json'], ['Emissive texture', 'RP/textures/entity/' + id + '.png'], ['Behavior', 'BP/entities/' + id + '.json']]
  : [['Geometry', 'RP/models/blocks/' + id + '.geo.json'], ['Texture', 'RP/textures/blocks/' + id + '.png'], ['Behavior', 'BP/blocks/' + id + '.json']]
 const sections = [
  '# ' + title,
  story,
  image('3d'),
  `[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Bamboo Teahouse](../)`,
  usage,
  ...commands.length ? [
   '## Commanded clips',
   p.kart ? 'These actions run from entity events and play over the current base clip and layers.' : 'These clips run from entity events and deal no damage.',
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

const poses = {
 tea_leaves: 'The hand closes on the red thread, and the leaves lean forward over the fingers like a sprig.',
 steamed_bun: 'The fingers pinch the back edge of the steamer paper, so the bun sits upright in front of the hand like a small plate.',
 jade_tea: 'The fingers wrap the back of the cup and keep it upright on its saucer.',
 kitchen_cleaver: 'The hand closes on the bamboo handle. The blade points forward and up with the edge facing down.',
 blossom_charm: 'The hand pinches the top cord and the disc hangs below it.'
}
for (const item of items) {
 const {id, title, story, kind, category, components, bones} = item
 const {low, high} = bounds(vertices(bones))
 const [w, h, d] = [0, 1, 2].map(i => +(high[i] - low[i]).toFixed(1))
 const cubes = bones.flatMap(b => b.cubes).length
 const image = (key, alt) => '![' + alt + '](previews/' + id + '-' + key + '.png)'
 const traits = [
  components['minecraft:food'] && (components['minecraft:use_animation'] === 'drink' ? 'Drinking' : 'Eating') + ' it restores ' + components['minecraft:food'].nutrition + ' hunger points' + (components['minecraft:food'].can_always_eat ? ', even when the hunger bar is full' : '') + '.',
  components['minecraft:hand_equipped'] && 'It is held like a tool and deals ' + components['minecraft:damage'] + ' damage.',
  'It stacks to ' + (components['minecraft:max_stack_size'] ?? 64) + ' and sits in the ' + category + ' tab of the creative inventory.'
 ].filter(Boolean)
 const sections = [
  '# ' + title,
  story,
  image('3d', 'Three-quarter view of ' + title),
  `**${w} wide × ${h} high × ${d} deep** · ${cubes} cubes · [Blockbench project](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Bamboo Teahouse](../)`,
  '## Hand poses',
  poses[id] + ' The attachable binds the `grip_root` bone to the hand and plays one fixed `hold` pose for each camera perspective. In the previews a plain fist and sleeve mark the hand bone before the player arm transform.',
  list(['| First person | Third person |', '|:---:|:---:|', '| ' + image('hold-first', 'First-person grip') + ' | ' + image('hold-third', 'Third-person grip') + ' |']),
  '## Six views',
  list(['| Front | Back | Left |', '|:---:|:---:|:---:|',
   '| ' + ['front', 'back', 'left'].map(k => image(k, k[0].toUpperCase() + k.slice(1))).join(' | ') + ' |',
   '| **Right** | **Top** | **Bottom** |',
   '| ' + ['right', 'top', 'bottom'].map(k => image(k, k[0].toUpperCase() + k.slice(1))).join(' | ') + ' |']),
  '## Texture and icon',
  list(['| Model texture | Inventory icon · 16×16 |', '|:---:|:---:|', '| ' + image('texture', 'Enlarged model texture') + ' | ' + image('icon', 'Enlarged inventory icon') + ' |']),
  'The icon is a hand-drawn 16 by 16 picture of the model in the collection palette, shown at 16 times its size.',
  '## Try it in a world',
  `Enable both packs and run \`/give @s modelling:${id}\`. ${kind} item. ${traits.join(' ')}`,
  '## Asset references',
  list(['| View | Files |', '| --- | --- |',
   `| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/${id}.png) |`,
   `| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [Texture](RP/textures/entity/${id}.png) |`]),
  'The [collection tests](../check.mjs) cover the item components, the icon, the attachable, the geometry binding and the UV layout. The previews are offline renders. In-game hand placement remains unverified.'
 ]
 fs.writeFileSync(id + '/README.md', sections.join('\n\n') + '\n')
}
