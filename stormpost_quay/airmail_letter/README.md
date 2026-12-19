# Airmail Letter

An express letter in the striped airmail border, sealed with red wax. The wren knows where it goes. In the hand it is a thick envelope with the striped border, a red seal on the flap and a navy stamp on the front, held by its back corner.

![Three-quarter view of Airmail Letter](previews/airmail_letter-3d.png)

**5 wide × 9 high × 13 deep** · 6 cubes · [Blockbench source](airmail_letter.bbmodel) · [Standalone add-on](airmail_letter.mcaddon) · [Stormpost Quay](../)

## Hand poses

The attachable binds `grip_root` to the hand that holds the item and plays one fixed `hold` pose per camera. Each pose turns the model about the hand and moves its grip point into the fist. The previews show the pose in the space of the item bone, with a stand-in fist and sleeve, before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/airmail_letter-hold-first.png) | ![Third-person grip](previews/airmail_letter-hold-third.png) |

Position `[0, c.is_first_person ? -6.28 : -9.5, c.is_first_person ? 0.19 : -5.5]` · rotation `[c.is_first_person ? 80 : 0, 0, 0]`

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/airmail_letter-front.png) | ![Back](previews/airmail_letter-back.png) | ![Left](previews/airmail_letter-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/airmail_letter-right.png) | ![Top](previews/airmail_letter-top.png) | ![Bottom](previews/airmail_letter-bottom.png) |

## Texture and icon

| Model texture · 64×32 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/airmail_letter-texture.png) | ![Enlarged icon](previews/airmail_letter-icon.png) |

The model texture is painted face by face from the collection ramps. The icon is drawn by hand in the same ramps with a one-pixel dark outline and enlarged 16 times without smoothing.

## Try it in a world

Enable both packs and run `/give @s modelling:airmail_letter`. The item appears in the items tab of the creative inventory. It stacks to 16.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/airmail_letter.json) → `minecraft:icon` → `modelling_airmail_letter` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/airmail_letter.png) |
| Held model | [Attachable](RP/attachables/airmail_letter.json) → [Geometry](RP/models/entity/airmail_letter.geo.json) + [Hand poses](RP/animations/airmail_letter.animation.json) + [64×32 texture](RP/textures/entity/airmail_letter.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders of the model and PNG. In-game hand placement remains unverified.
