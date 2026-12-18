# Meridian Vault

![The six custodians beneath the brass meridian arch](previews/meridian_vault.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Zenith Keeper](zenith_keeper/) | ![Zenith Keeper](zenith_keeper/previews/zenith_keeper-3d.png) | ![Zenith Keeper full animation](zenith_keeper/previews/zenith_keeper-all.gif) |
| [Solstice Hart](solstice_hart/) | ![Solstice Hart](solstice_hart/previews/solstice_hart-3d.png) | ![Solstice Hart full animation](solstice_hart/previews/solstice_hart-all.gif) |
| [Escapement Crab](escapement_crab/) | ![Escapement Crab](escapement_crab/previews/escapement_crab-3d.png) | ![Escapement Crab full animation](escapement_crab/previews/escapement_crab-all.gif) |
| [Equinox Ray](equinox_ray/) | ![Equinox Ray](equinox_ray/previews/equinox_ray-3d.png) | ![Equinox Ray full animation](equinox_ray/previews/equinox_ray-all.gif) |
| [Vellum Hare](vellum_hare/) | ![Vellum Hare](vellum_hare/previews/vellum_hare-3d.png) | ![Vellum Hare full animation](vellum_hare/previews/vellum_hare-all.gif) |
| [Vigil Cantor](vigil_cantor/) | ![Vigil Cantor](vigil_cantor/previews/vigil_cantor-3d.png) | ![Vigil Cantor full animation](vigil_cantor/previews/vigil_cantor-all.gif) |

[Download all six entities](meridian_vault.mcaddon) · [All collections](../README.md)

At the last sunset of each year, the vault loses one minute. The keeper turns the sky dial while a stag measures the light. A ray clears the charts, a crab repairs the clock, and a hare brings the missing page. The cantor rings the hour with blue fire.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each product also has a standalone download. Choose one installation per entity to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use spawn eggs or the summon commands below in a world with cheats enabled.

```text
/summon modelling:zenith_keeper ~ ~ ~
/summon modelling:solstice_hart ~ ~ ~
/summon modelling:escapement_crab ~ ~ ~
/summon modelling:equinox_ray ~ ~ ~
/summon modelling:vellum_hare ~ ~ ~
/summon modelling:vigil_cantor ~ ~ ~
```

The keeper and cantor attack visible Survival and Adventure players within ten blocks outside Peaceful difficulty. The other four entities remain passive. The floating poses use ground navigation. Each custodian performs its signature gesture during an idle window every eight seconds. The architecture in the scene is preview scenery.

## Combat

Both guardians require the bundled behavior script using @minecraft/server 2.0.0. Watch the staff or censers charge before each strike. Move outside the attack area or break line of sight before impact. The casters lock their aim during a spell and wait at least two seconds after recovery. They do not damage blocks.

## Particle artwork

[PixelFX](https://github.com/patch-gg/pixelfx) revision 5294518ce7c72e48b6100a744596e0acf57f2826 provides fire/spirit-flame under the [MIT license](PIXELFX-LICENSE.txt). The [optional baker](bake-fire.mjs) samples 12 of 90 frames, crops 72 pixels square at (4, 26), and reduces the art to a turquoise 24 px flipbook at 10 fps. The embers use the same frames upside down. Normal builds read the [baked sheet](spirit_flame.png).

The [combat baker](bake-combat.mjs) samples transparent PixelFX frames for six impacts, two charges and two directional beams. Run `node bake-combat.mjs` with a sibling PixelFX checkout before rebuilding to regenerate the checked-in sheets. The staff gathers light and the censers draw runes until the first impact. Each hit plays a brief flare at the casting sockets. The clock at the target persists across all three pulses.

## Source and checks

Run `npm ci`, `npm run build` and `npm test` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run `node motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.

Identical boxes share UVs by material and dimensions. The editable texture is opaque on painted pixels. The resource pack uses reduced alpha for emissive turquoise details. GIFs show sampled poses at 20 fps. The server tests simulate target acquisition, damage timing, cooldowns, dodges and cover. Live gameplay, material brightness and collision behavior remain unverified.
