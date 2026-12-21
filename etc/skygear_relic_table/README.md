# SkyGear Relic Table

Gold brackets frame a violet setting for upgrading relics.

![Relic Table](previews/skygear_relic_table-3d.png)

## In SkyGear

Place `skygear:relic_table` to use this [block geometry](RP/models/blocks/relic_table.geo.json). Each face uses a 32-pixel texture on the original block UV grid. The inventory uses the block model.

### [Base source](skygear_relic_table.bbmodel)

![Base textures](previews/skygear_relic_table-texture.png)

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_table-front.png) | ![Back](previews/skygear_relic_table-back.png) | ![Left](previews/skygear_relic_table-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_table-right.png) | ![Top](previews/skygear_relic_table-top.png) | ![Bottom](previews/skygear_relic_table-bottom.png) |

## Build and verification

The [shared builder](../_skygear/workshop.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 14 blocks in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check neighboring blocks, inventory appearance and in-world shading in Bedrock.
