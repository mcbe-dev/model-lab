# Blossom Charm

A jade disc with the gold house blossom on a red knotted cord. Regulars hang one by the door to find their way back.

![Three-quarter view of Blossom Charm](previews/blossom_charm-3d.png)

**10 wide × 17.5 high × 3 deep** · 16 cubes · [Blockbench project](blossom_charm.bbmodel) · [Standalone add-on](blossom_charm.mcaddon) · [Bamboo Teahouse](../)

## Hand poses

The hand pinches the top cord and the disc hangs below it. The attachable binds the `grip_root` bone to the hand and plays one fixed `hold` pose for each camera perspective. In the previews a plain fist and sleeve mark the hand bone before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/blossom_charm-hold-first.png) | ![Third-person grip](previews/blossom_charm-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/blossom_charm-front.png) | ![Back](previews/blossom_charm-back.png) | ![Left](previews/blossom_charm-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/blossom_charm-right.png) | ![Top](previews/blossom_charm-top.png) | ![Bottom](previews/blossom_charm-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/blossom_charm-texture.png) | ![Enlarged inventory icon](previews/blossom_charm-icon.png) |

The icon is a hand-drawn 16 by 16 picture of the model in the collection palette, shown at 16 times its size.

## Try it in a world

Enable both packs and run `/give @s modelling:blossom_charm`. Charm item. It stacks to 1 and sits in the equipment tab of the creative inventory.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/blossom_charm.json) → `minecraft:icon` → `modelling_blossom_charm` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/blossom_charm.png) |
| Held model | [Attachable](RP/attachables/blossom_charm.json) → [Geometry](RP/models/entity/blossom_charm.geo.json) + [Hand poses](RP/animations/blossom_charm.animation.json) + [Texture](RP/textures/entity/blossom_charm.png) |

The [collection tests](../check.mjs) cover the item components, the icon, the attachable, the geometry binding and the UV layout. The previews are offline renders. In-game hand placement remains unverified.
