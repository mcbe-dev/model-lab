# SkyGear Fairy Board

A green slate with brass corners surrounds the violet spell seal.

![Fairy Board](previews/skygear_fairy_board-3d.png)

## In SkyGear

Hold `skygear:fairy_board` to display the [hand model](RP/models/entity/fairy_board.geo.json). Its [attachable](RP/attachables/fairy_board.json) selects a [fixed pose](RP/animations/fairy_board.animation.json) for the camera. The inventory uses a separate 16 × 16 sprite drawn in [sprites.py](../_skygear/sprites.py). The model does not change the item action or equipment rules.

[Editable project](skygear_fairy_board.bbmodel) · [Model texture](RP/textures/entity/fairy_board.png) · [Inventory sprite](RP/textures/items/fairy_board.png)

| 64 × 64 texture | Inventory icon |
| --- | --- |
| ![Fairy Board texture](previews/skygear_fairy_board-texture.png) | ![Fairy Board icon](previews/skygear_fairy_board-icon.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_fairy_board-front.png) | ![Back](previews/skygear_fairy_board-back.png) | ![Left](previews/skygear_fairy_board-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_fairy_board-right.png) | ![Top](previews/skygear_fairy_board-top.png) | ![Bottom](previews/skygear_fairy_board-bottom.png) |

## Build and verification

The [shared builder](../_skygear/held.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 13 held items in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check the grip in both hands and camera modes, including enchanted items, in Bedrock.
