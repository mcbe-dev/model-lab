# Sea Pearl

A cream pearl in a rose cockle from the clams on the gate. The keymaster takes them as toll.

![Three-quarter view of Sea Pearl](previews/sea_pearl-3d.png)

**12 wide × 14 high × 15 deep** · 17 cubes · [Blockbench source](sea_pearl.bbmodel) · [Standalone add-on](sea_pearl.mcaddon) · [Brinebound](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 2, 7.5]. The first-person pose turns the model by [-10, 20, 0] degrees and the third-person pose by [10, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/sea_pearl-hold-first.png) | ![Third-person grip](previews/sea_pearl-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/sea_pearl-front.png) | ![Back](previews/sea_pearl-back.png) | ![Left](previews/sea_pearl-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/sea_pearl-right.png) | ![Top](previews/sea_pearl-top.png) | ![Bottom](previews/sea_pearl-bottom.png) |

## Texture and icon

| Model texture · 64 × 64 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/sea_pearl-texture.png) | ![Enlarged icon](previews/sea_pearl-icon.png) |

The texture uses the crew palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel outline in a dark tone of the neighboring material.

## Try it in a world

Enable both packs and run the command below. This material item stacks to 64. It has no scripts.

```text
/give @s modelling:sea_pearl
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/sea_pearl.json) → `minecraft:icon` → `modelling_sea_pearl` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/sea_pearl.png) |
| Held model | [Attachable](RP/attachables/sea_pearl.json) → [Geometry](RP/models/entity/sea_pearl.geo.json) + [Hand poses](RP/animations/sea_pearl.animation.json) + [Texture](RP/textures/entity/sea_pearl.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
