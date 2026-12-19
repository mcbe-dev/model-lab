# Jade Tea

Green tea in a porcelain cup with a jade band. Always drinkable, even on a full stomach, and the noodle sage swears it cures impatience.

![Three-quarter view of Jade Tea](previews/jade_tea-3d.png)

**12 wide × 8 high × 12 deep** · 14 cubes · [Blockbench project](jade_tea.bbmodel) · [Standalone add-on](jade_tea.mcaddon) · [Bamboo Teahouse](../)

## Hand poses

The fingers wrap the back of the cup and keep it upright on its saucer. The attachable binds the `grip_root` bone to the hand and plays one fixed `hold` pose for each camera perspective. In the previews a plain fist and sleeve mark the hand bone before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/jade_tea-hold-first.png) | ![Third-person grip](previews/jade_tea-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/jade_tea-front.png) | ![Back](previews/jade_tea-back.png) | ![Left](previews/jade_tea-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/jade_tea-right.png) | ![Top](previews/jade_tea-top.png) | ![Bottom](previews/jade_tea-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/jade_tea-texture.png) | ![Enlarged inventory icon](previews/jade_tea-icon.png) |

The icon is a hand-drawn 16 by 16 picture of the model in the collection palette, shown at 16 times its size.

## Try it in a world

Enable both packs and run `/give @s modelling:jade_tea`. Drink item. Drinking it restores 2 hunger points, even when the hunger bar is full. It stacks to 64 and sits in the items tab of the creative inventory.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/jade_tea.json) → `minecraft:icon` → `modelling_jade_tea` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/jade_tea.png) |
| Held model | [Attachable](RP/attachables/jade_tea.json) → [Geometry](RP/models/entity/jade_tea.geo.json) + [Hand poses](RP/animations/jade_tea.animation.json) + [Texture](RP/textures/entity/jade_tea.png) |

The [collection tests](../check.mjs) cover the item components, the icon, the attachable, the geometry binding and the UV layout. The previews are offline renders. In-game hand placement remains unverified.
