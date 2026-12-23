# Compass Starfish

A five-armed starfish carries a brass ship's compass on its back and creeps along on its arm tips. When the needle settles on a wreck, it rears one arm and points the way.

![Compass Starfish 3d](previews/compass_starfish-3d.png)

[Brinebound](../README.md) · [Standalone add-on](compass_starfish.mcaddon) · [Blockbench project](compass_starfish.bbmodel) · [PNG icon](compass_starfish.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:compass_starfish ~ ~ ~
/event entity @e[type=modelling:compass_starfish,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.4 blocks across and 0.8 blocks high. The `point` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip winds the needle down to a stop, curls all five arms up in a last twitch and lets them flop flat one after another. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![compass_starfish full animation reel](previews/compass_starfish-all.gif)

idle → walk ×3 → point → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/compass_starfish-idle.gif) · 4 s · loop | [Walk](previews/compass_starfish-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![compass_starfish idle](previews/compass_starfish-idle.gif) | ![compass_starfish walk](previews/compass_starfish-walk.gif) |

| [Point](previews/compass_starfish-point.gif) · 2.4 s · hold | [Hit](previews/compass_starfish-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![compass_starfish point](previews/compass_starfish-point.gif) | ![compass_starfish hit](previews/compass_starfish-hit.gif) |

[Death](previews/compass_starfish-death.gif) · 2.4 s · hold

![compass_starfish death](previews/compass_starfish-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Compass Starfish front](previews/compass_starfish-front.png) | ![Compass Starfish back](previews/compass_starfish-back.png) | ![Compass Starfish left](previews/compass_starfish-left.png) |
| Right | Top | Bottom |
| ![Compass Starfish right](previews/compass_starfish-right.png) | ![Compass Starfish top](previews/compass_starfish-top.png) | ![Compass Starfish bottom](previews/compass_starfish-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 124 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Compass Starfish texture](previews/compass_starfish-texture.png) | ![Compass Starfish icon](previews/compass_starfish-icon.png) |

The editable project contains 79 cubes. Inspect the [geometry](RP/models/entity/compass_starfish.geo.json), [texture](RP/textures/entity/compass_starfish.png), [clips](RP/animations/compass_starfish.animation.json), [controller](RP/animation_controllers/compass_starfish.json) and [behavior](BP/entities/compass_starfish.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
