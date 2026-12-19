# Pyramid Sandstone

Dressed sandstone from the outer casing of the pyramid. The courses are four pixels high and every block is offset from the one below.

![Pyramid Sandstone 3d](previews/pyramid_sandstone-3d.png)

[Gilded Pyramid](../README.md) · [Standalone add-on](pyramid_sandstone.mcaddon) · [Blockbench project](pyramid_sandstone.bbmodel) · [PNG icon](pyramid_sandstone.png)

## In the world

Enable both packs and run `/give @s modelling:pyramid_sandstone`. The model has 1 cube in one bone. The block emits no light. Its collision box is 16 × 16 × 16 pixels. It keeps one fixed orientation.

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Pyramid Sandstone front](previews/pyramid_sandstone-front.png) | ![Pyramid Sandstone back](previews/pyramid_sandstone-back.png) | ![Pyramid Sandstone left](previews/pyramid_sandstone-left.png) |
| Right | Top | Bottom |
| ![Pyramid Sandstone right](previews/pyramid_sandstone-right.png) | ![Pyramid Sandstone top](previews/pyramid_sandstone-top.png) | ![Pyramid Sandstone bottom](previews/pyramid_sandstone-bottom.png) |

## Surface and silhouette

| Box UV · 64 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Pyramid Sandstone texture](previews/pyramid_sandstone-texture.png) | ![Pyramid Sandstone icon](previews/pyramid_sandstone-icon.png) |

Inspect the [geometry](RP/models/blocks/pyramid_sandstone.geo.json), [texture](RP/textures/blocks/pyramid_sandstone.png) and [behavior](BP/blocks/pyramid_sandstone.json). The block uses the terrain atlas and the opaque render method. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
