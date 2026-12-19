# Anchor Seahorse

A brass-ridged seahorse drifts upright with its tail wrapped around a small ship anchor. It curls the tail tight and swings the anchor like a pendulum.

![Anchor Seahorse 3d](previews/anchor_seahorse-3d.png)

[Brinebound](../README.md) · [Standalone add-on](anchor_seahorse.mcaddon) · [Blockbench project](anchor_seahorse.bbmodel) · [PNG icon](anchor_seahorse.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:anchor_seahorse ~ ~ ~
/event entity @e[type=modelling:anchor_seahorse,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.6 blocks across and 2.2 blocks high. The `swing` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip loosens the tail, lets the anchor drop to the seabed and lays the seahorse down on its side beside it. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.95 s

![anchor_seahorse full animation reel](previews/anchor_seahorse-all.gif)

idle → walk ×3 → swing → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/anchor_seahorse-idle.gif) · 2.6 s · loop | [Walk](previews/anchor_seahorse-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![anchor_seahorse idle](previews/anchor_seahorse-idle.gif) | ![anchor_seahorse walk](previews/anchor_seahorse-walk.gif) |

| [Swing](previews/anchor_seahorse-swing.gif) · 1.6 s · hold | [Hit](previews/anchor_seahorse-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![anchor_seahorse swing](previews/anchor_seahorse-swing.gif) | ![anchor_seahorse hit](previews/anchor_seahorse-hit.gif) |

[Death](previews/anchor_seahorse-death.gif) · 2.4 s · hold

![anchor_seahorse death](previews/anchor_seahorse-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Anchor Seahorse front](previews/anchor_seahorse-front.png) | ![Anchor Seahorse back](previews/anchor_seahorse-back.png) | ![Anchor Seahorse left](previews/anchor_seahorse-left.png) |
| Right | Top | Bottom |
| ![Anchor Seahorse right](previews/anchor_seahorse-right.png) | ![Anchor Seahorse top](previews/anchor_seahorse-top.png) | ![Anchor Seahorse bottom](previews/anchor_seahorse-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Anchor Seahorse texture](previews/anchor_seahorse-texture.png) | ![Anchor Seahorse icon](previews/anchor_seahorse-icon.png) |

The editable project contains 30 cubes. Inspect the [geometry](RP/models/entity/anchor_seahorse.geo.json), [texture](RP/textures/entity/anchor_seahorse.png), [clips](RP/animations/anchor_seahorse.animation.json), [controller](RP/animation_controllers/anchor_seahorse.json) and [behavior](BP/entities/anchor_seahorse.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
