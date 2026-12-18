# Void Hollow

A floating basalt garden beneath the Void Watcher. Ivory horns, violet eyes and amethyst seams recur in the creatures and their habitat.

![The garden with the Void Watcher above the shrine](previews/void_hollow.png)

**[Download the six-product add-on](void_hollow.mcaddon)** · [Existing Void Watcher](../void_watcher/) · [Repository](../README.md)

The scene uses the six exported models and the existing Void Watcher as a scale reference. The island, star field and accent lighting are gallery scenery. The combined add-on contains the six new products. Install the separate Watcher pack to summon it as well.

## Field guide

![Three creatures and three decorations](previews/lineup.png)

| Product | Type | Field notes |
| --- | --- | --- |
| [Rift Skitter](../rift_skitter/) | Entity | A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil. |
| [Gloom Moth](../gloom_moth/) | Entity | A nocturnal pollinator drawn to the luminous gills of Duskcap. Four spotted wings fold around its violet face. |
| [Hollow Sentinel](../hollow_sentinel/) | Entity | A towering guardian assembled from the same stone as the Eye Reliquary. Its paired fists float free of the shoulder plates. |
| [Rift Cluster](../rift_cluster/) | Block | A vein of violet crystal opening through fractured basalt. Place clusters along cave edges to mark the skitter’s hunting grounds. |
| [Duskcap](../duskcap/) | Block | A lantern fungus with a violet spotted cap, glowing gills and two young fruiting bodies. Its light attracts Gloom Moths in the folklore of the Hollow. |
| [Eye Reliquary](../eye_reliquary/) | Block | A square eye set into a horned basalt shrine. Its violet center marks the boundary of a Sentinel’s watch. |

## Portal crossings

![Arrival and return at full size](previews/portals.gif)

The eye cracks at 0.10 seconds and goes dark at 0.25 seconds. Secondary markings fail one tick later. The body sags and sinks through the open rift. The summon clip keeps the eyes intact. The creatures use the [Void Watcher palette](../void_watcher/palette.mjs) for chipped obsidian and violet eyes. The [surface patterns](surface.mjs) give each material a different highlight shape. Spawn on solid ground so it conceals the lower part of the rig as it crosses the portal.

## Attack studies

![Bite, dive and twin slam](previews/attacks.gif)

Each creature has summon, idle, attack, hit and death clips plus movement specific to its rig. The individual galleries include every animation, all six views and the editable project. Attacks play on command. The collection does not implement combat AI, damage from attacks or natural world generation.

## Set up a test world

Import the combined add-on and enable its behavior pack and resource pack. Use a separate world for individual packs to avoid duplicate identifiers. Enable commands and run these lines separately in an open area.

```mcfunction
/summon modelling:rift_skitter ~-3 ~ ~5
/summon modelling:gloom_moth ~ ~ ~6
/summon modelling:hollow_sentinel ~3 ~ ~5
/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:attack
/give @s modelling:rift_cluster
/give @s modelling:duskcap
/give @s modelling:eye_reliquary
```

## Atlases and icons

![Enlarged pixel textures in field guide order](previews/atlases.png)

![Gallery icons in field guide order](previews/icons.png)

## Rebuild and verification

Use Node.js 22 or later from this directory. Run `npm ci`, then `npm run build` to regenerate the six sibling directories and their previews. The generator overwrites generated assets. Save manual changes first. The scene reads the existing Void Watcher geometry, texture and idle clip. Run `node docs.mjs` to regenerate the galleries and `npm test` to validate packs, embedded artwork, UV bounds, keyframe parity and GIF timings.

The gallery is rendered from exported geometry with offline lighting. Game import, actual block lighting, collision and entity behavior have not been tested in Bedrock.
