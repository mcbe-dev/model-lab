import fs from 'node:fs'
import {products} from './models.mjs'
import {levels} from './paint.mjs'
import {sentences} from './motion.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const status='Offline previews use the exported rig and textures. Glowstone, eyes, teeth, claws, tail and mane use emissive alpha. They do not illuminate nearby blocks. The tail flame in the GIFs is a drawn stand-in for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.'
const credit='The Foxhound follows a concept sheet by MCVinnyq. The geometry, texture and animation here are original work after that sheet. Ask the artist before publishing the pack outside this repository.'
write('README.md',`# Netherglow Wilds

![Foxhounds on the shore of a lava lake, one asleep on magma](previews/netherglow_wilds.png)

${collectionTable(products)}

[Download Netherglow Wilds](netherglow_wilds.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

Beasts that grew up between lava and glowstone. Their hide is the color of netherrack, glowstone is set into their backs and a fire burns in the mane. The collection starts with one creature, the [Foxhound](foxhound/), and the [guide](GUIDE.md) sets the palette, the materials and the rules for the ones that follow.

${credit}

## In the world

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
/event entity @e[type=modelling:foxhound,c=1] modelling:rest
/event entity @e[type=modelling:foxhound,c=1] modelling:wake
/event entity @e[type=modelling:foxhound,c=1] modelling:death
\`\`\`

| Creature | Health | Bite | Burn | Naps on |
| --- | ---: | ---: | ---: | --- |
${products.map(p=>'| ['+p.title+']('+p.id+'/) | '+p.combat.health+' | '+p.combat.damage+' | '+p.combat.burn+' | '+p.rest.map(b=>'`'+b+'`').join(', ')+' |').join('\n')}

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

\`\`\`sh
npm ci --prefix ..
npm run build
npm test
\`\`\`

[Models](models.mjs) lists the creatures with their combat numbers, resting blocks and loot. Each creature has its own file in [rigs](rigs/). [Paint](paint.mjs) holds the palette and packs the box UV islands. [Motion](motion.mjs) times the tail flame and the fading mane. The rig kit, [exporter](build.mjs), [renderer](render.mjs) and [checks](check.mjs) are adapted from the [Gilded Pyramid](../gilded_pyramid/). The [scene](scene.mjs) stages the exported rigs. Its blocks are preview scenery.

${status}`)
for(const p of products){
 const {id,title,story,collision,combat}=p,stem='previews/'+id+'-'
 const im=k=>'!['+title+' '+k+']('+stem+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel')),said=sentences(p)
 write(id+'/README.md',`# ${title}

${story}

${im('3d')}

[Netherglow Wilds](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

${id==='foxhound'?credit:''}

## In the world

${play}

\`\`\`text
${summon(id)}
/event entity @e[type=modelling:${id},c=1] modelling:rest
/event entity @e[type=modelling:${id},c=1] modelling:wake
/event entity @e[type=modelling:${id},c=1] modelling:death
\`\`\`

It hunts players within 16 blocks and has ${combat.health} health. The collision box measures ${collision.width} blocks across and ${collision.height} blocks high. Fire and lava do not hurt it, and it may path through lava. ${said.attack} The delayed attack deals ${combat.damage} damage ${Math.round(p.strike*100)} percent of the way through the clip, and ${combat.burn} fire damage follow 0.6 seconds later.

When nothing is around it looks for ${p.rest.map(b=>'`'+b+'`').join(' or ')} within 10 blocks and naps there for 24 seconds. ${said.settle} ${said.sleep} A player who comes too close ends the nap. ${said.wake} The mane fades through ${levels.length} textures over 1.2 seconds, driven by the \`modelling:resting\` property. The \`modelling:rest\` and \`modelling:wake\` events switch it by hand.

${said.death} The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The \`modelling:death\` event starts the same sequence on demand.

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

The editable project contains ${model.elements.filter(e=>e.type==='cube').length} cubes. Inspect the [geometry](RP/models/entity/${id}.geo.json), [burning texture](RP/textures/entity/${id}.png), [glowing texture](RP/textures/entity/${id}_dim1.png), [ash texture](RP/textures/entity/${id}_dim2.png), [clips](RP/animations/${id}.animation.json), [controller](RP/animation_controllers/${id}.json), [behavior](BP/entities/${id}.json) and [loot](BP/loot_tables/entities/${id}.json). The separate icon is for the gallery. The spawn egg uses two colors.

${status}`)
}
