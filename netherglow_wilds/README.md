# Netherglow Wilds

![Foxhounds on the shore of a lava lake, one asleep on magma](previews/netherglow_wilds.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Foxhound](foxhound/) | ![Foxhound](foxhound/previews/foxhound-3d.png) | ![Foxhound full animation](foxhound/previews/foxhound-all.gif) |

[Download Netherglow Wilds](netherglow_wilds.mcaddon) · [Art guide](GUIDE.md) · [All collections](../README.md)

Beasts that grew up between lava and glowstone. Their hide is the color of netherrack, glowstone is set into their backs and a fire burns in the mane. The collection starts with one creature, the [Foxhound](foxhound/), and the [guide](GUIDE.md) sets the palette, the materials and the rules for the ones that follow.

The Foxhound follows a concept sheet by MCVinnyq. The geometry, texture and animation here are original work after that sheet. Ask the artist before publishing the pack outside this repository.

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn egg or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers. Set the difficulty to Easy or higher, because hostile creatures are removed on Peaceful.

```text
/summon modelling:foxhound ~ ~ ~
/event entity @e[type=modelling:foxhound,c=1] modelling:rest
/event entity @e[type=modelling:foxhound,c=1] modelling:wake
/event entity @e[type=modelling:foxhound,c=1] modelling:death
```

| Creature | Health | Bite | Burn | Naps on |
| --- | ---: | ---: | ---: | --- |
| [Foxhound](foxhound/) | 24 | 4 | 2 | `minecraft:magma` |

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

```sh
npm ci --prefix ..
npm run build
npm test
```

[Models](models.mjs) lists the creatures with their combat numbers, resting blocks and loot. Each creature has its own file in [rigs](rigs/). [Paint](paint.mjs) holds the palette and packs the box UV islands. [Motion](motion.mjs) times the tail flame and the fading mane. The rig kit, [exporter](build.mjs), [renderer](render.mjs) and [checks](check.mjs) are adapted from the [Gilded Pyramid](../gilded_pyramid/). The [scene](scene.mjs) stages the exported rigs. Its blocks are preview scenery.

Offline previews use the exported rig and textures. Glowstone, eyes, teeth, claws, tail and mane use emissive alpha. They do not illuminate nearby blocks. The tail flame in the GIFs is a drawn stand-in for the vanilla particle. Minecraft import, targeting, the nap on magma, the burn and lava movement still need a live world test.
