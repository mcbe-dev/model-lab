# Tow Retriever

A chocolate retriever in an orange life vest brings the tow line ashore. It holds the rope in its jaws with a fender swinging from the end and shakes its head to haul it in.

![Tow Retriever 3d](previews/tow_retriever-3d.png)

[Brinebound](../README.md) · [Standalone add-on](tow_retriever.mcaddon) · [Blockbench project](tow_retriever.bbmodel) · [PNG icon](tow_retriever.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:tow_retriever ~ ~ ~
/event entity @e[type=modelling:tow_retriever,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.8 blocks across and 1.2 blocks high. The `tug` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip shakes the rope loose, folds the legs and lays the retriever down on its belly with its chin on the fender. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.75 s

![tow_retriever full animation reel](previews/tow_retriever-all.gif)

idle → walk ×3 → tug → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tow_retriever-idle.gif) · 2.6 s · loop | [Walk](previews/tow_retriever-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![tow_retriever idle](previews/tow_retriever-idle.gif) | ![tow_retriever walk](previews/tow_retriever-walk.gif) |

| [Tug](previews/tow_retriever-tug.gif) · 1.6 s · hold | [Hit](previews/tow_retriever-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![tow_retriever tug](previews/tow_retriever-tug.gif) | ![tow_retriever hit](previews/tow_retriever-hit.gif) |

[Death](previews/tow_retriever-death.gif) · 2.2 s · hold

![tow_retriever death](previews/tow_retriever-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Tow Retriever front](previews/tow_retriever-front.png) | ![Tow Retriever back](previews/tow_retriever-back.png) | ![Tow Retriever left](previews/tow_retriever-left.png) |
| Right | Top | Bottom |
| ![Tow Retriever right](previews/tow_retriever-right.png) | ![Tow Retriever top](previews/tow_retriever-top.png) | ![Tow Retriever bottom](previews/tow_retriever-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Tow Retriever texture](previews/tow_retriever-texture.png) | ![Tow Retriever icon](previews/tow_retriever-icon.png) |

The editable project contains 32 cubes. Inspect the [geometry](RP/models/entity/tow_retriever.geo.json), [texture](RP/textures/entity/tow_retriever.png), [clips](RP/animations/tow_retriever.animation.json), [controller](RP/animation_controllers/tow_retriever.json) and [behavior](BP/entities/tow_retriever.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
