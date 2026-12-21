# SkyGear Energy Cell

Three green insulated coils sit beneath a lightning mark. The coils are decorative.

![Energy Cell](previews/skygear_energy_cell-3d.png)

## In SkyGear

Place `skygear:energy_cell` to use this [block geometry](RP/models/blocks/energy_cell.geo.json). Each face uses a 32-pixel texture on the original block UV grid. The inventory uses the block model.

### [Base source](skygear_energy_cell.bbmodel)

![Base textures](previews/skygear_energy_cell-texture.png)

### [Iron source](skygear_energy_cell_t1.bbmodel)

![Iron](previews/skygear_energy_cell_t1-3d.png)

![Iron textures](previews/skygear_energy_cell_t1-texture.png)

### [Gold source](skygear_energy_cell_t2.bbmodel)

![Gold](previews/skygear_energy_cell_t2-3d.png)

![Gold textures](previews/skygear_energy_cell_t2-texture.png)

### [Diamond source](skygear_energy_cell_t3.bbmodel)

![Diamond](previews/skygear_energy_cell_t3-3d.png)

![Diamond textures](previews/skygear_energy_cell_t3-texture.png)

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_energy_cell-front.png) | ![Back](previews/skygear_energy_cell-back.png) | ![Left](previews/skygear_energy_cell-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_energy_cell-right.png) | ![Top](previews/skygear_energy_cell-top.png) | ![Bottom](previews/skygear_energy_cell-bottom.png) |

## Build and verification

The [shared builder](../_skygear/workshop.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 14 blocks in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check neighboring blocks, inventory appearance and in-world shading in Bedrock.
