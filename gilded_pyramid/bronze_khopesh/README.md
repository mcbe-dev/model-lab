# Bronze Khopesh

A bronze sickle sword with a linen-wrapped grip. Sekhmet's shadows carry them and drop one now and then.

![Three-quarter view of Bronze Khopesh](previews/bronze_khopesh-3d.png)

**3 wide × 16 high × 7 deep** · 10 cubes · [Blockbench source](bronze_khopesh.bbmodel) · [Standalone add-on](bronze_khopesh.mcaddon) · [Gilded Pyramid](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 3, 0]. The first-person pose turns the model by [40, 10, 0] degrees and the third-person pose by [40, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/bronze_khopesh-hold-first.png) | ![Third-person grip](previews/bronze_khopesh-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/bronze_khopesh-front.png) | ![Back](previews/bronze_khopesh-back.png) | ![Left](previews/bronze_khopesh-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/bronze_khopesh-right.png) | ![Top](previews/bronze_khopesh-top.png) | ![Bottom](previews/bronze_khopesh-bottom.png) |

## Texture and icon

| Model texture · 64 × 16 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/bronze_khopesh-texture.png) | ![Enlarged icon](previews/bronze_khopesh-icon.png) |

The texture uses the tomb palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel dark outline.

## Try it in a world

Enable both packs and run the command below. This tool item stacks to one and uses `minecraft:hand_equipped`. It is held like a tool and has no special behavior. It has no scripts.

```text
/give @s modelling:bronze_khopesh
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/bronze_khopesh.json) → `minecraft:icon` → `modelling_bronze_khopesh` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/bronze_khopesh.png) |
| Held model | [Attachable](RP/attachables/bronze_khopesh.json) → [Geometry](RP/models/entity/bronze_khopesh.geo.json) + [Hand poses](RP/animations/bronze_khopesh.animation.json) + [Texture](RP/textures/entity/bronze_khopesh.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
