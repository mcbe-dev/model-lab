# Aurora Caravan

![Ten polar travellers on a glacier beneath the aurora](previews/aurora_caravan.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Summit Mammoth](summit_mammoth/) | ![Summit Mammoth](summit_mammoth/previews/summit_mammoth-3d.png) | ![Summit Mammoth full animation](summit_mammoth/previews/summit_mammoth-all.gif) |
| [Trail Calf](trail_calf/) | ![Trail Calf](trail_calf/previews/trail_calf-3d.png) | ![Trail Calf full animation](trail_calf/previews/trail_calf-all.gif) |
| [Courier Owl](courier_owl/) | ![Courier Owl](courier_owl/previews/courier_owl-3d.png) | ![Courier Owl full animation](courier_owl/previews/courier_owl-all.gif) |
| [Balloon Scout](balloon_scout/) | ![Balloon Scout](balloon_scout/previews/balloon_scout-3d.png) | ![Balloon Scout full animation](balloon_scout/previews/balloon_scout-all.gif) |
| [Antler Wisp](antler_wisp/) | ![Antler Wisp](antler_wisp/previews/antler_wisp-3d.png) | ![Antler Wisp full animation](antler_wisp/previews/antler_wisp-all.gif) |
| [Pathfinder Penguin](pathfinder_penguin/) | ![Pathfinder Penguin](pathfinder_penguin/previews/pathfinder_penguin-3d.png) | ![Pathfinder Penguin full animation](pathfinder_penguin/previews/pathfinder_penguin-all.gif) |
| [Pack Husky](pack_husky/) | ![Pack Husky](pack_husky/previews/pack_husky-3d.png) | ![Pack Husky full animation](pack_husky/previews/pack_husky-all.gif) |
| [Scarf Seal](scarf_seal/) | ![Scarf Seal](scarf_seal/previews/scarf_seal-3d.png) | ![Scarf Seal full animation](scarf_seal/previews/scarf_seal-all.gif) |
| [Marker Hare](marker_hare/) | ![Marker Hare](marker_hare/previews/marker_hare-3d.png) | ![Marker Hare full animation](marker_hare/previews/marker_hare-all.gif) |
| [Drift Narwhal](drift_narwhal/) | ![Drift Narwhal](drift_narwhal/previews/drift_narwhal-3d.png) | ![Drift Narwhal full animation](drift_narwhal/previews/drift_narwhal-all.gif) |
| [Supply Crate](supply_crate/) | ![Supply Crate](supply_crate/previews/supply_crate-3d.png) | ![Supply Crate](supply_crate/previews/supply_crate-3d.png) |
| [Crystal Crate](crystal_crate/) | ![Crystal Crate](crystal_crate/previews/crystal_crate-3d.png) | ![Crystal Crate](crystal_crate/previews/crystal_crate-3d.png) |
| [Camp Post](camp_post/) | ![Camp Post](camp_post/previews/camp_post-3d.png) | ![Camp Post](camp_post/previews/camp_post-3d.png) |
| [Pennant Line](pennant_line/) | ![Pennant Line](pennant_line/previews/pennant_line-3d.png) | ![Pennant Line](pennant_line/previews/pennant_line-3d.png) |
| [Glacier Ice](glacier_ice/) | ![Glacier Ice](glacier_ice/previews/glacier_ice-3d.png) | ![Glacier Ice](glacier_ice/previews/glacier_ice-3d.png) |
| [Trail Ice](trail_ice/) | ![Trail Ice](trail_ice/previews/trail_ice-3d.png) | ![Trail Ice](trail_ice/previews/trail_ice-3d.png) |
| [Glacier Fissure](glacier_fissure/) | ![Glacier Fissure](glacier_fissure/previews/glacier_fissure-3d.png) | ![Glacier Fissure](glacier_fissure/previews/glacier_fissure-3d.png) |
| [Camp Lantern](camp_lantern/) | ![Camp Lantern](camp_lantern/previews/camp_lantern-3d.png) | ![Camp Lantern](camp_lantern/previews/camp_lantern-3d.png) |

[Download all eighteen members](aurora_caravan.mcaddon), read the [art guide](GUIDE.md) or go back to [all collections](../README.md).

The caravan crosses the glacier once a year and follows the green light in the ice. Its camp rides on the back of an old mammoth, with the tent up and the lanterns lit. An owl reads the weather ahead, a survey machine drifts behind on a striped balloon, and an antlered spirit goes back for lost sleds.

On the ground a penguin cuts the steps and a husky counts the party. A calf carries the mail. A seal in a knitted scarf waits for them at the breathing hole. A hare runs ahead with the trail markers, and a narwhal swims through the aurora overhead with the spare bedrolls.

## Playing in Bedrock

Import the combined add-on and enable its behavior and resource packs together. Each member also has a standalone download. Choose one installation per member to avoid duplicate identifiers. The manifests target Bedrock 1.21.90 or later. Use the commands below in a world with cheats enabled.

```text
/summon modelling:summit_mammoth ~ ~ ~
/summon modelling:trail_calf ~ ~ ~
/summon modelling:courier_owl ~ ~ ~
/summon modelling:balloon_scout ~ ~ ~
/summon modelling:antler_wisp ~ ~ ~
/summon modelling:pathfinder_penguin ~ ~ ~
/summon modelling:pack_husky ~ ~ ~
/summon modelling:scarf_seal ~ ~ ~
/summon modelling:marker_hare ~ ~ ~
/summon modelling:drift_narwhal ~ ~ ~
/give @s modelling:supply_crate
/give @s modelling:crystal_crate
/give @s modelling:camp_post
/give @s modelling:pennant_line
/give @s modelling:glacier_ice
/give @s modelling:trail_ice
/give @s modelling:glacier_fissure
/give @s modelling:camp_lantern
```

All ten creatures are passive. The floating creatures move with ground navigation. Each one performs its signature gesture every twelve seconds while it rests. Pack Husky flees at a higher speed when hurt, and its controller switches to the run clip above a ground speed of 3.8. The commanded clips below are animation studies and deal no damage.

```text
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:stomp
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:gore
/event entity @e[type=modelling:courier_owl,c=1] modelling:dive
/event entity @e[type=modelling:balloon_scout,c=1] modelling:ascend
/event entity @e[type=modelling:antler_wisp,c=1] modelling:volley
/event entity @e[type=modelling:drift_narwhal,c=1] modelling:lunge
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:death
```

Every creature accepts the `modelling:death` event, which plays the full death clip and then removes the entity. A fatal hit fires the same event instead of the vanilla death, so a natural kill also plays the full clip without tipping the body onto its side. The creature ignores further damage and stands still until the clip ends.

## Building with the blocks

Lay [Trail Ice](trail_ice/) for the camp floor and line its rim with [Glacier Ice](glacier_ice/). Run [Glacier Fissure](glacier_fissure/) through both to light the edge. Stack three [Camp Posts](camp_post/) at each end of a [Pennant Line](pennant_line/). Pile [Supply Crates](supply_crate/) beside a [Crystal Crate](crystal_crate/) and set a [Camp Lantern](camp_lantern/) by the tent.

## Source and checks

Run `npm ci` at the repository root. Run `npm run build` and `npm test` here with Node 24. The build replaces generated projects, exports and previews. Save manual edits separately. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.

The tests compare every export with its archive, check UV islands and emission, and sample each clip at 20 fps for ground contact and visible bounds. They also check that moving parts stay clear of each other and that the lights go out on death. Live gameplay, material brightness and collision behavior remain unverified.
