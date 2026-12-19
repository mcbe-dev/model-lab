# Courier Cocoa

Hot cocoa in an enamel flight mug. Pilots drink it on the landing while the parcels are weighed. In the hand it is a navy enamel mug with a red band, a cream rim and a cream foot, held upright by the handle.

![Three-quarter view of Courier Cocoa](previews/courier_cocoa-3d.png)

**8 wide × 10 high × 11 deep** · 20 cubes · [Blockbench source](courier_cocoa.bbmodel) · [Standalone add-on](courier_cocoa.mcaddon) · [Stormpost Quay](../)

## Hand poses

The attachable binds `grip_root` to the hand that holds the item and plays one fixed `hold` pose per camera. Each pose turns the model about the hand and moves its grip point into the fist. The previews show the pose in the space of the item bone, with a stand-in fist and sleeve, before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/courier_cocoa-hold-first.png) | ![Third-person grip](previews/courier_cocoa-hold-third.png) |

Position `[0, c.is_first_person ? -8.28 : -6.5, c.is_first_person ? 2.88 : -7]` · rotation `[c.is_first_person ? 80 : 0, 0, 0]`

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/courier_cocoa-front.png) | ![Back](previews/courier_cocoa-back.png) | ![Left](previews/courier_cocoa-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/courier_cocoa-right.png) | ![Top](previews/courier_cocoa-top.png) | ![Bottom](previews/courier_cocoa-bottom.png) |

## Texture and icon

| Model texture · 64×32 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/courier_cocoa-texture.png) | ![Enlarged icon](previews/courier_cocoa-icon.png) |

The model texture is painted face by face from the collection ramps. The icon is drawn by hand in the same ramps with a one-pixel dark outline and enlarged 16 times without smoothing.

## Try it in a world

Enable both packs and run `/give @s modelling:courier_cocoa`. The item appears in the items tab of the creative inventory. It stacks to 16. It restores 4 hunger with a drinking animation and can be drunk at full hunger.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/courier_cocoa.json) → `minecraft:icon` → `modelling_courier_cocoa` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/courier_cocoa.png) |
| Held model | [Attachable](RP/attachables/courier_cocoa.json) → [Geometry](RP/models/entity/courier_cocoa.geo.json) + [Hand poses](RP/animations/courier_cocoa.animation.json) + [64×32 texture](RP/textures/entity/courier_cocoa.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders of the model and PNG. In-game hand placement remains unverified.
