import fs from 'node:fs'
import {products} from './models.mjs'
process.chdir(import.meta.dirname)
const code=s=>'\x60'+s+'\x60'
const commands=lines=>'\x60\x60\x60mcfunction\n'+lines.join('\n')+'\n\x60\x60\x60'
for(const p of products){
 const {id,title,mob,description,attack,light}=p,dir='../'+id+'/',src=JSON.parse(fs.readFileSync(dir+id+'.bbmodel'))
 const img=k=>'!['+title+' '+k+'](previews/'+id+'-'+k+(['summon','idle','attack','hit','death','walk','run','jump','fly'].includes(k)?'.gif)':'.png)')
 const list=['# '+title,description,img('3d'),
  '[Blockbench project]('+id+'.bbmodel) · [Individual add-on]('+id+'.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../void_hollow/)',
  src.elements.length+' cubes · '+src.outliner.length+' bone'+(mob?'s':'')+' · '+src.resolution.width+'×'+src.resolution.height+' atlas · [32×32 gallery icon]('+id+'.png)']
 if(mob)list.push('## Animation gallery',attack,
  '| Idle · 3.2 s | Attack · 1.6 s |\n|:---:|:---:|\n| '+img('idle')+' | '+img('attack')+' |\n| **Hit · 0.5 s** | **Death · 0.95 s** |\n| '+img('hit')+' | '+img('death')+' |',
  '### Summon · 1.2 s',img('summon'),
  'The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.',
  '## Movement',
  id==='gloom_moth'?'The wings beat faster in flight and the tails follow with a delay.':id==='rift_skitter'?'The skitter alternates two tripods and folds its legs in the air.':'The sentinel counterbalances each heavy step with the opposite fist. Its feet stay close to the ground.',
  ...src.animations.slice(5).map(a=>img(a.name.split('.').pop())),
  'Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.')
 list.push('## Test in Bedrock','Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.')
 if(mob){
  const target='@e[type=modelling:'+id+',c=1]'
  list.push(commands(['/summon modelling:'+id+' ~ ~ ~4','/event entity '+target+' modelling:attack','/damage '+target+' 1']),
  'Run one command at a time. The attack plays on request. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.')
 }else list.push(commands(['/give @s modelling:'+id,'/setblock ~ ~ ~3 modelling:'+id+' keep']),
 'This single-cell decoration has light level '+light+'. '+(id==='eye_reliquary'?'A solid collision box covers the pedestal.':'Players can walk through it.')+' It can be placed manually and does not generate in terrain.')
 list.push('## Six views at rest','| Front | Back | Left |\n|:---:|:---:|:---:|\n| '+img('front')+' | '+img('back')+' | '+img('left')+' |\n| **Right** | **Top** | **Bottom** |\n| '+img('right')+' | '+img('top')+' | '+img('bottom')+' |','## Texture and gallery icon',
 '| Enlarged atlas | Enlarged icon |\n|:---:|:---:|\n| '+img('texture')+' | '+img('icon')+' |',
 'Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.',
 'Source generation and validation are shared across [Void Hollow](../void_hollow/). Preserve manual edits before running the generator.')
 fs.writeFileSync(dir+'README.md',list.join('\n\n')+'\n')
}
const links=products.map(p=>'| ['+p.title+'](../'+p.id+'/) | '+(p.mob?'Entity':'Block')+' | '+p.description+' |').join('\n')
const text=['# Void Hollow','A floating basalt garden beneath the Void Watcher. Ivory horns, violet eyes and amethyst seams recur in the creatures and their habitat.',
 '![The garden with the Void Watcher above the shrine](previews/void_hollow.png)',
 '**[Download the six-product add-on](void_hollow.mcaddon)** · [Existing Void Watcher](../void_watcher/) · [Repository](../README.md)',
 'The scene uses the six exported models and the existing Void Watcher as a scale reference. The island, star field and accent lighting are gallery scenery. The combined add-on contains the six new products. Install the separate Watcher pack to summon it as well.',
 '## Field guide','![Three creatures and three decorations](previews/lineup.png)',
 '| Product | Type | Field notes |\n| --- | --- | --- |\n'+links,
 '## Portal crossings','![Arrival and return at full size](previews/portals.gif)',
 'The eye cracks at 0.10 seconds and goes dark at 0.25 seconds. Secondary markings fail one tick later. The body sags and sinks through the open rift. The summon clip keeps the eyes intact. The creatures use the [Void Watcher palette](../void_watcher/palette.mjs) for chipped obsidian and violet eyes. The [surface patterns](surface.mjs) give each material a different highlight shape. Spawn on solid ground so it conceals the lower part of the rig as it crosses the portal.',
 '## Attack studies','![Bite, dive and twin slam](previews/attacks.gif)',
 'Each creature has summon, idle, attack, hit and death clips plus movement specific to its rig. The individual galleries include every animation, all six views and the editable project. Attacks play on command. The collection does not implement combat AI, damage from attacks or natural world generation.',
 '## Set up a test world',
 'Import the combined add-on and enable its behavior pack and resource pack. Use a separate world for individual packs to avoid duplicate identifiers. Enable commands and run these lines separately in an open area.',
 commands(['/summon modelling:rift_skitter ~-3 ~ ~5','/summon modelling:gloom_moth ~ ~ ~6','/summon modelling:hollow_sentinel ~3 ~ ~5','/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:attack',...products.slice(3).map(p=>'/give @s modelling:'+p.id)]),
 '## Atlases and icons','![Enlarged pixel textures in field guide order](previews/atlases.png)','![Gallery icons in field guide order](previews/icons.png)',
 '## Rebuild and verification',
 'Use Node.js 22 or later from this directory. Run '+code('npm ci')+', then '+code('npm run build')+' to regenerate the six sibling directories and their previews. The generator overwrites generated assets. Save manual changes first. The scene reads the existing Void Watcher geometry, texture and idle clip. Run '+code('node docs.mjs')+' to regenerate the galleries and '+code('npm test')+' to validate packs, embedded artwork, UV bounds, keyframe parity and GIF timings.',
 'The gallery is rendered from exported geometry with offline lighting. Game import, actual block lighting, collision and entity behavior have not been tested in Bedrock.']
fs.writeFileSync('README.md',text.join('\n\n')+'\n')
const home=fs.readFileSync('../README.md','utf8')
const rows=['| [Void Hollow](void_hollow/) | Six-product collection with a combined add-on and a floating garden diorama. |',...products.map(p=>'| ['+p.title+']('+p.id+'/) | '+p.description+' |')].join('\n')
if(!home.includes('](void_hollow/)'))fs.writeFileSync('../README.md',home.replace('| --- | --- |',m=>m+'\n'+rows))
