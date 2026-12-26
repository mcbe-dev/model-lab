import fs from 'node:fs'
import {products} from './models.mjs'
import {levels} from './paint.mjs'
import {fade} from './motion.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const theme=p=>'['+p.rig.theme.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')+'](../'
const status='Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.'
const said={
 stomp:{
  move:'It stands on its base and walks like a person on crutches: the fists plant, the body swings through, lands, and the fists reach out again. The walk and the run play by the distance covered, so the fists hold the ground at any speed.',
  attack:'It raises both fists over its head and slams them down together.',
  settle:'It draws the fists in, drops the shutters one after the other and goes dark.',
  wake:'It shakes itself, opens the shutters and pushes up on both fists.',
  death:'It shudders, the light goes out, both arms drop off and the topper rolls away in front of it.'},
 float:{
  move:'It hovers five units over the ground. The arms swing against each other in the walk and stream behind it in the run.',
  attack:'It spreads its arms, winds up and spins once around with both fists out.',
  settle:'It sinks to the ground, tucks in its arms and drops the shutters one after the other.',
  wake:'It shakes itself, opens the shutters, lifts off and lets the arms swing out.',
  death:'It shudders, the light goes out and it falls to the ground. Both arms drop off and the topper rolls away in front of it.'}
}
const travel={stomp:'Walks on its fists',float:'Hovers'}
write('README.md',`# Golem Assembly

![Ten golems lined up on a stone court](previews/golem_assembly.png)

${collectionTable(products)}

[Download Golem Assembly](golem_assembly.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

One golem for each themed collection, all built to the same simple plan: a block with an eye slot, a square nose, two loose arms and a single topper. Color, pattern and topper come from the home collection. Five of them walk on their fists and five hover. The [guide](GUIDE.md) sets the plan and lists the steps to add another one.

## In the world

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
/event entity @e[family=golem_assembly] modelling:rest
/event entity @e[family=golem_assembly] modelling:wake
/event entity @e[family=golem_assembly] modelling:death
\`\`\`

Golems attack monsters within 12 blocks and leave players alone until they are hit. Interact with a golem to power it down and again to wake it up. A hit wakes it as well.

| Golem | Home collection | Movement | Health | Damage |
| --- | --- | --- | ---: | ---: |
${products.map(p=>'| ['+p.title+']('+p.id+'/) | '+theme(p)+p.rig.theme+'/) | '+travel[p.rig.style]+' | '+p.combat.health+' | '+p.combat.damage+' |').join('\n')}

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

\`\`\`sh
npm ci --prefix ..
npm run build
npm test
\`\`\`

[Models](models.mjs) lists the golems with their combat numbers and loot. Each golem has its own file in [rigs](rigs/) with its palette, boxes and topper. The [shared plan](rigs/golem.mjs) holds the body and all nine clips, and the [surface rules](rigs/paints.mjs) paint the panels and the eye slot. [Paint](paint.mjs) packs the box UV islands and dims the light. The rig kit, [exporter](build.mjs), [renderer](render.mjs) and [checks](check.mjs) are adapted from the [Netherglow Wilds](../netherglow_wilds/). The [scene](scene.mjs) stages the exported rigs. Its blocks are preview scenery.

${status}`)
for(const p of products){
 const {id,title,story,collision,combat}=p,stem='previews/'+id+'-',text=said[p.rig.style]
 const im=k=>'!['+title+' '+k+']('+stem+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 write(id+'/README.md',`# ${title}

${story}

${im('3d')}

[Golem Assembly](../README.md) · ${theme(p)}../${p.rig.theme}/) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

${play}

\`\`\`text
${summon(id)}
/event entity @e[type=modelling:${id},c=1] modelling:rest
/event entity @e[type=modelling:${id},c=1] modelling:wake
/event entity @e[type=modelling:${id},c=1] modelling:death
\`\`\`

${text.move} ${p.rig.habit}

It has ${combat.health} health${p.rig.fireproof?', does not burn':''} and attacks monsters within 12 blocks. The collision box measures ${collision.width} blocks across and ${collision.height} blocks high. ${text.attack} The delayed attack deals ${combat.damage} damage ${Math.round(p.strike*100)} percent of the way through the clip.

Interact with it to power it down and again to wake it up. ${text.settle} ${text.wake} The light fades through ${levels.length} textures in ${fade===1?'one second':fade+' seconds'}, driven by the \`modelling:resting\` property. The \`modelling:rest\` and \`modelling:wake\` events switch it by command.

${text.death} The fatal blow is intercepted, so the rig stops moving, ignores further damage, plays the full clip, drops its loot and then despawns without the vanilla sideways flop. The \`modelling:death\` event starts the same sequence on demand.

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

The editable project contains ${model.elements.filter(e=>e.type==='cube').length} cubes. Inspect the [geometry](RP/models/entity/${id}.geo.json), [lit texture](RP/textures/entity/${id}.png), [fading texture](RP/textures/entity/${id}_dim1.png), [dark texture](RP/textures/entity/${id}_dim2.png), [clips](RP/animations/${id}.animation.json), [controller](RP/animation_controllers/${id}.json), [behavior](BP/entities/${id}.json) and [loot](BP/loot_tables/entities/${id}.json). The separate icon is for the gallery. The spawn egg uses two colors.

${status}`)
}
