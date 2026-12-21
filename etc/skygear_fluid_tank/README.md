# SkyGear Fluid Tank

A reflective sight glass and graduated scale surround the tank. The scale is decorative and does not indicate the stored amount.

![Fluid Tank](previews/skygear_fluid_tank-3d.png)

## In SkyGear

Place `skygear:fluid_tank` to use this [block geometry](RP/models/blocks/fluid_tank.geo.json). Each face uses a 32-pixel texture on the original block UV grid. The inventory uses the block model.

### [Base source](skygear_fluid_tank.bbmodel)

![Base textures](previews/skygear_fluid_tank-texture.png)

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_fluid_tank-front.png) | ![Back](previews/skygear_fluid_tank-back.png) | ![Left](previews/skygear_fluid_tank-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_fluid_tank-right.png) | ![Top](previews/skygear_fluid_tank-top.png) | ![Bottom](previews/skygear_fluid_tank-bottom.png) |

## Build and verification

The [shared builder](../_skygear/workshop.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 14 blocks in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check neighboring blocks, inventory appearance and in-world shading in Bedrock.
