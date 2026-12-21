# SkyGear Dimension Stone

A band of gold locks a green emerald into a faceted violet stone.

![Dimension Stone](previews/skygear_dimension_stone-3d.png)

## In SkyGear

Hold `skygear:dimension_stone` to display the [hand model](RP/models/entity/dimension_stone.geo.json). Its [attachable](RP/attachables/dimension_stone.json) selects a [fixed pose](RP/animations/dimension_stone.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_dimension_stone.bbmodel) · [Model texture](RP/textures/entity/dimension_stone.png) · [Inventory sprite](RP/textures/items/dimension_stone.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Dimension Stone texture](previews/skygear_dimension_stone-texture.png) | ![Dimension Stone icon](previews/skygear_dimension_stone-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_dimension_stone-front.png) | ![Back](previews/skygear_dimension_stone-back.png) | ![Left](previews/skygear_dimension_stone-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_dimension_stone-right.png) | ![Top](previews/skygear_dimension_stone-top.png) | ![Bottom](previews/skygear_dimension_stone-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
