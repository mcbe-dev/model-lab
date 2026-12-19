# Salvage Crate

A braced wreck crate lashed with hemp rope and capped in copper. Nobody has opened it since it came up.

![Salvage Crate 3d](previews/salvage_crate-3d.png)

[Brinebound](../README.md) · [Standalone add-on](salvage_crate.mcaddon) · [Blockbench project](salvage_crate.bbmodel) · [PNG icon](salvage_crate.png)

## In the world

Enable both packs and run `/give @s modelling:salvage_crate`. The model has 11 cubes in one bone. The block emits no light. Its collision box is 14 × 14 × 14 pixels. It keeps one fixed orientation.

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Salvage Crate front](previews/salvage_crate-front.png) | ![Salvage Crate back](previews/salvage_crate-back.png) | ![Salvage Crate left](previews/salvage_crate-left.png) |
| Right | Top | Bottom |
| ![Salvage Crate right](previews/salvage_crate-right.png) | ![Salvage Crate top](previews/salvage_crate-top.png) | ![Salvage Crate bottom](previews/salvage_crate-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Salvage Crate texture](previews/salvage_crate-texture.png) | ![Salvage Crate icon](previews/salvage_crate-icon.png) |

Inspect the [geometry](RP/models/blocks/salvage_crate.geo.json), [texture](RP/textures/blocks/salvage_crate.png) and [behavior](BP/blocks/salvage_crate.json). The block uses the terrain atlas and the opaque render method. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
