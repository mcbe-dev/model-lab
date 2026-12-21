# SkyGear Magnet Ring

Silver tips cap the red and blue poles of the magnet.

![Magnet Ring](previews/skygear_relic_magnet_ring-3d.png)

## In SkyGear

Hold `skygear:relic_magnet_ring` to display the [hand model](RP/models/entity/relic_magnet_ring.geo.json). Its [attachable](RP/attachables/relic_magnet_ring.json) selects a [fixed pose](RP/animations/relic_magnet_ring.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_magnet_ring.bbmodel) · [Model texture](RP/textures/entity/relic_magnet_ring.png) · [Inventory sprite](RP/textures/items/relic_magnet_ring.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Magnet Ring texture](previews/skygear_relic_magnet_ring-texture.png) | ![Magnet Ring icon](previews/skygear_relic_magnet_ring-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_magnet_ring-front.png) | ![Back](previews/skygear_relic_magnet_ring-back.png) | ![Left](previews/skygear_relic_magnet_ring-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_magnet_ring-right.png) | ![Top](previews/skygear_relic_magnet_ring-top.png) | ![Bottom](previews/skygear_relic_magnet_ring-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
