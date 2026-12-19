# Brass Cog

A spare escapement wheel from the vault clocks. Crabs trade them like coins. The model is a stepped brass disc with eight teeth, four spokes over recessed windows and a jade hub stone.

![Three-quarter view of Brass Cog](previews/brass_cog-3d.png)

**13 wide × 14 high × 6 deep** · 15 cubes · [Blockbench source](brass_cog.bbmodel) · [Standalone add-on](brass_cog.mcaddon) · [Meridian Vault](../)

Crafting material, stacks to 64. The item sits in the items tab of the creative inventory.

## Hand poses

The attachable binds the model to the hand and uses one fixed `hold` pose per perspective. It is pinched upright by its lowest tooth, with the rim facing forward. Both previews center the model to show its rotation about the grip before the player arm transform. The orange ring marks the grip point, where the fist closes.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/brass_cog-hold-first.png) | ![Third-person grip](previews/brass_cog-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/brass_cog-front.png) | ![Back](previews/brass_cog-back.png) | ![Left](previews/brass_cog-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/brass_cog-right.png) | ![Top](previews/brass_cog-top.png) | ![Bottom](previews/brass_cog-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/brass_cog-texture.png) | ![Enlarged icon](previews/brass_cog-icon.png) |

## Try it in a world

Enable both packs and commands in a test world, then give yourself the item.

```mcfunction
/give @s modelling:brass_cog
```

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/brass_cog.json) → `minecraft:icon` → `modelling_brass_cog` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/brass_cog.png) |
| Held model | [Attachable](RP/attachables/brass_cog.json) → [Geometry](RP/models/entity/brass_cog.geo.json) + [Hand poses](RP/animations/brass_cog.animation.json) + [64×16 texture](RP/textures/entity/brass_cog.png) |

The [collection tests](../check.mjs) check the pack references, the grip binding, UVs and previews. Live Bedrock testing is pending.
