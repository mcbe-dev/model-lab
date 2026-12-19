# Starglass Shard

A splinter of the lens that focuses the blue fire. It stays cool and faintly bright. The model is a cluster of three starglass crystals rising from a brass claw mount.

![Three-quarter view of Starglass Shard](previews/starglass_shard-3d.png)

**6 wide × 14 high × 5 deep** · 11 cubes · [Blockbench source](starglass_shard.bbmodel) · [Standalone add-on](starglass_shard.mcaddon) · [Meridian Vault](../)

Crafting material, stacks to 64. The item sits in the items tab of the creative inventory.

## Hand poses

The attachable binds the model to the hand and uses one fixed `hold` pose per perspective. It is gripped by the brass mount with the crystals pointing up. Both previews center the model to show its rotation about the grip before the player arm transform. The orange ring marks the grip point, where the fist closes.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/starglass_shard-hold-first.png) | ![Third-person grip](previews/starglass_shard-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/starglass_shard-front.png) | ![Back](previews/starglass_shard-back.png) | ![Left](previews/starglass_shard-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/starglass_shard-right.png) | ![Top](previews/starglass_shard-top.png) | ![Bottom](previews/starglass_shard-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/starglass_shard-texture.png) | ![Enlarged icon](previews/starglass_shard-icon.png) |

## Try it in a world

Enable both packs and commands in a test world, then give yourself the item.

```mcfunction
/give @s modelling:starglass_shard
```

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/starglass_shard.json) → `minecraft:icon` → `modelling_starglass_shard` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/starglass_shard.png) |
| Held model | [Attachable](RP/attachables/starglass_shard.json) → [Geometry](RP/models/entity/starglass_shard.geo.json) + [Hand poses](RP/animations/starglass_shard.animation.json) + [64×16 texture](RP/textures/entity/starglass_shard.png) |

The [collection tests](../check.mjs) check the pack references, the grip binding, UVs and previews. Live Bedrock testing is pending.
