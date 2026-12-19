# Salvage Hook

A brass gaff hook on an oak shaft with a rope grip. The salvagers drag wreck crates up the gate with it.

![Three-quarter view of Salvage Hook](previews/salvage_hook-3d.png)

**3 wide × 16 high × 9 deep** · 10 cubes · [Blockbench source](salvage_hook.bbmodel) · [Standalone add-on](salvage_hook.mcaddon) · [Brinebound](../README.md)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose per perspective. The grip point sits at [0, 3, 0]. The first-person pose turns the model by [50, 10, 0] degrees and the third-person pose by [45, 0, 0] degrees. Both previews draw a plain arm that hangs from the fist along the hand slot axis, before the player arm swings. The arm is preview scenery.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/salvage_hook-hold-first.png) | ![Third-person grip](previews/salvage_hook-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/salvage_hook-front.png) | ![Back](previews/salvage_hook-back.png) | ![Left](previews/salvage_hook-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/salvage_hook-right.png) | ![Top](previews/salvage_hook-top.png) | ![Bottom](previews/salvage_hook-bottom.png) |

## Texture and icon

| Model texture · 64 × 16 | Inventory icon · 16 × 16 |
|:---:|:---:|
| ![Enlarged box UV texture](previews/salvage_hook-texture.png) | ![Enlarged icon](previews/salvage_hook-icon.png) |

The texture uses the crew palette and the same box UV painter as the blocks. The icon is drawn by hand to match the model, with a one-pixel outline in a dark tone of the neighboring material.

## Try it in a world

Enable both packs and run the command below. This tool item stacks to one and uses `minecraft:hand_equipped`. It is held like a tool and has no special behavior. It has no scripts.

```text
/give @s modelling:salvage_hook
```

The previews are offline renders of the exported model and texture. In-game placement of the hold pose still needs a live world test.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/salvage_hook.json) → `minecraft:icon` → `modelling_salvage_hook` in the [item atlas](RP/textures/item_texture.json) → [16 × 16 icon](RP/textures/items/salvage_hook.png) |
| Held model | [Attachable](RP/attachables/salvage_hook.json) → [Geometry](RP/models/entity/salvage_hook.geo.json) + [Hand poses](RP/animations/salvage_hook.animation.json) + [Texture](RP/textures/entity/salvage_hook.png) |

The [collection tests](../check.mjs) cover the exports, binding, texture and previews.
