# Postmark Stamp

The quay master's rubber stamp on a turned timber handle. One press marks a parcel cleared for flight. In the hand it is a timber stamp with a brass collar and a red pad that carries the bolt, held by the knob with the pad down.

![Three-quarter view of Postmark Stamp](previews/postmark_stamp-3d.png)

**8 wide × 12 high × 8 deep** · 8 cubes · [Blockbench source](postmark_stamp.bbmodel) · [Standalone add-on](postmark_stamp.mcaddon) · [Stormpost Quay](../)

## Hand poses

The attachable binds `grip_root` to the hand that holds the item and plays one fixed `hold` pose per camera. Each pose turns the model about the hand and moves its grip point into the fist. The previews show the pose in the space of the item bone, with a stand-in fist and sleeve, before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/postmark_stamp-hold-first.png) | ![Third-person grip](previews/postmark_stamp-hold-third.png) |

Position `[0, c.is_first_person ? -3.15 : -11, c.is_first_person ? 8.36 : -1]` · rotation `[c.is_first_person ? 80 : 0, 0, 0]`

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/postmark_stamp-front.png) | ![Back](previews/postmark_stamp-back.png) | ![Left](previews/postmark_stamp-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/postmark_stamp-right.png) | ![Top](previews/postmark_stamp-top.png) | ![Bottom](previews/postmark_stamp-bottom.png) |

## Texture and icon

| Model texture · 64×32 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/postmark_stamp-texture.png) | ![Enlarged icon](previews/postmark_stamp-icon.png) |

The model texture is painted face by face from the collection ramps. The icon is drawn by hand in the same ramps with a one-pixel dark outline and enlarged 16 times without smoothing.

## Try it in a world

Enable both packs and run `/give @s modelling:postmark_stamp`. The item appears in the equipment tab of the creative inventory. It stacks to 1. It is held like a tool.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/postmark_stamp.json) → `minecraft:icon` → `modelling_postmark_stamp` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/postmark_stamp.png) |
| Held model | [Attachable](RP/attachables/postmark_stamp.json) → [Geometry](RP/models/entity/postmark_stamp.geo.json) + [Hand poses](RP/animations/postmark_stamp.animation.json) + [64×32 texture](RP/textures/entity/postmark_stamp.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders of the model and PNG. In-game hand placement remains unverified.
