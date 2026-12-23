# Anchor Seahorse

A stout golden seahorse with a brass coronet hovers over the wreck and carries a ship's anchor in its curled tail. It swings the anchor from side to side until the weight flies, then catches it.

![Anchor Seahorse 3d](previews/anchor_seahorse-3d.png)

[Brinebound](../README.md) · [Standalone add-on](anchor_seahorse.mcaddon) · [Blockbench project](anchor_seahorse.bbmodel) · [PNG icon](anchor_seahorse.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:anchor_seahorse ~ ~ ~
/event entity @e[type=modelling:anchor_seahorse,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 2.3 blocks high. The `swing` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip stills the fin, opens the tail so that the anchor drops and topples, and lets the seahorse drift up once before it tips over and sinks onto its side next to it. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![anchor_seahorse full animation reel](previews/anchor_seahorse-all.gif)

idle → walk ×2 → swing → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/anchor_seahorse-idle.gif) · 4 s · loop | [Walk](previews/anchor_seahorse-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![anchor_seahorse idle](previews/anchor_seahorse-idle.gif) | ![anchor_seahorse walk](previews/anchor_seahorse-walk.gif) |

| [Swing](previews/anchor_seahorse-swing.gif) · 2.4 s · hold | [Hit](previews/anchor_seahorse-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![anchor_seahorse swing](previews/anchor_seahorse-swing.gif) | ![anchor_seahorse hit](previews/anchor_seahorse-hit.gif) |

[Death](previews/anchor_seahorse-death.gif) · 2.6 s · hold

![anchor_seahorse death](previews/anchor_seahorse-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Anchor Seahorse front](previews/anchor_seahorse-front.png) | ![Anchor Seahorse back](previews/anchor_seahorse-back.png) | ![Anchor Seahorse left](previews/anchor_seahorse-left.png) |
| Right | Top | Bottom |
| ![Anchor Seahorse right](previews/anchor_seahorse-right.png) | ![Anchor Seahorse top](previews/anchor_seahorse-top.png) | ![Anchor Seahorse bottom](previews/anchor_seahorse-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 196 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Anchor Seahorse texture](previews/anchor_seahorse-texture.png) | ![Anchor Seahorse icon](previews/anchor_seahorse-icon.png) |

The editable project contains 76 cubes. Inspect the [geometry](RP/models/entity/anchor_seahorse.geo.json), [texture](RP/textures/entity/anchor_seahorse.png), [clips](RP/animations/anchor_seahorse.animation.json), [controller](RP/animation_controllers/anchor_seahorse.json) and [behavior](BP/entities/anchor_seahorse.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
