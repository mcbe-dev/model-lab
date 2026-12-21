# SkyGear Repeating Crossbow

A bolt sits on a wooden stock between reinforced limbs below a raised magazine.

![Repeating Crossbow](previews/skygear_relic_crossbow-3d.png)

## In SkyGear

Hold `skygear:relic_crossbow` to display the [hand model](RP/models/entity/relic_crossbow.geo.json). Its [attachable](RP/attachables/relic_crossbow.json) selects a [fixed pose](RP/animations/relic_crossbow.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_crossbow.bbmodel) · [Model texture](RP/textures/entity/relic_crossbow.png) · [Inventory sprite](RP/textures/items/relic_crossbow.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Repeating Crossbow texture](previews/skygear_relic_crossbow-texture.png) | ![Repeating Crossbow icon](previews/skygear_relic_crossbow-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_crossbow-front.png) | ![Back](previews/skygear_relic_crossbow-back.png) | ![Left](previews/skygear_relic_crossbow-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_crossbow-right.png) | ![Top](previews/skygear_relic_crossbow-top.png) | ![Bottom](previews/skygear_relic_crossbow-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
