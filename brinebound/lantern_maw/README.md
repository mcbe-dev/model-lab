# Lantern Maw

An anglerfish that grew into the wreck it was hiding in. It dangles a ship's lamp to lure salvagers, then lunges and snaps its huge lower jaw shut.

![Lantern Maw 3d](previews/lantern_maw-3d.png)

[Brinebound](../README.md) · [Standalone add-on](lantern_maw.mcaddon) · [Blockbench project](lantern_maw.bbmodel) · [PNG icon](lantern_maw.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:lantern_maw ~ ~ ~
/event entity @e[type=modelling:lantern_maw,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.2 blocks across and 1.7 blocks high. The `bite` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip gives one last weak snap, rolls the fish onto its side as it sinks and drops the lamp beside its open mouth. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.15 s

![lantern_maw full animation reel](previews/lantern_maw-all.gif)

idle → walk ×2 → bite → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_maw-idle.gif) · 3.6 s · loop | [Walk](previews/lantern_maw-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![lantern_maw idle](previews/lantern_maw-idle.gif) | ![lantern_maw walk](previews/lantern_maw-walk.gif) |

| [Bite](previews/lantern_maw-bite.gif) · 2.2 s · hold | [Hit](previews/lantern_maw-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![lantern_maw bite](previews/lantern_maw-bite.gif) | ![lantern_maw hit](previews/lantern_maw-hit.gif) |

[Death](previews/lantern_maw-death.gif) · 2.6 s · hold

![lantern_maw death](previews/lantern_maw-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lantern Maw front](previews/lantern_maw-front.png) | ![Lantern Maw back](previews/lantern_maw-back.png) | ![Lantern Maw left](previews/lantern_maw-left.png) |
| Right | Top | Bottom |
| ![Lantern Maw right](previews/lantern_maw-right.png) | ![Lantern Maw top](previews/lantern_maw-top.png) | ![Lantern Maw bottom](previews/lantern_maw-bottom.png) |

## Surface and silhouette

| Box UV · 240 × 124 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Lantern Maw texture](previews/lantern_maw-texture.png) | ![Lantern Maw icon](previews/lantern_maw-icon.png) |

The editable project contains 128 cubes. Inspect the [geometry](RP/models/entity/lantern_maw.geo.json), [texture](RP/textures/entity/lantern_maw.png), [clips](RP/animations/lantern_maw.animation.json), [controller](RP/animation_controllers/lantern_maw.json) and [behavior](BP/entities/lantern_maw.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
