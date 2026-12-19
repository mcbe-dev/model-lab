# Forge Hammer

A smith's cross-peen hammer with a slate head and a worn ash handle. It is held like a tool and hits a little harder than a fist.

![Three-quarter view of Forge Hammer](previews/forge_hammer-3d.png)

**5 wide × 15 high × 11 deep** · 10 cubes · [Blockbench source](forge_hammer.bbmodel) · [Standalone add-on](forge_hammer.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Cinder Foundry](../)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose, with a branch for each camera. The previews show the pose against a stand-in forearm, before the game applies its own arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/forge_hammer-hold-first.png) | ![Third-person grip](previews/forge_hammer-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/forge_hammer-front.png) | ![Back](previews/forge_hammer-back.png) | ![Left](previews/forge_hammer-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/forge_hammer-right.png) | ![Top](previews/forge_hammer-top.png) | ![Bottom](previews/forge_hammer-bottom.png) |

## Texture and icon

| Model texture · 128×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/forge_hammer-texture.png) | ![Enlarged icon](previews/forge_hammer-icon.png) |

The model texture uses the Cinder Foundry ramps with Box UV and one pixel per model unit. The icon redraws the model at 16 px with a 1 px iron outline. The preview enlarges it 16 times.

## Try it in a world

Enable both packs and run `/give @s modelling:forge_hammer`. The item sits in the equipment tab of the creative inventory. It stacks to 1. It is held like a tool and deals 5 damage.

The previews are offline renders of the exported model and texture. In-game placement of the held model remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/forge_hammer.json) → `minecraft:icon` → `modelling_forge_hammer` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/forge_hammer.png) |
| Held model | [Attachable](RP/attachables/forge_hammer.json) → [Geometry](RP/models/entity/forge_hammer.geo.json) + [Hand poses](RP/animations/forge_hammer.animation.json) + [Texture](RP/textures/entity/forge_hammer.png) |

The [collection tests](../check.mjs) cover the exports, the grip binding and the previews. Live Bedrock testing is pending.
