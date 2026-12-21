import fs from 'node:fs'
import {products} from './models.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const give=p=>'/give @s modelling:'+p.key.id
const themes={brinebound:'Brinebound',meridian_vault:'Meridian Vault',void_hollow:'Void Hollow',moonglaze_court:'Moonglaze Court',cinder_foundry:'Cinder Foundry',aurora_caravan:'Aurora Caravan',bamboo_teahouse:'Bamboo Teahouse',stormpost_quay:'Stormpost Quay',treasure_trove:'Treasure Trove'}
const source=p=>p.theme==='treasure_trove'?'An original Treasure Trove design.':'Styled after [' +themes[p.theme]+'](../../'+p.theme+'/).'
const status='Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.'
const sequence='Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.'
write('README.md',`# Treasure Trove

![Twelve reward chests in a gold vault](previews/treasure_trove.png)

${collectionTable(products)}

[Download Treasure Trove](treasure_trove.mcaddon) · [All collections](../README.md)

## Reward chests

Treasure Trove gathers animated reward chests in one pack. Eight chests borrow the palette and motifs of the other collections and four are original treasure designs. Every chest shares one rig. Each chest has its own key item. The key turns before the lid releases; then the loot rises out of the dark lining, with the topper following a beat later. The shell stays planted, and the hinge holds still in the closed and open states. The loot retracts before the lid reaches its seat.

| Chest | Style | Loot | Topper | Key |
| --- | --- | --- | --- | :---: |
${products.map(p=>'| ['+p.title+']('+p.id+'/) | '+themes[p.theme]+' | '+p.loot+' | '+p.top+' | !['+p.key.name+']('+p.id+'/previews/'+p.id+'-key.png) |').join('\n')}

The [scene](scene.mjs) uses the exported geometry, textures and poses of all twelve chests. The vault walls, floor and coin piles are preview scenery. Run \`node render.mjs --scene\` from this directory to refresh the cover.

## Open a chest

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
${products.map(p=>give(p)).join('\n')}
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
${give(p)}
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

| Box UV · ${model.resolution.width} × ${model.resolution.height} | Preview icon · 32 × 32 | ${p.key.name} · 16 × 16 |
|:---:|:---:|:---:|
| ${im('texture')} | ${im('icon')} | ${im('key')} |

The editable project contains ${model.elements.length} cubes. The key item uses the [sprite](RP/textures/items/${id}_key.png) and [definition](BP/items/${id}_key.json). Its 3D copy is the hidden \`key\` bone in the chest. Inspect the [geometry](RP/models/entity/${id}.geo.json), [texture](RP/textures/entity/${id}.png), [clips](RP/animations/${id}.animation.json), [controller](RP/animation_controllers/${id}.json) and [behavior](BP/entities/${id}.json). The separate icon is for the gallery. Spawn eggs use two colors.

${status}`)
}
