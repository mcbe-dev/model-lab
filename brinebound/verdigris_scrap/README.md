# Verdigris Scrap

A torn and buckled sheet of copper plating with two rivets left. Salvagers melt it down for patches.

![Three-quarter view of Verdigris Scrap](previews/verdigris_scrap-3d.png)

**16 wide × 6 high × 11 deep** · 12 cubes · [Blockbench source](verdigris_scrap.bbmodel) · [Standalone add-on](verdigris_scrap.mcaddon) · [Brinebound](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [-8.5, 1.5, 1]. The first-person pose turns the model by [0, 70, -20] degrees and the third-person pose by [0, 90, -15] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/verdigris_scrap-hold-first.png) | ![Third-person grip](previews/verdigris_scrap-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/verdigris_scrap-front.png) | ![Back](previews/verdigris_scrap-back.png) | ![Left](previews/verdigris_scrap-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/verdigris_scrap-right.png) | ![Top](previews/verdigris_scrap-top.png) | ![Bottom](previews/verdigris_scrap-bottom.png) |

## Texture and icon

| Model texture · 64 × 32 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/verdigris_scrap-texture.png) | ![Enlarged icon](previews/verdigris_scrap-icon.png) |

The texture uses the crew palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel outline in a dark tone of the neighboring material.

## Try it in a world

Enable both packs and run the command below. This material item stacks to 64. It has no scripts.

```text
/give @s modelling:verdigris_scrap
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/verdigris_scrap.json) → `minecraft:icon` → `modelling_verdigris_scrap` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/verdigris_scrap.png) |
| Held model | [Attachable](RP/attachables/verdigris_scrap.json) → [Geometry](RP/models/entity/verdigris_scrap.geo.json) + [Hand poses](RP/animations/verdigris_scrap.animation.json) + [Texture](RP/textures/entity/verdigris_scrap.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
