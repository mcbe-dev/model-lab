import fs from 'node:fs'
import {products} from './models.mjs'
import {gesture, triggers} from './motion.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'
import {items} from './items.mjs'
import {PNG} from 'pngjs'
import {vertices, bounds} from './rig.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Aurora Caravan

![Thirty-six polar travellers and four race karts on a glacier beneath the aurora](previews/aurora_caravan.png)

${collectionTable([...products, ...items])}

[Download all fifty-eight members](aurora_caravan.mcaddon), read the [art guide](GUIDE.md) or go back to [all collections](../README.md).

The caravan crosses the glacier once a year and follows the green light in the ice. Its camp rides on the back of an old mammoth, with the tent up and the lanterns lit. An owl reads the weather ahead, a survey machine drifts behind on a striped balloon, and an antlered spirit goes back for lost sleds.

On the ground a penguin cuts the steps and a husky counts the party. A calf carries the mail. A seal in a knitted scarf waits for them at the breathing hole. A hare runs ahead with the trail markers, and a narwhal swims through the aurora overhead with the spare bedrolls.

The second wave joined on the long crossing. A samoyed in orange booties leads the sled team and a reindeer rings the bells on the last mile. A musk ox breaks the wind at the back, a walrus brews tea on its kettle, and a polar cub follows for the cocoa. A fox listens for mouse tunnels, an ermine checks the snow tunnels with a tiny lantern, and a ptarmigan walks the mail between them. A tern carries the messages overhead, and a brass walker on skis hauls the heavy crates.

The third wave met the caravan at the edge of the ice. A malamute builds a cairn at every turn and a grey wolf keeps the night watch. A corgi in a parka herds the stragglers, a lynx in snow goggles watches the ridges, and a wolverine guards the biscuit tin it stole. A lemming reads the old map, a marmot whistles when snow is coming, and a goose takes the roll call. A puffin bows the caravan across the ice with its lamp, and a beluga sings overhead with a lantern on a rod.

The caravan workshop built its own helpers from spare stoves. A rotor stove flies ahead with a signal lantern on its hook, and a lamp stove with four wind cups on its roof drinks the aurora overhead. On the ice a snow blower chews the drifts with a striped auger, a crawler on two tracks pushes the plough through camp and a stove on skis tows the mail behind its tail propeller. A kettle on a spring hops between the tents and whistles through its spout when the cocoa is ready.

On rest days the workshop races. Sled Racer runs a ski-tip nose and a striped wing, Kettle Rod pulls a stove engine and a chimney ahead of huge rear wheels, Lantern Buggy carries an aurora beacon on its roll cage and Aurora Moto takes the courier trail on two wheels. Each kart has an open seat for its rider and hides a two-stage booster behind a hatch.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All thirty-six creatures are passive, and the four karts are vehicles for a rider. The floating creatures, Beacon Copter and Vane Lantern among them, move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. Pack Husky and Sled Samoyed flee at a higher speed when hurt, and their controllers switch to the run clip above a ground speed of 3.8. The commanded clips below are animation studies and deal no damage.

\`\`\`text
${list(creatures.flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A fatal hit fires the same event instead of the vanilla death, so a natural kill also plays the full clip without tipping the body onto its side. The creature ignores further damage and stands still until the clip ends.

## Racing the karts

Right-click a kart to take its seat and drive it with the movement keys. Steering, drift, drift sparks and suspension pitch are weighted layers over the idle, drive and reverse clips. The steering weight follows the turn rate of the body, and acceleration and braking set the pitch layers. Drift is a property set by events, and the spark tier rises with the time spent drifting. Boost, nitro and item play over the drive clip. The other race actions replace it until their timer ends. Each action sets its own movement speed: the boosts speed the kart up, and a spin, launch, bump or respawn stops it.

\`\`\`text
/event entity @e[type=modelling:sled_racer,c=1] modelling:drift_left
/event entity @e[type=modelling:sled_racer,c=1] modelling:drift_end
/event entity @e[type=modelling:sled_racer,c=1] modelling:nitro
\`\`\`

The booster sits inside the body until a boost. The hatch swings open, the pipe slides out and a short flame fires before it all folds away. Nitro runs the same first stage, then pushes a sleeve with twin pipes and folding fins through the open nozzle for a long blue flame. At the finish line a two-stage mast rises behind the seat and a checkered banner folds open in the wind. The banner, the item tray and the drift smoke stay hidden in the seat back, the bodywork and the rear tires until their clips. Wheel spins end on whole turns, so a blend between clips never winds a wheel backwards.

## Building with the blocks

Lay [Trail Ice](trail_ice/) for the camp floor and line its rim with [Glacier Ice](glacier_ice/). Run [Glacier Fissure](glacier_fissure/) through both to light the edge. Stack three [Camp Posts](camp_post/) at each end of a [Pennant Line](pennant_line/). Pile [Supply Crates](supply_crate/) beside a [Crystal Crate](crystal_crate/) and set a [Camp Lantern](camp_lantern/) by the tent.

Wall the camp with [Snow Bricks](snow_bricks/) and floor the tents with [Sled Planks](sled_planks/). Put a [Camp Stove](camp_stove/) inside with a [Firewood Stack](firewood_stack/) beside it, and plan the next leg at the [Map Table](map_table/).

## Carrying the items

The caravan also carries five held items: [Aurora Shard](aurora_shard/), [Mammoth Wool](mammoth_wool/), [Camp Cocoa](camp_cocoa/), [Glacier Compass](glacier_compass/) and [Ice Axe](ice_axe/). Each one keeps a 16 px inventory icon and shows a small 3D model in the hand. An attachable binds the model to the hand slot and poses it separately for first and third person. The items use vanilla components only. Camp Cocoa is a drink, and the shard has an enchantment glint.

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
  ? p.kart
   ? `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. Right-click the kart to take its open seat and drive it with the movement keys. This vehicle rig has ${bones.length} bones and ${cubes} cubes. The kart has ${health} health. Without a rider it plays \`show_off\` every twelve seconds. Steering, drift, sparks and suspension pitch are weighted layers over the drive clips. See [Racing the karts](../#racing-the-karts) for the drift events.`
   : `Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. This ${role.toLowerCase()} rig has ${bones.length} bones and ${cubes} cubes. The entity has ${health} health. It plays \`${gesture(id)}\` every twelve seconds at rest.`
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

for (const {id, title, story, use, category, bones, grip} of items) {
 const cubes = bones.flatMap(b => b.cubes)
 const {low, high} = bounds(vertices(bones))
 const [w, h, d] = high.map((v, i) => Math.round(v - low[i]))
 const {width, height} = PNG.sync.read(fs.readFileSync(id + '/RP/textures/entity/' + id + '.png'))
 const image = (key, alt) => '![' + alt + '](previews/' + id + '-' + key + '.png)'
 fs.writeFileSync(id + '/README.md', [
  '# ' + title,
  story,
  image('3d', 'Three-quarter view of ' + title),
  `**${w} wide × ${h} high × ${d} deep** · ${cubes.length} cubes · [Blockbench source](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/)`,
  '## Hand poses',
  grip + ' The attachable uses one fixed `hold` pose per perspective. The previews put the model on a stand-in parka arm, with the hand slot three units above the bottom of the mitten. They show the local pose, not the exact in-game camera.',
  list(['| First person | Third person |', '|:---:|:---:|', '| ' + image('hold-first', 'First-person grip') + ' | ' + image('hold-third', 'Third-person grip') + ' |']),
  '## Six views',
  list(['| Front | Back | Left |', '|:---:|:---:|:---:|', '| ' + ['front', 'back', 'left'].map(k => image(k, k[0].toUpperCase() + k.slice(1))).join(' | ') + ' |',
   '| **Right** | **Top** | **Bottom** |', '| ' + ['right', 'top', 'bottom'].map(k => image(k, k[0].toUpperCase() + k.slice(1))).join(' | ') + ' |']),
  '## Texture and icon',
  list([`| Model texture · ${width}×${height} | Inventory icon · 16×16 |`, '|:---:|:---:|', '| ' + image('texture', 'Enlarged model texture') + ' | ' + image('icon', 'Enlarged icon') + ' |']),
  'The model texture is painted face by face with the caravan ramps from [paint.mjs](../paint.mjs). The 16 px icon is a hand-drawn sketch of the same model in [items.mjs](../items.mjs), with a dark outline.',
  '## Try it in a world',
  `Enable both packs and run the command below in a world with cheats enabled. ${use} It appears in the ${category} tab of the creative inventory.`,
  '```mcfunction\n/give @s modelling:' + id + '\n```',
  'The previews are offline renders of the model and PNG. The hand poses in Bedrock remain unverified.',
  '## Asset references',
  list(['| View | Files |', '| --- | --- |',
   `| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/${id}.png) |`,
   `| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [${width}×${height} texture](RP/textures/entity/${id}.png) |`]),
  'The item is generated by [items.mjs](../items.mjs) and [build.mjs](../build.mjs). The [collection tests](../check.mjs) cover the pack references, the binding, the UV layout and the previews.',
  '[Aurora Caravan](../) · [All themes](../../README.md)'
 ].join('\n\n') + '\n')
}
