# Tea Leaves

A twist of rolled oolong leaves tied with red thread. The tortoise picks them on the terraces behind the kitchen.

![Three-quarter view of Tea Leaves](previews/tea_leaves-3d.png)

**14.7 wide × 14.6 high × 5.8 deep** · 15 cubes · [Blockbench project](tea_leaves.bbmodel) · [Standalone add-on](tea_leaves.mcaddon) · [Bamboo Teahouse](../)

## Hand poses

The hand closes on the red thread, and the leaves lean forward over the fingers like a sprig. The attachable binds the `grip_root` bone to the hand and plays one fixed `hold` pose for each camera perspective. In the previews a plain fist and sleeve mark the hand bone before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/tea_leaves-hold-first.png) | ![Third-person grip](previews/tea_leaves-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/tea_leaves-front.png) | ![Back](previews/tea_leaves-back.png) | ![Left](previews/tea_leaves-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/tea_leaves-right.png) | ![Top](previews/tea_leaves-top.png) | ![Bottom](previews/tea_leaves-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/tea_leaves-texture.png) | ![Enlarged inventory icon](previews/tea_leaves-icon.png) |

The icon is a hand-drawn 16 by 16 picture of the model in the collection palette, shown at 16 times its size.

## Try it in a world

Enable both packs and run `/give @s modelling:tea_leaves`. Material item. It stacks to 64 and sits in the nature tab of the creative inventory.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/tea_leaves.json) → `minecraft:icon` → `modelling_tea_leaves` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/tea_leaves.png) |
| Held model | [Attachable](RP/attachables/tea_leaves.json) → [Geometry](RP/models/entity/tea_leaves.geo.json) + [Hand poses](RP/animations/tea_leaves.animation.json) + [Texture](RP/textures/entity/tea_leaves.png) |

The [collection tests](../check.mjs) cover the item components, the icon, the attachable, the geometry binding and the UV layout. The previews are offline renders. In-game hand placement remains unverified.
