# Golden Ankh

The key of life in beaten gold with a lapis inlay. The colossus carries one inside its chest, and it drops when the sun goes out.

![Three-quarter view of Golden Ankh](previews/golden_ankh-3d.png)

**11 wide × 16 high × 3 deep** · 16 cubes · [Blockbench source](golden_ankh.bbmodel) · [Standalone add-on](golden_ankh.mcaddon) · [Gilded Pyramid](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 1, 0]. The first-person pose turns the model by [-10, 20, 0] degrees and the third-person pose by [10, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/golden_ankh-hold-first.png) | ![Third-person grip](previews/golden_ankh-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/golden_ankh-front.png) | ![Back](previews/golden_ankh-back.png) | ![Left](previews/golden_ankh-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/golden_ankh-right.png) | ![Top](previews/golden_ankh-top.png) | ![Bottom](previews/golden_ankh-bottom.png) |

## Texture and icon

| Model texture · 64 × 16 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/golden_ankh-texture.png) | ![Enlarged icon](previews/golden_ankh-icon.png) |

The texture uses the tomb palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel dark outline.

## Try it in a world

Enable both packs and run the command below. This trinket item stacks to 64. It has no scripts.

```text
/give @s modelling:golden_ankh
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/golden_ankh.json) → `minecraft:icon` → `modelling_golden_ankh` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/golden_ankh.png) |
| Held model | [Attachable](RP/attachables/golden_ankh.json) → [Geometry](RP/models/entity/golden_ankh.geo.json) + [Hand poses](RP/animations/golden_ankh.animation.json) + [Texture](RP/textures/entity/golden_ankh.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
