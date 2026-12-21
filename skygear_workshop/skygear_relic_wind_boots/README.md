# SkyGear Wind Boots

A pair of winged boots shares a gold clasp for display in the hand.

![Wind Boots](previews/skygear_relic_wind_boots-3d.png)

## In SkyGear

Hold `skygear:relic_wind_boots` to display the [hand model](RP/models/entity/relic_wind_boots.geo.json). Its [attachable](RP/attachables/relic_wind_boots.json) selects a [fixed pose](RP/animations/relic_wind_boots.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_wind_boots.bbmodel) · [Model texture](RP/textures/entity/relic_wind_boots.png) · [Inventory sprite](RP/textures/items/relic_wind_boots.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Wind Boots texture](previews/skygear_relic_wind_boots-texture.png) | ![Wind Boots icon](previews/skygear_relic_wind_boots-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_wind_boots-front.png) | ![Back](previews/skygear_relic_wind_boots-back.png) | ![Left](previews/skygear_relic_wind_boots-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_wind_boots-right.png) | ![Top](previews/skygear_relic_wind_boots-top.png) | ![Bottom](previews/skygear_relic_wind_boots-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
