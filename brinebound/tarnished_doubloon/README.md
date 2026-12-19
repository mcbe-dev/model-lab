# Tarnished Doubloon

A gold coin stamped with an anchor on both faces. Sea water left green spots around its rim.

![Three-quarter view of Tarnished Doubloon](previews/tarnished_doubloon-3d.png)

**10 wide × 10 high × 4 deep** · 15 cubes · [Blockbench source](tarnished_doubloon.bbmodel) · [Standalone add-on](tarnished_doubloon.mcaddon) · [Brinebound](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 1, 2.5]. The first-person pose turns the model by [0, 25, 0] degrees and the third-person pose by [0, -30, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/tarnished_doubloon-hold-first.png) | ![Third-person grip](previews/tarnished_doubloon-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/tarnished_doubloon-front.png) | ![Back](previews/tarnished_doubloon-back.png) | ![Left](previews/tarnished_doubloon-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/tarnished_doubloon-right.png) | ![Top](previews/tarnished_doubloon-top.png) | ![Bottom](previews/tarnished_doubloon-bottom.png) |

## Texture and icon

| Model texture · 64 × 32 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/tarnished_doubloon-texture.png) | ![Enlarged icon](previews/tarnished_doubloon-icon.png) |

The texture uses the crew palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel outline in a dark tone of the neighboring material.

## Try it in a world

Enable both packs and run the command below. This trinket item stacks to 64. It has no scripts.

```text
/give @s modelling:tarnished_doubloon
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/tarnished_doubloon.json) → `minecraft:icon` → `modelling_tarnished_doubloon` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/tarnished_doubloon.png) |
| Held model | [Attachable](RP/attachables/tarnished_doubloon.json) → [Geometry](RP/models/entity/tarnished_doubloon.geo.json) + [Hand poses](RP/animations/tarnished_doubloon.animation.json) + [Texture](RP/textures/entity/tarnished_doubloon.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
