# SkyGear Flame Ring

A ruby and a crown of flames rise from a heavy golden band.

![Flame Ring](previews/skygear_relic_flame_ring-3d.png)

## In SkyGear

Hold `skygear:relic_flame_ring` to display the [hand model](RP/models/entity/relic_flame_ring.geo.json). Its [attachable](RP/attachables/relic_flame_ring.json) selects a [fixed pose](RP/animations/relic_flame_ring.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_flame_ring.bbmodel) · [Model texture](RP/textures/entity/relic_flame_ring.png) · [Inventory sprite](RP/textures/items/relic_flame_ring.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Flame Ring texture](previews/skygear_relic_flame_ring-texture.png) | ![Flame Ring icon](previews/skygear_relic_flame_ring-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_flame_ring-front.png) | ![Back](previews/skygear_relic_flame_ring-back.png) | ![Left](previews/skygear_relic_flame_ring-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_flame_ring-right.png) | ![Top](previews/skygear_relic_flame_ring-top.png) | ![Bottom](previews/skygear_relic_flame_ring-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
