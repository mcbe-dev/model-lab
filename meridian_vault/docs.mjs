import {effects} from './combat.mjs'
import {spells} from './spells.mjs'
import {rotors} from './rotor.mjs'
import fs from 'node:fs'
import {products} from './models.mjs'
import {blocks} from './blocks.mjs'
import {items} from './items.mjs'
import {lengths,summaries} from './death.mjs'
import {collectionTable,gallery} from '../_motion/catalog.mjs'
import {clips as kartClips,actions as kartActions,actionIndex,nitroDeployed} from './karts.mjs'
process.chdir(import.meta.dirname)
function use(p){
 return {material:'Crafting material, stacks to '+p.stack,drink:'Drink, restores 4 hunger and can always be consumed',trinket:'Held trinket that hangs from the hand and does not stack'}[p.kind]
}
function kartNotes(p){
 const k=p.kart
 return `## Driving

Ride it like a horse and steer with the movement keys. The seat is ${k.bike?'the saddle behind the tank':'the open cockpit behind the steering wheel'}. Drive, steering, drift and actions are described in the [collection notes](../#driving-the-racers). The **${k.spinner}** is the spinning part. It turns slowly at idle and races when the engine revs.

| Action | Event | Property value |
| --- | --- | --- |
${kartActions.map(a=>'| '+a.replaceAll('_',' ')+' | `modelling:'+a+'` | '+actionIndex(a)+' |').join('\n')}

The booster and nitro canisters stow behind the bodywork until needed. Their exhaust uses teal and starlight-blue pixel particles with solid cores that fade near the end of each trail. The chassis stays still at rest and at steady speed. The item orb remains a moving part; tire dust, smoke and drift sparks use the built-in Bedrock particles. Offline tire previews use the vanilla atlas when cached and approximate particle motion. Steering, drift and drive previews show each layer on top of the forward drive. Booster, drift and item clips use a rear three-quarter view.

`
}
function deathNotes(){
 return ['| Entity | Death | Length |','| --- | --- | --- |',...products.map(p=>'| ['+p.title+']('+p.id+'/) | '+summaries[p.id]+' | '+lengths[p.id]+' s |')].join('\n')
}
fs.writeFileSync('README.md',`# Meridian Vault

![The eleven custodians beneath the brass meridian arch](previews/meridian_vault.png)

${collectionTable([...products,...blocks,...items])}

[Download all forty-one entities, five blocks and five items](meridian_vault.mcaddon) · [All collections](../README.md)

At the last sunset of each year, the vault loses one minute. The keeper turns the sky dial while a stag measures the light. A ray clears the charts, a crab repairs the clock, and a hare brings the missing page. The cantor rings the hour with blue fire.

During that minute the second watch awakens. The lens finds the lost star, the arbiter weighs its light, and the spindle turns the hourglass. The scribe adds a line to the ledger before the carillon rings the vault back into time.

Between watches the menagerie keeps the stacks. A hound with a planet on its tail howls at returning stars, and a tortoise carries the sundial. An owl in brass spectacles reads two shelves at once while a comet moth dusts the ceiling. A fox keeps time with its metronome tail and a lantern jelly lights the deep aisles. A beetle opens its wing cases on the hour dial, a ferret unrolls star charts, an ibis sounds the floor for hidden drawers, and a cog hedgehog rolls away when startled.

The stack keepers walk the lower galleries. A corgi sights the lamps with the sextant on its saddle, a dachshund rings the bells along its back and a bulldog braces the end of every shelf. A cat bats the astrolabe ring that hangs from its tail, a mole digs out lost ledgers and a candle snail carries the night's hour on its shell. A meerkat watches the dark aisles through its telescope, a lemur greets the morning lamps beneath three orbit rings, a squid with a gold nib writes the night log in the air and a wind-up bear marches in place until its key is wound.

The vault machines run themselves. A starlight lantern patrols the high stacks under its rotor and a twin-rotor lifter winches crates of ledgers to the top shelves. A card catalog rolls to whoever needs a card, a longcase clock hops on its piston to ring the hour, a chart skiff drifts along the map galleries on its stern fan and a small observatory walks to the open skylights on two brass legs.

The vault racers are kart-racer machines with a seat for a driver. The Orrery Racer is an open-wheeler with an orrery ring over its engine, the Ledger Roadster carries a hood of stacked ledgers and drawer-front doors, the Chronograph Kart wears a pocket watch for a nose and the Sextant Cycle is a motorbike built on a sextant frame with a swinging index arm. Each one hides a booster inside its engine that slides out only when it boosts.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each product also has a standalone download. Choose one installation per entity to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use spawn eggs or the summon and give commands below in a world with cheats enabled.

\`\`\`text
${products.map(p=>'/summon modelling:'+p.id+' ~ ~ ~').join('\n')}
${[...blocks,...items].map(p=>'/give @s modelling:'+p.id).join('\n')}
\`\`\`

Every custodian accepts the \`modelling:death\` event. It plays the full death clip, stops any spell in progress and then removes the entity. A fatal hit or \`/kill\` triggers the same event through a damage sensor, so health never reaches zero. The custodian never tips onto its side like a vanilla mob. It stops moving, wandering and casting, ignores further damage and plays the whole clip before it disappears. The body rests on the floor in its final pose.

\`\`\`text
/event entity @e[type=modelling:zenith_keeper,c=1] modelling:death
\`\`\`

${deathNotes()}

The keeper and cantor attack visible Survival and Adventure players within ten blocks outside Peaceful difficulty. The other thirty-nine entities remain passive. The floating poses use ground navigation. Each custodian performs its signature gesture during an idle window every eight seconds. The architecture in the scene is preview scenery.

## Driving the racers

Ride a racer like a horse and steer it with the movement keys. The racers never wander on their own. All motion is mechanical: suspension, steering, wheels, a spinning part and the hidden booster. Nothing lifts its nose or moves like a creature.

| Group | Clips | How it plays |
| --- | --- | --- |
| Drive states | idle, walk (forward), reverse | One state machine picks them from the signed ground speed. Every state clip reads the same wheel angle, so the wheels keep turning across every change of state. |
| Layers | steer_left, steer_right, squat, dive | Weighted overlays on top of the drive state. Steering follows the turn rate, squat follows acceleration and dive follows braking. Each weight eases in and out. |
| Drift layer | drift_left, drift_right | Its own controller. The clip restarts with every drift, so the effect builds from tire dust to electric sparks to crit debris. Entering and leaving blends over 0.3 s. |
| Actions | ${kartActions.join(', ')} | One-shot states. The show-off also plays by itself every twelve seconds while parked. |
| Reactions | hit, death | The house hit reaction and the death that ends on the floor. |

Trigger an action with its event, for example \`/event entity @e[type=modelling:orrery_racer,c=1] modelling:boost\`. The event sets the synced \`modelling:act\` property for the length of the clip. Layers fade out while an action plays and fade back in afterwards. Boost deploys the hidden booster for one short flame and retracts it. Nitro runs the same deploy and then raises a second stage of two canisters with fins and jets. Nitro fired during a boost starts ${nitroDeployed} s into its clip, where the booster is already out, so the unit never retracts in between. Spins, rolls and other whole turns end on full turns and blend the short way back to driving.

The racers also take \`modelling:death\` like every custodian. Riders are dismounted when it starts.

## Building with the blocks

Face the walls with [Archive Marble](archive_marble/) and pave the clock gallery with [Gear Tile](gear_tile/). Stack [Meridian Column](meridian_column/) drums into a colonnade, line the reading rooms with the [Star Scroll Shelf](star_scroll_shelf/) and light them with the [Blue Fire Brazier](blue_fire_brazier/), which emits light level 14. Archive Marble and Gear Tile repeat without seams on every face. The blocks keep one fixed orientation, and the shelf opens to the north.

## Carrying the items

The five items are small brass, vellum and starglass props held in the hand as 3D models. Each one keeps a flat 16 px icon for the inventory. [Brass Cog](brass_cog/), [Star Chart Vellum](star_chart_vellum/) and [Starglass Shard](starglass_shard/) are crafting materials that stack to 64. [Hourglass Cordial](hourglass_cordial/) is a drink that restores 4 hunger and can always be consumed. [Pocket Astrolabe](pocket_astrolabe/) is a held trinket that hangs from the hand and does not stack.

The items use vanilla components only. They have no crafting recipes, so take them from the creative inventory or with \`/give\`.

## Combat

Both guardians require the bundled behavior script using @minecraft/server 2.0.0. Watch the staff or censers charge before each strike. Move outside the attack area or break line of sight before impact. The casters lock their aim during a spell and wait at least two seconds after recovery. They do not damage blocks.

## Particle artwork

[PixelFX](https://github.com/patch-gg/pixelfx) revision 5294518ce7c72e48b6100a744596e0acf57f2826 provides fire/spirit-flame under the [MIT license](PIXELFX-LICENSE.txt). The [optional baker](bake-fire.mjs) samples 12 of 90 frames, crops 72 pixels square at (4, 26), and reduces the art to a turquoise 24 px flipbook at 10 fps. The embers use the same frames upside down. Normal builds read the [baked sheet](spirit_flame.png).

The [combat baker](bake-combat.mjs) samples transparent PixelFX frames for six impacts, two charges and two directional beams. Run \`node bake-combat.mjs\` with a sibling PixelFX checkout before rebuilding to regenerate the checked-in sheets. The staff gathers light and the censers draw runes until the first impact. Each hit plays a brief flare at the casting sockets. The clock at the target persists across all three pulses.

## Source and checks

Run \`npm ci\` at the repository root. Run \`npm run build\` and \`npm test\` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run \`node _motion/reels.mjs --check\` and \`node check-docs.mjs\` from the repository root.

Identical boxes share UVs by material and dimensions. The editable texture is opaque on painted pixels. The resource pack uses reduced alpha for emissive turquoise details. GIFs show sampled poses at 20 fps. The server tests simulate target acquisition, damage timing, cooldowns, dodges and cover. Live gameplay, material brightness and collision behavior remain unverified.
`)
function spinNotes({spins}){
 if(!spins)return ''
 const parts=Object.entries(spins).map(([name,s])=>'**'+name+'** ('+(s.radius?'rolls with the ground speed':[...new Set(Object.values(s.rate))].sort((a,b)=>Math.abs(a)-Math.abs(b)).map(v=>Math.abs(v)).filter((v,i,a)=>a.indexOf(v)===i).join(', ')+'°/s')+')')
 return `Parts that turn without end keep one running angle in game: ${parts.join(', ')}. Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

`
}
for(const {id,title,story,bones} of products){
 const img=k=>'!['+title+' '+k+'](previews/'+id+'-'+k+'.png)'
 const grid=(...keys)=>'| '+keys.map(img).join(' | ')+' |'
 fs.writeFileSync(id+'/README.md',`# ${title}

${story}${({
 aeon_spindle:' The hourglass advances half a turn at each inversion. All four states read the same angle, so recovery never winds it backward. The sand reads that angle too: it runs out of whichever bulb is above and gathers in the one below until the next inversion.',
 brass_carillon:' The posts and the roof stay fixed to the case. Each mallet swings on a jointed arm and meets the lip of the bell on the beat. Every strike starts a chord that runs along the pipes.',
 seraph_lens:' The pupil shifts and widens inside a turning dial. Two lids blink over the lens, and the six wings fold in front of it before they burst open.',
 archive_scribe:' The left hand carries the ledger and the right hand holds the quill, so the nib meets the page in every stroke. A leaf turns halfway through the inscribe gesture.'
})[id]??''}

${img('3d')}

[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Meridian Vault](../)

Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. This rig has ${bones.length} bones and ${bones.flatMap(b=>b.cubes).length} cubes.

${rotors[id]?`The **${rotors[id].bone}** turns continuously around the ${rotors[id].axis===2?'Z':'Y'} axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. During death it slows at a constant rate and stops after 1.4 s. The full reel uses the same clock across clip boundaries.

`:''}${spinNotes(products.find(q=>q.id===id))}${products.find(q=>q.id===id).kart?kartNotes(products.find(q=>q.id===id)):''}${spells[id]?`## Attacks

${id==='zenith_keeper'?'The astrolabe staff floats beside the keeper, which takes it in hand to aim the lance or to strike the floor for a pulse. The keeper alternates ranged casts and favors a pulse when threatened within three blocks.':'The rotating clock alternates three patterns. A cast locks on the initial target position.'}

| Skill | Impact times | Damage per hit | Pattern |
| --- | --- | --- | --- |
${spells[id].map(s=>'| '+s.key+' | '+s.hits.map(t=>t/20+' s').join(', ')+' | '+s.damage+' | '+s.description+' |').join('\n')}

[Server logic](BP/scripts/runtime.js) · [Attack areas](BP/scripts/spells.js)

Individual attack GIFs use a wider view with a sample target four blocks ahead. The full reel keeps a close view of the caster. A single animated ribbon follows each beam. The keeper fires from its chest gem. The ground stays clear during the windup.

## PixelFX attack textures

The previews below play at 20 fps. Each charge stretches to match its attack windup.

| Sheet | Animation |
| --- | --- |
${[...new Set(Object.values(effects(id)).map(e=>e.art))].map(k=>'| ['+k+'](RP/textures/particle/'+id+'_'+k+'.png) | !['+k+'](previews/'+id+'-fx-'+k+'.gif) |').join('\n')}

`:''}${gallery(id)}

${id==='vigil_cantor'?`## Spirit fire

| Wick | Censer flames |
| --- | --- |
${grid('wick','ember').replaceAll('.png','.gif')}

Three double-sided planes stand on the wick and on the coals of both censers. The [camera animation](RP/animations/vigil_cantor.animation.json) adjusts pitch and yaw relative to the entity. The [render controller](RP/render_controllers/vigil_cantor.json) selects one of twelve atlas frames per flame at 10 fps. Blockbench shows the first frame. Offline previews approximate the camera-facing orientation. Test the sides, overhead view and third-person camera in Bedrock.

The hands share the keeper's golden cast flare. Only the target receives the blue fire pillar.

`:''}## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
${grid('front','back','left')}
| Right | Top | Bottom |
${grid('right','top','bottom')}

## Artwork

| Editor texture | [32 px portrait](${id}.png) |
| --- | --- |
${grid('texture','icon')}

[Geometry](RP/models/entity/${id}.geo.json) · [Animation](RP/animations/${id}.animation.json) · [Emissive texture](RP/textures/entity/${id}.png) · [Behavior](BP/entities/${id}.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
`)
}

for(const p of blocks){
 const {id,title,story,bones,light,solid,category}=p
 const img=k=>'!['+title+' '+k+'](previews/'+id+'-'+k+'.png)'
 const grid=(...keys)=>'| '+keys.map(img).join(' | ')+' |'
 const cubes=bones.flatMap(b=>b.cubes).length
 const full=solid.size.every(n=>n===16)
 fs.writeFileSync(id+'/README.md',`# ${title}

${story}

${img('3d')}

[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Meridian Vault](../)

Enable both packs and run \`/give @s modelling:${id}\`. The block sits in the ${category} tab of the creative inventory. The model has ${cubes} ${cubes===1?'cube':'cubes'}. The block ${light?'emits light level '+light:'emits no light'} and ${full?'fills its cell':'has a collision box of '+solid.size.join(' × ')+' pixels'}.

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
${grid('front','back','left')}
| Right | Top | Bottom |
${grid('right','top','bottom')}

## Artwork

| Editor texture | [32 px icon](${id}.png) |
| --- | --- |
${grid('texture','icon')}

[Geometry](RP/models/blocks/${id}.geo.json) · [Texture](RP/textures/blocks/${id}.png) · [Behavior](BP/blocks/${id}.json)

The icon is a separate gallery asset. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
`)
}
for(const p of items){
 const {id,title,story,shape,pose,bones}=p
 const img=(k,alt)=>'!['+alt+'](previews/'+id+'-'+k+'.png)'
 const cubes=bones.flatMap(b=>b.cubes??[])
 const size=[0,1,2].map(k=>Math.round(Math.max(...cubes.map(c=>c.origin[k]+c.size[k]+(c.inflate??0)))-Math.min(...cubes.map(c=>c.origin[k]-(c.inflate??0)))))
 const tex=JSON.parse(fs.readFileSync(id+'/RP/models/entity/'+id+'.geo.json'))['minecraft:geometry'][0].description
 fs.writeFileSync(id+'/README.md',`# ${title}

${story} The model is ${shape}.

${img('3d','Three-quarter view of '+title)}

**${size[0]} wide × ${size[1]} high × ${size[2]} deep** · ${cubes.length} cubes · [Blockbench source](${id}.bbmodel) · [Standalone add-on](${id}.mcaddon) · [Meridian Vault](../)

${use(p)}. The item sits in the ${p.category} tab of the creative inventory.

## Hand poses

The attachable binds the model to the hand and uses one fixed \`hold\` pose per perspective. It is ${pose}. Both previews center the model to show its rotation about the grip before the player arm transform. The orange ring marks the grip point, where the fist closes.

| First person | Third person |
|:---:|:---:|
| ${img('hold-first','First-person grip')} | ${img('hold-third','Third-person grip')} |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ${img('front','Front')} | ${img('back','Back')} | ${img('left','Left')} |
| **Right** | **Top** | **Bottom** |
| ${img('right','Right')} | ${img('top','Top')} | ${img('bottom','Bottom')} |

## Texture and icon

| Model texture · ${tex.texture_width}×${tex.texture_height} | Inventory icon · 16×16 |
|:---:|:---:|
| ${img('texture','Enlarged model texture')} | ${img('icon','Enlarged icon')} |

## Try it in a world

Enable both packs and commands in a test world, then give yourself the item.

\`\`\`mcfunction
/give @s modelling:${id}
\`\`\`

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/${id}.json) → \`minecraft:icon\` → \`modelling_${id}\` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/${id}.png) |
| Held model | [Attachable](RP/attachables/${id}.json) → [Geometry](RP/models/entity/${id}.geo.json) + [Hand poses](RP/animations/${id}.animation.json) + [${tex.texture_width}×${tex.texture_height} texture](RP/textures/entity/${id}.png) |

The [collection tests](../check.mjs) check the pack references, the grip binding, UVs and previews. Live Bedrock testing is pending.
`)
}
