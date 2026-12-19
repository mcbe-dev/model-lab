# Kitchen Cleaver

The wok panda's spare cleaver. A broad iron blade on a bamboo handle, sharp enough to split a scallion the long way.

![Three-quarter view of Kitchen Cleaver](previews/kitchen_cleaver-3d.png)

**3 wide × 15 high × 7.5 deep** · 5 cubes · [Blockbench project](kitchen_cleaver.bbmodel) · [Standalone add-on](kitchen_cleaver.mcaddon) · [Bamboo Teahouse](../)

## Hand poses

The hand closes on the bamboo handle. The blade points forward and up with the edge facing down. The attachable binds the `grip_root` bone to the hand and plays one fixed `hold` pose for each camera perspective. In the previews a plain fist and sleeve mark the hand bone before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/kitchen_cleaver-hold-first.png) | ![Third-person grip](previews/kitchen_cleaver-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/kitchen_cleaver-front.png) | ![Back](previews/kitchen_cleaver-back.png) | ![Left](previews/kitchen_cleaver-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/kitchen_cleaver-right.png) | ![Top](previews/kitchen_cleaver-top.png) | ![Bottom](previews/kitchen_cleaver-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/kitchen_cleaver-texture.png) | ![Enlarged inventory icon](previews/kitchen_cleaver-icon.png) |

The icon is a hand-drawn 16 by 16 picture of the model in the collection palette, shown at 16 times its size.

## Try it in a world

Enable both packs and run `/give @s modelling:kitchen_cleaver`. Tool item. It is held like a tool and deals 4 damage. It stacks to 1 and sits in the equipment tab of the creative inventory.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/kitchen_cleaver.json) → `minecraft:icon` → `modelling_kitchen_cleaver` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/kitchen_cleaver.png) |
| Held model | [Attachable](RP/attachables/kitchen_cleaver.json) → [Geometry](RP/models/entity/kitchen_cleaver.geo.json) + [Hand poses](RP/animations/kitchen_cleaver.animation.json) + [Texture](RP/textures/entity/kitchen_cleaver.png) |

The [collection tests](../check.mjs) cover the item components, the icon, the attachable, the geometry binding and the UV layout. The previews are offline renders. In-game hand placement remains unverified.
