# Date Flatbread

Two rounds of emmer flatbread baked on the brazier stones and pressed with dates. Babi steals them from the offering tables.

![Three-quarter view of Date Flatbread](previews/date_flatbread-3d.png)

**10 wide × 5 high × 10 deep** · 9 cubes · [Blockbench source](date_flatbread.bbmodel) · [Standalone add-on](date_flatbread.mcaddon) · [Gilded Pyramid](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 1, 5]. The first-person pose turns the model by [-10, 15, 0] degrees and the third-person pose by [10, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/date_flatbread-hold-first.png) | ![Third-person grip](previews/date_flatbread-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/date_flatbread-front.png) | ![Back](previews/date_flatbread-back.png) | ![Left](previews/date_flatbread-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/date_flatbread-right.png) | ![Top](previews/date_flatbread-top.png) | ![Bottom](previews/date_flatbread-bottom.png) |

## Texture and icon

| Model texture · 64 × 64 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/date_flatbread-texture.png) | ![Enlarged icon](previews/date_flatbread-icon.png) |

The texture uses the tomb palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel dark outline.

## Try it in a world

Enable both packs and run the command below. This food item stacks to 64 and uses `minecraft:food`, `minecraft:use_animation` and `minecraft:use_modifiers`. It restores five hunger points after a 1.6 second eating animation. It has no scripts.

```text
/give @s modelling:date_flatbread
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/date_flatbread.json) → `minecraft:icon` → `modelling_date_flatbread` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/date_flatbread.png) |
| Held model | [Attachable](RP/attachables/date_flatbread.json) → [Geometry](RP/models/entity/date_flatbread.geo.json) + [Hand poses](RP/animations/date_flatbread.animation.json) + [Texture](RP/textures/entity/date_flatbread.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
