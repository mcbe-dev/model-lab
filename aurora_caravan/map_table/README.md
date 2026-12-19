# Map Table

A folding table with the route chart pinned flat. The orange dots mark every camp since the coast.

![Map Table 3d](previews/map_table-3d.png)

Download the [standalone add-on](map_table.mcaddon), open the [Blockbench project](map_table.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/give @s modelling:map_table`. The model has 12 cubes. The block emits no light and has a solid collision box.

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Map Table front](previews/map_table-front.png) | ![Map Table back](previews/map_table-back.png) | ![Map Table left](previews/map_table-left.png) |
| Right | Top | Bottom |
| ![Map Table right](previews/map_table-right.png) | ![Map Table top](previews/map_table-top.png) | ![Map Table bottom](previews/map_table-bottom.png) |

## Artwork

| Editor texture | [32 px icon](map_table.png) |
| --- | --- |
| ![Map Table texture](previews/map_table-texture.png) | ![Map Table icon](previews/map_table-icon.png) |

Source files: [Geometry](RP/models/blocks/map_table.geo.json), [Texture](RP/textures/blocks/map_table.png), [Behavior](BP/blocks/map_table.json).

The icon is a separate gallery asset. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
