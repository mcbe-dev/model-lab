# SkyGear Regeneration Necklace

A short chain carries a rose pendant and two emerald leaves.

![Regeneration Necklace](previews/skygear_relic_regen_necklace-3d.png)

## In SkyGear

Hold `skygear:relic_regen_necklace` to display the [hand model](RP/models/entity/relic_regen_necklace.geo.json). Its [attachable](RP/attachables/relic_regen_necklace.json) selects a [fixed pose](RP/animations/relic_regen_necklace.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_relic_regen_necklace.bbmodel) · [Model texture](RP/textures/entity/relic_regen_necklace.png) · [Inventory sprite](RP/textures/items/relic_regen_necklace.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Regeneration Necklace texture](previews/skygear_relic_regen_necklace-texture.png) | ![Regeneration Necklace icon](previews/skygear_relic_regen_necklace-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_relic_regen_necklace-front.png) | ![Back](previews/skygear_relic_regen_necklace-back.png) | ![Left](previews/skygear_relic_regen_necklace-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_relic_regen_necklace-right.png) | ![Top](previews/skygear_relic_regen_necklace-top.png) | ![Bottom](previews/skygear_relic_regen_necklace-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
