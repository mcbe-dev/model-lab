import fs from 'node:fs'
import {products} from './models.mjs'
import {blocks} from './blocks.mjs'
import {items} from './items.mjs'
import {sentences} from './motion.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
process.chdir(import.meta.dirname)
const write=(file,text)=>fs.writeFileSync(file,text.trim()+'\n')
const summon=id=>'/summon modelling:'+id+' ~ ~ ~'
const status='Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.'
const play='Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.'
const boss=products.find(p=>p.boss)
const name=id=>products.find(p=>p.id===id).title
const summoned=p=>{const s=boss.summons.find(([id])=>id===p.id);return s[1]+' per cast, weight '+s[2]}
write('README.md',`# Gilded Pyramid

![The Pharaoh Colossus calls the old gods of chaos in front of the pyramid](previews/gilded_pyramid.png)

${collectionTable([...products,...blocks,...items])}

[Download Gilded Pyramid](gilded_pyramid.mcaddon) · [All collections](../README.md)

The collection holds a boss, six creatures it can summon, five building blocks and five modeled items.

## The sealed tomb

A king who feared thieves had a guardian carved from the pyramid's own sandstone and gave it a cursed sun for a heart. When the tomb is opened the [Pharaoh Colossus](pharaoh_colossus/) wakes, spreads its arms under the winged sun on its back and calls shadows of the gods of chaos. [Apep](apep_serpent/), the serpent who swallows the sun, raises its hood with the tail trailing behind. The [Sha Stalker](sha_stalker/), the beast of Set, runs ahead of the sandstorm. [Ammit](ammit_devourer/), with a crocodile head, a lion mane and a hippopotamus body, eats the hearts that fail the judgement. [Sekhmet](sekhmet_lioness/) carries a khopesh, the [Serket Scorpion](serket_scorpion/) guards the gold and [Babi](babi_baboon/), the bull of the baboons, pounds the floor of the dark.

The [scene](scene.mjs) uses the exported geometry, textures and animation poses of all seven creatures. The pyramids, obelisks, colonnade and sand are preview scenery. Run \`node render.mjs --scene\` from this directory to refresh the cover.

## Fight the guardian

${play}

\`\`\`text
${products.map(p=>summon(p.id)).join('\n')}
/event entity @e[type=modelling:pharaoh_colossus,c=1] modelling:death
\`\`\`

All seven are hostile. They hunt players within 20 blocks, 32 for the colossus, and never attack each other. Each one uses a delayed melee attack, so the hit lands on the strike frame of its attack clip. The colossus has ${boss.combat.health} health, a boss bar, full knockback resistance and fire immunity, and it ignores damage from its own minions. Every 16 seconds while it has a target within 24 blocks it can play its ${boss.lengths?.summon??3.2} second summoning and raise one group of minions in a circle around itself. Summoned minions vanish after 60 seconds.

| Creature | Health | Attack damage | Summoning |
| --- | ---: | ---: | --- |
${products.map(p=>'| ['+p.title+']('+p.id+'/) | '+p.combat.health+' | '+p.combat.damage+' | '+(p.boss?'Boss':summoned(p))+' |').join('\n')}

Idle animation lives in the head, tail or crest while the guardian stays planted. Ammit takes low steps, and Apep undulates along the trailing tail without swinging its whole body. Babi’s tail arches upward near the rump and then hangs toward its tip. Pharaoh’s solid fists release vanilla sand dust during the slam; the offline preview approximates the effect. The walk of the jointed guardians plays by the distance they cover, so their feet hold the ground at any speed. Damage triggers a brief recoil. A fatal blow is intercepted before it lands, so the creature never takes the vanilla sideways flop. It stops moving, plays the full death clip, holds the final pose briefly, drops its loot and then despawns. The \`modelling:death\` event starts the same sequence on demand. The colossus drops a [Golden Ankh](golden_ankh/), [Scarab Amulets](scarab_amulet/), gold ingots and lapis lazuli. The others sometimes drop an amulet, a [Canopic Jar](canopic_jar/), [Date Flatbread](date_flatbread/) or a [Bronze Khopesh](bronze_khopesh/).

## Building the tomb

Raise the walls in [Pyramid Sandstone](pyramid_sandstone/) and set panels of [Hieroglyph Wall](hieroglyph_wall/) along the corridor. Pave the burial chamber in [Faience Tile](faience_tile/), hold up the hall with stacked [Lotus Columns](lotus_column/) and light it with a [Sun Brazier](sun_brazier/). The sandstone, hieroglyphs and faience are full cubes that tile on every side. The column segment is 12 pixels wide. The brazier emits light level 15. The blocks keep one fixed orientation.

The items use vanilla components only. Each one is a small box model that the hand holds through an attachable, with a 16 × 16 icon for the inventory.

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

[Models](models.mjs) lists the guardians with their combat stats, summons and loot. A jointed guardian has its own file in [rigs](rigs/), and the [guide](GUIDE.md) explains how to shape, paint, move and review one. [Blocks](blocks.mjs) defines the block geometry and their tiling surface patterns. [Items](items.mjs) defines the held models, their hold poses and icons. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube. [Motion](motion.mjs) sets the timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Brinebound tools. The [checks](check.mjs) cover the saved projects, the motion review, package links, texture bytes, UVs, animation tracks, behaviors, framing and GIF playback.

${status}`)
for(const p of products){
 const {id,title,action,story,collision}=p,stem='previews/'+id+'-'
 const {death,...clips}=sentences(p),deeds=Object.values(clips)
 const im=k=>'!['+title+' '+k+']('+stem+k+'.png)'
 const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
 write(id+'/README.md',`# ${title}

${story}

${im('3d')}

[Gilded Pyramid](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

${play}

\`\`\`text
${summon(id)}
/event entity @e[type=modelling:${id},c=1] modelling:death
\`\`\`

${p.boss?'This is the boss of the collection. It shows a boss bar within 48 blocks, resists knockback and ignores fire and damage from its own minions.':'The colossus summons this creature. It also spawns from its own egg.'} It is hostile to players and has ${p.combat.health} health. The collision box measures ${collision.width} blocks across and ${collision.height} blocks high. ${deeds.join(' ')} The delayed attack deals ${p.combat.damage} damage ${Math.round(p.strike*100)} percent of the way through the clip.${p.boss?' The colossus can summon '+p.summons.map(([id,n])=>n+' × '+name(id)).join(', ')+'. Each group has its own weight and the shared cooldown is 16 seconds.':''} ${death} A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly, drops its loot and then despawns without the vanilla sideways flop. The \`modelling:death\` event starts the same sequence on demand.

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

The editable project contains ${model.elements.length} cubes. Inspect the [geometry](RP/models/entity/${id}.geo.json), [texture](RP/textures/entity/${id}.png), [clips](RP/animations/${id}.animation.json), [controller](RP/animation_controllers/${id}.json) and [behavior](BP/entities/${id}.json) and [loot](BP/loot_tables/entities/${id}.json). The separate icon is for the gallery. Spawn eggs use two colors.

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

[Gilded Pyramid](../README.md) · [Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [PNG icon](${id}.png)

## In the world

Enable both packs and run \`/give @s modelling:${id}\`. The model has ${n} ${n===1?'cube':'cubes'} in one bone. The block ${light?'emits light level '+light:'emits no light'}. Its collision box is ${solid.size.join(' × ')} pixels. It keeps one fixed orientation.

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

**${w} wide × ${h} high × ${d} deep** · ${model.elements.length} cubes · [Blockbench source](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Gilded Pyramid](../README.md)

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

The texture uses the tomb palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel dark outline.

## Try it in a world

Enable both packs and run the command below. This ${kind.toLowerCase()} item ${kind==='Tool'?'stacks to one':'stacks to 64'}${extra.length?' and uses '+extra.join(', ').replace(/, ([^,]*)$/,' and $1'):''}. ${kind==='Food'?'It restores five hunger points after a 1.6 second eating animation. ':''}${kind==='Tool'?'It is held like a tool and has no special behavior. ':''}It has no scripts.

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
