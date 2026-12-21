# SkyGear Spinning Blade

A cyan fuller and a ruby set into the guard separate the two steel edges.

![Spinning Blade](previews/skygear_relic_spin_blade-3d.png)

## In SkyGear

Hold `skygear:relic_spin_blade` to display the [hand model](RP/models/entity/relic_spin_blade.geo.json). Its [attachable](RP/attachables/relic_spin_blade.json) selects a [fixed pose](RP/animations/relic_spin_blade.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_spin_blade.bbmodel) · [Model texture](RP/textures/entity/relic_spin_blade.png) · [Inventory sprite](RP/textures/items/relic_spin_blade.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Spinning Blade texture](previews/skygear_relic_spin_blade-texture.png) | ![Spinning Blade icon](previews/skygear_relic_spin_blade-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_spin_blade-front.png) | ![Back](previews/skygear_relic_spin_blade-back.png) | ![Left](previews/skygear_relic_spin_blade-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_spin_blade-right.png) | ![Top](previews/skygear_relic_spin_blade-top.png) | ![Bottom](previews/skygear_relic_spin_blade-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
