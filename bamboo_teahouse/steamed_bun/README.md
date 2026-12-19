# Steamed Bun

A soft bun from the top steamer, pleated by the panda and marked with a red dot so the magpie knows it has pork inside.

![Three-quarter view of Steamed Bun](previews/steamed_bun-3d.png)

**12 wide × 7 high × 12 deep** · 14 cubes · [Blockbench project](steamed_bun.bbmodel) · [Standalone add-on](steamed_bun.mcaddon) · [Bamboo Teahouse](../)

## Hand poses

The fingers pinch the back edge of the steamer paper, so the bun sits upright in front of the hand like a small plate. The attachable binds the `grip_root` bone to the hand and plays one fixed `hold` pose for each camera perspective. In the previews a plain fist and sleeve mark the hand bone before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/steamed_bun-hold-first.png) | ![Third-person grip](previews/steamed_bun-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/steamed_bun-front.png) | ![Back](previews/steamed_bun-back.png) | ![Left](previews/steamed_bun-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/steamed_bun-right.png) | ![Top](previews/steamed_bun-top.png) | ![Bottom](previews/steamed_bun-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/steamed_bun-texture.png) | ![Enlarged inventory icon](previews/steamed_bun-icon.png) |

The icon is a hand-drawn 16 by 16 picture of the model in the collection palette, shown at 16 times its size.

## Try it in a world

Enable both packs and run `/give @s modelling:steamed_bun`. Food item. Eating it restores 6 hunger points. It stacks to 64 and sits in the items tab of the creative inventory.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/steamed_bun.json) → `minecraft:icon` → `modelling_steamed_bun` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/steamed_bun.png) |
| Held model | [Attachable](RP/attachables/steamed_bun.json) → [Geometry](RP/models/entity/steamed_bun.geo.json) + [Hand poses](RP/animations/steamed_bun.animation.json) + [Texture](RP/textures/entity/steamed_bun.png) |

The [collection tests](../check.mjs) cover the item components, the icon, the attachable, the geometry binding and the UV layout. The previews are offline renders. In-game hand placement remains unverified.
