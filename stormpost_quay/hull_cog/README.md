# Hull Cog

An eight-toothed brass cog from a propeller gearbox. The hull shop trades a sack of them for every crate. In the hand it is an open brass gear with eight teeth, four spokes and a navy axle, carried on edge from its top tooth.

![Three-quarter view of Hull Cog](previews/hull_cog-3d.png)

**6 wide × 14 high × 14 deep** · 20 cubes · [Blockbench source](hull_cog.bbmodel) · [Standalone add-on](hull_cog.mcaddon) · [Stormpost Quay](../)

## Hand poses

The attachable binds `grip_root` to the hand that holds the item and plays one fixed `hold` pose per camera. Each pose turns the model about the hand and moves its grip point into the fist. The previews show the pose in the space of the item bone, with a stand-in fist and sleeve, before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/hull_cog-hold-first.png) | ![Third-person grip](previews/hull_cog-hold-third.png) |

Position `[0, c.is_first_person ? -1.67 : -14.5, c.is_first_person ? -0.02 : -1]` · rotation `[c.is_first_person ? 80 : 0, 0, 0]`

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/hull_cog-front.png) | ![Back](previews/hull_cog-back.png) | ![Left](previews/hull_cog-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/hull_cog-right.png) | ![Top](previews/hull_cog-top.png) | ![Bottom](previews/hull_cog-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/hull_cog-texture.png) | ![Enlarged icon](previews/hull_cog-icon.png) |

The model texture is painted face by face from the collection ramps. The icon is drawn by hand in the same ramps with a one-pixel dark outline and enlarged 16 times without smoothing.

## Try it in a world

Enable both packs and run `/give @s modelling:hull_cog`. The item appears in the items tab of the creative inventory. It stacks to 64.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/hull_cog.json) → `minecraft:icon` → `modelling_hull_cog` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/hull_cog.png) |
| Held model | [Attachable](RP/attachables/hull_cog.json) → [Geometry](RP/models/entity/hull_cog.geo.json) + [Hand poses](RP/animations/hull_cog.animation.json) + [64×16 texture](RP/textures/entity/hull_cog.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders of the model and PNG. In-game hand placement remains unverified.
