# Gilded Pyramid

![The Pharaoh Colossus calls the old gods of chaos in front of the pyramid](previews/gilded_pyramid.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Pharaoh Colossus](pharaoh_colossus/) | ![Pharaoh Colossus](pharaoh_colossus/previews/pharaoh_colossus-3d.png) | ![Pharaoh Colossus full animation](pharaoh_colossus/previews/pharaoh_colossus-all.gif) |
| [Apep Serpent](apep_serpent/) | ![Apep Serpent](apep_serpent/previews/apep_serpent-3d.png) | ![Apep Serpent full animation](apep_serpent/previews/apep_serpent-all.gif) |
| [Sha Stalker](sha_stalker/) | ![Sha Stalker](sha_stalker/previews/sha_stalker-3d.png) | ![Sha Stalker full animation](sha_stalker/previews/sha_stalker-all.gif) |
| [Ammit Devourer](ammit_devourer/) | ![Ammit Devourer](ammit_devourer/previews/ammit_devourer-3d.png) | ![Ammit Devourer full animation](ammit_devourer/previews/ammit_devourer-all.gif) |
| [Sekhmet Lioness](sekhmet_lioness/) | ![Sekhmet Lioness](sekhmet_lioness/previews/sekhmet_lioness-3d.png) | ![Sekhmet Lioness full animation](sekhmet_lioness/previews/sekhmet_lioness-all.gif) |
| [Serket Scorpion](serket_scorpion/) | ![Serket Scorpion](serket_scorpion/previews/serket_scorpion-3d.png) | ![Serket Scorpion full animation](serket_scorpion/previews/serket_scorpion-all.gif) |
| [Babi Baboon](babi_baboon/) | ![Babi Baboon](babi_baboon/previews/babi_baboon-3d.png) | ![Babi Baboon full animation](babi_baboon/previews/babi_baboon-all.gif) |
| [Pyramid Sandstone](pyramid_sandstone/) | ![Pyramid Sandstone](pyramid_sandstone/previews/pyramid_sandstone-3d.png) | ![Pyramid Sandstone](pyramid_sandstone/previews/pyramid_sandstone-3d.png) |
| [Hieroglyph Wall](hieroglyph_wall/) | ![Hieroglyph Wall](hieroglyph_wall/previews/hieroglyph_wall-3d.png) | ![Hieroglyph Wall](hieroglyph_wall/previews/hieroglyph_wall-3d.png) |
| [Faience Tile](faience_tile/) | ![Faience Tile](faience_tile/previews/faience_tile-3d.png) | ![Faience Tile](faience_tile/previews/faience_tile-3d.png) |
| [Lotus Column](lotus_column/) | ![Lotus Column](lotus_column/previews/lotus_column-3d.png) | ![Lotus Column](lotus_column/previews/lotus_column-3d.png) |
| [Sun Brazier](sun_brazier/) | ![Sun Brazier](sun_brazier/previews/sun_brazier-3d.png) | ![Sun Brazier](sun_brazier/previews/sun_brazier-3d.png) |
| [Golden Ankh](golden_ankh/) | ![Golden Ankh](golden_ankh/previews/golden_ankh-3d.png) | ![Golden Ankh](golden_ankh/previews/golden_ankh-3d.png) |
| [Scarab Amulet](scarab_amulet/) | ![Scarab Amulet](scarab_amulet/previews/scarab_amulet-3d.png) | ![Scarab Amulet](scarab_amulet/previews/scarab_amulet-3d.png) |
| [Canopic Jar](canopic_jar/) | ![Canopic Jar](canopic_jar/previews/canopic_jar-3d.png) | ![Canopic Jar](canopic_jar/previews/canopic_jar-3d.png) |
| [Date Flatbread](date_flatbread/) | ![Date Flatbread](date_flatbread/previews/date_flatbread-3d.png) | ![Date Flatbread](date_flatbread/previews/date_flatbread-3d.png) |
| [Bronze Khopesh](bronze_khopesh/) | ![Bronze Khopesh](bronze_khopesh/previews/bronze_khopesh-3d.png) | ![Bronze Khopesh](bronze_khopesh/previews/bronze_khopesh-3d.png) |

[Download Gilded Pyramid](gilded_pyramid.mcaddon) · [All collections](../README.md)

The collection holds a boss, six creatures it can summon, five building blocks and five modeled items.

## The sealed tomb

A king who feared thieves had a guardian carved from the pyramid's own sandstone and gave it a cursed sun for a heart. When the tomb is opened the [Pharaoh Colossus](pharaoh_colossus/) wakes, spreads its arms under the winged sun on its back and calls shadows of the gods of chaos. [Apep](apep_serpent/), the serpent who swallows the sun, raises its hood with the tail trailing behind. The [Sha Stalker](sha_stalker/), the beast of Set, runs ahead of the sandstorm. [Ammit](ammit_devourer/), with a crocodile head, a lion mane and a hippopotamus body, eats the hearts that fail the judgement. [Sekhmet](sekhmet_lioness/) carries a khopesh, the [Serket Scorpion](serket_scorpion/) guards the gold and [Babi](babi_baboon/), the bull of the baboons, pounds the floor of the dark.

The [scene](scene.mjs) uses the exported geometry, textures and animation poses of all seven creatures. The pyramids, obelisks, colonnade and sand are preview scenery. Run `node render.mjs --scene` from this directory to refresh the cover.

## Fight the guardian

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:pharaoh_colossus ~ ~ ~
/summon modelling:apep_serpent ~ ~ ~
/summon modelling:sha_stalker ~ ~ ~
/summon modelling:ammit_devourer ~ ~ ~
/summon modelling:sekhmet_lioness ~ ~ ~
/summon modelling:serket_scorpion ~ ~ ~
/summon modelling:babi_baboon ~ ~ ~
/event entity @e[type=modelling:pharaoh_colossus,c=1] modelling:death
```

All seven are hostile. They hunt players within 20 blocks, 32 for the colossus, and never attack each other. Each one uses a delayed melee attack, so the hit lands on the strike frame of its attack clip. The colossus has 320 health, a boss bar, full knockback resistance and fire immunity, and it ignores damage from its own minions. Every 16 seconds while it has a target within 24 blocks it can play its 3.2 second summoning and raise one group of minions in a circle around itself. Summoned minions vanish after 60 seconds.

| Creature | Health | Attack damage | Summoning |
| --- | ---: | ---: | --- |
| [Pharaoh Colossus](pharaoh_colossus/) | 320 | 14 | Boss |
| [Apep Serpent](apep_serpent/) | 40 | 6 | 1 per cast, weight 2 |
| [Sha Stalker](sha_stalker/) | 22 | 4 | 3 per cast, weight 3 |
| [Ammit Devourer](ammit_devourer/) | 46 | 7 | 1 per cast, weight 2 |
| [Sekhmet Lioness](sekhmet_lioness/) | 38 | 7 | 1 per cast, weight 1 |
| [Serket Scorpion](serket_scorpion/) | 28 | 5 | 2 per cast, weight 3 |
| [Babi Baboon](babi_baboon/) | 34 | 6 | 2 per cast, weight 2 |

Idle animation lives in the head, tail or crest while the guardian stays planted. Ammit takes low steps, and Apep undulates along the trailing tail without swinging its whole body. Babi’s tail arches upward near the rump and then hangs toward its tip. Pharaoh’s solid fists release vanilla sand dust during the slam; the offline preview approximates the effect. The walk of the jointed guardians plays by the distance they cover, so their feet hold the ground at any speed. Damage triggers a brief recoil. A fatal blow is intercepted before it lands, so the creature never takes the vanilla sideways flop. It stops moving, plays the full death clip, holds the final pose briefly, drops its loot and then despawns. The `modelling:death` event starts the same sequence on demand. The colossus drops a [Golden Ankh](golden_ankh/), [Scarab Amulets](scarab_amulet/), gold ingots and lapis lazuli. The others sometimes drop an amulet, a [Canopic Jar](canopic_jar/), [Date Flatbread](date_flatbread/) or a [Bronze Khopesh](bronze_khopesh/).

## Building the tomb

Raise the walls in [Pyramid Sandstone](pyramid_sandstone/) and set panels of [Hieroglyph Wall](hieroglyph_wall/) along the corridor. Pave the burial chamber in [Faience Tile](faience_tile/), hold up the hall with stacked [Lotus Columns](lotus_column/) and light it with a [Sun Brazier](sun_brazier/). The sandstone, hieroglyphs and faience are full cubes that tile on every side. The column segment is 12 pixels wide. The brazier emits light level 15. The blocks keep one fixed orientation.

The items use vanilla components only. Each one is a small box model that the hand holds through an attachable, with a 16 × 16 icon for the inventory.

```text
/give @s modelling:pyramid_sandstone
/give @s modelling:hieroglyph_wall
/give @s modelling:faience_tile
/give @s modelling:lotus_column
/give @s modelling:sun_brazier
/give @s modelling:golden_ankh
/give @s modelling:scarab_amulet
/give @s modelling:canopic_jar
/give @s modelling:date_flatbread
/give @s modelling:bronze_khopesh
```

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

```sh
npm ci --prefix ..
npm run build
npm test
```

[Models](models.mjs) lists the guardians with their combat stats, summons and loot. A jointed guardian has its own file in [rigs](rigs/), and the [guide](GUIDE.md) explains how to shape, paint, move and review one. [Blocks](blocks.mjs) defines the block geometry and their tiling surface patterns. [Items](items.mjs) defines the held models, their hold poses and icons. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube. [Motion](motion.mjs) sets the timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Brinebound tools. The [checks](check.mjs) cover the saved projects, the motion review, package links, texture bytes, UVs, animation tracks, behaviors, framing and GIF playback.

Offline previews use the exported rig and color texture. The turquoise eyes and red-orange suns use emissive alpha. They do not illuminate nearby blocks. Minecraft import, targeting, attack timing, summoning, loot and material response still need a live world test.
