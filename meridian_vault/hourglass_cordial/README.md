# Hourglass Cordial

A phial of the tea the custodians pour at the turning of the year. It tastes of cold brass and mint. The model is an hourglass phial in a four-post brass cradle, mint cordial settled in the lower bulb, corked and beaded.

![Three-quarter view of Hourglass Cordial](previews/hourglass_cordial-3d.png)

**8 wide × 14 high × 8 deep** · 11 cubes · [Blockbench source](hourglass_cordial.bbmodel) · [Standalone add-on](hourglass_cordial.mcaddon) · [Meridian Vault](../)

Drink, restores 4 hunger and can always be consumed. The item sits in the equipment tab of the creative inventory.

## Hand poses

The attachable binds the model to the hand and uses one fixed `hold` pose per perspective. It is held upright around its narrow waist. Both previews center the model to show its rotation about the grip before the player arm transform. The orange ring marks the grip point, where the fist closes.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/hourglass_cordial-hold-first.png) | ![Third-person grip](previews/hourglass_cordial-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/hourglass_cordial-front.png) | ![Back](previews/hourglass_cordial-back.png) | ![Left](previews/hourglass_cordial-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/hourglass_cordial-right.png) | ![Top](previews/hourglass_cordial-top.png) | ![Bottom](previews/hourglass_cordial-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/hourglass_cordial-texture.png) | ![Enlarged icon](previews/hourglass_cordial-icon.png) |

## Try it in a world

Enable both packs and commands in a test world, then give yourself the item.

```mcfunction
/give @s modelling:hourglass_cordial
```

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/hourglass_cordial.json) → `minecraft:icon` → `modelling_hourglass_cordial` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/hourglass_cordial.png) |
| Held model | [Attachable](RP/attachables/hourglass_cordial.json) → [Geometry](RP/models/entity/hourglass_cordial.geo.json) + [Hand poses](RP/animations/hourglass_cordial.animation.json) + [64×16 texture](RP/textures/entity/hourglass_cordial.png) |

The [collection tests](../check.mjs) check the pack references, the grip binding, UVs and previews. Live Bedrock testing is pending.
