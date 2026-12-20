import {spells} from './combat.mjs'
import {gallery,collectionTable} from '../_motion/catalog.mjs'
import fs from 'node:fs'
import {products} from './models.mjs'
import {items,blockRules} from './blocks.mjs'
import {models} from './held.mjs'
import {corners} from '../_build/depth.mjs'
import {karts} from './karts.mjs'
import {kartDocs} from './kart-docs.mjs'
process.chdir(import.meta.dirname)
const code=s=>'\x60'+s+'\x60'
const commands=lines=>'\x60\x60\x60mcfunction\n'+lines.join('\n')+'\n\x60\x60\x60'
const lore={
 rift_wyrmling:'Before the star fell, the wyrmlings kept the ledges warm with short bursts of violet fire. The pale buds on their wings will grow into long hooked spars.',
 eclipse_seed:'Each new engine starts as a seed with twelve square teeth. It learns to hold its orbit by following the larger machine around the shrine.',
 rift_wyrm:'The Wyrm nested beneath the island long before the star fell. It swallowed the hottest fragment. Each breath now opens another fissure, and its wings scatter molten shards over the garden.',
 eclipse_engine:'The shrine once used twelve counterweights to keep the island afloat. When the star broke, they locked around its darkest fragment. The machine now mistakes every returning spark for a fault to erase.',
 rift_skitter:'When a Rift Cluster cracks, the skitter is first on the scene. It pries loose the glowing chips with its tusks and hides them under a shelf. Shardbacks know to look there first.',
 gloom_moth:'Violet crystals trace the veins of its wings. With each visit to a Duskcap it brushes violet pollen onto the next, lighting a path through the garden.',
 hollow_sentinel:'The Sentinel keeps its fists raised until it hears the right knock. Three taps from a Duskcap Bun are enough to let a crystal caravan past.',
 duskcap_bun:'The first bun to hear a crystal fall drums three times on the basalt. Its stolen mushroom cap muffles the echo, so a Sentinel can tell which tunnel to open.',
 lantern_kit:'A kit dips its brush into a patch of glowing spores before setting out. Young Shardbacks follow that violet tip all the way to the shrine.',
 shardback:'It sleeps under a Skitter shelf until a loose crystal takes root in its shell. When the crystal starts to hum, the long walk to the Eye Reliquary begins.',
 starfin:'Once the shrine wakes, Starfin swims up through the dark with the last spark balanced on its brow. A single beat of its tail sends the spark back into the sky.',
 moon_owlet:'From the highest basalt column, the owlet listens for the note missing from the shrine. When a Shardback arrives with the right crystal, it calls Starfin down.',
 rift_cluster:'The garden began where a fallen star split the basalt. Each new crystal carries a single note of the song that once held the island aloft.',
 duskcap:'At dusk the gills open and the spores catch in passing fur. Kits leave with bright tails. Buns sometimes leave with the entire cap.',
 eye_reliquary:'At the center of the garden, crystal notes ring together on this carved pedestal. When the last note sounds, the crystal in its dish lights up and releases a spark.',
 hollow_basalt_bricks:'The Sentinels cut these bricks from the island’s own floor. Every path to the shrine is paved with them, and the owlet columns are stacked from the same courses.',
 starvein_basalt:'Where the star struck, its light ran into the cracks of the basalt and set there. Lay the blocks side by side and the seams join into one long vein.',
 duskmoss_soil:'Duskmoss grows only where crystal dust settles. The garden’s mushrooms, moths and buns all depend on this thin violet carpet.',
 crystal_lantern:'Lantern Kits refill these lanterns with fresh shards each dusk. A lit row of them is how a Shardback finds its way to the shrine.',
 basalt_hound:'The hound walks the shrine paths every night. The crystal tag on its collar rings when a new shard falls, and the hound follows the sound until it finds it.',
 geode_corgi:'A corgi sleeps on the warmest crystal bed it can find. Over many nights a few shards take root along its back, and it guards them more jealously than any bone.',
 rift_newt:'Newts live in the narrow seams where the island cracked. They follow the faint heat of the fallen star and surface wherever a new crystal pushes through.',
 prism_beetle:'Prism Beetles polish their horns against Rift Clusters. A beetle that catches the moonlight just right throws a violet band across the garden, and the moths gather in it.',
 star_jelly:'Star Jellies rose out of the hollow the night the star fell. They drift where the old island once floated and pulse in time with the Eye Reliquary.',
 hollow_bat:'Bats roost under the floating ledges and listen for falling crystals. Their echoes map every tunnel, and the Sentinels trust them more than any lantern.',
 quill_hedgehog:'A hedgehog grows a new crystal quill for every shard it carries home. The oldest ones glow so brightly that they sleep in burrows to keep the moths away.',
 gloom_toad:'At dusk the toads sing from the planters. Each throat sac rings a different note, and together they try to match the song the star lost.',
 veil_ray:'The ray glides across the island edge where the dark is deepest. Its cape catches the drifting crystal dust and carries it back over the garden.',
 shard_crow:'Crows pick loose shards out of the old basalt walls and stack them on the columns. Owlets complain about the noise, but the stacks mark every safe path home.',
 crater_pug:'A pug once fell asleep inside the Eye Reliquary and woke up with a crystal bead on its tail. It still snores in tune with the shrine.',
 dusk_dachshund:'Dachshunds fit into the narrow terrace paths where no hound can turn around. They carry lost shards back in their long jaws, one at a time.',
 crystal_snail:'Each crystal on the snail’s whorl marks a night it spent beside a Rift Cluster. The oldest snails carry enough to light their own path.',
 moss_ram:'Rams graze the duskmoss on the highest terraces. When two of them clash horns the sound carries all the way to the Sentinels.',
 void_mole:'Moles loosen the soil under the planters so new shards can root. A pink nose in the moss means the next crop is close.',
 eclipse_lynx:'The lynx walks the top of the garden walls and never misses a step. Bats leave the ledges when its ear tufts twitch.',
 basalt_crab:'Crabs sort the pebbles in the dark pools under the ledges. The ones with the most crystals on their shells win the best rocks.',
 rift_heron:'Herons stand in the dark pools for hours, waiting for a falling crystal to ripple the water. Their stilt legs never seem to get wet.',
 crystal_dragonfly:'Dragonflies hatch in the pools where crystal dust settles. Their wings ring faintly, and the toads try to sing along.',
 shard_stag:'A stag sheds its crystal antlers once a year. The Sentinels set the fallen tines along the paths as markers for the night walk.',
 lens_copter:'The Sentinels hung lamp boxes along the ledges to light the night walk. One of them grew a rotor and started following the moths instead.',
 halo_beacon:'Beacons float over the shrine paths after dark. The halo only slows when a Shardback reaches the Eye Reliquary, then speeds up again for the walk home.',
 geode_auger:'Augers bore new seams wherever the island cracks. Every geode they bring up rides on the front deck until a Shard Crow claims it.',
 duskmoss_mower:'The mowers keep the duskmoss short on the terraces so the buns can find dropped shards. Kits ride in the catcher bag when nobody is looking.',
 lamp_unicycle:'A unicycle carries a lit lamp along the narrowest garden wall. It keeps its balance pole level even when the lynx walks the same wall.',
 gyre_top:'The tops were wound up to keep the shrine floor polished. They have been spinning since the star fell, and none of them has tipped over yet.',
 basalt_planter:'Duskcap Buns tend these troughs on the terraces. A shard planted in duskmoss sends up new shoots before the next moonrise.'
}
for(const p of products){
 const {id,title,mob,description,attack,light}=p,dir=id+'/',src=JSON.parse(fs.readFileSync(dir+id+'.bbmodel'))
 const img=k=>'!['+title+' '+k+'](previews/'+id+'-'+k+'.png)'
 const list=['# '+title,description,lore[id],img('3d'),
  '[Blockbench project]('+id+'.bbmodel) · [Individual add-on]('+id+'.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)',
  src.elements.filter(e=>e.type==='cube').length+' cubes · '+(src.outliner.length+src.outliner.flatMap(g=>g.children.filter(c=>c.name)).length)+' bone'+(mob?'s':'')+' · '+src.resolution.width+'×'+src.resolution.height+' atlas · [32×32 gallery icon]('+id+'.png)']
 if(mob)list.push('The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.','### Low light',img('night'),'Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.')
 if(p.adult||p.young){
  const other=products.find(q=>p.young?q.id===p.family:q.family===id)
  const count=q=>q.bones.reduce((n,b)=>n+b.cubes.length,0)
  list.push(p.young?'This juvenile retains the original '+other.title+' geometry and texture. Bedrock displays it at one third scale. The gallery camera frames it independently. See the [adult form](../'+other.id+'/).':
   'At rest the adult stands about '+(id==='rift_wyrm'?'7.1':'7.35')+' blocks tall. Its '+count(p)+' body cubes exclude projectiles, portal parts and eye overlays. The ['+other.title+'](../'+other.id+'/) has '+count(other)+' body cubes.')
 }
 if(mob)list.push(gallery(id),'## Combat and summoning',attack,
  p.boss?'Both attacks charge for 2 seconds and recover by 4 seconds.':'The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.',
  '**'+spells[p.family??id][0]+'** · '+({
   fan:'Rift shards form a fan before spreading out in flight.',
   split:'Paired bolts curve apart and converge in front of the caster.',
   pulse:'Three pulses follow one another along a rising and falling path.',
   arc:'The charges rise in staggered arcs and descend together across a broad front.',
   helix:'The charges circle the eye and spiral forward in sequence.',
   beam:'Three rings align and channel a violet beam through the eye.'
  })[spells[p.family??id][1]],
  (p.boss?'The death clip runs for 3.2 seconds. ':'The death clip runs for 2.4 seconds. ')+'The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.',
  '## Movement',
  p.movement?p.movement:id==='gloom_moth'?'The wings beat faster in flight and the tails follow with a delay.':id==='rift_skitter'?'The skitter alternates two tripods and folds its legs in the air.':'The sentinel counterbalances each heavy step with the opposite fist. Its feet stay close to the ground.',
  'Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.')
 list.push('## Test in Bedrock','Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.')
 if(mob){
  const target='@e[type=modelling:'+id+',c=1]'
  list.push(commands(['/summon modelling:'+id+' ~ ~ ~'+(p.boss?14:4),'/event entity '+target+' modelling:attack','/event entity '+target+' modelling:ranged','/damage '+target+' 1','/event entity '+target+' modelling:death']),
  'Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.')
 }else{
  const rule=blockRules[id]
  list.push(commands(['/give @s modelling:'+id,'/setblock ~ ~ ~3 modelling:'+id+' keep']),
  rule?.collision===true?'This full building block tiles seamlessly with copies of itself on every side. It is solid, blocks light'+(light?' and gives off light level '+light:'')+'. It is listed under Construction in the creative inventory, can be placed manually and does not generate in terrain.':
  'This single-cell decoration has light level '+light+'. '+(rule?'A collision box covers its body, and it is listed under Construction in the creative inventory.':'Players can walk through it.')+' It can be placed manually and does not generate in terrain.')
 }
 list.push('## Six views at rest','| Front | Back | Left |\n|:---:|:---:|:---:|\n| '+img('front')+' | '+img('back')+' | '+img('left')+' |\n| **Right** | **Top** | **Bottom** |\n| '+img('right')+' | '+img('top')+' | '+img('bottom')+' |','## Texture and gallery icon',
 '| Enlarged atlas | Enlarged icon |\n|:---:|:---:|\n| '+img('texture')+' | '+img('icon')+' |',
 'Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.',
 'Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.')
 fs.writeFileSync(dir+'README.md',list.join('\n\n')+'\n')
}
for(const item of items){
 const {id,title}=item,{hold,grip}=models[id](),img=(k,alt)=>'!['+title+' '+alt+'](previews/'+id+'-'+k+'.png)'
 const {bones}=JSON.parse(fs.readFileSync(id+'/RP/models/entity/'+id+'.geo.json'))['minecraft:geometry'][0]
 const points=bones.flatMap(b=>b.cubes??[]).flatMap(corners),cubes=bones.reduce((n,b)=>n+(b.cubes?.length??0),0)
 const extent=k=>Math.round(Math.max(...points.map(p=>p[k]))-Math.min(...points.map(p=>p[k])))
 const tex=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel')).resolution
 const parts=[item.hand?'`minecraft:hand_equipped`':'',item.food?'`minecraft:food` (nutrition '+item.food.nutrition+', saturation modifier '+item.food.saturation_modifier+(item.food.can_always_eat?', can always be eaten':'')+'), `minecraft:use_animation` ('+item.anim+') and `minecraft:use_modifiers` (1.6 seconds)':''].filter(Boolean)
 const tilt=hold.third[1][0]
 const files='[Item](BP/items/'+id+'.json) → `minecraft:icon` → `modelling_'+id+'` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/'+id+'.png)'
 fs.writeFileSync(id+'/README.md',['# '+title,item.description,img('3d','three-quarter view'),
  '**'+extent(0)+' wide × '+extent(1)+' high × '+extent(2)+' deep** · '+cubes+' cubes · '+tex.width+'×'+tex.height+' texture · [Blockbench project]('+id+'.bbmodel) · [Individual add-on]('+id+'.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)',
  '## Use',item.use,
  'The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` ('+item.stack+')'+(parts.length?', '+parts.join(' and '):'')+'. It is listed in the '+item.category[0].toUpperCase()+item.category.slice(1)+' tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.',
  '## Hand poses',
  'An attachable replaces the flat sprite in both hands with the modeled prop. The `grip_root` bone sits at the '+grip+' and binds to the item slot. '+(tilt?'In third person the prop leans '+tilt+'° forward from the fist, like a held tool.':'In third person the prop stays upright in the hand.')+' First person uses its own fixed pose. Both previews apply only the grip rotation, before the player arm transform, and center the prop.',
  '| First person | Third person |\n|:---:|:---:|\n| '+img('hold-first','first-person grip')+' | '+img('hold-third','third-person grip')+' |',
  '## Six views','| Front | Back | Left |\n|:---:|:---:|:---:|\n| '+img('front','front')+' | '+img('back','back')+' | '+img('left','left')+' |\n| **Right** | **Top** | **Bottom** |\n| '+img('right','right')+' | '+img('top','top')+' | '+img('bottom','bottom')+' |',
  '## Texture and icon',
  '| Model texture · '+tex.width+'×'+tex.height+' | Inventory icon · 16×16 |\n|:---:|:---:|\n| '+img('texture','used area of the model texture')+' | '+img('icon','enlarged inventory icon')+' |',
  'The model texture is painted with the same basalt, violet crystal and ivory styles as the blocks and creatures. The preview enlarges the used corner of the sheet. The 16×16 inventory icon is drawn at native resolution from the same palette with a one-texel outline in a dark tone of its main material and enlarged 16 times.',
  '## Test in Bedrock','Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.',
  commands(['/give @s modelling:'+id]),
  'The held model uses one fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game appearance and behavior remain unverified.',
  '## Asset references','| View | Files |\n| --- | --- |\n| Inventory | '+files+' |\n| Held prop | [Attachable](RP/attachables/'+id+'.json) → [Geometry](RP/models/entity/'+id+'.geo.json) + [Hand poses](RP/animations/'+id+'.animation.json) + ['+tex.width+'×'+tex.height+' texture](RP/textures/entity/'+id+'.png) |',
  'Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator.'].join('\n\n')+'\n')
}
kartDocs()
const members=[{id:'void_watcher',title:'Void Watcher',mob:true},...products.filter(p=>p.mob),...karts,...products.filter(p=>!p.mob)]
const table=[...members,...items]
const text=['# Void Hollow',
 '![Two bosses tower over a floating basalt garden around the Eye Reliquary](previews/void_hollow.png)',
 '**[Download Void Hollow 1.11.0](void_hollow.mcaddon)** · Twenty-nine creatures, two juveniles, two bosses, four racing karts, eight blocks and five items · [Repository](../README.md)',
 '## The night the star fell',
 'A star struck the garden and broke into singing crystals. The island has drifted a little lower every night since. High above the shrine, the Void Watcher sends its four satellites out to search for the missing notes.',
 'Listen for three quick knocks. A bun has found a shard. The Sentinel opens the path, a fox lights the way, and a tortoise carries the humming stone home. When the Eye Reliquary finally sings in tune, a little whale will take the first new star back to the sky.',
 'Two sentries stand between the garden and the sky. Rift Wyrm carries a burning fragment in its throat. Eclipse Engine has trapped a second shard inside its lens. Every time the dragon exhales, the machine fires at the light.',
 'Ten newer residents share the garden. A hound and a corgi patrol the paths, a newt and a beetle work the basalt seams, and a hedgehog, a toad and a crow gather shards. A jelly, a bat and a ray keep watch from the air.',
 'Ten more followed the light. A pug and a dachshund join the patrols, a mole and a snail tend the planters, a ram, a lynx and a stag roam the terraces, a crab and a heron work the dark pools, and a dragonfly skims the crystals.',
 'Rift Wyrmlings shelter in the lee of the dragon’s wings. Eclipse Seeds trail the turning lens. Each juvenile uses its own summon identifier and appears at one third of the original model scale.',
 'Four racing machines run laps around the terraces. Rift Racer, Geode Buggy and Halo Roadster are open-seat karts, and Shard Cycle is a motorbike. Each one hides a booster in its engine bay and two nitro canisters in its side pods.',
 '## Inhabitants and landmarks',collectionTable(table),
 'Open a name for its story, editable model, individual clips and test commands. Blocks and items show the same still in both columns. The island and its lighting belong to the concept scene.',
 '## Building the Hollow',
 'Hollow Basalt Bricks, Starvein Basalt and Duskmoss Soil are full building blocks whose faces tile seamlessly. Crystal Lantern and Basalt Planter dress paths and terraces. All five use the same basalt, violet crystal and ivory ramps as the creatures.',
 '## Held items',
 'The five items keep 16×16 inventory icons and vanilla components. In the hand each one shows a modeled prop through an attachable: Star Shard, Owlet Feather, Duskcap Skewer, Gloom Nectar and Crystal Tuning Fork.',
 '## Set up a test world',
 'Only the central eye closes. The pupil contracts into a violet line as the lids close. On arrival the drawings play in reverse and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Violet markings on the shell, satellites, crystals and wings carry energy. Their three fading pulses use resource pack texture swaps. Blockbench shows the eyelid motion, while the GIFs also simulate those texture changes.',
 'Enable both packs from the combined add-on in a Bedrock 1.21.90 or later test world. Use standalone add-ons in separate worlds to avoid duplicate identifiers. Enable commands and run each line separately on a solid floor so the ground conceals the portal crossing.',
 commands([...members.filter(p=>p.mob&&!p.boss).map((p,i)=>'/summon modelling:'+p.id+' ~'+(i%3*4-4||'')+' ~ ~'+(4+4*Math.floor(i/3))),'/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:attack','/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:ranged','/summon modelling:rift_wyrmling ~-5 ~ ~32','/summon modelling:eclipse_seed ~5 ~ ~32','/summon modelling:rift_wyrm ~-10 ~ ~40','/summon modelling:eclipse_engine ~10 ~ ~40',...members.filter(p=>!p.mob).map(p=>'/give @s modelling:'+p.id),...items.map(p=>'/give @s modelling:'+p.id)]),
 'Use an open area with at least 16 blocks of overhead clearance. The dragon spans about 14 blocks across its wings. The engine measures about 7.4 blocks across its outer teeth. Use the individual pages for both attack commands and the full timed death event.',
 'The story describes the garden. The add-on provides summonable animation studies, placeable blocks and held items. Attacks play on command. There is no automatic quest, pathfinding, outgoing attack damage or terrain generation.',
 '## Rebuild and verification',
 '[Void Hollow art and animation guide](GUIDE.md) · Shared silhouette, pixel palette, emission masks, animation timings and review procedure.',
 'Use Node.js 22 or later. Install dependencies at the repository root with '+code('npm ci')+', then '+code('npm run build')+' in this directory to regenerate all fifty product directories and their previews. The generator overwrites generated assets. Save manual changes first. All creature renderers use the external particle cache described in its README. Run '+code('node docs.mjs')+' to regenerate the galleries and '+code('npm test')+' to validate packs, embedded artwork, UV bounds, keyframe parity and GIF timings.',
 'The gallery is rendered from exported geometry with offline lighting. Game import, actual block lighting, collision and entity behavior have not been tested in Bedrock.']
fs.writeFileSync('README.md',text.join('\n\n')+'\n')
