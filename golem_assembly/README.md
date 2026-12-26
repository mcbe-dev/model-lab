# Golem Assembly

![Ten golems lined up on a stone court](previews/golem_assembly.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Tidewreck Golem](tidewreck_golem/) | ![Tidewreck Golem](tidewreck_golem/previews/tidewreck_golem-3d.png) | ![Tidewreck Golem full animation](tidewreck_golem/previews/tidewreck_golem-all.gif) |
| [Orrery Golem](orrery_golem/) | ![Orrery Golem](orrery_golem/previews/orrery_golem-3d.png) | ![Orrery Golem full animation](orrery_golem/previews/orrery_golem-all.gif) |
| [Riftstone Golem](riftstone_golem/) | ![Riftstone Golem](riftstone_golem/previews/riftstone_golem-3d.png) | ![Riftstone Golem full animation](riftstone_golem/previews/riftstone_golem-all.gif) |
| [Porcelain Golem](porcelain_golem/) | ![Porcelain Golem](porcelain_golem/previews/porcelain_golem-3d.png) | ![Porcelain Golem full animation](porcelain_golem/previews/porcelain_golem-all.gif) |
| [Furnace Golem](furnace_golem/) | ![Furnace Golem](furnace_golem/previews/furnace_golem-3d.png) | ![Furnace Golem full animation](furnace_golem/previews/furnace_golem-all.gif) |
| [Glacier Golem](glacier_golem/) | ![Glacier Golem](glacier_golem/previews/glacier_golem-3d.png) | ![Glacier Golem full animation](glacier_golem/previews/glacier_golem-all.gif) |
| [Steamer Golem](steamer_golem/) | ![Steamer Golem](steamer_golem/previews/steamer_golem-3d.png) | ![Steamer Golem full animation](steamer_golem/previews/steamer_golem-all.gif) |
| [Airmail Golem](airmail_golem/) | ![Airmail Golem](airmail_golem/previews/airmail_golem-3d.png) | ![Airmail Golem full animation](airmail_golem/previews/airmail_golem-all.gif) |
| [Sandstone Golem](sandstone_golem/) | ![Sandstone Golem](sandstone_golem/previews/sandstone_golem-3d.png) | ![Sandstone Golem full animation](sandstone_golem/previews/sandstone_golem-all.gif) |
| [Glowstone Golem](glowstone_golem/) | ![Glowstone Golem](glowstone_golem/previews/glowstone_golem-3d.png) | ![Glowstone Golem full animation](glowstone_golem/previews/glowstone_golem-all.gif) |

[Download Golem Assembly](golem_assembly.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

One golem for each themed collection, all built to the same simple plan: a block with an eye slot, a square nose, two loose arms and a single topper. Color, pattern and topper come from the home collection. Five of them walk on their fists and five hover. The [guide](GUIDE.md) sets the plan and lists the steps to add another one.

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:tidewreck_golem ~ ~ ~
/summon modelling:orrery_golem ~ ~ ~
/summon modelling:riftstone_golem ~ ~ ~
/summon modelling:porcelain_golem ~ ~ ~
/summon modelling:furnace_golem ~ ~ ~
/summon modelling:glacier_golem ~ ~ ~
/summon modelling:steamer_golem ~ ~ ~
/summon modelling:airmail_golem ~ ~ ~
/summon modelling:sandstone_golem ~ ~ ~
/summon modelling:glowstone_golem ~ ~ ~
/event entity @e[family=golem_assembly] modelling:rest
/event entity @e[family=golem_assembly] modelling:wake
/event entity @e[family=golem_assembly] modelling:death
```

Golems attack monsters within 12 blocks and leave players alone until they are hit. Interact with a golem to power it down and again to wake it up. A hit wakes it as well.

| Golem | Home collection | Movement | Health | Damage |
| --- | --- | --- | ---: | ---: |
| [Tidewreck Golem](tidewreck_golem/) | [Brinebound](../brinebound/) | Walks on its fists | 60 | 9 |
| [Orrery Golem](orrery_golem/) | [Meridian Vault](../meridian_vault/) | Hovers | 40 | 6 |
| [Riftstone Golem](riftstone_golem/) | [Void Hollow](../void_hollow/) | Hovers | 40 | 6 |
| [Porcelain Golem](porcelain_golem/) | [Moonglaze Court](../moonglaze_court/) | Walks on its fists | 45 | 9 |
| [Furnace Golem](furnace_golem/) | [Cinder Foundry](../cinder_foundry/) | Walks on its fists | 60 | 9 |
| [Glacier Golem](glacier_golem/) | [Aurora Caravan](../aurora_caravan/) | Hovers | 40 | 6 |
| [Steamer Golem](steamer_golem/) | [Bamboo Teahouse](../bamboo_teahouse/) | Walks on its fists | 50 | 8 |
| [Airmail Golem](airmail_golem/) | [Stormpost Quay](../stormpost_quay/) | Hovers | 40 | 6 |
| [Sandstone Golem](sandstone_golem/) | [Gilded Pyramid](../gilded_pyramid/) | Walks on its fists | 60 | 9 |
| [Glowstone Golem](glowstone_golem/) | [Netherglow Wilds](../netherglow_wilds/) | Hovers | 40 | 6 |

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

```sh
npm ci --prefix ..
npm run build
npm test
```

[Models](models.mjs) lists the golems with their combat numbers and loot. Each golem has its own file in [rigs](rigs/) with its palette, boxes and topper. The [shared plan](rigs/golem.mjs) holds the body and all nine clips, and the [surface rules](rigs/paints.mjs) paint the panels and the eye slot. [Paint](paint.mjs) packs the box UV islands and dims the light. The rig kit, [exporter](build.mjs), [renderer](render.mjs) and [checks](check.mjs) are adapted from the [Netherglow Wilds](../netherglow_wilds/). The [scene](scene.mjs) stages the exported rigs. Its blocks are preview scenery.

Offline previews use the exported rig and textures. Eyes, lamps, crystals and fire use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, powering down by hand and movement still need a live world test.
