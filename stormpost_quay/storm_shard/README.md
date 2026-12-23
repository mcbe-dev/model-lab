# Storm Shard

A splinter of lightning that the thunder ram shook loose. It stays warm in the hand and hums near the lamps. In the hand it is a zigzag bolt with a leather grip around the lower blade, held out like a wand.

![Three-quarter view of Storm Shard](previews/storm_shard-3d.png)

**4 wide × 18 high × 8 deep** · 10 cubes · [Blockbench source](storm_shard.bbmodel) · [Standalone add-on](storm_shard.mcaddon) · [Stormpost Quay](../)

## Hand poses

The attachable binds `grip_root` to the hand that holds the item and plays one fixed `hold` pose per camera. Each pose turns the model about the hand and moves its grip point into the fist. The previews show the pose in the space of the item bone, with a stand-in fist and sleeve, before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/storm_shard-hold-first.png) | ![Third-person grip](previews/storm_shard-hold-third.png) |

Position `[0, c.is_first_person ? -1.43 : -2.48, c.is_first_person ? 2.06 : 1.9]` · rotation `[c.is_first_person ? 80 : 60, 0, 0]`

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/storm_shard-front.png) | ![Back](previews/storm_shard-back.png) | ![Left](previews/storm_shard-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/storm_shard-right.png) | ![Top](previews/storm_shard-top.png) | ![Bottom](previews/storm_shard-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/storm_shard-texture.png) | ![Enlarged icon](previews/storm_shard-icon.png) |

The model texture is painted face by face from the collection ramps. The icon is drawn by hand in the same ramps with a one-pixel dark outline and enlarged 16 times without smoothing.

## Try it in a world

Enable both packs and run `/give @s modelling:storm_shard`. The item appears in the items tab of the creative inventory. It stacks to 64. It shimmers with the enchantment glint.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/storm_shard.json) → `minecraft:icon` → `modelling_storm_shard` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/storm_shard.png) |
| Held model | [Attachable](RP/attachables/storm_shard.json) → [Geometry](RP/models/entity/storm_shard.geo.json) + [Hand poses](RP/animations/storm_shard.animation.json) + [64×16 texture](RP/textures/entity/storm_shard.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders of the model and PNG. In-game hand placement remains unverified.
