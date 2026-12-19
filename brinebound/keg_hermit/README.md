# Keg Hermit

A hermit crab has moved into a salvaged rum keg. It drags the keg along on stubby legs, lifts one oversized claw and ducks inside when startled.

![Keg Hermit 3d](previews/keg_hermit-3d.png)

[Brinebound](../README.md) · [Standalone add-on](keg_hermit.mcaddon) · [Blockbench project](keg_hermit.bbmodel) · [PNG icon](keg_hermit.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:keg_hermit ~ ~ ~
/event entity @e[type=modelling:keg_hermit,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 0.8 blocks high. The `hide` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip rocks the keg, lets the crab slump halfway out with its claws on the seabed and droops the eyestalks. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.55 s

![keg_hermit full animation reel](previews/keg_hermit-all.gif)

idle → walk ×3 → hide → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/keg_hermit-idle.gif) · 2.6 s · loop | [Walk](previews/keg_hermit-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![keg_hermit idle](previews/keg_hermit-idle.gif) | ![keg_hermit walk](previews/keg_hermit-walk.gif) |

| [Hide](previews/keg_hermit-hide.gif) · 1.6 s · hold | [Hit](previews/keg_hermit-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![keg_hermit hide](previews/keg_hermit-hide.gif) | ![keg_hermit hit](previews/keg_hermit-hit.gif) |

[Death](previews/keg_hermit-death.gif) · 2 s · hold

![keg_hermit death](previews/keg_hermit-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Keg Hermit front](previews/keg_hermit-front.png) | ![Keg Hermit back](previews/keg_hermit-back.png) | ![Keg Hermit left](previews/keg_hermit-left.png) |
| Right | Top | Bottom |
| ![Keg Hermit right](previews/keg_hermit-right.png) | ![Keg Hermit top](previews/keg_hermit-top.png) | ![Keg Hermit bottom](previews/keg_hermit-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Keg Hermit texture](previews/keg_hermit-texture.png) | ![Keg Hermit icon](previews/keg_hermit-icon.png) |

The editable project contains 30 cubes. Inspect the [geometry](RP/models/entity/keg_hermit.geo.json), [texture](RP/textures/entity/keg_hermit.png), [clips](RP/animations/keg_hermit.animation.json), [controller](RP/animation_controllers/keg_hermit.json) and [behavior](BP/entities/keg_hermit.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
