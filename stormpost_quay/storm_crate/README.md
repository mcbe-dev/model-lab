# Storm Crate

A red crate for heavy post. The bolt marks cargo that may travel through a storm.

![Storm Crate 3d](previews/storm_crate-3d.png)

[Standalone add-on](storm_crate.mcaddon) · [Blockbench project](storm_crate.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/give @s modelling:storm_crate`. The model has 9 cubes. The block emits no light and has a solid collision box. It turns with the direction the player faces when placing it.

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Storm Crate front](previews/storm_crate-front.png) | ![Storm Crate back](previews/storm_crate-back.png) | ![Storm Crate left](previews/storm_crate-left.png) |
| Right | Top | Bottom |
| ![Storm Crate right](previews/storm_crate-right.png) | ![Storm Crate top](previews/storm_crate-top.png) | ![Storm Crate bottom](previews/storm_crate-bottom.png) |

## Artwork

| Editor texture | [32 px icon](storm_crate.png) |
| --- | --- |
| ![Storm Crate texture](previews/storm_crate-texture.png) | ![Storm Crate icon](previews/storm_crate-icon.png) |

[Geometry](RP/models/blocks/storm_crate.geo.json) · [Texture](RP/textures/blocks/storm_crate.png) · [Behavior](BP/blocks/storm_crate.json)

The icon is a separate gallery asset. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
