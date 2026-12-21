# SkyGear Lightning Staff

A forked brass head holds a blue stone crossed by a bolt.

![Lightning Staff](previews/skygear_relic_lightning_staff-3d.png)

## In SkyGear

Hold `skygear:relic_lightning_staff` to display the [hand model](RP/models/entity/relic_lightning_staff.geo.json). Its [attachable](RP/attachables/relic_lightning_staff.json) selects a [fixed pose](RP/animations/relic_lightning_staff.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_lightning_staff.bbmodel) · [Model texture](RP/textures/entity/relic_lightning_staff.png) · [Inventory sprite](RP/textures/items/relic_lightning_staff.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Lightning Staff texture](previews/skygear_relic_lightning_staff-texture.png) | ![Lightning Staff icon](previews/skygear_relic_lightning_staff-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_lightning_staff-front.png) | ![Back](previews/skygear_relic_lightning_staff-back.png) | ![Left](previews/skygear_relic_lightning_staff-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_lightning_staff-right.png) | ![Top](previews/skygear_relic_lightning_staff-top.png) | ![Bottom](previews/skygear_relic_lightning_staff-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
