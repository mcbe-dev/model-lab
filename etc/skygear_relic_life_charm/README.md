# SkyGear Life Charm

A stepped ruby heart carries a raised white cross.

![Life Charm](previews/skygear_relic_life_charm-3d.png)

## In SkyGear

Hold `skygear:relic_life_charm` to display the [hand model](RP/models/entity/relic_life_charm.geo.json). Its [attachable](RP/attachables/relic_life_charm.json) selects a [fixed pose](RP/animations/relic_life_charm.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_life_charm.bbmodel) · [Model texture](RP/textures/entity/relic_life_charm.png) · [Inventory sprite](RP/textures/items/relic_life_charm.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Life Charm texture](previews/skygear_relic_life_charm-texture.png) | ![Life Charm icon](previews/skygear_relic_life_charm-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_life_charm-front.png) | ![Back](previews/skygear_relic_life_charm-back.png) | ![Left](previews/skygear_relic_life_charm-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_life_charm-right.png) | ![Top](previews/skygear_relic_life_charm-top.png) | ![Bottom](previews/skygear_relic_life_charm-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
