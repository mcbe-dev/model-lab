import fs from 'node:fs'
import {products} from './models.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const themes={brinebound:'Brinebound',meridian_vault:'Meridian Vault',void_hollow:'Void Hollow',moonglaze_court:'Moonglaze Court',cinder_foundry:'Cinder Foundry',aurora_caravan:'Aurora Caravan',bamboo_teahouse:'Bamboo Teahouse',stormpost_quay:'Stormpost Quay',treasure_trove:'Treasure Trove'}
const source=p=>p.theme==='treasure_trove'?'An original Treasure Trove design.':'Styled after [' +themes[p.theme]+'](../../'+p.theme+'/).'
const status='Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.'
const sequence='Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.'
write('README.md',`# Treasure Trove

![Twelve reward chests in a gold vault](previews/treasure_trove.png)

${collectionTable(products)}

[Download Treasure Trove](treasure_trove.mcaddon) · [All collections](../README.md)

## Reward chests

Treasure Trove gathers animated reward chests in one pack. Eight chests borrow the palette and motifs of the other collections and four are original treasure designs. Every chest shares one rig. The lid swings back past its stop, the loot rises out of the dark lining and the topper lifts and spins above it.

| Chest | Style | Loot | Topper |
| --- | --- | --- | --- |
${products.map(p=>'| ['+p.title+']('+p.id+'/) | '+themes[p.theme]+' | '+p.loot+' | '+p.top+' |').join('\n')}

The [scene](scene.mjs) uses the exported geometry, textures and poses of all twelve chests. The vault walls, floor and coin piles are preview scenery. Run \`node render.mjs --scene\` from this directory to refresh the cover.

## Open a chest

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
\`\`\`

${sequence}

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

\`\`\`sh
npm ci --prefix ..
npm run build
npm test
\`\`\`

[Models](models.mjs) defines the shared chest and each design. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube with a dark lining on the body top. [Motion](motion.mjs) sets the reward timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Brinebound tools. The [checks](check.mjs) cover the saved projects, package links, texture bytes, UVs, animation tracks, the interaction wiring, framing and GIF playback.

${status}`)
for(const p of products){
 const {id,title,story,collision}=p,stem='previews/'+id+'-'
 const im=k=>'!['+title+' '+k+']('+stem+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 write(id+'/README.md',`# ${title}

${story} ${source(p)}

${im('3d')}

[Treasure Trove](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

${play}

\`\`\`text
${summon(id)}
\`\`\`

The collision box measures ${collision.width} block across and ${collision.height} block high. The chest does not move or despawn. ${sequence}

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
