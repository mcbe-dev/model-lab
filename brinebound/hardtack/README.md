# Hardtack

Two square ship's biscuits tied with twine, baked hard enough to survive a wreck. Someone has already bitten a corner off the top one.

![Three-quarter view of Hardtack](previews/hardtack-3d.png)

**11 wide × 6 high × 10 deep** · 13 cubes · [Blockbench source](hardtack.bbmodel) · [Standalone add-on](hardtack.mcaddon) · [Brinebound](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 2, 6.5]. The first-person pose turns the model by [-10, 15, 0] degrees and the third-person pose by [10, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/hardtack-hold-first.png) | ![Third-person grip](previews/hardtack-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/hardtack-front.png) | ![Back](previews/hardtack-back.png) | ![Left](previews/hardtack-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/hardtack-right.png) | ![Top](previews/hardtack-top.png) | ![Bottom](previews/hardtack-bottom.png) |

## Texture and icon

| Model texture · 64 × 32 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/hardtack-texture.png) | ![Enlarged icon](previews/hardtack-icon.png) |

The texture uses the crew palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel outline in a dark tone of the neighboring material.

## Try it in a world

Enable both packs and run the command below. This food item stacks to 64 and uses `minecraft:food`, `minecraft:use_animation` and `minecraft:use_modifiers`. It restores four hunger points after a 1.6 second eating animation. It has no scripts.

```text
/give @s modelling:hardtack
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/hardtack.json) → `minecraft:icon` → `modelling_hardtack` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/hardtack.png) |
| Held model | [Attachable](RP/attachables/hardtack.json) → [Geometry](RP/models/entity/hardtack.geo.json) + [Hand poses](RP/animations/hardtack.animation.json) + [Texture](RP/textures/entity/hardtack.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
