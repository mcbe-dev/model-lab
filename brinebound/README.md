# Brinebound

![The keymaster and the salvage crew at a sunken gate](previews/brinebound.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Abyssal Keymaster](abyssal_keymaster/) | ![Abyssal Keymaster](abyssal_keymaster/previews/abyssal_keymaster-3d.png) | ![Abyssal Keymaster full animation](abyssal_keymaster/previews/abyssal_keymaster-all.gif) |
| [Lantern Maw](lantern_maw/) | ![Lantern Maw](lantern_maw/previews/lantern_maw-3d.png) | ![Lantern Maw full animation](lantern_maw/previews/lantern_maw-all.gif) |
| [Rose Medusa](rose_medusa/) | ![Rose Medusa](rose_medusa/previews/rose_medusa-3d.png) | ![Rose Medusa full animation](rose_medusa/previews/rose_medusa-all.gif) |
| [Wreck Lamplighter](wreck_lamplighter/) | ![Wreck Lamplighter](wreck_lamplighter/previews/wreck_lamplighter-3d.png) | ![Wreck Lamplighter full animation](wreck_lamplighter/previews/wreck_lamplighter-all.gif) |
| [Coffer Crab](coffer_crab/) | ![Coffer Crab](coffer_crab/previews/coffer_crab-3d.png) | ![Coffer Crab full animation](coffer_crab/previews/coffer_crab-all.gif) |
| [Penny Squid](penny_squid/) | ![Penny Squid](penny_squid/previews/penny_squid-3d.png) | ![Penny Squid full animation](penny_squid/previews/penny_squid-all.gif) |
| [Tide Mine](tide_mine/) | ![Tide Mine](tide_mine/previews/tide_mine-3d.png) | ![Tide Mine full animation](tide_mine/previews/tide_mine-all.gif) |
| [Bellwing Ray](bellwing_ray/) | ![Bellwing Ray](bellwing_ray/previews/bellwing_ray-3d.png) | ![Bellwing Ray full animation](bellwing_ray/previews/bellwing_ray-all.gif) |
| [Keel Turtle](keel_turtle/) | ![Keel Turtle](keel_turtle/previews/keel_turtle-3d.png) | ![Keel Turtle full animation](keel_turtle/previews/keel_turtle-all.gif) |
| [Cannon Eel](cannon_eel/) | ![Cannon Eel](cannon_eel/previews/cannon_eel-3d.png) | ![Cannon Eel full animation](cannon_eel/previews/cannon_eel-all.gif) |

[Download Brinebound](brinebound.mcaddon) · [All collections](../README.md)

## The last lock

The salvage crew has found the gate to a drowned port. The lamplighter signals the keymaster while a little squid carries the reply. A crab guards the toll, an old turtle shelters under a dinghy hull and a moray keeps watch from a sunken cannon. A manta ray rings the hour with the bell on its tail, and the lights beyond the gate could be jellyfish, mines or the teeth of an anglerfish.

The [scene](scene.mjs) uses the exported geometry, textures and animation poses of all ten creatures. The two jellyfish share the Rose Medusa rig. The gate, seabed and underwater lighting are preview scenery. Run `node render.mjs --scene` from this directory to refresh the cover.

## Meet the crew

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:abyssal_keymaster ~ ~ ~
/summon modelling:lantern_maw ~ ~ ~
/summon modelling:rose_medusa ~ ~ ~
/summon modelling:wreck_lamplighter ~ ~ ~
/summon modelling:coffer_crab ~ ~ ~
/summon modelling:penny_squid ~ ~ ~
/summon modelling:tide_mine ~ ~ ~
/summon modelling:bellwing_ray ~ ~ ~
/summon modelling:keel_turtle ~ ~ ~
/summon modelling:cannon_eel ~ ~ ~
/event entity @e[type=modelling:keel_turtle,c=1] modelling:death
```

These are passive showcase entities. They breathe in water and air and use ground navigation. The floating rigs bob above the floor. Place them on a broad seabed with room for the arms. Each controller starts in idle. Movement plays the travel loop. At rest each creature has a chance to show its signature motion during the last 1.3 seconds of each eight-second cycle. Damage triggers a brief recoil. A fatal blow switches the controller to a held death clip, although Minecraft removes a slain mob after about a second. Every creature also accepts the `modelling:death` event, which plays the full clip, holds the final pose briefly and then removes the entity. The floaters sink to the seabed, the mine retracts its plungers and drops, the diver topples backwards and the others slump where they stand. The bite, lunge, bell, mine and treasure animations are visual only.

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

```sh
npm ci --prefix ..
npm run build
npm test
```

[Models](models.mjs) defines the silhouettes and joints. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube. [Motion](motion.mjs) sets the timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Meridian Vault tools. The [checks](check.mjs) cover the saved projects, package links, texture bytes, UVs, animation tracks, framing and GIF playback.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
