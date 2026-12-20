import fs from 'node:fs'
import {products} from './models.mjs'
import {blocks} from './blocks.mjs'
import {items} from './items.mjs'
import {deaths} from './motion.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const status='Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.'
write('README.md',`# Brinebound

![The keymaster and the salvage crew at a sunken gate](previews/brinebound.png)

${collectionTable([...products,...blocks,...items])}

[Download Brinebound](brinebound.mcaddon) · [All collections](../README.md)

The collection holds thirty-six creatures, five building blocks and five modeled items.

## The last lock

The salvage crew has found the gate to a drowned port. The lamplighter signals the keymaster while a little squid carries the reply. A crab guards the toll, an old turtle shelters under a dinghy hull and a moray keeps watch from a sunken cannon. A manta ray rings the hour with the bell on its tail, and the lights beyond the gate could be jellyfish, mines or the teeth of an anglerfish.

A second crew keeps the dock running. A terrier in a sou'wester stands watch, a gull bosun calls the shifts and an otter takes sightings with a brass sextant. A rat hauls messages in a corked bottle, a hermit crab lives in a rum keg and an old walrus guards the slipway with brass-capped tusks. A giant clam keeps the best pearl, a starfish carries the compass, a seahorse tows a spare anchor and a pufferfish keeps watch through a porthole monocle.

A third crew works the quay itself. A chocolate retriever brings the tow line ashore, a corgi patrols the pier in a life ring and an old bulldog skippers the harbor tug in a captain's cap. A sea lion balances a marker buoy for the crowd, a grey tabby keeps the galley free of mice and a puffin deckhand runs errands with sprats in its beak. Down in the tide pools a riveted lobster inspects the welds, a mudskipper peers through bronze-rimmed eyes, a sea slug ripples its coral tufts and a snail carries a diving bell for a shell.

The fourth crew is pure machinery, built in the mold of the Ember Rotor from [Cinder Foundry](../cinder_foundry/). A bilge pump flies itself on a striped rotor and works its handle to pump the puddles dry. A one-seat submarine cruises above the seabed and noses into a dive when its periscope spots something shiny. A tug rolls the quay on its own paddle wheels and toots from its funnel, a salvage winch trundles the wreck line and lowers its hook, a runaway channel buoy hops on a spring with its beacon spinning and an old diving bell strides about on two piston legs, venting bubbles from its crown. Each one keeps a single lit porthole for a face.

The [scene](scene.mjs) uses the exported geometry, textures and animation poses of all thirty-six creatures. The two jellyfish share the Rose Medusa rig. The gate, seabed and underwater lighting are preview scenery. Run \`node render.mjs --scene\` from this directory to refresh the cover.

## Meet the crew

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
/event entity @e[type=modelling:keel_turtle,c=1] modelling:death
\`\`\`

These are passive showcase entities. They breathe in water and air and use ground navigation. The floating rigs bob above the floor. Place them on a broad seabed with room for the arms. Each controller starts in idle. Movement plays the travel loop. At rest each creature has a chance to show its signature motion during the last 1.3 seconds of each eight-second cycle. Damage triggers a brief recoil. A fatal blow is intercepted before it lands, so the creature never takes the vanilla sideways flop. It stops moving, plays the full death clip, holds the final pose briefly and then despawns. The \`modelling:death\` event starts the same sequence on demand. The floaters sink to the seabed, the mine retracts its plungers and drops, the diver topples backwards, the otter tips onto its back, the clam rolls out its pearl, the sea lion rolls its buoy away, the corgi and the mudskipper roll onto their sides, the bell snail tips its bell over, the machines wind down their rotors, screws and beacons and topple onto their sides and the others lie down or slump where they stand. The bite, lunge, bell, mine, treasure, shake, call, hide, swing, compass, puff, sextant, bellow, pearl, sniff, tug, wiggle, salute, balance, snip, flap, stretch, hop, ripple, hide, pump, dive, toot, haul, flash and vent animations are visual only.

## Building the port

Clad the gate in [Verdigris Plating](verdigris_plating/) and lay a deck of [Wreck Planks](wreck_planks/). Edge the seabed with [Coral Ledges](coral_ledge/), stack a [Salvage Crate](salvage_crate/) or two on the deck and hang a [Diving Lantern](diving_lantern/) by the lock. The plating and planks are full cubes that tile on every side. The ledge is a half-height slab with coral that does not collide. The lantern emits light level 14. The blocks keep one fixed orientation.

The salvagers carry [Sea Pearls](sea_pearl/), [Tarnished Doubloons](tarnished_doubloon/) and [Verdigris Scrap](verdigris_scrap/) as trade goods, eat [Hardtack](hardtack/) on long shifts and haul wreckage with the [Salvage Hook](salvage_hook/). The items use vanilla components only. Each one is a small box model that the hand holds through an attachable, with a 16 × 16 icon for the inventory.

\`\`\`text
${[...blocks,...items].map(p=>'/give @s modelling:'+p.id).join('\n')}
\`\`\`

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

\`\`\`sh
npm ci --prefix ..
npm run build
npm test
\`\`\`

[Models](models.mjs) defines the silhouettes and joints. [Blocks](blocks.mjs) defines the block geometry and their tiling surface patterns. [Items](items.mjs) defines the held models, their hold poses and icons. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube. [Motion](motion.mjs) sets the timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Meridian Vault tools. The [checks](check.mjs) cover the saved projects, package links, texture bytes, UVs, animation tracks, framing and GIF playback.

${status}`)
for(const p of products){
 const {id,title,action,story,collision}=p,stem='previews/'+id+'-'
 const im=k=>'!['+title+' '+k+']('+stem+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 write(id+'/README.md',`# ${title}

${story}

${im('3d')}

[Brinebound](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

${play}

\`\`\`text
${summon(id)}
/event entity @e[type=modelling:${id},c=1] modelling:death
\`\`\`

Give this passive rig room on the seabed. The collision box measures ${collision.width} blocks across and ${collision.height} blocks high. The \`${action}\` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction.${p.note?' '+p.note:p.wheel?' The carriage rolls level on four separate wheels. Each wheel makes two full turns per one-second travel loop, about 2.7 blocks of rolling, while only the moray sways gently in the muzzle.':''} ${deaths[id][1]} A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The \`modelling:death\` event starts the same sequence on demand.

${gallery(id)}

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ${im('front')} | ${im('back')} | ${im('left')} |
| Right | Top | Bottom |
| ${im('right')} | ${im('top')} | ${im('bottom')} |

## Surface and silhouette

| Box UV · ${model.resolution.width} × ${model.resolution.height} | Preview icon · 32 × 32 |
|:---:|:---:|
| ${im('texture')} | ${im('icon')} |

The editable project contains ${model.elements.length} cubes. Inspect the [geometry](RP/models/entity/${id}.geo.json), [texture](RP/textures/entity/${id}.png), [clips](RP/animations/${id}.animation.json), [controller](RP/animation_controllers/${id}.json) and [behavior](BP/entities/${id}.json). The separate icon is for the gallery. Spawn eggs use two colors.

${status}`)
}

const pixels=p=>p.bones[0].cubes.length
for(const p of blocks){
 const {id,title,story,light,solid,pick}=p
 const im=k=>'!['+title+' '+k+'](previews/'+id+'-'+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 const n=pixels(p)
 write(id+'/README.md',`# ${title}

${story}

${im('3d')}

[Brinebound](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

Enable both packs and run \`/give @s modelling:${id}\`. The model has ${n} ${n===1?'cube':'cubes'} in one bone. The block ${light?'emits light level '+light:'emits no light'}. Its collision box is ${solid.size.join(' × ')} pixels${pick?' and the selection box also covers the coral':''}. It keeps one fixed orientation.

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ${im('front')} | ${im('back')} | ${im('left')} |
| Right | Top | Bottom |
| ${im('right')} | ${im('top')} | ${im('bottom')} |

## Surface and silhouette

| Box UV · ${model.resolution.width} × ${model.resolution.height} | Preview icon · 32 × 32 |
|:---:|:---:|
| ${im('texture')} | ${im('icon')} |

Inspect the [geometry](RP/models/blocks/${id}.geo.json), [texture](RP/textures/blocks/${id}.png) and [behavior](BP/blocks/${id}.json). The block uses the terrain atlas and the opaque render method. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.`)
}
const pose=v=>'['+v.join(', ')+']'
for(const p of items){
 const {id,title,story,kind,components,hold,grip}=p
 const extra=Object.keys(components).map(k=>'`'+k+'`')
 const im=(k,alt)=>'!['+alt+'](previews/'+id+'-'+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 const cubes=p.bones[1].cubes,lo=[0,1,2].map(i=>Math.min(...cubes.map(c=>c.origin[i]))),hi=[0,1,2].map(i=>Math.max(...cubes.map(c=>c.origin[i]+c.size[i])))
 const [w,h,d]=hi.map((v,i)=>Math.ceil(v-lo[i]))
 write(id+'/README.md',`# ${title}

${story}

${im('3d','Three-quarter view of '+title)}

**${w} wide × ${h} high × ${d} deep** · ${model.elements.length} cubes · [Blockbench source](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Brinebound](../README.md)

## Hand poses

The attachable binds the \`grip_root\` bone to the hand slot and plays one fixed \`hold\` pose per perspective. The grip point sits at ${pose(grip)}. The first-person pose turns the model by ${pose(hold.first.rotation)} degrees and the third-person pose by ${pose(hold.third.rotation)} degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ${im('hold-first','First-person grip')} | ${im('hold-third','Third-person grip')} |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ${im('front','Front')} | ${im('back','Back')} | ${im('left','Left')} |
| **Right** | **Top** | **Bottom** |
| ${im('right','Right')} | ${im('top','Top')} | ${im('bottom','Bottom')} |

## Texture and icon

| Model texture · ${model.resolution.width} × ${model.resolution.height} | Inventory icon · 16 × 16 |
|:---:|:---:|
| ${im('texture','Enlarged box UV texture')} | ${im('icon','Enlarged icon')} |

The texture uses the crew palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel outline in a dark tone of the neighboring material.

## Try it in a world

Enable both packs and run the command below. This ${kind.toLowerCase()} item ${kind==='Tool'?'stacks to one':'stacks to 64'}${extra.length?' and uses '+extra.join(', ').replace(/, ([^,]*)$/,' and $1'):''}. ${kind==='Food'?'It restores four hunger points after a 1.6 second eating animation. ':''}${kind==='Tool'?'It is held like a tool and has no special behavior. ':''}It has no scripts.

\`\`\`text
/give @s modelling:${id}
\`\`\`

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/${id}.png) |
| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [Texture](RP/textures/entity/${id}.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.`)
}
