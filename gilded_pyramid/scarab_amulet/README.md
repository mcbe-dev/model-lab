# Scarab Amulet

A lapis scarab with gilded wings pushing a little gold sun. Thieves wore them for luck and the tomb kept them anyway.

![Three-quarter view of Scarab Amulet](previews/scarab_amulet-3d.png)

**16 wide × 6 high × 14 deep** · 14 cubes · [Blockbench source](scarab_amulet.bbmodel) · [Standalone add-on](scarab_amulet.mcaddon) · [Gilded Pyramid](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 1, 3]. The first-person pose turns the model by [-20, 20, 0] degrees and the third-person pose by [10, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/scarab_amulet-hold-first.png) | ![Third-person grip](previews/scarab_amulet-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/scarab_amulet-front.png) | ![Back](previews/scarab_amulet-back.png) | ![Left](previews/scarab_amulet-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/scarab_amulet-right.png) | ![Top](previews/scarab_amulet-top.png) | ![Bottom](previews/scarab_amulet-bottom.png) |

## Texture and icon

| Model texture · 64 × 32 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/scarab_amulet-texture.png) | ![Enlarged icon](previews/scarab_amulet-icon.png) |

The texture uses the tomb palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel dark outline.

## Try it in a world

Enable both packs and run the command below. This material item stacks to 64. It has no scripts.

```text
/give @s modelling:scarab_amulet
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/scarab_amulet.json) → `minecraft:icon` → `modelling_scarab_amulet` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/scarab_amulet.png) |
| Held model | [Attachable](RP/attachables/scarab_amulet.json) → [Geometry](RP/models/entity/scarab_amulet.geo.json) + [Hand poses](RP/animations/scarab_amulet.animation.json) + [Texture](RP/textures/entity/scarab_amulet.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
