# SkyGear Magnifier

A brass rim holds a blue lens with bright reflections above a wrapped handle.

![Magnifier](previews/skygear_relic_magnifier-3d.png)

## In SkyGear

Hold `skygear:relic_magnifier` to display the [hand model](RP/models/entity/relic_magnifier.geo.json). Its [attachable](RP/attachables/relic_magnifier.json) selects a [fixed pose](RP/animations/relic_magnifier.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_magnifier.bbmodel) · [Model texture](RP/textures/entity/relic_magnifier.png) · [Inventory sprite](RP/textures/items/relic_magnifier.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Magnifier texture](previews/skygear_relic_magnifier-texture.png) | ![Magnifier icon](previews/skygear_relic_magnifier-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_magnifier-front.png) | ![Back](previews/skygear_relic_magnifier-back.png) | ![Left](previews/skygear_relic_magnifier-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_magnifier-right.png) | ![Top](previews/skygear_relic_magnifier-top.png) | ![Bottom](previews/skygear_relic_magnifier-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
