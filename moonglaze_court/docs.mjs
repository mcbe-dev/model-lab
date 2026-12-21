import fs from 'node:fs'
import {products} from './models.mjs'
import {items} from './items.mjs'
import {vertices, bounds} from './rig.mjs'
import {gesture, triggers} from './motion.mjs'
import {collectionTable, gallery} from '../_motion/catalog.mjs'

process.chdir(import.meta.dirname)
const creatures = products.filter(p => p.mob), blocks = products.filter(p => !p.mob)
const list = rows => rows.join('\n')

fs.writeFileSync('README.md', `# Moonglaze Court

![Forty porcelain creatures, machines and racing karts on a marble terrace beneath the moon](previews/moonglaze_court.png)

${collectionTable([...products, ...items])}

[Download all fifty-six members](moonglaze_court.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

The court is a water garden built from white marble and cobalt glaze. On the night the moon fell into the pool, its columns broke and every lotus began to glow. A crocodile now carries the temple on its back. A crane keeps the hours, a koi writes the names of visitors in ribbon, and a dragonfly checks the lanterns.

The oracle wakes in the oldest flower and listens at the pool. A toad, a snail and a young maw keep it company until sunrise. The last gate lion guards the terrace steps, and a hare from the moon grinds fallen moonlight into fresh glaze.

Ten newer residents arrived with the night tide. A Pekingese and a cobalt-tongued chow keep the court kitchens, a peacock and a lotus-antlered fawn walk the back terrace, and a fox hides a drop of moonlight in its tail. A moth fans the lanterns, a terrapin wears a rice bowl for a shell, an otter guards its favorite pearl, an axolotl breathes through glass petals under the lily pads, and a plum vase hops after anyone who passes.

The latest ten came with the lantern keepers. A topknotted Shih Tzu sweeps the terrace in its coat, a saluki races the moon along the rim and a pug snores under a porcelain wind chime. A pangolin wears fallen roof tiles for scales, a qilin foal walks the lotus without crushing it and a shrine cat waves visitors in. A cobalt magpie guards its hoard of shards, a swan carries a bloom between its wings, a panda cub chews stolen lotus stems and a fruit bat carries lantern light on its belly.

Then the court's porcelain began to run by itself. A censer flies the terrace on a striped rotor and drips moonlight, and a moon lamp drifts along the colonnade inside two gilt rings. A pleasure boat rides a cushion of mist behind its paddle wheel, and a cobalt teapot rolls from table to table on four wheels, whistling steam when the tea is ready. A temple bell hops the gallery on the spring that replaced its clapper, and a pagoda lantern strides the court on two porcelain legs with a pinwheel spinning on its roof. Each one wears gilt over cobalt enamel and looks out through a single moonlit window.

When the moon festival came, the court built itself racers. Lotus Roadster is an open-wheel kart with the lotus glazed on its nose, Teacup Racer seats its driver inside a cup on a gilt saucer, Lantern Hotrod lights the track with two lanterns under a pagoda-roof wing, and Crescent Cycle is a motorcycle that leans on a gilt kickstand until its rider pulls away. They are machines, not creatures: each one has an open seat, and each one hides a booster in its tail.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

\`\`\`text
${list(creatures.map(p => '/summon modelling:' + p.id + ' ~ ~ ~'))}
${list(blocks.map(p => '/give @s modelling:' + p.id))}
${list(items.map(p => '/give @s modelling:' + p.id))}
\`\`\`

All thirty-six creatures are passive, and the four karts are rideable vehicles. The floating creatures and flying machines move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. The attack clips of Ziggurat Maw, Lotus Oracle and Gate Lion are animation studies. They run on command and deal no damage.

\`\`\`text
${list(creatures.filter(p => !p.kart).flatMap(p => triggers(p.id).map(key => '/event entity @e[type=modelling:' + p.id + ',c=1] modelling:' + key)))}
/event entity @e[type=modelling:tassel_crane,c=1] modelling:death
\`\`\`

Every creature accepts the \`modelling:death\` event, which plays the full death clip and then removes the entity. A natural kill takes the same path: a damage sensor catches the fatal hit, cancels it and fires the event, so the vanilla sideways topple and red flash never happen. The creature stops moving and ignores further damage while the full death clip plays to its last frame.

## Driving the karts

Use a kart to take its seat. It drives with the ground vehicle controls and has no AI of its own. The driving motion is layered: the state controller blends between idle, drive, reverse, airborne and landing, and five layers always play on top of it.

| Layer | Driven by | What moves |
| --- | --- | --- |
| \`wheels\` | distance rolled | Every tyre turns with the ground speed, backward in reverse, and each cycle ends on whole turns |
| \`steer\` | yaw rate | Front wheels and the steering wheel turn; cars roll out of the corner and the cycle leans into it |
| \`lean\` | change in speed | The sprung body squats under throttle and dips under braking |
| \`drift_left\`, \`drift_right\` | a hard turn at speed | The tail slides out, the front counter-steers and the rear tyres smoke |
| \`sparks\` | time in the drift | Blue sparks after 0.6 seconds, bright sparks after 1.6 seconds |

The sprung body stays steady when parked or rolling straight. The exhaust uses ice-blue pixels for boost and violet for nitro. Its center stays opaque for roughly two-thirds of each particle's lifetime, then fades out, with translucent edges and separate embers.

Steering and drifting fade in and out over a fraction of a second, and they fade out while a spin, launch, slip, bump or respawn takes the wheel. Exhaust vents and tyre contact points emit stock smoke instead of moving geometry. The race actions run from entity events. \`boost\` slides the hidden exhaust unit out of the tail and fires a short moonfire flame. \`nitro\` starts the same way, then opens the two nitro pods inside the unit for a longer, larger flame, and folds them away before the unit retracts. Boost and nitro raise the driving speed while they run.

\`\`\`text
${list(['boost', 'nitro', 'spin', 'launch', 'slip', 'bump', 'respawn', 'rev', 'finish', 'item'].map(key => '/event entity @e[family=kart,c=1] modelling:' + key))}
\`\`\`

## Building with the blocks

Stack a [Broken Capital](broken_capital/) on two or more [Fluted Shafts](fluted_shaft/) and a [Lotus Plinth](lotus_plinth/) to make a column. Run [Lotus Frieze](lotus_frieze/) along a terrace rim. Float [Moon Lotus](moon_lotus/) over the pool and mark the path with [Lotus Lanterns](lotus_lantern/). The paving and water in the concept scene are preview scenery.

Pave the terraces with [Moon Paving](moon_paving/) and face floors and walls with [Glazed Tile](glazed_tile/). Both full blocks repeat without a seam. Roof a pavilion with [Glazed Roof Tiles](glazed_roof_tiles/), a half-height slab whose white eave caps face north. Divide the court with [Lattice Screens](lattice_screen/), which turn to face the player when placed, and set a [Moon Basin](moon_basin/) beside the oracle's steps.

## Items

Five items come from the garden. Each keeps a 16 px inventory icon and is held as a small 3D model through an attachable. [Glaze Shard](glaze_shard/) and [Moon Pearl](moon_pearl/) are materials. [Lotus Mooncake](lotus_mooncake/) is food and [Moon Tea](moon_tea/) is a drink that can be taken at any time. The [Glaze Brush](glaze_brush/) is a held tool. Their gameplay uses vanilla item components only.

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
 const driving = p.kart ? [
  '## Driving',
  'Use the kart to take its ' + (p.kart.bike ? 'saddle' : 'seat') + '. Steering, leaning, drifting and drift sparks are layers that play over every driving state, and the wheels turn with the distance the kart rolls. ' +
  'The `boost` event slides the exhaust unit out of the tail. `nitro` opens the nitro pods inside it as a second stage. [Driving the karts](../README.md#driving-the-karts) lists every layer.'
 ] : []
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
  ...driving,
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

for (const {id, title, story, use, components, bones} of items) {
 const food = components['minecraft:food']
 const image = (key, alt) => '![' + title + ' ' + alt + '](previews/' + id + '-' + key + '.png)'
 const cubes = bones.flatMap(b => b.cubes).length
 const {low, high} = bounds(vertices(bones))
 const [w, h, d] = high.map((v, i) => Math.round(v - low[i]))
 fs.writeFileSync(id + '/README.md', [
  '# ' + title,
  story,
  image('3d', 'three-quarter view'),
  `**${w} wide × ${h} high × ${d} deep** · ${cubes} cubes · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Moonglaze Court](../)`,
  `Enable both packs and run \`/give @s modelling:${id}\`. ${use}`,
  '## Hand poses',
  'The attachable binds a single `grip_root` bone to the hand slot and turns it with one fixed `hold` pose per camera perspective. The grip point sits at the model origin. Both previews center the item to show its local turn before the player arm transform.',
  list(['| First person | Third person |', '|:---:|:---:|', '| ' + image('hold-first', 'first-person grip') + ' | ' + image('hold-third', 'third-person grip') + ' |']),
  '## Six views',
  list(['| Front | Back | Left |', '|:---:|:---:|:---:|', '| ' + ['front', 'back', 'left'].map(k => image(k, k)).join(' | ') + ' |',
   '| **Right** | **Top** | **Bottom** |', '| ' + ['right', 'top', 'bottom'].map(k => image(k, k)).join(' | ') + ' |']),
  '## Texture and icon',
  list(['| Model texture | Inventory icon · 16×16 |', '|:---:|:---:|', '| ' + image('texture', 'enlarged texture') + ' | ' + image('icon', 'enlarged icon') + ' |']),
  'The model is painted with the collection styles in a single Box UV texture. The icon is drawn by hand in the same palette with a 1 px outline and shown enlarged 16 times with no smoothing. ' + (food ? 'Consuming it uses the vanilla `minecraft:food`, `minecraft:use_animation` and `minecraft:use_modifiers` components.' : 'The item uses vanilla item components only.'),
  '## Asset references',
  list(['| View | Files |', '| --- | --- |',
   `| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/${id}.png) |`,
   `| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [Texture](RP/textures/entity/${id}.png) |`]),
  'The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders. Live Bedrock testing is pending.'
 ].join('\n\n') + '\n')
}
