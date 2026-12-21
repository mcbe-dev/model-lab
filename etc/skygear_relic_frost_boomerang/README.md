# SkyGear Frost Boomerang

Stepped ice edges frame the angled grip.

![Frost Boomerang](previews/skygear_relic_frost_boomerang-3d.png)

## In SkyGear

Hold `skygear:relic_frost_boomerang` to display the [hand model](RP/models/entity/relic_frost_boomerang.geo.json). Its [attachable](RP/attachables/relic_frost_boomerang.json) selects a [fixed pose](RP/animations/relic_frost_boomerang.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_frost_boomerang.bbmodel) · [Model texture](RP/textures/entity/relic_frost_boomerang.png) · [Inventory sprite](RP/textures/items/relic_frost_boomerang.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Frost Boomerang texture](previews/skygear_relic_frost_boomerang-texture.png) | ![Frost Boomerang icon](previews/skygear_relic_frost_boomerang-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_frost_boomerang-front.png) | ![Back](previews/skygear_relic_frost_boomerang-back.png) | ![Left](previews/skygear_relic_frost_boomerang-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_frost_boomerang-right.png) | ![Top](previews/skygear_relic_frost_boomerang-top.png) | ![Bottom](previews/skygear_relic_frost_boomerang-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
