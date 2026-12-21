# SkyGear Equipment Workbench

A hammer and steel anvil sit above two brass-handled drawers.

![Equipment Workbench](previews/skygear_tinker_table-3d.png)

## In SkyGear

Place `skygear:tinker_table` to use this [block geometry](RP/models/blocks/tinker_table.geo.json). Each face uses a 32-pixel texture on the original block UV grid. The inventory uses the block model.

### [Base source](skygear_tinker_table.bbmodel)

![Base textures](previews/skygear_tinker_table-texture.png)

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_tinker_table-front.png) | ![Back](previews/skygear_tinker_table-back.png) | ![Left](previews/skygear_tinker_table-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_tinker_table-right.png) | ![Top](previews/skygear_tinker_table-top.png) | ![Bottom](previews/skygear_tinker_table-bottom.png) |

## Build and verification

The [shared builder](../_skygear/workshop.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 14 blocks in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check neighboring blocks, inventory appearance and in-world shading in Bedrock.
