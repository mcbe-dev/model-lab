# SkyGear Crusher

Twin rollers turn in opposite directions under a striped intake.

![Crusher](previews/skygear_crusher-3d.png)

## In SkyGear

Place `skygear:crusher` to use this [block geometry](RP/models/blocks/crusher.geo.json). Each face uses a 32-pixel texture on the original block UV grid. The inventory uses the block model. The working texture advances every four ticks. The loop does not measure elapsed work.

### [Base source](skygear_crusher.bbmodel)

![Base working](previews/skygear_crusher-working.gif)

![Base textures](previews/skygear_crusher-texture.png)

### [Iron source](skygear_crusher_t1.bbmodel)

![Iron](previews/skygear_crusher_t1-3d.png)

![Iron working](previews/skygear_crusher_t1-working.gif)

![Iron textures](previews/skygear_crusher_t1-texture.png)

### [Gold source](skygear_crusher_t2.bbmodel)

![Gold](previews/skygear_crusher_t2-3d.png)

![Gold working](previews/skygear_crusher_t2-working.gif)

![Gold textures](previews/skygear_crusher_t2-texture.png)

### [Diamond source](skygear_crusher_t3.bbmodel)

![Diamond](previews/skygear_crusher_t3-3d.png)

![Diamond working](previews/skygear_crusher_t3-working.gif)

![Diamond textures](previews/skygear_crusher_t3-texture.png)

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_crusher-front.png) | ![Back](previews/skygear_crusher-back.png) | ![Left](previews/skygear_crusher-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_crusher-right.png) | ![Top](previews/skygear_crusher-top.png) | ![Bottom](previews/skygear_crusher-bottom.png) |

## Build and verification

The [shared builder](../_skygear/workshop.py) uses Python, Pillow and NumPy. Pass an absolute SkyGear checkout path. The script updates all 14 blocks in the batch and writes directly to that checkout. The [combined patch](../_skygear/workshop.patch) targets SkyGear 62446b1e. Check it with `git apply --check` and deploy the matching resource pack and server together.

These are offline renders. Check neighboring blocks, inventory appearance and in-world shading in Bedrock.
