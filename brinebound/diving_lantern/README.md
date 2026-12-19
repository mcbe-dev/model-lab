# Diving Lantern

A salvager's lantern with a barred copper cage and a verdigris cap. It hangs from the diving lines at the gate.

![Diving Lantern 3d](previews/diving_lantern-3d.png)

[Brinebound](../README.md) · [Standalone add-on](diving_lantern.mcaddon) · [Blockbench project](diving_lantern.bbmodel) · [PNG icon](diving_lantern.png)

## In the world

Enable both packs and run `/give @s modelling:diving_lantern`. The model has 21 cubes in one bone. The block emits light level 14. Its collision box is 12 × 16 × 12 pixels. It keeps one fixed orientation.

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Diving Lantern front](previews/diving_lantern-front.png) | ![Diving Lantern back](previews/diving_lantern-back.png) | ![Diving Lantern left](previews/diving_lantern-left.png) |
| Right | Top | Bottom |
| ![Diving Lantern right](previews/diving_lantern-right.png) | ![Diving Lantern top](previews/diving_lantern-top.png) | ![Diving Lantern bottom](previews/diving_lantern-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Diving Lantern texture](previews/diving_lantern-texture.png) | ![Diving Lantern icon](previews/diving_lantern-icon.png) |

Inspect the [geometry](RP/models/blocks/diving_lantern.geo.json), [texture](RP/textures/blocks/diving_lantern.png) and [behavior](BP/blocks/diving_lantern.json). The block uses the terrain atlas and the opaque render method. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
