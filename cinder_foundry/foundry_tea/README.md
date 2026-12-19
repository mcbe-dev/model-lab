# Foundry Tea

Strong black tea in a chipped enamel mug, brewed on the lid of the pouring furnace. It is always hot and can be drunk at any time.

![Three-quarter view of Foundry Tea](previews/foundry_tea-3d.png)

**10 wide × 15 high × 7 deep** · 12 cubes · [Blockbench source](foundry_tea.bbmodel) · [Standalone add-on](foundry_tea.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Cinder Foundry](../)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose, with a branch for each camera. The previews show the pose against a stand-in forearm, before the game applies its own arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/foundry_tea-hold-first.png) | ![Third-person grip](previews/foundry_tea-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/foundry_tea-front.png) | ![Back](previews/foundry_tea-back.png) | ![Left](previews/foundry_tea-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/foundry_tea-right.png) | ![Top](previews/foundry_tea-top.png) | ![Bottom](previews/foundry_tea-bottom.png) |

## Texture and icon

| Model texture · 128×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/foundry_tea-texture.png) | ![Enlarged icon](previews/foundry_tea-icon.png) |

The model texture uses the Cinder Foundry ramps with Box UV and one pixel per model unit. The icon redraws the model at 16 px with a 1 px iron outline. The preview enlarges it 16 times.

## Try it in a world

Enable both packs and run `/give @s modelling:foundry_tea`. The item sits in the items tab of the creative inventory. It stacks to 16. It restores 3 hunger points, plays the drink animation and can be drunk on a full stomach.

The previews are offline renders of the exported model and texture. In-game placement of the held model remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/foundry_tea.json) → `minecraft:icon` → `modelling_foundry_tea` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/foundry_tea.png) |
| Held model | [Attachable](RP/attachables/foundry_tea.json) → [Geometry](RP/models/entity/foundry_tea.geo.json) + [Hand poses](RP/animations/foundry_tea.animation.json) + [Texture](RP/textures/entity/foundry_tea.png) |

The [collection tests](../check.mjs) cover the exports, the grip binding and the previews. Live Bedrock testing is pending.
