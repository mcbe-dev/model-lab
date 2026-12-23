# Canopic Jar

An alabaster jar with a jackal head lid, sealed with resin. Ammit keeps them, and nobody asks what is inside.

![Three-quarter view of Canopic Jar](previews/canopic_jar-3d.png)

**7 wide × 16 high × 9 deep** · 11 cubes · [Blockbench source](canopic_jar.bbmodel) · [Standalone add-on](canopic_jar.mcaddon) · [Gilded Pyramid](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 3, 0]. The first-person pose turns the model by [0, 20, 0] degrees and the third-person pose by [0, -20, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/canopic_jar-hold-first.png) | ![Third-person grip](previews/canopic_jar-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/canopic_jar-front.png) | ![Back](previews/canopic_jar-back.png) | ![Left](previews/canopic_jar-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/canopic_jar-right.png) | ![Top](previews/canopic_jar-top.png) | ![Bottom](previews/canopic_jar-bottom.png) |

## Texture and icon

| Model texture · 64 × 32 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/canopic_jar-texture.png) | ![Enlarged icon](previews/canopic_jar-icon.png) |

The texture uses the tomb palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel dark outline.

## Try it in a world

Enable both packs and run the command below. This material item stacks to 64. It has no scripts.

```text
/give @s modelling:canopic_jar
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/canopic_jar.json) → `minecraft:icon` → `modelling_canopic_jar` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/canopic_jar.png) |
| Held model | [Attachable](RP/attachables/canopic_jar.json) → [Geometry](RP/models/entity/canopic_jar.geo.json) + [Hand poses](RP/animations/canopic_jar.animation.json) + [Texture](RP/textures/entity/canopic_jar.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
