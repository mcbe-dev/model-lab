# Steel Ingot

A bar of cooled foundry steel with the stamp of the night shift. The armadillo will trade one for a warm spot by the furnace.

![Three-quarter view of Steel Ingot](previews/steel_ingot-3d.png)

**7 wide × 4 high × 12 deep** · 2 cubes · [Blockbench source](steel_ingot.bbmodel) · [Standalone add-on](steel_ingot.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Cinder Foundry](../)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose, with a branch for each camera. The previews show the pose against a stand-in forearm, before the game applies its own arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/steel_ingot-hold-first.png) | ![Third-person grip](previews/steel_ingot-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/steel_ingot-front.png) | ![Back](previews/steel_ingot-back.png) | ![Left](previews/steel_ingot-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/steel_ingot-right.png) | ![Top](previews/steel_ingot-top.png) | ![Bottom](previews/steel_ingot-bottom.png) |

## Texture and icon

| Model texture · 128×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/steel_ingot-texture.png) | ![Enlarged icon](previews/steel_ingot-icon.png) |

The model texture uses the Cinder Foundry ramps with Box UV and one pixel per model unit. The icon redraws the model at 16 px with a 1 px iron outline. The preview enlarges it 16 times.

## Try it in a world

Enable both packs and run `/give @s modelling:steel_ingot`. The item sits in the items tab of the creative inventory. It stacks to 64.

The previews are offline renders of the exported model and texture. In-game placement of the held model remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/steel_ingot.json) → `minecraft:icon` → `modelling_steel_ingot` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/steel_ingot.png) |
| Held model | [Attachable](RP/attachables/steel_ingot.json) → [Geometry](RP/models/entity/steel_ingot.geo.json) + [Hand poses](RP/animations/steel_ingot.animation.json) + [Texture](RP/textures/entity/steel_ingot.png) |

The [collection tests](../check.mjs) cover the exports, the grip binding and the previews. Live Bedrock testing is pending.
