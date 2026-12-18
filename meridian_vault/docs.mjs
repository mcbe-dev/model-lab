import {rotors} from './rotor.mjs'
import fs from 'node:fs'
import {products} from './models.mjs'
import {collectionTable,gallery} from '../motion/catalog.mjs'
process.chdir(import.meta.dirname)
fs.writeFileSync('README.md',`# Meridian Vault

![The six custodians beneath the brass meridian arch](previews/meridian_vault.png)

${collectionTable(products)}

[Download all six entities](meridian_vault.mcaddon) · [All collections](../README.md)

At the last sunset of each year, the vault loses one minute. The keeper turns the sky dial while a stag measures the light. A ray clears the charts, a crab repairs the clock, and a hare brings the missing page. The cantor rings the hour with blue fire.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each product also has a standalone download. Choose one installation per entity to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use spawn eggs or the summon commands below in a world with cheats enabled.

\`\`\`text
${products.map(p=>'/summon modelling:'+p.id+' ~ ~ ~').join('\n')}
\`\`\`

These are passive wandering entities. The floating poses use ground navigation. Each custodian performs its signature gesture during an idle window every eight seconds. The architecture in the scene is preview scenery.

## Particle artwork

[PixelFX](https://github.com/patch-gg/pixelfx) revision 5294518ce7c72e48b6100a744596e0acf57f2826 provides fire/spirit-flame under the [MIT license](PIXELFX-LICENSE.txt). The [optional baker](bake-fire.mjs) samples 12 of 90 frames, crops 72 pixels square at (4, 26), and reduces the art to a turquoise 24 px flipbook at 10 fps. The embers use the same frames upside down. Run it with a sibling PixelFX checkout. Normal builds read the [baked sheet](spirit_flame.png).

## Source and checks

Run \`npm ci\`, \`npm run build\` and \`npm test\` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run \`node motion/reels.mjs --check\` and \`node check-docs.mjs\` from the repository root.

Identical boxes share UVs by material and dimensions. The editable texture is opaque on painted pixels. The resource pack uses reduced alpha for emissive turquoise details. GIFs show sampled poses at 20 fps. Live gameplay, material brightness and collision behavior remain unverified.
`)
for(const {id,title,story,bones} of products){
 const img=k=>'!['+title+' '+k+'](previews/'+id+'-'+k+'.png)'
 const grid=(...keys)=>'| '+keys.map(img).join(' | ')+' |'
 fs.writeFileSync(id+'/README.md',`# ${title}

${story}

${img('3d')}

[Standalone add-on](${id}.mcaddon) · [Blockbench project](${id}.bbmodel) · [Meridian Vault](../)

Enable both packs and run \`/summon modelling:${id} ~ ~ ~\`. This passive rig has ${bones.length} bones and ${bones.flatMap(b=>b.cubes).length} cubes.

${rotors[id]?`The **${rotors[id].bone}** turns continuously around the ${rotors[id].axis===2?'Z':'Y'} axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. The full reel uses the same clock across clip boundaries.

`:''}${gallery(id)}

${id==='vigil_cantor'?`## Spirit fire

| Wick | Hanging embers |
| --- | --- |
${grid('wick','ember').replaceAll('.png','.gif')}

The [wick](RP/particles/vault_wick.particle.json) and [ember](RP/particles/vault_ember.particle.json) billboards attach to three locators. The editor project contains the physical rig and locators. The resource pack supplies the fire. Offline previews sample the same two sprite sheets.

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
