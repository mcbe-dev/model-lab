# SkyGear Essence Collector

A suspended red crystal sits between dark posts and gold collars.

![Essence Collector](previews/skygear_essence_collector-3d.png)

## In SkyGear

Place `skygear:essence_collector` to use this [block geometry](RP/models/blocks/essence_collector.geo.json). Each face uses a 32-pixel texture on the original block UV grid. The inventory uses the block model.

### [Base source](skygear_essence_collector.bbmodel)

![Base textures](previews/skygear_essence_collector-texture.png)

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_essence_collector-front.png) | ![Back](previews/skygear_essence_collector-back.png) | ![Left](previews/skygear_essence_collector-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_essence_collector-right.png) | ![Top](previews/skygear_essence_collector-top.png) | ![Bottom](previews/skygear_essence_collector-bottom.png) |

## Build and verification

The [shared builder](../_skygear/workshop.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 14 blocks in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check neighboring blocks, inventory appearance and in-world shading in Bedrock.
