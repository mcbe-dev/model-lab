# Ember Coal

A lump of coal that never quite went out. It still burns in a furnace for twice as long as the ordinary kind.

![Three-quarter view of Ember Coal](previews/ember_coal-3d.png)

**10 wide × 8 high × 9 deep** · 4 cubes · [Blockbench source](ember_coal.bbmodel) · [Standalone add-on](ember_coal.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Cinder Foundry](../)

## Hand poses

The attachable binds the `grip_root` bone to the hand slot and plays one fixed `hold` pose, with a branch for each camera. The previews show the pose against a stand-in forearm, before the game applies its own arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/ember_coal-hold-first.png) | ![Third-person grip](previews/ember_coal-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/ember_coal-front.png) | ![Back](previews/ember_coal-back.png) | ![Left](previews/ember_coal-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/ember_coal-right.png) | ![Top](previews/ember_coal-top.png) | ![Bottom](previews/ember_coal-bottom.png) |

## Texture and icon

| Model texture · 128×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/ember_coal-texture.png) | ![Enlarged icon](previews/ember_coal-icon.png) |

The model texture uses the Cinder Foundry ramps with Box UV and one pixel per model unit. The icon redraws the model at 16 px with a 1 px iron outline. The preview enlarges it 16 times.

## Try it in a world

Enable both packs and run `/give @s modelling:ember_coal`. The item sits in the items tab of the creative inventory. It stacks to 64. It burns for 160 seconds as furnace fuel.

The previews are offline renders of the exported model and texture. In-game placement of the held model remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/ember_coal.json) → `minecraft:icon` → `modelling_ember_coal` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/ember_coal.png) |
| Held model | [Attachable](RP/attachables/ember_coal.json) → [Geometry](RP/models/entity/ember_coal.geo.json) + [Hand poses](RP/animations/ember_coal.animation.json) + [Texture](RP/textures/entity/ember_coal.png) |

The [collection tests](../check.mjs) cover the exports, the grip binding and the previews. Live Bedrock testing is pending.
