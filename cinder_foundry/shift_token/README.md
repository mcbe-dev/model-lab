# Shift Token

A brass clocking-in token punched for its hook. Number nine has not been collected since the owners left.

![Three-quarter view of Shift Token](previews/shift_token-3d.png)

**9 wide × 11 high × 2 deep** · 12 cubes · [Blockbench source](shift_token.bbmodel) · [Standalone add-on](shift_token.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Cinder Foundry](../)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose, with a branch for each camera. The previews show the pose against a stand-in forearm, before the game applies its own arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/shift_token-hold-first.png) | ![Third-person grip](previews/shift_token-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/shift_token-front.png) | ![Back](previews/shift_token-back.png) | ![Left](previews/shift_token-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/shift_token-right.png) | ![Top](previews/shift_token-top.png) | ![Bottom](previews/shift_token-bottom.png) |

## Texture and icon

| Model texture · 128×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/shift_token-texture.png) | ![Enlarged icon](previews/shift_token-icon.png) |

The model texture uses the Cinder Foundry ramps with Box UV and one pixel per model unit. The icon redraws the model at 16 px with a 1 px iron outline. The preview enlarges it 16 times.

## Try it in a world

Enable both packs and run `/give @s modelling:shift_token`. The item sits in the items tab of the creative inventory. It stacks to 16.

The previews are offline renders of the exported model and texture. In-game placement of the held model remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/shift_token.json) → `minecraft:icon` → `modelling_shift_token` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/shift_token.png) |
| Held model | [Attachable](RP/attachables/shift_token.json) → [Geometry](RP/models/entity/shift_token.geo.json) + [Hand poses](RP/animations/shift_token.animation.json) + [Texture](RP/textures/entity/shift_token.png) |

The [collection tests](../check.mjs) cover the exports, the grip binding and the previews. Live Bedrock testing is pending.
