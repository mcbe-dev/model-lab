import fs from 'node:fs'
import {products} from './models.mjs'
import {collectionTable,gallery} from '../motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const status='Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.'
write('README.md',`# Brinebound

![The keymaster and the salvage crew at a sunken gate](previews/brinebound.png)

${collectionTable(products)}

[Download Brinebound](brinebound.mcaddon) · [All collections](../README.md)

## The last lock

The salvage crew has found the gate to a drowned port. The lamplighter signals the keymaster while a little squid carries the reply. A crab guards the toll, and the lights beyond the gate could be jellyfish, mines or the teeth of an anglerfish.

The [scene](scene.mjs) uses the exported geometry, textures and animation poses of all seven creatures. The two jellyfish share the Rose Medusa rig. The gate, seabed and underwater lighting are preview scenery. Run \`node render.mjs --scene\` from this directory to refresh the cover.

## Meet the crew

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
\`\`\`

These are passive showcase entities. They breathe in water and air and use ground navigation. The floating rigs bob above the floor. Place them on a broad seabed with room for the arms. Each controller starts in idle. Movement plays the travel loop. At rest each creature has a chance to show its signature motion during the last 1.3 seconds of each eight-second cycle. Damage triggers a brief recoil. The bite, mine and treasure animations are visual only.

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

\`\`\`sh
npm ci
npm run build
npm test
\`\`\`

[Models](models.mjs) defines the silhouettes and joints. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube. [Motion](motion.mjs) sets the timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Meridian Vault tools. The [checks](check.mjs) cover the saved projects, package links, texture bytes, UVs, animation tracks, framing and GIF playback.

${status}`)
const rows=['| [Brinebound](brinebound/) | Seven copper-clad sea creatures and salvagers at a drowned gate. |']
for(const p of products){
 const {id,title,action,story,collision}=p,stem='previews/'+id+'-'
 const im=k=>'!['+title+' '+k+']('+stem+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 rows.push('| ['+title+'](brinebound/'+id+'/) | '+story+' |')
 write(id+'/README.md',`# ${title}

${story}

${im('3d')}

[Brinebound](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

${play}

\`\`\`text
${summon(id)}
\`\`\`

Give this passive rig room on the seabed. The collision box measures ${collision.width} blocks across and ${collision.height} blocks high. The \`${action}\` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction.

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
const index='../README.md'
const root=fs.readFileSync(index,'utf8').replace(/^\| .*?\]\(brinebound\/.*\r?\n/gm,'')
write(index,root.replace('| [Meridian Vault]',rows.join('\n')+'\n| [Meridian Vault]'))
