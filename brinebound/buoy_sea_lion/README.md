# Buoy Sea Lion

A harbor sea lion performs for the dock crew. It props itself up on its front flippers and balances a striped marker buoy on its nose, spinning it without ever letting it fall.

![Buoy Sea Lion 3d](previews/buoy_sea_lion-3d.png)

[Brinebound](../README.md) · [Standalone add-on](buoy_sea_lion.mcaddon) · [Blockbench project](buoy_sea_lion.bbmodel) · [PNG icon](buoy_sea_lion.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:buoy_sea_lion ~ ~ ~
/event entity @e[type=modelling:buoy_sea_lion,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.8 blocks across and 1.4 blocks high. The `balance` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip wobbles the buoy off its nose, lays the sea lion flat on its belly and rolls the buoy away across the floor. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.95 s

![buoy_sea_lion full animation reel](previews/buoy_sea_lion-all.gif)

idle → walk ×3 → balance → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/buoy_sea_lion-idle.gif) · 2.6 s · loop | [Walk](previews/buoy_sea_lion-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![buoy_sea_lion idle](previews/buoy_sea_lion-idle.gif) | ![buoy_sea_lion walk](previews/buoy_sea_lion-walk.gif) |

| [Balance](previews/buoy_sea_lion-balance.gif) · 1.6 s · hold | [Hit](previews/buoy_sea_lion-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![buoy_sea_lion balance](previews/buoy_sea_lion-balance.gif) | ![buoy_sea_lion hit](previews/buoy_sea_lion-hit.gif) |

[Death](previews/buoy_sea_lion-death.gif) · 2.4 s · hold

![buoy_sea_lion death](previews/buoy_sea_lion-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Buoy Sea Lion front](previews/buoy_sea_lion-front.png) | ![Buoy Sea Lion back](previews/buoy_sea_lion-back.png) | ![Buoy Sea Lion left](previews/buoy_sea_lion-left.png) |
| Right | Top | Bottom |
| ![Buoy Sea Lion right](previews/buoy_sea_lion-right.png) | ![Buoy Sea Lion top](previews/buoy_sea_lion-top.png) | ![Buoy Sea Lion bottom](previews/buoy_sea_lion-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Buoy Sea Lion texture](previews/buoy_sea_lion-texture.png) | ![Buoy Sea Lion icon](previews/buoy_sea_lion-icon.png) |

The editable project contains 23 cubes. Inspect the [geometry](RP/models/entity/buoy_sea_lion.geo.json), [texture](RP/textures/entity/buoy_sea_lion.png), [clips](RP/animations/buoy_sea_lion.animation.json), [controller](RP/animation_controllers/buoy_sea_lion.json) and [behavior](BP/entities/buoy_sea_lion.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
